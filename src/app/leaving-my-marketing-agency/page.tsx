import PageUpdate from "@/components/PageUpdate";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  other: { "dcterms.modified": "2027-01-02" },
  title: "Should I Fire My Marketing Agency? | Sequoia GEO",
  description:
    "Compare three options for your home service business. See when to keep your agency, ask for a correction or prepare a handoff that protects your calls and bookings.",
  alternates: {
    canonical: "https://www.sequoiageo.com/leaving-my-marketing-agency",
  },
};

const painPoints = [
  {
    icon: "👤",
    title: "You're on your third account rep",
    body: "Every time you finally get someone up to speed, they're gone. New face, same promises, same results. You spend more time onboarding their team than running your business.",
  },
  {
    icon: "📅",
    title: "Meetings happen. Results don't.",
    body: "Monthly calls, quarterly reviews, new strategies. Nothing changes in the market. The dashboard looks different but the phone rings the same.",
  },
  {
    icon: "📉",
    title: "You've spent a lot and can't point to what it bought",
    body: "Thousands a month, sometimes six figures over two years. When you ask what it produced, you get reports full of impressions and sessions. Not booked jobs.",
  },
  {
    icon: "🔒",
    title: "The contract feels like the real product",
    body: "Credits get offered when you push back. Then they disappear the moment you decide to leave. The contract isn't protecting them from liability. It's protecting them from accountability.",
  },
  {
    icon: "📦",
    title: "You're not sure what you even own",
    body: "Is the website yours? Who controls your Google Business Profile? If you left tomorrow, what would you be starting over from scratch?",
  },
  {
    icon: "🙅",
    title: "When things go wrong, it's not their problem",
    body: "Performance issues get blamed on the market, the algorithm, or your CSR. Accountability stops at the invoice.",
  },
];

const checklistItems = [
  { item: "Google Business Profile", detail: "You should be listed as Primary Owner, not the agency" },
  { item: "Google Ads account", detail: "Should be under your MCC with full admin access" },
  { item: "Local Services Ads profile", detail: "Login credentials should be yours, not theirs" },
  { item: "Domain registration", detail: "Your name on the registrar, not theirs" },
  { item: "Hosting account", detail: "You should be able to transfer or point DNS without their help" },
  { item: "Analytics & Search Console", detail: "Full access, not read-only sharing" },
  { item: "Social media accounts", detail: "You are the admin, they are a manager at most" },
  { item: "Review platform logins", detail: "GBP, Yelp, BBB, you own the credentials" },
];

const timeline = [
  {
    week: "Week 1",
    title: "Audit and access recovery",
    steps: [
      "Full audit of what you own vs. what they control",
      "Confirm access to your Google Business Profile, Ads and Search Console",
      "Site backup and transfer if needed",
      "Baseline performance snapshot across all channels",
    ],
  },
  {
    week: "Week 2",
    title: "Protect the systems that work",
    steps: [
      "GBP optimization and photo refresh",
      "Review Ads history and agree on changes before editing",
      "Review Local Services Ads and document unresolved issues",
      "Test calls and forms against dispatch records",
    ],
  },
  {
    week: "Week 3",
    title: "Active and reporting",
    steps: [
      "Check campaign delivery and call routing",
      "Compare qualified inquiries, booked jobs and cost per booking",
      "SEO baseline set with 90-day roadmap",
      "Assign the next change and set a review date",
    ],
  },
];

