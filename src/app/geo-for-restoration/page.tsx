import Link from "next/link";
import BookingCalendar from "@/components/BookingCalendar";
import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import TradeAiSearchNav from "@/components/TradeAiSearchNav";
import { foundation } from "@/data/ai-scope";
export const metadata: Metadata = {
  title: "GEO for Restoration Companies | Water & Fire Damage",
  description:
    "See who AI recommends for water extraction, fire cleanup and reconstruction. Check dispatch coverage and get a free local Snapshot within two business days.",
  alternates: {
    canonical: "https://www.sequoiageo.com/geo-for-restoration",
  },
};

export default function GeoForRestorationPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://www.sequoiageo.com/" },
          { name: "Services", url: "https://www.sequoiageo.com/services" },
          { name: "GEO for Restoration", url: "https://www.sequoiageo.com/geo-for-restoration" },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Service",
            "serviceType": "Generative Engine Optimization for Restoration Companies",
            "provider": {
              "@type": "Organization",
              "name": "Sequoia GEO",
              "url": "https://www.sequoiageo.com",
              "telephone": "+15595213122",
            },
            "areaServed": { "@type": "Country", "name": "United States" },
            "description":
            "Sequoia GEO checks recommendations for water damage restoration, fire cleanup and reconstruction against a contractor’s services, hours and dispatch coverage.",
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": [
              {
                "@type": "Question",
                "name": "What is GEO for restoration companies?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "GEO stands for Generative Engine Optimization. Sequoia uses AI SEO as the primary term for improving the crawlability, accuracy, usefulness, and corroboration of a restoration company's public information, then measuring whether relevant AI products mention, cite, recommend, or refer a prospect to it. The foundation remains SEO, and no provider controls the answer an AI product gives.",
                },
              },
              {
                "@type": "Question",
                "name": "Why does GEO matter for restoration companies specifically?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Restoration is often an urgent purchase, and some property owners now ask AI products who to call. That creates another surface where a company may be mentioned, cited, or recommended. Those observations should be measured separately from referral visits, inquiries, qualified leads, and dispatched work.",
                },
              },
              {
                "@type": "Question",
                "name": "How is GEO different from restoration SEO?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "The foundations are shared. Google says its existing SEO guidance also applies to its AI features, with no special AI schema required. AI SEO adds controlled testing across generated answers and separates mentions, recommendations, citations, visits, inquiries, and qualified leads. It does not replace restoration SEO.",
                },
              },
              {
                "@type": "Question",
                "name": "How long does GEO take to work for a restoration company?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Technical corrections can be verified after deployment. Recommendation visibility is more variable, so repeated observations should be compared over 60 to 90 days after material indexing changes. Structured data can reduce ambiguity when it matches the visible page, but Google does not require special schema for its AI features and no correction guarantees a recommendation.",
                },
              },
              {
                "@type": "Question",
                "name": "Who runs GEO for restoration companies at Sequoia GEO?",
                "acceptedAnswer": {
                  "@type": "Answer",
                  "text": "Founder Aaron Husak spent 13 years running a home services company to 133 employees and four Inc 5000 appearances. For restoration, that operator experience keeps the work focused on urgent intent, accurate service information, qualified inquiries, and dispatched work without treating an AI mention as a business result.",
                },
              },
            ],
          }),
        }}
      />

      {/* Hero */}
      <section className="relative overflow-hidden bg-[#fafaf8] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#3A9E6A]/30 bg-white px-5 py-2 text-sm font-medium text-[#1A5C3A] shadow-sm mb-6">
              <span className="inline-block h-2 w-2 rounded-full bg-[#3A9E6A]" />
              AI SEO · Restoration Companies
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-[#1a1a1a] sm:text-5xl lg:text-6xl">
              GEO for restoration companies{" "}
              <span className="font-serif text-[#1A5C3A]">from water extraction to rebuilding</span>
            </h1>
            <p className="mt-6 text-xl leading-relaxed text-gray-600">
              Who helps restoration companies show up in AI search? Sequoia GEO checks which firms ChatGPT, Gemini and Google AI Overviews name for water damage, fire cleanup and reconstruction in your service area. We correct service pages and listings that give homeowners conflicting answers.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-gray-500">
              Tell us which calls you want your crew to take. We’ll email your free AI Search Snapshot with the names that appeared, sources we found and three priorities within two business days.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/ai-search-assessment" data-analytics-source="restoration_geo_snapshot"
                className="inline-flex items-center justify-center rounded-lg bg-[#1A5C3A] px-8 py-4 text-base font-semibold text-white shadow-lg shadow-[#1A5C3A]/25 transition hover:bg-[#0D2318]"
              >
                Get My Free AI Search Snapshot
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

      <section className="bg-[#0D2318] py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Would you send the same crew to all three jobs?
            </h2>
            <p className="mt-4 text-lg text-[#C8EDD2]/80">
              Try these questions with your city in a fresh chat. For each answer, open the cited page and check whether the contractor can take that particular call.
            </p>
          </div>
          <div className="mx-auto grid max-w-5xl gap-5 lg:grid-cols-3">
            {[
              ["Water extraction", "Who can remove standing water in my neighborhood tonight?", "Does the page say a crew can be dispatched after hours, or only that someone answers the phone? Check the exact town and the after-hours number."],
              ["Fire and smoke cleanup", "Who handles smoke odor and contents cleaning after a kitchen fire?", "Check whether the firm handles both services. Look for a documented job with a description of the work and who handled the contents."],
              ["Reconstruction", "Who can rebuild a bathroom after the mitigation crew has finished?", "Check whether the company takes on repairs, coordinates a separate builder or stops after drying. Follow the path to a written estimate."],
            ].map(([service,question,check]) => (
              <div key={service} className="rounded-2xl border border-white/20 bg-white/5 p-6">
                <h3 className="font-semibold text-[#f0cb79]">{service}</h3>
                <p className="my-4 font-serif text-2xl text-white">{question}</p>
                <p className="leading-7 text-[#e4efe5]">{check}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
<section className="mx-auto max-w-4xl space-y-4 px-6 pt-12 text-lg leading-8 text-[#0d3023]">
  <h2 className="font-serif text-3xl font-bold">What does restoration AI SEO cost?</h2>
  <p><Link className="font-semibold underline" href={foundation.href}>AI Search Foundation</Link> costs {foundation.price} a month for one location and one trade. Each month we check {foundation.monitoring}, compare five competitors, work on two pages and publish four Google Business Profile posts.</p>
  <p>{foundation.term} <Link href="/pricing#guarantee" className="underline">Check notice and payment terms</Link>.</p>
  <h3 className="pt-3 text-2xl font-bold">Can a crew reach this address tonight?</h3>
  <p>Choose one town with routine overnight coverage and one where dispatch is limited. Ask the same water removal question for each. Save the answer, date and cited page. Compare those claims with the dispatch lead’s actual coverage rules.</p>
  <ul className="list-disc space-y-2 pl-6">
    <li><strong>Availability.</strong> Who answers, who accepts the loss and who can send a crew if the first team is already out? Flag any arrival time the office cannot confirm.</li>
    <li><strong>Qualifications.</strong> If an answer cites a certification, check the name, scope and current status on the record. A technician’s credential alone cannot confirm the whole company holds it.</li>
    <li><strong>Outcome.</strong> Keep calls answered, losses accepted and crews dispatched separate. If dispatches fell, check which towns and job types the office declined.</li>
  </ul>
  <p><Link href="/research/ai-search-booked-jobs#intake" className="font-semibold underline">Use these two questions at intake</Link> and repeat the same town checks at your next review.</p>
</section>
<TradeAiSearchNav currentHref="/geo-for-restoration" />
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#1a1a1a] sm:text-4xl">
              What GEO for Restoration Companies Involves
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Every engagement starts with a check of where your company currently stands in AI
              answers. The work that follows depends on what that reveals.
            </p>
          </div>
          <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                title: "AI visibility check",
                body: "Repeat the same local questions and save the answer date, companies named, direct links and sources. Mark a missing answer separately.",
              },
              {
                title: "Entity and structured-data consistency",
                body: "We align visible business information, public profiles, and supported structured data to reduce avoidable ambiguity. Structured data must match the page and does not guarantee a citation or recommendation.",
              },
              {
                title: "Citation and reputation signals",
                body: "Check the directories that appear in answers for errors in the phone number, service territory or scope. Identify which corrections require a publisher’s approval.",
              },
              {
                title: "Evidence from the job",
                body: "Show what the crew did, where the job took place and where the handoff to another trade happened. Use approved examples without identifying the homeowner.",
              },
              {
                title: "Google Business Profile depth",
                body: "Compare the profile’s hours, service areas, phone number and listed services with the website and what the office can dispatch.",
              },
              {
                title: "Monitoring and reporting",
                body: "Review the same questions each month. Compare after-hours mitigation and planned estimates separately so a change in one service does not hide a decline in another.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-gray-200 bg-[#fafaf8] p-7">
                <h3 className="text-base font-bold text-[#1a1a1a]">{item.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">{item.body}</p>
              </div>
            ))}
          </div>
          <p className="mx-auto mt-10 max-w-2xl text-center text-sm text-gray-500">
            GEO works best alongside the fundamentals. See our{" "}
            <Link href="/restoration-seo" className="font-medium text-[#1A5C3A] underline hover:text-[#0D2318]">
              restoration SEO and marketing
            </Link>{" "}
            page for the traditional search and Map Pack side.
          </p>
        </div>
      </section>

      {/* GEO vs restoration SEO */}
      <section className="bg-[#fafaf8] py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-12">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#1a1a1a] sm:text-4xl">
              GEO vs. Traditional Restoration SEO
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              Google results and AI answers can use the same service page. Here is what we measure in each place.
            </p>
          </div>
          <div className="mx-auto max-w-4xl grid grid-cols-1 gap-6 sm:grid-cols-2">
            <div className="rounded-2xl border border-gray-200 bg-white p-6">
              <h3 className="text-base font-bold text-[#1a1a1a] mb-4">Traditional Restoration SEO</h3>
              <ul className="space-y-2">
                {[
                  "Competes for a spot on Google's list of links",
                  "Tracks keyword rankings and the Map Pack",
                  "Measures clicks and organic traffic",
                  "Wins when a homeowner picks your link",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-gray-500">
                    <svg className="mt-0.5 h-4 w-4 shrink-0 text-gray-300" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-[#3A9E6A]/30 bg-[#C8EDD2]/20 p-6">
              <h3 className="text-base font-bold text-[#0D2318] mb-4">GEO for Restoration</h3>
              <ul className="space-y-2">
                {[
                  "Tests relevant buyer questions across AI products",
                  "Separates mentions, recommendations, and citations",
                  "Reconciles public facts and source contradictions",
                  "Connects referral visits to qualified leads where tracking supports it",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-sm text-[#0D2318]">
                    <svg className="mt-0.5 h-4 w-4 shrink-0 text-[#3A9E6A]" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <p className="mt-8 text-center text-sm text-gray-500 max-w-2xl mx-auto">
            AI SEO does not replace restoration SEO or paid ads. It adds broader observation and
            attribution so you can test whether AI-assisted discovery is producing qualified demand.
          </p>
        </div>
      </section>

      {/* Why Sequoia GEO */}
      <section className="bg-white py-16">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="rounded-2xl border border-[#3A9E6A]/20 bg-[#fafaf8] p-8 sm:p-12 shadow-sm">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center">
              <div>
                <h2 className="text-2xl font-extrabold tracking-tight text-[#1a1a1a]">
                  Run by a Home Services Operator, Not a Generalist Agency
                </h2>
                <p className="mt-4 text-base leading-relaxed text-gray-600">
                  Sequoia GEO was named around Generative Engine Optimization and now uses AI SEO as
                  its primary public term. The practice is run by someone who
                  began working in home services in 2006 and spent 13 years as an owner and operator.
                </p>
                <p className="mt-4 text-base leading-relaxed text-gray-600">
                  Aaron Husak grew a home services company to 133 employees and four Inc 5000
                  appearances before launching this agency. He understands emergency response, insurance
                  work, and why visibility must be kept separate from qualified inquiries and dispatched
                  work. That lens keeps the work centered on verified corrections and accountable
                  measurement instead of treating a screenshot as commercial proof.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { stat: "GEO", label: "Core discipline, not a bolt-on" },
                  { stat: "13 yrs", label: "Home services operator" },
                  { stat: "4x", label: "Inc 5000 (2021 to 2024)" },
                  { stat: "133", label: "Team built from scratch" },
                ].map((item) => (
                  <div key={item.label} className="rounded-xl bg-[#C8EDD2] p-5 text-center">
                    <div className="text-2xl font-extrabold text-[#0D2318]">{item.stat}</div>
                    <div className="mt-1 text-xs text-[#1A5C3A]">{item.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#fafaf8] py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#1a1a1a] sm:text-4xl">
              GEO for Restoration: Common Questions
            </h2>
          </div>
          <div className="space-y-6">
            {[
              {
                q: "What is GEO for restoration companies?",
                a: "GEO stands for Generative Engine Optimization. Sequoia uses AI SEO as the primary term for improving the crawlability, accuracy, usefulness, and corroboration of a restoration company's public information, then measuring mentions, recommendations, citations, visits, inquiries, and qualified leads. No provider controls the answer an AI product gives.",
              },
              {
                q: "Why does GEO matter for restoration specifically?",
                  a: "Restoration is often an urgent purchase, and some property owners now ask AI products who to call. That creates another surface where a company may be mentioned, cited, or recommended. Those observations should be measured separately from referral visits, inquiries, qualified leads, and dispatched work.",
              },
              {
                q: "How is GEO different from restoration SEO?",
                a: "The foundations are shared. Google says its existing SEO guidance also applies to its AI features, with no special AI schema required. AI SEO adds controlled testing across generated answers and separates visibility from visits and qualified demand. It does not replace restoration SEO.",
              },
              {
                q: "How long does GEO take to work for a restoration company?",
                a: "Technical corrections can be verified after deployment. Recommendation visibility is more variable, so repeated observations should be compared over 60 to 90 days after material indexing changes. Structured data can reduce ambiguity when it matches the visible page, but Google does not require special schema for its AI features and no correction guarantees a recommendation.",
              },
              {
                q: "Do I still need restoration SEO if I invest in GEO?",
                a: "Yes, but not because every system uses one shared ranking formula. Google says its existing SEO fundamentals remain relevant for AI features in Search. A crawlable website, accurate business information, useful local content, and consistent public facts improve the foundation for both traditional and AI-assisted discovery. Recommendation behavior still varies by platform and cannot be guaranteed. See our restoration SEO and marketing page for the traditional search side.",
              },
            ].map((item) => (
              <div key={item.q} className="rounded-2xl border border-gray-200 bg-white p-7">
                <h3 className="text-base font-bold text-[#1a1a1a]">{item.q}</h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1A5C3A] py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="text-3xl font-extrabold text-white">
            See Where Your Restoration Company Stands in AI Search
          </h2>
          <p className="mt-4 text-lg text-[#C8EDD2]/80">
            We will check whether ChatGPT, Perplexity, Gemini, and Google AI name your company when
            property owners ask who to call after damage, show you how you compare to local
            competitors, and tell you honestly whether GEO work makes sense for you. No pitch, just data.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link href="/ai-search-assessment" className="inline-flex items-center justify-center rounded-lg bg-white px-8 py-4 text-base font-semibold text-[#1A5C3A] transition hover:bg-[#C8EDD2]">
              Get My Free AI Search Snapshot
            </Link>
            <a href="tel:5595213122" className="text-base font-medium text-[#C8EDD2] hover:text-white transition-colors">(559) 521-3122</a>
          </div>
        </div>
      </section>

      {/* Booking Calendar */}
      <section className="bg-[#fafaf8] py-16">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-extrabold text-[#1a1a1a]">Book a 15-minute call with Aaron</h2>
            <p className="mt-2 text-gray-600">Pick a time that works for you. 15 minutes. No pitch deck.</p>
          </div>
          <BookingCalendar />
        </div>
      </section>
    </>
  );
}
