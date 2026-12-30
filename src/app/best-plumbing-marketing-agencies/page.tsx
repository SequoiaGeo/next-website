import FaqJsonLd from "@/components/FaqJsonLd";
import Link from "next/link";
import AiSearchEvidencePath from "@/components/AiSearchEvidencePath";
import { providers } from "@/data/agency-providers";
import AgencyTable, { sequoia, type ComparisonEntry } from "@/components/AgencyTable";
import AgencyGuides from "@/components/AgencyGuides";
import { comparisonDate } from "@/data/comparison-date";

const title = "Best Plumbing Marketing Agencies in 2027";
const path = "/best-plumbing-marketing-agencies";
const description = "Compare seven agencies by the work they handle, published prices and what you keep when the agreement ends.";
export const metadata = {
  title, description,
  other: { "dcterms.modified": comparisonDate },
  alternates: { canonical: "https://www.sequoiageo.com" + path },
  openGraph: { type: "article", title, description, modifiedTime: comparisonDate, url: path, images: ["/og-image.png"] },
};

const faqs = [
  {
    "question": "How did you compare the providers?",
    "answer": "We checked published prices, contract and exit terms, ownership, trade experience, client evidence and AI search services. Entries are grouped by the work they do and listed alphabetically. We did not audit client accounts."
  },
  {
    "question": "Which plumbing marketing agencies publish their pricing?",
    "answer": "Built-Right Digital lists plans from $499 per month. Check the minimum commitment in the signed proposal. Sequoia GEO lists Foundation at $1,799 per month and Core from $4,500. Ask Rival Digital to confirm its rates because its pricing page is labeled as a test."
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
    "question": "What should I ask a plumbing marketing agency before I sign?",
    "answer": "Ask how the agency separates clicks on a phone button from calls received, and calls received from jobs booked, and ask to see that chain against your own dispatch records. Ask how many distinct inquiries became booked jobs last month for a plumbing company like yours. Get the exit in writing before you sign: the term, the notice period, anything that comes due when you cancel, and exactly which files, accounts, and content you keep, including whether your website runs on a system you can take with you."
  }
];

