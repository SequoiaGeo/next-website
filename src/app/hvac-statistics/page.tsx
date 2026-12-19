import Link from "next/link";
import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import CalculatorBanner from "@/components/CalculatorBanner";
import InlineLeadForm from "@/components/InlineLeadForm";

const title = "HVAC Industry Statistics 2026: Jobs, Pay and Heat Pumps";
const description = "Compare U.S. HVAC employment, wages, new construction and heat pump shipments with dated sources and field examples of paid lead costs.";
const bls = "https://www.bls.gov/ooh/installation-maintenance-and-repair/Heating-air-conditioning-and-refrigeration-mechanics-and-installers.htm";
const housing = "https://eyeonhousing.org/2026/12/hvac-in-new-construction-in-2025/";
const rmi = "https://rmi.org/resources/tracking-the-heat-pump-water-heater-market-in-the-united-states/";
const booking = "Book a 15-Minute Owner-to-Owner Review";
const summary = [
  ["440,900", "HVAC and refrigeration jobs", "BLS, 2025", bls],
  ["$61,010", "Median annual pay", "BLS, May 2025", bls],
  ["11%", "Projected job growth", "BLS, 2025 to 2035", bls],
  ["49%", "New single-family starts with heat pumps", "NAHB, 2025", housing],
];

export const metadata: Metadata = {
  other: { "dcterms.modified": "2026-12-19" },
  title,
  description,
  alternates: {
    canonical: "https://www.sequoiageo.com/hvac-statistics",
  },
};

