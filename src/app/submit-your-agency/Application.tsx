"use client";
import { useState, type FormEvent } from "react";
import { categories, requests } from "@/lib/agency-review";

const field = "mt-1 block min-h-12 w-full rounded-lg border border-gray-500 bg-white p-3 text-base font-normal focus:outline-2 focus:outline-green-800";
export default function Application() {
  const [state, setState] = useState<"ready" | "sending" | "sent" | "error">("ready");
  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    const body = Object.fromEntries(new FormData(event.currentTarget));
    setState("sending");
    try {
      const res = await fetch("/api/agency-review", {method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(body)});
      setState(res.ok && (await res.json()).accepted === true ? "sent" : "error");
    } catch { setState("error"); }
  }
  if (state === "sent") return <div role="status" className="rounded-xl bg-white p-6 text-lg">Thank you. Your request has been sent for editorial review. We may contact you to verify details.</div>;
  return <form onSubmit={send} method="post" action="/api/agency-review" className="grid min-w-0 gap-5 rounded-xl border bg-white p-5 font-semibold sm:p-8">
    <p className="font-normal">All fields are required except pricing and the last question. Use public information only. Leave out private client details.</p>
    <input hidden tabIndex={-1} name="website" autoComplete="off" aria-hidden="true" />
    <label>Request<select name="kind" className={field}>{requests.map(x=><option key={x}>{x}</option>)}</select></label>
    <label className="min-w-0">Guide<select required name="guide" defaultValue="" className={field}><option value="">Select a guide</option>{categories.map(x=><option key={x}>{x}</option>)}</select></label>
    <label>Agency name<input className={field} name="agency" autoComplete="organization" required maxLength={100}/></label>
    <label>Contact name<input className={field} name="name" autoComplete="name" required maxLength={100}/></label>
    <label>Work email<input className={field} name="email" type="email" autoComplete="email" required maxLength={254}/></label>
    <label>Public evidence link (https://)<input className={field} name="proof" type="url" pattern="https://.+" required maxLength={500}/></label>
    <label>Specialty, evidence or correction<textarea className={field} name="details" rows={5} minLength={20} maxLength={1500} required placeholder="For founder reviews, include ownership dates, the contractor’s Inc. profile and the current agency bio. For service reviews, share scope and dated evidence."/></label>
    <label>Pricing and scope (optional)<input className={field} name="pricing" maxLength={300}/></label>
    <label>How did you find this guide? (optional)<input name="source" className={field} maxLength={150} placeholder="For example, a Google search or a ChatGPT answer"/></label>
    <p className="font-normal">Your contact details go to Sequoia GEO for editorial review. We may reference public sources in our guides.</p>
    <button disabled={state==="sending"} className="rounded-lg bg-[#0D2318] p-4 text-white">{state==="sending"?"Sending…":"Send for editorial review"}</button>
    {state==="error" && <p role="alert">We couldn’t confirm receipt. Check your email address and public https link. If the problem persists, email aaron@sequoiageo.com.</p>}
  </form>;
}
