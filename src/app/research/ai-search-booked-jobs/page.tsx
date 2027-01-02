import Link from "next/link";
import panel from "@/data/hvac-call-study.json";

const title = "Did AI search help book the job?";
const description = "See how 70 ChatGPT answers varied, how to log AI discovery in ServiceTitan and how to compare qualified HVAC and plumbing inquiries with booked jobs.";
const url = "https://www.sequoiageo.com/research/ai-search-booked-jobs";
export const metadata = {
  title: "How to track AI search leads and booked jobs in HVAC and plumbing",
  description, alternates: { canonical: url },
  openGraph: { title, description, url, type: "article", publishedTime: "2026-12-20", modifiedTime: "2027-01-02" },
};
const link = "font-semibold text-[#17583a] underline decoration-2 underline-offset-4";
const heading = "mb-5 font-serif text-3xl font-bold leading-tight sm:text-4xl";
const rows = [
  ["First discovery", "ChatGPT suggested the company", "Google Maps"],
  ["How they reached you", "Called through Google Maps", "Called through Google Maps"],
  ["Where AI helped", "Finding a contractor", "Comparing two estimates"],
  ["What was booked", "AC repair visit", "Water heater estimate"],
];

export default function BookingStudy() {
  return <article className="bg-[#faf9f4] text-[#0d3023]">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
      "@context":"https://schema.org", "@type":"Report", headline:title, description,
      datePublished:"2026-12-20", dateModified:"2027-01-02", mainEntityOfPage:url,
      author:{"@type":"Organization",name:"Sequoia GEO",url:"https://www.sequoiageo.com/"},
    })}} />
    <header className="bg-[#0d3023] px-5 py-12 text-white sm:py-16">
      <div className="mx-auto max-w-4xl">
        <Link href="/research" className="font-bold uppercase tracking-widest text-[#f0cb79] underline">Sequoia GEO field notes</Link>
        <h1 className="mb-5 mt-6 max-w-3xl font-serif text-4xl font-bold leading-tight sm:text-6xl">{title}</h1>
        <p className="max-w-3xl text-xl leading-8">A homeowner asks ChatGPT for a contractor, looks up the name on Google Maps and taps Call. Your phone report says Google. What would you ask the caller?</p>
        <p className="mt-5 text-base text-[#cee5d6]">Sequoia GEO research team · <time dateTime="2026-12-20">December 20, 2026</time> · Updated <time dateTime="2027-01-02">January 2, 2027</time></p>
        <nav aria-label="Field guide sections" className="mt-7 flex flex-wrap gap-x-6 gap-y-3 font-semibold text-[#f0cb79] underline underline-offset-4">
          <a href="#questions">70 answers</a><a href="#intake">Two questions for dispatch</a><a href="#servicetitan">ServiceTitan setup</a><a href="#log">Booking worksheet</a><a href="#method">Method</a>
        </nav>
      </div>
    </header>

    <div className="mx-auto max-w-4xl space-y-12 px-5 py-12 text-lg leading-8 [&_section]:scroll-mt-36">
      <section id="questions">
        <h2 className={heading}>One shop, two very different searches</h2>
        <p>We repeated the five San Antonio questions in our <Link className={link} href="/research/sample-snapshot">sample Snapshot</Link> daily for 14 days. ChatGPT named Davco Service Co. eight times for reliable AC repair. When we asked for reliable repair with upfront pricing and good reviews, the name never appeared.</p>
        <div className="mt-7 grid gap-4 sm:grid-cols-2">
          {[panel[0], panel[3]].map((r,i)=><div key={r.question} className="rounded-2xl border border-[#bdd3c4] bg-white p-6">
            <p className="text-base font-semibold">{i === 0 ? "Reliable AC repair" : "Reliability, price and reviews"}</p>
            <p className="my-4 font-serif text-5xl font-bold">{r.named}<span className="text-2xl font-normal"> of 14 answers</span></p>
            <div className="flex gap-1" aria-hidden="true">{Array.from({length:14},(_,j)=><span key={j} className={"h-5 flex-1 rounded-sm "+(j<r.named?"bg-[#1a5c3a]":"bg-[#e2e7df]")} />)}</div>
          </div>)}
        </div>
        <p className="mt-6">If your agency only tracked the first question, you could walk away thinking you were covered. Ask to see the wording for the jobs you actually have room to take. We changed several details at once, so we can’t tell which one mattered.</p>
        <table className="mt-7 w-full table-fixed text-left text-base leading-6">
          <caption className="pb-4 text-left font-semibold">US ChatGPT answers, December 4 to 17, 2026. Each row covers 14 answers.</caption>
          <thead className="bg-[#0d3023] text-white"><tr>
            <th scope="col" className="w-[49%] p-2 sm:w-[62%] sm:p-4">Homeowner question</th>
            <th scope="col" className="p-2 sm:p-4">Davco named</th>
            <th scope="col" className="p-2 sm:p-4">Any source cited</th>
          </tr></thead>
          <tbody>{panel.map(r=><tr key={r.question} className="border-b border-[#bed0c3] align-top even:bg-white">
            <th scope="row" className="p-2 font-normal [overflow-wrap:anywhere] sm:p-4">{r.question}</th>
            <td className="p-2 font-bold sm:p-4">{r.named}</td><td className="p-2 sm:p-4">{r.cited}</td>
          </tr>)}</tbody>
        </table>
        <p className="my-4 text-base leading-7">The furnace replacement answers all cited sources. None named Davco. A citation can point to any website in the answer. These counts say nothing about a contractor’s quality, availability or actual bookings.</p>
        <a className={link} href="/research/hvac-call-study.csv" download>Download all 70 observations (CSV)</a>
      </section>

      <section id="second-opinion" className="scroll-mt-32 space-y-5">
        <h2 className={heading}>Can an AI assistant get a second HVAC estimate?</h2>
        <p>We paired two requests by date in our San Antonio sample, December 4 to 17, 2026. A request for a furnace replacement quote returned a recorded citation on all 14 days. An emergency AC booking request did so on just one. On 13 dates only the quote answer had a citation. The equipment and urgency also differed, so we cannot attribute the difference to the wording.</p>
        <p>A source link tells us where an answer got information. We never sent a request or checked appointment availability in this test. To check your own site, ask an assistant to find your estimate page and explain the next step without sending anything. Check its link, service area, fees and contact options on a phone.</p>
        <h3 className="text-2xl font-bold">Follow a second opinion through dispatch</h3>
        <p>Worked example. A homeowner uses AI to compare a repair quote. An email asks for a second estimate. The homeowner later calls and confirms a time. Ask permission to follow up directly and confirm the request before scheduling.</p>
        <dl className="divide-y divide-[#bad5c6] rounded-xl border border-[#bad5c6] bg-white px-5">
          {[
            ["Discovery", "If the homeowner confirms AI helped compare estimates, record comparison as its role. Leave first discovery unknown unless confirmed. An automated email alone cannot settle it."],
            ["Inquiry", "Save email as the contact channel. Link the follow-up call to the same request in ServiceTitan or Housecall Pro. Keep the existing campaign source."],
            ["Booking", "Count one booked estimate once the appointment exists. Record a cancellation or a held visit separately. Count the installation only if the customer schedules that work."],
          ].map(([stage, detail]) => <div className="py-4 sm:grid sm:grid-cols-[8rem_1fr]" key={stage}><dt className="font-bold">{stage}</dt><dd>{detail}</dd></div>)}
        </dl>
        <p><Link className={link} href="/agency-guides/hvac-ai-search#dispatch-test">Assign the owner, agency and dispatcher roles</Link> or <Link className={link} href="/scorecard">check your public contact paths</Link>. A public scan cannot see your calendar.</p>
      </section>
      <section id="one-job" aria-labelledby="one-job-title" className="rounded-2xl bg-[#10392e] p-5 text-white sm:p-8">
        <p className="mb-3 font-semibold text-[#f2ce80]">From the call log · Google Ads</p>
        <h2 id="one-job-title" className={heading}>Two calls. One customer. One completed job.</h2>
        <p>A contractor’s Google Ads call report showed two calls from the same number. We asked the owner to check each entry against the office records.</p>
        <ol className="my-5 space-y-3">
          <li><strong>First call.</strong> The owner confirmed a new customer scheduled service and the crew completed the work.</li>
          <li><strong>Second call.</strong> The owner matched it to the same customer and the same job. We kept the call in the activity log and counted the booking once.</li>
        </ol>
        <p className="border-t border-white/30 pt-4"><strong>Try this with your dispatcher.</strong> Match repeat callers to appointment and job IDs. A second job needs a separate work record. Confirm completion before marking the work done.</p>
        <p className="mt-4 text-base leading-7 text-[#d6e9df]">Anonymized Google Ads call log, July 13 to August 11, 2026. The owner confirmed the outcome on August 17. This example shows how we counted one paid search booking. AI influence is unknown.</p>
      </section>

