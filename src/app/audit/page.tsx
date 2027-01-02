import PageUpdate from "@/components/PageUpdate";
import Link from "next/link";
import type { Metadata } from "next";
import InlineLeadForm from "@/components/InlineLeadForm";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

export const metadata: Metadata = {
  other: { "dcterms.modified": "2027-01-02" },
  title: "Who Can Verify My Marketing Agency’s Results? | Sequoia GEO",
  description:
    "Ask Aaron Husak to review what homeowners can find, verify and book. Get a free second opinion on your public marketing without sharing account access.",
  alternates: { canonical: "https://www.sequoiageo.com/audit" },
};

const dimensions = [
  {
    title: "Positioning and offer",
    body: "Can a prospective customer understand who the business serves, what problem it solves, and why it is credible?",
  },
  {
    title: "Website experience and conversion",
    body: "Does the site give a visitor a clear service path, usable contact options, and enough trust to take the next step?",
  },
  {
    title: "Technical SEO",
    body: "Can search engines crawl, render, index, and connect the pages that are supposed to represent the business?",
  },
  {
    title: "On-page SEO",
    body: "Do the primary pages answer a specific search need without competing against another page on the same site?",
  },
  {
    title: "Content authority",
    body: "Does the site demonstrate first-hand knowledge, answer buyer questions, and support important claims with evidence?",
  },
  {
    title: "Entity and local consistency",
    body: "Do the website, business profiles, official records, addresses, phones, services, and service areas describe the same company?",
  },
  {
    title: "Reputation footprint",
    body: "What can a buyer verify from reviews, responses, partner pages, associations, and other independent sources?",
  },
  {
    title: "Social and distribution",
    body: "Is useful work being distributed through the channels the intended audience already uses, with a path back to the business?",
  },
];

const deliverables = [
  {
    title: "Eight-dimension scorecard",
    body: "Each area receives a score, assessment, evidence source, and confidence level so the result can be checked.",
  },
  {
    title: "Prioritized findings",
    body: "The report identifies the five corrections that deserve attention first instead of producing an unranked list of observations.",
  },
  {
    title: "Access decision",
    body: "If a public finding requires account-level verification, the report identifies the exact system and evidence needed next.",
  },
];

