import FaqJsonLd from "@/components/FaqJsonLd";
import AgencyTable, { sequoia, type ComparisonEntry } from "@/components/AgencyTable";
import AgencyGuides from "@/components/AgencyGuides";
import { comparisonDate } from "@/data/comparison-date";

const title = "Best AI SEO Agencies for Home Services in 2027";
const path = "/best-ai-seo-agencies-home-services";
const description = "Compare ten providers on pricing, terms and what they can show you about calls and booked work.";
export const metadata = {
  title, description,
  other: { "dcterms.modified": comparisonDate },
  alternates: { canonical: "https://www.sequoiageo.com" + path },
  openGraph: { type: "article", title, description, modifiedTime: comparisonDate, url: path, images: ["/og-image.png"] },
};

const faqs = [
  {
    question: "Why is Sequoia GEO included on a page Sequoia publishes?",
    answer:
      "A buyer searching for an AI SEO agency may reasonably consider Sequoia alongside other providers. That creates a conflict, so it is disclosed. Readers should verify Sequoia's public claims, references, availability, and fit independently.",
  },
  {
    question: "Does an AI SEO agency replace a traditional SEO agency?",
    answer:
      "Not automatically. AI Search depends heavily on the same crawlability, useful content, accurate business information, authority, and user experience that support conventional SEO. The right operating model depends on who can verify and execute the complete work without creating conflicting ownership.",
  },
  {
    question: "What proof should a home service company request?",
    answer:
      "Ask for the same homeowner questions over time, dated observations, source records, correction log, measurement definitions, implementation examples, client references where permission exists, and a clear explanation of which results remain unverified.",
  },
];
const entries: ComparisonEntry[] = [
  {
    name: "CI Web Group",
    category: "Marketing agencies",
    fit: "Companies ready to rebuild on a new platform and pay for AI work by the credit",
    price: "Plans $600 to $8,000/mo plus a one-time website build. AI agent work $10 per credit",
    term: "Month to month, 30 days written notice, fees non-refundable",
    ask: "Walk us through the export we receive if we leave in month eight, file by file, and what a rebuild of the exported site would cost us in time.",
    source: "https://ciwebgroup.com/featured-customers/grayducttechnologies",
    notes: [
      "CI Web Group is the most changed company on this list since we last checked it in August. It has rebuilt its offer around its own platform, Hydra OS, and an agent it calls the Hydra SEO / AEO / GEO Agent, which works the live site and bills by the credit: $10 per credit, 100-credit minimum, published on its own comparison pages. Machine-readable structure, including schema, answer-first content and an llms.txt file, ships with the website build. Ongoing search work runs through a credit plan that CI says most clients fund at a few hundred dollars a month up to about $3,000 a month per market and service category. Marketing plans overall are published as month to month, typically $600 to $8,000 a month, plus a one-time website build that runs from $2,500 to $235,000 depending on size, with monthly maintenance on top.",
      "The terms reward a careful read, in both directions. There is no long-term contract and no cancellation fee, and leaving takes 30 days written notice. CI also publishes, in its terms, that fees are earned when paid and are non-refundable, that paid fees stay non-refundable if you leave, and that your content stays available for export for 30 days after termination before it may be deleted. On ownership, its marketing pages say you own your site, domain and data, and its cancellation page explains the handoff platform by platform. For a Hydra OS site, the platform itself does not transfer. Your content does, along with a static snapshot of the live site. Its terms add that deliverables are licensed rather than assigned unless your agreement says otherwise. None of this is hidden. All of it should be read before the build starts, not after.",
      "Its published proof is the most dated and sourced in this comparison: named plumbing and HVAC clients with figures tied to specific reporting windows in the spring of 2026, including a plumbing company whose traffic multiplied in its first 28 days on the new platform. Its focus is trades-led rather than trades-only. Its own pages also name professional services, franchise organizations and private equity among the buyers it serves, and its terms and its marketing pages do not describe the scope the same way.",
      "Fit: a company that already knows it needs a new website, is comfortable on a platform it will not own outright, and wants AI work itemized by the credit. Not a fit: an owner who wants to keep an existing WordPress site, a flat retainer, or refunds on the table.",
    ],
  },
  {
    name: "First Page Sage",
    category: "Marketing agencies",
    fit: "Companies that want a content-led GEO program and no contract",
    price: "$6,000 to $12,000/mo, stated in its own published pricing research",
    term: "Month to month, stated on its service pages",
    ask: "Which of your GEO results came from companies that sell to homeowners rather than to other businesses, and can we speak with one?",
    source: "https://firstpagesage.com/company/",
    notes: [
      "First Page Sage is a content-led SEO and GEO firm whose published book leans enterprise and B2B: SaaS, healthcare, fintech, manufacturing and law firms fill most of its client list, and home services is one of eight industry programs it runs, covering residential HVAC, plumbing and electrical plus commercial mechanical contractors. Its GEO method is published in real detail. A combined campaign publishes six to seven pieces of content a month, and its HVAC page puts seven deliverables a month on combined campaigns and six on GEO-only work.",
      "On money, First Page Sage is month to month and says so plainly and repeatedly: no long-term contracts, on its homepage, its services page and its HVAC page. The price is harder to find. No service page publishes one. The figure that exists is in the firm's own October 2026 pricing research report, which lists First Page Sage itself at $6,000 to $12,000 a month on monthly deliverable credits, month to month from the first month. That is a real published number from the firm's own site, and it sits where an enterprise-leaning firm usually sits. What a deliverable credit buys, and any setup fee, are not published. On ownership, the firm states that your team fully owns the content it produces for your website. Website, domain and ad account ownership are not addressed on the pages checked. Its case studies are detailed but mostly anonymized, and none of its published case studies is a home service company. The HVAC proof is aggregate figures without a named client.",
      "Fit: a larger home service company, or a group with commercial work, that wants a content and authority program aimed at AI recommendations and is comfortable at an enterprise price with no contract. Not a fit: a residential operator who wants a local specialist, a published rate card, or proof from a named contractor.",
    ],
  },
  {
    name: "Hook Agency",
    category: "Marketing agencies",
    fit: "Shops that want local search and AI tracking in one bundled product",
    price: "Local SEO + AEO from $3,750/month",
    term: "With the included site, canceling SEO in year one leaves a website balance of $12,000 less $1,000 per completed month.",
    ask: "How many of the tracked ChatGPT prompts cover the towns where you want replacement work, and can you see the prompt history month over month?",
    source: "https://hookagency.com/pricing/",
    notes: [
      "Hook sells websites and search marketing to home service companies only, out of Minneapolis, and it sells AI search as part of the core product rather than an add-on. The product is called Local SEO + AEO, published at $3,750 a month, and the pricing page states what the AEO half includes: at least 25 ChatGPT prompts, tracked and reported monthly, alongside local rankings and Google Business Profile visibility. Google Ads and Local Services Ads management starts at $2,000 a month plus ad spend, and Hook says most clients invest $5,000 to $8,000 a month across services. Its pricing page names clients with figures, including a Michigan mechanical contractor credited with 35 new organic rankings five months after a website redesign.",
      "Its SEO agreements run 12 months before going month to month. Hook's own December 2026 explanation of its exit terms says the agreement has a three-month minimum, and leaving inside year one takes 10 days notice plus half of one month's fee. A standard website, priced at $12,000, is included with Local SEO + AEO, and if you cancel the SEO work inside the first 12 months the rest of the website price comes due, $12,000 less $1,000 for each month completed. Hook states plainly that you own your website and your ad account.",
      "Fit: a growth-stage shop that already planned to rebuild its website, wants ChatGPT tracking it can hold the agency to, and can carry $5,000 or more a month in total marketing cost. Not a fit: a small shop looking for a low monthly fee, or an owner who wants out in the first year without a balance coming due.",
    ],
  },
  {
    name: "iPullRank",
    category: "Marketing agencies",
    fit: "Enterprise and mid-market brands that need AI search strategy at scale",
    price: "Confirm with provider.",
    term: "Confirm with provider.",
    ask: "Which of your current AI search clients sells to homeowners in defined service areas, and what did the smallest engagement you would take actually cost?",
    source: "https://ipullrank.com/",
    notes: [
      "iPullRank is, by its own homepage, a pioneering enterprise and mid-market AI search agency, and nothing in its published material aims at a local operator. Its AI search offer is genuinely deep. The firm publishes a method it calls Relevance Engineering, a GEO service, and an AI Search Strategy Program staged by company size, with published deliverables that scale from a keyword portfolio and audits at the entry stage to passage-level relevance evaluations, full cross-platform competitive analysis and an executive roadmap at the top. Every engagement includes a measurement plan and monthly reporting. If the question were only who publishes the most sophisticated AI search thinking, iPullRank would sit near the top of this list.",
      "iPullRank publishes no pricing on any page we checked. It publishes no contract, cancellation or exit terms. Its program descriptions run from a focused 90-day action plan at the entry stage to year-long programs above that, without stating whether those durations are contract minimums. It publishes no ownership statement for websites, domains, content or ad accounts. Its case studies are anonymized by industry and undated. The one we read in full is an enterprise ecommerce SEO study, not an AI search study, and no home services program or client appears anywhere on the pages checked. Local businesses surface only as one possible fit inside its entry stage.",
      "Fit: an enterprise or national brand with internal marketing staff and a web presence large enough to need passage-level relevance work. Not a fit: a home service company of almost any size, on the evidence of iPullRank's own pages.",
    ],
  },
  {
    name: "RYNO Strategic Solutions",
    category: "Marketing agencies",
    fit: "Multi-location operators who want GEO inside a trades-only platform",
    price: "Request a service quote.",
    term: "Not published for marketing services",
    ask: "Can your tracking separate booked repair jobs from replacement estimates for each of our locations, using our own ServiceTitan data, and what does the GEO service cost on top of the base agreement?",
    source: "https://rynoss.com/",
    notes: [
      "RYNO, which absorbed Blue Corona in 2024, sells marketing to the trades only, and its Generative Engine Optimization page is one of the most detailed AI search methods published by anyone here. The page lays out six components: an AI search audit, entity optimization, AI content optimization, local AI search work across profiles, reviews and directories, technical work that includes an llms.txt file and schema, and AI visibility tracking that reports mentions in ChatGPT answers, visibility in Google AI Overviews and inclusion in Perplexity answers across ChatGPT, Gemini, Perplexity, Claude and Copilot. What the page does not publish is a prompt count, a price, or a way to buy the service on its own. Existing clients are told to ask their account manager about it.",
      "The rest of the money record is the same shape. RYNO publishes no pricing for GEO, SEO, websites or ads on the pages we checked, and its published terms say its work runs under a master services agreement and statements of work that are not public, so a buyer cannot read the term, the notice period or the exit before a sales process starts. Its terms do publish one exit detail: call tracking numbers are ported to a provider of your choice on termination, at your expense. On ownership, RYNO is clearer than most. Its industry pages state that you own your website's content, images and code, that its sites are built on WordPress, and that you can take the site with you. Its homepage carries named success stories with figures and timeframes, including a plumbing company that grew qualified leads 72 percent year over year in its first year.",
      "Fit: a multi-location operator or franchise group that wants GEO inside a trades-only platform with ServiceTitan reporting, and is set up to negotiate a master agreement. Not a fit: a single-location shop that wants to read the price and the exit before the first call.",
    ],
  },
  {
    name: "Scorpion",
    category: "Marketing agencies",
    fit: "Owners who want website, ads, intake and AI search in one platform",
    price: "Confirm with provider.",
    term: "Typically 12 months for technology and SEO. Ads typically month to month",
    ask: "If we leave at the end of the term, exactly what do we receive, in what formats, and what would a rebuild on another system cost us in time?",
    source: "https://www.scorpion.co/home-services/",
    notes: [
      "Scorpion is a technology and marketing platform for local businesses, with home services as a dedicated vertical, and it builds AI into a single package it calls RevenueMAX. Its home services page describes AI working at every layer: ranking in AI search results, answering calls and texts around the clock, scoring leads, and shifting budget toward what produces jobs, with reporting on booked jobs by source and cost per booked job. AI search presence is a named deliverable. What Scorpion does not publish is a separate AI search method: no platform list, no prompt tracking detail, and no standalone AI product a buyer can scope before a call.",
      "The commercial record is mixed in a specific way. Scorpion publishes no pricing anywhere we checked, and its FAQ answers the cost question without a figure. Its FAQ does publish the term: typically a 12-month contract for its marketing technology and for SEO, with advertising typically month to month. Its ownership page is the most detailed on this list, and it cuts both ways. Your domain is yours from day one, registered to you. Your website files and content become yours once you complete 12 monthly payments from launch. The content management system never transfers, and the export you receive on exit, pages, content, design files, images, metadata and a URL map, still has to be rebuilt on another platform to run again. Scorpion publishes named client testimonials with figures, including HVAC and plumbing companies, though none of the figures carries a date, and its site-wide revenue claims are stated at different scopes on different pages.",
      "Fit: an owner, including franchise and private-equity-backed operators, who wants one vendor accountable for the website, the ads, the intake and the revenue report. Not a fit: an owner who wants to see a price first, leave inside a year with a working website, or own the platform the site runs on.",
    ],
  },
  {
    name: "Searchbloom",
    category: "Marketing agencies",
    fit: "Mid-market companies that want AI SEO folded into a mature SEO practice",
    price: "Search engagements from $3,000/mo",
    term: "\"No lengthy contracts\". Specifics not published",
    ask: "Which parts of the MERIT playbook apply to a company that sells in one metro, and which of your published cases is closest to a business like ours?",
    source: "https://www.searchbloom.com/ai-seo/faq/",
    notes: [
      "Searchbloom is a search marketing agency serving small business through enterprise, leaning mid-market and enterprise, with home services as one of roughly 25 industry groups it lists. Its AI SEO work is the most formally documented generalist offer here. Searchbloom calls it AI SEO, or Generative Engine Optimization, and delivers it as the evolution of its SEO practice rather than a separate repackaged product. Its framework, named MERIT, was published as a whitepaper in October 2025 and updated in April 2026, and its playbook spells out the pillars: mentions on review platforms and communities, evidence in the form of original research, answer-first relevance, inclusion work covering entity optimization and AI crawler access, and a measurement discipline it calls transformation.",
      "On money, Searchbloom publishes a starting figure for the practice that includes AI SEO: search engagements start at $3,000 a month, rising with market competitiveness, locations and scope, with every strategy custom. There is no AI-specific price, tier table or setup fee on the pages checked. On terms, the firm says it does not use lengthy contracts, and publishes nothing more specific: no initial term, notice period or cancellation terms on the pages checked. Asset ownership is likewise not published. Its proof is named case studies, mostly in ecommerce and paid search and none of them dated on the summary page, plus its own published study of 25 engagements finding that adding a direct expert quote lifted blended AI and organic visibility, over a rolling 90-day window without calendar dates. Home services clients appear in its customer list without results attached, and no home-services AI SEO offer or case is published.",
      "Fit: a mid-market or multi-location company that wants AI search handled inside a mature, documented SEO practice and does not need a trades specialist. Not a fit: a residential contractor who wants a home-services AI product, published contract terms, or ownership in writing before signing.",
    ],
  },
  sequoia,
  {
    name: "Thrive Internet Marketing Agency",
    category: "Marketing agencies",
    fit: "Companies comparing a full-service agency with AI visibility included in standard packages",
    price: "Packages from $500/mo, AI visibility included",
    term: "Month to month per its main site. A 90-day initial sprint per its AI search page",
    ask: "At the package you would actually sell us, how many prompts does ThriveAI track, which engines, and is our start month to month or a 90-day sprint?",
    source: "https://thriveagency.com/digital-marketing-services/ai-seo-services/",
    notes: [
      "Thrive is a full-service agency with clients across most industries, and it treats AI visibility as part of standard SEO rather than a separate product. Its published tool suite, ThriveAI, tracks brand mentions, citations and sentiment across ChatGPT, Gemini, AI Overviews and AI Mode, and benchmarks visibility against competitors. Its dedicated AI search page describes a six-part stack that includes per-engine optimization, citation source acquisition, schema and entity work, prompt-coverage content mapped across 50 to 500 buyer-intent prompts, and AI mention monitoring. That is a more concrete AI offer than most generalist agencies publish.",
      "The money is where a buyer has to slow down. Thrive publishes that its SEO packages start at $500 a month and include AI visibility optimization by default, with no separate upsell. A $500 floor for packages generally is not a price for the AI stack described above, and no tier table or AI-specific figure is published. Its term statements also disagree with each other: the main site says month to month and no long-term contracts, while its AI search page describes a 90-day initial sprint, month to month after that, with no cancellation penalties. Both statements are Thrive's own. Ask which one governs your agreement. Ownership of the website, domain, content and ad accounts during and after an engagement is not published on the pages checked. Its proof includes a named roofing case study for conventional SEO, a plumbing case study reporting monthly leads roughly doubling and AI visibility rising from 19 to 24 percent with the client unnamed in the page body, and its own dated AI referral traffic growth for 2025.",
      "Fit: a company that wants one full-service agency for SEO, ads, content and web, with AI visibility folded in rather than bought as a specialty. Not a fit: an owner who wants an AI search specialist, a published price for the AI work itself, or ownership terms in writing before signing.",
    ],
  },
  {
    name: "WebFX",
    category: "Marketing agencies",
    fit: "Larger operators who want prompt monitoring at scale and a full tier table",
    price: "AI SEO tiers from $3,000/mo to $68,250/mo",
    term: "Six-month commitment, then 15 days written notice before month end",
    ask: "For a company our size, which tier would you actually put us on, how many of the monitored prompts would be local buying questions, and what does the report show when mentions rise but calls do not?",
    source: "https://www.webfx.com/industries/home-services/agency/ai-seo/",
    notes: [
      "WebFX is a full-service agency working across more than 200 industries, and it still publishes the most complete AI SEO rate card on this list. Its AI search product runs through its own platform, OmniSEO. Every tier includes an AI visibility audit across 10 answer engines, competitor analysis, prompt monitoring with monthly scoring, and brand perception analysis. The tiers are priced by how much is monitored: Bronze at $3,000 a month tracks 50 prompts, and the ladder climbs through $5,250, $7,500 and $12,000 to $68,250 at the top, with home services pricing stated to start at $3,000 a month. The page is honest that the table is a planning guide rather than a final quote.",
      "The terms are published in full, which is rarer than it should be, and they are a large company's terms. The pricing table is labeled a six-month commitment. WebFX's published marketing terms say cancellation after the initial term takes written notice 15 days before the end of the term, and after that 15 days before the end of a service month, with a late notice pushing the end date out one more month. On ownership, completed deliverables become yours on final payment. Unfinished work and working files stay WebFX's, and its terms reserve the right to remove created work from the internet until final payment is made. Its hosting terms add a lien on a client's domain and files while associated fees are unpaid. Its published AI proof includes a named client with a 53 percent increase in brand appearances in AI chatbot answers, undated, and its home services page leads with a case from an equipment dealer rather than a home service company.",
      "Fit: a larger operator or multi-location brand that wants prompt monitoring at a scale a small agency cannot staff, and can accept a six-month commitment and a big vendor's paperwork. Not a fit: a single-location shop that wants its AI search run by the person it met on the sales call.",
    ],
  },
];

export default function Guide() {
  return (
    <>
      <AgencyTable keys={entries} title={title} path={path}
        question="When homeowners ask AI who to hire, which companies come up in your service area?"
        description={description}
        tip="Give each agency two questions from your actual service area. Ask for a dated answer, the sources it used and the first change the agency would make. Then ask how a real inquiry reaches your booking records."
      />
      <FaqJsonLd faqs={faqs} />
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <p className="section-overline mb-4 text-center">Questions</p>
          <h2 className="text-center text-3xl font-extrabold text-[#0D2318]">Before choosing an AI SEO agency</h2>
          <div className="mt-10 space-y-4">
            {faqs.map((faq) => (
              <details key={faq.question} className="rounded-xl border border-gray-200 bg-[#fafaf8] p-6">
                <summary className="cursor-pointer font-bold text-[#0D2318]">{faq.question}</summary>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
      <AgencyGuides />
    </>
  );
}
