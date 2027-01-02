// Shared by service pages, the plan selector and the comparison guides.
export const hvacGuideDate = "2027-01-02";
export const foundation = {
  price: "$1,799",
  term: "90-day initial term with a 30-day early exit option.",
  monitoring: "25 fixed homeowner questions across ChatGPT, Gemini and Google AI Overviews",
  monthly: "Work on two website pages and publish four Google Business Profile posts.",
  fit: "One trade and one location",
  href: "/pricing#foundation",
} as const;

export const aiOffers: Record<string, { coverage: string; terms: string; href: string }> = {
  "Sequoia GEO": {
    coverage: foundation.monitoring + " each month. " + foundation.fit + ".",
    terms: "AI Search Foundation, " + foundation.price + "/month. " + foundation.term,
    href: foundation.href,
  },
  "HVAC SEO": {
    coverage: "Publishes an HVAC visibility index across AI platforms. Confirm the client prompt count and engines separately.",
    terms: "Combined local SEO and AI SEO from $2,000/month. Month to month. Ad spend is separate.",
    href: "https://hvacseo.io/",
  },
  "HVAC Foundry": {
    coverage: "SEO with technical and content work, reviews and a monthly AI visibility report. Ask who manages your Google profile.",
    terms: "$2,500/month, month to month. AI answering and scheduling are quoted separately.",
    href: "https://www.hvacfound.com/pricing",
  },
  "Mindflow": {
    coverage: "One program includes SEO, AI search, Google Business Profile and reviews. Confirm the questions monitored and who reconciles bookings.",
    terms: "One metro from $2,800/month. First 90 days committed, then monthly with 30 days’ notice.",
    href: "https://mindflowmarketing.com/seo/hvac/",
  },
  "InfuseAI": {
    coverage: "Tests ChatGPT, Gemini, Perplexity and Claude. Confirm the recurring question count and reporting schedule.",
    terms: "Custom quote after audit. Month to month.",
    href: "https://infuseai.agency/pricing",
  },
};
