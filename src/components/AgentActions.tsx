"use client";

import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import BookingCalendar, { EMBED_URL } from "./BookingCalendar";
import { trackCapturedLead, trackEvent } from "@/lib/analytics";
import { shouldTrackCapturedLead } from "@/lib/lead-capture-policy.mjs";
import { readAiAttribution } from "@/lib/ai-attribution";
import { readCampaignAttribution } from "@/lib/campaign-attribution";
import { consumeKnowledgeBudget } from "@/lib/sequoia-knowledge-budget";

const fields = [
  ["company","Business name","text","organization"],
  ["businessWebsite","Business website (optional)","text","url"],
  ["snapshotTrade","Trade or service","text","off"],
  ["snapshotServiceArea","City and state","text","off"],
  ["name","Your name","text","name"],
  ["email","Email for the Snapshot","email","email"],
  ["phone","Phone (optional)","tel","tel"],
] as const;
export const snapshotSchema = {
  type:"object", additionalProperties:false,
  properties:Object.fromEntries(fields.map(([name,label])=>[name,{type:"string",description:label,maxLength:160}])),
};
type Action = "snapshot" | "calendar";
type Status = "none" | "review_required" | "sending" | "accepted" | "cancelled" | "unconfirmed";
const source = "agent_snapshot";
const scheduleUrl = EMBED_URL.split("?")[0];

