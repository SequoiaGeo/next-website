import lessons from "./field-guides.json";
import articles from "./buyer-articles.json";

// Blog post metadata used by sitemap.ts and potentially other listings.
// When adding a new blog post, add its slug and dateISO here as well.

export interface BlogPostMeta {
  slug: string;
  dateISO: string;
  modifiedDateISO?: string;
}

export const blogPostsMeta: BlogPostMeta[] = [
  ...lessons.map(({slug}) => ({slug,dateISO:"2027-01-01"})),
  ...articles.map(({ slug, modifiedDateISO }) => ({ slug, dateISO: "2027-01-01", modifiedDateISO })),
  { slug: "measure-ai-search-hvac-plumbing", dateISO: "2026-12-14", modifiedDateISO: "2027-01-02" },
  { slug: "contractor-website-inquiries-estimates", dateISO: "2026-12-14" },
  { slug: "seo-local-search-visibility-home-service-businesses", dateISO: "2026-12-07", modifiedDateISO: "2026-12-14" },
  { slug: "paid-advertising-lead-quality-home-services", dateISO: "2026-12-04" },
  { slug: "how-to-edit-chatgpt-business-profile", dateISO: "2026-11-13" },
  { slug: "how-to-claim-business-on-chatgpt", dateISO: "2026-11-12", modifiedDateISO: "2027-01-01" },
  { slug: "ai-search-visibility-tools-contractors", dateISO: "2026-10-30" },
  { slug: "how-to-use-geo-tools-contractors", dateISO: "2026-10-30" },
  { slug: "get-business-mentioned-ai-search-contractors", dateISO: "2026-10-30" },

  { slug: "chatgpt-knows-your-company-does-it-recommend-you", dateISO: "2026-10-29" },
  { slug: "search-everywhere-optimization-home-services", dateISO: "2026-10-22", modifiedDateISO: "2026-10-29" },
  { slug: "geo-vs-seo-home-service-podcast", dateISO: "2026-10-09" },
  { slug: "same-prompt-different-hvac-ai-recommendations", dateISO: "2026-10-09" },
  { slug: "hvac-website-trust-ai-search-shaurya-jain", dateISO: "2026-10-09" },
  { slug: "what-are-chatgpt-ads", dateISO: "2026-07-27" },
  { slug: "what-we-find-inside-contractor-marketing-accounts", dateISO: "2026-07-08" },
  { slug: "google-removed-call-button-gbp", dateISO: "2026-03-12" },
  { slug: "remove-negative-google-reviews", dateISO: "2026-02-18" },
  { slug: "local-seo-competitor-analysis", dateISO: "2026-01-20" },
  { slug: "roofing-seo-complete-guide-to-ranking", dateISO: "2026-02-05" },
  { slug: "gmb-multi-location-strategy", dateISO: "2025-12-10" },
  { slug: "how-much-does-a-fractional-cmo-cost-pricing-models-what-you-get", dateISO: "2026-03-04" },
  { slug: "hvac-geo-ai-era", dateISO: "2025-11-18" },
  { slug: "plumber-geo-ai-search-optimization", dateISO: "2025-10-22" },
  { slug: "local-seo-for-plumbers", dateISO: "2025-09-15", modifiedDateISO: "2026-12-20" },
  { slug: "best-plumbing-seo-keywords", dateISO: "2026-04-18" },
  { slug: "which-marketing-agency-specializes-in-contractors", dateISO: "2026-04-18" },
  { slug: "fractional-cmo-vs-agency-vs-marketing-manager", dateISO: "2026-04-18", modifiedDateISO: "2026-12-14" },
  { slug: "contractor-marketing-services-local-seo", dateISO: "2026-04-18" },
  { slug: "geoblocking-contractor-website", dateISO: "2026-04-18" },
  { slug: "gbp-suspension-reinstatement-playbook", dateISO: "2026-04-18" },
  { slug: "ai-red-flags-contractor-marketing", dateISO: "2026-04-18" },
  { slug: "gbp-utm-tracking-ga4", dateISO: "2026-04-18" },
  { slug: "dead-phone-number-lsa", dateISO: "2026-04-14", modifiedDateISO: "2027-01-02" },
  { slug: "three-agencies-one-report", dateISO: "2026-04-07" },
  { slug: "ai-search-replacing-google-home-services", dateISO: "2026-04-10", modifiedDateISO: "2026-10-29" },
];