<section id="intake">
        <h2 className={heading}>What to ask after you’ve handled the service request</h2>
        <p>Start with the homeowner’s words. Keep the original call tracking source in your system and add a separate field for how they discovered you.</p>
        <ol className="my-6 space-y-5 rounded-2xl border-l-4 border-[#c69c47] bg-white p-6">
          <li><strong>1. “How did you first hear about us?”</strong><br/>Give the caller time to answer. If they say Google, record Google.</li>
          <li><strong>2. “What did you look at before you decided to call?”</strong><br/>If they mention an AI tool, ask what it helped them do. If they can’t recall, leave it unknown.</li>
        </ol>
        <table className="w-full table-fixed text-left text-base leading-6 [overflow-wrap:anywhere]">
          <caption className="pb-4 text-left font-semibold">Two fictional calls that would look identical in a phone report</caption>
          <thead className="bg-[#0d3023] text-white"><tr>{["Record","HVAC","Plumbing"].map(t=><th className="p-2 sm:p-4" scope="col" key={t}>{t}</th>)}</tr></thead>
          <tbody>{rows.map(([label,a,b])=><tr className="border-b border-[#bed0c3] align-top even:bg-white" key={label}><th className="p-2 sm:p-4" scope="row">{label}</th><td className="p-2 sm:p-4">{a}</td><td className="p-2 sm:p-4">{b}</td></tr>)}</tbody>
        </table>
        <p className="mt-5">Both callers used AI. Only the first credits it with finding the shop. The second booked an estimate. Count the installation only if it is later booked, and check the job record before marking it complete.</p>
        <aside id="rescheduled-call" className="mt-6 scroll-mt-32 space-y-3 rounded-2xl border border-[#bed0c3] bg-white p-5 text-[#0d3023]">
          <h3 className="text-xl font-bold">What if the homeowner calls twice?</h3>
          <p>In this fictional example, the homeowner says ChatGPT suggested the shop for a leaking water heater. They dial from Google Maps. Save both facts on inquiry W17 and link it to the diagnostic visit, J42.</p>
          <p>The customer calls back to move the visit to Friday. Keep the same references. That gives the office two calls, one inquiry and one booking. If the technician quotes a replacement, leave the estimate open until the homeowner schedules the installation or declines.</p>
        </aside>
      </section>
