import { hvacGuideDate as tradePageDate } from "@/data/ai-scope";
import PageUpdate from "@/components/PageUpdate";
import FieldExpert from "@/components/FieldExpert";
import Link from "next/link";
import type { Metadata } from "next";
import InlineLeadForm from "@/components/InlineLeadForm";
import FaqJsonLd from "@/components/FaqJsonLd";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import ServiceJsonLd from "@/components/ServiceJsonLd";
import TradeSearchCoverage from "@/components/TradeSearchCoverage";
import FreeTools from "@/components/FreeTools";

export const metadata: Metadata = {
  other: { "dcterms.modified": tradePageDate },
  title: "HVAC SEO Services for Repair and Installation | Sequoia GEO",
  description:
    "HVAC SEO from an operator who ran a home services company for 13 years and grew it to 133 employees. Rankings tied to qualified calls and jobs booked.",
  alternates: {
    canonical: "https://www.sequoiageo.com/hvac-seo",
  },
};

const faqs = [
  {
    question: "How long does HVAC SEO take to work?",
    answer:
      "Months, not weeks. Google Business Profile work moves fastest. Content and authority building take longer, and competitive metros take longer than small markets. Paid search fills the gap while organic builds, then hands territory back as rankings take hold. Anyone quoting you a guaranteed timeline is guessing, and anyone guaranteeing rankings is lying.",
  },
  {
    question: "What makes HVAC SEO different from general SEO?",
    answer:
      "Three things. Every job is local, so proximity drives rankings. Demand is seasonal, so content and budget have to move with the weather. And the highest-intent searches happen when equipment fails, which means trust signals like review recency and page speed decide who gets the call. Generic SEO ignores all three.",
  },
  {
    question: "Do I need both paid advertising and organic SEO for my HVAC company?",
    answer:
      "Most HVAC companies do. Paid search captures emergency demand today. Organic compounds and lowers your cost per lead over time. As rankings strengthen, you pull ad spend off keywords you own organically and point it at new service areas or replacement work.",
  },
  {
    question: "How do I measure whether my HVAC SEO is working?",
    answer:
      "Qualified calls and jobs booked are stronger business outcomes than rankings or traffic alone. Call tracking, Google Analytics, Search Console, and CRM evidence can improve that connection, but only when the systems preserve a dependable source-to-outcome join.",
  },
  {
    question: "Should HVAC companies buy leads from Angi or other lead sellers?",
    answer:
      "Audit the math first. A full-picture review matches recurring lead-platform spend to qualified calls and jobs booked by trade, then separates new customers from repeat and nonlead activity. Lead sellers can fill a slow week, but every lead fee still needs to connect to a qualified call and job booked.",
  },
  {
    question: "Does AI search matter for HVAC companies yet?",
    answer:
      "Yes, but a strong search foundation does not guarantee an AI recommendation. Clear service and location information, consistent business details, credible reviews, and corroborating sources can make an HVAC company easier for search and AI systems to understand. Sequoia measures mentions, citations, referral visits, inquiries, and qualified leads as separate stages.",
  },
  {
    question: "What does HVAC SEO cost with Sequoia GEO?",
    answer:
      "AI Search Foundation costs $1,799 per month. Core starts at $4,500 per month and includes Local Services Ads management for one location. Both have a 90-day initial term and a 30-day early exit option. Ad spend is separate, stays yours, and is billed to you directly by Google.",
  },
];

