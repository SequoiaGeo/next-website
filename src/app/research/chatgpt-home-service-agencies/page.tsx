import Link from "next/link";
export const metadata = {
  other: { "dcterms.modified": "2026-12-19" },
  title: "Which home service agencies did ChatGPT name in 60 answers?",
  description: "A US sample of two agency searches repeated over 30 days. Compare brand mentions with website citations and download the counts.",
  alternates: { canonical: "https://www.sequoiageo.com/research/chatgpt-home-service-agencies" },
};
import { counts } from "@/data/agency-study";
export default function Study(){
  return <article className="mx-auto max-w-4xl px-5 py-16 text-lg leading-relaxed text-[#0D2318]">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({
      "@context":"https://schema.org", "@type":"Report", headline:metadata.title,
      datePublished:"2026-12-16", dateModified:"2026-12-19", mainEntityOfPage:metadata.alternates.canonical,
      author:{"@id":"https://www.sequoiageo.com/#organization"}, publisher:{"@id":"https://www.sequoiageo.com/#organization"}
    })}}/>
    <p className="font-bold text-[#1A5C3A]">Sequoia GEO research · Published December 16, 2026 · Updated December 19, 2026</p>
    <h1 className="my-6 text-4xl font-bold tracking-tight sm:text-6xl">Which home service agencies did ChatGPT name in 60 answers?</h1>
    <p>Imagine asking for a plumber and seeing three names and a link to a directory. The directory earned a citation. The plumbers made the list. Which result would you want your marketing report to count?</p>
    <p className="my-6 rounded-2xl bg-[#0D2318] p-6 text-xl text-white">Hook Agency appeared in all 60 answers. Only nine cited its website. InfuseAI appeared by name in 23 answers, while 45 cited its website. Our own agency, Sequoia GEO, appeared once.</p>
    <h2 className="mb-4 text-2xl font-bold">Two questions, 30 days each</h2>
    <ol className="ml-6 list-decimal space-y-3">
      <li>Which agencies offer AI search visibility services for HVAC and plumbing companies?</li>
      <li>Who helps home service companies get found in ChatGPT and Google AI answers?</li>
    </ol>
    <table className="my-8 w-full table-fixed text-left text-base">
      <caption className="pb-3 text-left">Number of answers naming each selected agency, out of 30 per question</caption>
      <thead className="bg-[#0D2318] text-white"><tr><th scope="col" className="w-[46%] p-2">Agency</th><th scope="col">Q1</th><th scope="col">Q2</th><th scope="col">Total</th></tr></thead>
      <tbody>{counts.map(([name,a,b])=><tr key={name} className="border-b border-gray-200 even:bg-[#eff6f0]"><th scope="row" className="p-2 [overflow-wrap:anywhere]">{name}</th><td>{a}</td><td>{b}</td><td>{a+b}</td></tr>)}</tbody>
    </table>
    <a download href="/research/chatgpt-agency-sample.csv" className="font-bold underline">Download the aggregate counts (CSV)</a>
    <h2 className="mt-10 text-2xl font-bold">What would change the answer?</h2>
    <p className="mt-4">Plumbing Webmasters appeared in 25 answers to the trade question and none to the broader question. The two questions differ in several ways, so we cannot isolate one cause. For an HVAC company, test a repair question and a replacement question separately before making decisions about either service.</p>
    <h2 className="mt-10 text-2xl font-bold">Method and limitations</h2>
    <p className="my-4">We used PEEC’s US ChatGPT monitor from November 16 through December 15, 2026. We selected these questions and names after collecting the data. We counted each name once per answer regardless of case, removed URL strings and allowed optional spacing in InfuseAI and Sequoia GEO. Short names such as RYNO count as whole words. A citation counts once per domain per answer, even when multiple pages appear.</p>
    <p>These observations describe two repeated agency searches. They cannot establish buyer demand, endorsement, quality, homeowner behavior or jobs booked. Sequoia GEO sells these services. We included our own result for transparency.</p>
    <h2 className="mt-8 text-2xl font-bold">How to evaluate a provider</h2>
    <p className="mt-3">Ask the agency to repeat the same questions across two dates. Our <Link className="underline" href="/research/car-and-air">Car and Air study</Link> shows why a gain on one platform can hide a decline on another.</p>
    <div className="mt-6 flex flex-wrap gap-6 font-bold underline"><Link href="/ai-search-methodology">Check the measurement method</Link><Link href="/pricing">Compare scope and monthly fees</Link><Link href="/best-ai-seo-agencies-home-services">Compare agency services</Link><Link href="/ai-search-assessment">Request a free AI search snapshot</Link></div>
  </article>;
}
