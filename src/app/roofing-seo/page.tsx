import { tradePageDate } from "@/data/comparison-date";
import PageUpdate from "@/components/PageUpdate";
import FaqJsonLd from "@/components/FaqJsonLd";
import FieldExpert from "@/components/FieldExpert";
import Link from "next/link";
import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import FreeTools from "@/components/FreeTools";
import InlineLeadForm from "@/components/InlineLeadForm";
import ServiceJsonLd from "@/components/ServiceJsonLd";
import TradeSearchCoverage from "@/components/TradeSearchCoverage";

export const metadata: Metadata = {
  other: { "dcterms.modified": tradePageDate },
  title: "Roofing SEO: Costs, What to Check, and How to Choose (2027 Guide)",
  description:
    "A 2027 guide to roofing SEO: what the work involves, what it costs at the providers that publish prices, what to check before you sign, and how to judge it by booked jobs, from a home services operator.",
  alternates: {
    canonical: "https://www.sequoiageo.com/roofing-seo",
  },
  openGraph: {
    title: "Roofing SEO: Costs, What to Check, and How to Choose (2027 Guide)",
    description:
      "A 2027 guide to roofing SEO: what the work involves, what it costs at the providers that publish prices, what to check before you sign, and how to judge it by booked jobs, from a home services operator.",
    url: "https://www.sequoiageo.com/roofing-seo",
    type: "website",
  },
};

const faqs = [
  {
    question: "How long does roofing SEO take to produce results?",
    answer:
      "There is no universal timeline. Technical corrections can be verified after release, while crawling, indexing, local visibility, calls, qualified leads, and jobs booked move on different schedules. We establish the baseline first, document releases, and agree on an observation window that fits the market and scope. No agency can promise page one by a fixed date.",
  },
  {
    question: "How much does roofing SEO cost?",
    answer:
      "AI Search Foundation costs $1,799 per month. Core starts at $4,500 per month and includes Local Services Ads management for one location. Both have a 90-day initial term and a 30-day early exit option. The scope depends on the market, the starting point, and the verified constraints. Ad spend is separate, and the business retains ownership of its domain, analytics, ad accounts, and published pages.",
  },
  {
    question: "Do I need roofing SEO if I am already running Google Ads?",
    answer:
      "They can work together, but the right mix depends on demand, cost per qualified lead, booking rate, seasonality, and current organic visibility. Keep paid and organic attribution separate, then shift budget only when lead and booked-job data supports the decision.",
  },
  {
    question: "What makes roofing SEO different from general SEO?",
    answer:
      "Roofing search demand is local, seasonal, and divided across repairs, replacements, storm work, and insurance-related questions. A useful program maps those distinct needs to the services and locations the company can fulfill, then measures which organic inquiries qualify and become booked jobs.",
  },
  {
    question: "How does storm damage affect roofing SEO strategy?",
    answer:
      "Hail and high winds can create abrupt local demand. Before storm season, verify crawl access, location and service information, tracking, phone coverage, and the landing paths used by both organic and paid traffic. Existing visibility may help during a spike, but it does not guarantee that one company captures the demand.",
  },
  {
    question: "What is AI SEO for roofing companies?",
    answer:
      "AI SEO, also called generative engine optimization or GEO, improves the crawlability, accuracy, usefulness, and corroboration of a roofing company's public information, then measures whether relevant AI products mention, cite, recommend, or refer a prospect to it. The foundation remains SEO, and no provider controls the answer an AI product gives.",
  },
  {
    question: "How do I know if my roofing SEO company is performing?",
    answer:
      "Ask for reporting that connects organic visits to valid calls, qualified leads, and booked roofing jobs. Clicks and impressions describe visibility, but they do not prove demand. The report should also show what was released, what remains uncertain, and how duplicate or unqualified inquiries are handled.",
  },
];

