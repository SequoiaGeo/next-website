"use client";

import { createPortal } from "react-dom";
import { useRef, useState, type FormEvent } from "react";

const checks = [
  ["call", "Tap to call"], ["contact", "Contact or booking"], ["area", "Service area"],
  ["title", "Page title"], ["heading", "Main heading"], ["mobile", "Mobile viewport"],
  ["structured", "Business data"],
] as const;
type Scan = { host: string; checks: Record<string, boolean>; scanId: string };
const transfer = "sequoia:open-scorecard:v1";

function domain(value: string) {
  const raw = value.trim();
  if (!raw || /[\s\\]/.test(raw) || (/^[a-z][\w+.-]*:/i.test(raw) && !/^https?:\/\//i.test(raw))) return "";
  try {
    const url = new URL(/^https?:\/\//i.test(raw) ? raw : "https://" + raw);
    if (url.username || url.password || url.port || !/^(?:[a-z0-9-]+\.)+[a-z]{2,63}$/.test(url.hostname)) return "";
    return url.hostname;
  } catch { return ""; }
}

export default function HomeScorecard() {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [scan, setScan] = useState<Scan | null>(null);
  const stamp = useRef(0);
  const result = useRef<HTMLDivElement>(null);
  const field = useRef<HTMLInputElement>(null);
  const lock = useRef(false);

  async function run(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (lock.current) return;
    const website = domain(field.current?.value || "");
    setScan(null);
    if (!website) {
      setError("Enter a public website like yourcompany.com.");
      field.current?.focus();
      return;
    }
    lock.current = true;
    setBusy(true);
    setError("");
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 14000);
    try {
      const response = await fetch("/api/scorecard", {
        method: "POST", mode: "same-origin", credentials: "omit", redirect: "error",
        headers: { "Content-Type": "application/json" }, body: JSON.stringify({ website }), signal: controller.signal,
      });
      if (!response.ok) {
        setError(response.status === 400 ? "Check the domain. Use your main website or its www address."
          : response.status === 429 ? "Too many checks. Please try again in a minute."
          : "We couldn’t read that homepage. Check the address or try again later.");
        return;
      }
      const data = await response.json();
      if (typeof data.host !== "string" || !checks.every(([k]) => typeof data.checks?.[k] === "boolean") || !data.scanId) throw Error();
      stamp.current = Date.now();
      setScan(data);
      requestAnimationFrame(() => {
        result.current?.focus({ preventScroll: true });
        result.current?.scrollIntoView({ block: "start" });
      });
    } catch {
      setError("The check was interrupted. Please try again.");
    } finally {
      clearTimeout(timer);
      setBusy(false);
      lock.current = false;
    }
  }

  function openReport() {
    if (!scan || Date.now() - stamp.current > 5 * 60_000) {
      setError("Run a fresh check to open the full report.");
      return;
    }
    try {
      // One same-tab handoff only. Keep the domain and the scan out of links and analytics.
      const host = document.referrer ? new URL(document.referrer).hostname.toLowerCase().replace(/^www\./, "") : "";
      const referral = ["google.com","chatgpt.com","chat.openai.com","gemini.google.com","perplexity.ai","claude.ai","copilot.microsoft.com","grok.com"].includes(host) ? host : undefined;
      sessionStorage.setItem(transfer, JSON.stringify({ scan, at: stamp.current, referral }));
      location.assign("/scorecard#report");
    } catch {
      setError("Your browser blocked the report transfer. Open the full Scorecard to check there.");
    }
  }

  return (
    <section id="scorecard" aria-labelledby="scorecard-heading" className="mt-7 max-w-xl scroll-mt-28">
        <h2 id="scorecard-heading" className="sr-only">Sequoia Scorecard</h2>
        <form action="/scorecard" onSubmit={run} className="flex items-center gap-2 rounded-full bg-white p-2 pl-5 text-[#11271f] shadow-sm focus-within:ring-2 focus-within:ring-[#f5c973] focus-within:ring-offset-2 focus-within:ring-offset-[#132d23] sm:pl-6">
          <svg className="mr-1 hidden shrink-0 text-[#43634e] sm:block" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6"/></svg>
          <label className="sr-only" htmlFor="home-domain">Your website address</label>
          <input ref={field} id="home-domain" type="text" inputMode="url" enterKeyHint="go" autoCapitalize="none" autoCorrect="off" spellCheck={false} autoComplete="url" maxLength={512} required placeholder="Enter your website" readOnly={busy} aria-describedby="home-check-status home-check-help" onChange={() => { setError(""); setScan(null); }} className="min-w-0 flex-1 bg-transparent py-2 text-base text-[#102b1f] outline-none placeholder:text-[#56695e] sm:text-lg" />
          <button type="submit" disabled={busy} aria-label="Check my website" data-analytics-source="home_scorecard" className="flex h-12 w-12 items-center justify-center gap-2 sm:w-auto sm:px-5 shrink-0 rounded-full font-bold bg-[#dda335] text-[#102b1f] hover:bg-[#efb64c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d3827] disabled:opacity-60">
            <span className="hidden sm:inline">Check my website</span>
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" fill="none" strokeWidth="2"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>
          </button>
        </form>
        <p id="home-check-help" className="mt-3 pl-1 text-sm text-white">Free Sequoia Scorecard. No email required.</p>
        <p id="home-check-status" role="status" className="mt-2 text-base font-semibold text-white empty:hidden">{busy ? "Checking your homepage…" : error}</p>
        {error && <a className="inline-block py-3 font-semibold underline" href="/scorecard">Open the full Scorecard</a>}
        {scan && createPortal(<div ref={result} tabIndex={-1} aria-labelledby="home-score" className="mx-auto mt-7 max-w-2xl scroll-mt-28 rounded-2xl text-[#11271f] border border-[#bac9bf] bg-white p-5 text-left sm:p-7">
          <h2 id="home-score" className="break-all text-xl font-bold text-[#316248]">{scan.host}</h2>
          {scan.checks.indexBlock && <p className="mt-2 font-semibold">Check the page’s indexing restrictions before making other changes.</p>}
          <ul className="my-4 divide-y divide-[#d6dfd7]">{checks.map(([key,label])=><li key={key} className="flex flex-wrap justify-between gap-x-3 py-2"><span>{label}</span><strong className={scan.checks[key]?"text-[#24603b]":"text-[#884b08]"}>{scan.checks[key]?"Found":"Not detected"}</strong></li>)}</ul>
          <button type="button" className="forest-button" onClick={openReport}>View my full report <span aria-hidden="true">→</span></button>
        </div>, document.getElementById("home-scorecard-results")!)}
    </section>
  );
}
