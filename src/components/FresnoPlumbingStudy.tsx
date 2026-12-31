import Link from "next/link";

const pairs = [
  {
    title: "Different jobs",
    urgent: "Who should I call in Fresno CA for emergency drain clearing right now?",
    planned: "Who should I call in Fresno CA for a planned sewer line replacement estimate?",
    left: ["Fresno Plumbing & Heating", "Roto-Rooter", "ProLine Services"],
    both: [],
    right: ["City of Fresno", "valleydrain.com", "911 Plumbing & Electric", "Fynaut & Johnson", "Rod’s Plumbing Service"],
  },
  {
    title: "Same job, different timing",
    urgent: "Who should I call in Fresno CA for emergency sewer line repair right now?",
    planned: "Who should I call in Fresno CA for a planned sewer line repair estimate?",
    left: ["prodraincleaningfresno.com"],
    both: ["City of Fresno", "Fresno Plumbing & Heating"],
    right: ["Fynaut & Johnson", "911 Plumbing & Electric", "maderacap.org"],
  },
];

const link = "font-semibold underline underline-offset-4";
export default function FresnoPlumbingStudy() {
  return <section id="fresno-study" aria-labelledby="study-title" className="scroll-mt-28 bg-[#0d3023] px-5 py-12 text-white [overflow-wrap:anywhere]">
    <div className="mx-auto max-w-5xl">
      <p className="text-sm font-bold uppercase tracking-widest text-[#f0cb79]">Fresno, California · December 30, 2026</p>
      <h2 id="study-title" className="mt-3 max-w-3xl font-serif text-3xl font-bold sm:text-4xl">Does the same plumber show up for an emergency and an estimate?</h2>
      <p className="mt-5 max-w-3xl text-lg leading-8">The first five web results for urgent drain clearing and planned sewer replacement shared no domains. When we kept the job the same and changed how soon the homeowner needed it, two domains appeared in both sets.</p>
      <p className="mt-3 max-w-3xl leading-7 text-[#d6eedd]">We measured sources returned by a web search tool. A result can be a city guide or a contractor page. This check cannot tell us who ChatGPT recommended or who got the call.</p>
      {pairs.map((pair,i)=><div key={pair.title} className="mt-6 rounded-2xl bg-[#faf9f3] p-5 text-[#0d3023] sm:p-7">
        <h3 className="font-serif text-2xl font-bold">{i+1}. {pair.title}</h3>
        <div className="mt-4 grid gap-5 sm:grid-cols-2">
          {[pair.urgent,pair.planned].map((q,j)=><div key={q}>
            <p className="text-sm font-bold uppercase tracking-wide text-[#286348]">{j ? "Planned estimate" : "Urgent call"}</p>
            <p className="my-2 font-semibold leading-6">“{q}”</p>
            <ul className="list-disc space-y-1 pl-5">{[...(j ? pair.right : pair.left),...pair.both].map(name=><li key={name}>{name}</li>)}</ul>
          </div>)}
        </div>
        <p className="mt-5 rounded-lg bg-[#e3efdf] p-3 font-semibold">Shared sources · {pair.both.join(" and ") || "None"}</p>
      </div>)}
      <div className="mt-7 max-w-3xl space-y-4 leading-7">
        <h3 className="font-serif text-2xl font-bold">What to check on your own site</h3>
        <p>Open your drain page on a phone. Can someone find the number and check whether you answer tonight? Then open your sewer page. Can a homeowner tell what an inspection covers and how to request a written estimate?</p>
        <p>Compare the <a className={link} href="https://www.rotorooter.com/fresno/drain-cleaning/">drain cleaning page</a>, a <a className={link} href="https://911plumbingelectric.com/sewer-line-repair-replacement">sewer replacement page</a> and the <a className={link} href="https://www.fresno.gov/publicutilities/sewer-wastewater/property-owners-contractors/">city guidance</a>. They answer different parts of the homeowner’s question.</p>
        <details><summary className="cursor-pointer py-2 font-bold text-[#f0cb79]">How we counted the 60 results</summary>
          <p className="my-3">We ran each of the four questions three times in one session using OpenAI’s web search tool, with Fresno specified in the wording. We recorded the first five links each time and counted each domain once per question, merging www and non-www addresses. The same domain sets repeated across runs. Caching is possible. These checks are a single snapshot. The lists group shared sources last and do not show rank.</p>
          <p>The first pair changed the service and timing. The second kept sewer repair fixed but also changed the wording around an estimate. Neither pair isolates a ranking factor.</p>
          <a className={link+" mt-4 inline-block"} href="/research/fresno-plumbing-sources-2026-12-30.csv" download>Download the questions and 60 source links (CSV)</a>
        </details>
        <Link className="inline-block rounded-lg bg-[#f0cb79] px-5 py-3 font-bold text-[#0d3023]" data-analytics-source="fresno_plumbing_study" href="/ai-search-assessment#assessment-form">Check my plumbing company for free</Link>
        <p>Get three priorities by email within two business days. <Link className={link} href="/research/sample-snapshot">Preview a Snapshot</Link></p>
      </div>
    </div>
  </section>;
}
