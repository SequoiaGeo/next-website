import type { Metadata } from "next";
import Link from "next/link";
import MarketingLeadershipOffer from "@/components/MarketingLeadershipOffer";
import Hero from "@/components/Hero";
import HomepageTestimonials from "@/components/HomepageTestimonials";
import SearchEverywhere from "@/components/SearchEverywhere";
import HomepageCaseStudies from "@/components/HomepageCaseStudies";
import InlineLeadForm from "@/components/InlineLeadForm";
import OperatorStory from "@/components/OperatorStory";
import MarketingAgents from "@/components/MarketingAgents";

import SnapshotExample from "@/components/SnapshotExample";
import SnapshotNextSteps from "@/components/SnapshotNextSteps";

export const metadata: Metadata = {
  title: "Home Services Marketing & Fractional CMO | Sequoia GEO",
  description: "Fractional CMO leadership for home-service companies, starting at $7,000 per month. Optional marketing execution starts at $4,500 separately. Work directly with Aaron Husak.",
  alternates: { canonical: "https://www.sequoiageo.com/" },
  openGraph: {
    type: "website",
    title: "Home Services Marketing & Fractional CMO | Sequoia GEO",
    description: "Connect search, advertising, your website, and the booking handoff. Work directly with former home-service owner Aaron Husak.",
    url: "https://www.sequoiageo.com/",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Sequoia GEO home services marketing and fractional CMO leadership" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Home Services Marketing & Fractional CMO | Sequoia GEO",
    description: "GEO, SEO, websites, and digital marketing for HVAC, plumbing, roofing, and other home-service businesses.",
  },
};

const snapshotItems = [
  ["What we examine", "Your public business identity, website access, service pages, supporting sources, and the questions customers could ask about your services."],
  ["What you receive", "A documented snapshot of the findings, the sources behind them, and a prioritized correction path. Unknowns are labeled, not filled with assumptions."],
  ["What happens next", "Identify what deserves attention first, then discuss how Aaron can lead the plan and coordinate the work with your team. Requesting the snapshot does not book a meeting."],
];

const questions = [
  ["Who do you work with?", "We focus on home-service businesses, including HVAC, plumbing, roofing, and restoration companies. Aaron brings 13 years of experience owning and operating a home-service business."],
  ["What is GEO?", "Generative engine optimization helps AI search tools understand and evaluate your business. We work on clear service information, consistent business details, supporting evidence, and technical access. The work focuses on making your business understandable and supported by evidence."],
  ["Do you also handle SEO and other marketing?", "Yes. Fractional CMO leadership starts at $7,000 per month. Optional execution starts at $4,500 separately and can include SEO, GEO, Google Business Profile, websites and paid media. Your agreement defines channels, output and responsibilities. Ad spend and approved software are additional."],
  ["How do we start?", "Book a 15-minute conversation about your marketing priorities, or request an emailed AI Search Snapshot. We review the evidence and agree on a scope before paid work begins."],
  ["Can you build AI agents for our team?", "AI agents support research, content, analysis and production within the agreed marketing program, with Aaron directing and reviewing the work. Workflows inside your own business are scoped separately with access and approvals defined before launch."],
];
const primaryButton = "forest-button";

