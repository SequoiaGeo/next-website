import PageUpdate from "@/components/PageUpdate";
import AgencyGuides from "@/components/AgencyGuides";
import Link from "next/link";
import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import FaqJsonLd from "@/components/FaqJsonLd";

export const metadata: Metadata = {
  other: { "dcterms.modified": "2026-12-21" },
  title: "AI SEO Agencies for Home Services | 2026 Guide",
  description:
    "Compare ten AI SEO and GEO agencies using public services, home-services fit, measurement approach, operating model, and buyer questions.",
  alternates: {
    canonical: "https://www.sequoiageo.com/best-ai-seo-agencies-home-services",
  },
};

import AgencyTable from "@/components/AgencyTable";

const criteria = [
  ["Home-services context", "Can the agency distinguish local licenses, service areas, emergency work, reviews, dispatch reality, and the way homeowners choose providers?"],
  ["Evidence standard", "Does reporting preserve the difference between a mention, recommendation, citation, visit, inquiry, qualified lead, and job?"],
  ["SEO foundation", "Can the provider address crawling, indexing, content, internal links, local identity, and conversion issues without inventing a separate technical system for AI?"],
  ["Question design", "Are prompts tied to real buyer decisions and frozen before observations, or selected after favorable answers appear?"],
  ["Public-source work", "Will the agency correct conflicting websites, profiles, official records, directories, and third-party descriptions where legitimate correction is possible?"],
  ["Execution ownership", "Who completes the research, corrections, writing, technical changes, reporting, and client communication?"],
  ["Commercial transparency", "Are scope, starting price, initial term, exclusions, dependencies, and cancellation terms visible before the sales call?"],
  ["Claims discipline", "Will the agency explain uncertainty and refuse to turn AI visibility into an unsupported promise of leads or jobs?"],
];

const faqs = [
  {
    question: "Is this a ranking of the best AI SEO agencies?",
    answer:
      "No. It is a comparison of ten providers with visible AI SEO or GEO positioning that a home service company may encounter. The list is not exhaustive, and no composite score is presented as objective truth.",
  },
  {
    question: "Why is Sequoia GEO included on a page Sequoia publishes?",
    answer:
      "A buyer searching for an AI SEO agency may reasonably consider Sequoia alongside other providers. That creates a conflict, so it is disclosed. Readers should verify Sequoia's public claims, references, availability, and fit independently.",
  },
  {
    question: "Does an AI SEO agency replace a traditional SEO agency?",
    answer:
      "Not automatically. AI Search depends heavily on the same crawlability, useful content, accurate business information, authority, and user experience that support conventional SEO. The right operating model depends on who can verify and execute the complete work without creating conflicting ownership.",
  },
  {
    question: "What proof should a home service company request?",
    answer:
      "Ask for the frozen question set, dated observations, source records, correction log, measurement definitions, implementation examples, client references where permission exists, and a clear explanation of which results remain unverified.",
  },
];

