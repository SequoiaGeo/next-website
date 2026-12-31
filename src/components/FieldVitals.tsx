"use client";

import {useEffect} from "react";
import {CONSENT_KEY, parseConsent} from "@/lib/cookie-consent.mjs";
import {vitalEvent} from "@/lib/vital-events.mjs";
import {trackEvent} from "@/lib/analytics";
import type {Metric} from "web-vitals";

let installed = false;

function optedIn() {
  try { return parseConsent(localStorage.getItem(CONSENT_KEY)) === "accepted"; }
  catch { return false; }
}

function record(metric: Metric) {
  if (!optedIn()) return;
  const event = vitalEvent(metric);
  if (event) trackEvent(event);
}

// Mounted under ConsentTracking. Keep one observer set per document even in Strict Mode.
export default function FieldVitals() {
  useEffect(() => {
    if (installed || !optedIn()) return;
    void import("web-vitals").then(({onCLS,onINP,onLCP}) => {
      if (installed || !optedIn()) return;
      installed = true;
      onCLS(record);
      onINP(record);
      onLCP(record);
    }).catch(() => { /* Optional measurement cannot interrupt intake. */ });
  }, []);
  return null;
}
