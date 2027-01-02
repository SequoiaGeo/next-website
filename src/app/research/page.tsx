import ResultHeadline from "@/components/ResultHeadline";
import Link from "next/link";
import reports from "@/data/field-reports.json";
export const metadata={other:{"dcterms.modified":"2027-01-02"},title:"AI search research for home service companies",alternates:{canonical:"https://www.sequoiageo.com/research"}};
export default function Research(){return <section className="bg-[#f8f7f1] px-5 py-16 text-[#0d3023]"><div className="mx-auto max-w-5xl">
<p className="font-bold uppercase tracking-widest">Sequoia GEO · Field notes</p>
<h1 className="my-6 font-serif text-5xl font-bold">AI search research for contractors</h1>
<p className="mb-8 max-w-2xl text-lg">See how often contractors appear in AI answers, inspect the sources and compare the questions behind each result.</p>
<section className="mb-6 rounded-2xl border border-green-900/20 bg-white p-6 sm:p-8">
  <p className="font-bold text-[#24593b]">Featured study · Client visibility · November to December 2026</p>
  <h2 className="my-3 font-serif text-3xl font-bold"><Link className="underline underline-offset-4" href="/research/car-and-air"><ResultHeadline title="53% more mentions in Gemini answers for Car and Air" /></Link></h2>
  <p>Gemini named Car and Air, an automotive detailing shop, in 116 of 392 answers in December 2026, up from 76 of 392 in November. We tested the same 28 questions in both periods.</p>
  <details className="mt-5">
    <summary className="cursor-pointer font-bold">How the study was run and what moved</summary>
    <ol className="my-4 ml-5 list-decimal space-y-2">
      <li>Gemini: 76 of 392 answers in November, 116 of 392 in December.</li>
      <li>Google AI Overviews named the shop in 46 of 266 answers in November and 75 of 352 in December, a <strong>23% higher mention rate</strong>.</li>
      <li>ChatGPT: 45 of 392 in November, 38 of 392 in December.</li>
    </ol>
    <p>We used PEEC to track the same 28 US questions about local automotive detailing services across two matched 14-day periods, November 6 to 19 and December 4 to 17, 2026. Each answer counted once when the brand appeared. November is a comparison baseline, not a pre-engagement control.</p>
    <Link className="mt-4 inline-block underline" href="/research/car-and-air">Read the full Car and Air study</Link>
  </details>
</section>
<Link href="/research/chatgpt-home-service-agencies" className="mb-6 block rounded-2xl bg-[#0d3023] p-7 text-white">
  <p className="font-bold text-[#f0cb79]">Study · US ChatGPT answers · December 2026</p>
  <h2 className="my-3 font-serif text-3xl font-bold underline underline-offset-4">Who gets named when contractors look for an agency?</h2>
  <p>From November 16 to December 15, Hook Agency appeared in 60 of 60 answers. Only nine cited its website. A contractor can make a homeowner’s shortlist even when a directory gets the link.</p>
</Link>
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
<Link href="/research/owner-operator-marketing-consultant" className="mb-6 block rounded-2xl bg-[#0d3023] p-7 text-white">
  <p className="font-bold text-[#f0cb79]">Field notes · December 29, 2026</p>
  <h2 className="my-3 font-serif text-3xl font-bold underline underline-offset-4">How running an HVAC company shaped my marketing advice</h2>
  <p>Aaron Husak ran Balanced Comfort for 13 years, from one truck to 133 employees and four straight Inc. 5000 appearances, before founding Sequoia GEO. What that record changes about marketing advice: cost per booked job, booking rate, capacity, and when not to spend.</p>
</Link>
<div className="grid gap-5 md:grid-cols-2">{[...reports].reverse().filter(r=>r.slug!=="car-and-air").map(r=><Link className="rounded-xl border border-green-900/20 bg-white p-6 hover:shadow-md" key={r.slug} href={"/research/"+r.slug}><h2 className="font-serif text-2xl font-bold underline decoration-[#c69c47] underline-offset-4">{r.title}</h2><p className="mt-4 leading-7">{r.summary}</p></Link>)}</div>
</div></section>}

