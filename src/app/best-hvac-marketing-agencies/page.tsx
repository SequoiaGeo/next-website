import FaqJsonLd from "@/components/FaqJsonLd";
import Link from "next/link";
import { providers } from "@/data/agency-providers";
import AgencyTable, { sequoia, type ComparisonEntry } from "@/components/AgencyTable";
import AgencyGuides from "@/components/AgencyGuides";
import { hvacGuideDate as buyerStudyDate } from "@/data/ai-scope";

const title = "Best HVAC Marketing Agencies in 2027";
const path = "/best-hvac-marketing-agencies";
const description = "Compare five HVAC marketing agencies on price and scope. See when a consultant, a local crew for jobsite content or a follow-up tool could fill the gap.";
export const metadata = {
  title, description,
  other: { "dcterms.modified": buyerStudyDate },
  alternates: { canonical: "https://www.sequoiageo.com" + path },
  openGraph: { type: "article", title, description, modifiedTime: buyerStudyDate, url: path, images: ["/og-image.png"] },
};

const faqs = [
  {
    question: "Should I hire an HVAC marketing consultant or an agency?",
    answer: "If your team can change the website, run ads and check dispatch records, a consultant can help decide where to spend next. If those tasks keep landing on the owner, ask an agency to name the people who will do them. Give both the same test. You have two open install slots next week. Who will follow up on unsold estimates, who will adjust the ads and who will check which jobs booked?",
  },
  {
    question: "Do I need an HVAC marketing agency near me?",
    answer: "Local access matters when you need someone to film a changeout, interview a homeowner or ride along with a technician. Ask who visits, how often and what travel costs. For search and ads, ask each firm to map the ZIP codes your crews can reach profitably and explain how it will spot leads outside that area.",
  },
  {
    "question": "How did you compare the providers?",
    "answer": "We checked published prices, contract and exit terms, ownership, trade experience, client evidence and AI search services. Entries are grouped by the work they do and listed alphabetically. We did not audit client accounts."
  },
  {
    "question": "Which HVAC marketing agencies publish their pricing?",
    "answer": "Sequoia GEO lists Foundation at $1,799 per month and Core from $4,500. Rival Digital labels its pricing page as a test, so confirm your quote. Contractor Commerce starts at $450 per month plus setup for online quoting software."
  },
  {
    "question": "Why are software products on a list of marketing agencies?",
    "answer": "Contractor Commerce provides online quoting. Hatch helps follow up on existing inquiries. We list these tools separately so you can weigh the cost of software against hiring someone to manage your marketing."
  },
  {
    "question": "Can a provider pay for a better position?",
    "answer": "No. We do not sell placement in this comparison. Review the linked sources and ask each provider for a written offer."
  },
  {
    "question": "Who publishes this list?",
    "answer": "Sequoia GEO publishes this guide and sells services included in the comparison. We label our entry and link to our pricing so you can check our terms directly."
  },
  {
    "question": "What should I ask an HVAC marketing agency before I sign?",
    "answer": "Ask which page or listing brings in one specific kind of work, and how a customer gets from there to your dispatch board. Ask how many distinct inquiries became booked visits last month for a client like you, and how the provider knows. Get the exit in writing before you sign: the term, the notice period, anything that comes due when you cancel, and exactly which files, accounts, and content you keep. And ask for repair and replacement results separately, because a blended report can look healthy while your installation schedule sits empty."
  }
];