export default function Home() {

  return (
    <div className="forest-home">
      <Hero />
      <HomepageTestimonials />
      <section id="how-it-works" aria-labelledby="how-we-start-heading" className="scroll-mt-28 bg-[#0D2318] py-12 text-white sm:py-16">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <h2 id="how-we-start-heading" className="text-3xl font-extrabold tracking-tight sm:text-4xl">Here&rsquo;s how we start.</h2>
          <ol className="mt-8 grid gap-8 md:grid-cols-3">
            {[
              ["1. Tell Aaron what needs to work better.", "Book a 15-minute conversation about your goals, current marketing, and what’s getting in the way. We’ll determine whether there’s a fit."],
              ["2. Agree on the work and who owns it.", "Define the scope, responsibilities, fees, and measures of progress. Aaron can lead your existing providers, or you can add a separately scoped Sequoia execution team."],
              ["3. Put the first priorities into motion.", "During the first 30 days of the engagement, establish the baseline and a 90-day plan with priorities, owners, and deadlines. Regular reviews keep decisions and work moving."],
            ].map(([title, body]) => <li key={title}><h3 className="text-xl font-bold text-[#C8EDD2]">{title}</h3><p className="mt-3 text-base leading-relaxed text-gray-200">{body}</p></li>)}
          </ol>
          <div className="mt-8 flex flex-wrap items-center gap-4 sm:gap-6">
            <Link href="/contact#book" className="forest-button">Book a conversation with Aaron <span aria-hidden="true">&#8599;</span></Link>
            <a href="tel:5595213122" className="inline-flex min-h-11 items-center text-lg font-semibold text-white underline underline-offset-4">(559) 521-3122</a>
          </div>
        </div>
      </section>
      <HomepageCaseStudies />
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
              <p className="mt-4 text-base leading-relaxed text-gray-700">We establish what is true, correct what is broken, and verify the result before claiming marketing success. Client feedback describes the working relationship. Case studies explain the work and what the evidence supports.</p>
              <div className="mt-5 flex flex-col items-start gap-3 text-base font-bold text-[#1A5C3A]">
                <Link href="/case-studies" className="underline underline-offset-4">Browse client work</Link>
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
        <InlineLeadForm source="homepage_top" heading="Tell Aaron what needs to work better" subtext="Share your business and contact details. Aaron will follow up to discuss your marketing priorities. Prefer to choose a time now? Use the call booking link above." buttonText="Request a Conversation" collectCompany />
      </div>
      <section id="services" className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-6 lg:px-8">
          <p className="mb-4 text-base font-semibold text-[#1A5C3A]">Digital marketing for the trades</p>
          <h2 className="text-3xl font-extrabold text-[#0D2318] sm:text-4xl">One direction for your marketing.</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              ["Get found for the work you want", "I set the search priorities around your services and communities, then coordinate SEO, AI search and local profiles so customers can find and evaluate your business.", "/geo-agency"],
              ["Turn interest into customer inquiries", "Your advertising, service pages and contact paths should work together. I direct the improvements that help interested homeowners understand your offer and reach your team.", "/websites"],
              ["Know what your marketing produces", "I bring the numbers together, review inquiry quality and use the evidence to decide what to continue, change or stop. You have one person accountable for the plan and its performance.", "/fractional-cmo"],
            ].map(([title, body, href]) => <article key={title} className="border-t border-[#0D2318]/20 pt-6"><h3 className="text-xl font-bold text-[#0D2318]">{title}</h3><p className="mt-3 leading-relaxed text-gray-700">{body}</p><Link href={href} className="mt-5 inline-flex min-h-11 items-center font-bold text-[#1A5C3A] underline">Explore {title.toLowerCase()}</Link></article>)}
          </div>
        </div>
      </section>

      <MarketingLeadershipOffer />
      <OperatorStory />
      <MarketingAgents />
      <section id="snapshot" className="bg-white py-16 sm:py-20">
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
          <Link href="/ai-search-assessment" className={`${primaryButton} mt-6`}>Request My Free AI Search Snapshot</Link>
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
          <p className="mt-6 text-base text-gray-700">Looking beyond AI search? <Link href="/audit" className="font-semibold text-[#1A5C3A] underline underline-offset-4">See the separate Free Marketing Scorecard</Link>.</p>
          <p className="mt-4 text-base text-gray-700">More background: <Link href="/about-sequoia-geo" className="font-semibold text-[#1A5C3A] underline underline-offset-4">Aaron&rsquo;s operating experience</Link> and <Link href="/media#workshops" className="font-semibold text-[#1A5C3A] underline underline-offset-4">workshops and website walkthroughs</Link>.</p>
        </div>
      </section>
      <section id="contact" className="bg-white py-16 text-center sm:py-20">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <h2 className="text-3xl font-extrabold text-[#0D2318] sm:text-4xl">Let&rsquo;s put your marketing in focus.</h2>
          <p className="mt-5 text-lg leading-relaxed text-gray-600">Tell Aaron about your home-service business and the marketing challenge you want to solve. We will discuss the next step and whether Sequoia is the right fit.</p>
          <div className="mt-8 flex flex-col items-center justify-center gap-5 sm:flex-row">
            <Link href="/contact#book" className={primaryButton}>Book a call</Link>
            <Link href="/ai-search-assessment" className="inline-flex min-h-12 items-center font-bold text-[#1A5C3A] underline underline-offset-4">Get My Free AI Search Snapshot</Link>
          </div>
        </div>
      </section>
      <p className="forest-results-note">Results vary. Rankings, lead volume and AI recommendations are not guaranteed.</p>
    </div>
  );
}
