import ResultHeadline from "@/components/ResultHeadline";
import Link from "next/link";
import { CaseCards } from "@/components/HomepageCaseStudies";
import PageUpdate from "@/components/PageUpdate";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

const canonical="https://www.sequoiageo.com/case-studies";
export const metadata = {
  title: "Home Service Marketing Case Studies | Sequoia GEO",
  description: "See what contractors paid per inquiry, which lead earned a credit and how a check of HVAC callbacks changed the follow-up list.",
  alternates:{canonical}, other:{"dcterms.modified":"2027-01-02"}
};
const cases=[
  ["Car and Air","53% more mentions in Gemini answers","Gemini named this automotive detailing shop in 116 of 392 answers in December 2026, up from 76 of 392 in November. We tested the same 28 questions.","/research/car-and-air"],
  ["Amazing Air Solutions","What will a service visit cost?","We tested four mobile service paths. A homeowner can check the visit fee or choose a free replacement estimate before making a request.","/case-studies/amazing-air-solutions"],
  ["A Fireman’s Chimney Sweep","228% more Google Search impressions","Across two 28-day periods ending December 22, 2026, impressions rose from about 7,480 to 24,500. Clicks fell from 129 to 89.","/case-studies/firemans-chimney-sweep"],
];
export default function CaseStudiesPage(){
 return <>
  <PageUpdate path="/case-studies" modified="2027-01-02" />
  <BreadcrumbJsonLd items={[{name:"Home",url:"https://www.sequoiageo.com/"},{name:"Case studies",url:canonical}]} />
  <header className="bg-[#0d3023] px-5 py-12 text-white sm:py-16">
    <div className="mx-auto max-w-6xl">
      <p className="font-bold text-[#f0cb79]">The Sequoia Proof Library · January 2, 2027</p>
      <h1 className="mt-4 max-w-4xl font-serif text-4xl font-bold leading-tight sm:text-6xl">What did the contractor get for the money?</h1>
      <p className="mt-5 max-w-3xl text-xl leading-8 text-[#e0f2e8]">One contractor paid 39% less per inquiry on a smaller budget. Another got a credit for a lead outside its trade. Here’s the work behind each result and what you can check in your own business.</p>
      <nav aria-label="Browse evidence" className="mt-6 flex flex-wrap gap-x-6 gap-y-3 font-bold underline underline-offset-4">
        <a href="#local-demand">Lead costs and calls</a><a href="#callbacks">Booking review</a>
        <a href="#search-clicks">AI and Google Search</a><a href="#diagnostics">Measurement</a>
      </nav>
    </div>
  </header>
  <div className="bg-[#faf9f4] text-[#0d2318]">
    <section id="local-demand" aria-label="Client implementation records" className="mx-auto max-w-6xl scroll-mt-28 px-5 py-12">
      <h2 className="font-serif text-3xl font-bold">What changed in the office and the ad account?</h2>
      <CaseCards />
    </section>
    <section id="callbacks" className="scroll-mt-28 bg-[#133e30] px-5 py-12 text-white">
      <div className="mx-auto max-w-5xl">
        <p className="font-semibold text-[#f0cb79]">HVAC dispatch review · November 14 to December 13, 2026</p>
        <h2 className="mt-3 max-w-3xl font-serif text-3xl font-bold sm:text-4xl">Eleven calls looked unbooked. Three had a callback worth checking.</h2>
        <p className="mt-4 max-w-3xl text-lg leading-8">We matched inbound calls to the office’s outgoing calls by phone number and time. Three callbacks were marked booked just 9, 17 and 31 minutes after the first call.</p>
        <dl className="my-7 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[["21","Inbound calls flagged as leads"],["10","Marked booked on the first call, including a reschedule"],["3","Same-day callbacks marked booked"],["8","Still needed a history check"]].map(([v,k])=><div key={k} className="flex flex-col-reverse justify-end gap-2 rounded-xl bg-white/10 p-4"><dt>{k}</dt><dd className="font-serif text-4xl font-bold text-[#f0cb79]">{v}</dd></div>)}
        </dl>
        <p className="max-w-3xl text-lg leading-8">The office can check the three matches against appointment IDs first, then look up the other eight before assigning follow-up. That helps keep a customer who already scheduled from getting another sales call.</p>
        <p className="mt-4 max-w-3xl text-base leading-7 text-[#cee6d7]">Anonymized ServiceTitan call export reviewed December 14, 2026. A matching number flags a possible booking for review. Check the appointment ID and job history before counting a new booking.</p>
        <Link href="/research/ai-search-booked-jobs" className="mt-5 inline-block font-bold underline underline-offset-4">Use the booking worksheet with your dispatcher</Link>
      </div>
    </section>
    <section id="search-clicks" className="mx-auto max-w-5xl scroll-mt-28 px-5 py-12">
      <h2 className="font-serif text-3xl font-bold">From the first search to a service request</h2>
      {cases.map(([name,title,copy,url])=><article key={url} className="mt-6 grid gap-4 border-t border-[#c2d4c6] pt-6 md:grid-cols-[1fr_2fr]">
        <p className="font-bold text-[#1a5c3a]">{name}</p><div><h3 className="text-xl font-bold"><ResultHeadline title={title} /></h3>
        <p className="my-3 leading-7">{copy}</p><Link href={url} className="font-semibold underline underline-offset-4">Read the {name} study</Link></div>
      </article>)}
    </section>
    <section id="diagnostics" className="mx-auto max-w-5xl scroll-mt-28 px-5 pb-10">
      <h2 className="font-serif text-3xl font-bold">What belongs on an owner’s monthly report?</h2>
      <p className="my-4 max-w-3xl text-lg leading-8">Four numbers matter here. How many calls did the team answer? How many inquiries fit the work and territory? How many led to a new booking? What did each booking cost?</p>
      <p className="mb-4 max-w-3xl text-lg leading-8">Our January 2027 baseline starts with the office’s own records. We group repeat contacts for the same request and check the job ID so a reschedule counts once. For paid campaigns, we divide ad spend by distinct new bookings tied to that source. We keep unmatched calls separate.</p>
      <div className="flex flex-wrap gap-5 font-bold underline underline-offset-4">
        <Link href="/proof-system">How we check the records</Link><Link href="/ai-search-methodology">AI Search methodology</Link>
        <Link href="/research/chatgpt-home-service-agencies">60 ChatGPT answers and sources</Link><Link href="/home-services-ai-recommendation-report">Home service recommendation study</Link>
      </div>
      <aside id="client-records" className="mt-8 scroll-mt-28 border-t border-[#c2d4c6] pt-6">
        <h3 className="text-xl font-bold">Founder operating history</h3>
        <p className="mt-2 leading-7">Aaron Husak spent 13 years running Balanced Comfort. This is founder operating history, not a Sequoia GEO client result. <Link className="font-bold underline" href="/case-studies/balanced-comfort">Read the operating history</Link>.</p>
      </aside>
    </section>
    <section className="bg-[#0d3023] px-5 py-12 text-white">
      <div className="mx-auto max-w-5xl">
        <h2 className="font-serif text-3xl font-bold">Can homeowners find you and request a job?</h2>
        <p className="my-4 max-w-2xl text-lg">Enter your website to check local visibility, phone links and booking options. Get a 30-day action plan. No email required.</p>
        <Link href="/scorecard" className="forest-button">Run Sequoia Scorecard</Link>
        <p className="mt-5">Prefer a personal review? <Link className="font-semibold underline underline-offset-4" href="/ai-search-assessment">Request a free AI Search Snapshot</Link>.</p>
      </div>
    </section>
  </div>
 </>;
}
