import { foundation } from "@/data/ai-scope";
import JobSourceCheck from "@/components/JobSourceCheck";
import FieldExpert from "@/components/FieldExpert";
import Link from "next/link";
import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import FaqJsonLd from "@/components/FaqJsonLd";
import ServiceJsonLd from "@/components/ServiceJsonLd";
import TradeAiSearchNav from "@/components/TradeAiSearchNav";

export const metadata: Metadata = {
  title: "AI SEO for HVAC Companies | AI Search Visibility",
  description:
    "Evidence-first AI SEO for HVAC companies. Improve crawlability, entity clarity, service evidence, and measurement across conventional and AI-assisted search.",
  alternates: { canonical: "https://www.sequoiageo.com/ai-seo-for-hvac" },
};

const faqs = [
  {
    question: "What is AI SEO for HVAC companies?",
    answer:
      "AI SEO applies established SEO foundations to the questions customers ask in AI-assisted search. For an HVAC company, that includes crawl access, accurate services and service areas, consistent business facts, first-hand expertise, independent corroboration, and repeated observation of whether the business is mentioned, cited, or recommended. No provider controls the answer an AI product gives.",
  },
  {
    question: "Is AI SEO different from HVAC SEO?",
    answer:
      "It is an extension of HVAC SEO, not a replacement. The website still needs to be crawlable, useful, technically sound, and locally relevant. AI SEO adds source reconciliation and controlled observation of generated answers, while measuring citations, recommendations, referral visits, inquiries, and qualified leads separately.",
  },
  {
    question: "What makes HVAC difficult for AI search systems to interpret?",
    answer:
      "HVAC companies often have overlapping service, installation, emergency, maintenance, equipment, rebate, and geographic information. Dealer claims, licenses, locations, acquisitions, and service areas may also conflict across the public web. The work begins by determining which facts are current and which sources support them.",
  },
  {
    question: "How does Sequoia measure HVAC AI search visibility?",
    answer:
      "Sequoia freezes a relevant question set, records the platform, date, geography, answer, sources, and repeated observations, then separates mentions, recommendations, citations, referral visits, inquiries, and qualified leads. A screenshot is an observation, not proof of stable visibility or business impact.",
  },
];

const workAreas = [
  {
    title: "Retrieval and crawl access",
    body: "Confirm that the pages explaining services, equipment, locations, and expertise can be crawled and indexed through ordinary search infrastructure.",
  },
  {
    title: "Business and service clarity",
    body: "Reconcile company names, locations, licenses, service areas, hours, equipment types, financing, and emergency availability across owned and third-party sources.",
  },
  {
    title: "First-hand HVAC evidence",
    body: "Publish useful explanations grounded in real field experience, including diagnostic process, equipment decisions, maintenance questions, rebates, and homeowner expectations.",
  },
  {
    title: "Independent corroboration",
    body: "Compare the website with public profiles, reviews, manufacturer records, association listings, local coverage, and other sources that may confirm or contradict the business.",
  },
  {
    title: "Controlled answer observation",
    body: "Test a frozen set of customer and buyer questions repeatedly, while recording the visible product, geography, answer, cited sources, and limitations.",
  },
  {
    title: "Qualified-demand measurement",
    body: "Keep AI referrals, inquiries, qualification, meetings, and jobs booked separate so attention is not reported as a business result.",
  },
];

