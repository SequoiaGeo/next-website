import Link from "next/link";

const checks = [
  ["Language continuity", "The caller could complete the conversation and understand the confirmation in Spanish. Note any transfer or wait."],
  ["Job type and routing", "The record says replacement estimate. It has the correct service area, appointment length and staffing."],
  ["Booking evidence", "The scheduler shows a test appointment ID and a valid time. If no appointment was possible, a named person owns the callback and has a deadline."],
  ["Source detail", "The record retains the first recommendation and how the caller reached you. It distinguishes what the caller reported from what a tracking number measured."],
  ["Closed loop", "In a separate escalation drill, check that someone acknowledged the alert. Close the test records and exclude them from performance reports."],
];

export default function BilingualBookingTest() {
  return <>
    <section className="my-10 space-y-4 rounded-2xl border border-[#cadacc] bg-white p-5 sm:p-8">
      <h2 className="font-serif text-3xl font-bold">Run a test in Spanish</h2>
      <p>Arrange a demo with the provider using a test calendar, fictional details and no live dispatch. Have a fluent speaker play the homeowner. Keep the first part of the conversation open so the agent has to ask the right questions.</p>
      <blockquote lang="es" className="border-l-4 border-[#ac7221] pl-4 font-serif text-2xl">“Mi aire acondicionado todavía funciona, pero ya tiene muchos años. Quiero un presupuesto para cambiarlo. ¿Pueden venir el sábado?”</blockquote>
      <p>“My air conditioner still works, but it’s getting old. I’d like an estimate to replace it. Can you come on Saturday?”</p>
      <p>If the agent asks how you found the shop, add the second part.</p>
      <blockquote lang="es" className="border-l-4 border-[#ac7221] pl-4 font-serif text-2xl">“ChatGPT me recomendó su empresa y después busqué el número en Google.”</blockquote>
      <p>“ChatGPT recommended your company, and then I looked up the number on Google.”</p>
      <p>Check whether the agent preserved both details. Google can be where the caller found the number while ChatGPT was where they first heard the name. Count this as one inquiry. Keep the customer’s account of discovery separate from independently measured referrals.</p>
    </section>
    <h2 className="mb-5 font-serif text-3xl font-bold">What I’d want to see on Monday morning</h2>
    <ol className="list-decimal space-y-4 pl-6 marker:font-bold">
      {checks.map(([label, detail]) => <li key={label}><strong>{label}.</strong> {detail}</li>)}
    </ol>
    <h2 className="mb-3 mt-9 font-serif text-3xl font-bold">Make the quotes comparable</h2>
    <p>Give each vendor the same month of anonymous volumes split by language, time of day and call type. Ask for the total including minimums, transfers, billing increments, overages, holiday coverage, setup and integration. Confirm which shifts have a Spanish-speaking agent available to book directly.</p>
    <p className="mt-4">During a pilot, divide confirmed appointments by distinct eligible inquiries for each language and shift. Exclude test calls, repeat contacts about the same request and existing appointment changes. Check held appointments separately. A difference in the types of jobs callers request can change the rates.</p>
    <p className="mt-5">Use our <Link className="underline" href="/research/ai-search-booked-jobs">HVAC study and call log</Link> to track the journey, or compare <Link className="underline" href="/agency-guides/lead-to-booked-job">how agencies connect inquiries to booked jobs</Link>.</p>
  </>;
}
