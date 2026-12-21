import Link from "next/link";
import {notFound} from "next/navigation";
import panel from "@/data/car-and-air-panel.json";
import reports from "@/data/field-reports.json";

export const dynamicParams=false;
export function generateStaticParams(){return reports.map(r=>({study:r.slug}))}
type Props={params:{study:string}};
function report(p:Props){
 const r=reports.find(x=>x.slug===p.params.study);
 if(!r)notFound();
 return r;
}
function studyModified(slug:string) {
 if (slug === "hvac-plumbing-ai-agencies") return "2026-12-21";
 return ["car-and-air","ai-platform-overlap"].includes(slug) ? "2026-12-20" : "2026-12-18";
}
export function generateMetadata(p:Props){
 const r=report(p);
 return {other:{"dcterms.modified":studyModified(r.slug)},title:{absolute:r.title+" | Sequoia GEO"},description:r.summary,alternates:{canonical:"https://www.sequoiageo.com/research/"+r.slug}};
}
export default function Study(p:Props){
 const r=report(p);
 return <article className="bg-[#faf9f4] text-[#0d2318]">
 <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({
   "@context":"https://schema.org", "@type":"Report", headline:r.title, datePublished:r.slug==="ai-platform-overlap"?"2026-12-20":"2026-12-18",
   dateModified:studyModified(r.slug), mainEntityOfPage:"https://www.sequoiageo.com/research/"+r.slug,
   author:{"@id":"https://www.sequoiageo.com/#organization"}, publisher:{"@id":"https://www.sequoiageo.com/#organization"}
 })}} />
 <header className="bg-[#0d3023] px-5 py-12 text-white sm:py-20">
 <div className="mx-auto max-w-4xl">
 <Link className="text-sm font-bold uppercase tracking-widest text-[#f0cb79]" href="/research">Sequoia GEO / Field notes</Link>
 <h1 className="mt-6 font-serif text-4xl font-bold leading-tight sm:text-6xl">{r.title}</h1>
 <p className="mt-6 max-w-3xl text-xl leading-relaxed text-[#e0f2e8]">{r.summary}</p>
 <p className="mt-6">Sequoia GEO research team · {r.slug==="ai-platform-overlap"?<time dateTime="2026-12-20">December 20, 2026</time>:<time dateTime="2026-12-18">December 18, 2026</time>}{r.slug==="car-and-air" && " · Updated December 20, 2026"}{r.slug==="hvac-plumbing-ai-agencies" && " · Updated December 21, 2026"}</p>
 </div></header>
 <div className="mx-auto max-w-5xl px-5 py-12">
 <div className="mx-auto max-w-3xl"><h2 className="font-serif text-3xl font-bold">{r.section}</h2><p className="mt-4 text-lg leading-8">{r.intro}</p></div>
 <div className="my-8 overflow-x-auto rounded-xl border border-[#c9dacd] bg-white" tabIndex={0} role="region" aria-label={r.section}>
 <table className="w-full text-left text-base"><caption className="sr-only">{r.section}</caption>
 <thead className="bg-[#1a5c3a] text-white"><tr>{r.headers.map(h=><th key={h} scope="col" className="min-w-[8rem] p-4">{h}</th>)}</tr></thead>
 <tbody>{r.rows.map(row=><tr key={row[0]} className="border-t border-[#c9dacd] align-top even:bg-[#f0f6ef]"><th scope="row" className="min-w-[10rem] p-4">{row[0]}</th>{row.slice(1).map((v,i)=><td key={i} className="p-4">{/^(https:|\/)/.test(v)?<a className="font-semibold text-green-900 underline" href={v} aria-label={"Source for "+row[0]}>{v.startsWith("/")?"Sequoia GEO":new URL(v).hostname.replace(/^www\./,"")}</a>:v}</td>)}</tr>)}</tbody></table></div>
 <p className="mb-8 text-sm sm:hidden">Swipe across the table for all columns.</p>
 <div className="mx-auto max-w-3xl"><h2 className="font-serif text-3xl font-bold">{r.follow}</h2>
 {r.body.map(t=><p className="mt-5 text-lg leading-8" key={t}>{t}</p>)}
 {r.slug==="car-and-air" && <>
   <h2 className="mt-10 font-serif text-3xl font-bold">One question, two different trends</h2>
   <p className="mt-4 text-lg leading-8">“Who installs paint protection film in Marietta, Georgia?” ChatGPT named Car and Air in 9 of 14 answers in November and 4 of 14 in December. Gemini moved from 3 of 14 to 9 of 14. For the shop, the next step is to compare which installation pages each assistant cited.</p>
   <h3 className="mt-6 text-xl font-bold">What we changed during the second measurement</h3>
   <p className="mt-3 text-lg leading-8">On December 7 we added structured business information across the website and published a directory of service and appointment pages at <a className="underline" href="https://www.carandair.com/llms.txt">Car and Air’s llms.txt</a>. The December sample began three days earlier. We cannot isolate the effect of either change.</p>
   <details className="mt-7 rounded-xl border border-[#c9dacd] bg-white p-4">
     <summary className="cursor-pointer text-lg font-bold">See all 28 questions, including zero mentions</summary>
     <p className="my-4">Each cell shows November 6 to 19 followed by December 4 to 17, 2026. The first number counts answers naming the shop. The second counts answers recorded by PEEC. A platform may mention a shop without recommending it.</p>
     <div role="region" aria-label="All Car and Air questions" tabIndex={0} className="overflow-x-auto">
       <table className="min-w-[640px] table-fixed text-left leading-6">
         <caption className="sr-only">Matched US answer counts by question and engine</caption>
         <thead className="bg-[#0d3023] text-white"><tr>{["Question","ChatGPT","Gemini","Google AI Overviews"].map(h=><th scope="col" className="p-3" key={h}>{h}</th>)}</tr></thead>
         <tbody>{panel.map(([q,...values])=><tr key={q} className="border-b align-top even:bg-[#edf4ed]">
           <th scope="row" className="w-[40%] p-3">{q}</th>{values.map((v,i)=><td className="p-3 tabular-nums" key={i}>{v}</td>)}
         </tr>)}</tbody>
       </table>
     </div>
   </details>
 </>}
 <ul className="my-8 space-y-3 border-l-4 border-[#c69c47] pl-5">{r.links.map(([name,url])=><li key={url}><a className="font-semibold text-green-900 underline" href={url}>{name}</a></li>)}</ul>
 <aside className="rounded-2xl bg-[#0d3023] p-7 text-white"><h2 className="font-serif text-2xl font-bold">Who gets named in your city?</h2><p className="my-4">Get a review of 10 to 20 questions and three priorities by email within two business days. Aaron Husak brings 13 years of experience running Balanced Comfort to the review.</p>
 <Link href="/ai-search-assessment" className="inline-block rounded-lg bg-[#f0cb79] px-5 py-3 font-bold text-[#0d2318]">Get my free AI Search Snapshot</Link></aside>
 </div></div></article>
}