export default function AuditPage() {
  return (
    <main className="min-h-screen bg-[#fafaf8]">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://www.sequoiageo.com/" },
          { name: "Marketing Scorecard", url: "https://www.sequoiageo.com/audit" },
        ]}
      />

      <section id="audit-form" className="scroll-mt-20 bg-[#0D2318] py-14 sm:py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:items-start lg:px-8">
          <div>
            <p className="section-overline on-dark mb-4 text-[#3A9E6A]">Free Marketing Scorecard</p>
            <h1 className="font-serif text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl">
              Get a second opinion on your marketing agency.
            </h1>
            <p className="mt-6 text-lg leading-relaxed text-[#C8EDD2]/80">
              I’m Aaron Husak. I ran Balanced Comfort for 13 years. I’ll check whether a homeowner
              can find your service, verify your work and request an appointment. You’ll get
              evidence you can take back to your agency without sharing account access.
            </p>
            <a href="#review-request" className="mt-6 inline-flex rounded-lg bg-[#efc773] px-5 py-3 font-bold text-[#0D2318] lg:hidden">Request my free second opinion</a>
            <p className="mt-3 text-base text-white">Want an automated check first? <Link href="/scorecard" className="font-bold text-white underline">Run Sequoia Scorecard</Link> for seven homepage checks and local listing comparisons where available. No email needed.</p>
            <ul className="mt-8 space-y-4 text-sm leading-relaxed text-[#C8EDD2]/75">
              <li>For this review, no advertising, CRM, or analytics access is needed to begin.</li>
              <li>I’ll show you which page or listing supports each finding.</li>
              <li>To verify booked jobs, we’d need to check your dispatch records separately.</li>
            </ul>
            <div className="mt-8 rounded-xl border border-white/10 bg-white/5 p-5">
              <p className="font-bold text-white">Looking specifically at ChatGPT, Gemini, or Google AI?</p>
              <p className="mt-2 text-sm leading-relaxed text-[#C8EDD2]/70">
                The free AI Search Snapshot checks who comes up for 10 to 20 local homeowner questions.
              </p>
              <Link href="/ai-search-assessment" className="mt-3 inline-flex font-semibold text-[#C8EDD2] underline underline-offset-4">
                Request the free AI Search Snapshot
              </Link>
            </div>
          </div>

          <div id="review-request" className="scroll-mt-32 [&>section]:bg-transparent [&>section]:py-0 [&>section>div]:max-w-none [&>section>div]:px-0">
            <InlineLeadForm
              source="audit_page"
              heading="Request your free second opinion"
              subtext="Tell me which business to review. I’ll check eight areas and send a marketing scorecard with the evidence behind each finding."
              buttonText="Request My Free Review"
              collectCompany
              companyLabel="Business name"
              companyPlaceholder="Your business"
            />
          </div>
        </div>
      </section>

      <section id="verify-results" className="scroll-mt-32 bg-[#f2f6ef] px-5 py-12 sm:py-16">
        <div className="mx-auto max-w-4xl space-y-5 leading-7 text-[#0D2318]">
          <h2 className="text-3xl font-bold tracking-tight">Who can independently verify my marketing agency’s results?</h2>
          <p>Choose a reviewer who can work from your original records and explain how they get paid. Your own office can verify the appointment count. An outside analyst can check how the agency counted conversions and assigned sources. Ask whether the reviewer earns anything if you change providers.</p>
          <p><strong>Sequoia GEO also sells marketing services.</strong> Our free second opinion covers public information. If you want someone with no interest in taking over the account, hire a reviewer who only provides the assessment.</p>
          <h3 className="text-xl font-bold">Ask two people to count the same week</h3>
          <ol className="ml-5 list-decimal space-y-3">
            <li>Give the agency and your office the same dates, time zone and service. Agree on what qualifies as a new inquiry.</li>
            <li>Have the agency list the inquiries it counted. Ask dispatch to pull appointments separately. Match the records by reference ID and keep a reschedule attached to its original inquiry.</li>
            <li>Review unmatched items together. A form with no dispatch record might be a delivery problem. A booked job with an unknown source stays unattributed until you find evidence.</li>
          </ol>
          <div className="rounded-xl bg-[#edf5ef] p-5 sm:p-7">
            <h3 id="priorities" className="scroll-mt-32 text-xl font-bold">Which finding deserves the first fix?</h3>
            <p className="mt-3">Start where a verified problem prevents someone from booking. For example, suppose an agency reports 24 leads. Four are repeat contacts and two are job applicants. That leaves 18 potential customers. Dispatch shows 12 booked visits. Check the six remaining inquiries before changing your ad budget.</p>
            <p className="mt-3">If three went to an unattended line, have the office manager reroute it today and place a test call on each shift. Review the next week of eligible calls for a live answer and an appointment. Investigate the other three individually.</p>
            <p className="mt-3 font-semibold">Ask the reviewer to put the evidence, owner, due date and follow-up count next to every recommendation.</p>
          </div>
          <p>Keep customer names and phone numbers out of the request form. Use an approved secure channel if you later authorize a records review.</p>
          <div className="flex flex-wrap gap-x-6 gap-y-3 font-bold text-[#185636] underline underline-offset-4">
            <Link href="/blog/is-my-seo-agency-wasting-my-money">See a worked example</Link>
            <a href="#review-request">Request the free public review</a>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="section-overline mb-4">Public-Surface Review</p>
            <h2 className="text-3xl font-extrabold tracking-tight text-[#0D2318] sm:text-4xl">
              Eight dimensions customers can encounter before they contact you
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-gray-600">
              The first review establishes what is visible. It does not claim to know booked jobs,
              sales outcomes, account settings, or internal call handling before the supporting
              systems and records are available.
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {dimensions.map((item, index) => (
              <article key={item.title} className="rounded-2xl border border-gray-200 bg-[#fafaf8] p-7">
                <div className="flex gap-4">
                  <span className="font-black text-[#1A5C3A]">0{index + 1}</span>
                  <div>
                    <h3 className="text-lg font-bold text-[#0D2318]">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-gray-600">{item.body}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#fafaf8] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="text-center">
            <p className="section-overline mb-4">What Comes Back</p>
            <h2 className="text-3xl font-extrabold text-[#0D2318] sm:text-4xl">What you can take back to your agency</h2>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {deliverables.map((item, index) => (
              <article key={item.title} className="rounded-2xl border border-gray-200 bg-white p-8">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1A5C3A] font-black text-white">
                  {index + 1}
                </div>
                <h3 className="mt-5 text-xl font-bold text-[#0D2318]">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">{item.body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0D2318] py-20 sm:py-24">
        <div className="mx-auto grid max-w-6xl gap-10 px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="section-overline on-dark mb-4 text-[#3A9E6A]">Evidence Boundary</p>
            <h2 className="text-3xl font-extrabold text-white">What the free review can establish</h2>
            <ul className="mt-7 space-y-3 text-sm leading-relaxed text-[#C8EDD2]/75">
              <li>What customers and search systems can currently reach</li>
              <li>Where public business facts agree or conflict</li>
              <li>Whether important pages and contact paths function visibly</li>
              <li>Which claims have independent support</li>
              <li>Which corrections can begin without account access</li>
            </ul>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
            <p className="section-overline on-dark mb-4 text-[#3A9E6A]">What Requires More Evidence</p>
            <h2 className="text-2xl font-extrabold text-white">Account and operating conclusions</h2>
            <ul className="mt-7 space-y-3 text-sm leading-relaxed text-[#C8EDD2]/75">
              <li>Advertising configuration and spend efficiency</li>
              <li>CRM source records and lead qualification</li>
              <li>Call handling and appointment outcomes</li>
              <li>Analytics events and attribution joins</li>
              <li>Jobs booked or other verified operating outcomes</li>
            </ul>
            <p className="mt-6 text-sm leading-relaxed text-[#C8EDD2]/60">
              If one of these systems matters, the scorecard identifies the access and record needed
              before Sequoia presents an account-level conclusion.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-[#3A9E6A]/25 bg-[#C8EDD2]/30 p-8">
              <p className="section-overline mb-3">Good Fit</p>
              <h2 className="text-2xl font-extrabold text-[#0D2318]">What should I ask at our next meeting?</h2>
              <p className="mt-4 text-sm leading-relaxed text-[#0D2318]/75">
                Ask your agency to show one change, the customer question behind it and what happened when someone tried to book. Check the appointment in your own system.
              </p>
              <Link href="/resources/ai-search-with-your-current-agency" className="mt-5 inline-flex font-semibold text-[#1A5C3A] underline">Use the agency responsibility worksheet</Link>
            </div>
            <div className="rounded-2xl border border-gray-200 bg-[#fafaf8] p-8">
              <p className="section-overline mb-3">AI recommendations</p>
              <h2 className="text-2xl font-extrabold text-[#0D2318]">Who gets recommended in your city?</h2>
              <p className="mt-4 text-sm leading-relaxed text-gray-600">
                See which companies appear when homeowners ask about your services. Get three priorities by email within two business days.
              </p>
              <Link href="/ai-search-assessment" className="mt-5 inline-flex font-semibold text-[#1A5C3A] underline underline-offset-4">
                Go to the free AI Search Snapshot
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#1A5C3A] py-16">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <h2 className="font-serif text-3xl font-extrabold text-white">Start with the public evidence.</h2>
          <p className="mx-auto mt-4 max-w-2xl text-[#C8EDD2]/80">
            I’ll review the public evidence and identify which questions you can answer with your agency or dispatch team.
          </p>
          <a href="#review-request" className="mt-7 inline-flex rounded-lg bg-white px-7 py-3.5 font-semibold text-[#1A5C3A]">
            Request My Free Review
          </a>
        </div>
      </section>
    </main>
  );
}
