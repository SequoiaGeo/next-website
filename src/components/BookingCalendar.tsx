"use client";

import { useEffect, useRef, useState } from "react";
import { trackEvent } from "@/lib/analytics";
import { readCampaignAttribution } from "@/lib/campaign-attribution";
import { readAiAttribution } from "@/lib/ai-attribution";

// Official Google Calendar appointment-schedule EMBED URL (?gv=true).
// Do NOT use the calendar.app.google short link here: it serves
// X-Frame-Options: SAMEORIGIN on the redirect hop, so browsers refuse to
// render it inside an iframe and visitors see a blank/error block.
export const EMBED_URL =
  "https://calendar.google.com/calendar/appointments/schedules/AcZssZ0zleyjvuE5ofrkOrNv5DBdhbFYo3fH52XO9wVYtgKdsmmBsLdNw8JVYxrGPsIZrNwICjtwsscR?gv=true";

// Shareable short link, used for open-in-new-tab fallbacks only.
const SHORT_LINK = "https://calendar.app.google/BTSVH4o5pF3FsY58A";

type BookingInteraction = "widget_view" | "calendar_focus" | "fallback_click";

function bookingEventParams(interactionType: BookingInteraction) {
  const campaign = readCampaignAttribution();
  const ai = readAiAttribution();
  const { landing_path: campaignLandingPath, ...campaignFields } = campaign ?? {};
  const { landing_path: aiLandingPath, ...aiFields } = ai ?? {};

  return {
    ...campaignFields,
    ...aiFields,
    source: "booking_calendar",
    cta_contract: "schedule",
    interaction_type: interactionType,
    funnel_stage: interactionType === "widget_view" ? "scheduler_view" : "scheduler_intent",
    page_path: window.location.pathname,
    first_touch_landing_path: aiLandingPath || campaignLandingPath || window.location.pathname,
  };
}

function trackBookingInteraction(interactionType: "calendar_focus" | "fallback_click") {
  const params = bookingEventParams(interactionType);
  trackEvent("booking_interaction", params);
  return params;
}

/**
 * Embeds the Google Calendar appointment booking page inline.
 *
 * The cross-origin iframe can't report booking completion. The site records
 * scheduler visibility and interaction only. A focus event is not a booking.
 */
