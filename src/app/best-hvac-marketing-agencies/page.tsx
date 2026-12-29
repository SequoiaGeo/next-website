import PageUpdate from "@/components/PageUpdate";
import AgencyGuides from "@/components/AgencyGuides";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

import AgencyTable from "@/components/AgencyTable";
import { providers, type ProviderKey } from "@/data/agency-providers";

export const metadata = {
  other: { "dcterms.modified": "2026-12-21" },
  title: "Best HVAC Marketing Agencies | 2026 Comparison",
  description: "Compare eight HVAC marketing providers by service, pricing and customer fit. See linked sources and questions to ask before signing.",
  alternates: { canonical: "https://www.sequoiageo.com/best-hvac-marketing-agencies" },
};
const keys: ProviderKey[] = ["hook","ryno","scorpion","rival","lemon","commerce","hatch","sequoia"];

export default function Guide() {
  return <div className="bg-[#fafaf8] text-[#0d2318]">
    <PageUpdate modified="2026-12-21" path="/best-hvac-marketing-agencies" />
      <BreadcrumbJsonLd items={[{name:"Home",url:"https://www.sequoiageo.com/"},{name:metadata.title,url:metadata.alternates.canonical}]} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({
      "@context":"https://schema.org", "@type":"ItemList", itemListOrder:"https://schema.org/ItemListUnordered",
      itemListElement:keys.map((key,i)=>({"@type":"ListItem",position:i+1,name:providers[key].name,url:new URL(providers[key].source,metadata.alternates.canonical).href}))
    })}} />
    <section className="bg-[#0D2318] px-5 py-14 text-white">
      <div className="mx-auto max-w-5xl flex flex-col items-start justify-between gap-5">
        <p className="font-bold uppercase tracking-widest text-[#f0cb79]">2026 buyer guide</p>
        <h1 className="max-w-4xl font-serif text-4xl font-bold sm:text-6xl">Which HVAC marketing agency fits your shop?</h1>
        <p className="max-w-3xl text-xl leading-8">If installation crews have openings but the service board is full, a report showing more repair calls tells you very little. Compare six agencies and two software providers by the problem each can help you solve.</p>
        <p className="max-w-3xl text-[#c8edd2]">Sequoia GEO publishes this comparison and is one of the providers. The order carries no ranking. We use public service descriptions and show prices only for the scope we could verify.</p>
      </div>
    </section>
    <section className="mx-auto max-w-5xl px-5 py-12">
      <h2 className="mb-4 font-serif text-3xl font-bold">Compare eight providers</h2>
      <AgencyTable keys={keys} />
      <h2 className="mb-3 mt-10 font-serif text-3xl font-bold">Try this on the first call</h2>
      <p className="text-lg leading-8">Take one ZIP code and ask for the pages an agency would use for an emergency repair and a planned heat pump installation. Have them trace each inquiry through dispatch. Contractor Commerce and Hatch are software options for a team that already has traffic.</p>
      <p className="mt-4 text-lg leading-8">If the same office also books plumbing work, the companion guide compares <Link className="underline" href="/best-plumbing-marketing-agencies">plumbing marketing agencies</Link> with the same checks, so you can judge both trades before you sign.</p>
    </section>
      <section className="bg-[#fafaf8] py-16">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 className="text-xl font-extrabold text-[#1a1a1a] mb-6">Related Resources</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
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

      {/* CTA */}
      <AgencyGuides />
  </div>;
}
