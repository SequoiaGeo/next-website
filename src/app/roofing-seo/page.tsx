import FieldExpert from "@/components/FieldExpert";
import Link from "next/link";
import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import FreeTools from "@/components/FreeTools";
import InlineLeadForm from "@/components/InlineLeadForm";
import ServiceJsonLd from "@/components/ServiceJsonLd";
import TradeSearchCoverage from "@/components/TradeSearchCoverage";

export const metadata: Metadata = {
  other: { "dcterms.modified": "2026-12-21" },
  title: "Roofing SEO Services Managed by a Home Services Operator",
  description:
    "Roofing SEO built around local visibility, attributable calls, and jobs booked. Aaron Husak's home-services career began in 2006 and includes 13 years as an owner and operator.",
  alternates: {
    canonical: "https://www.sequoiageo.com/roofing-seo",
  },
  openGraph: {
    title: "Roofing SEO Services Managed by a Home Services Operator",
    description:
      "Roofing SEO built around local visibility, attributable calls, and jobs booked. Aaron Husak's home-services career began in 2006 and includes 13 years as an owner and operator.",
    url: "https://www.sequoiageo.com/roofing-seo",
    type: "website",
  },
};

const roofingFaqs = [
  {
    q: "How long does roofing SEO take to produce results?",
    a: "There is no universal timeline. Technical corrections can be verified after release, while crawling, indexing, local visibility, calls, qualified leads, and jobs booked move on different schedules. We establish the baseline first, document releases, and agree on an observation window that fits the market and scope. No agency can promise page one by a fixed date.",
  },
  {
    q: "How much does roofing SEO cost?",
    a: "AI Search Foundation costs $1,799 per month. Core starts at $4,500 per month and includes Local Services Ads management for one location. Both have a 90-day initial term and a 30-day early exit option. The scope depends on the market, the starting point, and the verified constraints. Ad spend is separate, and the business retains ownership of its domain, analytics, ad accounts, and published pages.",
  },
  {
    q: "Do I need roofing SEO if I am already running Google Ads?",
    a: "They can work together, but the right mix depends on demand, cost per qualified lead, booking rate, seasonality, and current organic visibility. Keep paid and organic attribution separate, then shift budget only when lead and booked-job data supports the decision.",
  },
  {
    q: "What makes roofing SEO different from general SEO?",
    a: "Roofing search demand is local, seasonal, and divided across repairs, replacements, storm work, and insurance-related questions. A useful program maps those distinct needs to the services and locations the company can fulfill, then measures which organic inquiries qualify and become booked jobs.",
  },
  {
    q: "How does storm damage affect roofing SEO strategy?",
    a: "Hail and high winds can create abrupt local demand. Before storm season, verify crawl access, location and service information, tracking, phone coverage, and the landing paths used by both organic and paid traffic. Existing visibility may help during a spike, but it does not guarantee that one company captures the demand.",
  },
  {
    q: "What is AI SEO for roofing companies?",
    a: "AI SEO, also called generative engine optimization or GEO, improves the crawlability, accuracy, usefulness, and corroboration of a roofing company's public information, then measures whether relevant AI products mention, cite, recommend, or refer a prospect to it. The foundation remains SEO, and no provider controls the answer an AI product gives.",
  },
  {
    q: "How do I know if my roofing SEO company is performing?",
    a: "Ask for reporting that connects organic visits to valid calls, qualified leads, and booked roofing jobs. Clicks and impressions describe visibility, but they do not prove demand. The report should also show what was released, what remains uncertain, and how duplicate or unqualified inquiries are handled.",
  },
];

