import type { Metadata } from "next";
import Link from "next/link";
import InlineLeadForm from "@/components/InlineLeadForm";
import { cities } from "./city-data";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

export const metadata: Metadata = {
  title: "HVAC Marketing Agency Led by a Former Owner | Sequoia GEO",
  description:
    "HVAC marketing with an owner's perspective. Connect local SEO, ads, inquiry handling, and jobs booked. Book a 15-minute review with Aaron Husak.",
  alternates: {
    canonical: "https://www.sequoiageo.com/hvac-marketing",
  },
};

export default function HvacMarketingIndexPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://www.sequoiageo.com/" },
          { name: "HVAC Marketing", url: "https://www.sequoiageo.com/hvac-marketing" },
        ]}
      />
      {/* Hero */}
      <section className="bg-[#0D2318] py-12 sm:py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-wider text-[#C8EDD2]">HVAC Marketing, Owner to Owner</p>
          <h1 className="font-serif text-4xl font-extrabold tracking-tight text-white sm:text-5xl leading-tight">
            HVAC Marketing Agency{" "}
            <span className="text-[#C8EDD2]">Led by a Former HVAC Owner</span>
          </h1>
          <p className="mt-6 text-xl leading-relaxed text-[#C8EDD2]/80 max-w-2xl mx-auto">
            Your marketing should fit the services you want to sell and the work your crews can deliver. We connect local SEO, Google Business Profile, paid search, and inquiry handling so you can see what brings qualified calls and what becomes booked work.
          </p>
          <p className="mt-6 text-base leading-relaxed text-white">
            Aaron Husak spent 13 years building and running Balanced Comfort, growing a team to 130+ employees with four consecutive Inc. 5000 appearances. That operating experience shapes the priorities we set with you.
          </p>
          <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
            <Link href="/contact#book" data-analytics-source="hvac_agency_hero_review" className="inline-flex min-h-12 items-center justify-center rounded-lg bg-white px-6 py-4 text-base font-semibold text-[#0D2318] hover:bg-[#C8EDD2]">
              Book a 15-Minute Owner-to-Owner Review
            </Link>
            <a href="tel:5595213122" className="inline-flex min-h-12 items-center text-base font-semibold text-white underline underline-offset-4">Call Aaron</a>
          </div>
          <p className="mt-4 text-base leading-relaxed text-[#C8EDD2]">
            Discuss your search visibility, how inquiries are handled, and the priorities worth investigating next. No account access needed for the first conversation.
          </p>
          <Link href="/case-studies/balanced-comfort" className="mt-5 inline-flex min-h-11 items-center text-base text-white underline underline-offset-4">Read Aaron&apos;s operating background</Link>
        </div>
      </section>

      <section className="bg-[#fafaf8] px-6 py-12">
        <div className="mx-auto max-w-3xl">
          <h2 className="text-3xl font-bold text-[#0D2318]">Your phones are busy. Why is the install calendar empty?</h2>
          <p className="mt-4 text-lg leading-relaxed text-gray-700">
            Start with last week&rsquo;s calls. Separate tune-ups and existing customer questions from new replacement inquiries.
            For each replacement inquiry, look for an estimate appointment or a callback on the schedule.
            If those inquiries are sitting unanswered, assign the callbacks first.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-gray-700">
            If few homeowners are finding your replacement services, review your{" "}
            <Link href="/hvac-seo" className="font-semibold text-[#1A5C3A] underline">HVAC SEO and service pages</Link>.
            If several vendors are involved and no one owns follow-up, see how{" "}
            <Link href="/fractional-cmo-for-hvac-companies" className="font-semibold text-[#1A5C3A] underline">fractional CMO leadership for HVAC companies</Link>{" "}
            works with your existing team.
          </p>
        </div>
      </section>

      {/* City grid */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 className="text-xl font-extrabold text-[#1a1a1a] mb-8">Cities with Market-Specific Resources</h2>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {cities.map((city) => (
              <Link
                key={city.slug}
                href={`/hvac-marketing/${city.slug}`}
                className="group flex flex-col rounded-xl border border-gray-200 bg-[#fafaf8] p-5 hover:border-[#3A9E6A]/40 hover:shadow-md transition"
              >
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="font-bold text-[#1a1a1a] group-hover:text-[#1A5C3A] transition">{city.city}</p>
                    <p className="text-xs text-gray-500">{city.state}</p>
                  </div>
                  <svg className="h-4 w-4 text-gray-300 group-hover:text-[#3A9E6A] transition" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </div>
                <p className="text-xs text-gray-500 leading-relaxed">{city.climate}</p>
                {city.existingClient && (
                  <span className="mt-3 self-start rounded-full bg-[#C8EDD2] px-2 py-0.5 text-xs font-semibold text-[#0D2318]">
                    Active market
                  </span>
                )}
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Why mid-size markets */}
      <section className="bg-[#fafaf8] py-16">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 className="text-xl font-extrabold text-[#1a1a1a] mb-6">Why We Focus on These Markets</h2>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              { title: "Local competition", desc: "We review the companies appearing for your services in your market before choosing priorities. Market size alone does not tell us how competitive search will be." },
              { title: "High HVAC demand", desc: "We prioritize markets with extreme climates. Hot summers or cold winters (or both) mean HVAC is not optional. These markets generate the service call volume that supports contractor growth." },
              { title: "Real homeowner base", desc: "Mid-size cities have stable homeownership rates and housing stock old enough to generate consistent replacement demand rather than only new install work." },
            ].map((item) => (
              <div key={item.title} className="rounded-xl bg-white border border-gray-200 p-5">
                <h3 className="font-bold text-[#1a1a1a] mb-2 text-sm">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HVAC Marketing Services */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-4">
            HVAC Marketing Services for Growing Contractors
          </h2>
          <p className="text-base text-gray-600 leading-relaxed mb-10 max-w-3xl">
            Start with the services and locations your team can support. Then choose the
            channels, website improvements, and follow-up process that fit those priorities.
            We review qualified inquiries and jobs booked where attribution supports that connection,
            keeping search visibility and advertising activity separate from customer outcomes.
            {" "}The demand and seasonality numbers behind this approach are in our{" "}
            <Link href="/hvac-statistics" className="font-medium text-[#1A5C3A] underline hover:text-[#0D2318]">2026 HVAC industry statistics</Link>.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "Local SEO",
                body: "Improve service-page coverage, business listings, internal links, and technical accessibility for the searches homeowners make in your service area. Review search visibility separately from calls and jobs booked.",
              },
              {
                title: "Google Ads and Local Services Ads",
                body: "Choose the services and locations worth advertising, review search terms and lead quality, and adjust budgets around crew capacity. Google Ads and Local Services Ads have different charging models and need separate reporting.",
              },
              {
                title: "Social Media Marketing",
                body: "Use project examples, maintenance guidance, and service explanations to help homeowners evaluate your company. Test paid social with a defined offer and follow-up process rather than treating views as leads.",
              },
              {
                title: "Email Marketing",
                body: "Plan relevant maintenance reminders and follow-up for customers who have agreed to hear from you. Coordinate messaging with your service calendar and measure responses separately from email opens.",
              },
              {
                title: "Content Marketing and HVAC Website",
                body: "Explain the work you do, where you do it, and what happens when someone contacts you. Keep service pages readable on phones, make contact options visible, and publish useful answers to customer questions.",
              },
              {
                title: "Reputation and Local Listings",
                body: "Keep business details accurate and help your team request and respond to customer feedback. Reviews provide evidence for homeowners evaluating a contractor; they do not guarantee rankings or bookings.",
              },
            ].map((item) => (
              <div key={item.title} className="rounded-xl border border-gray-200 bg-[#fafaf8] p-6">
                <h3 className="font-bold text-[#1a1a1a] mb-3">{item.title}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Case study proof strip */}
      <section className="bg-white pt-4 pb-16">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="rounded-2xl border border-[#3A9E6A]/20 bg-[#fafaf8] p-7 sm:p-8">
            <p className="text-xs font-bold uppercase tracking-widest text-[#1A5C3A] mb-3">
              Proof, Not Promises
            </p>
            <p className="text-lg font-bold text-[#1a1a1a]">
              What a $28,000-a-month ad budget was really buying
            </p>
            <p className="mt-2 text-sm leading-relaxed text-gray-500">
              A Central Valley home improvement company&rsquo;s dashboard was grading its own
              homework: inflated conversion values, budget optimizing toward junk. Honest
              measurement cut the spend to about $7,500 a month while real project inquiries
              kept arriving.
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

      {/* Choosing an HVAC Marketing Agency */}
      <section className="bg-[#0D2318] py-20">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-white mb-10">
            What HVAC Companies Need from a Marketing Agency
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
            <div className="space-y-5 text-[#C8EDD2]/80 text-base leading-relaxed">
              <p>Start with your business constraints: the services you want to grow, the areas you can dispatch to, and who answers when a prospective customer calls. A marketing plan should fit that operation.</p>
              <p>Then check the evidence. Search impressions, phone taps, answered calls, qualified inquiries, and jobs booked describe different stages. We show which connections are verified and which still need tracking or a review of your records.</p>
              <p>You work directly with Aaron on priorities and accountability. The first conversation identifies what deserves investigation; implementation scope and responsibilities are agreed separately.</p>
              <Link href="/ai-seo-pricing" className="inline-flex min-h-11 items-center text-white underline underline-offset-4">Review leadership and execution pricing</Link>
            </div>
            <div className="space-y-4">
              {[
                { title: "Service and crew fit", desc: "Set priorities around the work your technicians can deliver and the locations you serve." },
                { title: "Defined lead reporting", desc: "Separate inquiries from qualified conversations and jobs booked. Label unverified sources instead of assigning credit by guesswork." },
                { title: "Local search priorities", desc: "Review your actual search queries and competing results before choosing which pages or profiles need attention." },
                { title: "Clear ownership", desc: "Agree who owns advertising, website changes, answering calls, and follow-up, so issues reach the right person." },
              ].map((item) => (
                <div key={item.title} className="rounded-xl bg-white/10 border border-white/10 p-5">
                  <p className="font-semibold text-white mb-1">{item.title}</p>
                  <p className="text-sm text-[#C8EDD2]/70 leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* HVAC Marketing FAQ */}
      <section className="bg-[#fafaf8] py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 className="text-2xl font-extrabold text-[#1a1a1a] mb-10">
            HVAC Marketing Questions
          </h2>
          <div className="space-y-8">
            {[
              {
                q: "What digital marketing channels generate the most HVAC leads?",
                a: "The right mix depends on your services, location, budget, and ability to answer inquiries. Start with your own source and booking records. Compare qualified inquiries and jobs booked by channel rather than assuming the channel with the most clicks is best.",
              },
              {
                q: "How much should HVAC companies spend on marketing?",
                a: "Build a budget around your available capacity, target services, and verified acquisition costs. Keep management fees, ad spend, and production costs distinct. Our leadership and execution pricing is published separately; we agree the scope before work begins.",
              },
              {
                q: "What does an HVAC marketing agency do for contractors?",
                a: "The scope can include search visibility, paid advertising, website improvements, business listings, and measurement. At Sequoia GEO, priorities are coordinated with your inquiry handling and field capacity. Agree the deliverables and who is responsible for each part before engaging a provider.",
              },
              {
                q: "What are the most common HVAC marketing challenges?",
                a: "Common problems worth investigating include mismatched service areas, missed calls, unclear service pages, and reports that count every interaction as a lead. Establish which of these actually affects your business before adding spend or rebuilding the site.",
              },
              {
                q: "Is SEO or PPC better for HVAC companies?",
                a: "They serve different roles. Paid search can buy placement for relevant searches while SEO improves your organic presence over time. Neither guarantees inquiries. Choose and evaluate each against your market, budget, and qualified outcomes.",
              },
              {
                q: "How do HVAC companies attract new customers through digital marketing?",
                a: "Make it clear which services you provide, where you work, and how to contact you. Support those claims with customer evidence, provide useful service information, and follow up on inquiries. Measure each step so you can identify what needs improvement.",
              },
            ].map((item) => (
              <div key={item.q} className="border-b border-gray-200 pb-8 last:border-0 last:pb-0">
                <h3 className="font-bold text-[#1a1a1a] mb-3">{item.q}</h3>
                <p className="text-sm text-gray-600 leading-relaxed">{item.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#1A5C3A] py-16">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-serif text-2xl font-extrabold text-white">
            What should your HVAC marketing focus on next?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#C8EDD2]/80">
            Bring your current priorities and questions. In a 15-minute owner-to-owner review, we discuss visibility, inquiry handling, and what needs a closer look before you commit to more marketing.
          </p>
          <div className="mt-8">
            <Link
              href="/contact#book" data-analytics-source="hvac_agency_footer_review"
              className="inline-flex items-center justify-center rounded-lg bg-white px-8 py-4 text-base font-semibold text-[#1A5C3A] transition hover:bg-[#C8EDD2]"
            >
              Book a 15-Minute Owner-to-Owner Review
            </Link>
          </div>
        </div>
      </section>

      {/* On-page capture: request the audit without leaving the page */}
      <InlineLeadForm
        source="hvac_marketing_page"
        heading="Prefer to request an owner-to-owner review?"
        subtext="Tell Aaron about your business and the marketing question you want to work through. This requests a conversation; it does not reserve an appointment."
        buttonText="Request My Review"
      />
    </>
  );
}
