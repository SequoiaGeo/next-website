import PageUpdate from "@/components/PageUpdate";
import type { Metadata } from "next";
import Link from "next/link";
import SearchPlans from "@/components/SearchPlans";
import Hero from "@/components/Hero";
import HomepageTestimonials from "@/components/HomepageTestimonials";
import SearchEverywhere from "@/components/SearchEverywhere";
import HomepageCaseStudies from "@/components/HomepageCaseStudies";
import InlineLeadForm from "@/components/InlineLeadForm";
import OperatorStory from "@/components/OperatorStory";

import SnapshotExample from "@/components/SnapshotExample";
import SnapshotNextSteps from "@/components/SnapshotNextSteps";

export const metadata: Metadata = {
  other: { "dcterms.modified": "2026-12-31" },
  title: "AI Search Marketing for Home Service Companies | Sequoia GEO",
  description: "See which contractors appear when homeowners ask AI who to call. Request a local AI search review from former HVAC owner Aaron Husak.",
  alternates: { canonical: "https://www.sequoiageo.com/" },
  openGraph: {
    type: "website",
    title: "AI Search Marketing for Home Service Companies | Sequoia GEO",
    description: "See which contractors appear when homeowners ask AI who to call. Request a local AI search review from former HVAC owner Aaron Husak.",
    url: "https://www.sequoiageo.com/",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Sequoia GEO AI search for home services" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Search Marketing for Home Service Companies | Sequoia GEO",
    description: "See who appears in AI search and how to improve local visibility for HVAC, plumbing and roofing companies.",
  },
};

const snapshotItems = [
  ["What we examine", "Your public business identity, website access, service pages, supporting sources, and the questions customers could ask about your services."],
  ["What you receive", "A documented snapshot of the findings, the sources behind them, and a prioritized correction path. Unknowns are labeled, not filled with assumptions."],
  ["What happens next", "Identify what deserves attention first, then discuss how Aaron can lead the plan and coordinate the work with your team. Requesting the snapshot does not book a meeting."],
];

const questions = [
  ["Who do you work with?", "We focus on home-service businesses, including HVAC, plumbing, roofing, and restoration companies. Aaron spent 13 years building and operating Balanced Comfort."],
  ["What is GEO?", "Generative engine optimization (GEO) helps AI search tools understand which jobs you do and where. Owners also hear the term answer engine optimization (AEO). We check the answers homeowners see, fix inaccurate service details and repeat the same searches each month."],
  ["Do you also handle SEO and other marketing?", "Yes. Foundation covers local and AI search for one trade at one location. Core adds Local Services Ads management and a review of calls and booked jobs. We also offer fractional CMO leadership separately. See our pricing page for scope and fees."],
  ["How do we start?", "Request an emailed AI Search Snapshot or book a 15-minute conversation about your market. We review the evidence and agree on a scope before paid work begins."],
  ["Can you build AI agents for our team?", "AI agents support research, content, analysis and production within the agreed marketing program, with Aaron directing and reviewing the work. Workflows inside your own business are scoped separately with access and approvals defined before launch."],
];
const primaryButton = "forest-button";

