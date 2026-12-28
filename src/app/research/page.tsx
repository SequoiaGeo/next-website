import Link from "next/link";
import reports from "@/data/field-reports.json";
export const metadata={other:{"dcterms.modified":"2026-12-24"},title:"AI search research for home service companies",alternates:{canonical:"https://www.sequoiageo.com/research"}};
export default function Research(){return <section className="bg-[#f8f7f1] px-5 py-16 text-[#0d3023]"><div className="mx-auto max-w-5xl">
<p className="font-bold uppercase tracking-widest">Sequoia GEO · Field notes</p>
<h1 className="my-6 font-serif text-5xl font-bold">AI search research for contractors</h1>
<p className="mb-8 max-w-2xl text-lg">See how often contractors appear in AI answers, inspect the sources and compare the questions behind each result.</p>
<section className="mb-6 rounded-2xl border border-green-900/20 bg-white p-6 sm:p-8">
  <p className="font-bold text-[#24593b]">Featured study · US ChatGPT answers · December 2026</p>
  <h2 className="my-3 font-serif text-3xl font-bold"><Link className="underline underline-offset-4" href="/research/chatgpt-home-service-agencies">Who gets named when contractors look for an agency?</Link></h2>
  <p>From November 16 to December 15, Hook Agency appeared in 60 of 60 answers. Only nine cited its website. A contractor can make a homeowner’s shortlist even when a directory gets the link.</p>
  <details className="mt-5">
    <summary className="cursor-pointer font-bold">What we asked and how results varied</summary>
    <ol className="my-4 ml-5 list-decimal space-y-2">
      <li>Which agencies offer AI search visibility services for HVAC and plumbing companies?</li>
      <li>Who helps home service companies get found in ChatGPT and Google AI answers?</li>
    </ol>
    <p>We tracked one US ChatGPT answer per question per day in PEEC for 30 days. A second window ending December 19 included 52 of the original answers. Hook appeared in 28 of 30 trade-specific answers and 29 of 30 broader answers in that window. The overlap limits what we can infer about change over time. The exported counts do not identify a model version.</p>
    <Link className="mt-4 inline-block underline" href="/research/chatgpt-home-service-agencies#december-update">Check the 57 mentions, 44 links and nine citations in the follow-up</Link>
  </details>
</section>
<Link href="/research/ai-search-booked-jobs" className="mb-6 block rounded-2xl bg-[#0d3023] p-7 text-white">
  <p className="font-bold text-[#f0cb79]">Field guide · December 20, 2026</p>
  <h2 className="my-3 font-serif text-3xl font-bold underline underline-offset-4">Did AI search help book the job?</h2>
  <p>Compare 70 San Antonio HVAC answers and take two questions and a booking worksheet back to your dispatch team.</p>
</Link>
<Link href="/research/2027-home-service-predictions" className="mb-6 block rounded-2xl bg-[#0d3023] p-7 text-white">
  <p className="font-bold text-[#f0cb79]">Predictions · December 28, 2026</p>
  <h2 className="my-3 font-serif text-3xl font-bold underline underline-offset-4">9 predictions for 2027 in home services</h2>
  <p>AI agents booking jobs, ads inside AI answers, flat demand and the human counteroffer, researched from ServiceTitan, Google, BrightLocal, Harvard and ACHR sources, with the numbers checked and the rumors labeled.</p>
</Link>
<div className="grid gap-5 md:grid-cols-2">{[...reports].reverse().map(r=><Link className="rounded-xl border border-green-900/20 bg-white p-6 hover:shadow-md" key={r.slug} href={"/research/"+r.slug}><h2 className="font-serif text-2xl font-bold underline decoration-[#c69c47] underline-offset-4">{r.title}</h2><p className="mt-4 leading-7">{r.summary}</p></Link>)}</div>
</div></section>}