<section id="servicetitan" className="scroll-mt-28 space-y-5">
  <h2 className={heading}>How to track ChatGPT leads in ServiceTitan</h2>
  <p>A homeowner asks ChatGPT for plumbers, looks one up on Google Maps and calls the tracking number. The number tells you how the call arrived. Only the caller can tell you what put the company on their list.</p>
  <ol className="list-decimal space-y-4 pl-6 marker:font-bold">
    <li><strong>Keep the original campaign.</strong> Check which campaign the phone number or dynamic number insertion assigned. Changing it manually can overwrite the original assignment. Record the homeowner’s account separately.</li>
    <li><strong>Add an optional job field.</strong> With the right permissions, open Settings, then Operations, then Custom Fields. Select Add, choose the job record and create a dropdown called “First heard about us.” Use your usual sources, plus ChatGPT, Gemini, another AI tool, other and unknown. Start with one job type and leave it optional.</li>
    <li><strong>Ask before suggesting an answer.</strong> If the homeowner used AI only to compare quotes, keep the original discovery source and record the comparison in a separate note. For an inquiry that never becomes a job, keep an entry in the intake log below. A job report alone misses those calls.</li>
    <li><strong>Check the outcome.</strong> In a compatible job report, use Edit Columns to include your custom field. Match the intake reference to the job and check its status. Keep an estimate, a booked installation and a completed job distinct. Flag cancellations and merge callbacks about the same request.</li>
  </ol>
  <aside className="rounded-xl border border-green-900/20 bg-white p-5">
    <h3 className="mb-2 font-serif text-2xl font-bold">How do I check my agency’s AI search report?</h3>
    <p>Choose one service and ask for a dated question, the answer, the linked source and a change your agency made. Then compare that month’s intake log with the schedule. If three people said ChatGPT helped and two booked, ask whether AI first introduced the company or helped them compare options. Keep unknown answers in the report.</p>
  </aside>
  <p className="text-base leading-7">Check your account permissions and settings against ServiceTitan’s guides to <a className={link} href="https://help.servicetitan.com/docs/use-custom-fields">custom fields and reports</a> and <a className={link} href="https://help.servicetitan.com/residential-s-r/docs/marketing-pro-ads-smart-attribution-1">Smart Attribution</a>. The example is a proposed workflow. It does not measure the results of the San Antonio search study.</p>
