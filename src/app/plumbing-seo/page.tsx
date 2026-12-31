import { tradePageDate } from "@/data/comparison-date";
import PageUpdate from "@/components/PageUpdate";
import FieldExpert from "@/components/FieldExpert";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import FaqJsonLd from "@/components/FaqJsonLd";
import InlineLeadForm from "@/components/InlineLeadForm";
import type { Metadata } from "next";
import ServiceJsonLd from "@/components/ServiceJsonLd";
import TradeSearchCoverage from "@/components/TradeSearchCoverage";
import FreeTools from "@/components/FreeTools";

export const metadata: Metadata = {
  other: { "dcterms.modified": tradePageDate },
  title: "Plumbing SEO Services, Owner-Led | Sequoia GEO",
  description:
    "Plumbing SEO focused on local visibility, qualified calls, and jobs booked. Review your priorities with Aaron Husak, a former plumbing operator, in a 15-minute call.",
  alternates: {
    canonical: "https://www.sequoiageo.com/plumbing-seo",
  },
  openGraph: {
    title: "Plumbing SEO Services, Owner-Led | Sequoia GEO",
    description:
      "Plumbing SEO focused on local visibility, qualified calls, and jobs booked. Review your priorities with Aaron Husak, a former plumbing operator, in a 15-minute call.",
    url: "https://www.sequoiageo.com/plumbing-seo",
    type: "website",
  },
};

const faqs = [
  {
    question: "How long does plumbing SEO take to produce results?",
    answer:
      "It depends on your market, competition, and starting point. Technical and Google Business Profile corrections may show movement before new service pages and authority work do. Sequoia GEO establishes measurement first, then reports qualified calls and jobs booked from organic search while the longer-term search trend develops.",
  },
  {
    question: "Should I invest in SEO or paid advertising for my plumbing company?",
    answer:
      "Often both, but the right mix depends on capacity, service area, and current visibility. Paid advertising can capture demand while organic coverage develops. SEO can reduce dependence on paid placement over time. The decision should be based on qualified calls and jobs booked by source, not a blanket percentage or a rankings report.",
  },
  {
    question: "How do I evaluate whether my current plumbing SEO is working?",
    answer:
      "Track qualified calls, accepted form leads, completed bookings, and jobs booked from organic search. Rankings, impressions, and traffic help diagnose the channel, but they are not the business outcome. Your reporting should distinguish new customers from repeat callers and nonlead activity, then connect each qualified inquiry to its source.",
  },
  {
    question: "What is the difference between plumbing SEO and general SEO?",
    answer:
      "Plumbing SEO is local by definition. You cannot dispatch a truck across the state, so every ranking that matters is local: the Map Pack, your Google Business Profile, and the service pages that show up when someone in your area is searching with water on the floor. A firm that manages national brands is optimizing a different game. The proposal may look the same. The work is not.",
  },
  {
    question: "What keywords should a plumbing company target?",
    answer:
      "Start with four categories: emergency searches, job-type searches such as water heater installation or sewer line replacement, location searches, and problem searches such as low water pressure. Prioritize the services you can fulfill profitably in the locations you can dispatch to, then build genuinely useful coverage instead of repeating one template across dozens of pages.",
  },
  {
    question: "What does plumbing SEO cost with Sequoia GEO?",
    answer:
      "AI Search Foundation costs $1,799 per month. Core starts at $4,500 per month and includes Local Services Ads management for one location. Both have a 90-day initial term and a 30-day early exit option. Ad spend is separate and stays yours. Google bills you directly, and nothing is marked up or routed through Sequoia GEO. You own your domain, analytics, ad accounts, and the pages built for your business.",
  },
  {
    question: "Can you verify one problem if I already have an agency?",
    answer:
      "Yes. Start with a free AI Search Snapshot. For a written plan you can give your agency, the optional Owner Review costs $750.",
  },
  {
    question: "Are Local Services Ads worth it for plumbers?",
    answer:
      "They can be, as one measured channel among several. Google bills per charged lead, and prices vary by trade and market. Treat Local Services Ads like any lead source: preserve the lead history, dispute invalid charges, track which calls qualify, and compare jobs booked with the results from organic search and paid search.",
  },
  {
    question: "Does plumbing SEO still matter now that AI tools answer questions?",
    answer:
      "The work overlaps, but no single public formula determines recommendations across AI assistants. Google says its normal SEO fundamentals remain relevant for AI features in Search. Crawlable service pages, accurate listings, consistent business facts, and useful local content create a stronger discovery foundation, while recommendation testing and citation review remain separate measurements. That is why AI search visibility is built into every engagement instead of sold as a separate product.",
  },
];

