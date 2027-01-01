import Link from "next/link";

export default function JobSourceCheck({ trade }: { trade: "hvac" | "plumbing" }) {
  const hvac = trade === "hvac";
  return <aside className="mt-7 rounded-2xl border border-[#c6d6c9] bg-[#eef5ed] p-6 text-left text-[#0d3023]">
    <p className="text-sm font-semibold uppercase tracking-widest">For a 10-truck shop</p>
    <h3 className="mb-3 mt-2 font-serif text-2xl font-bold">{hvac ? "Your install crew has an opening next week. What should you check?" : "Which water heater calls turned into estimates?"}</h3>
    <p className="text-base leading-7">{hvac
      ? "Run the same local questions for repair and replacement separately. In 70 San Antonio answers we saw one shop named eight times for reliable AC repair and never for furnace replacement. Check your estimate calendar before deciding where to spend more."
      : "Give each water heater inquiry a reference. Record where the homeowner first heard about you and how they reached your office. Match it to a scheduled estimate and then to the installation if it sells. Keep emergency leak calls in their own group."}</p>
    <p className="mt-3 text-base leading-7">If a caller found you on ChatGPT and dialed from Google, keep both sources on one inquiry. <Link className="font-semibold underline" href="/research/ai-search-booked-jobs#rescheduled-call">See a sample booking record</Link>.</p>
    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-3 font-semibold underline underline-offset-4">
      <Link href={hvac ? "/research/ai-search-booked-jobs" : "/research/ai-search-booked-jobs#intake"}>{hvac ? "Review the 70 answers" : "See the two intake questions"}</Link>
      <a href="/research/ai-booking-log.csv" download>Download the call log (CSV)</a>
    </div>
  </aside>;
}