</section>
      <section id="log" className="rounded-2xl bg-[#e4efe5] p-6 sm:p-9">
        <h2 className={heading}>Run a one-week check at your shop</h2>
        <p>Take every new service inquiry for seven days. Give repeat contacts about the same request one reference. Check that reference against your schedule at week’s end and revisit pending estimates the following week.</p>
        <p className="my-5"><strong>Example.</strong> Of 20 qualified inquiries, three callers say AI helped them find you. Two of those three book a visit. Record three AI discovery inquiries and two bookings. If five callers couldn’t recall a source, keep all five in the unknown group.</p>
        <a className="inline-block rounded-lg bg-[#0d3023] px-5 py-3 font-semibold text-white underline" href="/research/ai-booking-log.csv" download>Download the blank call log (CSV)</a>
        <p className="mt-4 text-base leading-7">Keep the log in your own system. Use internal references and leave names, phone numbers and customer addresses out of the sheet.</p>
      </section>

      <section id="method">
        <h2 className={heading}>How we counted</h2>
        <p>Sequoia GEO used PEEC to review one US ChatGPT answer per question per day. The prompts named San Antonio. We did not verify a searcher location within the city. We chose the company and questions from our existing example after seeing the final day. That day is included here.</p>
        <p className="mt-4">We counted an answer once if its text contained “Davco” regardless of case. We checked the name matches against the business. We counted an answer as citing a source when PEEC recorded at least one citation. A zero means no citation was recorded. The CSV uses 1 for yes and 0 for no.</p>
        <p className="mt-4">This is a descriptive example of repeated prompts. It cannot estimate homeowner demand or the number of calls generated. We have no booking data for this example and imply no business relationship. The call examples and worksheet are separate teaching tools.</p>
        <p className="mt-5"><Link className={link} href="/ai-seo-for-hvac">HVAC search checks</Link> · <Link className={link} href="/geo-for-plumbers">Plumbing search checks</Link> · <Link className={link} href="/ai-search-methodology">Measurement method</Link> · <Link className={link} href="/best-plumbing-marketing-agencies">Plumbing agency comparison</Link></p>
      </section>
      <aside className="border-t border-[#bacbbb] pt-7">
        <h2 className={heading}>Which questions should you track first?</h2>
        <p>Get a free AI Search Snapshot. We’ll check 10 to 20 questions for your trade and market and email three priorities within two business days.</p>
        <Link className={"mt-4 inline-block "+link} href="/ai-search-assessment">Request my free Snapshot</Link>
      </aside>
    </div>
  </article>;
}
