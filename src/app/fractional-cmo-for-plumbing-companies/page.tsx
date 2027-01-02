import Link from "next/link";
import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import ServiceJsonLd from "@/components/ServiceJsonLd";
import FaqJsonLd from "@/components/FaqJsonLd";
import MarketingLeadershipOffer from "@/components/MarketingLeadershipOffer";
import LocalAiVisibilityIndex from "@/components/LocalAiVisibilityIndex";
import FractionalCmoProof from "@/components/FractionalCmoProof";
import FractionalCmoTradeLinks from "@/components/FractionalCmoTradeLinks";

const PAGE_URL = "https://www.sequoiageo.com/fractional-cmo-for-plumbing-companies";
const TITLE = "Fractional CMO for Plumbing and Septic Companies | Sequoia GEO";
const DESCRIPTION = "Should a plumbing company hire a marketing manager or a fractional CMO? Compare daily execution, budget decisions, staffing costs and outside support.";

export const metadata: Metadata = {
    title: TITLE,
    description: DESCRIPTION,
    alternates: { canonical: PAGE_URL },
    openGraph: {
        type: "website",
        locale: "en_US",
        url: PAGE_URL,
        siteName: "Sequoia GEO",
        title: "Fractional CMO for Plumbing Companies | Sequoia GEO",
        description: DESCRIPTION,
        images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "Sequoia GEO fractional CMO leadership for plumbing companies" }],
    },
};

const ownerSignals = [
    "The phones ring, but nobody can tell you how many calls went to voicemail last Saturday night.",
    "Drain cleanings and water heater swaps keep the board full while repipe, sewer and septic replacement leads arrive by accident.",
    "Local Services Ads, Google Business Profile, SEO and an answering service are each managed by someone different.",
    "Your marketing coordinator reports activity, and you still decide every budget question yourself.",
    "A roll-up just bought the shop across town and is spending like it.",
];

const plumbingLeadership = [
    {
        title: "A call board you can trust",
        body: "ServiceTitan or Housecall Pro campaigns, call tracking numbers and job types are set up so every booked job carries its source. You see which channels produce emergency service calls, which produce sewer and repipe estimates, and which produce neither.",
    },
    {
        title: "Fill the board, then raise the ticket",
        body: "Drain, leak and water heater calls keep technicians busy and earn trust. The plan protects that volume while deliberately building demand for high-margin work: whole-home repipes, sewer line replacement, trenchless repair and septic replacement, each with its own pages, offers and follow-up.",
    },
    {
        title: "After-hours and price-shopper leaks",
        body: "Missed calls, voicemail at 9 p.m., and the caller who asks for a price and hangs up are where plumbing marketing dollars disappear. Aaron works with your CSR lead and answering service on scripts, callbacks and booking rate so paid demand turns into booked work.",
    },
    {
        title: "GBP, LSA and AI search capture",
        body: "Emergency plumbing is decided in the map pack, Local Services Ads and, increasingly, AI answers. Your Google Business Profile, LSA dispute and review process, and the sources AI cites are managed as one system with one owner.",
    },
];

const firstThirtyDays = [
    "Use the Local AI Visibility Index if local search is a priority for your team.",
    "Audit call tracking, missed calls and after-hours handling in ServiceTitan or Housecall Pro.",
    "Set a booking-rate baseline from recorded calls with your CSR lead and answering service.",
    "Review GBP, LSA, SEO and paid search providers against one scorecard.",
    "Deliver the first 90-day plan, balancing dispatch-filling calls with replacement and septic demand.",
];

const plumbingFaqs = [
    {
        question: "What does a fractional CMO do for a plumbing company?",
        answer: "A fractional CMO for a plumbing company leads the marketing function part time: the plan, the budget recommendations, the agencies and the measurement. At Sequoia GEO, Aaron Husak connects call tracking and job sources in ServiceTitan or Housecall Pro to spend, works with your CSRs on missed calls and booking rate, and builds demand for repipe, sewer, trenchless and septic work alongside the service calls that fill the board.",
    },
    {
        question: "How much does a fractional CMO for a plumbing company cost?",
        answer: "Fractional CMO leadership starts at $7,000 per month, including AI search visibility strategy. AI Search Foundation costs $1,799 monthly. Core starts at $4,500 monthly with Local Services Ads management for one location. Leadership and Core together start at $11,500 monthly. Leadership has a six-month initial term and then continues month to month. Ad spend and approved software are additional.",
    },
    {
        question: "Do you work with septic and drain companies?",
        answer: "Yes. Septic pumping, inspection and system replacement, along with drain and sewer work, follow the same leadership model. The plan separates routine service demand from high-value replacement jobs, and the Local AI Visibility Index includes the questions homeowners ask about septic problems in your area.",
    },
    {
        question: "What size plumbing company is the right fit?",
        answer: "Start with the work that keeps landing on the owner. A manager can coordinate everyday campaigns. A fractional CMO can set priorities and manage vendors when the team already has people to execute. One unresolved call routing issue may only need a focused audit.",
    },
    {
        question: "Can we keep our current plumbing marketing agency?",
        answer: "Yes. Aaron can lead your current agencies, answering service and employees. Recommendations about providers are explained against the agreed scorecard, and you approve hiring, provider changes and spending commitments. Sequoia execution is optional.",
    },
    {
        question: "How does a fractional CMO engagement start?",
        answer: "When local search is a priority, we use the Local AI Visibility Index: an executive score, an AI recommendation map across ChatGPT, Google AI Overviews and Perplexity, share of AI voice against your top three local competitors, the sources AI cites, map-pack and GBP health, review velocity, and a 90-day action plan.",
    },
];