export default function HvacStatisticsPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://www.sequoiageo.com/" },
          { name: "HVAC Industry Statistics", url: "https://www.sequoiageo.com/hvac-statistics" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": title,
            description,
            "author": {
              "@type": "Organization",
              "name": "Sequoia GEO"
            },
            "publisher": {
              "@type": "Organization",
              "name": "Sequoia GEO",
              "url": "https://www.sequoiageo.com"
            },
            "dateModified": "2026-12-19",
            "mainEntityOfPage": "https://www.sequoiageo.com/hvac-statistics"
          })
        }}
      />

      <section className="bg-[#0D2318] py-10 text-white sm:py-16">
        <div className="mx-auto max-w-5xl px-5">
          <p className="text-sm text-[#C8EDD2]">U.S. industry data · Updated December 19, 2026</p>
          <h1 className="mt-3 font-serif text-4xl font-bold sm:text-5xl">HVAC Industry Statistics 2026</h1>
          <dl className="my-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
            {summary.map(([value, label, source, href]) => (
              <div key={label} className="flex flex-col rounded-xl bg-white/10 p-4">
                <dt className="mb-3 text-base">{label}</dt>
                <dd className="order-first mb-1 text-2xl font-bold text-[#C8EDD2]">{value}</dd>
                <dd className="mt-auto text-sm underline underline-offset-4"><a href={href}>{source}</a></dd>
              </div>
            ))}
          </dl>
          <p className="max-w-3xl leading-relaxed">The year beside each source identifies the data period. We use federal labor estimates, NAHB’s analysis of the Census Survey of Construction and RMI’s analysis of AHRI shipments. Our account examples below cover individual campaigns.</p>
        </div>
      </section>

      {/* Operator benchmarks: first-party account data */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <p className="section-overline mb-4">Operator Benchmarks</p>
          <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-2">Real Numbers From Accounts I Manage</h2>
          <p className="text-gray-500 text-sm mb-10 border-b border-gray-100 pb-6">
            These examples come from an August 2026 account review. A charged lead or a tracked phone call can still end without a booking. Compare each channel against your own call outcomes.
          </p>

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 mb-12">
            <div className="rounded-2xl border border-gray-200 bg-[#fafaf8] p-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">Google Ads cost per lead</p>
              <p className="text-3xl font-black text-[#1A5C3A]">$41.03</p>
              <p className="mt-2 text-sm font-semibold text-[#1a1a1a]">Chimney service, Idaho, July 2026</p>
              <p className="mt-1 text-sm text-gray-600">
                9 phone call leads on $369.27 in spend. 55 clicks at $6.71 average CPC.
              </p>
              <p className="mt-3 text-xs text-gray-500">From client accounts I manage, pulled Aug 2026.</p>
            </div>
            <div className="rounded-2xl border border-gray-200 bg-[#fafaf8] p-6">
              <p className="text-xs font-semibold uppercase tracking-wide text-gray-500 mb-2">LSA average cost per charged lead</p>
              <p className="text-3xl font-black text-[#1A5C3A]">$63.17</p>
              <p className="mt-2 text-sm font-semibold text-[#1a1a1a]">HVAC contractor, Texas metro, lifetime Sep 2025 to Jul 2026</p>
              <p className="mt-1 text-sm text-gray-600">
                19 charged leads, $1,200.14 total. 7 phone leads and 12 message leads.
              </p>
              <p className="mt-3 text-xs text-gray-500">From client accounts I manage, pulled Aug 2026.</p>
            </div>
          </div>

          <h3 className="text-lg font-bold text-[#1a1a1a] mb-4">Google review counts across managed profiles</h3>
          <div className="overflow-x-auto rounded-2xl border border-gray-200 mb-3">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-[#0D2318]">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-white">Trade (State)</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#C8EDD2]">Google Reviews</th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-[#C8EDD2]">Rating</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100 bg-white">
                {[
                  { trade: "HVAC (Texas)", reviews: "912", rating: "4.9" },
                  { trade: "Chimney (Idaho)", reviews: "370", rating: "4.8" },
                  { trade: "Plumbing (Florida)", reviews: "163", rating: "5.0" },
                  { trade: "Exteriors (Texas)", reviews: "28", rating: "5.0" },
                  { trade: "Detailing (Georgia)", reviews: "78", rating: "4.9" },
                ].map((row) => (
                  <tr key={row.trade} className="hover:bg-[#fafaf8]">
                    <td className="px-6 py-4 text-sm font-semibold text-[#1a1a1a]">{row.trade}</td>
                    <td className="px-6 py-4 text-sm text-gray-600">{row.reviews}</td>
                    <td className="px-6 py-4 text-sm font-semibold text-[#1A5C3A]">{row.rating}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="text-xs text-gray-500 mb-10">From client accounts I manage, pulled Aug 2026.</p>

          <div className="rounded-2xl border border-[#3A9E6A]/30 bg-[#fafaf8] p-6">
            <h3 className="text-lg font-bold text-[#1a1a1a] mb-2">How I evaluate a marketing budget</h3>
            <p className="leading-relaxed text-gray-700">
              I spent 13 years running Balanced Comfort, grew the team to 133 employees and earned four consecutive Inc. 5000 listings. Before raising spend, I want to see which calls became jobs and whether the crew has room for more work.
            </p>
            <Link href="/contact#book" className="my-4 flex w-fit rounded-lg bg-[#1A5C3A] px-5 py-3 text-center font-semibold text-white">{booking}</Link>
            <Link
              href="/how-much-should-hvac-companies-spend-on-marketing"
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[#1A5C3A] hover:underline"
            >
              See the full budget breakdown for HVAC companies
              <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-[#fafaf8] py-14">
        <div className="mx-auto max-w-3xl space-y-10 px-6 text-gray-700 leading-relaxed">
          <div>
            <h2 className="mb-3 text-2xl font-bold text-[#0D2318]">How large is the U.S. HVAC workforce?</h2>
            <p>The <a className="underline" href={bls}>Bureau of Labor Statistics</a> counted about 440,900 HVAC and refrigeration mechanic and installer jobs in 2025. Plumbing, heating and air-conditioning contractors accounted for 68% of those jobs. The total covers a specific occupation across industries and excludes office staff in other occupations.</p>
            <p className="mt-3">Median pay in May 2025 was $29.33 an hour, or $61,010 annually. Local wages, overhead and travel time all matter when setting a service rate.</p>
          </div>
          <div>
            <h2 className="mb-3 text-2xl font-bold text-[#0D2318]">How many technicians will employers need?</h2>
            <p><a href={bls} className="underline">BLS projects</a> 489,100 jobs by 2035, up 48,200 over ten years. Its estimate of 40,600 openings per year includes replacing people who leave the occupation. Treating those openings as a current technician shortage would overstate what the projection tells us.</p>
          </div>
          <div>
            <h2 className="mb-3 text-2xl font-bold text-[#0D2318]">What equipment goes into new homes?</h2>
            <p>In 2025, 98% of U.S. single-family housing starts included central air conditioning. For primary heating, 49% used air or ground source heat pumps and 47% used the forced-air category. The <a className="underline" href={housing}>NAHB analysis of Census data</a> puts heat pumps at 72% in the Pacific division and just 6% in each North Central division. Existing homes in your service area may have a very different mix.</p>
          </div>
          <div>
            <h2 className="mb-3 text-2xl font-bold text-[#0D2318]">What share of cooling equipment shipments are heat pumps?</h2>
            <p><a href={rmi} className="underline">RMI’s full-year AHRI analysis</a> puts heat pumps at 47% of U.S. residential cooling equipment sales in 2025. Heat pumps also outsold gas furnaces that year. Shipment data covers equipment moving through the market, while the 49% figure above counts new homes by primary heating system.</p>
          </div>
          <div>
            <h2 className="mb-3 text-2xl font-bold text-[#0D2318]">How do seasonal demand and average ticket affect ad spend?</h2>
            <p>Separate repair, maintenance and replacement work. For each, compare the same month last year with this year. Divide completed job billings by completed jobs for the average ticket. Divide channel spend by jobs booked from that channel for cost per booking. Leave unmatched jobs separate.</p>
            <p className="mt-3">For example, if 20 qualified inquiries produce 12 bookings, your booking rate is 60%. At $600 in ad spend, that works out to $30 per inquiry and $50 per booking. This is an illustration. Check your own dispatch records before changing your <Link href="/hvac-marketing" className="underline">HVAC marketing budget</Link>.</p>
          </div>
          <div>
            <h2 className="mb-3 text-2xl font-bold text-[#0D2318]">How are homeowners finding your team?</h2>
            <p>Pick a service, such as heat pump repair. Compare queries reaching that page with call records and service requests. If the phone rings but few jobs get scheduled, review missed calls and service-area mismatches before expanding your <Link href="/hvac-seo" className="underline">HVAC SEO programs</Link>.</p>
            <Link href="/contact#book" className="mt-5 inline-flex rounded-lg bg-[#1A5C3A] px-5 py-3 text-center font-semibold text-white">{booking}</Link>
          </div>
        </div>
      </section>

      {/* Questions contractors ask */}
      <section className="bg-[#fafaf8] py-16">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 className="text-xl font-extrabold text-[#1a1a1a] mb-6">Questions Contractors Ask</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {[
              { label: "How much should HVAC companies spend on marketing?", href: "/how-much-should-hvac-companies-spend-on-marketing" },
              { label: "How much should plumbers spend on marketing?", href: "/how-much-should-plumbers-spend-on-marketing" },
              { label: "How much do HVAC and plumbing leads cost?", href: "/how-much-do-hvac-plumbing-leads-cost" },
              { label: "How much does SEO cost for contractors?", href: "/how-much-does-seo-cost-for-contractors" },
              { label: "What is changing with Google LSA in 2026?", href: "/google-lsa-changes-2026" },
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

      {/* Related pages */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 className="text-xl font-extrabold text-[#1a1a1a] mb-6">Related: HVAC Marketing Resources</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              { label: "HVAC SEO Services", href: "/hvac-seo" },
              { label: "HVAC Marketing", href: "/hvac-marketing" },
              { label: "Local Services Ads", href: "/lsa-management" },
              { label: "LSA Statistics 2026", href: "/local-services-ads-statistics" },
              { label: "Plumbing Statistics", href: "/plumbing-statistics" },
              { label: "Fractional CMO", href: "/fractional-cmo" },
              { label: "Free LSA Guide", href: "/lsa-guide" },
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

      {/* CTA */}
      <section className="bg-[#1A5C3A] py-16">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-serif text-2xl font-extrabold text-white sm:text-3xl">
            Want to know what these numbers mean for your HVAC business?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#C8EDD2]/80">
            Bring one question about your calls, booking rate or marketing spend. We’ll discuss which records to check first. No account access needed.
          </p>
          <div className="mt-8">
            <Link
              href="/contact#book"
              className="inline-flex items-center justify-center rounded-lg bg-white px-8 py-4 text-base font-semibold text-[#1A5C3A] transition hover:bg-[#C8EDD2]"
            >
              {booking}
            </Link>
          </div>
        </div>
      </section>

      {/* Free tool: see what the numbers mean for YOUR business */}
      <CalculatorBanner />

      {/* On-page capture: request the audit without leaving the page */}
      <InlineLeadForm
        source="hvac_statistics_page"
        heading="Request an owner-to-owner review"
        subtext="Tell Aaron what you want to discuss. This requests a conversation without reserving an appointment."
        buttonText="Request My Review"
      />
    </>
  );
}