const faqs = [
  {
    q: "Should I fire my marketing agency after a slow month?",
    a: "A slow month deserves a review. Compare qualified inquiries, answered calls and appointments for the same work and market. If the agency repeatedly misses an agreed deliverable and a documented opportunity to fix it, weigh a transition. Protect your account access and call routing first.",
  },
  {
    q: "Will I lose my Google rankings if I switch?",
    a: "Before a switch, inventory your strongest pages and keep a record of queries, impressions and clicks. Ask the incoming team how it will preserve working URLs, page content and access to local profiles. Check the same pages again after the handoff.",
  },
  {
    q: "What happens to my Google Ads history if I switch?",
    a: "Record the account ID and verify that you can open campaign history from your own login. Ask both agencies whether they will keep that same account. Export the reports you rely on before changing access.",
  },
  {
    q: "Do I have to wait for my contract to expire?",
    a: "Read the signed agreement for the initial term, notice method and any opportunity to correct problems. Confirm the handoff date in writing before changing services.",
  },
  {
    q: "Do you require a contract?",
    a: "New engagements begin with a 90-day initial term, then continue month to month. You retain ownership of your accounts, data, domain, and work product throughout the engagement.",
  },
  {
    q: "How fast can you take over my accounts?",
    a: "Timing depends on who controls the accounts and whether the website or tracking numbers need to move. Start with a list of dependencies, a named owner and a test date for each system.",
  },
  {
    q: "What if my current agency built my site and I'm not sure who owns it?",
    a: "This is more common than it should be. We start by checking domain registration, hosting account ownership, and whether there are any platform lock-ins like proprietary CMS systems. In most cases we can migrate you. In some cases you'll need a rebuild. Either way, we'll tell you exactly what you're dealing with before you commit to anything.",
  },
  {
    q: "Will my Local Services Ads be impacted?",
    a: "Check who can manage your profile, verify billing and confirm where calls go. Have the incoming team test routing with your office before and after the change.",
  },
  {
    q: "How is this different from just switching to another big agency?",
    a: "The difference with us is that you work directly with Aaron, not a rotating cast of account reps. Aaron ran a home services company for 13 years and is a 4x Inc 5000 honoree. He understands what a booked job is worth, what a real lead looks like, and what your overhead actually means. You get someone who's operated a trade business, not someone who read a case study about one.",
  },
];

