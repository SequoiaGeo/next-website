import AgencyGuides from "@/components/AgencyGuides";
import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import AiSearchEvidencePath from "@/components/AiSearchEvidencePath";

export const metadata: Metadata = {
  title: "Best Roofing Marketing Agencies in 2027: 9 Compared and Scored",
  description:
    "Nine roofing marketing agencies scored on published pricing, contract terms, ownership, roofing focus, proof and AI search offers, checked December 29, 2026.",
  alternates: { canonical: "https://www.sequoiageo.com/best-roofing-marketing-agencies" },
  openGraph: {
    type: "article",
    title: "Best Roofing Marketing Agencies in 2027: 9 Compared and Scored",
    description: "Nine roofing marketing agencies scored on published pricing, contract terms, ownership, roofing focus, proof and AI search offers, checked December 29, 2026.",
    url: "https://www.sequoiageo.com/best-roofing-marketing-agencies",
    modifiedTime: "2026-12-29",
    images: [{ url: "/og-image.png", alt: "Sequoia GEO roofing marketing buyer's guide" }],
  },
};

// Ranked display order, by score, highest first.
const agencies = [
  {
    id: "hook-agency",
    rank: 1,
    name: "Hook Agency",
    score: 82,
    bestFor: "Growth-stage roofers who want a rebuilt website, aggressive local search and AI tracking in one program",
    paragraphs: [
      "Hook sells websites and search marketing to home service companies only, and roofing is one of its deepest verticals, with dedicated pages for roofing SEO, roofing AI optimization, roofing pay-per-click, roofing website design and Local Services Ads management. Its pricing page is the most complete rate card on this list. Local SEO + AEO is published at $3,750 a month with a standard website included. Google Ads and Local Services Ads management starts at $2,000 a month on a flat retainer that scales with ad spend. Meta Ads starts at $3,000 a month. Hook says most clients invest $5,000 to $8,000 a month across services, which is the only published total-investment range on this list.",
      "The AI deliverable is concrete enough to hold them to. The Local SEO + AEO package includes more than 25 ChatGPT prompts, tracked and reported monthly, and its roofing AEO page describes tracking specific queries inside AI engines, like \"best roofer in [city],\" to show whether your business is being recommended. On ownership, Hook's pricing FAQ says you own your website 100 percent and you own your ad account, with your own card connected to the spend.",
      "The catch is in the website offer. The standard website included with Local SEO + AEO is a $12,000 site. If you cancel the SEO work inside the first 12 months, the rest of the site price comes due: $12,000, less $1,000 for each month you completed. Hook publishes that clause on its pricing page, in plain language, which is more than most agencies do with terms like it. Its published proof is the strongest here: named roofing case studies with figures and periods, including Badgerland Exteriors (121 marketing-qualified leads in 2025 on a $3,500 monthly ad budget) and Young Construction (176 confirmed inbound leads in 2025, with a 200 percent year-over-year increase in first-page rankings over 19 months from an April 2024 start). Hook's roofing SEO page also says plainly that it fits growth-mode contractors best, above roughly $2 million to $3 million in revenue depending on which of its pages you read.",
    ],
    fit: "Fit: a growth-stage roofing company that already planned to rebuild its website and can carry $5,000 or more a month in total marketing cost. Not a fit: a small company looking for a low monthly fee, or an owner who wants SEO work on a website another company built and wants to keep it that way.",
    ask: "Ask before you sign: of the tracked ChatGPT prompts, how many cover replacement and repair searches in the towns we actually serve, and what happens to the website balance if we cancel at month eight?",
    source: "https://hookagency.com/roofing-marketing/seo/",
    sourceLabel: "Hook Agency roofing SEO services",
  },
  {
    id: "sequoia-geo",
    rank: 2,
    name: "Sequoia GEO",
    score: 81,
    bestFor: "Owners who want AI search visibility measured properly, at a published price",
    paragraphs: [
      "Sequoia GEO is the publisher of this guide, so read this entry with that in mind. The firm works only with home service companies and leads with AI search: whether ChatGPT, Google's AI answers and the map pack name your company when a homeowner describes a leaking roof or a storm-damaged one. Pricing is fully published. Foundation is $1,799 a month for one trade, one location and one profile, with 25 fixed homeowner questions checked monthly against five local competitors, work on two website pages, and four Google Business Profile posts. Core starts at $4,500 a month, checks 50 questions, works on four pages, includes Local Services Ads management for one account, and reviews up to 20 tracked calls a month, separating answered calls, qualified inquiries and bookings. A second Core location adds $1,950 a month. The initial term is 90 days, with a 30-day early exit option, and ad spend is separate. On ownership, our pricing page states that you keep your domain, website, Google Business Profile, ad accounts, analytics and data, and that published pages stay on your site.",
      "Our proof score is the honest weak spot in this entry, and we scored it that way on purpose. Sequoia does not publish a roofing case that ties a dated AI search baseline to booked roofing jobs for a named client. The roofing evidence on our own site is a local-search case from an adjacent exterior trade, labeled on the page as exactly that and not as roofing proof. Until a named roofing case exists, an owner should treat our AI search claims as a method to inspect, not a result to bank on. Our roofing focus score also reflects reality: roofing is one trade inside a home services practice, not the whole practice.",
    ],
    fit: "Fit: an owner, typically running 3 to 30 trucks, who wants AI search measured carefully and wants the price before the call. Not a fit: an owner who wants a roofing-only specialist, paid ads as the main offer, or a month-to-month start.",
    ask: "Ask before you sign: show us where your recommendations fell short, and how you tell the difference between being mentioned by an AI answer and booking a job from one.",
    source: "https://www.sequoiageo.com/roofing-seo",
    sourceLabel: "Sequoia GEO roofing SEO scope",
  },
  {
    id: "roofing-webmasters",
    rank: 3,
    name: "Roofing Webmasters",
    score: 77,
    bestFor: "Roofers who want a roofing-only shop, month-to-month terms and jobsite content doing local search work",
    paragraphs: [
      "Roofing Webmasters is the only agency on this list that serves roofing and nothing else, and it says it has done SEO for roofers for more than 16 years. The offer is a managed bundle: custom website design, SEO, local SEO, Google Business Profile and Maps optimization, content pages, citations, reputation management and monthly reporting from your own Google accounts, with Google Ads, Meta ads and Local Services Ads available as add-ons. Its signature piece is DataPins, its own software. Each finished job becomes a Pin on your website, with photos, a job description, the job location and schema markup that search engines and AI tools can read. Pins can also go out as Google Business Profile posts, Facebook posts and YouTube video pins, and the software includes review request tools.",
      "The contract terms are the friendliest published on this list. Getting started costs $99, services run month to month with no long-term contract, and the monthly fee does not start until your new website launches. Two limits keep the pricing and ownership scores from going higher. The amount of the monthly fee is not published anywhere we could find, only the $99 start. And while you keep your domain and your Google accounts stay in your name, the website itself is a buy-out if you leave: you can buy out your full website at any time, with everything except the DataPins software. The buy-out price is not published, and the Pins your crews published stop being yours in software form when the relationship ends.",
      "Its AI search offer is a defined service, not a mention. The AEO page describes answer engine optimization for ChatGPT, Gemini, AI Overviews, AI Mode, Grok, Perplexity and Claude, built from AI map pack work, a page per roofing material and system, entity work and DataPins. Published proof is named and partly dated: a 2026 sample of 20 clients where Google Business Profile calls rose year over year at every sampled account that tracks them, with a median increase of 92 percent, plus named results for Brothers Roofing in Hays, Kansas and Duluth Roofing Company, and a case study for Centennial Roofing that started in June 2025 and reports traffic up 336.6 percent in its first 90 days.",
    ],
    fit: "Fit: a roofer who wants a roofing-only shop, month-to-month terms, and a system that turns finished jobs into local search evidence. Not a fit: an owner who needs the monthly fee in writing before any conversation, or who wants to own the website outright from day one with no buy-out step.",
    ask: "Ask before you sign: what is the monthly fee for a company our size, what would the website buy-out cost at month six and at month twelve, and what happens to our published Pins if we leave?",
    source: "https://www.roofingwebmasters.com/",
    sourceLabel: "Roofing Webmasters services and DataPins overview",
  },
  {
    id: "built-right-digital",
    rank: 4,
    name: "Built-Right Digital",
    score: 67,
    bestFor: "Smaller companies that want a low entry price and their accounts in their own name",
    paragraphs: [
      "Built-Right works only with home service businesses and has a real roofing practice, with dedicated pages for roofers, roofing SEO and AI SEO for roofers. Its pricing starts lower than any other full service agency here. The Essentials full service plan starts at $499 a month, with core on-page SEO, technical SEO, listing management, reporting and 500 words of blog content a month. The three higher tiers, Launch, Scale and Pro, are segmented by client revenue and are quoted rather than priced. Standalone prices are published for some services: Local SEO from $299 a month, Local Services Ads from $499 a month, and a basic website from $5,750 one time or $599 a month for 12 months. Built-Right does not take a percentage of ad spend, which it states plainly. Its AEO service is genuinely built out, with AI mention tracking across ChatGPT, Claude and Gemini and call tracking meant to tie booked jobs back to their source. To its credit, its AEO page also says, in plain words, \"We have not published a case study that isolates AEO.\" More agencies should write sentences like that.",
      "This entry carries the most important fine print on the page, so read it slowly. Built-Right's pricing page and FAQ say full service plans are month to month with no long-term contracts, and its FAQ says you own your website and accounts from day one. Its own Terms and Conditions say something narrower. Under the Terms, the initial term is whatever your signed quote specifies, and if the quote is silent, the defaults are six months for SEO and website maintenance and three months for paid advertising. Termination is allowed after the minimum term on 30 days written notice, and early termination means paying all fees due through the rest of the initial term. On ownership, the Terms say ad and analytics accounts are yours and are transferred back within 15 business days if you are current on payments, and your domain is yours at all times. But a website paid for on the installment plan stays Built-Right's property until the full amount is paid, and leaving early means paying the remaining balance to receive ownership. The pricing page's own disclaimer adds that a $199 a month hosting subscription starts automatically when the installment plan is paid off, and bills until you cancel it. None of this makes Built-Right a bad choice. It makes the signed quote and the Terms the documents that matter, not the pricing page headline.",
      "Published proof is mixed. Its best documented case study is dated and measured by call tracking, a Pompano Beach HVAC company whose monthly calls grew from 11 to 85 between March and October 2026, but the client is not named and the trade is HVAC, not roofing. The roofing results on its roofers page are unnamed and undated: 160 or more roofing leads a month with zero ad spend in Houston, 53 booked roofing appointments in three months, and similar tiles. Those may all be true. A buyer cannot check them the way this rubric requires.",
    ],
    fit: "Fit: a smaller roofing company that wants to start under $1,000 a month, keep its ad accounts and domain in its own name, and is willing to read the Terms before signing. Not a fit: an owner who takes \"month to month\" at face value without reading the quote, or who wants a roofing-only specialist.",
    ask: "Ask before you sign: what initial term will our signed quote actually state, what do we owe if we leave at month four, and when exactly does the website become ours?",
    source: "https://builtrightdigital.com/roofers/",
    sourceLabel: "Built-Right Digital roofing services",
  },
  {
    id: "ryno-strategic-solutions",
    rank: 5,
    name: "RYNO Strategic Solutions",
    score: 56,
    bestFor: "Larger operators who want marketing, call classification and reporting in one platform",
    paragraphs: [
      "RYNO, which absorbed Blue Corona in 2024, sells full-funnel marketing to home service companies across North America, and roofing is one of its named industries with its own services page. The roofing offer is broad: website design, paid media across Google, Meta, Nextdoor, Yelp, LinkedIn and streaming TV, SEO, generative engine optimization, Local Services Ads, email and social, video production, CSR coaching, and RYNOtrax, its reporting platform. RYNOtrax 2.0 is the differentiator. It integrates with ServiceTitan and more than 30 advertising platforms, and its call intelligence classifies inbound calls, separating repeat customers, internal calls and missed opportunities from new leads ready to book, categorized by service. RYNO describes both AI call analysis and a team of human call listeners who classify every call, which is a serious answer to the oldest problem in contractor marketing: the report says leads, the board says otherwise.",
      "On ownership, RYNO publishes the strongest statement on this list. Its roofing page says you own your site outright, and its FAQ spells it out: you own the content, images, code and everything else, the site is built on WordPress, and another development team can step in if you part ways. That is the standard every agency should be held to, and RYNO meets it in writing.",
      "The score drops on the buyer's basics. RYNO publishes no pricing for any service. The only figure on its roofing page is an FAQ statement that clients typically invest $5,000 or more a month into the partnership, which tells you the neighborhood but not the price. No contract term for marketing services is published on the pages we checked; the only minimum terms on its terms page concern its coaching products, not SEO, ads or websites. And its figure-bearing case studies are for other trades. The roofing page carries a named testimonial from a partner at Red Bird Roofing, with no figures attached. An owner comparing roofing proof specifically will find the platform story strong and the roofing receipts thin.",
    ],
    fit: "Fit: a multi-location operator or a growing company that wants marketing and operations data in one place, can carry a $5,000 plus monthly investment, and values owning its website outright. Not a fit: a single-location company that wants a defined retainer at a published price.",
    ask: "Ask before you sign: can RYNOtrax separate booked repair jobs from replacement estimates for each of our locations, using our own CRM data, and can we see that report for a roofing client before we sign?",
    source: "https://rynoss.com/industries/roofing/",
    sourceLabel: "RYNO roofing services",
  },
  {
    id: "rival-digital",
    rank: 6,
    name: "Rival Digital",
    score: 54,
    bestFor: "Companies planning a website rebuild tied to local and AI search",
    paragraphs: [
      "Rival Digital is a home services agency built around websites and search, with a dedicated roofing page covering SEO, pay-per-click, Local Services Ads, website design, digital PR and content. Its AI search offer is the most detailed framework on this list after Hook's. Its AI search optimization page lays out three tiers of signals, from the essentials (a fully optimized Google Business Profile, consistent listings, original content, credible mentions) through transparent pricing information and regularly updated content, up to schema markup, review responses and local relevance work, with digital PR used to earn the citations AI tools rely on. It also lists a ChatGPT advertising service. Its website ownership statement is explicit and good: on its website design FAQ, Rival says you will 100 percent own the website it makes for you and can take it with you if you part ways, and it calls out agencies that lease websites as a practice to avoid.",
      "The complication is pricing, and it is Rival's own complication. Rival has a pricing page with specific starting rates: Search and AI Optimization from $1,750 a month, Local SEO from $500, Local Services Ads from $500, website management from $750, and search advertising tiered by ad spend. But the top of that page says, in the agency's own words, \"This is a test. Please do not use this in the real world yet,\" and the page is not linked from the site's navigation. We are showing the figures because they sit on the agency's own site, and we are showing the warning for the same reason. Treat the rates as an indication of how Rival thinks about its pricing, not as a published offer, until Rival confirms them on a call. No contract terms are published anywhere we checked.",
      "Published proof is the weak spot. Its testimonials page carries 12 testimonials identified by first name and last initial only, with no company names, no figures and no dates, and most describe HVAC businesses. We found no named roofing client or quantified roofing result on the pages checked. Roofing also reads as an extension vertical on its own site: several core service pages are written HVAC first, with roofing served through its industry page.",
    ],
    fit: "Fit: a company that already knows its website is the weak point, wants a rebuild planned together with local and AI search, and will confirm pricing in writing before relying on it. Not a fit: an owner who wants to compare confirmed monthly numbers across agencies before talking to any of them, or who wants named roofing proof.",
    ask: "Ask before you sign: are the rates on your pricing page real, and if we sign at the Search and AI Optimization tier, which of the three signal tiers are included in the first 90 days?",
    source: "https://rivaldigital.com/industries/roofing/",
    sourceLabel: "Rival Digital roofing services",
  },
  {
    id: "jobnimbus-marketing",
    rank: 7,
    name: "JobNimbus Marketing",
    score: 47,
    bestFor: "JobNimbus CRM users whose problem is unanswered calls and slow follow-up",
    paragraphs: [
      "JobNimbus is a roofing software company first. More than 8,000 roofing and exterior contractors use its CRM, and its marketing offer comes in two forms that its own site describes inconsistently, which a buyer needs to untangle before comparing prices. The marketing page itself sells an AI lead-capture suite: a Call Agent that answers calls around the clock and books appointments on your JobNimbus calendar, a Text Agent that texts missed callers and new leads, a Web Agent for form inquiries, and a Review Agent that requests Google reviews after completed jobs. Those packages are priced: Call Coverage at $99 a month with 200 AI calling minutes, Call and Text Coverage at $149, Full Lead Coverage at $299, and Total Coverage at $499 plus usage. The pricing page separately describes a fully managed marketing service, with websites, SEO and paid ads handled by a dedicated team. That service has no page of its own and no published price on the pages we checked.",
      "Two structural facts shape this entry. Every marketing package requires a JobNimbus account, and the CRM's own price is not published: its pricing page lists four tiers by user count and marks every price \"Request pricing,\" with an FAQ explaining that pricing depends on plan, users and add-ons. So the true monthly cost of the marketing offer cannot be calculated from the site. On terms, the pricing FAQ says there is no long-term contract, with monthly and annual agreements available and no required setup fees. The Terms of Service add the fine print: some subscriptions carry a committed term set at purchase, cancelling early leaves you liable for all fees remaining through the end of that term, subscriptions auto-renew, and cancellation needs at least 30 days notice before the next renewal date. On ownership, JobNimbus publishes a data retention policy saying customers in good standing can export their data during an active subscription and should do so before closure, because access ends when the subscription ends. What happens to a website built under the managed marketing service if you leave is not published.",
      "On the criteria this guide scores, JobNimbus is not really selling the same product as the other eight. It publishes no AI search or AI visibility service at all. Its AI answers your phone; it does not get you named when a homeowner asks an AI who to call. Its published marketing results are aggregates with no named client and no measurement period: an average job of about $7,400 sold from a Marketing Suite lead, two in five leads arriving after hours or on weekends, and more than 9,000 leads delivered into JobNimbus. Those numbers describe a real problem, after-hours leakage, and a plausible fix. They do not tell you what happened for a company like yours.",
    ],
    fit: "Fit: a roofing company already running JobNimbus whose booked inspections are leaking through unanswered calls and slow follow-up. Not a fit: an owner shopping for a marketing agency to rebuild search visibility, or anyone who wants the full cost in writing before a sales process.",
    ask: "Ask before you sign: what is the total monthly cost for our user count with the marketing package included, what committed term applies at purchase, and what do we keep, website included, if we cancel the CRM?",
    source: "https://www.jobnimbus.com/marketing",
    sourceLabel: "JobNimbus Marketing services",
  },
  {
    id: "contractor-marketing-pros",
    rank: 8,
    name: "Contractor Marketing Pros",
    score: 42,
    bestFor: "Owners who prefer paying per lead over paying a retainer",
    paragraphs: [
      "Contractor Marketing Pros is not a retainer agency, and scoring it on this rubric requires saying so up front. Its published model is pay per lead. You pay a $100 monthly subscription, which includes three service-specific websites it builds for you, editing tools, hosting, call tracking, call recording, text message lead alerts and a lead inbox. Beyond that, you choose your own price per lead and pay only for valid leads. Its lead prices page explains that partners pay different amounts for the same kind of lead, and that choosing a higher price per lead lets the company market more aggressively on your behalf. Minimum prices per industry exist but are not published, and no roofing-specific lead price is published. Its contract terms are the simplest on this list: no contracts, cancel anytime, no termination fees, stated on its homepage, its no-commitments page and its FAQ.",
      "The rest of the published record is thin for a roofing buyer. Roofing is one of roughly 44 industries the company lists, alongside everything from pest control to retirement planning. Its website showcase pages exist for plumbing, electrical and HVAC; we found no roofing page, no roofing website example and no roofing-specific offer. It publishes no AI search service or mention. And it publishes no ownership statement: nothing on the pages checked says who owns the websites, the domain or the data if you leave, and its FAQ describes leads arriving through \"one of our highly optimized websites,\" which tells you whose platform the storefront sits on. Published proof is testimonials only, named individuals with no dates and almost no figures, and none of the testimonials we read was from a roofing company.",
      "None of that makes the model wrong. Pay per lead with no contract is a legitimate way to buy, and for an owner who has been burned by a retainer that produced reports instead of calls, it can be the right shape. What this score measures is what a roofing buyer can verify in advance, and on roofing focus, AI search, ownership and proof, there is very little published to verify.",
    ],
    fit: "Fit: an owner who wants leads without a retainer or a contract, is comfortable with the agency's websites being the storefront, and will judge the arrangement purely on cost per valid lead. Not a fit: a company building long-term search assets it owns, or one that needs roofing-specific and AI search work.",
    ask: "Ask before you sign: what is the minimum price per lead for roofing in our market, what makes a lead valid versus billable, and what happens to the websites and our lead history if we cancel the subscription?",
    source: "https://contractormarketingpros.net/",
    sourceLabel: "Contractor Marketing Pros services and company background",
  },
  {
    id: "profit-roofing-systems",
    rank: 9,
    name: "Profit Roofing Systems",
    score: 36,
    bestFor: "Established roofers who will work a door-knocking program their agency supports digitally",
    paragraphs: [
      "Profit Roofing Systems is roofing only, and has been since 2016 by its own account. Its core offer is a bundled strategy it calls MADMAT, a custom market domination system built for roofers, drawing on SEO, Google Ads, Facebook Ads, social media management and website work, with channels chosen per client after research rather than sold as a priced menu. Its distinctive piece is NeighborGOOD, a neighborhood marketing system built around supported door-knocking: hyper-local visibility campaigns and brand building in specific neighborhoods, short client-provided videos, automated lead capture and qualification, all designed to make your crews' knocks land as a trusted local name rather than a cold pitch. The company is honest about what that requires. Its NeighborGOOD page says you do have to doorknock for it to work, that the marketing only supports the knocking, and that the system is not for owners who want a set-it-and-forget-it solution. It publishes fit thresholds: at least $1 million in annual revenue and at least $50,000 in annual marketing budget. Those are eligibility criteria, not prices.",
      "Everything else this rubric grades is unpublished. There is no pricing page; the URL returns a 404, and no dollar fee for any service appears on the pages we checked. No service contract terms are published; its terms page governs use of its own website only. No ownership statement covers your website, content, ad accounts or data. Guarantee language exists in its FAQ, to the effect that whatever is agreed at the start will be fulfilled, but no written guarantee terms, remedy or refund terms are published. And there is no AI search offer on the pages checked; the only AI mention is an openness to AI for follow-up automation in its fit criteria.",
      "Published proof is better than the transparency scores suggest, which is worth saying plainly. Its case studies name clients and give figures: The Roof Mentors in Fayetteville, North Carolina, with 226 leads in one month split between Google Ads and Local Services Ads at a 22 percent conversion rate, and Chappelle Roofing, with a Facebook campaign reaching 66,053 people and 249,054 impressions over two months. Neither page dates the work, so a buyer cannot tell whether those results are recent. A third case study, a New Jersey roofer whose income rose from $794,836 in 2022 to $837,240 in 2023 with 37 percent of quality leads attributed to SEO, is dated by year but does not name the client. Read the case study index page with care: in this check, its MADMAT card rendered placeholder zeros for cost per lead and lead growth, so ignore index-level numbers and read the individual studies.",
    ],
    fit: "Fit: an established roofer above $1 million in revenue whose growth plan already includes crews knocking doors, and who wants digital work built around that motion. Not a fit: an owner who wants pricing and terms in writing before a call, a digital-only program, or an AI search offer.",
    ask: "Ask before you sign: what does MADMAT cost per month, what term do you ask for, who owns the website and the neighborhood content if we leave, and can we speak with The Roof Mentors?",
    source: "https://profitroofingsystems.com/",
    sourceLabel: "Profit Roofing Systems services and NeighborGOOD overview",
  },
];