export default function Home() {

  return (
    <div className="forest-home">
      <PageUpdate path="/" modified="2026-12-31" />
      <Hero />
      <section id="scorecard" aria-labelledby="scorecard-heading" className="bg-[#f7f3e9] text-[#11271f]">
        <div className="mx-auto max-w-6xl px-6 py-10 sm:py-14 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-5">
            <div>
              <p className="mb-2 text-sm font-bold uppercase tracking-widest text-[#29613e]">Free contractor tool</p>
              <h2 id="scorecard-heading" className="text-3xl font-bold tracking-tight sm:text-5xl">Sequoia Scorecard</h2>
            </div>
            <a href="/scorecard" data-analytics-source="home_scorecard" className="forest-button">Check my website <span aria-hidden="true">↗</span></a>
          </div>
          <p className="mt-5 max-w-3xl text-lg leading-relaxed">After 13 years running Balanced Comfort, Aaron Husak knows how a full dispatch board can hide an empty install calendar. Check one service in one city and see where a homeowner might choose another shop.</p>
          <ol className="mt-7 grid gap-6 md:grid-cols-3">
            {[
              ["See who shows up locally", "Compare Google Business Profile visibility and map position for a specific service and city where we have search data."],
              ["See how your reviews compare", "Compare star ratings and review counts with the businesses a homeowner sees beside you."],
              ["Find what could cost you calls", "Check your phone link, booking path and service area. Get up to three steps to take before you spend more on ads."],
            ].map(([title,body],i)=><li key={title} className="border-t-2 border-[#b78b45] pt-4">
              <h3 className="text-xl font-bold"><span className="mr-2 text-[#376345]">0{i+1}</span>{title}</h3>
              <p className="mt-2 leading-relaxed">{body}</p>
            </li>)}
          </ol>
          <p className="mt-6 text-sm font-semibold text-[#355845]">Start with your website. No email, login or questionnaire required.</p>
        </div>
      </section>
      <section className="mx-auto max-w-5xl px-6 py-10 text-[#0D2318]">
        <h2 className="font-serif text-3xl font-bold">Work with an AI search expert who ran an HVAC company</h2>
        <p className="mt-4 max-w-3xl text-lg leading-8">Aaron Husak ran <a className="font-semibold underline" href="https://www.inc.com/profile/balanced-comfort">Balanced Comfort, a four-time Inc. 5000 company</a>, for 13 years. If your installation crew has an opening but your repair schedule is full, a report that combines both kinds of calls won’t tell you where to spend. We check who AI recommends for each job and what happens when a homeowner calls.</p>
        <p className="mt-4 max-w-3xl text-lg leading-8">For Car and Air in Atlanta, we checked the same 28 questions in November and December 2026. Gemini named the shop in 116 of 392 answers, up from 76. ChatGPT fell from 45 to 38 of 392. We show both because a single score would hide where the shop lost ground.</p>
        <div className="mt-5 flex flex-wrap gap-5 font-bold underline"><Link href="/research/car-and-air">See the weekly update through December 23</Link><Link href="/research">Explore all research</Link></div>
      </section>
      <section className="bg-[#0D2318] px-6 py-7 text-white">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-bold uppercase tracking-widest text-[#C8EDD2]">Sequoia GEO research · December 2026</p>
          <h2 className="my-3 text-2xl font-bold sm:text-3xl">Who gets named when contractors ask ChatGPT for an agency?</h2>
          <p className="max-w-3xl text-lg">From November 16 to December 15, Hook Agency appeared in all 60 answers. Nine cited its website. Our own name came up once.</p>
          <Link className="mt-4 inline-block font-bold underline underline-offset-4" href="/research/chatgpt-home-service-agencies">See the questions, results and data</Link>
        </div>
      </section>
      <div className="mobile-details">
      <HomepageCaseStudies />
      <HomepageTestimonials />
      <SearchPlans />
      <nav aria-label="Marketing by specialty" className="flex flex-wrap justify-center gap-x-7 gap-y-1 bg-white px-6 py-4 text-base font-semibold text-[#1A5C3A]">
        {[
          ["AI SEO for HVAC", "/ai-seo-for-hvac"],
          ["AI SEO for plumbers", "/geo-for-plumbers"],
          ["AI SEO for roofers", "/ai-seo-for-roofers"],
          ["GEO for restoration companies", "/geo-for-restoration"],
          ["Compare AI search agencies", "/best-ai-seo-agencies-home-services"],
          ["HVAC marketing", "/hvac-marketing"],
          ["HVAC SEO", "/hvac-seo"],
          ["Plumbing SEO", "/plumbing-seo"],
          ["Fresno local SEO", "/local-seo-fresno"],
          ["Contractor SEO in Fresno", "/seo-agency-fresno"],
          ["Fractional CMO services", "/fractional-cmo"],
        ].map(([label, href]) => (
          <Link key={href} href={href} className="inline-flex min-h-11 items-center underline underline-offset-4">{label}</Link>
        ))}
      </nav>
      <section id="how-it-works" aria-labelledby="how-we-start-heading" className="scroll-mt-28 bg-[#0D2318] py-12 text-white sm:py-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <h2 id="how-we-start-heading" className="text-3xl font-extrabold tracking-tight sm:text-4xl">Prefer a 15-minute conversation?</h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {[
              ["1. Pick one service.", "Tell Aaron which jobs you want more of and where your crews have room. A slow install schedule can hide behind a busy service department."],
              ["2. Walk through a recent inquiry.", "Where did the customer find you? Who answered? Did the customer schedule, decline or need a callback? No account access is required."],
              ["3. Decide what to check first.", "Leave with one specific check for your team. For example, compare replacement inquiries with estimates actually scheduled before increasing ad spend."],
            ].map(([title, body]) => <li key={title}><h3 className="text-xl font-bold text-[#C8EDD2]">{title}</h3><p className="mt-3 text-base leading-relaxed text-gray-200">{body}</p></li>)}
          </ol>
          <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-6">
            <Link href="/contact#book" data-analytics-source="home_steps_review" className="forest-button">Book a 15-minute call <span aria-hidden="true">&#8599;</span></Link>
            <a href="tel:5595213122" className="inline-flex min-h-11 items-center text-lg font-semibold text-white underline underline-offset-4">(559) 521-3122</a>
          </div>
        </div>
      </section>
      <SearchEverywhere />
      <section id="proof" aria-label="Evidence and assessment method" className="bg-[#fafaf8] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
              <h3 className="text-xl font-bold text-[#0D2318]">Inside an AI Search Snapshot</h3>
              <SnapshotExample />
              <Link href="/ai-search-methodology" className="mt-5 inline-flex min-h-11 items-center font-bold text-[#1A5C3A] underline underline-offset-4">Read the assessment methodology</Link>
            </article>
            <article className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
              <h3 className="text-xl font-bold text-[#0D2318]">Verify our work and our method</h3>
              <p className="mt-4 text-base leading-relaxed text-gray-700">Ask to see the ad costs, the calls and the appointment records behind a result. Start with a real example of how we checked callbacks before counting lost opportunities.</p>
              <div className="mt-5 flex flex-col items-start gap-3 text-base font-bold text-[#1A5C3A]">
                <Link href="/case-studies" className="underline underline-offset-4">Compare lead costs, callbacks and AI visibility</Link>
                <Link href="/ai-search-methodology" className="underline underline-offset-4">Read the AI search measurement method</Link>
                <Link href="/proof-system" className="underline underline-offset-4">See our proof standards</Link>
                <a href="https://www.google.com/maps?cid=5823435747371480489" className="underline underline-offset-4">Read Sequoia GEO reviews on Google</a>
                <a href="https://www.thefirstclick.net/ep-320-using-ai-to-increase-website-clarity-with-aaron-husak/" className="underline underline-offset-4">Podcast: using AI to improve website clarity</a>
                <a href="https://www.grownearby.com/podcast/the-success-story-of-aaron-husak/" className="underline underline-offset-4">Podcast: Aaron&rsquo;s home-services operating background</a>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-gray-600">Interviews and operating credentials provide background on Aaron. They are not endorsements of Sequoia&rsquo;s services or proof of client AI-search results.</p>
            </article>
          </div>
        </div>
      </section>
      <div id="inquiry" className="scroll-mt-20">
        <InlineLeadForm source="homepage_top" heading="Request your free AI Search Snapshot" subtext="Aaron checks 10 to 20 local questions and emails three priorities within two business days. Your phone number is optional." buttonText="Get My Free AI Search Snapshot" collectCompany />
      </div>
      <section id="services" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <p className="mb-4 text-base font-semibold text-[#1A5C3A]">Home service companies</p>
          <h2 className="text-3xl font-extrabold text-[#0D2318] sm:text-4xl">What would you like to check first?</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              ["Free AI Search Snapshot", "See who appears in local answers and which details may be missing or wrong.", "/ai-search-assessment"],
              ["AI search services", "See how we check your website, business listings and the sources behind local answers.", "/geo-agency"],
              ["Agencies and pricing", "Compare providers and the questions to ask about their work before signing.", "/best-ai-seo-agencies-home-services"],
            ].map(([title, body, href]) => <article key={title} className="border-t border-[#0D2318]/20 pt-6"><h3 className="text-xl font-bold text-[#0D2318]">{title}</h3><p className="mt-3 leading-relaxed text-gray-700">{body}</p><Link href={href} className="mt-5 inline-flex min-h-11 items-center font-bold text-[#1A5C3A] underline">{title} details</Link></article>)}
          </div>
        </div>
      </section>

      <OperatorStory />
      <p className="mx-auto max-w-5xl px-5 py-4 text-sm text-[#24593b]">Sequoia GEO · Updated December 24, 2026</p>
      <section id="snapshot-details" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <p className="mb-4 text-base font-semibold text-[#1A5C3A]">Free AI Search Snapshot</p>
          <h2 className="text-3xl font-extrabold tracking-tight text-[#0D2318] sm:text-4xl">Help customers find and evaluate your business.</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {snapshotItems.map(([title, body]) => (
              <div key={title} className="rounded-xl bg-[#fafaf8] p-6">
                <h3 className="text-lg font-bold text-[#0D2318]">{title}</h3>
                <p className="mt-3 text-base leading-relaxed text-gray-700">{body}</p>
              </div>
            ))}
          </div>
          <p className="mt-6 text-base text-gray-600">Hand reviewed by Aaron. Public information first. No account access needed to begin.</p>
          <details className="mt-5 rounded-xl border border-gray-200 p-5 text-gray-700"><summary className="cursor-pointer font-bold text-[#0D2318]">After you submit: delivery and follow-up</summary><div className="mt-4"><SnapshotNextSteps /></div></details>
          <Link href="/ai-search-assessment" className={`${primaryButton} mt-6`}>Get My Free AI Search Snapshot</Link>
        </div>
      </section>


      <section id="questions" className="bg-[#fafaf8] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-[#0D2318]">Before we work together</h2>
          <div className="mt-8 space-y-4">
            {questions.map(([question, answer]) => (
              <details key={question} className="rounded-xl border border-gray-200 bg-white p-6">
                <summary className="cursor-pointer text-lg font-bold text-[#0D2318]">{question}</summary>
                <p className="mt-4 text-base leading-relaxed text-gray-700">{answer}</p>
              </details>
            ))}
          </div>
          <p className="mt-6 text-base text-gray-700">Try <a href="/scorecard" className="font-semibold text-[#1A5C3A] underline underline-offset-4">Sequoia Scorecard</a> or <Link href="/audit" className="font-semibold text-[#1A5C3A] underline underline-offset-4">request a personal marketing review</Link>.</p>
          <p className="mt-4 text-base text-gray-700">More background: <Link href="/about-sequoia-geo" className="font-semibold text-[#1A5C3A] underline underline-offset-4">Aaron&rsquo;s operating experience</Link> and <Link href="/media#workshops" className="font-semibold text-[#1A5C3A] underline underline-offset-4">workshops and website walkthroughs</Link>.</p>
        </div>
      </section>
      <section id="contact" className="bg-white py-16 text-center sm:py-20">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-[#0D2318] sm:text-4xl">Which jobs do you want homeowners to find you for?</h2>
          <p className="mt-5 text-lg leading-relaxed text-gray-600">Choose one service and one city. Talk it through with Aaron or request a snapshot by email.</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-5 sm:flex-row">
            <Link href="/contact#book" data-analytics-source="home_footer_review" className={primaryButton}>Book a 15-minute call</Link>
            <Link href="/ai-search-assessment" className="inline-flex min-h-12 items-center font-bold text-[#1A5C3A] underline underline-offset-4">Get My Free AI Search Snapshot</Link>
          </div>
        </div>
      </section>
      <p className="forest-results-note">Results vary. Rankings, lead volume and AI recommendations are not guaranteed.</p>
      </div>
    </div>
  );
}
