import Link from "next/link";
import { checked, providers, type Provider, type ProviderKey } from "@/data/agency-providers";
import { counts } from "@/data/agency-study";

export default function AgencyTable({keys}: {keys: ProviderKey[]}) {
  return <>
    <p className="mb-5 text-base leading-7">Sequoia GEO · Updated {checked}. Prices cover different services. “Ask” means we could not verify a comparable rate or term on the linked page. Mentions count names in our <Link className="underline" href="/research/chatgpt-home-service-agencies">60 US ChatGPT answers</Link> from November 16 to December 15, 2026. Unmeasured providers were outside our count.</p>
    <table className="w-full table-fixed text-left text-base leading-6 [overflow-wrap:anywhere]">
      <caption className="sr-only">Provider pages, scope, monthly fees, initial terms and brand mentions</caption>
      <thead className="bg-[#0d2318] text-white"><tr>
        <th scope="col" className="w-[39%] p-3 md:w-[25%]">Provider</th>
        <th scope="col" className="p-3">Service, price and term</th>
        <th scope="col" className="hidden w-[20%] p-3 sm:table-cell">Mentions</th>
      </tr></thead>
      <tbody>{keys.map(key=>{
        const a: Provider = providers[key];
        const sample = counts.find(([name])=>name===a.studyName);
        const total = sample ? (sample[1]+sample[2]) + "/60" : "Unmeasured";
        return <tr key={key} className="border-b border-[#ccd9ce] align-top odd:bg-white even:bg-[#eff5ed]">
          <th scope="row" className="p-3 md:p-5">
            <a href={a.source} className="text-[#14502f] underline underline-offset-4">{a.name}</a>
            {key==="sequoia" && <span className="block text-sm font-normal">Publisher</span>}
            <span className="mt-3 block text-sm font-normal sm:hidden">{total}{sample && " mentions"}</span>
          </th>
          <td className="p-3 md:p-5">
            <strong>{a.focus}</strong>
            <p className="mt-1">{a.price ?? "Ask for pricing"} · {a.term ?? "Ask for term"}</p>
          </td>
          <td className="hidden p-3 tabular-nums sm:table-cell md:p-5">{total}</td>
        </tr>;
      })}</tbody>
    </table>
    <h2 className="mb-4 mt-10 font-serif text-3xl font-bold">What to ask each provider</h2>
    <div className="grid gap-3 md:grid-cols-2 md:items-start">{keys.map(key=>{
      const a = providers[key];
      return <details key={key} className="rounded-xl border border-[#c7d7c8] bg-white p-5">
        <summary className="cursor-pointer font-bold text-[#165135]">{a.name}</summary>
        <p className="my-3 leading-7">{a.publicFit}</p>
        <p className="mb-3 border-l-2 border-[#c69c47] pl-3">{a.verify}</p>
        <a className="underline" href={a.source}>Check {a.name}’s offering</a>
      </details>;
    })}</div>
    <aside className="mt-6 rounded-2xl bg-[#0d3023] p-6 leading-7 text-white">
      <h3 className="font-serif text-2xl font-bold">How to check our work</h3>
      <p className="my-3">In our <Link className="underline" href="/research/car-and-air">Car and Air study</Link>, Gemini mentions rose from 76 to 116 of 392 answers while ChatGPT mentions fell from 45 to 38 of 392. Both periods were during service. Mentions alone cannot tell you who booked a job.</p>
      <div className="flex flex-wrap gap-x-6 gap-y-2 font-semibold text-[#f0cb79] underline">
        <Link href="/case-studies">See client evidence</Link>
        <Link href="/pricing">Compare Sequoia plans</Link>
        <Link href="/ai-search-assessment">Get a free AI Search Snapshot</Link>
      </div>
    </aside>
  </>;
}