const entries: ComparisonEntry[] = [
  {
    name: "Lemon Seed Marketing",
    category: "Marketing agencies",
    fit: "Owners working on a brand launch or a seasonal marketing plan",
    price: "Confirm with provider.",
    term: "Confirm with provider.",
    ask: "Who adjusts the plan when our install crews fill up but our service technicians have openings, and how would we see that adjustment in the work?",
    source: providers.lemon.source,
    notes: [
      "Lemon Seed Marketing is a brand and marketing strategy agency that works exclusively with the trades. Its offer is the story layer most agencies skip: brand identity, marketing strategy, social media and graphic design, run by people who describe themselves as your marketing coach and brand strategist. Its Great American Brand Story program rebrands home service companies wholesale, logo, vehicle wraps and the rest, and its site shows named client work, including HVAC companies. For an owner whose trucks, uniforms and website all tell different stories, that is a real problem solved.",
      "Lemon Seed publishes no pricing, no contract terms and no ownership statement on the pages we checked. It shows no defined AI search offer, at a moment when AI answers are starting to route HVAC calls. Its proof is brand work you can look at, not dated marketing results. None of that makes it a bad brand partner.",
      "Fit: an owner working on a brand launch, a rebrand or a seasonal marketing plan, who already has lead flow handled. Not a fit: an owner whose board is empty this week, or who is shopping for search and AI visibility work.",
    ],
  },
  {
    name: "Rival Digital",
    category: "Marketing agencies",
    fit: "Shops planning a website refresh tied to local and AI search, who want prices per service",
    price: "Confirm by quote. Its pricing page is labeled as a test.",
    term: "Ask for the minimum term for each service.",
    ask: "How will you protect our best service pages, and their call tracking, through a rebuild, and what term and notice period come with the Search & AI Optimization plan?",
    source: "https://rivaldigital.com/pricing/",
    notes: [
      "Rival Digital offers websites, local SEO and AI search work. Its pricing page lists starting rates but also calls the page a test. Ask for a written quote for the services you need before comparing monthly costs.",
      "Ask who will preserve your local pages, redirects and call tracking if the website changes.",
    ],
  },
  {
    name: "RYNO Strategic Solutions",
    category: "Marketing agencies",
    fit: "Multi-location operators who want marketing and operations data in one platform",
    price: "Request a service quote.",
    term: "Confirm the term. Its FAQ says clients own the website and assets.",
    ask: "Can RYNOtrax separate booked repair jobs from replacement estimates for each of our locations, using our own ServiceTitan data?",
    source: providers.ryno.source,
    notes: [
      "RYNO, which absorbed Blue Corona in 2024, sells full-funnel marketing to home service companies across North America, with a clear tilt toward larger operators. Its differentiator is RYNOtrax, a reporting platform that integrates with ServiceTitan and more than 30 advertising platforms, aimed at showing a lead's path from search to sale. It also runs a CSR coaching program, which is rare on this list and matters more than most owners expect: a booked-job problem is often a phone problem. Its site carries named case studies with figures.",
      "Its published FAQ answers the question directly: if you hire RYNO, you own 100 percent of every asset it creates for you, including your website, code, content and imagery. Against that, RYNO publishes no pricing and no contract terms. Its pricing page asks about your revenue and starts a conversation.",
      "Fit: a multi-location operator, a franchise or a private-equity-backed group that wants marketing and operations data in one place, across brands if needed. Not a fit: a single-location shop that wants a defined SEO retainer at a published price.",
    ],
  },
  {
    name: "Scorpion",
    category: "Marketing agencies",
    fit: "Owners who want one vendor for website, ads, intake and revenue reporting",
    price: "Confirm with provider.",
    term: "Typically 12 months for technology and SEO. Ads typically month to month",
    ask: "If we leave at the end of the term, exactly what do we receive, in what formats, and what would a rebuild cost us in time?",
    source: providers.scorpion.source,
    notes: [
      "Scorpion is a technology and marketing platform that serves home services alongside other verticals. Its home services pages describe website development on its own content management system, SEO, AI search, advertising, Local Services Ads and intake tools, tied together by a revenue attribution product called RevenueMAX. Ask for a sample report showing which HVAC calls produced booked appointments.",
      "Scorpion publishes no pricing. Its own FAQ says it typically requires a 12-month contract for its marketing technology and for SEO, while digital advertising is typically month to month. On ownership, Scorpion says your content and assets come back to you if you leave, and you receive your website's static files, but the site itself runs on Scorpion's system, so leaving means rebuilding the website on another platform. That is a workable arrangement for some owners and a lock-in for others, and it is published clearly enough to decide with your eyes open.",
      "Fit: an owner who wants one vendor accountable for the website, the ads, the intake and the revenue report, including multi-location and franchise operations. Not a fit: an owner who wants to own the website platform outright, see a price first, or avoid a 12-month commitment.",
    ],
  },
  sequoia,
  {
    name: "Contractor Commerce",
    category: "Online quoting software",
    fit: "Shops that want homeowners to price and buy systems online, on the shop's own site",
    price: "Ignite from $450/month plus $500 setup. Check transaction fees.",
    term: "Monthly or annual billing (annual saves 10%). Cancellation terms not published",
    ask: "What does a dispatcher receive when someone requests a price outside our service area, and what happens to our product catalog and pricing data if we cancel?",
    source: "https://www.contractorcommerce.com/pricing/",
    notes: [
      "Contractor Commerce is software, not an agency. It turns a contractor's own website into an online store for HVAC work: homeowners browse real pricing, compare good, better and best options, see financing, and can check out or book, including after hours when the office is closed. Its pricing is fully published, which is rare on this list and rarer among software vendors. Ignite, quoting only, is $450 a month. Launch is $750 a month, Grow is $1,500 a month and Scale is $2,250 a month. Setup fees run from $500 to $1,000 depending on the plan, transaction plans carry a $150 per-sale fee, and annual billing saves 10 percent. It integrates with ServiceTitan and is a certified ServiceTitan app.",
      "Cancellation terms are not published on the pricing page. The proof on its site is named and specific, including a plumbing and HVAC company describing a system sold the first day the store was live, and revenue figures attributed to the platform. Those are the vendor's own published claims, presented as claims. And the AI in this product guides a buying conversation on your site. It does not work on whether AI assistants name your company in the first place, which is a different problem.",
      "Fit: a shop with traffic already coming to its website, a sales process that can work the quotes the site produces, and pricing it is willing to show. Not a fit: a shop whose problem is getting found in the first place, or an owner who wants the marketing done for them.",
    ],
  },
  {
    name: "Hatch",
    category: "Lead follow-up software",
    fit: "Shops with an existing inquiry pipeline and unworked estimates",
    price: "Not published. Plans set by revenue tier",
    term: "Annual agreement, billed monthly per location. Renewal and cancellation set in the order form",
    ask: "Can our staff review replies and stop automated follow-up the moment a customer books, and what exactly does the annual agreement say about cancellation?",
    source: "https://www.usehatchapp.com/",
    notes: [
      "Hatch handles phone, text and email inquiries and can follow up on open estimates. Ask for a demonstration using a replacement estimate that your comfort advisor sent yesterday. Check whether your dispatcher can stop the sequence when the homeowner books.",
      "Hatch publishes no dollar pricing. Its plans are set by your revenue tier and by how much conversation volume you need. One term is published and worth knowing before the demo: every Hatch plan is an annual agreement, billed monthly per location, with the exact billing start, renewal and cancellation terms set in the order form rather than on the public site.",
      "Fit: a shop with an existing inquiry pipeline, unworked estimates and after-hours calls going to voicemail. Not a fit: a shop that needs to be found first. Hatch works the demand you already have. It does not create it, and it is not an AI search product.",
    ],
  },
];