export function useAgentActions(enabled:boolean) {
  const [action,setAction] = useState<Action|null>(null);
  const [validationError,setValidationError]=useState(false);
  const [status,setStatus] = useState<Status>("none");
  const snapshotStatus = useRef<Status>("none");
  const active = useRef<Action|null>(null);
  const draft = useRef<Record<string,string>>({});
  const modal = useRef<HTMLDialogElement>(null);
  const update = useCallback((s:Status)=>{snapshotStatus.current=s;setStatus(s);},[]);
  const close = useCallback(()=>{
    if(snapshotStatus.current==="sending") return;
    if(snapshotStatus.current==="review_required") update("cancelled");
    active.current=null;
    draft.current={};
    setAction(null);
  },[update]);

  useEffect(()=>{
    if(!enabled){draft.current={};active.current=null;setAction(null);return;}
    if(!action) return;
    const node=modal.current;
    node?.showModal();
    const timer=window.setTimeout(close, 15*60*1000);
    return ()=>{clearTimeout(timer);node?.close();};
  },[enabled,action,close]);

  const open = useCallback((kind:Action,input:Record<string,unknown>)=>{
    if (!input || typeof input!=="object" || Array.isArray(input) ||
      Object.entries(input).some(([key,value])=>kind!=="snapshot" || !fields.some(([k])=>k===key) ||
        typeof value!=="string" || value.length>160 || /[\u0000-\u001F\u007F]/.test(value))) return {error:"invalid_input"};
    if(active.current || snapshotStatus.current==="sending") return {error:"finish_open_action_first"};
    if(kind==="snapshot" && ["accepted","unconfirmed"].includes(snapshotStatus.current)) return {status:snapshotStatus.current};
    const limit=consumeKnowledgeBudget("prepare");
    if(!limit.ok) return {error:limit.reason};
    setValidationError(false);
    active.current=kind;
    setAction(kind);
    if(kind==="calendar"){
      trackEvent("agent_schedule_open",{source:"agent_calendar",funnel_stage:"scheduler_intent"});
      return {status:"choose_time",scheduleUrl,booked:false,requiresConfirmation:true};
    }
    draft.current={...input} as Record<string,string>;
    update("review_required");
    trackEvent("agent_snapshot_review",{source});
    return {status:"review_required",submitted:false,requiresConfirmation:true};
  },[update]);

  async function send(e:FormEvent<HTMLFormElement>){
    e.preventDefault();
    if(!enabled || snapshotStatus.current!=="review_required" || !e.nativeEvent.isTrusted) return;
    const data=new FormData(e.currentTarget);
    if(data.get("confirm")!=="yes") return;
    update("sending");
    const controller=new AbortController();
    const timeout=setTimeout(()=>controller.abort(),30000);
    try {
      const res=await fetch("/api/contact",{method:"POST",signal:controller.signal,headers:{"Content-Type":"application/json"},
        body:JSON.stringify({...Object.fromEntries(fields.map(([key])=>[key,String(data.get(key)||"").trim()])),
          website:data.get("website"),source,confirmed:true,smsConsent:false,
          aiAttribution:readAiAttribution(),campaignAttribution:readCampaignAttribution()})});
      if(res.status===400){
        update("review_required");
        setValidationError(true);
        return;
      }
      const result=await res.json();
      if(!res.ok || !shouldTrackCapturedLead(result)) throw Error("unconfirmed");
      update("accepted");
      draft.current={};
      try { trackCapturedLead(result,{source,cta_contract:"intake"}); } catch { /* Delivery already succeeded. */ }
    } catch {
      update("unconfirmed");
    } finally {clearTimeout(timeout);}
  }

  const dialog=action && <dialog ref={modal} aria-labelledby="agent-title" data-clarity-mask="true"
    onCancel={e=>{e.preventDefault();close();}}
    className="m-auto max-h-[90dvh] w-[94vw] max-w-2xl overflow-y-auto overscroll-contain rounded-2xl bg-white p-5 text-base text-[#0D2318] shadow-xl backdrop:bg-black/60 sm:p-7">
    <div className="mb-4 flex items-start justify-between gap-3">
      <h2 id="agent-title" className="text-2xl font-bold">{action==="calendar"?"Book 15 minutes with Aaron Husak":"Free AI Search Snapshot"}</h2>
      <button type="button" className="min-h-11 px-2 underline" disabled={status==="sending"} onClick={close}>Close</button>
    </div>
    {action==="calendar" ? <>
      <p>Check the time zone and choose a time. Your appointment is booked once Google confirms it.</p>
      <a className="my-4 block font-bold underline" href={scheduleUrl} target="_blank" rel="noopener noreferrer"
        onClick={()=>trackEvent("agent_schedule_handoff",{source:"agent_calendar",funnel_stage:"scheduler_intent"})}>Open Google Calendar in a new tab</a>
      <BookingCalendar />
    </> : status==="accepted" ? <div role="status">Request received. Aaron will follow up by email to confirm your business and delivery date.
      <a className="mt-4 block font-bold underline" href="/contact#book" onClick={close}>Choose a time to talk</a></div>
    : status==="unconfirmed" ? <p role="alert">We couldn’t confirm receipt. Please check with Aaron before sending another request. <a className="underline" href="tel:5595213122">Call (559) 521-3122</a>.</p>
    : <form onSubmit={send} className="space-y-4">
      <p>Review what your assistant prepared. Aaron will check your market and email you the findings. This request is free and does not book a call.</p>
      <input type="text" hidden tabIndex={-1} autoComplete="off" name="website" />
      <div className="grid gap-3 sm:grid-cols-2">
        {fields.map(([key,label,type,autoComplete])=><label key={key} className="min-w-0 font-semibold">{label}{key!=="businessWebsite" && key!=="phone" && " (required)"}
          <input className="mt-1 block min-h-12 w-full rounded-lg border border-gray-500 px-3 text-base font-normal"
            type={type} name={key} autoComplete={autoComplete} defaultValue={draft.current[key]||""} required={key!=="businessWebsite" && key!=="phone"}
            maxLength={160} pattern={type==="text"?".*\\S.*":undefined} disabled={status==="sending"} />
        </label>)}
      </div>
      <label className="flex items-start gap-3"><input className="mt-1 h-5 w-5 shrink-0" type="checkbox" name="confirm" value="yes" required disabled={status==="sending"}/>I’ve checked these details and want Sequoia GEO to contact me about this request.</label>
      <p><a className="underline" href="/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy policy</a>. No marketing texts.</p>
      {validationError && <p role="alert">Please check the name, phone, email and business details before sending.</p>}
      <button type="submit" disabled={status==="sending"} className="min-h-12 w-full rounded-lg bg-[#0D2318] px-4 py-3 font-bold text-white">{status==="sending"?"Sending…":"Send my Snapshot request"}</button>
    </form>}
  </dialog>;
  return {dialog,open,snapshotStatus};
}