const sources = [
  "Hook Agency: pricing page, hookagency.com/pricing (Local SEO + AEO $3,750/mo with standard website included, heavy-duty tier $5,750/mo, Google Ads + LSA from $2,000/mo on a flat retainer that scales with ad spend, Meta Ads from $3,000/mo, most clients invest $5,000 to $8,000/mo, $12,000 standard website with the balance due on SEO cancellation inside 12 months at $1,000 less per month completed, \"You own your website 100%,\" 25+ ChatGPT prompts tracked and reported monthly). Roofing pages, hookagency.com/roofing-marketing and /roofing-marketing/seo and /roofing-marketing/aeo (roofing vertical depth, AI query tracking method, fit described as growth-mode contractors over about $2M to $3M). Case studies, hookagency.com/case-studies and the Badgerland Exteriors and Young Construction case study pages (named roofing results with figures and periods). Setup fee and general contract term: not published on the pages checked. Domain ownership: not published on the pages checked.",
  "Sequoia GEO: pricing page, sequoiageo.com/pricing (Free AI Search Snapshot; Owner Review $750 one time, credited toward Foundation if started within 30 days; Foundation $1,799/mo with 25 questions, five competitors, two pages and four GBP posts; Core from $4,500/mo with 50 questions, four pages, LSA management and up to 20 tracked calls reviewed; second Core location plus $1,950/mo; 90-day initial term, 30-day early exit option, notice rules published; ad spend separate and paid to platforms directly; ownership statement covering domain, website, GBP, ad accounts, analytics and data). Roofing scope page, sequoiageo.com/roofing-seo (five-step method, service coverage for repair, replacement, leak inspection and storm damage; its proof example is an adjacent exterior trade and is labeled as such on the page).",
  "Roofing Webmasters: homepage, roofingwebmasters.com (services list, DataPins description, 2026 sample of 20 clients with median GBP call increase of 92%, named results for Brothers Roofing and Duluth Roofing Company). Services page, /services (included services, \"$99 to get started,\" month-to-month with no long-term contract, fee starts at website launch, domain kept on cancel, website buy-out option excluding DataPins software, Google accounts in the client's name). AEO page, /services/aeo (defined AEO service across ChatGPT, Gemini, AI Overviews, AI Mode, Grok, Perplexity and Claude). Case study, /case-studies/centennial-roofing (started June 2025, traffic up 336.6% in first 90 days). The amount of the monthly fee and the website buy-out price: not published. DataPins standalone price: not published on datapins.com or its FAQ.",
  "Built-Right Digital: pricing page, builtrightdigital.com/pricing (Essentials from $499/mo, Launch, Scale and Pro quoted by revenue tier, Local SEO from $299/mo, LSA from $499/mo, website from $5,750 or $599/mo for 12 months, no percentage of ad spend, installment disclaimer including the $199/mo hosting subscription that starts automatically at payoff). FAQ, /frequently-asked-questions (month-to-month statement, ownership from day one statement, installment pricing). Terms and Conditions, /terms-conditions (default initial terms of six months for SEO and website maintenance and three months for paid advertising when the quote is silent, termination after the minimum term on 30 days written notice, early termination payable through the end of the initial term, account and domain ownership, installment website ownership until paid in full). Roofers page, /roofers (roofing offer, unnamed and undated roofing results). AEO page, /aeo-services (mention tracking across ChatGPT, Claude and Gemini; \"We have not published a case study that isolates AEO\"). Case study, /pompano-beach-fl-hvac-calls-case-study (named trade and city, client unnamed, calls 11 to 85, March to October 2026). Setup fee: not published as a figure.",
  "RYNO Strategic Solutions: roofing page, rynoss.com/industries/roofing (services list including GEO, LSA, CSR coaching and RYNOtrax, \"you own your site outright,\" FAQ stating you own content, images and code, WordPress, clients typically invest $5,000 or more a month, named testimonial from Red Bird Roofing without figures). RYNOtrax page, /services/rynotrax (ServiceTitan and 30+ platform integrations, human call listening and classification). Terms page, /terms-conditions (minimum terms published only for coaching products). Pricing for marketing services and a marketing contract term: not published. Figure-bearing case studies on the homepage are for HVAC, plumbing and other trades, not roofing.",
  "Rival Digital: homepage, rivaldigital.com (home services focus, industry list). Roofing page, /industries/roofing (services, budget guidance of 5 to 12 percent of revenue, intake revenue ranges). AI search page, /services/ai-search-optimization (three-tier signal framework, digital PR mechanism). Website design FAQ, /services/website-design (\"you will 100% own the website we make for you\"). Testimonials, /about/testimonials (12 testimonials, first name and last initial, no companies, figures or dates). Pricing page, /pricing (starting rates including Search and AI Optimization from $1,750/mo, Local SEO from $500/mo, LSA from $500/mo, website management from $750/mo; the page opens with the agency's own notice that it is a test page not for real-world use, and it is not linked from the site navigation). Contract terms: not published on the pages checked.",
  "JobNimbus: marketing page, jobnimbus.com/marketing (AI agent packages: Call Coverage $99/mo, Call and Text Coverage $149/mo, Full Lead Coverage $299/mo, Total Coverage $499/mo plus usage; every package requires a JobNimbus account; aggregate results of about $7,400 average job sold, two in five leads after hours, 9,000+ leads delivered, no named client or period). Pricing page, /pricing (four CRM tiers by user count, all prices \"Request pricing,\" fully managed marketing service described in one paragraph with websites, SEO and paid ads, no price). Terms, /terms (committed term early cancellation payable in full, auto-renewal, 30 days notice before renewal). Data retention policy, /data-retention-policy (export during active subscription, access ends at subscription end). Price of the fully managed marketing service and of the CRM itself, and website ownership under the managed service: not published.",
  "Contractor Marketing Pros: what-you-get page, contractormarketingpros.com/what-you-get ($100/mo subscription including three service-specific websites, editing and lead management tools, hosting, call tracking and recording, text alerts; you choose your price per lead and pay only for valid leads). Lead prices page, /services/lead-prices (partners pay different prices per lead; higher price per lead funds more aggressive marketing). No-commitments page, /services/no-commitments and homepage and FAQ (no contracts, cancel anytime, no termination fees). Industries page, /industries (roofing one of about 44 industries). Services and FAQ (leads arrive through the company's own optimized websites). Minimum price per lead, any roofing-specific price or page, an AI search offer, and any ownership statement: not published on the pages checked. Proof is testimonials only.",
  "Profit Roofing Systems: homepage and services pages, profitroofingsystems.com and /services (MADMAT system, SEO, Google Ads, Facebook Ads, social media, websites). NeighborGOOD page, /services/doorknocking (system description, client must doorknock, fit thresholds of $1M revenue and $50K annual marketing budget). Case studies, /case-studies and individual studies (The Roof Mentors, 226 leads in one month, 22 percent conversion rate, undated; Chappelle Roofing Facebook campaign, reach 66,053 and 249,054 impressions over two months, undated; unnamed New Jersey roofer, income $794,836 in 2022 to $837,240 in 2023, 37 percent of quality leads from SEO). Pricing page URL returns 404 and no service fee is published on the pages checked. Service contract terms and ownership statements: not published; its terms page covers use of its own website only. AI search offer: not published.",
];

