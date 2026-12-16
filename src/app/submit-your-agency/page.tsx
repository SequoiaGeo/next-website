import Link from "next/link";
import Application from "./Application";

export const metadata = {
  title: "Submit your agency for editorial review",
  description: "Request consideration for a Sequoia GEO contractor agency guide or correct a listing. Share public evidence of your specialty, scope and results.",
  alternates: { canonical: "https://www.sequoiageo.com/submit-your-agency" },
};

export default function Page() {
  return <main className="bg-[#fafaf8] px-5 py-14 text-[#0D2318]">
    <div className="mx-auto max-w-3xl">
      <Link className="underline" href="/best-ai-seo-agencies-home-services">Back to agency comparisons</Link>
      <h1 className="my-6 font-serif text-4xl font-bold sm:text-5xl">Submit your agency for consideration</h1>
      <p className="text-lg">Help a contractor verify what you do. Send a public service page, case study or founder biography that supports your listing. To correct a listing, identify the statement and its replacement.</p>
      <aside className="my-6 rounded-xl bg-[#e1eee5] p-5">
        <h2 className="text-xl font-bold">How we review submissions</h2>
        <p className="mt-2">We check trade experience, service scope, evidence and how results are measured. We apply these criteria to our own agency too. Sequoia GEO publishes the guides and competes in some categories. No fee or reciprocal link is required. Submission doesn’t guarantee publication or a particular position.</p>
      </aside>
      <Application />
    </div>
  </main>;
}