export default function HvacSeoPage() {
  return (
    <>
      <PageUpdate path="/hvac-seo" modified={tradePageDate} />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://www.sequoiageo.com/" },
          { name: "Services", url: "https://www.sequoiageo.com/services" },
          { name: "HVAC SEO", url: "https://www.sequoiageo.com/hvac-seo" },
        ]}
      />
      <ServiceJsonLd
        serviceType={"HVAC SEO and Marketing"}
        description={"SEO and marketing for HVAC contractors, connecting local search visibility to booked jobs rather than to lead counts."}
        url={"https://www.sequoiageo.com/hvac-seo"}
      />
      <FaqJsonLd faqs={faqs} />
      {/* Hero */}
      <section className="relative overflow-hidden bg-[#fafaf8] py-8 sm:py-14">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="hidden sm:inline-flex items-center gap-2 rounded-full border border-[#3A9E6A]/30 bg-white px-5 py-2 text-sm font-medium text-[#1A5C3A] shadow-sm mb-6">
              <span className="inline-block h-2 w-2 rounded-full bg-[#3A9E6A]" />
              HVAC Marketing
            </div>
            <p className="mb-3 text-sm font-semibold text-[#24593b]">Sequoia GEO · Updated December 30, 2026</p>
            <h1 className="text-3xl font-extrabold tracking-tight text-[#1a1a1a] sm:text-5xl lg:text-6xl">
              HVAC SEO Built by Someone Who{" "}
              <span className="text-[#1A5C3A]">Ran an HVAC Company</span>
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-gray-600 sm:text-xl">Need more replacement estimates? I’ll compare who appears for emergency AC repair and heat pump installation, then check how each homeowner reaches your team.</p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-5">
              <a href="#trade-snapshot" data-analytics-source="hvac_seo_snapshot" className="inline-flex min-h-12 items-center rounded-lg bg-[#0D3828] px-5 py-3 font-bold text-white">Get my free AI Search Snapshot</a>
              <Link href="/contact#book" data-analytics-source="hvac_seo_hero_review" className="inline-flex min-h-11 items-center font-semibold underline" prefetch={false}>Book a 15-minute call</Link>
            </div>
            <FieldExpert job="system replacements" caseHref="/case-studies/amazing-air-solutions" caseLabel="See Amazing Air’s mobile booking example" />
          </div>
        </div>
      </section>
      <section id="hvac-cost" className="mx-auto max-w-4xl scroll-mt-28 space-y-4 px-6 py-10 text-lg leading-8 text-[#0d3023]">
        <h2 className="font-serif text-3xl font-bold">How much does HVAC SEO cost?</h2>
        <p>At Sequoia GEO, AI Search Foundation costs $1,799 per month for one trade and location. We check 25 homeowner questions, work on two pages and publish four Google Business Profile posts each month. Core starts at $4,500 per month and adds Local Services Ads management. Ad spend is separate.</p>
        <p>If you have room for more system replacements, ask for the number of replacement estimates that made it onto the calendar. Keep routine maintenance and emergency repair calls separate.</p>
        <p className="mt-4 text-lg">Choose one profitable service. Check that your Maps listing points to the right office, the service page explains when an estimate is available and the sources in AI answers describe the same offer. <Link className="font-semibold underline" href="/agency-guides/hvac-ai-search#compare-providers">Compare HVAC agencies by who makes each change</Link>.</p>
        <div className="flex flex-wrap gap-x-6 gap-y-3 font-semibold underline">
          <Link href="/how-much-does-seo-cost-for-contractors#hvac" prefetch={false}>Compare the first 90 days of HVAC costs</Link>
          <Link href="/research/ai-search-booked-jobs#servicetitan" prefetch={false}>Trace a call to a booked job</Link>
        </div>
      </section>
      <section id="implementation" className="mx-auto max-w-4xl scroll-mt-32 space-y-4 px-6 pb-10 text-lg leading-8 text-[#0d3023]">
        <h2 className="font-serif text-3xl font-bold">Who makes the changes after an HVAC SEO audit?</h2>
        <p>Suppose you have room for more heat pump installations. Here’s how to test whether a homeowner can get an estimate from your team.</p>
        <ol className="space-y-3 rounded-xl border border-[#bad5c6] bg-white p-5 sm:p-7">
          <li><strong>1. Your office confirms the offer.</strong> Pick one town, the equipment you install and any visit fee. Identify who books estimates.</li>
          <li><strong>2. We check the path.</strong> We follow your Google Business Profile link to the service page and compare the offer with what AI answers tell homeowners.</li>
          <li><strong>3. We publish the approved changes.</strong> With access, we update the page and booking link. If your web vendor controls publishing, agree on the editor and release date first.</li>
          <li><strong>4. Dispatch verifies delivery.</strong> Send a clearly marked test from a phone. Confirm it reaches the estimate queue, save the live URL and reference, and exclude the test from lead totals.</li>
        </ol>
        <p>By day 30, ask for a record of what went live and who owns any remaining fix. <Link className="font-semibold underline" href="/research/ai-search-booked-jobs#one-job">See how we count a job when a customer calls twice.</Link></p>
      </section>
    <div className="mobile-details">
      <section aria-labelledby="hvac-client-result" className="bg-[#eef5ef] py-10 sm:py-12">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <p className="text-sm font-semibold uppercase tracking-wide text-[#1A5C3A]">San Antonio HVAC · Checked December 21, 2026</p>
          <h2 id="hvac-client-result" className="scroll-mt-40 mt-3 text-3xl font-extrabold text-[#0D2318] sm:text-4xl">Can the homeowner see the visit fee before calling?</h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-700">For Amazing Air Solutions, we tested all four service choices on a 390-pixel mobile screen and checked the layout at six widths. Here’s what a homeowner could verify before calling.</p>
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-white p-5"><h3 className="text-xl font-bold">“My AC stopped cooling.”</h3><p className="mt-2 leading-7">The homeowner selects a visit time and sees the applicable diagnostic fee. Dispatch can check whether a service visit was scheduled.</p></div>
            <div className="rounded-xl bg-white p-5"><h3 className="text-xl font-bold">“What would a new unit cost?”</h3><p className="mt-2 leading-7">The replacement path shows a free estimate. The office can track those estimate requests separately from repair calls.</p></div>
          </div>
          <p className="mt-5 leading-7">The test verified the fee display. For a separate look at discovery, our <Link href="/research/ai-search-booked-jobs#questions" className="font-semibold underline" prefetch={false}>San Antonio ChatGPT study</Link> named Davco Service Co. in 8 of 14 answers about reliable AC repair and 0 of 14 when the question also asked about pricing and reviews. Neither check measures jobs booked.</p>
          <Link href="/case-studies/amazing-air-solutions" className="mt-5 inline-block font-semibold text-[#1A5C3A] underline underline-offset-4 hover:text-[#0D2318]" prefetch={false}>See Amazing Air&rsquo;s work and results</Link><Link href="/best-hvac-marketing-agencies#seo-check" className="mt-4 block font-semibold text-[#1A5C3A] underline" prefetch={false}>Compare five HVAC agencies on SEO and tracking</Link>
        </div>
      </section>
      <section aria-labelledby="hvac-service-scope" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 id="hvac-service-scope" className="text-3xl font-extrabold text-[#1a1a1a]">What I work on for your HVAC business</h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-600">We agree on the priorities before work begins. Your service mix, service area, existing website, and available records determine the scope.</p>
          <dl className="mt-8 grid gap-6 sm:grid-cols-2">
            {[
              ["Service pages and local search", "Review repair, installation, and maintenance pages, address crawl and mobile-use problems, and improve the approved pages around the services and areas you actually cover."],
              ["Google Business Profile", "Review categories, services, hours, website links, and business information. Identify corrections and a process for requesting genuine customer reviews."],
              ["AI-search visibility", "Check relevant customer questions, inspect the sources in the answers, and reconcile conflicting business information. A citation, a recommendation, and an inquiry are different outcomes."],
              ["Progress you can review", "Review completed changes, remaining priorities, search visibility, and captured inquiries. Report qualified leads and booked jobs when the records verify them, with attribution gaps stated plainly."],
            ].map(([title, description]) => <div key={title} className="rounded-xl border border-gray-200 p-6"><dt className="text-lg font-bold text-[#1A5C3A]">{title}</dt><dd className="mt-3 leading-relaxed text-gray-600">{description}</dd></div>)}
          </dl>
          <p className="mt-6 leading-relaxed text-gray-600">A full website rebuild, paid-ad management, and ad spend are not automatically included. <Link href="/websites" className="font-semibold text-[#1A5C3A] underline" prefetch={false}>Website projects</Link> and <Link href="/pricing" className="font-semibold text-[#1A5C3A] underline" prefetch={false}>ongoing search engagements</Link> have a written scope. No rankings or AI recommendations are guaranteed.</p>
