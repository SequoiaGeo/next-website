"use client";

import { useEffect } from "react";
import {
  ctaClickWasTrackedRecently,
  phoneIntentWasTrackedRecently,
  trackCallIntent,
  trackEvent,
  trackCtaIntent,
} from "@/lib/analytics";

export default function SitewideIntentTracker() {
  useEffect(() => {
    function handleClick(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const link = target.closest<HTMLAnchorElement>("a[href]");
      if (!link) return;

      const href = link.getAttribute("href") || "";
      if (link.protocol === "mailto:") {
        trackEvent("email_click", { source: "sitewide_email", landing_path: window.location.pathname });
        return;
      }
      if (href.startsWith("tel:")) {
        if (phoneIntentWasTrackedRecently()) return;
        const source =
          link.dataset.analyticsSource ||
          `sitewide_phone:${window.location.pathname}`;
        trackCallIntent(source);
        return;
      }

      if (link.origin !== window.location.origin) return;
      const ctaContract = link.hash === "#book"
        ? "schedule"
        : link.hash === "#contact" || (link.origin === window.location.origin && link.pathname === "/ai-search-assessment")
          ? "intake"
          : null;
      if (!ctaContract || ctaClickWasTrackedRecently()) return;

      const source =
        link.dataset.analyticsSource ||
        `sitewide_cta:${window.location.pathname}:${ctaContract}`;
      trackCtaIntent(source, ctaContract);
    }

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  return null;
}