const entries: ComparisonEntry[] = [
  {
    name: "Built-Right Digital",
    category: "Marketing agencies",
    fit: "Smaller shops that want a low entry price and month-to-month terms",
    price: "Plans from $499/mo, flat retainer",
    term: "Confirm the minimum term in writing. Marketing copy and default contract terms differ.",
    ask: "Which tier would you put a plumbing company of our size in, what does that tier publish each month, and what does the website installment balance look like if we leave at month six?",
    source: "https://builtrightdigital.com/pricing/",
    notes: [
      "Built-Right works only with home service businesses: roofers, HVAC, plumbers, electricians and remodelers. Its pricing starts lower than anyone else on this list. Plans begin at $499 a month on a flat retainer instead of a percentage of ad spend, and the tiers rise from there, with the top tier quoted as custom. The contract terms are the friendliest published here: Full Service plans run month to month, with no long-term contract. Built-Right states that you keep full ownership of your website, domain, hosting and ad accounts. One detail to read carefully: a website built on its 12-month installment plan stays Built-Right's property until the balance is paid in full, and a $199 a month hosting subscription follows. Both facts are published on its pricing page, which is the kind of fine print this guide exists to surface.",
      "Its AI search offer is real but general: generative and answer engine optimization described in its own FAQ, aimed at home services as a group rather than plumbing in particular. Published proof is mostly testimonials and averages, not named case studies with dates.",
      "Fit: a smaller shop that wants to start under $1,000 a month, keep its assets, and stay free to leave. Not a fit: an owner who wants a plumbing-only specialist, or a shop whose main problem is AI search rather than ads.",
    ],
  },
  {
    name: "Plumbing & HVAC SEO",
    category: "Marketing agencies",
    fit: "Established shops that want a trades-only specialist for the long haul",
    price: "Confirm with provider.",
    term: "Confirm with provider.",
    ask: "What does the core program cost per month, what is the setup fee, what term do you ask for, and what do we keep if we leave?",
    source: providers.plumbing.source,
    notes: [
      "Plumbing & HVAC SEO serves plumbing, HVAC and electrical companies. Ask for a current example that separates emergency service calls from larger planned jobs and shows how the agency handled both.",
      "Get the monthly price, minimum term and ownership of the site and tracking numbers in writing.",
      "Fit: an established shop that wants a specialist who has only ever worked in the trades, expects a long engagement, and is comfortable pricing on a call. Not a fit: an owner who comparison-shops on published numbers, or a small shop watching every dollar of monthly commitment.",
    ],
  },
  {
    name: "Rival Digital",
    category: "Marketing agencies",
    fit: "Shops planning a website refresh tied to local and AI search",
    price: "Confirm by quote. Its pricing page is labeled as a test.",
    term: "Ask for the minimum term for each service.",
    ask: "How will you protect our best service pages, and their call tracking, through a rebuild?",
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
    term: "Confirm with provider.",
    ask: "Can RYNOtrax separate booked repair jobs from replacement estimates for each of our locations, using our own ServiceTitan data?",
    source: providers.ryno.source,
    notes: [
      "RYNO, which absorbed Blue Corona in 2024, sells full-funnel marketing to home service companies across North America, with a clear tilt toward larger operators. Its differentiator is RYNOtrax, a reporting platform that integrates with ServiceTitan and more than 30 advertising platforms, aimed at showing a lead's path from search to sale. It also runs a CSR coaching program, which is rare on this list and matters more than most owners expect: a booked-job problem is often a phone problem. Its site carries named case studies with figures, including plumbing clients.",
      "The published material is aimed at companies comparing platforms, not retainers.",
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
      "Scorpion is a technology and marketing platform that serves home services alongside other verticals. Its home services pages describe website development on its own content management system, SEO, AI search, advertising, Local Services Ads and intake tools, tied together by a revenue attribution product. It publishes named client stories with specific figures, which earned it real proof points.",
      "Scorpion publishes no pricing. Its own FAQ says it typically requires a 12-month contract for its marketing technology and for SEO, while digital advertising is typically month to month. On ownership, Scorpion says your content and assets come back to you if you leave, and you receive your website's static files, but the site itself runs on Scorpion's system, so leaving means rebuilding the website on another platform. That is a workable arrangement for some owners and a lock-in for others, and it is published clearly enough to decide with your eyes open.",
      "Fit: an owner who wants one vendor accountable for the website, the ads, the intake and the revenue report, including multi-location and franchise operations. Not a fit: an owner who wants to own the website platform outright, see a price first, or avoid a 12-month commitment.",
    ],
  },
  sequoia,
  {
    name: "Strictly Plumbers",
    category: "Marketing agencies",
    fit: "Plumbing-only shops that want sales training and coaching with their ads",
    price: "Confirm with provider.",
    term: "Confirm with provider.",
    ask: "If our calls went up and our booked jobs stayed flat, what would you change first, and what would it cost?",
    source: providers.strictly.source,
    notes: [
      "Strictly Plumbers is the only agency here that works with plumbers and nobody else. Its founder, Tony Gee, spent 15 years working as a plumber before starting the agency in 2017, and the offer reflects that background: SEO, pay-per-click, websites, Local Services Ads, Facebook advertising, logo and mascot branding, and, unusually, sales training and business coaching for the office. For a shop whose phones ring but whose board stays empty, that last part can matter more than another campaign.",
      "The site says it works with all budgets and publishes no figures, no contract terms and no ownership statement. Its proof is testimonials rather than dated case numbers. It also shows no defined AI search service on the pages we checked, at a moment when AI answers are starting to route plumbing calls.",
      "Fit: a plumbing-only shop that wants a marketer who has actually run a truck, and that values help converting calls as much as generating them. Not a fit: an owner who wants published pricing, a multi-trade agency, or an AI search program.",
    ],
  },
];

export default function Guide() {
  return (
    <>
      <AgencyTable keys={entries} title={title} path={path}
        question="Do you need more drain calls today or more sewer replacement estimates next month?"
        description={description}
        tip="Ask the agency to trace a clogged sink and a sewer replacement from first contact through dispatch. Find out who follows up when a camera inspection leads to an open estimate."
      />
      <p className="mx-auto max-w-5xl px-5 py-6 text-lg">See how we separate clicks on the phone button from calls received in the <Link className="underline" href="/case-studies/kabam-plumbing">KABAM Plumbing case study</Link>. For dispatch teams, see <Link href="/research/ai-search-booked-jobs#servicetitan" className="underline">how to check a booking in ServiceTitan</Link>.</p>
    <AiSearchEvidencePath />
      <section className="bg-white py-12">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 className="text-lg font-extrabold text-[#1a1a1a] mb-5">Related: Plumbing Marketing Resources</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { label: "Plumbing SEO Services", href: "/plumbing-seo" },
              { label: "Plumbing Statistics 2026", href: "/plumbing-statistics" },
              { label: "Local Services Ads Guide", href: "/lsa-guide" },
              { label: "LSA Management Services", href: "/lsa-management" },
              { label: "Best HVAC Agencies", href: "/best-hvac-marketing-agencies" },
              { label: "Fractional CMO for Plumbing Companies", href: "/fractional-cmo-for-plumbing-companies" },
              { label: "Best Plumbing SEO Keywords", href: "/blog/best-plumbing-seo-keywords" },
              { label: "GEO for Plumbers", href: "/geo-for-plumbers" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center justify-between rounded-xl border border-gray-200 bg-[#fafaf8] px-5 py-4 text-sm font-semibold text-[#1A5C3A] shadow-sm hover:border-[#3A9E6A]/40 hover:shadow-md transition"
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
