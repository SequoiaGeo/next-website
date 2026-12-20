import Link from "next/link";
import type { Metadata } from "next";
import YouTubeFacade from "@/components/YouTubeFacade";

export const metadata: Metadata = {
  other: { "dcterms.modified": "2026-12-20" },
  title: "KABAM Plumbing Case Study | Sequoia GEO",
  description:
    "What KABAM Plumbing Services reported about weekly calls and what Google measured in Sun City Center, Florida.",
  alternates: {
    canonical: "https://www.sequoiageo.com/case-studies/kabam-plumbing",
  },
};

const articleJsonLd = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline:
    "KABAM Plumbing Services",
  description:
    "What KABAM Plumbing Services reported about weekly calls and what Google measured in Sun City Center, Florida.",
  author: {
    "@type": "Person",
    "@id": "https://www.sequoiageo.com/#aaron-husak",
    name: "Aaron Husak",
  },
  publisher: {
    "@id": "https://www.sequoiageo.com/#organization",
  },
  datePublished: "2026-07-08",
  dateModified: "2026-12-20",
  mainEntityOfPage: "https://www.sequoiageo.com/case-studies/kabam-plumbing",
};

const stats = [
  { value: "10 to 12", label: "Weekly calls before, owner estimate" },
  { value: "15 to 20", label: "Weekly calls later, owner estimate" },
  { value: "116", label: "Profile call-button clicks over six months" },
  { value: "5.0", label: "154 Google reviews · July 8, 2026" },
];

