// Evidence is limited to the linked provider pages. A missing price or study entry is not zero.
export type Provider = {
  name: string; focus: string; publicFit: string; verify: string; source: string;
  price?: string; term?: string; studyName?: string;
};
export const checked = "December 21, 2026";
export const providers = {
  hook: {
    name: "Hook Agency", studyName: "Hook Agency", source: "https://hookagency.com/pricing/",
    price: "Local SEO + AEO from $3,750/month", focus: "Local SEO, Maps and ChatGPT monitoring",
    publicFit: "Contractors who want to track a Google Business Profile alongside at least 25 ChatGPT prompts.",
    verify: "How many prompts cover the towns where we want replacement jobs? Can we see the history?"
  },
  ryno: {
    name: "RYNO Strategic Solutions", studyName: "RYNO", source: "https://rynoss.com/",
    focus: "Local search, GEO and paid media", publicFit: "Teams comparing organic and paid acquisition across service areas.",
    verify: "Can you separate booked repairs from replacement estimates for each location?"
  },
  scorpion: {
    name: "Scorpion", studyName: "Scorpion", source: "https://www.scorpion.co/home-services/",
    focus: "Home service marketing and lead management", publicFit: "Owners who want one team to manage customer acquisition and follow-up technology.",
    verify: "Which numbers, website files and customer records can we take with us when service ends?"
  },
  ci: {
    name: "CI Web Group", studyName: "CI Web Group", source: "https://ciwebgroup.com/featured-customers/grayducttechnologies",
    focus: "HVAC websites and structured service information", publicFit: "HVAC companies weighing a rebuild alongside search visibility.",
    verify: "Which improvements could you make on our current site?"
  },
  rival: {
    name: "Rival Digital", source: "https://rivaldigital.com/", focus: "Trade websites and AI search optimization",
    publicFit: "Companies coordinating a site refresh with local search campaigns.",
    verify: "How will you preserve our best service pages and their call tracking through a rebuild?"
  },
  lemon: {
    name: "Lemon Seed Marketing", source: "https://www.lemonseedmarketing.com/", focus: "Brand and marketing strategy",
    publicFit: "Owners working on a brand launch or seasonal marketing plan.",
    verify: "Who adjusts the plan when our install crews fill up but service technicians have openings?"
  },
  commerce: {
    name: "Contractor Commerce", source: "https://www.contractorcommerce.com/", focus: "Software for online estimates and sales",
    publicFit: "Teams that want homeowners to explore equipment or filter options online.",
    verify: "What does a dispatcher receive when someone requests a price outside our service area?"
  },
  hatch: {
    name: "Hatch", source: "https://www.usehatchapp.com/", focus: "Software for customer conversations and follow-up",
    publicFit: "Shops with an existing inquiry pipeline and unworked estimates.",
    verify: "Can our staff review replies and stop automated follow-up when the customer books?"
  },
  plumbing: {
    name: "Plumbing & HVAC SEO", source: "https://plumberseo.net/", focus: "Local marketing for plumbing and mechanical trades",
    publicFit: "Shops comparing SEO with lead generation across multiple service lines.",
    verify: "How would you report sewer replacements separately from recurring drain calls?"
  },
  strictly: {
    name: "Strictly Plumbers", source: "https://www.strictlyplumbers.com/", focus: "Plumbing advertising and sales training",
    publicFit: "Plumbers who want the office team involved in converting incoming calls.",
    verify: "What would you change first if our calls rose but appointments stayed flat?"
  },
  built: {
    name: "Built-Right Digital", source: "https://builtrightdigital.com/", focus: "Home service digital marketing",
    publicFit: "Teams matching advertising to service pages for specific kinds of work.",
    verify: "Can we inspect the page and the booked-job report for the same campaign?"
  },
  sage: {
    studyName: "First Page Sage",
    name: "First Page Sage",
    focus: "Content-led SEO and GEO",
    publicFit: "Established organizations evaluating content, thought leadership, digital PR, and AI Search together.",
    verify: "Ask how local-provider recommendation questions differ from the broader B2B and enterprise work shown publicly.",
    source: "https://firstpagesage.com/company/",
  },
  ipull: {
    studyName: "iPullRank",
    name: "iPullRank",
    focus: "Enterprise and mid-market AI Search",
    publicFit: "Organizations needing technical SEO, content strategy, measurement, and AI Search expertise across a larger web presence.",
    verify: "Ask whether the engagement and delivery model fit a local or regional home service operator.",
    source: "https://ipullrank.com/",
  },
  bloom: {
    studyName: "Searchbloom",
    name: "Searchbloom",
    focus: "SEO with a published AI SEO framework",
    publicFit: "Businesses that want established SEO work connected to a documented AI SEO vocabulary and operating framework.",
    verify: "Ask for home-services examples and the exact distinction between citations, recommendations, and business outcomes in reporting.",
    source: "https://www.searchbloom.com/ai-seo/faq/",
  },
  thrive: {
    studyName: "Thrive Internet Marketing",
    name: "Thrive Internet Marketing Agency",
    focus: "Full-service digital marketing and managed AI SEO",
    publicFit: "Companies comparing AI SEO with a broader mix of SEO, local search, content, paid media, and web services.",
    verify: "Ask which team owns the work, how home-service prompts are selected, and which reported metrics are independently verifiable.",
    source: "https://thriveagency.com/digital-marketing-services/ai-seo-services/",
  },
  webfx: {
    studyName: "WebFX",
    name: "WebFX", price: "Home services AI SEO from $3,000/month",
    focus: "Full-service AI SEO for home services",
    publicFit: "Home service brands looking for a larger agency with a public AI SEO service specifically positioned for the industry.",
    verify: "Ask how account ownership, local entity corrections, prompt observation, content, and attribution are divided across the team.",
    source: "https://www.webfx.com/industries/home-services/agency/ai-seo/",
  },
  sequoia: {
    name: "Sequoia GEO", studyName: "Sequoia GEO", source: "/pricing",
    focus: "Operator-led AI search for home services", price: "Foundation $1,799/month", term: "90 days initially, with an early exit option",
    publicFit: "Typically 3 to 30 trucks. All plans are open to any fleet size. Foundation covers one location and trade for $1,799/month. Core starts at $4,500/month with Local Services Ads management. A second Core location adds $1,950/month. Three or more locations or additional trades require a written quote. Ad spend is separate.",
    verify: "Show us where recommendations fell and how you distinguish a mention from a booked job."
  },
} satisfies Record<string, Provider>;
export type ProviderKey = keyof typeof providers;
