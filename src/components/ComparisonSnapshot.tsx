import Link from "next/link";

const questions: Record<string, string> = {
  "best-garage-door-marketing-agencies": "Who comes up for a broken spring or a new garage door in your town?",
  "best-hvac-marketing-agencies": "Does AI recommend your team for AC replacement as well as repairs?",
  "best-plumbing-marketing-agencies": "Who gets recommended for a leak tonight or a water heater install next week?",
  "best-roofing-marketing-agencies": "Who gets recommended for storm repairs and full roof replacements?",
  "best-ai-seo-agencies-home-services": "Which competitors does AI name when a homeowner needs your service?",
  "best-ai-visibility-tools-home-services": "Want to see a local result before you subscribe to a tool?",
  "hvac-ai-search": "Who comes up for a furnace replacement in your service area?",
  "plumbing-ai-search": "Who comes up for drain clearing in your town?",
  "roofing-ai-search": "Which roofers get recommended for the materials you install?",
  "bilingual-hvac-answering-services": "Can homeowners find your HVAC team before they call?",
  "lead-to-booked-job": "Which local companies make the homeowner’s shortlist?",
  "ai-search-with-an-existing-web-team": "What should your web team fix first?",
  "chatgpt-visibility": "Does ChatGPT mention your business for the jobs you want?",
  "former-contractor-founders": "What would a former HVAC owner check in your market?",
};

export function SnapshotLink({guide, placement}: {guide: string; placement: "intro" | "comparison" | "closing"}) {
  return <Link
    href="/ai-search-assessment#assessment-form"
    data-analytics-source={`guide_${guide}_${placement}`}
    className="inline-flex min-h-12 max-w-full items-center justify-center rounded-lg bg-[#f0cb79] px-5 py-3 text-center text-base font-bold leading-6 text-[#0d2318] hover:bg-[#f8dc9e] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
  >Get My Free AI Search Snapshot</Link>;
}

export default function ComparisonSnapshot({guide}: {guide: string}) {
  return <section id="snapshot" aria-labelledby="snapshot-title" className="scroll-mt-36 rounded-2xl bg-[#0d3023] px-5 py-7 text-white sm:p-9">
    <div className="grid items-center gap-6 lg:grid-cols-[1fr_17rem]">
      <div>
        <p className="text-sm font-bold uppercase tracking-widest text-[#f0cb79]">Free AI Search Snapshot</p>
        <h2 id="snapshot-title" className="mt-3 font-serif text-2xl font-bold leading-tight sm:text-3xl">{questions[guide] ?? "Who does AI recommend in your service area?"}</h2>
        <p className="mt-3 max-w-2xl text-base leading-7 text-[#e2efe7]">Tell us your service and city. Aaron checks 10 to 20 questions homeowners ask locally. Within two business days, you’ll get an email showing who appeared, which sources were cited and three priorities for your team.</p>
        {guide === "bilingual-hvac-answering-services" && <p className="mt-2 text-base">Ask about Spanish-language coverage before we choose the questions.</p>}
      </div>
      <div className="flex flex-col items-center gap-3 text-center">
        <SnapshotLink guide={guide} placement="comparison" />
        <Link href="/research/sample-snapshot" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">See a sample Snapshot</Link>
        <p className="text-sm text-[#c8edd2]">No meeting or account access required.</p>
      </div>
    </div>
  </section>;
}
