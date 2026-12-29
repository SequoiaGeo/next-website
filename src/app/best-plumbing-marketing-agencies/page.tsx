import PageUpdate from "@/components/PageUpdate";
import AgencyGuides from "@/components/AgencyGuides";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import InlineLeadForm from "@/components/InlineLeadForm";
import AiSearchEvidencePath from "@/components/AiSearchEvidencePath";

import AgencyTable from "@/components/AgencyTable";
import { providers, type ProviderKey } from "@/data/agency-providers";

export const metadata = {
  other: { "dcterms.modified": "2026-12-21" },
  title: "Best SEO Company for Plumbers? Compare 8 Agencies",
  description: "Compare plumbing marketing and SEO agencies by monthly fees, service coverage and the evidence they can show for drain calls and installation estimates.",
  alternates: { canonical: "https://www.sequoiageo.com/best-plumbing-marketing-agencies" },
};
const keys: ProviderKey[] = ["hook","rival","plumbing","ryno","scorpion","strictly","built","sequoia"];

export default function Guide() {
  return <div className="bg-[#fafaf8] text-[#0d2318]">
    <PageUpdate modified="2026-12-21" published="2026-04-22" path="/best-plumbing-marketing-agencies" />
      <BreadcrumbJsonLd items={[{name:"Home",url:"https://www.sequoiageo.com/"},{name:metadata.title,url:metadata.alternates.canonical}]} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({
      "@context":"https://schema.org", "@type":"ItemList", itemListOrder:"https://schema.org/ItemListUnordered",
      itemListElement:keys.map((key,i)=>({"@type":"ListItem",position:i+1,name:providers[key].name,url:new URL(providers[key].source,metadata.alternates.canonical).href}))
    })}} />
    <section className="bg-[#0D2318] px-5 py-14 text-white">
      <div className="mx-auto max-w-5xl flex flex-col items-start justify-between gap-5">
        <p className="font-bold uppercase tracking-widest text-[#f0cb79]">2026 buyer guide</p>
        <h1 className="max-w-4xl font-serif text-4xl font-bold sm:text-6xl">Which plumbing marketing agency fits your shop?</h1>
        <p className="max-w-3xl text-xl leading-8">A clogged drain tonight and a sewer replacement next month can start with the same search. Ask each agency how it would distinguish the calls, route the work and report the jobs your team books.</p>
        <p className="max-w-3xl text-[#c8edd2]">Sequoia GEO publishes this comparison and is one of the providers. The order carries no ranking. We use public service descriptions and show prices only for the scope we could verify.</p>
      </div>
    </section>
    <section className="mx-auto max-w-5xl px-5 py-12">
      <h2 className="mb-3 font-serif text-3xl font-bold">How do you choose the best SEO company for plumbers?</h2>
      <p className="mb-4 text-lg leading-8">Start with a job you can take this week. Ask each agency to show which page brings in that work, how a customer reaches dispatch and how many distinct inquiries became booked visits. A report that combines drain cleaning, repipes and existing-customer callbacks can hide an empty installation schedule.</p>
      <div className="mb-8 flex flex-wrap gap-x-6 gap-y-3 font-semibold underline">
        <Link href="/how-much-does-seo-cost-for-contractors#plumbing">Compare plumbing SEO costs</Link>
        <Link href="/research/ai-search-booked-jobs#servicetitan">Check booking evidence in ServiceTitan</Link>
      </div>
      <h2 className="mb-4 font-serif text-3xl font-bold">Compare eight providers</h2>
      <AgencyTable keys={keys} />
      <aside className="mt-8 rounded-xl border border-green-900/20 bg-white p-6">
        <h2 className="font-serif text-2xl font-bold">What if the same office books plumbing and HVAC?</h2>
        <p className="my-4 leading-7">Ask for two sample reports. One should separate drain calls from water heater estimates. The other should separate AC repairs from system replacements. Check whether one shared phone number makes the reports count a transferred caller twice.</p>
        <p className="leading-7">If you already have a web team, ask who will implement fixes. If you need both trades covered, get a written price for the second trade and each additional service area before comparing monthly fees.</p>
        <div className="mt-4 flex flex-wrap gap-4 font-semibold underline">
          <Link href="/research/ai-search-booked-jobs#intake">See how to log a call</Link>
          <Link href="/best-hvac-marketing-agencies">Compare HVAC providers</Link>
        </div>
      </aside>
      <h2 className="mb-3 mt-10 font-serif text-3xl font-bold">Try this on the first call</h2>
      <p className="text-lg leading-8">Give each provider one request for an after-hours leak and one for a water heater estimate. Ask which listings show the correct coverage, where the calls go after closing and how you can find both jobs in your own records.</p>
    </section>
      <InlineLeadForm
        source="best_plumbing_agencies_midlist"
        heading="Want an honest read before you pick one?"
        subtext="See which companies appear in your market and what to check first."
        buttonText="Request a plumbing marketing review"
        collectCompany
      />

    <p className="mx-auto max-w-5xl px-5 py-6 text-lg">See how we separate clicks on the phone button from calls received in the <Link className="underline" href="/case-studies/kabam-plumbing">KABAM Plumbing case study</Link>.</p>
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

      {/* CTA */}
      <AgencyGuides />
  </div>;
}