export default function KabamPlumbingCaseStudy() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />

      {/* Nav strip */}
      <div className="bg-white border-b border-gray-100">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-4">
          <Link
            href="/case-studies"
            className="inline-flex items-center gap-2 text-sm font-medium text-[#1A5C3A] hover:text-[#0D2318] transition-colors"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M19 12H5M12 5l-7 7 7 7" />
            </svg>
            Back to Case Studies
          </Link>
        </div>
      </div>

      {/* Hero */}
      <section className="bg-[#0D2318] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="section-overline on-dark mb-4">Client Case Study</p>
            <h1 className="font-serif text-4xl font-extrabold tracking-tight text-white sm:text-5xl">
              KABAM Plumbing Services
            </h1>
            <p className="mt-6 text-xl leading-relaxed text-[#C8EDD2]/80">
              Owner Michael Bissett reported more weekly calls. Here’s how we checked what the website, Google profile and customer reviews could tell us about that change.
            </p>
            <p className="mt-4 text-sm text-[#C8EDD2]/60">
              By Aaron Husak · Published July 8, 2026 · Updated December 20, 2026
            </p>
          </div>

          {/* Stats */}
          <div className="mx-auto mt-14 grid max-w-4xl grid-cols-2 gap-4 sm:grid-cols-4">
            {stats.map((item) => (
              <div
                key={item.label}
                className="rounded-xl border border-white/10 bg-white/5 p-5 text-center"
              >
                <div className="text-2xl font-extrabold text-[#C8EDD2]">{item.value}</div>
                <div className="mt-1 text-xs text-[#C8EDD2]/70 leading-snug">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>


      <article className="mx-auto max-w-3xl space-y-8 px-6 py-12 text-lg leading-8 text-[#0d3023]">
        <section>
          <h2 className="mb-3 font-serif text-3xl font-bold">Did the phone ring more often?</h2>
          <p>In May 2026, owner Michael Bissett told us he had gone from roughly 10 to 12 calls a week to 15 to 20. That’s his estimate across the business. We don’t have a call log that separates new inquiries from repeat calls over those weeks.</p>
        </section>
        <section>
          <h2 className="mb-3 font-serif text-3xl font-bold">What we changed in Sun City Center</h2>
          <p>We rebuilt KABAM’s site around the work the team handles in Sun City Center, Apollo Beach, Wimauma and Riverview. We updated Google Business Profile services and categories, worked on review responses and corrected duplicate form tracking. One request should count once, even if a tracking event fires twice.</p>
        </section>
        <section>
          <h2 className="mb-3 font-serif text-3xl font-bold">Three records answer three different questions</h2>
          <dl className="divide-y divide-[#c5d5c8] rounded-2xl border border-[#c5d5c8] bg-[#faf9f4] px-5">
            {[
              ["Did people try to reach the shop?", "We counted 116 Google Business Profile call-button clicks over the six months through May 2026. A tap can stop before the phone rings. This figure does not establish completed calls, unique callers, qualified leads, or jobs booked."],
              ["Did more people leave reviews?", "We counted 141 Google reviews in May and 154 on July 8, 2026. The July rating was 5.0. Reviews may come from earlier jobs."],
              ["Did the website appear in search?", "The trailing-quarter Google Search Console totals were about 16,900 impressions on May 31 and 18,800 on June 25, 2026. The windows overlap. Those counts measure appearances in search results."],
            ].map(([q,a])=><div className="py-5" key={q}><dt className="font-bold">{q}</dt><dd className="mt-1">{a}</dd></div>)}
          </dl>
        </section>
        <p>We can’t add profile clicks to Mike’s estimate or credit the change to AI search. To count qualified leads and jobs booked, we’d match each distinct plumbing request to its call record and appointment.</p>
      </article>
      {/* Mike's video */}
      <section className="bg-[#1a1a1a] py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-10">
            <p className="section-overline mb-4 text-[#C8EDD2]">In His Words</p>
            <h2 className="font-serif text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Mike, on working with us.
            </h2>
            <p className="mt-4 text-base text-gray-400">
              Michael Bissett describes weekly calls and hiring in his May 2026 interview.
            </p>
          </div>
          <div className="mx-auto max-w-sm">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-6 sm:p-8">
              <div className="mx-auto w-full max-w-[280px]">
                <div
                  className="relative w-full overflow-hidden rounded-xl bg-black shadow-2xl"
                  style={{ paddingBottom: "177.78%" }}
                >
                  <YouTubeFacade
                    videoId="IpbCaelX2jo"
                    title="Michael Bissett of KABAM Plumbing on working with Sequoia GEO"
                    isShort
                  />
                </div>
              </div>
              <footer className="mt-6 border-t border-white/10 pt-5 text-center">
                <p className="text-sm font-semibold text-white">Michael Bissett</p>
                <p className="text-base text-gray-300">Owner, KABAM Plumbing Services</p>
                <p className="text-base text-gray-300">Sun City Center, FL</p>
              </footer>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-white px-6 py-12 text-[#0d3023]">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-serif text-3xl font-bold">What would you check in your market?</h2>
          <p className="my-4 text-lg leading-8">Compare an urgent drain call with a planned water heater installation. Does the same plumber come up for both? See <Link className="underline" href="/geo-for-plumbers">how we check plumbing recommendations</Link> or read <Link className="underline" href="/research/car-and-air">a measured AI comparison in another trade</Link>.</p>
        </div>
      </section>
      {/* Attribution + CTA */}
      <section className="bg-[#0D2318] py-20">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-serif text-3xl font-extrabold text-white">
            Who gets recommended for plumbing in your city?
          </h2>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link
              href="/ai-search-assessment"
              className="inline-flex items-center justify-center rounded-lg bg-[#3A9E6A] px-8 py-4 text-base font-semibold text-[#0D2318] transition hover:bg-[#6FCF97]"
            >
              Get my free AI Search Snapshot
            </Link>
          </div>
          <p className="mt-10 text-base leading-relaxed text-[#C8EDD2]">
            Review count and rating verified on the live Google Business Profile July 8, 2026.
            Call figures from the client&rsquo;s Business Profile performance panel through May
            2026. Search figures from his Google Search Console, pulled May 31 and June 25,
            2026. We publish clients&rsquo; real numbers, with their permission, or we do not
            publish at all.
          </p>
        </div>
      </section>
    </>
  );
}
