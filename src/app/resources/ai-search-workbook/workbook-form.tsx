"use client";

import { useState, type FormEvent } from "react";
import { readCampaignAttribution, detectCampaignAttribution } from "@/lib/campaign-attribution";
import { podcastCampaign } from "@/lib/podcast-campaign";
import { trackCapturedLead, trackEvent } from "@/lib/analytics";

export default function WorkbookForm() {
  const [url,setUrl] = useState("");
  const [status,setStatus] = useState("idle");
  const [episode,setEpisode] = useState("");
  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status==="busy") return;
    setStatus("busy");
    const data = Object.fromEntries(new FormData(event.currentTarget));
    const campaign = podcastCampaign(readCampaignAttribution()) ??
      podcastCampaign(detectCampaignAttribution(window.location.search,window.location.pathname));
    const lesson = new URLSearchParams(window.location.search).get("lesson");
    try {
      const response = await fetch("/api/guide-capture", {
        method:"POST", headers:{"Content-Type":"application/json"},
        body:JSON.stringify({...data,source:"ai_search_workbook",lesson,campaign}),
      });
      const result = await response.json();
      if (!response.ok || result.captured !== true || !result.leadId || !result.pdfUrl) throw Error();
      setEpisode(result.isSyntheticTest ? "" : campaign?.utm_campaign || "");
      setUrl(result.pdfUrl);
      setStatus("done");
      try { trackCapturedLead(result,{source:"ai_search_workbook",cta_contract:"download",...(campaign ? {podcast_episode:campaign.utm_campaign} : {})}); } catch { /* Tracking must never block access. */ }
    } catch {
      setStatus("error");
    }
  }

  return <section id="workbook" className="scroll-mt-28 rounded-3xl bg-[#103B32] p-7 text-white sm:p-9">
    <p className="text-sm font-bold text-[#c1ec92]">FREE WORKBOOK · 6 PAGES · FILLABLE PDF</p>
    <h2 className="mt-3 text-2xl font-bold">AI Search Field Guide</h2>
    {url ? <div role="status">
      <p className="my-5">Your workbook is ready. Save a copy to keep your notes. Worksheet 1 starts with three questions from recent calls.</p>
      <a className="inline-block rounded-xl bg-[#c1ec92] p-4 font-bold text-[#103B32]" href={url} onClick={()=>{if (episode) trackEvent("podcast_workbook_pdf_click",{podcast_episode:episode});}} download>Download the workbook (PDF)</a>
    </div> : <form onSubmit={submit} className="mt-5 space-y-4">
      <p>Enter your name and email for an immediate download and a backup link by email.</p>
      <label className="block">Name<input required name="name" autoComplete="name" maxLength={100} className="mt-1 block w-full rounded-lg bg-white p-3 text-black" /></label>
      <label className="block">Email<input required name="email" autoComplete="email" type="email" maxLength={254} className="mt-1 block w-full rounded-lg bg-white p-3 text-black" /></label>
      <input type="text" name="website" hidden tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="w-full rounded-xl bg-[#c1ec92] p-4 font-bold text-[#103B32]" disabled={status==="busy"}>{status==="busy"?"Preparing your workbook…":"Get the free workbook"}</button>
      <p className="text-sm">Sequoia GEO will record your request and use your email to send the guide. <a className="underline" href="/privacy-policy">Privacy policy</a></p>
      {status==="error" && <p role="alert">We couldn’t confirm your request. Check your name and email, then try again or <a className="underline" href="/contact">contact us for the workbook</a>.</p>}
    </form>}
  </section>;
}
