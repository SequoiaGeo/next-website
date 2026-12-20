import Link from "next/link";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

const title = "Amazing Air Solutions | San Antonio HVAC search case study";
const description = "Google clicks rose from 40 to 60 as impressions fell. Compare two 30-day periods and the work Sequoia GEO did on this HVAC website.";
const url = "https://www.sequoiageo.com/case-studies/amazing-air-solutions";
export const metadata = { title, description, alternates: {canonical: url}, other: {"dcterms.modified": "2026-12-20"} };
const metrics = [
  ["Impressions", "29,465", "25,796"],
  ["Clicks", "40", "60"],
  ["Click rate", "0.14%", "0.23%"],
];

export default function AmazingAirStudy() {
  return <article className="bg-[#faf9f4] text-[#0d3023]">
    <BreadcrumbJsonLd items={[{name:"Home",url:"https://www.sequoiageo.com/"},{name:"Case studies",url:"https://www.sequoiageo.com/case-studies"},{name:"Amazing Air Solutions",url}]}/>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({
      "@context":"https://schema.org","@type":"Article",headline:title,description,mainEntityOfPage:url,
      datePublished:"2026-12-20",dateModified:"2026-12-20",
      author:{"@type":"Organization",name:"Sequoia GEO","@id":"https://www.sequoiageo.com/#organization"},
      about:{"@type":"HVACBusiness",name:"Amazing Air Solutions",areaServed:"San Antonio, Texas"}
    })}}/>
    <header className="bg-[#0d3023] px-5 py-14 text-white">
      <div className="mx-auto max-w-4xl">
        <Link href="/case-studies" className="font-semibold text-[#f0cb79] underline">Client case studies</Link>
        <p className="mt-8 font-semibold text-[#c8edd2]">San Antonio, Texas · Residential HVAC · December 20, 2026</p>
        <h1 className="my-5 font-serif text-4xl font-bold leading-tight sm:text-6xl">Amazing Air Solutions got more clicks from fewer Google impressions</h1>
        <p className="max-w-3xl text-xl leading-8">The share of Google Search impressions that led to a click rose from 0.14% to 0.23% across two 30-day periods. What should the owner check before increasing the marketing budget?</p>
      </div>
    </header>
    <div className="mx-auto max-w-4xl space-y-9 px-5 py-12 text-lg leading-8">
      <section>
        <h2 className="mb-4 font-serif text-3xl font-bold">What changed after the click</h2>
        <p>A homeowner with a broken AC may reach an old service link on a phone. Sequoia GEO rebuilt the site, directed old links to the relevant service pages and fixed mobile navigation and the booking integration. The site now labels the form “Request Service” so a homeowner knows the office still needs to confirm the appointment.</p>
      </section>
      <section className="rounded-2xl border border-[#c5d5c8] bg-white p-4 sm:p-7">
        <h2 className="font-serif text-3xl font-bold">What Google measured</h2>
        <table className="mt-4 w-full table-fixed text-left text-base leading-6 [overflow-wrap:anywhere]">
          <caption className="mb-4 text-left">Google Search Console · Amazing Air Solutions · 2026</caption>
          <thead><tr className="border-b border-green-900">
            <th scope="col" className="w-[40%] py-3">Metric</th>
            <th scope="col" className="pl-2">Apr 10 to May 9</th>
            <th scope="col" className="pl-2">Sep 14 to Oct 13</th>
          </tr></thead>
          <tbody>{metrics.map(([label,a,b])=><tr key={label} className="border-b">
            <th scope="row" className="py-3">{label}</th>
            <td className="pl-2 tabular-nums">{a}</td><td className="pl-2 tabular-nums">{b}</td>
          </tr>)}</tbody>
        </table>
        <p className="mt-5">That’s 20 more organic clicks, a 50% increase, across 3,669 fewer impressions. We calculated each click rate from clicks divided by impressions.</p>
        <p className="mt-4 text-base">We checked the figures on October 16, 2026. Both periods were during the engagement. Seasonality and the mix of searches can change the results. These figures cannot isolate the effect of the rebuild.</p>
      </section>
      <section>
        <h2 className="mb-4 font-serif text-3xl font-bold">Were those clicks for the jobs the shop wanted?</h2>
        <p>Separate repair, maintenance and replacement searches. For each service, match accepted requests and answered calls to the appointment calendar. Keep taps, repeat contacts and confirmed bookings separate.</p>
        <p className="mt-4">This comparison measures Google Search activity. It does not establish AI recommendations, qualified inquiries or booked jobs. To see how we check AI answers separately, <Link className="font-bold underline" href="/research/ai-search-booked-jobs">explore 70 San Antonio observations and the call worksheet</Link>.</p>
      </section>
      <section className="rounded-2xl bg-[#0d3023] p-6 text-white">
        <h2 className="font-serif text-3xl font-bold">Which HVAC job do you want more of?</h2>
        <p className="mt-3">Give us a service and a city. We’ll email you who appeared in AI answers, the sources cited and three priorities within two business days.</p>
        <Link href="/ai-search-assessment" data-analytics-source="amazing_air_case" className="mt-5 inline-block rounded-lg bg-[#f0cb79] px-5 py-3 font-bold text-[#0d3023]">Get my free AI Search Snapshot</Link>
      </section>
    </div>
  </article>;
}