export default function AiSeoForHvacPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://www.sequoiageo.com/" },
          { name: "AI SEO", url: "https://www.sequoiageo.com/geo-agency" },
          { name: "AI SEO for HVAC", url: "https://www.sequoiageo.com/ai-seo-for-hvac" },
        ]}
      />
      <ServiceJsonLd
        serviceType="AI SEO for HVAC Companies"
        description="Evidence-first AI SEO for HVAC companies, built on crawlability, accurate public business information, first-hand evidence, independent corroboration, and staged measurement."
        url="https://www.sequoiageo.com/ai-seo-for-hvac"
      />
      <FaqJsonLd faqs={faqs} />

      <section className="bg-[#fafaf8] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#1A5C3A]">
              AI SEO for HVAC companies
            </p>
            <h1 className="mt-4 text-4xl font-extrabold tracking-tight text-[#1a1a1a] sm:text-5xl lg:text-6xl">
              AI SEO for HVAC companies
            </h1>
            <p className="mx-auto mt-6 max-w-3xl text-xl leading-relaxed text-gray-700">Who would you call for an AC repair tonight in Phoenix? Who would you ask for a second opinion on a heat pump replacement? We check each job separately so you can see which recommendations match your open installation slots.</p>
          <FieldExpert job="heat pump installations" />
          <div className="mx-auto max-w-3xl rounded-2xl border border-[#bed3c5] bg-white p-5 text-left text-[#0d3023] sm:p-7">
            <h2 className="font-serif text-2xl font-bold">What does AI search visibility cost for HVAC?</h2>
            <p className="my-3">Our <Link className="font-semibold underline" href={foundation.href}>Foundation plan</Link> costs {foundation.price} per month for one trade and location. Each month we check {foundation.monitoring}, work on two pages and publish four Google Business Profile posts.</p>
            <p className="text-base">Comparing answer engine optimization (AEO) or generative engine optimization (GEO) services? {foundation.term} <Link className="underline" href="/pricing#guarantee">Read the terms</Link>.</p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-3 font-semibold underline"><Link href="/podcast/episode-2#field-test">Try the Phoenix HVAC test</Link><Link href="/agency-guides/hvac-ai-search">Compare HVAC agencies</Link></div>
          </div>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link
                href="/ai-search-assessment"
                className="inline-flex items-center justify-center rounded-lg bg-[#1A5C3A] px-8 py-4 text-base font-semibold text-white transition hover:bg-[#0D2318]"
              >
                Request a Free AI Search Snapshot
              </Link>
              <Link
                href="/ai-search-methodology"
                className="inline-flex items-center justify-center rounded-lg border border-[#1A5C3A]/30 bg-white px-8 py-4 text-base font-semibold text-[#1A5C3A] transition hover:border-[#1A5C3A]"
              >
                See How We Measure It
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-4xl px-5 py-10 text-[#0D2318]">
        <h2 id="hvac-audit" className="scroll-mt-28 text-3xl font-bold">What should an HVAC SEO audit tell you?</h2>
        <p className="mt-4 text-lg leading-8">Pick one job, such as a heat pump replacement. Ask for the exact local search, the page a homeowner lands on, the sources an AI answer cites and the route to request an estimate. Then check whether the office booked it. A search screenshot can only answer part of that question.</p>
        <p className="my-4 leading-7">The free Snapshot checks 10 to 20 local questions and gives you three priorities by email within two business days. For a written plan your existing agency can implement, the Owner Review is $750. <Link href="/research/sample-snapshot" className="font-semibold underline">See a five-question sample</Link> or <Link href="/how-much-does-seo-cost-for-contractors#hvac" className="font-semibold underline">compare ongoing fees</Link>.</p>
        <h3 className="mt-8 text-2xl font-bold">How we check local HVAC recommendations</h3>
        <p className="my-4">We compare who appears for each job in your city and open the cited pages. Before you sign, compare the work for a <Link className="font-semibold underline" href="/agency-guides/hvac-ai-search#five-truck-shop">five-truck shop without a marketing manager</Link> and a <Link className="font-semibold underline" href="/blog/fifty-truck-hvac-agency-scope">50-truck shop with one dispatch office</Link>.</p>
        <p className="my-4">Try asking for an AC repair company, then add “with upfront pricing and good reviews.” In our <Link className="underline" href="/research/ai-search-booked-jobs#questions">14-day San Antonio test</Link>, a shop appeared eight times on the broader question and zero times on the more specific one. Check the sources before changing anything. If the service page leaves the diagnostic fee unclear, publish the actual fee and credit policy, then repeat both questions. The test alone cannot explain the omission.</p>
        <table className="w-full table-fixed text-left text-base">
          <thead className="bg-[#0D2318] text-white"><tr><th scope="col" className="p-3">Homeowner question</th><th scope="col" className="p-3">What we verify</th></tr></thead>
          <tbody>{[["Who can repair my AC today?", "Dispatch hours, repair coverage and the number customers reach."], ["Who installs heat pumps near me?", "Local installation examples, equipment experience and the estimate request page."]].map(([q,v])=><tr key={q} className="border-b border-gray-300 align-top"><th scope="row" className="p-3">{q}</th><td className="p-3">{v}</td></tr>)}</tbody>
        </table>
        <div className="mt-5 flex flex-wrap gap-5 font-semibold underline underline-offset-4">
          <Link href="/best-ai-seo-agencies-home-services">Compare AI search agencies</Link>
          <Link href="/pricing">Check the scope and pricing</Link>
          <Link href="/research/chatgpt-home-service-agencies">Explore our ChatGPT study</Link>
        </div>
        <h3 className="mt-7 text-xl font-bold">Which agency fits 50 trucks at one location?</h3>
        <p className="my-4">Give each finalist a ZIP code where you run service calls but rarely sell replacements. Ask for dated ChatGPT and Google AI answers for both jobs. A directory entry for AC repair tells you little about heat pump installation. Ask the agency to open the cited page and point to the equipment, service area and estimate process.</p>
        <p className="my-4">If that proof is missing, ask which installation they would document first. Then have dispatch and your comfort advisor compare requests, estimates held and jobs sold in that ZIP code before and after the change. Keep the date range and job type consistent.</p>
          <JobSourceCheck trade="hvac" />
      </section>
      <TradeAiSearchNav currentHref="/ai-seo-for-hvac" />

      <section className="bg-white py-20 sm:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#1A5C3A]">Why HVAC is different</p>
            <h2 className="mt-3 text-3xl font-extrabold text-[#1a1a1a] sm:text-4xl">
              One company can represent dozens of services, systems, brands, and customer situations
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-gray-600">
              Emergency repair, replacement, heat pumps, indoor air quality, maintenance, rebates, and
              commercial work create different questions. AI systems also encounter changing service
              areas, manufacturer claims, licenses, locations, and reviews across many sources.
            </p>
<p className="mt-5 leading-relaxed">Our guide explains how to <Link href="/blog/get-business-mentioned-ai-search-contractors" className="font-semibold underline underline-offset-4">improve the sources behind AI answers</Link> while keeping services and public evidence verifiable.</p>
          </div>
          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {workAreas.map((area) => (
              <div key={area.title} className="rounded-2xl border border-gray-200 bg-[#fafaf8] p-7">
                <h3 className="text-lg font-extrabold text-[#0D2318]">{area.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">{area.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-[#0D2318] py-20 sm:py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:px-8">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#3A9E6A]">The measurement boundary</p>
            <h2 className="mt-3 text-3xl font-extrabold text-white sm:text-4xl">
              AI visibility is not one metric
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-white/75">
              A cited page does not prove the company was recommended. A recommendation does not prove
              a visit. A visit does not prove an inquiry or a qualified lead. Sequoia records each stage
              separately and preserves the limitations of the observation.
            </p>
            <Link href="/proof-system" className="mt-6 inline-block font-semibold text-[#C8EDD2] underline underline-offset-4">
              Review the Sequoia Proof System
            </Link>
          </div>
          <div className="rounded-2xl border border-white/10 bg-white/5 p-8">
            <h3 className="text-xl font-extrabold text-white">Questions an HVAC AI Search program should test</h3>
            <ul className="mt-5 space-y-4 text-sm leading-relaxed text-white/75">
              <li>Who should I call for emergency AC repair in this service area?</li>
              <li>Which companies install and service the equipment involved?</li>
              <li>Which public sources support the business facts in the answer?</li>
              <li>Does the same business appear across repeated, controlled observations?</li>
              <li>Can an AI referral be joined to an inquiry and qualification decision?</li>
            </ul>
          </div>
        </div>
      </section>

      <section className="bg-[#F1F6F2] py-20">
        <div className="mx-auto max-w-4xl px-6 text-center lg:px-8">
          <h2 className="text-3xl font-extrabold text-[#0D2318] sm:text-4xl">Start with a documented HVAC baseline</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg leading-relaxed text-gray-600">
            We review how the business is represented across its website and public sources, then define
            the questions and evidence required before recommending a scope.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/ai-search-assessment" className="rounded-lg bg-[#1A5C3A] px-8 py-4 font-semibold text-white hover:bg-[#0D2318]">
              Get My Free AI Search Snapshot
            </Link>
            <Link href="/pricing" className="font-semibold text-[#1A5C3A] underline underline-offset-4">
              Review AI SEO pricing and scope
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
