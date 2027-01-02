"use client";

import { createPortal } from "react-dom";
import { useEffect, useRef, useState, type FormEvent } from "react";

declare global {
  interface Window {
    scorecardJourney?: { context(entry:string):Record<string,string>; remember(scanId:string):void; current():string|undefined }
  }
}
// Load verification on intent, keeping the homepage render independent.
const prepareCheck = () => process.env.NEXT_PUBLIC_VERCEL_ENV === 'production'
  ? import('@/lib/scorecard-client') : Promise.resolve()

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
  const frame = useRef<HTMLIFrameElement>(null);
  const [ready, setReady] = useState(false);
  const [fallback, setFallback] = useState(false);
  const [height, setHeight] = useState(700);
  const [edition, setEdition] = useState(0);
  const current = useRef<Scan | null>(null);
  useEffect(() => {
    function receive(event: MessageEvent) {
      if (event.origin !== location.origin || !frame.current || event.source !== frame.current.contentWindow) return;
      const msg = event.data;
      if (msg?.kind === "scorecard-ready" && current.current) {
        frame.current.contentWindow?.postMessage({ kind: "scorecard-data", ...payload(current.current) }, location.origin);
      } else if (msg?.kind === "scorecard-height" && Number.isFinite(msg.height)) {
        setHeight(Math.max(360, Math.min(32000, Math.ceil(msg.height))));
        setReady(true);
        setFallback(false);
      } else if (msg?.kind === "scorecard-top") {
        result.current?.scrollIntoView({ block: "start" });
      } else if (msg?.kind === "scorecard-restart") {
        current.current = null;
        setScan(null);
        field.current?.focus();
        field.current?.select();
      }
    }
    window.addEventListener("message", receive);
    return () => window.removeEventListener("message", receive);
  }, []);
  useEffect(() => {
    if (!scan || ready) return;
    const timeout = setTimeout(() => setFallback(true), 9000);
    return () => clearTimeout(timeout);
  }, [scan, ready]);
  useEffect(() => {
    if (!ready || !scan || !result.current) return;
    const box = result.current;
    const observer = new IntersectionObserver(([entry]) => {
      document.body.classList.toggle("viewing-scorecard", entry.isIntersecting);
    });
    observer.observe(box);
    box.scrollIntoView({ block: "start" });
    return () => {
      observer.disconnect();
      document.body.classList.remove("viewing-scorecard");
    };
  }, [ready, scan]);
  function payload(data: Scan) {
    const host = document.referrer ? new URL(document.referrer).hostname.toLowerCase().replace(/^www\./, "") : "";
    const referral = ["google.com","chatgpt.com","chat.openai.com","gemini.google.com","perplexity.ai","claude.ai","copilot.microsoft.com","grok.com"].includes(host) ? host : undefined;
    return {scan:data, at:stamp.current, referral};
  }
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
      await prepareCheck();
      const response = await fetch("/api/scorecard", {
        method: "POST", mode: "same-origin", credentials: "omit", redirect: "error",
        headers: { ...window.scorecardJourney?.context("home"), "Content-Type": "application/json" }, body: JSON.stringify({ website }), signal: controller.signal,
      });
      if (!response.ok) {
        setError(response.status === 400 ? "Check the domain. Use your main website or its www address."
          : response.status === 403 ? "We couldn’t verify this browser. Reload or open the full Scorecard below."
          : response.status === 429 ? "Check limit reached. Please try again later."
          : "We couldn’t read that homepage. Check the address or try again later.");
        return;
      }
      const data = await response.json();
      if (typeof data.host !== "string" || !checks.every(([k]) => typeof data.checks?.[k] === "boolean") || !data.scanId) throw Error();
      stamp.current = Date.now();
      setReady(false);
      setFallback(false);
      setHeight(700);
      window.scorecardJourney?.remember(data.scanId);
      current.current = data;
      setEdition(n => n + 1);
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
      sessionStorage.setItem(transfer, JSON.stringify(payload(scan)));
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
          <input ref={field} id="home-domain" onFocus={() => { void prepareCheck().catch(() => {}); }} data-clarity-mask="true" type="text" inputMode="url" enterKeyHint="go" autoCapitalize="none" autoCorrect="off" spellCheck={false} autoComplete="url" maxLength={512} required placeholder="Enter your website" readOnly={busy} aria-describedby="home-check-status home-check-help" onChange={() => { setError(""); setScan(null); }} className="min-w-0 flex-1 bg-transparent py-2 text-base text-[#102b1f] outline-none placeholder:text-[#56695e] sm:text-lg" />
          <button type="submit" disabled={busy} aria-label="Check my website" data-analytics-source="home_scorecard" className="flex h-12 w-12 items-center justify-center gap-2 sm:w-auto sm:px-5 shrink-0 rounded-full font-bold bg-[#dda335] text-[#102b1f] hover:bg-[#efb64c] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d3827] disabled:opacity-60">
            <span className="hidden sm:inline">Check my website</span>
            <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" fill="none" strokeWidth="2"><path d="M4 12h16m-7-7 7 7-7 7"/></svg>
          </button>
        </form>
        <p id="home-check-help" className="mt-3 pl-1 text-sm text-white"><a href="/scorecard" className="underline underline-offset-4">Free Sequoia Scorecard</a>. No email required. <a href="/privacy-policy#scorecard-data" className="underline underline-offset-4">90-day domain and results log</a></p>
        <p id="home-check-status" role="status" className="mt-2 text-base font-semibold text-white empty:hidden">{busy ? "Checking your homepage…" : error}</p>
        {error && <a className="inline-block py-3 font-semibold underline" href="/scorecard">Open the full Scorecard</a>}
        {scan && createPortal(<div ref={result} tabIndex={-1} aria-label="Sequoia Scorecard results" className="scroll-mt-28 bg-[#f4f7f4]">
          {!ready && <p role="status" className="px-4 py-6 text-center">{fallback ? "Open your report in this tab." : "Preparing your dashboard…"}</p>}
          <iframe ref={frame} key={edition} src="/scorecard?view=inline" title="Sequoia Scorecard dashboard" referrerPolicy="no-referrer" data-clarity-mask="true" className="block w-full border-0" height={fallback && !ready ? 0 : height} />
          <div className="flex justify-center py-4"><button type="button" onClick={openReport} className="py-2 px-4 font-semibold text-[#11533f] underline underline-offset-4">Open standalone report</button></div>
        </div>, document.getElementById("home-scorecard-results")!)}
    </section>
  );
}