export default function RoofingSeoPage() {
  return (
    <>
      <ServiceJsonLd
        serviceType={"Roofing SEO"}
        description={"SEO for roofing companies led by Aaron Husak, whose home-services career began in 2006 and includes 13 years as an owner and operator."}
        url={"https://www.sequoiageo.com/roofing-seo"}
      />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://www.sequoiageo.com/" },
          { name: "Roofing SEO", url: "https://www.sequoiageo.com/roofing-seo" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: roofingFaqs.map((item) => ({
              "@type": "Question",
              name: item.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: item.a,
              },
            })),
          }),
        }}
      />
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#fafaf8] py-14 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#3A9E6A]/30 bg-white px-5 py-2 text-sm font-medium text-[#1A5C3A] shadow-sm mb-6">
              <span className="inline-block h-2 w-2 rounded-full bg-[#3A9E6A]" />
              Roofing SEO Services
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-[#1a1a1a] sm:text-5xl lg:text-6xl">
              Roofing SEO Services Built to Generate{" "}
              <span className="text-[#1A5C3A]">Calls and Jobs Booked</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-gray-600 sm:text-xl">A leak after a storm calls for a different crew and schedule than a full reroof. We check whether Google and AI answers describe both services accurately, show your real coverage area and let homeowners take the right next step for their project.</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-5">
              <a href="#trade-snapshot" data-analytics-source="roofing_seo_snapshot" className="inline-flex min-h-12 items-center rounded-lg bg-[#0D3828] px-5 py-3 font-bold text-white">Get my free AI Search Snapshot</a>
              <Link href="/contact#book" data-analytics-source="roofing_seo_hero_review" className="inline-flex min-h-11 items-center font-semibold underline">Book a 15-minute call</Link>
            </div>
            <FieldExpert job="roof replacements" />
          </div>
        </div>
      </section>
      <section className="bg-white pt-16 pb-16">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="rounded-2xl border border-[#3A9E6A]/20 bg-[#fafaf8] p-7 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-widest text-[#1A5C3A] mb-3">
              Documented Public Evidence
            </p>
            <p className="text-lg font-bold text-[#1a1a1a]">
              Top 3 map-pack coverage across 88% to 96% of the measured service area
            </p>
            <p className="mt-2 text-sm leading-relaxed text-gray-500">
              Luma Exteriors is not a roofing company. It is a premium Austin siding, windows, and
              doors contractor. A May 28, 2026 geo-grid scan placed it in the top three across 88%
              to 96% of its measured service area for two siding queries. Reviews grew from 9 to
              28 while holding a 5.0 rating. This is local-search operating evidence from an
              adjacent exterior trade, not a claim about roofing leads or jobs booked.
            </p>
            <Link
              href="/case-studies/luma-exteriors"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1A5C3A] hover:text-[#0D2318] transition-colors"
            >
              Read the case study
              <svg
                className="h-3.5 w-3.5"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>
      <section className="bg-[#0D2318] py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              How Sequoia GEO Runs Roofing SEO
            </h2>
          </div>
          <div className="mx-auto max-w-5xl grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
            {[
              {
                number: "01",
                title: "Verify the Baseline",
                body: "Measure rankings, Google Business Profile activity, calls, forms, and jobs booked before changing the program.",
              },
              {
                number: "02",
                title: "Fix the Foundations",
                body: "Correct indexing issues, conflicting business details, service coverage, tracking, and conversion obstacles in priority order.",
              },
              {
                number: "03",
                title: "Build Service Coverage",
                body: "Improve pages around the roofing services and locations the company can fulfill, including seasonal and storm demand.",
              },
              {
                number: "04",
                title: "Strengthen Authority",
                body: "Build recent reviews, accurate listings, internal links, and credible local or trade references. Google does not publish a review-velocity formula, so the work is reported as an operating process rather than a claimed ranking weight.",
              },
              {
                number: "05",
                title: "Report and Prioritize",
                body: "Report qualified calls and jobs booked by source, then focus the next month on the largest verified constraint.",
              },
            ].map((item) => (
              <div key={item.number} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <p className="text-sm font-bold text-[#3A9E6A]">{item.number}</p>
                <h3 className="text-base font-bold text-[#3A9E6A]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#C8EDD2]/70">{item.body}</p>
              </div>
            ))}
          </div>
          <div className="mx-auto max-w-4xl mt-10">
            <div className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
              <h3 className="text-xl font-extrabold text-white">About Aaron Husak</h3>
              <p className="mt-3 text-base leading-relaxed text-[#C8EDD2]/80 max-w-2xl mx-auto">
                I spent 13 years operating a home services company and formerly held California
                contractor classifications including B General, C-2, C-20 HVAC, and C-36
                Plumbing. You work directly with me, not an account manager. The reporting centers
                qualified inquiries and jobs booked, with impressions and rankings used as
                supporting evidence.
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3">
                {["B General", "C-2", "C-20 HVAC", "C-36 Plumbing", "4x Inc 5000"].map((c) => (
                  <span key={c} className="rounded-full bg-[#C8EDD2] px-4 py-1.5 text-sm font-medium text-[#0D2318]">{c}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Keep AI-specific intent on the dedicated roofing AI SEO pillar. */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#1A5C3A]">AI-assisted search</p>
          <h2 className="mt-3 text-3xl font-extrabold tracking-tight text-[#1a1a1a] sm:text-4xl">
            Roofing AI SEO extends the same search foundation
          </h2>
          <p className="mx-auto mt-4 max-w-3xl text-lg leading-relaxed text-gray-600">
            Crawlability, accurate public information, first-hand evidence, and independent
            corroboration support both conventional and AI-assisted search. The dedicated roofing AI
            SEO page explains how Sequoia observes generated answers without treating visibility as a lead.
          </p>
          <Link
            href="/ai-seo-for-roofers"
            className="mt-7 inline-flex items-center justify-center rounded-lg border border-[#1A5C3A]/30 px-6 py-3 font-semibold text-[#1A5C3A] hover:border-[#1A5C3A]"
          >
            Explore AI SEO for Roofers
          </Link>
        </div>
      </section>
      <TradeSearchCoverage trade="roofing" />

      {/* Roofing SEO FAQ */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#1a1a1a] sm:text-4xl">
              Roofing SEO Questions, Answered Straight
            </h2>
          </div>
          <div className="space-y-6">
            {roofingFaqs.map((item) => (
              <div key={item.q} className="rounded-2xl border border-gray-200 p-7">
                <h3 className="text-base font-bold text-[#1a1a1a]">{item.q}</h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related services */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#1a1a1a]">
              More Home Services Marketing
            </h2>
            <p className="mt-3 text-base text-gray-600">
              Roofing SEO works best as part of a coordinated digital marketing strategy.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { label: "GEO Agency", href: "/geo-agency" },
              { label: "HVAC SEO", href: "/hvac-seo" },
              { label: "Restoration SEO", href: "/restoration-seo" },
              { label: "Plumbing SEO", href: "/plumbing-seo" },
              { label: "Local Services Ads", href: "/lsa-management" },
              { label: "AI Search Snapshot", href: "/ai-search-assessment" },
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
      {/* Free tools: see what the numbers mean for YOUR business */}
      <FreeTools />


      <section className="mx-auto max-w-5xl px-6 py-10 text-[#0D2318]">
        <h2 className="font-serif text-3xl font-bold">Before you hire an agency</h2>
        <ul className="mt-4 grid gap-2 font-semibold text-[#1A5C3A] underline sm:grid-cols-2">
          <li><Link className="inline-flex min-h-11 items-center" href="/blog/roofing-seo-complete-guide-to-ranking">Roofing SEO guide</Link></li>
          <li><Link className="inline-flex min-h-11 items-center" href="/best-roofing-marketing-agencies">Compare roofing agencies</Link></li>
          <li><Link className="inline-flex min-h-11 items-center" href="/case-studies/luma-exteriors">Local map results for Luma</Link></li>
          <li><Link className="inline-flex min-h-11 items-center" href="/pricing#comparison">Compare monthly plans from $1,799</Link></li>
          <li><Link className="inline-flex min-h-11 items-center" href="/best-ai-seo-agencies-home-services">Compare the best AI SEO agencies for home services</Link></li>
        </ul>
      </section>
      <div id="trade-snapshot" className="scroll-mt-28">
        <InlineLeadForm
          source="roofing_seo_page"
          heading="Request your free AI Search Snapshot"
          subtext=""
          collectCompany
          buttonText="Get My Free AI Search Snapshot"
        />
      </div>
    </>
  );
}