export default function Guide() {
  return (
    <>
      <AgencyTable keys={entries} modified={buyerStudyDate} title={title} path={path}
        question="If your repair board is full but your install crews have openings, who can bring in more replacement estimates?"
        description={description}
        tip="Ask for two reports from the same ZIP code. One should show emergency repairs booked. The other should show replacement estimates scheduled and how many sold."
      />
      <section className="bg-[#fafaf8] py-16">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 className="text-2xl font-bold">Already have someone handling ads?</h2>
          <p className="mb-8 mt-3 text-lg">If the gap is in unpaid search, ask for a replacement page, Google profile update and AI answer check in one proposal. <Link className="font-semibold underline" href="/agency-guides/hvac-ai-search#compare-providers">Compare five HVAC search providers</Link> before you change the rest of your marketing team.</p>
          <h2 className="text-xl font-extrabold text-[#1a1a1a] mb-6">Related Resources</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { label: "Check what your current agency handles", href: "/resources/ai-search-with-your-current-agency" },
              { label: "Compare ChatGPT recommendations", href: "/resources/ai-recommendation-comparison" },
              { label: "Get a second opinion", href: "/audit" },
              { label: "HVAC SEO Services", href: "/hvac-seo" },
              { label: "HVAC Industry Statistics", href: "/hvac-statistics" },
              { label: "LSA Statistics 2026", href: "/local-services-ads-statistics" },
              { label: "LSA Management", href: "/lsa-management" },
              { label: "Free LSA Guide", href: "/lsa-guide" },
              { label: "Fractional CMO for HVAC Companies", href: "/fractional-cmo-for-hvac-companies" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-5 py-4 text-sm font-semibold text-[#1A5C3A] shadow-sm hover:border-[#3A9E6A]/40 hover:shadow-md transition"
              >
                {link.label}
                <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
            ))}
          </div>
        </div>
      </section>
      <FaqJsonLd faqs={faqs} />
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <p className="section-overline mb-4 text-center">Questions</p>
          <h2 className="text-center text-3xl font-extrabold text-[#0D2318]">Questions before you sign</h2>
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
