import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ownerResources } from "@/data/owner-resources";
import OwnerWorksheet from "@/components/OwnerWorksheet";
import OwnerEvidenceCheck from "@/components/OwnerEvidenceCheck";
import PageUpdate from "@/components/PageUpdate";
import { buyerStudyDate } from "@/data/comparison-date";

const standalone = ownerResources.filter(r => !["marketing-ownership-checklist", "marketing-leadership-fit"].includes(r.slug));
type Props = { params: { slug: string } };
const link = "font-semibold text-[#175136] underline underline-offset-4";

export function generateStaticParams() {
  return standalone.map(r => ({ slug: r.slug }));
}

export function generateMetadata({ params }: Props): Metadata {
  const r = standalone.find(r => r.slug === params.slug);
  return {
    title: r?.title ?? "Resource not found",
    description: params.slug === "ai-search-with-your-current-agency"
      ? "Check your agency’s work, avoid paying twice and see how an AI search specialist can help your current team with one local service."
      : r?.answer,
    alternates: { canonical: `/resources/${params.slug}` },
    other: { "dcterms.modified": buyerStudyDate },
  };
}

function ComparisonExample() {
  return (
    <section className="mt-9">
      <h2 className="text-2xl font-bold">One AC company, two different shortlists</h2>
      <table className="my-5 w-full text-left text-base">
        <caption className="pb-3 text-left">San Antonio, December 4 to 17, 2026. We asked ChatGPT each question daily.</caption>
        <thead className="bg-[#0D2318] text-white"><tr>
          <th className="p-3" scope="col">What the homeowner asked for</th>
          <th className="p-3" scope="col">Answers naming Davco Service Co.</th>
        </tr></thead>
        <tbody>
          <tr className="bg-[#edf4ed]"><th className="p-3 font-medium" scope="row">Reliable AC repair</th><td className="p-3 font-bold">8 of 14</td></tr>
          <tr className="border-b"><th className="p-3 font-medium" scope="row">Reliable AC repair with upfront pricing and good reviews</th><td className="p-3 font-bold">0 of 14</td></tr>
        </tbody>
      </table>
      <p>We changed two criteria together. We can’t tell whether pricing, reviews or variation between answers explains the difference. Before rewriting your page, try each condition separately.</p>
      <Link className={link + " mt-4 inline-block"} href="/research/ai-search-booked-jobs#questions">See all five questions and the underlying data</Link>
    </section>
  );
}

function SpecialistHandoff() {
  return (
    <section id="specialist" className="mt-10 scroll-mt-32 border-t border-[#c9d6cb] pt-8">
      <h2 className="text-2xl font-bold">Can I hire an AI search specialist without replacing my current agency?</h2>
      <p className="mt-3">Yes. Keep your current agency in charge of publishing and give the specialist one question your team can test. Agree on who approves facts, who edits the site and who reports back before you sign a second proposal.</p>
      <h3 className="mt-6 text-xl font-bold">Try one service in one city first</h3>
      <p className="mt-2">Say your shop wants more heat pump estimates in Fresno. Ask “Who replaces a gas furnace with a heat pump in Fresno?” Leave your company name out. If the answer names another shop, open the linked pages. Can a homeowner tell whether you handle that conversion?</p>
      <dl className="mt-5 divide-y divide-[#d0ded1] rounded-xl bg-[#eff4ed] px-5">
        {[
          ["AI search specialist", "Save dated answers and sources. Flag the claim each source supports. If a directory lists repairs only, verify the listing before proposing a correction."],
          ["Shop owner or service manager", "Confirm where you do conversions and what the estimate covers. Approve one real project example and check permission to use the images."],
          ["Current agency", "Make the approved edit on the existing page. Record the URL and publication date. Test the estimate request with dispatch."],
          ["Office team", "Separate heat pump estimates from repair calls. Record what callers say helped them find you and whether they booked."],
        ].map(([role, work]) => <div key={role} className="py-4">
          <dt className="font-bold">{role}</dt><dd className="mt-1 text-base leading-7">{work}</dd>
        </div>)}
      </dl>
      <p className="mt-4">Repeat the same questions in two weeks. Keep mentions, source links, qualified inquiries and bookings in separate columns. If your agency already does all four jobs, ask to see its work before adding another fee.</p>
      <Link className={link + " mt-4 inline-block"} href="/resources/ai-recommendation-comparison">Use the comparison worksheet for the first test</Link>
    </section>
  );
}

