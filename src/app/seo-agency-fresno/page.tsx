import Link from "next/link";
import BookingCalendar from "@/components/BookingCalendar";
import type { Metadata } from "next";
const localQuestions = [
  {
    "q": "What does a Fresno SEO agency do for a contractor?",
    "a": "We check which services people can find on Google, whether the hours and coverage match your dispatch area, and how a caller reaches the right team. Then we check what AI assistants can verify from those same sources."
  },
  {
    "q": "What makes Sequoia GEO different?",
    "a": "Aaron Husak ran Balanced Comfort for 13 years. If your repair schedule is full and you need installation work, he starts with replacement searches and the path to an estimate."
  },
  {
    "q": "How much does SEO cost for a Fresno business?",
    "a": "Our AI Search Foundation plan costs $1,799 a month for one trade and one location. Core starts at $4,500 a month and includes Local Services Ads management for one location. Advertising spend is separate."
  },
  {
    "q": "How long does it take to rank in Fresno search results?",
    "a": "We can verify a corrected page or phone link once it goes live. Google rankings and AI answers can take longer to change. We repeat the same searches and check qualified inquiries and booked jobs when records are available. No ranking or deadline is guaranteed."
  },
  {
    "q": "Can you work with my existing marketing agency?",
    "a": "Yes. The free Snapshot gives you three priorities. If you want a written plan for your current team, the one-time Owner Review costs $750. Agree up front who will make each change and who will verify it."
  },
  {
    "q": "Where is Sequoia GEO based?",
    "a": "We are based in Sanger, California, and work with contractors in Fresno and across the United States. Consultations are by appointment."
  }
];
export const metadata: Metadata = {
  title: "Contractor SEO in Fresno | Google Maps & AI Search",
  description:
    "Fresno contractor SEO and AI search for HVAC and plumbing companies. See how homeowners find you on Google Maps and ChatGPT. Get a free AI Search Snapshot.",
  alternates: {
    canonical: "https://www.sequoiageo.com/seo-agency-fresno",
  },
};