export default function PlumbingSeoPage() {
  return (
    <>
      <ServiceJsonLd
        serviceType={"Plumbing SEO"}
        description={"SEO for plumbing companies, run by a home services operator rather than an account manager, measured against booked jobs."}
        url={"https://www.sequoiageo.com/plumbing-seo"}
      />
      <PageUpdate path="/plumbing-seo" modified={tradePageDate} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://www.sequoiageo.com/" },
          { name: "Plumbing SEO", url: "https://www.sequoiageo.com/plumbing-seo" },
        ]}
      />
      <FaqJsonLd faqs={faqs} />
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#fafaf8] py-14 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#3A9E6A]/30 bg-white px-5 py-2 text-sm font-medium text-[#1A5C3A] shadow-sm mb-6">
              <span className="inline-block h-2 w-2 rounded-full bg-[#3A9E6A]" />
              Plumbing SEO Services
            </div>
            <p className="mb-3 text-sm font-semibold text-[#24593b]">Sequoia GEO · Updated December 30, 2026</p>
            <h1 className="text-4xl font-extrabold tracking-tight text-[#1a1a1a] sm:text-5xl lg:text-6xl">
              Plumbing SEO Services Built to Generate{" "}
              <span className="text-[#1A5C3A]">Calls and Jobs Booked</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-gray-600 sm:text-xl">When a drain backs up tonight, does AI suggest the same plumber it names for a planned sewer repair? We check the services and neighborhoods your crews cover, correct conflicting information and match inquiries to booked work when your records allow.</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-5">
              <a href="#trade-snapshot" data-analytics-source="plumbing_seo_snapshot" className="inline-flex min-h-12 items-center rounded-lg bg-[#0D3828] px-5 py-3 font-bold text-white">Get my free AI Search Snapshot</a>
              <Link href="/contact#book" data-analytics-source="plumbing_seo_hero_review" className="inline-flex min-h-11 items-center font-semibold underline">Book a 15-minute call</Link>
            </div>
            <FieldExpert job="sewer repairs" caseHref="/case-studies/kabam-plumbing" caseLabel="See KABAM’s plumbing case study" />
          </div>
        </div>
      </section>
      <section id="plumbing-cost" className="mx-auto max-w-4xl scroll-mt-28 space-y-4 px-6 py-10 text-lg leading-8 text-[#0d3023]">
        <h2 className="font-serif text-3xl font-bold">How much does plumbing SEO cost?</h2>
        <p>At Sequoia GEO, AI Search Foundation costs $1,799 per month for one trade and location. We check 25 homeowner questions, work on two pages and publish four Google Business Profile posts each month. Core starts at $4,500 per month and adds Local Services Ads management. Ad spend is separate.</p>
        <p>For a plumbing and drain service, compare urgent stoppages with sewer estimates. Ask how often a second call about the same job gets counted twice.</p>
        <div className="flex flex-wrap gap-x-6 gap-y-3 font-semibold underline">
          <Link href="/geo-for-plumbers#fresno-study">See how Fresno drain and sewer searches differed</Link>
          <Link href="/how-much-does-seo-cost-for-contractors#plumbing">Compare plumbing costs across branches</Link>
          <Link href="/research/ai-search-booked-jobs#servicetitan">Trace a call to a booked job</Link>
        </div>
      </section>
      <section className="bg-white pb-4">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="rounded-2xl border border-[#3A9E6A]/20 bg-[#fafaf8] p-7 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-widest text-[#1A5C3A] mb-3">
              Documented Public Evidence
            </p>
            <p className="text-lg font-bold text-[#1a1a1a]">
              116 Google Business Profile call-button clicks over six months
            </p>
            <p className="mt-2 text-sm leading-relaxed text-gray-500">
              KABAM Plumbing is owner-operated and held a 5.0 across 154 Google reviews when
              verified July 8, 2026. Google Business Profile performance reported 116 clicks on
              the profile&rsquo;s call button over the six months through May 2026. That metric does
              not establish completed calls, unique callers, qualified leads, or jobs booked.
            </p>
            <Link
              href="/case-studies/kabam-plumbing"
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
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              How Sequoia GEO Runs Plumbing SEO
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            {[
                {
                  number: "01",
                  title: "Verify the Baseline",
                  body: "Measure organic rankings, Google Business Profile activity, calls, forms, and jobs booked before changing the program.",
                },
                {
                  number: "02",
                  title: "Separate Real Demand",
                  body: "Distinguish new-customer inquiries from repeat callers, vendors, job seekers, and other nonlead activity.",
                },
                {
                  number: "03",
                  title: "Fix the Foundations",
                  body: "Correct indexing issues, conflicting business details, core service pages, tracking, and conversion obstacles in priority order.",
                },
                {
                  number: "04",
                  title: "Build Service Coverage",
                  body: "Create useful coverage around profitable plumbing services and the locations your team can actually dispatch to.",
                },
                {
                  number: "05",
                  title: "Report and Prioritize",
                  body: "Report qualified calls and jobs booked by source, then focus the next month on the largest verified constraint.",
              },
            ].map((item) => (
              <div key={item.number} className="rounded-2xl border border-white/10 bg-white/5 p-7">
                <div className="mb-3 text-3xl font-extrabold text-[#3A9E6A]/60">{item.number}</div>
                <h3 className="text-base font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[#C8EDD2]/70">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <section className="bg-white py-12">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="rounded-2xl border border-[#3A9E6A]/20 bg-[#fafaf8] p-7 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-widest text-[#1A5C3A] mb-3">
              If You Run Local Services Ads
            </p>
            <p className="text-sm leading-relaxed text-gray-600">
              If Google has sent your account a migration notice, preserve the historical cost and
              lead records before the old dashboard closes. Read the full breakdown of the{" "}
              <Link href="/google-lsa-changes-2026" className="font-medium text-[#1A5C3A] underline hover:text-[#0D2318]">
                2026 Local Services Ads changes
              </Link>{" "}
              and verify the date shown inside your own account before acting.
            </p>
          </div>
        </div>
      </section>

      <TradeSearchCoverage trade="plumbing" />

      {/* FAQ */}
      <section className="bg-[#fafaf8] py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#1a1a1a] sm:text-4xl">
              Plumbing SEO FAQ
            </h2>
          </div>

          <div className="space-y-5">
            {faqs.map((item) => (
              <div key={item.question} className="rounded-2xl border border-gray-200 bg-white p-7">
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
              Plumbing SEO is one piece of a full digital marketing strategy.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "Local Services Ads", href: "/lsa-management" },
              { label: "HVAC SEO", href: "/hvac-seo" },
              { label: "Roofing SEO", href: "/roofing-seo" },
              { label: "AI Search Visibility", href: "/geo-for-plumbers" },
              { label: "Best Plumbing SEO Keywords", href: "/blog/best-plumbing-seo-keywords" },
              { label: "AI Search Snapshot", href: "/ai-search-assessment" },
              { label: "Plumber Website Design", href: "/websites#plumbing-websites" },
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

      <FreeTools />
      <section className="mx-auto max-w-5xl px-6 py-10 text-[#0D2318]">
        <h2 className="font-serif text-3xl font-bold">Before you hire an agency</h2>
        <ul className="mt-4 grid gap-2 font-semibold text-[#1A5C3A] underline sm:grid-cols-2">
          <li><Link className="inline-flex min-h-11 items-center" href="/geo-for-plumbers">AI search for plumbers</Link></li>
          <li><Link className="inline-flex min-h-11 items-center" href="/case-studies/balanced-comfort">Aaron’s operating experience</Link></li>
          <li><Link className="inline-flex min-h-11 items-center" href="/how-much-should-plumbers-spend-on-marketing">Plumbing marketing budgets</Link></li>
          <li><Link className="inline-flex min-h-11 items-center" href="/how-much-do-hvac-plumbing-leads-cost">What a plumbing lead costs</Link></li>
          <li><Link className="inline-flex min-h-11 items-center" href="/pricing#comparison">Compare monthly plans from $1,799</Link></li>
          <li><Link className="inline-flex min-h-11 items-center" href="/best-ai-seo-agencies-home-services">The best AI SEO agencies for home services, scored on published facts</Link></li>
          <li><Link className="inline-flex min-h-11 items-center" href="/best-garage-door-marketing-agencies">Compare garage door marketing agencies</Link></li>
        </ul>
      </section>
      <div id="trade-snapshot" className="scroll-mt-28">
        <InlineLeadForm
          source="plumbing_seo_page"
          heading="Request your free AI Search Snapshot"
          subtext=""
          collectCompany
          buttonText="Get My Free AI Search Snapshot"
        />
      </div>
    </>
  );
}
