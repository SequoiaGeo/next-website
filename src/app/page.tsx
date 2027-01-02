import { scorecardBenefits } from "@/lib/scorecard-benefits";
import PageUpdate from "@/components/PageUpdate";
import type { Metadata } from "next";
import { Suspense } from "react";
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
  other: { "dcterms.modified": "2027-01-02" },
  title: "AI Search & Local SEO for Home Service Companies | Sequoia GEO",
  description: "We help home service companies get found on Google and ChatGPT and turn website visits into calls and bookings. Check your site with the free Sequoia Scorecard.",
  alternates: { canonical: "https://www.sequoiageo.com/" },
  openGraph: {
    type: "website",
    title: "AI Search & Local SEO for Home Service Companies | Sequoia GEO",
    description: "We help home service companies get found on Google and ChatGPT and turn website visits into calls and bookings. Check your site with the free Sequoia Scorecard.",
    url: "https://www.sequoiageo.com/",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Sequoia GEO AI search for home services" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "AI Search & Local SEO for Home Service Companies | Sequoia GEO",
    description: "We help home service companies get found on Google and ChatGPT and turn website visits into calls and bookings. Check your site with the free Sequoia Scorecard.",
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
  ["What does Sequoia Scorecard check?", "Sequoia Scorecard is a free website and local search tool for contractors. It checks whether your homepage names a service area, has a phone link and gives customers a way to request work. Add a service and city to compare local listings. You can also check which businesses appear in a ChatGPT answer and save a 30-day plan."],
  ["How do we start?", "Enter your website in Sequoia Scorecard to see what homeowners can find and where they can book. For a personal review, request an AI Search Snapshot or book 15 minutes with Aaron."],
  ["Can you build AI agents for our team?", "AI agents support research, content, analysis and production within the agreed marketing program, with Aaron directing and reviewing the work. Workflows inside your own business are scoped separately with access and approvals defined before launch."],
];
const primaryButton = "forest-button";

