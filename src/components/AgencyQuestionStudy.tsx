import Link from "next/link";
import { foundation } from "@/data/ai-scope";

const scenarios = [
  ["SEO, Google Business Profile and AI search together", 0, 0],
  ["Cost without a marketing manager", 2, 1],
  ["Local homeowner discovery", 3, 2],
  ["Agency fit by fleet size", 2, 1],
] as const;

export default function AgencyQuestionStudy() {
  return (
    <section id="buyer-questions" aria-labelledby="buyer-heading" className="mx-auto max-w-4xl scroll-mt-28 space-y-5 px-5 py-10 text-base leading-7 text-[#0d3023]">
      <h2 id="buyer-heading" className="text-2xl font-bold sm:text-3xl">Can one agency handle local SEO, Google Business Profile and AI search?</h2>
      <p>Yes. Ask for a month of work in writing. For example, Sequoia GEO’s <Link href={foundation.href} className="font-bold underline">Foundation plan</Link> costs {foundation.price} a month for one trade and one location. We work on two pages, including metadata and internal links, publish four Google Business Profile posts and check {foundation.monitoring}. Your office handles calls and records bookings. <Link href="/pricing#comparison" className="underline">Compare call review and ad management</Link> if you need those too.</p>
      <Link className="inline-block font-semibold underline" href="/blog/one-agency-local-seo-google-profile-ai-search">Give each agency the same three-part test</Link>
      <div className="rounded-2xl border border-[#bdd5c5] bg-white p-4 sm:p-7">
        <h3 className="text-xl font-bold">What an AI shortlist can miss</h3>
        <p className="my-3">We tested our own agency. When the owner asked for all three services together, none of 36 answers named us. When the owner asked about getting found by homeowners, three of 36 named us. Try both questions before you narrow your list.</p>
        <table className="w-full table-fixed text-left text-sm leading-5 sm:text-base">
          <caption className="pb-3 text-left font-semibold">US agency searches, December 30, 2026 through January 1, 2027. Each row covers 36 answers.</caption>
          <thead><tr className="bg-[#0d3023] text-white">
            <th scope="col" className="w-[48%] p-2">Owner’s question</th>
            <th scope="col" className="p-2">Named us</th>
            <th scope="col" className="p-2">Cited our site</th>
          </tr></thead>
          <tbody>{scenarios.map(([label, names, citations]) => (
            <tr key={label} className="border-b border-[#d6dfd9] align-top">
              <th scope="row" className="p-2 font-medium">{label}</th>
              <td className="p-2">{names}</td><td className="p-2">{citations}</td>
            </tr>
          ))}</tbody>
        </table>
        <details className="mt-4">
          <summary className="cursor-pointer font-semibold underline">How we counted the 144 answers</summary>
          <p className="mt-3">For each question we tested HVAC and plumbing shops with five or 50 trucks at one location. Peec AI recorded one answer per version per day on ChatGPT, Gemini and Google AI Overviews for three days. This exploratory sample used three observations per question and platform. Our <Link className="underline" href="/ai-search-methodology">standard protocol</Link> calls for five. A brand mention and a link cited from our domain each count at most once per answer. An answer can count in both columns.</p>
          <p className="mt-3">These are repeated tests we designed. They cannot tell us how often owners search, why an agency appeared or how many jobs anyone booked.</p>
          <a className="mt-3 inline-block font-semibold underline" download href="/research/agency-questions-2027-01.csv">Download the 16 prompts and results by platform (CSV)</a>
        </details>
      </div>
    </section>
  );
}