export default function BookingCalendar({ className }: { className?: string }) {
  const [reference,setReference]=useState<string>()
  const [match,setMatch]=useState("")
  useEffect(()=>{
    const sync=()=>setReference(window.scorecardJourney?.current())
    sync()
    window.addEventListener("scorecard-ready",sync)
    window.addEventListener("storage",sync)
    return ()=>{window.removeEventListener("scorecard-ready",sync);window.removeEventListener("storage",sync)}
  },[])
  const slotRef = useRef<HTMLDivElement>(null);
  const iframeRef = useRef<HTMLIFrameElement>(null);
  // Keep the calendar's full space reserved. Load Google when the visitor
  // approaches the scheduler, or immediately on a direct booking link.
  const [loadCalendar, setLoadCalendar] = useState(false);
  useEffect(() => {
    const frame = slotRef.current;
    if (!frame || location.hash === "#book" || !("IntersectionObserver" in window)) {
      setLoadCalendar(true);
      return;
    }
    const near = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setLoadCalendar(true);
        near.disconnect();
      }
    }, { rootMargin: "120px 0px" });
    near.observe(frame);
    return () => near.disconnect();
  }, []);
  const engaged = useRef(false);
  const viewed = useRef(false);

  useEffect(() => {
    if (!loadCalendar) return;
    const onBlur = () => {
      if (engaged.current) return;
      if (document.activeElement === iframeRef.current) {
        engaged.current = true;
        trackEvent("calendar_engagement", trackBookingInteraction("calendar_focus"));
      }
    };

    let viewTimer: ReturnType<typeof setTimeout> | null = null;
    const iframe = iframeRef.current;
    let observer: IntersectionObserver | null = null;
    if (iframe && typeof IntersectionObserver !== "undefined") {
      observer = new IntersectionObserver(([entry]) => {
          if (viewed.current) return;
          if (entry.isIntersecting && entry.intersectionRatio >= 0.5) {
            if (!viewTimer) {
              viewTimer = setTimeout(() => {
                viewed.current = true;
                trackEvent("booking_widget_view", bookingEventParams("widget_view"));
                observer?.disconnect();
              }, 1000);
            }
          } else if (viewTimer) {
            clearTimeout(viewTimer);
            viewTimer = null;
          }
        }, { threshold: [0.5] });
    }

    if (iframe && observer) observer.observe(iframe);
    window.addEventListener("blur", onBlur);
    return () => {
      window.removeEventListener("blur", onBlur);
      observer?.disconnect();
      if (viewTimer) clearTimeout(viewTimer);
    };
  }, [loadCalendar]);

  return (
    <div className={className}>
      {reference && <details className="mx-auto mb-4 max-w-2xl rounded-lg border border-[#ccdcd2] bg-white px-4 py-3 text-[#102b1f]" data-clarity-mask="true">
        <summary className="cursor-pointer font-semibold">Bring my Scorecard to this call (optional)</summary>
        <p className="my-2 text-sm">Use the same email here and on the calendar. We’ll match your latest scan to your appointment and customer record. You can also book below without linking.</p>
        {match!=="sent" && <form className="flex flex-wrap gap-2" onSubmit={async e=>{
          e.preventDefault()
          const journey=window.scorecardJourney
          if(!journey||journey.current()!==reference){setMatch("expired");return}
          const email=String(new FormData(e.currentTarget).get("email")||"").trim()
          setMatch("sending")
          try{
            const response=await fetch("/api/scorecard",{method:"POST",credentials:"omit",referrerPolicy:"no-referrer",
              headers:{...journey.context("scorecard"),"Content-Type":"application/json"},
              body:JSON.stringify({mode:"booking-match",scanId:reference,matchConsent:true,email})})
            setMatch(response.ok?"sent":"failed")
          }catch{setMatch("failed")}
        }}>
          <input aria-label="Booking email for Scorecard matching" type="email" name="email" required maxLength={160} autoComplete="email" placeholder="Booking email" className="min-w-0 flex-auto rounded-md border border-[#607968] p-2 text-base"/>
          <button disabled={match==="sending"} className="min-h-11 rounded-lg bg-[#153c2b] px-4 text-white">Link my Scorecard</button>
        </form>}
        <p role="status">{match==="sent"?"Email saved. Choose a time below to finish booking.":match==="sending"?"Saving…":match?"We couldn’t link this scan. You can still book below.":""}</p>
      </details>}
      <div ref={slotRef} className="booking-frame h-[700px]">
        {loadCalendar && (
          <iframe
            ref={iframeRef}
            src={EMBED_URL}
            style={{ border: 0 }}
            width="100%"
            height="700"
            title="Book a strategy call with Aaron Husak"
          />
        )}
      </div>
      {/* Always-visible fallback in case the embed fails to load */}
      <p className="mt-3 text-center text-sm text-gray-600">
        Calendar not loading?{" "}
        <a
          href={SHORT_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="font-semibold text-[#1A5C3A] underline-offset-2 hover:underline"
          onClick={() => trackEvent("calendar_fallback_click", trackBookingInteraction("fallback_click"))}
        >
          Open it in a new tab
        </a>
        .
      </p>
      {/* Fallback for browsers with JavaScript disabled */}
      <noscript>
        <a
          href={SHORT_LINK}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block bg-[#2D6A4F] text-white px-8 py-4 rounded-lg font-semibold hover:bg-[#1B4332] transition-colors"
        >
          Choose a Time
        </a>
      </noscript>
    </div>
  );
}
