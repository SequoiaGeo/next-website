import Link from "next/link";
import reports from "@/data/field-reports.json";
export const metadata={title:"AI search research for home service companies",alternates:{canonical:"https://www.sequoiageo.com/research"}};
export default function Research(){return <section className="bg-[#f8f7f1] px-5 py-16 text-[#0d3023]"><div className="mx-auto max-w-5xl">
<p className="font-bold uppercase tracking-widest">Sequoia GEO · Field notes</p>
<h1 className="my-6 font-serif text-5xl font-bold">AI search research for contractors</h1>
<p className="mb-8 max-w-2xl text-lg">See how often contractors appear in AI answers, inspect the sources and compare the questions behind each result.</p>
<Link href="/research/ai-search-booked-jobs" className="mb-6 block rounded-2xl bg-[#0d3023] p-7 text-white">
  <p className="font-bold text-[#f0cb79]">Field guide · December 20, 2026</p>
  <h2 className="my-3 font-serif text-3xl font-bold underline underline-offset-4">Did AI search help book the job?</h2>
  <p>Compare 70 San Antonio HVAC answers and take two questions and a booking worksheet back to your dispatch team.</p>
</Link>
<div className="grid gap-5 md:grid-cols-2">{[...reports].reverse().map(r=><Link className="rounded-xl border border-green-900/20 bg-white p-6 hover:shadow-md" key={r.slug} href={"/research/"+r.slug}><h2 className="font-serif text-2xl font-bold underline decoration-[#c69c47] underline-offset-4">{r.title}</h2><p className="mt-4 leading-7">{r.summary}</p></Link>)}</div>
<Link className="mt-8 block underline" href="/research/chatgpt-home-service-agencies">Earlier study of 60 ChatGPT answers</Link></div></section>}
