// Shared by service pages, the plan selector and the comparison guides.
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
  "Hook Agency": {
    coverage: "25+ ChatGPT prompts, local rankings and Google Business Profile visibility reported monthly.",
    terms: "Local SEO + AEO from $3,750/month. Confirm the minimum term and any other engines.",
    href: "https://hookagency.com/pricing/",
  },
  "HVAC SEO": {
    coverage: "Publishes an HVAC visibility index across AI platforms. Confirm the client prompt count and engines separately.",
    terms: "Quote after audit. Three months initially, then monthly with 30 days’ notice.",
    href: "https://hvacseo.io/pricing/",
  },
  "InfuseAI": {
    coverage: "Tests ChatGPT, Gemini, Perplexity and Claude. Confirm the recurring question count and reporting schedule.",
    terms: "Custom quote after audit. Month to month.",
    href: "https://infuseai.agency/pricing",
  },
};
