import { CONSENT_KEY, parseConsent } from "./cookie-consent.mjs";

// Server receipt metadata only. Never opens a tag or creates a visitor ID.
// Describes pre-submit state, not network delivery or permission for server events.
export function analyticsAtSubmit(browser) {
  try {
    if (parseConsent(browser.localStorage.getItem(CONSENT_KEY)) !== "accepted") {
      return "no_opt_in";
    }
    return browser.__sgGoogleReady === true && typeof browser.gtag === "function"
      ? "tag_initialized" : "tag_pending";
  } catch {
    return "unknown";
  }
}

export function safeAnalyticsState(value) {
  return ["tag_initialized", "tag_pending", "no_opt_in"].includes(value) ? value : "unknown";
}
