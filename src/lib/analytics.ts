// Lightweight GA4 + Google Ads event helper.
// GTM loads gtag after cookie acceptance (existing GA4 and Google Ads destinations).
// Safe to call before gtag loads or during SSR: it no-ops instead of throwing.

import { readAiAttribution } from "@/lib/ai-attribution";
import { readCampaignAttribution } from "@/lib/campaign-attribution";
import { analyticsEventParams } from "@/lib/analytics-event-params.mjs";
import {
  dispatchCapturedLead,
  type LeadCaptureResponse,
} from "@/lib/lead-capture-policy.mjs";

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void;
    // OpenAI Ads (ChatGPT) pixel, loaded by the consent-gated GTM container
    oaiq?: (...args: unknown[]) => void;
  }
}

type LeadParams = {
  // Where the lead came from, e.g. "contact_form", "lsa_guide", "marketing_leak_calculator"
  source: string;
  // Optional intent/value signal (e.g. calculated annual revenue gap)
  value?: number;
  [key: string]: unknown;
};

let lastPhoneIntentAt = 0;
// Labels this experience without changing event names or conversion eligibility.
export const EXPERIENCE_VERSION = "sequoia-search-20261220";
let lastCtaClickAt = 0;
const emittedLeadIds = new Set<string>();

function claimLeadForBrowserSession(leadId: string) {
  if (emittedLeadIds.has(leadId)) return false;
  emittedLeadIds.add(leadId);
  return true;
}

/**
 * Fire a GA4 + Google Ads "generate_lead" conversion event.
 * Use this on every successful lead capture so both GA4 key events and
 * Google Ads conversion tracking can optimize toward real conversions.
 */
function emitLeadConversion({ source, value, ...rest }: LeadParams) {
  if (typeof window === "undefined") return;
  const aiAttribution = readAiAttribution();
  if (typeof window.gtag === "function") {
    window.gtag("event", "generate_lead", {
      experience_version: EXPERIENCE_VERSION,
      currency: "USD",
      value: value ?? 0,
      lead_source: source,
      ...(aiAttribution ?? {}),
      ...rest,
    });
  }
  // Same lead moment, second destination: OpenAI Ads "Lead created" conversion
  // so ChatGPT ad spend gets attribution. Guarded independently of gtag on
  // purpose: an ad blocker eating GA must not also eat this signal.
  // amount stays 0: leads have no verified dollar value, and the calculator's
  // modeled annual-gap number must not masquerade as conversion value.
  if (typeof window.oaiq === "function") {
    window.oaiq("measure", "lead_created", {
      type: "customer_action",
      amount: 0,
      currency: "USD",
    });
  }
}

/**
 * Fire a GA4 "phone_click" event for a tap on a tel: link.
 * Call intent is NOT a captured lead: no generate_lead, no Ads conversion,
 * no oaiq lead_created. Those stay reserved for real form captures so the
 * lead numbers in GA4 and the ad platforms stay honest.
 */
export function trackCallIntent(source: string) {
  lastPhoneIntentAt = Date.now();
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  const campaignAttribution = readCampaignAttribution();
  const aiAttribution = readAiAttribution();
  window.gtag("event", "phone_click", {
    experience_version: EXPERIENCE_VERSION,
    event_category: "CTA",
    event_label: source,
    interaction_source: source,
    cta_contract: "call",
    landing_path: window.location.pathname,
    ...(campaignAttribution ?? {}),
    ...(aiAttribution ?? {}),
  });
}

export function trackCapturedLead(response: LeadCaptureResponse, params: LeadParams) {
  return dispatchCapturedLead(response, params, {
    claimLead: claimLeadForBrowserSession,
    conversion: emitLeadConversion,
    event: trackEvent,
  });
}

export function phoneIntentWasTrackedRecently(maxAgeMs = 250) {
  return Date.now() - lastPhoneIntentAt <= maxAgeMs;
}

export function ctaClickWasTrackedRecently(maxAgeMs = 250) {
  return Date.now() - lastCtaClickAt <= maxAgeMs;
}

export function trackCtaIntent(source: string, ctaContract?: string) {
  lastCtaClickAt = Date.now();
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  window.gtag("event", "cta_click", {
    experience_version: EXPERIENCE_VERSION,
    event_category: "CTA",
    event_label: source,
    interaction_source: source,
    ...(ctaContract ? { cta_contract: ctaContract } : {}),
  });
}

/** Fire an arbitrary GA4 event (engagement, clicks, etc.). */
export function trackEvent(name: string, params: Record<string, unknown> = {}) {
  if (typeof window === "undefined" || typeof window.gtag !== "function") return;
  try {
    window.gtag("event", name, { experience_version: EXPERIENCE_VERSION, ...analyticsEventParams(params) });
  } catch { /* Optional analytics cannot change the outcome of a form. */ }
}