export default function BestAiSeoAgenciesHomeServicesPage() {
  return (
    <div className="min-h-screen bg-[#fafaf8]">
      <PageUpdate modified="2026-12-21" path="/best-ai-seo-agencies-home-services" />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://www.sequoiageo.com/" },
          {
            name: "AI SEO Agencies for Home Services",
            url: "https://www.sequoiageo.com/best-ai-seo-agencies-home-services",
          },
        ]}
      />
      <FaqJsonLd faqs={faqs} />

      <section className="bg-[#0D2318] py-20 sm:py-28">
        <div className="mx-auto max-w-5xl px-6 text-center lg:px-8">
          <p className="section-overline on-dark mb-4 text-[#3A9E6A]">Independent Verification Encouraged</p>
          <h1 className="font-serif text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
            AI SEO agencies for home services: ten providers to compare
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-lg leading-relaxed text-[#C8EDD2]/80">
            There is no universal best agency. The right choice depends on the business, market,
            technical condition, evidence gap, execution needs, and people who will actually do the work.
            This guide compares publicly stated positioning and gives you questions to verify before hiring.
          </p>
          <p className="mx-auto mt-6 max-w-3xl rounded-xl border border-amber-300/25 bg-amber-300/10 p-4 text-sm leading-relaxed text-amber-100">
            Disclosure: Sequoia GEO publishes this page and is included in the comparison. No provider
            paid for inclusion. The providers are not assigned a universal score or rank. Public service
            information for the original six was reviewed August 30, 2026. We added Hook, RYNO, CI Web Group and Scorpion on December 16 after checking their public materials. Confirm terms directly.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12 text-[#0D2318]">
        <h2 className="text-3xl font-bold">Compare the scope before asking for a quote</h2>
        <p className="my-5">The first four appeared frequently in our <Link href="/research/chatgpt-home-service-agencies" className="underline">study of 60 ChatGPT answers</Link>. Frequency tells you who came up. It cannot tell you who will do good work for your company.</p>
        <AgencyTable keys={["hook","ryno","ci","scorpion","sage","ipull","bloom","thrive","webfx","sequoia"]} />
        <p className="mt-5">Ask for separate prices for monitoring, website changes, local SEO and ongoing management. <Link href="/pricing" className="underline">Compare Sequoia’s current scope and terms</Link> with each written quote.</p>
        <div className="mt-8 grid gap-6 sm:grid-cols-2">
          <article><h3 className="text-xl font-bold">Hiring for HVAC</h3><p className="my-3">Ask to see an emergency repair search and a planned replacement search in the same zip code. Which pages did the answers cite?</p><Link href="/ai-seo-for-hvac" className="underline">Review HVAC examples</Link></article>
          <article><h3 className="text-xl font-bold">Hiring for plumbing</h3><p className="my-3">Ask how the agency verifies after-hours coverage and separates a drain call from a replacement estimate.</p><Link href="/geo-for-plumbers" className="underline">Review plumbing examples</Link></article>
        </div>
      </section>
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="section-overline mb-4">How To Compare</p>
            <h2 className="text-3xl font-extrabold text-[#0D2318] sm:text-4xl">Eight questions matter more than a badge.</h2>
            <p className="mt-5 text-lg leading-relaxed text-gray-600">
              A strong evaluation asks what the agency can verify, who will execute the work, and how
              the reporting connects visibility to a real business outcome without skipping stages.
            </p>
          </div>
          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {criteria.map(([title, body], index) => (
              <article key={title} className="rounded-2xl border border-gray-200 bg-[#fafaf8] p-7">
                <p className="text-sm font-black text-[#1A5C3A]">0{index + 1}</p>
                <h3 className="mt-2 text-lg font-bold text-[#0D2318]">{title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">{body}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0D2318] py-20 sm:py-24">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-2">
            <div>
              <p className="section-overline on-dark mb-4 text-[#3A9E6A]">Red Flags</p>
              <h2 className="text-3xl font-extrabold text-white">Claims that deserve another question</h2>
              <ul className="mt-8 space-y-4 text-sm leading-relaxed text-[#C8EDD2]/75">
                <li>Guaranteed recommendations, permanent AI rankings, or guaranteed citation volume</li>
                <li>A proprietary score with no visible question set, source record, or coding rule</li>
                <li>Special schema presented as a direct command to an AI system</li>
                <li>Platform impressions or citations reported as customers</li>
                <li>Generic content production with no public-source correction or independent corroboration</li>
                <li>No explanation of who owns implementation after the diagnostic is delivered</li>
              </ul>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
              <p className="section-overline on-dark mb-4 text-[#3A9E6A]">Sequoia&rsquo;s Standard</p>
              <h2 className="text-2xl font-extrabold text-white">Verify the problem before selling the correction.</h2>
              <p className="mt-5 text-sm leading-relaxed text-[#C8EDD2]/75">
                The AI Search Snapshot is free. The optional $750 Owner Review includes a written plan. Check the work and its limits in our <Link href="/case-studies" className="underline">client case studies</Link>.
              </p>
              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link href="/ai-search-assessment" className="rounded-lg bg-white px-6 py-3 text-center font-semibold text-[#1A5C3A]">
                  Get my free Snapshot
                </Link>
                <Link href="/pricing" className="rounded-lg border border-white/20 px-6 py-3 text-center font-semibold text-white">
                  See pricing
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      <AgencyGuides />
      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <p className="section-overline mb-4 text-center">Questions</p>
          <h2 className="text-center text-3xl font-extrabold text-[#0D2318]">Before choosing an AI SEO agency</h2>
          <div className="mt-10 space-y-4">
            {faqs.map((faq) => (
              <details key={faq.question} className="rounded-xl border border-gray-200 bg-[#fafaf8] p-6">
                <summary className="cursor-pointer font-bold text-[#0D2318]">{faq.question}</summary>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">{faq.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