function AgencyExample() {
  return (
    <section className="mt-9">
      <h2 className="text-2xl font-bold">What if the report says “AI SEO complete”?</h2>
      <p className="mt-3">Ask the agency to walk through one job you want more of. If your repair board is full and an install crew has openings, use this question at your next meeting.</p>
      <blockquote className="my-5 border-l-4 border-[#ba852b] bg-[#faf6eb] p-5 text-xl font-semibold leading-8">
        “Can you show me what you changed to help a homeowner looking for a replacement system find us, and which calls turned into replacement estimates?”
      </blockquote>
      <p>A repair call can turn into two phone conversations and one diagnostic visit. Counting both calls as new leads would overstate demand. Counting that visit as a replacement estimate would put work on the install calendar that nobody booked.</p>
      <Link className={link + " mt-4 inline-block"} href="/research/ai-search-booked-jobs#rescheduled-call">See a worked example with a rescheduled plumbing call</Link>
      <h3 className="mt-7 text-xl font-bold">Am I paying twice for the same work?</h3>
      <p className="mt-2">Put the SEO agreement next to the AI search proposal. If both include service page edits, ask who makes the edit and what the second fee buys. A vague invoice is grounds for a follow-up question. It cannot tell you whether the work happened.</p>
      <Link className={link + " mt-4 inline-block"} href="/blog/roofing-agency-ai-search-faqs">Review an example from a roofing proposal</Link>
    </section>
  );
}

export default function Page({ params }: Props) {
  const r = standalone.find(r => r.slug === params.slug);
  if (!r) notFound();
  const agency = r.slug === "ai-search-with-your-current-agency";
  return (
    <article className="owner-guide mx-auto max-w-3xl px-5 pb-20 pt-12 sm:pt-16 text-[#122d20]">
      <PageUpdate path={`/resources/${r.slug}`} modified={buyerStudyDate} />
      <div className="text-lg leading-8 print:hidden">
        <Link href="/resources" className={link}>All owner resources</Link>
        <h1 className="mt-6 text-4xl font-bold leading-tight tracking-tight sm:text-5xl">{r.title}</h1>
        <p className="mt-5 text-xl leading-8">{r.answer}</p>
        {agency && <p className="mt-4"><a className={link} href="#specialist">How to add a specialist and keep your agency</a></p>}
        <a href={"#" + r.slug} className={link + " mt-4 inline-block"}>Jump to the printable worksheet</a>
        {agency ? <AgencyExample /> : <ComparisonExample />}
        {agency && <SpecialistHandoff />}
        <OwnerEvidenceCheck key={r.slug} kind={agency ? "agency" : "comparison"} />
        <section className="rounded-2xl bg-[#0D2318] p-6 text-white sm:p-8">
          <h2 className="text-2xl font-bold text-white">{agency ? "Want a second opinion?" : "Which companies come up in your city?"}</h2>
          <p className="mt-3">{agency
            ? "Aaron Husak ran Balanced Comfort for 13 years. Ask him to review what homeowners see on your website and local profiles, then take the findings back to your agency."
            : "Aaron Husak will check 10 to 20 local homeowner questions and email you three priorities within two business days."}</p>
          <Link className="mt-5 inline-block rounded-lg bg-[#efc773] px-5 py-3 text-base font-bold text-[#0D2318]"
            href={agency ? "/audit#review-request" : "/ai-search-assessment#assessment-form"}>
            {agency ? "Request a free marketing review" : "Get my free AI Search Snapshot"}
          </Link>
          <p className="mt-5 text-base leading-6">Prefer to check your homepage yourself? <Link className="font-bold text-white underline underline-offset-4" href="/scorecard">Run Sequoia Scorecard</Link> without an email address.</p>
        </section>
      </div>
      <OwnerWorksheet slug={r.slug} />
      <div className="space-y-4 print:hidden">
        <p><Link className={link} href={r.related}>{r.relatedLabel}</Link></p>
        <p><Link className={link} href="/contact#book">Book a 15-minute call to discuss your worksheet</Link></p>
      </div>
    </article>
  );
}
