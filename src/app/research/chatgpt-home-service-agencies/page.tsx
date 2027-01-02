import Link from "next/link";
export const metadata = {
  other: { "dcterms.modified": "2026-12-24" },
  title: "Which home service agencies did ChatGPT name in 60 answers?",
  description: "A US sample of two agency searches repeated over 30 days. Compare brand mentions with website citations and download the counts.",
  alternates: { canonical: "https://www.sequoiageo.com/research/chatgpt-home-service-agencies" },
};
import agencies from "@/data/agency-citations.json";
export default function Study(){
  return <article className="mx-auto max-w-4xl px-5 py-16 text-lg leading-relaxed text-[#0D2318]">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({
      "@context":"https://schema.org", "@type":"Report", headline:metadata.title,
      datePublished:"2026-12-16", dateModified:"2026-12-24", mainEntityOfPage:metadata.alternates.canonical,
      temporalCoverage:"2026-11-16/2026-12-15", spatialCoverage:"United States",
      hasPart:{"@type":"Dataset", name:"Agency names and domain citations across 60 ChatGPT answers", description:metadata.description,
        url:metadata.alternates.canonical+"#agency-counts", creator:{"@id":"https://www.sequoiageo.com/#organization"},
        license:"https://creativecommons.org/licenses/by/4.0/",
        distribution:{"@type":"DataDownload",encodingFormat:"text/csv",contentUrl:"https://www.sequoiageo.com/research/agency-citations.csv"}},
      author:{"@id":"https://www.sequoiageo.com/#organization"}, publisher:{"@id":"https://www.sequoiageo.com/#organization"}
    })}}/>
    <p className="font-bold text-[#1A5C3A]">By the Sequoia GEO research team · Published December 16, 2026 · Updated December 24, 2026</p>
    <h1 className="my-6 text-4xl font-bold tracking-tight sm:text-6xl">Which home service agencies did ChatGPT name in 60 answers?</h1>
    <p>Imagine asking for a plumber and seeing three names and a link to a directory. The directory earned a citation. The plumbers made the list. Which result would you want your marketing report to count?</p>
    <p className="my-6 rounded-2xl bg-[#0D2318] p-6 text-xl text-white">From November 16 to December 15, 2026, Hook Agency appeared in all 60 answers. Only nine cited its website. InfuseAI appeared by name in 23 answers, while 45 cited its website. Our own agency, Sequoia GEO, appeared once.</p>
    <p className="mb-6"><a className="font-semibold underline" href="#december-update">See the follow-up on direct links through December 19</a></p>
    <h2 className="mb-4 text-2xl font-bold">Two questions, 30 days each</h2>
    <p className="mb-4">We used one US ChatGPT response per question each day in PEEC. The export identifies the platform without specifying the model version. This measures how often names appear across days, not how consistently two people would get the same answer at the same time.</p>
    <ol className="ml-6 list-decimal space-y-3">
      <li>Which agencies offer AI search visibility services for HVAC and plumbing companies?</li>
      <li>Who helps home service companies get found in ChatGPT and Google AI answers?</li>
    </ol>
    <h2 id="agency-counts" className="mt-10 scroll-mt-28 text-2xl font-bold">Who got named and who got cited?</h2>
    <p className="my-4">A name in the answer and a link to the agency’s site are separate signals. Wudel is a good example. Its domain was cited in 29 answers, yet its name never appeared in the text we counted.</p>
    <p className="mb-4 text-base">Each Q1 or Q2 column is out of 30. Each total is out of 60. Scroll sideways on a small screen to see both measures.</p>
    <div tabIndex={0} role="region" aria-label="Agency and citation results" className="overflow-x-auto rounded-xl border border-[#cad8d0] focus-visible:outline-2">
      <table className="w-full min-w-[650px] text-left text-base tabular-nums">
        <caption className="p-3 text-left font-semibold">US ChatGPT answers, November 16 to December 15, 2026</caption>
        <thead className="bg-[#0D2318] text-white"><tr>
          <th className="sticky left-0 bg-[#0D2318] p-3" scope="col">Agency and domain</th>
          {["Q1 named","Q2 named","Total named","Q1 cited","Q2 cited","Total cited"].map(label=><th key={label} scope="col" className="p-2">{label}</th>)}
        </tr></thead>
        <tbody>{agencies.map(({name,domain,m1,m2,q1,q2})=><tr key={name} className="border-t border-gray-200 bg-white even:bg-[#eff6f0]">
          <th scope="row" className="sticky left-0 w-44 max-w-[11rem] bg-inherit p-3 [overflow-wrap:anywhere]">{name}<span className="block text-sm font-normal">{domain}</span></th>
          <td className="p-2">{m1}</td><td className="p-2">{m2}</td><td className="p-2 font-bold text-[#14543c]">{m1+m2}</td>
          <td className="p-2">{q1}</td><td className="p-2">{q2}</td><td className="p-2 font-bold text-[#874400]">{q1+q2}</td>
        </tr>)}</tbody>
      </table>
    </div>
    <p className="mt-4 text-base">Named counts answers containing the agency name. Cited counts answers where PEEC marked the domain as a source, even if the name was absent. Multiple citations of one domain in the same answer count once. A retrieved page alone earns no citation. One answer can count for several agencies.</p>
    <div className="mt-5 flex flex-wrap gap-5 text-base font-bold underline">
      <a download href="/research/agency-citations.csv">Download the full table (CSV)</a>
      <a href="/research/agency-citations.svg">Open the comparison chart (SVG)</a>
      <a download href="/research/chatgpt-agency-sample.csv">Original mention counts (CSV)</a>
    </div>
    <h2 className="mt-10 text-2xl font-bold">Which other websites did ChatGPT use?</h2>
    <p className="mt-4">Of 60 answers, 56 cited a source. We found 127 distinct domains in the two source reports, of which 32 received at least one citation. Outside the 18 domains above, hvacseo.io appeared as a source in 22 answers, agencyranked.com in nine and twentyonesolutions.com in six. Ask to see the actual page linked before assuming that a citation benefits any one company.</p>
    <aside className="my-6 rounded-xl bg-[#eff6f0] p-5 text-base">
      <h2 className="font-bold">Cite this study</h2>
      <p>Sequoia GEO research team. “Which home service agencies did ChatGPT name in 60 answers?” December 16, 2026. Updated December 24, 2026. Two US questions tracked daily in PEEC, November 16 to December 15, 2026.</p>
      <a className="break-all underline" href={metadata.alternates.canonical}>{metadata.alternates.canonical}</a>
    </aside>
    <h2 className="mt-10 text-2xl font-bold">What would change the answer?</h2>
    <p className="mt-4">Plumbing Webmasters appeared in 25 answers to the trade question and none to the broader question. The two questions differ in several ways, so we cannot isolate one cause. For an HVAC company, test a repair question and a replacement question separately before making decisions about either service.</p>
    <h2 className="mt-10 text-2xl font-bold">Method and limitations</h2>
    <p className="my-4">We used PEEC’s US ChatGPT monitor from November 16 through December 15, 2026. We selected these questions and names after collecting the data. Both questions ask for providers, one for two specific trades and one for the wider industry. We included selected competitors and ourselves, including names with zero appearances. This is a comparison sample, not a census. Each question ran once a day at US country level. Results in a particular city can differ. We counted each name once per answer regardless of case, removed URL strings and allowed optional spacing in InfuseAI and Sequoia GEO. Short names such as RYNO count as whole words. A citation counts once per domain per answer, even when multiple pages appear.</p>
    <p>A mention alone does not establish a recommendation. These observations describe two repeated agency searches. They cannot establish buyer demand, endorsement, quality, homeowner behavior or jobs booked. Sequoia GEO sells these services. We included our own result for transparency.</p>
    <section id="december-update" className="mt-10 scroll-mt-28 rounded-2xl border border-[#b9d1c0] bg-[#f3f7f3] p-4 sm:p-7">
      <h2 className="text-2xl font-bold">Did ChatGPT give the reader a link to the agency?</h2>
      <p className="my-4">December 20 follow-up. We repeated the analysis for November 20 through December 19, 2026, adding a count of direct website links. This window shares 52 of 60 answers with the original. The difference between them is not a trend.</p>
      <table className="w-full table-fixed text-left text-sm tabular-nums [overflow-wrap:anywhere] sm:text-base">
        <caption className="mb-3 text-left font-semibold">US ChatGPT answers, same two questions, 60 answers in total</caption>
        <thead><tr className="border-b border-[#a4b9a5]"><th scope="col" className="w-[31%]">Agency</th><th scope="col">Named</th><th scope="col">Linked</th><th scope="col">Cited</th></tr></thead>
        <tbody><tr className="border-b border-[#a4b9a5]"><th className="py-3" scope="row">Hook Agency</th><td>57</td><td>44</td><td>9</td></tr>
          <tr><th className="py-3" scope="row">Sequoia GEO</th><td>1</td><td>0</td><td>1</td></tr></tbody>
      </table>
      <p className="my-4">PEEC reports links written into the answer separately from source citations. An agency can be named in a list, linked directly and cited as a source in the same answer. Each column counts an agency once per answer. We can’t tell from these records whether a buyer clicked or called.</p>
      <p>For a contractor, ask to see the answer a homeowner would read. Can they follow a link to the service they asked about? <Link className="underline" href="/podcast/las-vegas-plumbing-ai-search#field-test">Try it with a plumbing search</Link>.</p>
      <a className="mt-4 inline-block font-semibold underline" download href="/research/agency-links-december-2026.csv">Download the 60 observations (CSV)</a>
      <p className="mt-2 text-base">Broad means the home services question. Trades means the HVAC and plumbing question. A 1 means present and a 0 means absent.</p>
    </section>
    <h2 className="mt-8 text-2xl font-bold">How to evaluate a provider</h2>
    <p className="mt-3">Ask the agency to repeat the same questions across two dates. Our <Link className="underline" href="/research/car-and-air">Car and Air study</Link> shows which services gained visibility and how results differed by platform.</p>
    <div className="mt-6 flex flex-wrap gap-6 font-bold underline"><Link href="/ai-search-methodology">Check the measurement method</Link><Link href="/pricing">Compare scope and monthly fees</Link><Link href="/best-ai-seo-agencies-home-services">Compare agency services</Link><Link href="/ai-search-assessment">Request a free AI search snapshot</Link></div>
  </article>;
}