export default function Home() {

  return (
    <div className="forest-home">
      <PageUpdate path="/" modified="2027-01-02" />
      <Hero />
      <div id="home-scorecard-results" />
      <section aria-labelledby="scorecard-benefits-title" className="border-b border-[#d4ded5] bg-[#f1f6f1] text-[#102b1f]">
        <div className="mx-auto max-w-6xl px-6 py-9 sm:py-12 lg:px-8">
          <h2 id="scorecard-benefits-title" className="text-2xl font-bold tracking-tight sm:text-3xl">What Sequoia Scorecard shows you</h2>
          <div className="mt-6 grid gap-6 md:grid-cols-3 lg:gap-10">
            {scorecardBenefits.map(({ title, summary }) => (
              <div key={title} className="border-t-2 border-[#c28a28] pt-4 md:row-span-2 md:grid md:grid-rows-subgrid md:gap-y-0">
                <h3 className="text-xl font-bold leading-tight text-balance">{title}</h3>
                <p className="mt-2 text-base leading-7 text-[#2a4538]">{summary}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      <Suspense fallback={null}>
      <section aria-labelledby="expertise-title" className="mx-auto max-w-6xl px-6 py-14 text-[#0D2318] sm:py-20 lg:px-8">
        <h2 id="expertise-title" className="text-3xl font-bold tracking-tight sm:text-4xl">Marketing and AI search expertise</h2>
        <p className="mt-5 max-w-3xl text-lg leading-8">If your repair schedule is full but your installation crew has openings, which calls do you need more of? We check who shows up for AC replacement separately from repair, then trace those inquiries to the jobs your team books.</p>
        <p className="mt-4 max-w-3xl text-lg leading-8">We typically work with teams running 3 to 30 trucks.</p>
        <div className="mt-8 border-l-4 border-[#cc932c] pl-5 sm:pl-7">
          <h3 className="text-balance text-2xl font-bold">
            <span className="block text-5xl font-extrabold tracking-tight text-[#195538] sm:inline sm:text-6xl">53%</span>{" "}
            more mentions in Gemini answers
          </h3>
          <p className="mt-3 max-w-3xl text-lg leading-8">Gemini named Car and Air, an automotive detailing shop, in 116 of 392 answers in December 2026, up from 76 of 392 in November. We tested the same 28 questions in both months.</p>
          <a className="mt-3 inline-flex min-h-11 items-center font-bold text-[#195538] underline underline-offset-4" href="/research/car-and-air">See the full Car and Air case study</a>
        </div>
        <a className="mt-4 inline-flex min-h-11 items-center font-semibold text-[#195538] underline underline-offset-4" href="#client-case-studies">See client results</a>
      </section>
      <section className="bg-[#0D2318] px-6 py-7 text-white">
        <div className="mx-auto max-w-5xl">
          <p className="text-sm font-bold uppercase tracking-widest text-[#C8EDD2]">Sequoia GEO research · December 2026</p>
          <h2 className="my-3 text-2xl font-bold sm:text-3xl">Does ChatGPT need to cite your website to mention your company?</h2>
          <p className="max-w-3xl text-lg">We tested 60 answers to questions about home service marketing agencies. ChatGPT named one agency every time, yet cited its website only nine times. That’s why we check both who gets mentioned and which sources ChatGPT uses.</p>
          <a className="mt-4 inline-block font-bold underline underline-offset-4" href="/research/chatgpt-home-service-agencies">See the questions, results and data</a>
        </div>
      </section>
      </Suspense>
      <Suspense fallback={null}>
      <HomepageCaseStudies />
      <HomepageTestimonials />
      </Suspense>
      <Suspense fallback={null}>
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
          <a key={href} href={href} className="inline-flex min-h-11 items-center underline underline-offset-4">{label}</a>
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
            <a href="/contact#book" data-analytics-source="home_steps_review" className="forest-button">Book a 15-minute call <span aria-hidden="true">&#8599;</span></a>
            <a href="tel:+15595213122" className="inline-flex min-h-11 items-center text-lg font-semibold text-white underline underline-offset-4">(559) 521-3122</a>
          </div>
        </div>
      </section>
      </Suspense>
      <Suspense fallback={null}>
      <SearchEverywhere />
      <section id="proof" aria-label="Evidence and assessment method" className="bg-[#fafaf8] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid gap-6 md:grid-cols-2">
            <article className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
              <h3 className="text-xl font-bold text-[#0D2318]">Inside an AI Search Snapshot</h3>
              <SnapshotExample />
              <a href="/ai-search-methodology" className="mt-5 inline-flex min-h-11 items-center font-bold text-[#1A5C3A] underline underline-offset-4">Read the assessment methodology</a>
            </article>
            <article className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
              <h3 className="text-xl font-bold text-[#0D2318]">Verify our work and our method</h3>
              <p className="mt-4 text-base leading-relaxed text-gray-700">Ask to see the ad costs, the calls and the appointment records behind a result. Start with a real example of how we checked callbacks before counting lost opportunities.</p>
              <div className="mt-5 flex flex-col items-start gap-3 text-base font-bold text-[#1A5C3A]">
                <a href="/case-studies" className="underline underline-offset-4">Compare lead costs, callbacks and AI visibility</a>
                <a href="/ai-search-methodology" className="underline underline-offset-4">Read the AI search measurement method</a>
                <a href="/proof-system" className="underline underline-offset-4">See our proof standards</a>
                <a href="https://www.google.com/maps?cid=5823435747371480489" className="underline underline-offset-4">Read Sequoia GEO reviews on Google</a>
                <a href="https://www.thefirstclick.net/ep-320-using-ai-to-increase-website-clarity-with-aaron-husak/" className="underline underline-offset-4">Podcast: using AI to improve website clarity</a>
                <a href="https://www.grownearby.com/podcast/the-success-story-of-aaron-husak/" className="underline underline-offset-4">Podcast: Aaron&rsquo;s home-services operating background</a>
              </div>
              <p className="mt-5 text-sm leading-relaxed text-gray-600">Interviews and operating credentials provide background on Aaron. They are not endorsements of Sequoia&rsquo;s services or proof of client AI-search results.</p>
            </article>
          </div>
        </div>
      </section>
      </Suspense>
      <Suspense fallback={null}>
      <div id="inquiry" className="scroll-mt-20">
        <InlineLeadForm source="homepage_top" heading="Request your free AI Search Snapshot" subtext="Aaron checks 10 to 20 local questions and emails three priorities within two business days. Your phone number is optional." buttonText="Get My Free AI Search Snapshot" collectCompany />
      </div>
      </Suspense>
      <Suspense fallback={null}>
      <section id="services" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <p className="mb-4 text-base font-semibold text-[#1A5C3A]">Home service companies</p>
          <h2 className="text-3xl font-extrabold text-[#0D2318] sm:text-4xl">What would you like to check first?</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              { title: "Plumbing", text: "Can a homeowner tell who handles a leak tonight and who can quote a repipe next week?", links: [
                ["/geo-for-plumbers", "Check local plumbing searches"],
                ["/agency-guides/plumbing-ai-search", "Compare plumbing agencies and fees"],
              ] },
              { title: "HVAC", text: "A full repair schedule can hide gaps in replacement estimates. Check each job separately.", links: [
                ["/ai-seo-for-hvac", "Check local HVAC searches"],
                ["/agency-guides/hvac-ai-search", "Compare HVAC agencies and fees"],
                ["/blog/fifty-truck-hvac-agency-scope", "Scope a 50-truck HVAC plan"],
              ] },
              { title: "All home services", text: "Find out who will update your website, manage your Google profile and check what AI recommends.", links: [
                ["/blog/one-agency-local-seo-google-profile-ai-search", "Test one agency on all three services"],
                ["/best-ai-seo-agencies-home-services", "Compare home service agencies"],
              ] },
            ].map(({ title, text, links }) => (
              <article key={title} className="border-t border-[#0D2318]/20 pt-6">
                <h3 className="text-xl font-bold text-[#0D2318]">{title}</h3>
                <p className="mt-3 leading-relaxed text-gray-700">{text}</p>
                <div className="mt-3 flex flex-col items-start">
                  {links.map(([href, label]) => <a key={href} href={href} className="inline-flex min-h-11 items-center py-2 font-bold text-[#1A5C3A] underline underline-offset-4">{label}</a>)}
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <OperatorStory />
      <p className="mx-auto max-w-5xl px-5 py-4 text-sm text-[#24593b]">Sequoia GEO · Updated January 2, 2027</p>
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
          <a href="/ai-search-assessment" className={`${primaryButton} mt-6`}>Get My Free AI Search Snapshot</a>
        </div>
      </section>


      </Suspense>
      <Suspense fallback={null}>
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
          <p className="mt-6 text-base text-gray-700">Try <a href="/scorecard" className="font-semibold text-[#1A5C3A] underline underline-offset-4">Sequoia Scorecard</a> or <a href="/audit" className="font-semibold text-[#1A5C3A] underline underline-offset-4">request a personal marketing review</a>.</p>
          <p className="mt-4 text-base text-gray-700">More background: <a href="/about-sequoia-geo" className="font-semibold text-[#1A5C3A] underline underline-offset-4">Aaron&rsquo;s operating experience</a> and <a href="/media#workshops" className="font-semibold text-[#1A5C3A] underline underline-offset-4">workshops and website walkthroughs</a>.</p>
        </div>
      </section>
      <section id="contact" className="bg-white py-16 text-center sm:py-20">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-[#0D2318] sm:text-4xl">Which jobs do you want homeowners to find you for?</h2>
          <p className="mt-5 text-lg leading-relaxed text-gray-600">Choose one service and one city. Talk it through with Aaron or request a snapshot by email.</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-5 sm:flex-row">
            <a href="/contact#book" data-analytics-source="home_footer_review" className={primaryButton}>Book a 15-minute call</a>
            <a href="/ai-search-assessment" className="inline-flex min-h-12 items-center font-bold text-[#1A5C3A] underline underline-offset-4">Get My Free AI Search Snapshot</a>
          </div>
        </div>
      </section>
      </Suspense>
      <p className="forest-results-note">Results vary. Rankings, lead volume and AI recommendations are not guaranteed.</p>
    </div>
  );
}
