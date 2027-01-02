import Link from "next/link";
import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import FaqJsonLd from "@/components/FaqJsonLd";
import InlineLeadForm from "@/components/InlineLeadForm";

export const metadata: Metadata = {
  title: "How Much Does SEO Cost for Contractors? HVAC & Plumbing",
  description:
    "Compare AI Search Foundation at $1,799 a month with Core from $4,500 including Local Services Ads management. See scope, terms and when to wait.",
  alternates: {
    canonical: "https://www.sequoiageo.com/how-much-does-seo-cost-for-contractors",
  },
  openGraph: {
    title: "How Much Does SEO Cost for Contractors? HVAC & Plumbing",
    description:
      "Compare AI Search Foundation at $1,799 a month with Core from $4,500 including Local Services Ads management. See scope, terms and when to wait.",
    url: "https://www.sequoiageo.com/how-much-does-seo-cost-for-contractors",
    type: "website",
  },
};

const faqs = [
  {
    question: "What does contractor SEO cost per month?",
    answer:
      "AI Search Foundation costs $1,799 a month. Core starts at $4,500 a month including Local Services Ads management for one location. Both start with a 90-day term. Ad spend, when we run ads, is separate: your money, your accounts, billed to you directly by Google.",
  },
  {
    question: "How does the 90-day initial term work?",
    answer:
      "Give written notice on or before day 30 to exit early. Fees remain due through the 30-day notice period. Otherwise the initial term applies, then service continues month to month.",
  },
  {
    question: "Do you discount the fee?",
    answer:
      "No. When budget is tight we phase the ad spend, which is your money anyway, and keep the work whole. A discounted fee buys discounted attention. I would rather you wait until the fee fits than start a program built to underdeliver.",
  },
  {
    question: "What should SEO reporting show me?",
    answer:
      "Calls, booked jobs, and what each cost. If a report cannot connect the work to jobs booked, it is a receipt, not a report. I ran a home services company for 13 years before I sold marketing, and that standard is the reason this practice exists.",
  },
];