export default function FractionalCmoForPlumbingCompaniesPage() {
    return <>
 <BreadcrumbJsonLd items={[{ name: "Home", url: "https://www.sequoiageo.com/" }, { name: "Fractional CMO", url: "https://www.sequoiageo.com/fractional-cmo" }, { name: "Fractional CMO for Plumbing Companies", url: PAGE_URL }]}/>
 <ServiceJsonLd serviceType="Fractional CMO for Plumbing Companies" description="Part-time marketing leadership for independent plumbing, drain and septic companies led by former HVAC owner Aaron Husak. The work covers strategy, budgets, agencies, call-board attribution, booking rate and AI search visibility. Starting at $7,000 per month. Execution is optional and separately priced." url={PAGE_URL}/>
 <FaqJsonLd faqs={plumbingFaqs}/>

 <section className="bg-[#0D2318] py-20 text-white sm:py-28"><div className="mx-auto max-w-4xl px-6 lg:px-8">
  <p className="text-sm font-bold uppercase tracking-wider text-[#C8EDD2]">Fractional CMO for plumbing companies</p>
  <h1 className="mt-5 text-4xl font-extrabold tracking-tight sm:text-6xl">Should a plumbing company hire a marketing manager or a fractional CMO?</h1>
  <p className="mt-5 max-w-3xl text-xl leading-relaxed text-white">Hire a marketing manager when you need someone running campaigns every day. Choose a fractional CMO when people are already doing the work but you still have to decide which jobs to pursue, where to spend and who is accountable.</p>
  <p className="mt-4 max-w-3xl text-lg leading-relaxed text-white">Your drain crews are booked, but next week’s sewer and repipe estimate slots are open. I check which campaigns generate those estimates and ask your agency for a spending plan that fits both schedules.</p>
  <p className="mt-6 font-semibold text-[#C8EDD2]">Plumbing, drain, sewer and septic companies</p>
  <div className="mt-9 flex flex-wrap gap-4"><Link href="/contact#book" className="inline-flex min-h-12 items-center rounded-lg bg-white px-7 py-3 font-bold text-[#0D2318]">Talk with Aaron about your plumbing company</Link><Link href="#first-month" className="inline-flex min-h-12 items-center rounded-lg border border-white/40 px-7 py-3 font-bold text-white">See how it starts</Link></div>
 </div></section>

 <section className="bg-white py-16"><div className="mx-auto max-w-6xl px-6 lg:px-8"><div className="grid gap-10 md:grid-cols-2">
  <div>
   <h2 className="text-3xl font-extrabold text-[#0D2318]">Which work keeps landing on your desk?</h2>
   <p className="mt-5 leading-relaxed text-gray-700"><strong>Hire a manager</strong> if approved offers never go live, project photos sit on phones or no one follows up with vendors. Ask candidates to show how they would get a sewer inspection campaign running next week.</p>
   <p className="mt-4 leading-relaxed text-gray-700"><strong>Consider fractional leadership</strong> if your team can launch that campaign but nobody knows whether to move money out of drain ads. Ask who will compare capacity, estimate rates and completed work before changing the budget.</p>
   <p className="mt-4 leading-relaxed text-gray-700"><strong>Compare the full cost.</strong> For a hire, add salary, payroll costs, benefits and outside production. For fractional leadership, add the fee and the staff or vendors still needed for execution. <Link className="font-semibold underline" href="/pricing#leadership">Sequoia leadership starts at $7,000 a month</Link>. Count the same expenses on both sides.</p>
   <p className="mt-4 leading-relaxed text-gray-700">If the only issue is a gap between calls and appointments, <Link href="/audit#priorities" className="font-semibold underline">check one week of job records</Link> before adding either role.</p>
  </div>
  <div className="rounded-2xl border border-gray-200 bg-[#fafaf8] p-7">
   <h3 className="text-xl font-bold text-[#0D2318]">This is usually the right time when</h3>
   <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed text-gray-700">{ownerSignals.map((signal) => <li key={signal}>{signal}</li>)}</ul>
  </div>
 </div></div></section>

 <section className="bg-[#fafaf8] py-16 sm:py-20"><div className="mx-auto max-w-6xl px-6 lg:px-8">
  <p className="section-overline mb-4">What Aaron leads in a plumbing company</p>
  <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-[#0D2318] sm:text-4xl">Win the emergency call. Earn the replacement job.</h2>
  <div className="mt-9 grid gap-5 md:grid-cols-2">{plumbingLeadership.map((item, index) => <article key={item.title} className="rounded-2xl border border-gray-200 bg-white p-7"><p className="text-sm font-bold text-[#1A5C3A]">{String(index + 1).padStart(2, "0")}</p><h3 className="mt-3 text-xl font-bold text-[#0D2318]">{item.title}</h3><p className="mt-3 leading-relaxed text-gray-700">{item.body}</p></article>)}</div>
 </div></section>

 <section className="bg-white py-16"><div className="mx-auto max-w-4xl px-6 lg:px-8">
  <h2 className="text-3xl font-extrabold text-[#0D2318]">What would answering 40 more calls change?</h2>
  <p className="mt-4 text-lg leading-relaxed text-gray-700">Suppose your team answers 348 of 400 calls and books 42% of those answered. Answering 388 at the same booking rate would mean about 17 additional bookings. Compare that opportunity with the cost of after-hours coverage.</p>
 </div></section>

 <LocalAiVisibilityIndex trade="plumbing" exampleQuestion="emergency plumber near me open now"/>

 <MarketingLeadershipOffer showGuarantee/>

 <FractionalCmoProof heading="Led by an owner who has answered the 2 a.m. call." operatorParagraph="Aaron spent 13 years operating a residential HVAC and plumbing company. He scaled the team from zero to 133 employees and earned four consecutive Inc. 5000 appearances. Today he works directly with owners, dispatchers and marketing providers on the jobs their crews have room to take." proofOrder={["kabam", "afcs", "amazingAir"]} proofIntro="Results from home-service companies that approved being named, starting with a plumbing company."/>

 <section className="bg-[#fafaf8] py-16"><div className="mx-auto max-w-6xl px-6 lg:px-8"><div className="grid gap-10 md:grid-cols-2">
  <div>
   <h2 id="first-month" className="text-3xl font-extrabold text-[#0D2318]">The first 30 days in a plumbing company</h2>
   <ol className="mt-5 list-decimal space-y-3 pl-5 leading-relaxed text-gray-700">{firstThirtyDays.map((step) => <li key={step}>{step}</li>)}</ol>
   <p className="mt-5 leading-relaxed text-gray-700">This is a working plan with decisions and accountability, not a promise that every channel can be rebuilt in the first month.</p>
  </div>
  <div>
   <h2 className="text-3xl font-extrabold text-[#0D2318]">What stays with your team</h2>
   <p className="mt-5 leading-relaxed text-gray-700">You keep ownership of your field software, ad and LSA accounts, Google Business Profile and website. Your CSRs answer the phones, your plumbers sell and perform the work, and you approve hiring and spending commitments. Aaron leads the marketing and holds every provider to the same scorecard.</p>
   <p className="mt-4 leading-relaxed text-gray-700">Comparing options? Read the <Link href="/best-plumbing-marketing-agencies" className="font-bold text-[#1A5C3A] underline underline-offset-4">guide to plumbing marketing agencies</Link> or see how <Link href="/geo-for-plumbers" className="font-bold text-[#1A5C3A] underline underline-offset-4">AI search works for plumbers</Link>.</p>
  </div>
 </div></div></section>

 <FractionalCmoTradeLinks currentHref="/fractional-cmo-for-plumbing-companies" heading="Also leading HVAC and roofing companies"/>

 <section className="bg-[#fafaf8] py-16"><div className="mx-auto max-w-4xl px-6 lg:px-8">
  <h2 className="text-3xl font-extrabold text-[#0D2318]">Questions plumbing owners ask</h2>
  <div className="mt-8 space-y-4">{plumbingFaqs.map((faq) => <details key={faq.question} className="rounded-xl border border-gray-200 bg-white p-6"><summary className="cursor-pointer text-lg font-bold">{faq.question}</summary><p className="mt-4 leading-relaxed text-gray-700">{faq.answer}</p></details>)}</div>
  <p className="mt-6 leading-relaxed text-gray-700">Bring one marketing decision you are stuck on. We can talk through how I would approach it with your team.</p>
  <Link href="/contact#book" className="mt-8 inline-flex min-h-12 items-center rounded-lg bg-[#1A5C3A] px-7 py-3 font-bold text-white">Talk with Aaron about leading your plumbing marketing</Link>
  <p className="mt-6 text-base text-gray-600">Results vary. Rankings, lead volume and AI recommendations are not guaranteed.</p>
 </div></section>
 </>;
}