export default function SeoAgencyFresnoPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "LocalBusiness",
            "name": "Sequoia GEO",
            "description":
              "Fresno contractor SEO and AI search for HVAC and plumbing companies. See how homeowners find you on Google Maps and ChatGPT. Get a free AI Search Snapshot.",
            "url": "https://www.sequoiageo.com",
            "telephone": "+15595213122",
            "address": {
              "@type": "PostalAddress",
              "streetAddress": "9617 East Olive Avenue", "postalCode": "93657", "addressLocality": "Sanger",
              "addressRegion": "CA",
              "addressCountry": "US",
            },
            "areaServed": { "@type": "City", "name": "Fresno" },
            "founder": { "@type": "Person", "name": "Aaron Husak" },
            "sameAs": ["https://www.sequoiageo.com"],
          }),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "FAQPage",
            "mainEntity": localQuestions.map(({q,a}) => ({
              "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a }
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
              Fresno, California · HVAC and plumbing
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-[#1a1a1a] sm:text-5xl lg:text-6xl">
              Contractor SEO in Fresno for{" "}
              <span className="font-serif text-[#1A5C3A]">Google Maps and AI search</span>
            </h1>
            <p className="mt-6 text-xl leading-relaxed text-gray-600">
              A Fresno homeowner with no cooling needs a repair today. A homeowner with a replacement quote wants a second opinion. Which one can find your shop?
            </p>
            <p className="mt-4 text-lg leading-relaxed text-gray-500">
              Aaron Husak ran Balanced Comfort in Fresno for 13 years. He checks how your business appears in Google, ChatGPT and Gemini for the jobs your crews want. Get three priorities by email within two business days.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="/ai-search-assessment#assessment-form" data-analytics-source="fresno_contractor_snapshot"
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

      <div className="mx-auto max-w-4xl px-6 py-6 text-center text-[#14502f]">
        <Link href="/research/sample-snapshot" className="font-semibold underline">Preview the five-question sample</Link>
        <span className="mx-3" aria-hidden="true">·</span>
        <Link href="/local-seo-fresno#map-evidence" className="font-semibold underline">See our Fresno map check</Link>
      </div>
      <section className="bg-[#0D2318] py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              What can a homeowner verify before calling?
            </h2>
            <p className="mt-4 text-lg text-[#C8EDD2]/80">
              We checked two Fresno service pages on December 20, 2026. One homeowner needs dispatch today. The other needs a way to share a quote. The public pages show the next step. Only the contractor’s records can confirm a booking.
            </p>
          </div>
          <div className="mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-2">
            {[
              {title: "Who can repair my AC in Fresno today?", body: "Vessel AC & Heating describes same-day service on its Fresno repair page. Check whether a caller can reach dispatch and confirm an opening before assuming a technician is available.", url: "https://vesselairheating.com/ac-repair-fresno/", label: "See the repair page"},
              {title: "Who can review my AC replacement quote?", body: "Roo’s invites homeowners to upload an existing quote for a second opinion. Someone comparing systems can see which document to send and what the technician will review.", url: "https://roosheatingandair.com/2nd-opinion", label: "See the quote review page"},
            ].map((item) => (
              <div key={item.title} className="rounded-2xl border border-white/10 bg-white/5 p-6">
                <h3 className="text-xl font-bold text-[#f0cb79]">{item.title}</h3>
                <p className="mt-3 leading-7 text-white">{item.body}</p>
                <a href={item.url} className="mt-4 inline-block font-semibold text-[#c8edd2] underline">{item.label}</a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Services hub */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#1a1a1a] sm:text-4xl">
              What a Fresno SEO Agency Should Cover
            </h2>
            <p className="mt-4 text-lg text-gray-600">
              SEO is the core, but it works best when paid search and your website pull in the same
              direction. Here is how the pieces fit, and where to go deeper on each.
            </p>
          </div>
          <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-8 sm:grid-cols-2">
            {[
              {
                title: "Local SEO and Google Business Profile",
                body: "Map Pack visibility, citation building, on-page optimization, and the local signals that decide which businesses Google shows in Fresno.",
                href: "/local-seo-fresno",
                cta: "Fresno local SEO",
              },
              {
                title: "Google Ads management",
                body: "Paid search that captures demand now, with budget controls and conversion tracking so you are not paying for clicks that never book.",
                href: "/google-ads-fresno",
                cta: "Fresno Google Ads",
              },
              {
                title: "Web Design Built to Rank",
                body: "A fast, conversion-focused website with SEO built in from the start. Most Fresno sites are built for looks, not for search or booked jobs.",
                href: "/web-design-fresno",
                cta: "Fresno web design",
              },
              {
                title: "AI search for home services",
                body: "Compare the contractors recommended for repairs with those recommended for planned work and see which sources the answers cite.",
                href: "/ai-search-for-home-services",
                cta: "AI search",
              },
            ].map((item) => (
              <div key={item.cta} className="flex flex-col rounded-2xl border border-gray-200 bg-[#fafaf8] p-7">
                <h3
                  className="text-lg font-bold text-[#1a1a1a]"
                  dangerouslySetInnerHTML={{ __html: item.title }}
                />
                <p
                  className="mt-3 flex-1 text-sm leading-relaxed text-gray-600"
                  dangerouslySetInnerHTML={{ __html: item.body }}
                />
                <Link
                  href={item.href}
                  className="mt-5 inline-flex items-center text-sm font-semibold text-[#1A5C3A] hover:text-[#0D2318]"
                >
                  Explore {item.cta}
                  <svg className="ml-1.5 h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why hire a Fresno SEO agency */}
      <section className="bg-[#fafaf8] px-6 py-12">
        <div className="mx-auto max-w-3xl space-y-4 text-lg leading-8 text-[#0d3023]">
          <h2 className="font-serif text-3xl font-bold">What does AI SEO look like in Fresno?</h2>
          <p>Pick a job your team wants to book in the next two weeks. Ask the same question in a fresh chat on three dates. Record who gets named, whose page gets linked and which sources support the answer. If the wrong branch or hours appear, check the source before editing your site.</p>
          <p>For one trade and location, <Link className="font-semibold underline" href="/pricing#foundation">AI Search Foundation costs $1,799 per month</Link>. We check 25 fixed homeowner questions on ChatGPT, Gemini and Google AI Overviews, work on two pages and publish four Google Business Profile posts each month.</p>
          <Link className="inline-block font-semibold underline" href="/research/ai-search-booked-jobs#servicetitan">See how to check whether a call became a booked job</Link>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#1a1a1a] sm:text-4xl text-center mb-12">
              Fresno SEO Agency: Common Questions
            </h2>
            <div className="space-y-8">
              {localQuestions.map((item) => (
                <div key={item.q} className="border-b border-gray-200 pb-8">
                  <h3 className="text-base font-bold text-[#1a1a1a] mb-3">{item.q}</h3>
                  <p className="text-sm leading-relaxed text-gray-600">{item.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#0D2318] py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
              Find Out Where You Stand in Fresno Search
            </h2>
            <p className="mt-4 text-lg text-[#C8EDD2]/80">
              Book a free 15-minute strategy call. We will look at your current Google visibility,
              find the highest-leverage gaps, and tell you exactly what it would take to outrank
              your top Fresno competitors.
            </p>
            <p className="mt-3 text-base text-[#C8EDD2]/60">
              No pitch deck. No obligation. Just a straight read on your situation from someone who
              spent 13 years marketing a local Fresno business.
            </p>
            <div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <Link
                href="#fresno-call"
                className="inline-flex items-center justify-center rounded-lg bg-[#3A9E6A] px-8 py-4 text-base font-semibold text-white shadow-lg transition hover:bg-[#2d7a52]"
              >
                Book a 15-minute call with Aaron
                <svg className="ml-2 h-5 w-5" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
              <a href="tel:5595213122" className="text-base font-medium text-[#C8EDD2] hover:text-white transition-colors">
                (559) 521-3122
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Booking Calendar */}
      <section className="bg-[#fafaf8] py-16">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 id="fresno-call" className="scroll-mt-28 text-2xl font-extrabold text-[#1a1a1a]">Schedule Your Free Fresno SEO Call</h2>
            <p className="mt-2 text-gray-600">Pick a time that works for you. 15 minutes. No pitch deck.</p>
          </div>
          <BookingCalendar />
        </div>
      </section>
    </>
  );
}
