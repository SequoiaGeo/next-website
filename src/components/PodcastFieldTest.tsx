import Link from "next/link";

const tests = {
  "episode-2": {
    title: "Who would you call for AC repair in Phoenix?",
    start: 218, time: "3:38", trade: "HVAC", guide: "hvac",
    look: "At 3:38 Aaron describes the Phoenix AC problem. Compare the names and sources in two answers to the same question.",
    questions: ["Which Phoenix HVAC companies can repair my AC today?", "Who offers a second opinion on a heat pump replacement in Phoenix?"],
    check: "Keep the repair question unchanged when you switch platforms. Then try the replacement question on each. A difference between services can matter more to an installer than an overall visibility score.",
    evidence: "/research/ai-search-booked-jobs", label: "Read the San Antonio HVAC field notes",
  },
  "las-vegas-plumbing-ai-search": {
    title: "Does the plumber for a leak also appear for an installation?",
    start: 192, time: "3:12", trade: "plumbing", guide: "plumbing",
    look: "At 3:12 Aaron reviews the Las Vegas installers named for a quote. Compare that list with the options for urgent service earlier in the walkthrough.",
    questions: ["Who can stop a plumbing leak in Las Vegas tonight?", "Who installs tankless water heaters in Las Vegas?"],
    check: "Check the service hours and the route to an estimate on each website. When an answer lists no sources, record that explicitly. A recommendation alone cannot establish a call.",
    evidence: "/case-studies/kabam-plumbing", label: "Compare plumbing call estimates with profile taps",
  },
};

export default function PodcastFieldTest({slug,videoId}:{slug:string;videoId:string}) {
  if (slug !== "episode-2" && slug !== "las-vegas-plumbing-ai-search") return null;
  const t=tests[slug];
  return <section id="field-test" aria-labelledby="field-heading" className="my-9 scroll-mt-28 rounded-2xl border border-[#b9d1c0] bg-[#f4f8f3] p-5 text-[#0d3023] sm:p-8">
    <p className="text-sm font-bold uppercase tracking-widest text-[#216442]">Try the search in your city</p>
    <h2 id="field-heading" className="my-3 font-serif text-3xl font-bold">{t.title}</h2>
    <p>{t.look} <a className="font-semibold underline" href={`https://www.youtube.com/watch?v=${videoId}&t=${t.start}s`}>Watch from {t.time}</a>.</p>
    <p className="mt-4">These are practice questions. Substitute your town and run each in a fresh chat without naming your business.</p>
    <ol className="my-4 list-decimal space-y-2 pl-6 font-semibold">{t.questions.map(q=><li key={q}>{q}</li>)}</ol>
    <p>{t.check}</p>
    <p className="mt-4">Repeat on three dates. Keep company names, direct links, cited sources and actual inquiries in separate columns.</p>
    <div className="my-5 flex flex-wrap gap-4 font-semibold underline">
      <a download href="/research/homeowner-search-worksheet.csv">Download the search worksheet (CSV)</a>
      <Link href={t.evidence}>{t.label}</Link>
      <Link href={`/agency-guides/${t.guide}-ai-search`}>Compare {t.trade} agencies</Link>
    </div>
    <p>Prefer a second set of eyes? <Link href="/ai-search-assessment" data-analytics-source={`podcast_${slug}_snapshot`} className="font-bold underline">Request a free AI Search Snapshot</Link>. Within two business days, we’ll email the companies named, sources cited and three priorities for your market.</p>
  </section>;
}