export default function LeavingMyMarketingAgencyPage() {
  return (
    <>
      <PageUpdate path="/leaving-my-marketing-agency" modified="2027-01-02" />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            mainEntity: faqs.map((faq) => ({
              "@type": "Question",
              name: faq.q,
              acceptedAnswer: {
                "@type": "Answer",
                text: faq.a,
              },
            })),
          }),
        }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#fafaf8] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#3A9E6A]/30 bg-white px-5 py-2 text-sm font-medium text-[#1A5C3A] shadow-sm mb-6">
              <span className="inline-block h-2 w-2 rounded-full bg-[#3A9E6A]" />
              Switching Marketing Agencies
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-[#1a1a1a] sm:text-5xl lg:text-6xl">
              Should I fire my marketing agency?
            </h1>
            <p className="mt-6 text-xl leading-relaxed text-gray-600">
              Before you give notice, pick a service you need more of. Ask your agency to show what it promised, what went live and which qualified inquiries followed. Ask your office what happened to those inquiries. The first gap tells you who needs to act.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="#decision"
                className="inline-flex items-center justify-center rounded-lg bg-[#1A5C3A] px-8 py-4 text-base font-semibold text-white shadow-lg shadow-[#1A5C3A]/25 transition hover:bg-[#0D2318]"
              >
                Compare your three options
                <svg className="ml-2 h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
              <a href="tel:5595213122" className="text-base font-medium text-[#1A5C3A] hover:text-[#0D2318] transition-colors">
                (559) 521-3122
              </a>
            </div>
          </div>
        </div>
      </section>

      <section id="decision" className="scroll-mt-32 bg-white px-5 py-12 sm:py-16">
        <div className="mx-auto max-w-5xl text-[#0D2318]">
          <h2 className="text-3xl font-bold">Protect the first booking after the handoff</h2>
          <p className="my-4 text-lg">Before switching an HVAC account, save the current Maps destination, tracking number, replacement page and appointment source. Keep the old routing active while you verify the new route. With your dispatcher, place one labeled test inquiry before and after the change. Confirm the correct office receives it and mark both tests out of sales reporting.</p>
          <p className="mb-8 text-lg">If the phone rings at the wrong branch or the source disappears, restore the last working route before removing access. <Link className="font-semibold underline" href="/agency-guides/hvac-ai-search#dispatch-test">Agree on who owns the handoff</Link>.</p>
          <h2 className="text-3xl font-bold tracking-tight">Keep them, ask for a fix or prepare to switch?</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {[
              ["Keep the agency", "Qualified calls held steady, but homeowners waited longer for an appointment. Review staffing and the first available slot with dispatch before changing agencies.", "/resources/where-are-my-calls-going#diagnostic", "Check your booking rates"],
              ["Ask for a correction", "The report shows more leads, but nobody can match them to calls. Agree on one correction, a person responsible and a review date. Verify it together with an actual inquiry.", "/blog/is-my-seo-agency-wasting-my-money", "Check the numbers"],
              ["Plan a handoff", "The same commitments keep slipping after you agreed on a fix. Check the agreement, confirm which accounts you control and test every booking route before ending access.", "#marketing-ownership-checklist", "Print the ownership checklist"],
            ].map(([heading,body,href,label]) => <div key={heading} className="flex flex-col rounded-xl border border-[#c6d8ca] bg-[#f4f7f2] p-5">
              <h3 className="text-xl font-bold">{heading}</h3><p className="my-4 leading-7">{body}</p>
              <Link href={href} className="mt-auto font-bold text-[#185636] underline underline-offset-4">{label}</Link>
            </div>)}
          </div>
          <p className="mt-6 leading-7">If the immediate issue is a dead number or a broken form, restore that route first. If the only missing service is AI search, <Link href="/resources/ai-search-with-your-current-agency#specialist" className="font-bold underline">see how a specialist can work with your agency</Link>.</p>
        </div>
      </section>

      {/* Sound familiar */}
      <section className="bg-[#0D2318] py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-14">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Sound Familiar?
            </h2>
            <p className="mt-4 text-lg text-[#C8EDD2]/80">
              Check these concerns against your agreement and the work you can verify. Bring one dated example to the next meeting.
            </p>
          </div>
          <div className="mx-auto grid max-w-5xl grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {painPoints.map((point) => (
              <div key={point.title} className="rounded-xl bg-white/5 border border-white/10 p-6">
                <div className="text-3xl mb-3">{point.icon}</div>
                <h3 className="text-base font-bold text-white mb-2">{point.title}</h3>
                <p className="text-sm text-[#C8EDD2]/70 leading-relaxed">{point.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What you own */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 className="text-3xl font-extrabold text-[#1a1a1a] sm:text-4xl">
              First Thing: Find Out What You Actually Own
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Before you make any move, run through this checklist. The answers tell you how clean your exit is and what we&rsquo;d need to recover before we can operate.
            </p>
          </div>
          <div className="mx-auto max-w-3xl">
            <div className="rounded-2xl border border-gray-200 overflow-hidden">
              {checklistItems.map((item, i) => (
                <div
                  key={item.item}
                  className={`flex items-start gap-4 px-6 py-5 ${i % 2 === 0 ? "bg-[#F5FAF7]" : "bg-white"}`}
                >
                  <div className="mt-0.5 flex-shrink-0 h-5 w-5 rounded border-2 border-[#1A5C3A]" />
                  <div>
                    <p className="font-semibold text-[#1a1a1a]">{item.item}</p>
                    <p className="text-sm text-gray-500 mt-0.5">{item.detail}</p>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-6 text-sm text-gray-500 text-center">
              If you&rsquo;re missing access to any of these, that&rsquo;s the first thing we fix.{" "}
              <Link href="/contact" className="text-[#1A5C3A] font-medium hover:underline">
                Ask Aaron about checking your access.
              </Link>
            </p>
          </div>
        </div>
      </section>

      {/* Why contractors wait too long */}
      <section className="bg-[#fafaf8] py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl">
            <div className="text-center mb-12">
              <h2 className="text-3xl font-extrabold text-[#1a1a1a] sm:text-4xl">
                Three concerns to resolve before switching
              </h2>
            </div>
            <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
              {[
                {
                  title: "Sunk cost",
                  body: "List the pages, accounts and campaigns that still bring in the right jobs. Compare what each provider would do with that work next month.",
                },
                {
                  title: "Fear of losing rankings",
                  body: "Ask the incoming team which URLs it plans to keep. Save a list of your top landing pages and check them after the handoff.",
                },
                {
                  title: "Not sure what to move to",
                  body: "Give both teams the same problem and ask who will do the work, what access they need and how you will know it helped.",
                },
              ].map((card) => (
                <div key={card.title} className="rounded-xl bg-white border border-gray-200 p-7 shadow-sm">
                  <h3 className="text-lg font-bold text-[#1A5C3A] mb-3">{card.title}</h3>
                  <p className="text-gray-600 leading-relaxed" dangerouslySetInnerHTML={{ __html: card.body }} />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Transition timeline */}
      <section className="bg-[#1A5C3A] py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-14">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              An example transition plan
            </h2>
            <p className="mt-4 text-lg text-[#C8EDD2]/80">
              Use this as a sample three-week plan. Confirm who controls each asset first. Account recovery, phone number transfers and website migrations can take longer.
            </p>
          </div>
          <div className="mx-auto max-w-4xl grid grid-cols-1 gap-6 md:grid-cols-3">
            {timeline.map((phase) => (
              <div key={phase.week} className="rounded-xl bg-white/10 border border-white/20 p-6">
                <div className="text-xs font-bold uppercase tracking-wider text-[#A8D5B5] mb-1">{phase.week}</div>
                <h3 className="text-lg font-bold text-white mb-4">{phase.title}</h3>
                <ul className="space-y-2.5">
                  {phase.steps.map((step) => (
                    <li key={step} className="flex items-start gap-2.5 text-sm text-[#C8EDD2]/80">
                      <svg className="mt-0.5 h-4 w-4 flex-shrink-0 text-[#3A9E6A]" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                      </svg>
                      {step}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What we do differently */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 className="text-3xl font-extrabold text-[#1a1a1a] sm:text-4xl">
              What We Do Differently
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Not a pitch. The specific things that are different about how we operate.
            </p>
          </div>
          <div className="mx-auto max-w-4xl grid grid-cols-1 gap-5 sm:grid-cols-2">
            {[
              {
                title: "No annual lock-in",
                body: "The initial term is 90 days, then the engagement continues month to month. The work still has to justify the fee.",
              },
              {
                title: "Account control",
                body: "We identify who controls the domain, website and profiles, then document access and any third-party dependencies.",
              },
              {
                title: "You work with Aaron directly",
                body: "Aaron Husak ran Balanced Comfort for 13 years. You can ask him how to separate a call volume problem from a scheduling problem.",
              },
              {
                title: "Booked job reporting",
                body: "When dispatch records are available, we match inquiries to booked jobs. We identify unknown sources and unmatched calls separately.",
              },
              {
                title: "No black-box systems",
                body: "Ask to see the campaign, what changed and who approved it. Keep copies of the reports you need for comparisons.",
              },
              {
                title: "Performance accountability",
                body: "Agree on a target and a review date. If results fall short, ask what changed, what remains unknown and who owns the next test.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-gray-200 p-6 shadow-sm">
                <div className="flex items-start gap-3">
                  <svg className="mt-0.5 h-5 w-5 flex-shrink-0 text-[#1A5C3A]" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  <div>
                    <h3 className="font-bold text-[#1a1a1a] mb-1">{item.title}</h3>
                    <p className="text-sm text-gray-600 leading-relaxed" dangerouslySetInnerHTML={{ __html: item.body }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case study proof strip */}
      <section className="bg-white pt-16 pb-16">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="rounded-2xl border border-[#3A9E6A]/20 bg-[#fafaf8] p-7 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-widest text-[#1A5C3A] mb-3">
              What Honest Measurement Looks Like
            </p>
            <p className="text-lg font-bold text-[#1a1a1a]">
              39% lower cost per window and door inquiry
            </p>
            <p className="mt-2 text-base leading-relaxed text-gray-700">
              After we rebuilt tracking and cut campaigns, cost per verified inquiry fell from $125.38 in February to $76.04 in March 2026. The lower budget produced 98 inquiries, down from 242.
            </p>
            <Link
              href="/case-studies/window-insulation-company"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-[#1A5C3A] hover:text-[#0D2318] transition-colors"
            >
              Read the case study
              <svg
                className="h-3.5 w-3.5"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2}
                stroke="currentColor"
                aria-hidden="true"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* Operator credibility strip */}
      <section className="bg-[#F5FAF7] border-y border-[#3A9E6A]/20 py-12">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-lg font-semibold text-[#1A5C3A] mb-2">Why This Matters Coming From Us</p>
            <p className="text-gray-700 leading-relaxed">
              Aaron Husak ran Balanced Comfort, an HVAC and plumbing company in Fresno, CA, for 13 years. He hired marketing agencies. He got burned by them. He built his own systems, scaled to the Inc 5000 four years in a row (2021 to 2024), and eventually sold. Sequoia GEO exists because the marketing industry treats home service contractors as revenue, not as operators building real businesses. We know the difference.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-sm text-gray-500">
              <span>4x Inc 5000 (2021 to 2024)</span>
              <span className="text-gray-400">|</span>
              <span>Former California contractor qualifier: B, C-2, C-20, C-36</span>
              <span className="text-gray-400">|</span>
              <span>13 Years HVAC &amp; Plumbing Operations</span>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-[#fafaf8] py-14">
        <div className="mx-auto max-w-3xl space-y-5 px-6 leading-7 text-[#0D2318]">
          <h2 className="text-3xl font-bold">Before the handoff, follow one test inquiry</h2>
          <p>Pick a service and town you actually cover. Have a team member find the service page on a phone and call the published number. Confirm the office receives the call and can identify the source. If a tracking number belongs to a vendor, confirm in writing how the number will be kept or replaced.</p>
          <p>Have your team submit a clearly labeled test through the same form a homeowner would use. Check that the right person gets the alert and that the request appears once in your customer system. Exclude the test from lead counts.</p>
          <p>Repeat both checks after the handoff. If either fails, you now know which route broke and who should fix it. Use the worksheet below to assign a name and a test date to each account.</p>
        </div>
      </section>

      {/* FAQ */}
      <OwnerWorksheet slug="marketing-ownership-checklist" />
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 className="text-3xl font-extrabold text-[#1a1a1a] sm:text-4xl">
              Questions You Probably Have
            </h2>
          </div>
          <div className="mx-auto max-w-3xl space-y-4">
            {faqs.map((faq) => (
              <div key={faq.q} className="rounded-xl border border-gray-200 p-6">
                <h3 className="text-base font-bold text-[#1a1a1a] mb-3">{faq.q}</h3>
                <p className="text-gray-600 leading-relaxed text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0D2318] py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Not Sure What You Own? Start There.
            </h2>
            <p className="mt-4 text-lg text-[#C8EDD2]/80">
              Tell us which accounts you can access and where you need help. We can discuss the next steps for a handoff.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center rounded-lg bg-[#3A9E6A] px-8 py-4 text-base font-semibold text-white shadow-lg transition hover:bg-[#2E8055]"
              >
                Talk with Aaron about the handoff
                <svg className="ml-2 h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
              <a
                href="tel:5595213122"
                className="text-base font-medium text-[#C8EDD2] hover:text-white transition-colors"
              >
                (559) 521-3122
              </a>
            </div>
            <p className="mt-6 text-sm text-[#C8EDD2]/50">
              90-day initial term. Month to month after. Confirm the scope and account access in writing.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
import OwnerWorksheet from '@/components/OwnerWorksheet';