export default function ContractorSeoCostPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://www.sequoiageo.com/" },
          {
            name: "How Much Does SEO Cost for Contractors?",
            url: "https://www.sequoiageo.com/how-much-does-seo-cost-for-contractors",
          },
        ]}
      />
      <FaqJsonLd faqs={faqs} />

      {/* Hero: the direct answer, price first */}
      <section className="bg-[#fafaf8] py-20 sm:py-28">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <p className="section-overline mb-4">Pricing, Published</p>
          <h1 className="text-4xl font-extrabold tracking-tight text-[#1a1a1a] sm:text-5xl leading-tight">
            How Much Does SEO Cost for Contractors?
          </h1>
          <p className="mt-6 text-xl leading-relaxed text-gray-700">
            Sequoia GEO’s AI Search Foundation costs $1,799 a month for one trade and one location. Core starts at $4,500 a month and includes Local Services Ads management for one location. The prices below are our fees, not industry averages. Ad spend is billed separately.
          </p>
          <div className="mt-8 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
            <Link
              href="/ai-search-assessment"
              className="inline-flex items-center justify-center rounded-lg bg-[#1A5C3A] px-8 py-4 text-base font-semibold text-white shadow-lg shadow-[#1A5C3A]/25 transition hover:bg-[#0D2318]"
            >
              Get My Free AI Search Snapshot
            </Link>
            <a
              href="tel:5595213122"
              className="text-base font-medium text-[#1A5C3A] hover:text-[#0D2318] transition-colors"
            >
              (559) 521-3122
            </a>
          </div>
        </div>
      </section>

      <section id="trade-costs" className="mx-auto max-w-4xl scroll-mt-28 space-y-5 px-5 py-12 text-lg leading-8 text-[#0d3023]">
        <h2 className="font-serif text-3xl font-bold">What will the first 90 days cost?</h2>
        <p>These examples assume three full monthly payments. They exclude ad spend, optional projects and any early exit. Setup is included in Foundation.</p>
        <table className="w-full table-fixed text-left text-base leading-6 [overflow-wrap:anywhere]">
          <caption className="pb-3 text-left font-semibold">Sequoia GEO service fees in US dollars</caption>
          <thead className="bg-[#0d3023] text-white"><tr>{["Plan","Monthly","3 months"].map(t=><th key={t} scope="col" className="p-2 sm:p-4">{t}</th>)}</tr></thead>
          <tbody>{[["Foundation",1799],["Core",4500]].map(([plan,fee])=>
            <tr key={plan} className="border-b border-green-900/20">
              <th className="p-2 sm:p-4" scope="row">{plan}</th>
              {[1,3].map(n=><td key={n} className="p-2 sm:p-4">{plan==="Core"?"From ":""}${(Number(fee)*n).toLocaleString("en-US")}</td>)}
            </tr>)}</tbody>
        </table>
        <p className="text-base">The initial term is 90 days. For the early exit option, give written notice on or before day 30. Fees continue for the 30-day notice period. <Link className="font-semibold underline" href="/pricing#guarantee">Read the full terms</Link>.</p>
        <h3 id="hvac" className="scroll-mt-28 font-serif text-2xl font-bold">How much does HVAC SEO cost for a single shop?</h3>
        <p>Compare the same three invoices for one market. At advertised monthly rates, three months of <a className="underline" href="https://hvacseo.io/">HVAC SEO</a> starts at $6,000, <a className="underline" href="https://www.hvacfound.com/pricing">HVAC Foundry</a> is $7,500 and <a className="underline" href="https://mindflowmarketing.com/seo/hvac/">Mindflow</a> starts at $8,400. Those are examples using January 2, 2027 rates, before extras. Scope and minimum terms vary. <Link className="underline" href="/agency-guides/hvac-ai-search#compare-providers">Check the agency comparison</Link> for Google profile coverage, call handling and booking verification.</p>
        <p>Consider a shop with a full repair schedule and room for installation estimates. If your office already manages ads, Foundation can focus on replacement questions, improve two pages a month and publish four Google Business Profile posts. Ask to see replacement estimates separately from repair calls.</p>
        <p>Core starts at $2,701 more per month. It covers 50 homeowner questions, four pages and review of up to 20 tracked calls per month, plus Local Services Ads management. Check who manages your ads now before paying a second provider for that work. <Link href="/hvac-seo#hvac-cost" className="font-semibold underline">See the HVAC example</Link>.</p>
        <h3 id="plumbing" className="scroll-mt-28 font-serif text-2xl font-bold">What does plumbing SEO cost across several branches?</h3>
        <p>For one plumbing branch, Foundation costs $1,799 per month. Core starts at $4,500 with Local Services Ads management. A second Core location adds $1,950 per month, bringing the starting cost for two locations to $6,450 per month. For three or more locations or additional trades, we quote the work in writing based on the markets and profiles involved. Core includes matching inquiries to booked jobs and invoices in one compatible CRM when records share an identifier.</p>
        <p>Ask how the work will be divided. One branch might need emergency drain calls while another needs tankless installation estimates. <Link href="/pricing" className="font-semibold underline">Compare plan limits</Link> or <Link className="font-semibold underline" href="/plumbing-seo#plumbing-cost">see the single-shop example</Link>.</p>
      </section>
      <section className="bg-white py-20">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#1a1a1a]">
              What Core includes from $4,500 a month
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              We manage Local Services Ads for one location and review up to 40 charged leads a month. You pay Google directly for ad spend.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {[
              {
                title: "AI search visibility",
                body: "We check 50 homeowner questions monthly, track 10 competitors and create or improve four pages. We document which businesses appear and what sources support them.",
              },
              {
                title: "Calls, tracked to booked jobs",
                body: "We review up to 20 tracked calls each month and separate qualified inquiries from bookings. We report cost per booked job when spend and booking records support it.",
              },
              {
                title: "An operator doing the work",
                body: "I keep a few clients at a time and do the work myself. You are not buying a seat in a 200-account queue. You are buying a senior person who ran a company in your industry thinking about your market every week.",
              },
              {
                title: "Assets you keep",
                body: "Your site, your Business Profile, your Search Console, your content. All of it lives in accounts you control. If we part ways, everything built stays yours, because it was yours the whole time.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-gray-200 bg-[#fafaf8] p-7">
                <h3 className="text-base font-bold text-[#1A5C3A] mb-3">{item.title}</h3>
                <p className="text-sm leading-relaxed text-gray-600">{item.body}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 text-center text-base text-gray-600">
            Trade-specific detail, with real client numbers, is published on my{" "}
            <Link href="/hvac-seo" className="font-medium text-[#1A5C3A] underline hover:text-[#0D2318]">
              HVAC SEO
            </Link>{" "}
            and{" "}
            <Link href="/plumbing-seo" className="font-medium text-[#1A5C3A] underline hover:text-[#0D2318]">
              plumbing SEO
            </Link>{" "}
            pages. If you are evaluating the same starting point for GEO or AI-search work,
            read the{" "}
            <Link href="/pricing" className="font-medium text-[#1A5C3A] underline hover:text-[#0D2318]">
              GEO and AI SEO pricing guide
            </Link>.
          </p>
        </div>
      </section>

      <section className="bg-[#fafaf8] px-6 py-12">
        <div className="mx-auto max-w-3xl space-y-4 text-lg leading-8 text-[#0d3023]">
          <h2 className="font-serif text-3xl font-bold">Can I hire an AI search expert and keep my agency?</h2>
          <p>Yes. Start with a free Snapshot. If you want your team to do the work, the $750 Owner Review gives them a written plan. Start Foundation within 30 days and the review is credited toward month one, leaving $1,049 due for that month.</p>
          <p>Before changing vendors, ask your current agency to show the last change it made, the local question it targeted and which inquiries became appointments. If the evidence is already there, you may only need a better report.</p>
          <Link href="/research/ai-search-booked-jobs#servicetitan" className="font-semibold underline">See how to check booked jobs in ServiceTitan</Link>
        </div>
      </section>

      {/* When not to buy */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#1a1a1a]">
              When You Should Not Buy SEO
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Four honest cases. If one of them is you, keep your money for now.
            </p>
          </div>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
            {[
              {
                title: "You need calls this week",
                body: (
                  <>
                    SEO compounds. Plan in quarters, not weeks. If the board is empty right
                    now, buy managed demand first, like{" "}
                    <Link
                      href="/lsa-management"
                      className="font-medium text-[#1A5C3A] underline hover:text-[#0D2318]"
                    >
                      Local Services Ads
                    </Link>
                    , and add SEO once this month is no longer an emergency.
                  </>
                ),
              },
              {
                title: "Your phones leak",
                body: "If calls already go unanswered or unbooked, visibility multiplies the leak. Fix the answer rate and the booking process first. It is the highest-return work in the building and it costs less than any campaign.",
              },
              {
                title: "You cannot take more work",
                body: "If the schedule is full for months, more calls just create more apologies. Raise prices before you raise call volume. Come back to SEO when capacity opens.",
              },
              {
                title: "The fee would strain cash",
                body: "If the monthly fee would force you to cut dispatch coverage or delay payroll, start with the free Snapshot and make the first correction in-house.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-gray-200 bg-[#fafaf8] p-7">
                <h3 className="text-base font-bold text-[#1a1a1a] mb-3">{item.title}</h3>
                <p className="text-sm leading-relaxed text-gray-600">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* On-page capture */}
      <InlineLeadForm
        source="how_much_does_seo_cost_for_contractors"
        heading="Get a marketing review before you spend a dollar"
        subtext="Tell me where to send it. I will tell you whether SEO is even the right buy for your situation, including when the answer is not yet. No pitch deck."
      />

      {/* FAQ */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#1a1a1a]">
              Contractor SEO Pricing Questions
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

      {/* Related pages */}
      <section className="bg-[#fafaf8] py-16">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#1a1a1a]">
              Keep Going
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { label: "HVAC SEO", href: "/hvac-seo" },
              { label: "Plumbing SEO", href: "/plumbing-seo" },
              { label: "What HVAC and Plumbing Leads Cost", href: "/how-much-do-hvac-plumbing-leads-cost" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-5 py-4 text-sm font-semibold text-[#1A5C3A] shadow-sm hover:border-[#3A9E6A]/40 hover:shadow-md transition"
              >
                {link.label}
                <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