export default function RoofingSeoPage() {
  return (
    <>
      <PageUpdate modified={tradePageDate} path="/roofing-seo" />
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
      <FaqJsonLd faqs={faqs} />
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#fafaf8] py-14 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#3A9E6A]/30 bg-white px-5 py-2 text-sm font-medium text-[#1A5C3A] shadow-sm mb-6">
              <span className="inline-block h-2 w-2 rounded-full bg-[#3A9E6A]" />
              Roofing SEO Services
            </div>
            <p className="mb-4 text-sm text-gray-500">Sequoia GEO · Updated December 30, 2026</p>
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
      {/* Short answer */}
      <section className="bg-white pt-14">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="rounded-2xl border border-[#3A9E6A]/30 bg-[#fafaf8] p-7 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-widest text-[#1A5C3A] mb-3">
              Short answer
            </p>
            <p className="text-lg leading-relaxed text-[#1a1a1a]">
              Roofing SEO is the work that gets a roofing company found in Google search, the map
              pack, and AI answers when a homeowner looks for a roofer, and gets that homeowner to
              a page that turns into a call. Done properly it covers four things: pages for each
              service and area you actually cover, a Google Business Profile that matches them,
              reviews and listings that corroborate the company, and tracking that separates a
              click from a booked job. At Sequoia GEO it costs $1,799 a month for Foundation or
              from $4,500 a month for Core, on a 90-day initial term with a 30-day early exit, and
              ad spend is separate. This guide walks through what the work involves, what it costs
              at the providers that publish prices, what to check before you sign, and how to
              judge whether any provider, including us, is performing.
            </p>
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

      {/* Guide: what roofing SEO involves, what it costs, what to check, how to judge it */}
      <section className="bg-[#fafaf8] py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold tracking-tight text-[#1a1a1a] sm:text-4xl">
            What roofing SEO actually involves
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-gray-600">
            Roofing search demand is local, seasonal, and split across different kinds of jobs. A
            leak repair after a storm, a full replacement estimate, and a commercial project are
            three different searches, made by people in different frames of mind, and a useful
            program treats them separately instead of pointing everything at one homepage.
          </p>
          <p className="mt-5 text-lg leading-relaxed text-gray-600">
            The working parts are not mysterious. Service and area coverage comes first: a page
            for each service you actually perform, written around what the homeowner needs to
            decide, and local coverage that reflects where your crews really go, not a page for
            every city in the state. Your Google Business Profile has to match those pages on
            name, services, hours, and service area, because for a lot of local searches the
            profile is the result. Reviews and listings corroborate the company: recent reviews
            tied to real jobs, and consistent details across the directories a homeowner or an AI
            assistant might check. Underneath all of it sit the technical foundations: crawl
            access, clean redirects, accurate sitemaps, and a phone number and estimate path that
            work on a phone.
          </p>
          <p className="mt-5 text-lg leading-relaxed text-gray-600">
            The last part is the one most often skipped. Measurement has to separate a click from
            a call, a call from a qualified inquiry, and an inquiry from a booked job, by source.
            Without that separation, every report looks like progress and none of it tells you
            whether the phone produced work your crews could run.
          </p>

          <h2 className="mt-14 text-3xl font-extrabold tracking-tight text-[#1a1a1a] sm:text-4xl">
            What roofing SEO costs
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-gray-600">
            Prices in this trade are hard to compare because most providers do not publish them.
            Of the eight providers scored in our roofing agencies guide, only a few put a monthly
            figure on their own website. The ones that do are in the table below, with their
            published terms. Where a provider publishes no rate, the table says so. Guessing at a
            competitor&apos;s price would make the table easier to read and wrong.
          </p>
          <div className="mt-6 overflow-x-auto">
            <table className="w-full border-collapse text-left text-base">
              <thead>
                <tr className="border-b-2 border-[#0D2318]">
                  <th className="py-3 pr-4 font-bold">Provider</th>
                  <th className="py-3 pr-4 font-bold">Published price</th>
                  <th className="py-3 font-bold">Published terms</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-200">
                  <td className="py-3 pr-4 font-semibold">Sequoia GEO</td>
                  <td className="py-3 pr-4">Foundation $1,799/mo; Core from $4,500/mo; a second Core location adds $1,950/mo</td>
                  <td className="py-3">90-day initial term with a 30-day early exit; ad spend separate</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="py-3 pr-4 font-semibold">Built-Right Digital</td>
                  <td className="py-3 pr-4">Full service plans from $499/mo</td>
                  <td className="py-3">Marketing pages say month to month; its own Terms set default minimum terms where a signed quote is silent</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="py-3 pr-4 font-semibold">Rival Digital</td>
                  <td className="py-3 pr-4">Search and AI Optimization from $1,750/mo</td>
                  <td className="py-3">Contract terms not published</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="py-3 pr-4 font-semibold">Roofing Webmasters</td>
                  <td className="py-3 pr-4">$99 to get started; monthly fee not published</td>
                  <td className="py-3">Month to month; the website is a buy-out if you leave</td>
                </tr>
                <tr className="border-b border-gray-200">
                  <td className="py-3 pr-4 font-semibold">RYNO Strategic Solutions</td>
                  <td className="py-3 pr-4">No published rate; its FAQ says clients typically invest $5,000 or more a month</td>
                  <td className="py-3">Not published for marketing services</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm leading-relaxed text-gray-500">
            Published prices and terms read on each provider&apos;s own website and checked on
            December 29, 2026, for our guide to the{" "}
            <Link href="/best-roofing-marketing-agencies" className="font-semibold text-[#1A5C3A] underline">
              best roofing marketing agencies
            </Link>
            . Providers that publish no rate are listed as such rather than estimated.
          </p>

          <h2 className="mt-14 text-3xl font-extrabold tracking-tight text-[#1a1a1a] sm:text-4xl">
            What to check before you sign
          </h2>
          <ul className="mt-5 space-y-4 text-lg leading-relaxed text-gray-600">
            <li>
              <strong className="text-[#1a1a1a]">The monthly fee, in writing.</strong> If the
              amount only exists on a sales call, you are not comparison shopping, you are being
              sold in sequence.
            </li>
            <li>
              <strong className="text-[#1a1a1a]">The term and the exit.</strong> The initial term,
              the notice period, and anything that comes due if you leave early, including a
              website buy-out. Two agencies in our roofing guide have marketing pages that promise
              easier terms than their own terms pages allow, so read the terms page, not the
              headline.
            </li>
            <li>
              <strong className="text-[#1a1a1a]">What you own.</strong> Your domain, website, ad
              accounts, analytics, and content, during the work and after it. If the website is
              rented or bought out on exit, that belongs in the price comparison.
            </li>
            <li>
              <strong className="text-[#1a1a1a]">What the report counts.</strong> Whether it
              separates answered calls, qualified inquiries, and booked jobs, or reports traffic
              and rankings and stops there.
            </li>
            <li>
              <strong className="text-[#1a1a1a]">Who does the work.</strong> Whether you talk to
              the person running your program, or hand off to an account manager after the sale.
            </li>
          </ul>

          <h2 className="mt-14 text-3xl font-extrabold tracking-tight text-[#1a1a1a] sm:text-4xl">
            How to judge whether it is working
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-gray-600">
            Start with a baseline before anything changes: rankings, profile activity, calls,
            forms, and jobs booked, recorded with dates. Every change after that gets judged
            against the baseline over an agreed window, because roofing demand moves with the
            weather and a storm week can make a weak program look strong.
          </p>
          <p className="mt-5 text-lg leading-relaxed text-gray-600">
            Then ask the same four questions every month. How many inquiries did search produce?
            How many were qualified? How many booked? What did each booked job cost? A provider
            who cannot answer those from your records is reporting on visibility, not on your
            business. I ran a home services company for 13 years, from one truck to 133
            employees, before it was acquired in December 2024, and those are the numbers I ran
            that company on. They are the numbers this page is built around.
          </p>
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
            {faqs.map((item) => (
              <div key={item.question} className="rounded-2xl border border-gray-200 p-7">
                <h3 className="text-base font-bold text-[#1a1a1a]">{item.question}</h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">{item.answer}</p>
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
          <li><Link className="inline-flex min-h-11 items-center" href="/best-garage-door-marketing-agencies">Compare garage door marketing agencies</Link></li>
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