<p className="mt-5 leading-relaxed">For the AI-search part of the plan, read <Link href="/blog/get-business-mentioned-ai-search-contractors" className="font-semibold underline underline-offset-4" prefetch={false}>how contractors can improve their AI search sources</Link>.</p>
        </div>
      </section>
      <section className="bg-white py-20">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#1a1a1a] sm:text-4xl">
              What an HVAC Lead Actually Costs
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Not benchmarks from a blog. Charged-lead data from client accounts I manage, pulled
              August 2026. If a vendor quotes you a cost per lead without showing charged invoices,
              ask where the number came from. Mine come from the accounts.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3">
            <div className="rounded-2xl border border-[#3A9E6A]/20 bg-[#fafaf8] p-7 text-center">
              <div className="text-3xl font-extrabold text-[#0D2318]">$63.16</div>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                Average per charged Local Services Ads lead for an HVAC contractor in a Texas metro:
                19 charged leads from September 2025 through July 2026, $1,200.14 total.
              </p>
            </div>
            <div className="rounded-2xl border border-[#3A9E6A]/20 bg-[#fafaf8] p-7 text-center">
              <div className="text-3xl font-extrabold text-[#0D2318]">$68.00 / $60.35</div>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                Same account, by lead type: 7 phone leads at a $68.00 average, 12 message leads at a
                $60.35 average. Phone leads cost more.
              </p>
            </div>
            <div className="rounded-2xl border border-[#3A9E6A]/20 bg-[#fafaf8] p-7 text-center">
              <div className="text-3xl font-extrabold text-[#0D2318]">912 reviews</div>
              <p className="mt-3 text-sm leading-relaxed text-gray-600">
                At a 4.9 average on an HVAC Google Business Profile I manage in Texas. Review velocity
                is a system tied to dispatch, not a favor you ask for at the door.
              </p>
            </div>
          </div>
          <p className="mx-auto mt-8 max-w-3xl text-center text-sm leading-relaxed text-gray-500">
            LSA charges per lead and Google bills you directly. Prices vary hard by trade and
            market: an exteriors contractor I manage in a Texas metro pays $150.68 average on the
            same platform, 38 charged leads at $5,725.87 from March through July 2026. These are
            real charged prices, not estimates. Charged-lead data across more trades is in{" "}
            <Link href="/how-much-do-hvac-plumbing-leads-cost" className="font-medium text-[#1A5C3A] underline hover:text-[#0D2318]" prefetch={false}>
              how much HVAC and plumbing leads cost
            </Link>.
          </p>
        </div>
      </section>

      {/* LSA to Performance Max migration */}
      <section className="bg-[#0D2318] py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="text-center mb-10">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Where should your team check Local Services Ads?
            </h2>
          </div>
          <div className="space-y-4 text-base leading-relaxed text-[#C8EDD2]/90">
            <p>In July 2026 we exported historical charged-lead costs for three client accounts ahead of Google’s migration. That was a point-in-time check. Your timing depends on the notices in your own account.</p>
            <p>Ask your administrator to confirm which dashboard holds your current campaigns. Save monthly costs and lead records with the dates they cover, then reconcile them against dispatch records before judging a change in booking rate.</p>
          </div>
        </div>
      </section>
      <section className="bg-white py-20">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#1a1a1a] sm:text-4xl">
              How the Engagement Runs
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              No mystery retainer. Here is what you actually get, month by month.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {[
              {
                title: "Month One: The Audit and the Wiring",
                body: "I audit your full footprint: website, Google Business Profile, rankings, citations, ad accounts, and how your phones get answered. Then the measurement gets wired in: call tracking, analytics, Search Console. Nothing gets optimized until we can prove what it produced.",
              },
              {
                title: "Months Two and Three: Pages That Book Calls",
                body: "Service and location pages built around what your customers actually search, starting with the highest-value gaps the audit found. This phase is usually where the first ranking movement shows, and where thin pages that were bleeding calls to competitors get replaced.",
              },
              {
                title: "Ongoing: Authority and Season Shifts",
                body: "Review generation tied to dispatch, local link acquisition, and campaign timing that follows your season instead of a set-and-forget budget. When the first heat wave hits, your campaigns are already positioned for it, because I have run that week from the other side.",
              },
              {
                title: "Every Month: A Report You Can Read",
                body: "Calls and booked jobs by channel, what got done, what happens next. If a page underperforms, we change it. If a competitor moves in your market, we answer. You will never have to ask what you paid for.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-gray-200 bg-[#fafaf8] p-7">
                <h3 className="text-base font-bold text-[#1a1a1a]">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <TradeSearchCoverage trade="hvac" />

      {/* HVAC SEO FAQ */}
      <section className="bg-[#fafaf8] py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#1a1a1a] sm:text-4xl">
              HVAC SEO FAQ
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

      {/* Switching agencies callout */}
      <section className="bg-[#fafaf8] border-y border-gray-200 py-12">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-sm font-bold uppercase tracking-wider text-[#1A5C3A] mb-1">Already with an agency?</p>
            <p className="text-base text-gray-700">
              If your current HVAC marketing isn&rsquo;t producing, we can audit what you own and what a clean transition looks like before you commit to anything.
            </p>
          </div>
          <Link
            href="/leaving-my-marketing-agency"
            className="shrink-0 inline-flex items-center gap-2 rounded-lg border border-[#1A5C3A] px-6 py-3 text-sm font-semibold text-[#1A5C3A] hover:bg-[#1A5C3A] hover:text-white transition-colors"
          >
            Thinking about switching?
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </Link>
        </div>
      </section>

      <FreeTools />
      <section className="mx-auto max-w-5xl px-6 py-10 text-[#0D2318]">
        <h2 className="font-serif text-3xl font-bold">Before you hire an agency</h2>
        <ul className="mt-4 grid gap-2 font-semibold text-[#1A5C3A] underline sm:grid-cols-2">
          <li><Link className="inline-flex min-h-11 items-center" href="/hvac-statistics">HVAC market data</Link></li>
          <li><Link className="inline-flex min-h-11 items-center" href="/ai-seo-for-hvac">How we test HVAC recommendations</Link></li>
          <li><Link className="inline-flex min-h-11 items-center" href="/hvac-marketing">HVAC marketing options</Link></li>
          <li><Link className="inline-flex min-h-11 items-center" href="/research/ai-search-booked-jobs">70 San Antonio AI answers and a booking worksheet</Link></li>
          <li><Link className="inline-flex min-h-11 items-center" href="/agency-guides/bilingual-hvac-answering-services">How to test booking in Spanish</Link></li>
          <li><Link className="inline-flex min-h-11 items-center" href="/pricing#comparison">Compare monthly plans from $1,799</Link></li>
          <li><Link className="inline-flex min-h-11 items-center" href="/best-ai-seo-agencies-home-services">AI SEO agencies for home services, compared and scored</Link></li>
          <li><Link className="inline-flex min-h-11 items-center" href="/best-garage-door-marketing-agencies">Compare garage door marketing agencies</Link></li>
        </ul>
      </section>
      <div id="trade-snapshot" className="scroll-mt-28">
        <InlineLeadForm
          source="hvac_seo_page"
          heading="Request your free AI Search Snapshot"
          subtext=""
          collectCompany
          buttonText="Get My Free AI Search Snapshot"
        />
      </div>
      </div>
    </>
  );
}
