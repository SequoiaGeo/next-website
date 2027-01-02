import type { Metadata } from "next";
import Link from "next/link";
import PdfDownload from "./pdf-download";

export const metadata: Metadata = {
  title: "Google Local Service Ads Guide for Contractors 2026 | Sequoia GEO",
  description:
    "A contractor’s guide to Local Services Ads, lead credits, call handling, reviews and tracking booked jobs.",
  alternates: {
    canonical: "https://www.sequoiageo.com/lsa-guide",
  },
};

const chapters = [
  { id: "what-lsas-are", title: "What LSAs actually are" },
  { id: "managing-leads", title: "Managing leads" },
  { id: "disputing-leads", title: "Checking lead credits" },
  { id: "call-handling", title: "Call handling" },
  { id: "reviews", title: "Reviews" },
  { id: "ranking-factors", title: "What Google is tracking" },
  { id: "checklist", title: "Daily, weekly, monthly checklist" },
];

export default function LSAGuidePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Article",
            "headline": "The Business Owner's Guide to Google Local Service Ads",
            "description": "A contractor’s guide to Local Services Ads, lead credits, call handling, reviews and tracking booked jobs.",
            "author": { "@type": "Person", "name": "Aaron Husak" },
            "publisher": {
              "@type": "Organization",
              "name": "Sequoia GEO",
              "url": "https://www.sequoiageo.com"
            },
            "dateModified": "2027-01-02",
            "mainEntityOfPage": "https://www.sequoiageo.com/lsa-guide"
          })
        }}
      />

      {/* Nav strip */}
      <div className="border-b border-gray-200 bg-white px-6 py-4">
        <div className="mx-auto max-w-7xl">
          <Link href="/" className="text-sm font-semibold text-[#1A5C3A] hover:text-[#0D2318] transition-colors">
            ← Back to Sequoia GEO
          </Link>
        </div>
      </div>

      {/* Hero */}
      <div className="bg-[#0D2318]">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 py-16 sm:py-20 text-center">
          <p className="section-overline text-[#3A9E6A] mb-4">Free Guide</p>
          <h1 className="text-4xl font-extrabold tracking-tight text-white sm:text-5xl leading-[1.08]">
            The Business Owner&rsquo;s Guide to{" "}
            <span className="text-[#3A9E6A]">Google Local Service Ads</span>
          </h1>
          <p className="mt-6 text-lg text-[#C8EDD2]/70 leading-relaxed max-w-2xl mx-auto">
            A plumbing company in Southern California had their LSA running for months with an active campaign
            and Google sending them Local Services Ads leads. Every lead hit a dead phone line.
            The agency managing it never called to check.
          </p>
          <p className="mt-4 text-base text-[#C8EDD2]/50">
            This guide covers what your agency probably isn&rsquo;t checking, and what you should be doing every day, week, and month.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-x-8 gap-y-2 text-sm font-medium text-[#C8EDD2]/60">
            {["7 chapters", "11 pages", "10 min/day checklist", "No email required"].map((s) => (
              <span key={s} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-[#3A9E6A]" />
                {s}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Main content + sticky TOC */}
      <div className="bg-[#fafaf8]">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-16">
          <div className="grid grid-cols-1 lg:grid-cols-[220px,1fr] gap-12 xl:gap-16">

            {/* Sticky TOC sidebar */}
            <aside className="hidden lg:block">
              <div className="sticky top-8">
                <p className="text-xs font-bold text-[#1A5C3A] uppercase tracking-widest mb-4">Contents</p>
                <nav className="space-y-1">
                  {chapters.map((ch, i) => (
                    <a
                      key={ch.id}
                      href={`#${ch.id}`}
                      className="flex items-start gap-2.5 rounded-lg px-3 py-2 text-sm text-gray-600 hover:bg-white hover:text-[#1A5C3A] transition group"
                    >
                      <span className="text-xs font-black text-[#1A5C3A]/25 mt-0.5 shrink-0 group-hover:text-[#1A5C3A]/50">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      {ch.title}
                    </a>
                  ))}
                </nav>
                <div className="mt-8 rounded-xl bg-white border border-gray-200 p-5">
                  <p className="text-xs font-semibold text-[#1a1a1a] mb-2">Want someone to audit your LSA?</p>
                  <p className="text-xs text-gray-500 mb-4">We check the basics most agencies skip: call tracking, profile accuracy, bid strategy, lead charges.</p>
                  <Link
                    href="/ai-search-assessment"
                    className="block w-full text-center rounded-lg bg-[#1A5C3A] px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-[#0D2318]"
                  >
                    Get My Free AI Search Snapshot
                  </Link>
                </div>
              </div>
            </aside>

            {/* Guide content */}
            <main className="min-w-0">

              {/* Chapter 1 */}
              <section id="what-lsas-are" className="scroll-mt-8 mb-14">
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-3xl font-black text-[#1A5C3A]/12 leading-none">01</span>
                  <h2 className="text-2xl font-extrabold text-[#1a1a1a]">What LSAs Actually Are</h2>
                </div>
                <div className="prose prose-gray max-w-none space-y-4 text-[15px] leading-relaxed text-gray-700">
                  <p>
                    Local Services Ads let customers contact a local provider directly through Google. You pay for valid leads. Track the original charge, any later credit and the outcome at your office separately.
                  </p>
                  <p>
                    The <a className="underline" href="https://support.google.com/localservices/answer/16498018?hl=en">Google Verified badge</a> indicates that a provider has completed verification requirements. Check your profile for the specific checks shown to homeowners.
                  </p>
                  <p>
                    Placement varies by search. Look at your ad on a phone. Check whether a homeowner can tell what you do, where you work and when someone will answer.
                  </p>
                  <p>
                    Check the charge status on the lead itself. A short call can produce a booked job, and a long call can end without an appointment. Chapter 3 explains how credits work.
                  </p>
                </div>
              </section>

              <div className="border-t border-gray-200 mb-14" />

              {/* Chapter 2 */}
              <section id="managing-leads" className="scroll-mt-8 mb-14">
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-3xl font-black text-[#1A5C3A]/12 leading-none">02</span>
                  <h2 className="text-2xl font-extrabold text-[#1a1a1a]">Your Most Important Job: Managing Leads</h2>
                </div>
                <div className="prose prose-gray max-w-none space-y-4 text-[15px] leading-relaxed text-gray-700">
                  <p>
                    Record when a lead came in, who responded and what happened next. Compare missed calls during business hours with those that arrived after hours.
                  </p>
                  <p>
                    If an evening inquiry sits until morning, check your ad schedule against the shifts your office actually covers.
                  </p>
                  <p>
                    Keep one entry per inquiry in your dispatch system. Record each attempted callback, then attach a booking reference when an appointment is confirmed.
                  </p>
                  <p>
                    Set up LSA push notifications on your phone immediately. Check the dashboard every morning before 8 AM regardless of notification settings. If you receive a message lead after hours, respond in the dashboard within two hours. These habits alone will put your account above the majority of your local competition, most of whom are checking their LSA dashboard once a week if that.
                  </p>
                </div>
              </section>

              <div className="border-t border-gray-200 mb-14" />

              {/* Chapter 3 */}
              <section id="disputing-leads" className="scroll-mt-8 mb-14">
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-3xl font-black text-[#1A5C3A]/12 leading-none">03</span>
                  <h2 className="text-2xl font-extrabold text-[#1a1a1a]">How Google reviews charged leads</h2>
                </div>
                <div className="prose prose-gray max-w-none space-y-4 text-[15px] leading-relaxed text-gray-700">
                  <p>
                    Google checks incoming leads and may reassess charges later. Eligible credits are automatic. Check <a className="font-semibold underline underline-offset-4" href="https://support.google.com/localservices/answer/15100654?hl=en">Google’s automated lead credit policy</a> for availability and exceptions.
                  </p>
                  <p>
                    A caller asking for work outside your service area or for a job you do not offer does not qualify for a credit on those grounds. Review your selected areas and job types if the pattern repeats.
                  </p>
                  <p>
                    Each week, compare charged leads with the calls and messages your office received. Record posted credits separately. Use the feedback option in your account when available.
                  </p>
                  <p>
                    Match repeat calls to the same customer and job before calculating cost per booking. A caller who chose another provider can still be a valid lead.
                  </p>
                  <p>
                    For example, $600 in charges and $60 in posted credits leaves $540 in media cost. With six distinct bookings from that group, the cost is $90 per booking before management fees.
                  </p>
                </div>
              </section>

              <div className="border-t border-gray-200 mb-14" />

              {/* Chapter 4 */}
              <section id="call-handling" className="scroll-mt-8 mb-14">
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-3xl font-black text-[#1A5C3A]/12 leading-none">04</span>
                  <h2 className="text-2xl font-extrabold text-[#1a1a1a]">What to ask when a lead calls</h2>
                </div>
                <div className="prose prose-gray max-w-none space-y-4 text-[15px] leading-relaxed text-gray-700">
                  <p>
                    Get enough information to route the call to the right person and explain the next available appointment.
                  </p>
                  <p>
                    Start with two questions.
                  </p>
                  <div className="bg-[#F5FAF7] border border-[#C8EDD2] rounded-xl p-5 my-4">
                    <p className="font-semibold text-[#0D2318] mb-1">&ldquo;What service are you looking for today?&rdquo;</p>
                    <p className="font-semibold text-[#0D2318]">&ldquo;And what&rsquo;s your zip code?&rdquo;</p>
                    <p className="text-sm text-gray-600 mt-3">Ask both within the first 30 seconds. Every time, on every call.</p>
                  </div>
                  <p>
                    Compare the answers with your listed services and coverage. Record why a caller did or did not schedule.
                  </p>
                  <p>
                    If your team cannot help, say so promptly. When a transfer is needed, confirm the next person picked up.
                  </p>
                </div>
              </section>

              <div className="border-t border-gray-200 mb-14" />

              {/* Chapter 5 */}
              <section id="reviews" className="scroll-mt-8 mb-14">
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-3xl font-black text-[#1A5C3A]/12 leading-none">05</span>
                  <h2 className="text-2xl font-extrabold text-[#1a1a1a]">Reviews: Your #1 Ranking Factor</h2>
                </div>
                <div className="prose prose-gray max-w-none space-y-4 text-[15px] leading-relaxed text-gray-700">
                  <p>
                    LSAs pull directly from your Google Business Profile reviews. Every review you have earned counts toward your LSA ranking. And Google&rsquo;s algorithm does not reward perfection. It rewards volume.
                  </p>
                  <p>
                    A business with 150 reviews at 4.8 stars consistently outranks a business with 30 reviews at 5.0 stars. Google&rsquo;s logic is straightforward: more reviews means more customers served, which means more established legitimacy. A perfect score with a small review count signals to the algorithm that you may be selectively asking only your happiest customers. A business with 150 reviews and a 4.8 is showing a broad, consistent customer base. That is what Google wants to rank.
                  </p>
                  <p>
                    Build a weekly review cadence. Every Friday afternoon, text the customers from your completed jobs that week with a review request. Keep the message short: name, context about the job, and a direct link to your Google review page. Text, not email. Review request text response rates run five to eight times higher than email for home service businesses. Most homeowners check email once a day. They check texts within minutes.
                  </p>
                  <p>
                    What to avoid: bulk review requests sent all at once, using a third-party platform that sends automated review requests to your entire customer list at one time, or anything that creates an unusual spike in review volume. Google flags suspicious patterns. Twenty reviews arriving in one week after months of low volume is a red flag, not a win. The target is three to five new reviews per week from real, recent customers, consistently.
                  </p>
                </div>
              </section>

              <div className="border-t border-gray-200 mb-14" />

              {/* Chapter 6 */}
              <section id="ranking-factors" className="scroll-mt-8 mb-14">
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-3xl font-black text-[#1A5C3A]/12 leading-none">06</span>
                  <h2 className="text-2xl font-extrabold text-[#1a1a1a]">Six checks for your account</h2>
                </div>
                <div className="prose prose-gray max-w-none space-y-4 text-[15px] leading-relaxed text-gray-700">
                  <p>
                    Use these checks to see where your account and your office may be out of sync.
                  </p>
                  <ol className="space-y-4 mt-4">
                    {[
                      { n: 1, label: "Responsiveness", desc: "How fast you respond to leads and messages. The single highest-leverage factor you can control. Responding within five minutes to incoming leads dramatically outperforms competitors who check their dashboard once a day." },
                      { n: 2, label: "Review score and count", desc: "Your Google Business Profile rating and total review count. Volume matters more than perfection. Build this consistently over time, not in bursts." },
                      { n: 3, label: "Budget sufficiency", desc: "You need a sufficient budget to stay in rotation. If your budget runs out mid-week, you exit the ad rotation until the next budget period. Google will not tell you when this happens." },
                      { n: 4, label: "Profile completeness", desc: "Business photo, service descriptions, hours, service area, and license and insurance documents all need to be complete and current. Expired credentials pause your ads automatically." },
                      { n: 5, label: "Lead charges", desc: "Review charges and posted credits alongside the corresponding job records. Track repeated mismatches by service and town." },
                      { n: 6, label: "Proximity", desc: "How close your business location is to the searcher. This is the one factor you cannot control. You can expand your service area, but you cannot move your office." },
                    ].map((item) => (
                      <li key={item.n} className="flex gap-4">
                        <span className="flex-shrink-0 flex h-7 w-7 items-center justify-center rounded-full bg-[#C8EDD2] text-xs font-black text-[#0D2318] mt-0.5">{item.n}</span>
                        <div>
                          <p className="font-semibold text-[#1a1a1a]">{item.label}</p>
                          <p className="text-gray-600 mt-0.5">{item.desc}</p>
                        </div>
                      </li>
                    ))}
                  </ol>
                  <p className="mt-4">
                    The contractors who win at LSA work every controllable factor systematically. The one thing you cannot buy or optimize is proximity. Everything else responds to deliberate effort.
                  </p>
                </div>
              </section>

              <div className="border-t border-gray-200 mb-14" />

              {/* Chapter 7 */}
              <section id="checklist" className="scroll-mt-8 mb-14">
                <div className="flex items-center gap-3 mb-5">
                  <span className="text-3xl font-black text-[#1A5C3A]/12 leading-none">07</span>
                  <h2 className="text-2xl font-extrabold text-[#1a1a1a]">Daily, Weekly, and Monthly Checklist</h2>
                </div>
                <div className="space-y-6">
                  {[
                    {
                      period: "Daily",
                      time: "10 minutes",
                      color: "bg-[#F5FAF7] border-[#C8EDD2]",
                      items: [
                        "Open LSA dashboard and review any new leads from the last 24 hours",
                        "Call back any missed call leads from the last 12 hours before starting your day",
                        "Respond to any unacknowledged message leads in the dashboard",
                        "Confirm your daily budget has not been exhausted mid-day",
                      ],
                    },
                    {
                      period: "Weekly",
                      time: "30 minutes, every Friday",
                      color: "bg-[#EEF7FF] border-[#BFDBFE]",
                      items: [
                        "Text review requests to customers from completed jobs this week",
                        "Review lead feedback and posted credits for the week",
                        "Check service areas and job types against mismatched calls",
                        "Check weekly spend vs. leads received; if cost per lead jumped, investigate the lead quality",
                        "Confirm your profile information is still accurate (hours, service area, contact info)",
                      ],
                    },
                    {
                      period: "Monthly",
                      time: "1 hour, first of the month",
                      color: "bg-[#FFF7ED] border-[#FED7AA]",
                      items: [
                        "Audit your Google Business Profile: add new photos, update service descriptions if anything has changed",
                        "Check license and insurance expiration dates in your LSA profile (expired credentials pause your ads without notice)",
                        "Reconcile net spend with distinct jobs booked",
                        "Calculate your cost per lead for the month and compare to prior months",
                        "Compare LSA cost per lead against your other marketing channels; adjust budget allocation accordingly",
                      ],
                    },
                  ].map((block) => (
                    <div key={block.period} className={`rounded-xl border p-6 ${block.color}`}>
                      <div className="flex items-center justify-between mb-4">
                        <h3 className="text-base font-bold text-[#1a1a1a]">{block.period}</h3>
                        <span className="text-xs font-medium text-gray-500 bg-white rounded-full px-3 py-1 border border-gray-200">{block.time}</span>
                      </div>
                      <ul className="space-y-2">
                        {block.items.map((item) => (
                          <li key={item} className="flex items-start gap-2.5 text-sm text-gray-700">
                            <svg className="mt-0.5 h-4 w-4 shrink-0 text-[#1A5C3A]" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                            </svg>
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>

              {/* PDF download section */}
              <div className="border-t border-gray-200 pt-12">
                <div className="rounded-2xl bg-white border border-gray-200 p-8 shadow-sm">
                  <div className="max-w-lg">
                    <p className="text-xs font-bold text-[#1A5C3A] uppercase tracking-widest mb-2">Offline Version</p>
                    <h2 className="text-xl font-bold text-[#1a1a1a] mb-1">Get the PDF version</h2>
                    <p className="text-sm text-gray-500 mb-6">
                      11 pages. Print it out and keep it at your desk. Optional email capture to get occasional operator insights from Aaron.
                    </p>
                    <PdfDownload />
                  </div>
                </div>
              </div>

            </main>
          </div>
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="border-t border-gray-200 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-12 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div>
            <p className="text-base font-semibold text-[#1a1a1a]">Want someone to audit your LSA setup?</p>
            <p className="text-sm text-gray-500 mt-1">We check the basics most agencies skip: phone number accuracy, conversion tracking, call handling, lead charges, and bid strategy.</p>
          </div>
          <div className="flex flex-col sm:flex-row gap-3 shrink-0">
            <Link
              href="/lsa-management"
              className="inline-flex items-center justify-center rounded-lg bg-[#1A5C3A] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#0D2318]"
            >
              See LSA Management Services
              <svg className="ml-2 h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg border-2 border-[#1A5C3A] px-7 py-3.5 text-sm font-semibold text-[#1A5C3A] transition hover:bg-[#1A5C3A] hover:text-white"
            >
              Submit Your Info for a Marketing Review
            </Link>
            <Link
              href="/how-it-works"
              className="inline-flex items-center justify-center rounded-lg border border-gray-200 px-7 py-3.5 text-sm font-medium text-gray-600 transition hover:border-[#3A9E6A] hover:text-[#1A5C3A]"
            >
              Learn more about how I work
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