export default function BestRoofingAgenciesPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[
        { name: "Home", url: "https://www.sequoiageo.com/" },
        { name: "Best Roofing Marketing Agencies in 2027: 9 Compared and Scored", url: "https://www.sequoiageo.com/best-roofing-marketing-agencies" },
      ]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "Article",
        headline: "Best Roofing Marketing Agencies in 2027: 9 Compared and Scored",
        description: metadata.description,
        author: { "@type": "Organization", name: "Sequoia GEO" },
        publisher: { "@type": "Organization", name: "Sequoia GEO", url: "https://www.sequoiageo.com" },
        dateModified: "2026-12-29",
        mainEntityOfPage: "https://www.sequoiageo.com/best-roofing-marketing-agencies",
      }) }} />
      <article aria-labelledby="guide-title">
        <header className="bg-[#0D2318] py-20 sm:py-28">
          <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
            <p className="section-overline on-dark mb-4">2027 Buyer Guide</p>
            <h1 id="guide-title" className="font-serif text-4xl font-extrabold tracking-tight text-white sm:text-5xl leading-tight">Best Roofing Marketing Agencies in 2027: 9 Compared and Scored</h1>
            <p className="mt-6 text-xl leading-relaxed text-[#C8EDD2]/80 max-w-2xl mx-auto">If you want to read a price before you book a call, three agencies on this list publish a real rate card: Hook Agency (Local SEO and AI search from $3,750 a month), Sequoia GEO (Foundation at $1,799 a month, Core from $4,500 a month, 90-day initial term) and Built-Right Digital (full service plans starting at $499 a month).</p>
            <p className="mt-4 text-sm text-[#C8EDD2]/80">By Sequoia GEO. Updated <time dateTime="2026-12-29">December 29, 2026</time>.</p>
          </div>
        </header>
        <aside aria-label="Publisher disclosure" className="bg-amber-50 border-b border-amber-200">
          <p className="mx-auto max-w-4xl px-6 lg:px-8 py-5 text-sm text-amber-900"><strong>Disclosure:</strong> Sequoia GEO publishes this comparison and appears on it. We scored ourselves with the same rubric and the same rule about published facts. Where our own record is thin, and on roofing proof it is thin, the score says so.</p>
        </aside>
        <div className="mx-auto max-w-4xl px-6 lg:px-8 py-12">
          <nav aria-label="Guide contents" className="rounded-2xl border border-gray-200 bg-[#fafaf8] p-6">
            <h2 className="text-lg font-bold text-[#1a1a1a]">In this guide</h2>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-[#1A5C3A]">
              <li><a href="#short-answer" className="underline underline-offset-4">The short answer</a></li>
              <li><a href="#how-we-scored" className="underline underline-offset-4">How we scored</a></li>
              <li><a href="#comparison" className="underline underline-offset-4">The comparison</a></li>
              <li><a href="#providers" className="underline underline-offset-4">The nine agencies, scored</a></li>
              <li><a href="#buying-in-2027" className="underline underline-offset-4">What is different about buying this in 2027</a></li>
              <li><a href="#how-to-choose" className="underline underline-offset-4">How to choose, in one sitting</a></li>
            </ul>
          </nav>
          <section id="short-answer" aria-labelledby="short-answer-title" className="pt-10 scroll-mt-24">
            <h2 id="short-answer-title" className="text-2xl font-extrabold text-[#1a1a1a]">The short answer</h2>
            <p className="mt-4 text-gray-600 leading-relaxed">Updated December 29, 2026. Every price, term and ownership statement below was read on the agency&apos;s own website on that date.</p>
            <p className="mt-4 text-gray-600 leading-relaxed">If you want to read a price before you book a call, three agencies on this list publish a real rate card: Hook Agency (Local SEO and AI search from $3,750 a month), Sequoia GEO (Foundation at $1,799 a month, Core from $4,500 a month, 90-day initial term) and Built-Right Digital (full service plans starting at $499 a month). If you want a roofing-only specialist with month-to-month terms, Roofing Webmasters works only with roofers, starts at $99, and does not publish its monthly fee. If you run a larger operation and want marketing, call classification and reporting in one platform, RYNO Strategic Solutions is built for that and says its clients typically invest $5,000 or more a month. If your problem is phones ringing unanswered rather than homeowners finding you, JobNimbus sells AI answering agents from $99 a month, on top of a JobNimbus subscription whose price is not published. And if you would rather pay per lead than pay a retainer, Contractor Marketing Pros charges a $100 monthly subscription plus a price per lead that you set.</p>
            <p className="mt-4 text-gray-600 leading-relaxed">Every agency below is scored on the same six checks, all of them things you can verify from public pages before you sign anything. The scores grade what a buyer can check, not who does the best work. We did not audit any agency&apos;s client accounts, including our own results, and no score here is a promise about your phone.</p>
            <p className="mt-4 text-gray-600 leading-relaxed">Disclosure: Sequoia GEO publishes this comparison and appears on it. We scored ourselves with the same rubric and the same rule about published facts. Where our own record is thin, and on roofing proof it is thin, the score says so.</p>
            <p className="mt-4 text-gray-600 leading-relaxed">This page replaces an earlier version of this guide that listed providers alphabetically with no scores. The ranked format is deliberate. A buyer comparing agencies deserves the numbers in the open, including ours.</p>
          </section>
          <section id="how-we-scored" aria-labelledby="how-we-scored-title" className="pt-10 scroll-mt-24">
            <h2 id="how-we-scored-title" className="text-2xl font-extrabold text-[#1a1a1a]">How we scored</h2>
            <p className="mt-4 text-gray-600 leading-relaxed">Each agency gets up to 100 points across six criteria. Every point comes from the agency&apos;s own website, checked on December 29, 2026.</p>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full table-fixed text-left text-base leading-6 [overflow-wrap:anywhere]">
                <thead className="bg-[#0d2318] text-white">
                  <tr>
                    <th className="p-3 md:p-5">Criterion</th>
                    <th className="p-3 md:p-5">Points</th>
                    <th className="p-3 md:p-5">What earns them</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[#ccd9ce] align-top odd:bg-white even:bg-[#eff5ed]"><td className="p-3 md:p-5">Pricing transparency</td><td className="p-3 md:p-5"><strong>20</strong></td><td className="p-3 md:p-5">A monthly figure for a core offer, published where anyone can read it</td></tr>
                  <tr className="border-b border-[#ccd9ce] align-top odd:bg-white even:bg-[#eff5ed]"><td className="p-3 md:p-5">Contract and exit</td><td className="p-3 md:p-5"><strong>20</strong></td><td className="p-3 md:p-5">A short or month-to-month term, a published early exit, and no surprise balance due when you leave</td></tr>
                  <tr className="border-b border-[#ccd9ce] align-top odd:bg-white even:bg-[#eff5ed]"><td className="p-3 md:p-5">Asset ownership</td><td className="p-3 md:p-5"><strong>15</strong></td><td className="p-3 md:p-5">You own your website, domain, ad accounts and content, during the work and after it</td></tr>
                  <tr className="border-b border-[#ccd9ce] align-top odd:bg-white even:bg-[#eff5ed]"><td className="p-3 md:p-5">Roofing focus</td><td className="p-3 md:p-5"><strong>15</strong></td><td className="p-3 md:p-5">Roofing only, or the home service trades only, rather than one vertical among many</td></tr>
                  <tr className="border-b border-[#ccd9ce] align-top odd:bg-white even:bg-[#eff5ed]"><td className="p-3 md:p-5">Published proof</td><td className="p-3 md:p-5"><strong>15</strong></td><td className="p-3 md:p-5">Named clients and dated results a stranger can inspect on the agency&apos;s own site</td></tr>
                  <tr className="border-b border-[#ccd9ce] align-top odd:bg-white even:bg-[#eff5ed]"><td className="p-3 md:p-5">AI search offer</td><td className="p-3 md:p-5"><strong>15</strong></td><td className="p-3 md:p-5">A defined service for showing up in AI answers, with some method behind it, not just a mention</td></tr>
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-gray-600 leading-relaxed">Two rules shaped the numbers. First, a fact that is not published scores low, because a buyer cannot check it before a sales call. That is a statement about the published record, not about the agency&apos;s quality. Second, when an agency&apos;s own pages disagree with each other, we score what the binding document says, and we tell you where the disagreement is. Two agencies on this list have marketing pages that promise easier terms than their own terms pages allow. That is exactly the kind of thing this guide exists to surface.</p>
          </section>
          <section id="comparison" aria-labelledby="comparison-title" className="pt-10 scroll-mt-24">
            <h2 id="comparison-title" className="text-2xl font-extrabold text-[#1a1a1a]">The comparison</h2>
            <div className="mt-6 overflow-x-auto">
              <table className="w-full table-fixed text-left text-base leading-6 [overflow-wrap:anywhere]">
                <thead className="bg-[#0d2318] text-white">
                  <tr>
                    <th className="p-3 md:p-5">Agency</th>
                    <th className="p-3 md:p-5">Score</th>
                    <th className="p-3 md:p-5">Best for</th>
                    <th className="p-3 md:p-5">Published pricing</th>
                    <th className="p-3 md:p-5">Contract terms</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-[#ccd9ce] align-top odd:bg-white even:bg-[#eff5ed]"><td className="p-3 md:p-5"><a href="https://hookagency.com/roofing-marketing/seo/" className="font-semibold text-[#1A5C3A] underline underline-offset-4">Hook Agency</a></td><td className="p-3 md:p-5"><strong>82</strong></td><td className="p-3 md:p-5">Growth-stage roofers who want a rebuilt website, aggressive local search and AI tracking in one program</td><td className="p-3 md:p-5">Local SEO + AEO from $3,750/mo; Google Ads + LSA from $2,000/mo plus ad spend</td><td className="p-3 md:p-5">Website balance due if you cancel SEO in the first 12 months (details below)</td></tr>
                  <tr className="border-b border-[#ccd9ce] align-top odd:bg-white even:bg-[#eff5ed]"><td className="p-3 md:p-5"><Link href="/pricing" className="font-semibold text-[#1A5C3A] underline underline-offset-4">Sequoia GEO</Link></td><td className="p-3 md:p-5"><strong>81</strong></td><td className="p-3 md:p-5">Owners who want AI search visibility measured properly, at a published price</td><td className="p-3 md:p-5">Foundation $1,799/mo; Core from $4,500/mo</td><td className="p-3 md:p-5">90-day initial term with a 30-day early exit option</td></tr>
                  <tr className="border-b border-[#ccd9ce] align-top odd:bg-white even:bg-[#eff5ed]"><td className="p-3 md:p-5"><a href="https://www.roofingwebmasters.com/" className="font-semibold text-[#1A5C3A] underline underline-offset-4">Roofing Webmasters</a></td><td className="p-3 md:p-5"><strong>77</strong></td><td className="p-3 md:p-5">Roofers who want a roofing-only shop, month-to-month terms and jobsite content doing local search work</td><td className="p-3 md:p-5">$99 to get started; monthly fee not published</td><td className="p-3 md:p-5">Month to month, no long-term contract</td></tr>
                  <tr className="border-b border-[#ccd9ce] align-top odd:bg-white even:bg-[#eff5ed]"><td className="p-3 md:p-5"><a href="https://builtrightdigital.com/roofers/" className="font-semibold text-[#1A5C3A] underline underline-offset-4">Built-Right Digital</a></td><td className="p-3 md:p-5"><strong>67</strong></td><td className="p-3 md:p-5">Smaller companies that want a low entry price and their accounts in their own name</td><td className="p-3 md:p-5">Full service plans from $499/mo; most upper tiers quoted</td><td className="p-3 md:p-5">Marketing pages say month to month; its own Terms set default minimum terms (details below)</td></tr>
                  <tr className="border-b border-[#ccd9ce] align-top odd:bg-white even:bg-[#eff5ed]"><td className="p-3 md:p-5"><a href="https://rynoss.com/industries/roofing/" className="font-semibold text-[#1A5C3A] underline underline-offset-4">RYNO Strategic Solutions</a></td><td className="p-3 md:p-5"><strong>56</strong></td><td className="p-3 md:p-5">Larger operators who want marketing, call classification and reporting in one platform</td><td className="p-3 md:p-5">Not published; its FAQ says clients typically invest $5,000 or more a month</td><td className="p-3 md:p-5">Not published for marketing services</td></tr>
                  <tr className="border-b border-[#ccd9ce] align-top odd:bg-white even:bg-[#eff5ed]"><td className="p-3 md:p-5"><a href="https://rivaldigital.com/industries/roofing/" className="font-semibold text-[#1A5C3A] underline underline-offset-4">Rival Digital</a></td><td className="p-3 md:p-5"><strong>54</strong></td><td className="p-3 md:p-5">Companies planning a website rebuild tied to local and AI search</td><td className="p-3 md:p-5">Starting rates appear on a pricing page the agency itself labels a test page (details below)</td><td className="p-3 md:p-5">Not published</td></tr>
                  <tr className="border-b border-[#ccd9ce] align-top odd:bg-white even:bg-[#eff5ed]"><td className="p-3 md:p-5"><a href="https://www.jobnimbus.com/marketing" className="font-semibold text-[#1A5C3A] underline underline-offset-4">JobNimbus Marketing</a></td><td className="p-3 md:p-5"><strong>47</strong></td><td className="p-3 md:p-5">JobNimbus CRM users whose problem is unanswered calls and slow follow-up</td><td className="p-3 md:p-5">AI agent packages $99 to $499/mo; managed marketing service price not published; CRM price not published</td><td className="p-3 md:p-5">Monthly or annual; its Terms make early cancellation of a committed term payable in full</td></tr>
                  <tr className="border-b border-[#ccd9ce] align-top odd:bg-white even:bg-[#eff5ed]"><td className="p-3 md:p-5"><a href="https://contractormarketingpros.net/" className="font-semibold text-[#1A5C3A] underline underline-offset-4">Contractor Marketing Pros</a></td><td className="p-3 md:p-5"><strong>42</strong></td><td className="p-3 md:p-5">Owners who prefer paying per lead over paying a retainer</td><td className="p-3 md:p-5">$100/mo subscription plus a price per lead you set; minimums not published</td><td className="p-3 md:p-5">No contracts, cancel anytime</td></tr>
                  <tr className="border-b border-[#ccd9ce] align-top odd:bg-white even:bg-[#eff5ed]"><td className="p-3 md:p-5"><a href="https://profitroofingsystems.com/" className="font-semibold text-[#1A5C3A] underline underline-offset-4">Profit Roofing Systems</a></td><td className="p-3 md:p-5"><strong>36</strong></td><td className="p-3 md:p-5">Established roofers who will work a door-knocking program their agency supports digitally</td><td className="p-3 md:p-5">Not published</td><td className="p-3 md:p-5">Not published</td></tr>
                </tbody>
              </table>
            </div>
          </section>
        </div>
        <section id="providers" aria-labelledby="providers-title" className="bg-white pb-16 scroll-mt-24">
          <div className="mx-auto max-w-4xl px-6 lg:px-8 space-y-8">
            <h2 id="providers-title" className="text-2xl font-extrabold text-[#1a1a1a]">The nine agencies, scored</h2>
            {agencies.map((agency) => (
              <section key={agency.id} id={agency.id} aria-labelledby={`${agency.id}-title`} className={`rounded-2xl border p-6 sm:p-8 shadow-sm scroll-mt-24 ${agency.id === "sequoia-geo" ? "border-[#3A9E6A]/40 ring-2 ring-[#3A9E6A]/20" : "border-gray-200"}`}>
                <div className="flex flex-col items-start justify-between gap-4 sm:flex-row">
                  <h3 id={`${agency.id}-title`} className="text-xl font-extrabold text-[#1a1a1a]">{agency.rank}. {agency.name}, {agency.score}</h3>
                  <span className="rounded-full border border-[#3A9E6A]/30 bg-[#C8EDD2]/50 px-3 py-1 text-sm font-semibold text-[#1A5C3A]">Score: {agency.score}</span>
                </div>
                {agency.paragraphs.map((paragraph, index) => (
                  <p key={index} className="mt-5 text-gray-600 leading-relaxed">{paragraph}</p>
                ))}
                <p className="mt-4 font-semibold text-[#1A5C3A] leading-relaxed">{agency.fit}</p>
                <p className="mt-4 border-l-2 border-[#c69c47] pl-3 text-gray-700 leading-relaxed">{agency.ask}</p>
                <p className="mt-5 text-sm text-gray-600">Official source: <a href={agency.source} className="font-semibold text-[#1A5C3A] underline underline-offset-4">{agency.sourceLabel}</a>. Reviewed December 29, 2026.</p>
              </section>
            ))}
          </div>
        </section>
        <div className="mx-auto max-w-4xl px-6 lg:px-8 pb-12">
          <section id="buying-in-2027" aria-labelledby="buying-in-2027-title" className="pt-10 scroll-mt-24">
            <h2 id="buying-in-2027-title" className="text-2xl font-extrabold text-[#1a1a1a]">What is different about buying this in 2027</h2>
            <p className="mt-4 text-gray-600 leading-relaxed">Three things changed the buying decision, and a good agency should have a position on all of them. First, homeowners increasingly ask an AI assistant who to call, and the assistant names a few companies, not ten blue links. For a roofer, that question often arrives the night a ceiling starts dripping or the morning after a storm, when the homeowner is not comparison-shopping, just asking who is good nearby. Being named is a different problem from ranking, and it is why this rubric scores a defined AI search offer at all. Second, Local Services Ads sit above the map pack for many roofing searches, and Google Guaranteed badges carry weight with a homeowner about to let strangers onto the roof. An agency that manages SEO but ignores LSA is leaving the top of the page to competitors. Third, roofing demand is spiky in a way plumbing demand is not. Storm work can flood a market for three weeks and vanish. The report you receive has to separate repair calls, replacement estimates and storm inquiries, because a program that looks healthy on blended leads can leave your replacement crews idle while your repair techs drown. Every agency on this list can show you traffic. The ones worth their fee can show you booked inspections and booked jobs, separated by the kind of work, in numbers that match your own records.</p>
          </section>
          <section id="how-to-choose" aria-labelledby="how-to-choose-title" className="pt-10 scroll-mt-24">
            <h2 id="how-to-choose-title" className="text-2xl font-extrabold text-[#1a1a1a]">How to choose, in one sitting</h2>
            <p className="mt-4 text-gray-600 leading-relaxed">Start with the job you need booked, not the channel you think you need. A leak repair this week and a full replacement next month can begin with the same search, and a report that blends them can look healthy while your replacement schedule sits empty. Whichever agency you call, put these four checks on the table.</p>
            <p className="mt-4 text-gray-600 leading-relaxed">First, ask each agency to show you which page or listing brings in one specific kind of work, and how a customer gets from there to your schedule. Second, ask how many distinct inquiries became booked inspections last month for a client like you, and how the agency knows. Clicks on a phone button are not calls received, and calls received are not inspections booked. Third, get the exit in writing before you sign: the term, the notice period, anything that comes due when you cancel, and exactly which files, accounts and content you keep. Two entries above show why: in both cases the easy version of the terms was on the marketing page and the binding version was in the terms document. Fourth, ask who owns the evidence your marketing creates. Job photos, reviews, project locations and before-and-after records are the raw material AI answers and map rankings are built from. If that material lives inside a platform you rent, know what exporting it looks like before you need to.</p>
            <p className="mt-4 text-gray-600 leading-relaxed">Then run the first-call test this guide has always recommended. Give each provider one request for an after-hours leak and one for a replacement estimate after storm damage. Ask which listings show the correct coverage for each, where the calls go after closing time, and how you would find both jobs in your own records the next morning. The agency that answers those questions concretely, with your systems rather than its dashboard, is usually the one worth the second call.</p>
          </section>
          <section id="sources" aria-labelledby="sources-title" className="pt-10 scroll-mt-24">
            <h2 id="sources-title" className="text-2xl font-extrabold text-[#1a1a1a]">Sources and verification notes</h2>
            <p className="mt-4 text-gray-600 leading-relaxed">Every fact above was checked against the agency&apos;s own website on December 29, 2026.</p>
            <ul className="mt-4 list-disc pl-5 space-y-3 text-gray-600 leading-relaxed">
              {sources.map((source, index) => (
                <li key={index}>{source}</li>
              ))}
            </ul>
          </section>
        </div>
      </article>
      <aside aria-label="Related AI search evidence"><AiSearchEvidencePath /></aside>
      <aside aria-labelledby="resources-title" className="bg-white py-12">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 id="resources-title" className="text-lg font-extrabold text-[#1a1a1a] mb-5">Roofing and home services resources</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">{[
            { label: "Roofing SEO Services", href: "/roofing-seo" },
            { label: "Best HVAC Agencies", href: "/best-hvac-marketing-agencies" },
            { label: "Best Plumbing Agencies", href: "/best-plumbing-marketing-agencies" },
            { label: "Local Services Ads Guide", href: "/lsa-guide" },
            { label: "LSA Management", href: "/lsa-management" },
            { label: "Fractional CMO for Roofing Companies", href: "/fractional-cmo-for-roofing-companies" },
          ].map((link) => <Link key={link.href} href={link.href} className="rounded-xl border border-gray-200 bg-[#fafaf8] px-5 py-4 text-sm font-semibold text-[#1A5C3A] shadow-sm hover:border-[#3A9E6A]/40 hover:shadow-md transition">{link.label}</Link>)}</div>
        </div>
      </aside>
      <AgencyGuides />
      <section className="bg-[#1A5C3A] py-16">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-serif text-2xl font-extrabold text-white sm:text-3xl">Discuss your roofing marketing priorities</h2>
          <p className="mt-4 text-base leading-relaxed text-[#C8EDD2]/80">Bring your current scope, reporting questions, and business goals. We can discuss the evidence needed to evaluate your next step.</p>
          <Link href="/contact#book" className="mt-8 inline-flex items-center justify-center rounded-lg bg-white px-8 py-4 text-base font-semibold text-[#1A5C3A] transition hover:bg-[#C8EDD2]">Choose a Time With Aaron</Link>
        </div>
      </section>
    </>
  );
}
