import Link from "next/link";
import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import ServiceJsonLd from "@/components/ServiceJsonLd";
import FaqJsonLd from "@/components/FaqJsonLd";
import FractionalCmoWorkExamples from "@/components/FractionalCmoWorkExamples";
import MarketingLeadershipOffer from "@/components/MarketingLeadershipOffer";
import FractionalCmoTradeLinks from "@/components/FractionalCmoTradeLinks";
import { offerFaqs } from "@/lib/marketing-offer";
export const metadata: Metadata = {
    title: "Fractional CMO for Home Service Companies | Sequoia GEO",
    description: "Work directly with Aaron Husak as your fractional marketing leader. Leadership starts at $7,000 per month, with optional execution starting at $4,500 separately.",
    alternates: { types: { "text/markdown": "https://www.sequoiageo.com/content/pages/fractional-cmo.md" }, canonical: "https://www.sequoiageo.com/fractional-cmo" },
};
export default function FractionalCmoPage() {
    return <>
 <BreadcrumbJsonLd items={[{ name: "Home", url: "https://www.sequoiageo.com/" }, { name: "Fractional CMO", url: "https://www.sequoiageo.com/fractional-cmo" }]}/>
 <ServiceJsonLd serviceType="Fractional CMO Leadership" description="Personal marketing leadership from Aaron Husak across strategy, budgets, teams, vendors and measurement. Starting at $7,000 per month. Execution is optional and separately priced." url="https://www.sequoiageo.com/fractional-cmo"/>
 <FaqJsonLd faqs={offerFaqs}/>
 <section className="bg-[#0D2318] py-12 text-white sm:py-20">
  <div className="mx-auto max-w-5xl px-6 lg:px-8">
   <p className="text-sm font-bold uppercase tracking-wider text-[#C8EDD2]">Work directly with Aaron Husak</p>
   <h1 className="mt-4 max-w-4xl text-4xl font-extrabold tracking-tight sm:text-6xl">Fractional CMO for Home Service Companies</h1>
   <p className="mt-6 max-w-3xl text-xl leading-relaxed">I spent 13 years running Balanced Comfort. When the schedule had holes, I wanted to know whether we needed more calls, better follow-up or a different mix of jobs.</p>
   <p className="mt-4 max-w-3xl text-lg leading-relaxed text-[#C8EDD2]">As your part-time marketing leader, I review spending and sales with you, set priorities for your team and agencies, and check what actually gets booked.</p>
   <Link href="/contact#book" className="mt-7 inline-flex min-h-12 items-center justify-center rounded-lg bg-white px-5 py-4 text-center font-bold text-[#0D2318]">Book a 15-minute call</Link>
   <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#C8EDD2]">Bring one marketing decision you are stuck on. We will identify the first number to check and who should follow up.</p>
  </div>
 </section>
 <section className="bg-white py-12 sm:py-16">
  <div className="mx-auto max-w-5xl px-6 lg:px-8">
   <h2 className="text-3xl font-extrabold tracking-tight text-[#0D2318]">What you get each month</h2>
   <div className="mt-7 grid gap-6 sm:grid-cols-3">
    {[
     ["Weekly decisions", "We compare the work you want with open crew capacity. Each provider leaves with a priority, a deadline and someone responsible."],
     ["A monthly scorecard", "I trace spend to qualified inquiries, booked jobs, estimates and sales. We flag missing records and review why opportunities fell through."],
     ["A revised 90-day plan", "You get my recommendation on what to fund, pause or fix next, with the evidence behind it. You approve changes to spending."]
    ].map(([title,copy])=><div key={title} className="border-t-2 border-[#1A5C3A] pt-4">
     <h3 className="text-xl font-bold text-[#0D2318]">{title}</h3>
     <p className="mt-2 leading-relaxed text-gray-700">{copy}</p>
    </div>)}
   </div>
   <div className="mt-9 rounded-2xl bg-[#EDF6EF] p-6 sm:p-8">
    <p className="text-sm font-bold uppercase tracking-wide text-[#1A5C3A]">Illustrative HVAC review</p>
    <h2 className="mt-2 text-2xl font-extrabold text-[#0D2318]">Should we buy more replacement leads?</h2>
    <p className="mt-4 max-w-3xl leading-relaxed">Suppose $3,000 brings in 30 qualified inquiries. Dispatch books 18 estimates, the team delivers 15 and homeowners accept five. That works out to $100 per inquiry, $167 per booking and $600 in ad spend per sale.</p>
    <p className="mt-3 max-w-3xl leading-relaxed">I would start with the 12 inquiries that never booked. If callers asked for times we could not offer, dispatch should test different appointment windows. If estimates went unanswered, the sales manager should check follow-up dates. Next week we would compare bookings and follow-up on the same group before increasing spend.</p>
    <p className="mt-4"><Link className="font-bold text-[#1A5C3A] underline" href="/audit#priorities">Use the contractor audit to pick the first fix</Link> or <Link className="font-bold text-[#1A5C3A] underline" href="/fractional-cmo-for-plumbing-companies">compare a marketing manager with a fractional CMO for plumbing</Link>.</p>
    <Link href="/blog/paid-advertising-lead-quality-home-services" className="mt-4 inline-block font-bold text-[#1A5C3A] underline">Review the quality of your paid leads</Link>
   </div>
  </div>
 </section>
 <MarketingLeadershipOffer detailed/>
 <section className="bg-white py-16"><div className="mx-auto max-w-6xl px-6 lg:px-8"><h2 className="text-3xl font-extrabold text-[#0D2318]">Leadership and agency execution have different responsibilities.</h2><p className="mt-5 max-w-3xl text-lg leading-relaxed text-gray-700">An agency is usually engaged to deliver specific channels or projects. A fractional CMO leads the marketing function across the company. Some agencies also provide strategic leadership. What matters is who owns the decisions and coordinates the whole plan.</p><div className="mt-8 overflow-x-auto focus-visible:outline focus-visible:outline-2 focus-visible:outline-[#185636]" role="region" aria-label="Leadership and execution comparison" tabIndex={0}><table className="w-full min-w-[560px] border-collapse text-left"><caption className="sr-only">How leadership and execution work together</caption><thead><tr className="border-b border-gray-300"><th className="p-4">Responsibility</th><th className="p-4">Fractional CMO leadership</th><th className="p-4">Agency or execution team</th></tr></thead><tbody>{[["Direction", "Sets business and marketing priorities", "Produces the agreed campaigns and assets"], ["Budget", "Recommends allocation across the plan", "Manages assigned channel budgets"], ["People", "Coordinates employees and providers", "Delivers its contracted work"], ["Performance", "Evaluates the whole plan and decides what changes", "Reports and improves its assigned channels"]].map(row => <tr key={row[0]} className="border-b border-gray-200">{row.map((cell, i) => i === 0 ? <th key={cell} scope="row" className="p-4 font-semibold">{cell}</th> : <td key={cell} className="p-4 leading-relaxed text-gray-700">{cell}</td>)}</tr>)}</tbody></table></div><p className="mt-5 leading-relaxed text-gray-700">Aaron can lead your current team and agencies. You do not have to replace them or buy Sequoia execution to engage him for leadership.</p><p className="mt-4"><Link href="/blog/fractional-cmo-vs-agency-vs-marketing-manager" className="font-bold text-[#1A5C3A] underline underline-offset-4">Read the owner&apos;s guide to fractional CMO vs marketing agency</Link></p></div></section>
 <section className="bg-[#fafaf8] py-16"><div className="mx-auto max-w-6xl px-6 lg:px-8"><div className="grid gap-10 md:grid-cols-2"><div><h2 className="text-3xl font-extrabold text-[#0D2318]">Built for an owner ready to hand off marketing leadership.</h2><p className="mt-5 leading-relaxed text-gray-700">Our focus is established home-service companies, particularly those around $5 million to $20 million in annual sales, with a funded marketing program and an owner still coordinating the pieces. Fit depends on your needs and resources, rather than company size alone.</p><p className="mt-4 leading-relaxed text-gray-700">Balanced Comfort appeared on the Inc. 5000 in 2021, 2022, 2023 and 2024. You work directly with him on strategy, priorities and performance.</p><Link href="/about-sequoia-geo" className="mt-5 inline-flex min-h-11 items-center font-bold text-[#1A5C3A] underline">Meet Aaron</Link></div><div><h2 className="text-3xl font-extrabold text-[#0D2318]">The first 30 days</h2><ol className="mt-5 list-decimal space-y-3 pl-5 leading-relaxed text-gray-700"><li>Confirm the services, customers and markets you want to pursue.</li><li>Review spending, providers, account access and inquiry records.</li><li>Establish a baseline, scorecard and decision authority.</li><li>Deliver the first 90-day plan with priorities, owners and deadlines.</li><li>Assign approved implementation to your team, providers or a separately scoped Sequoia team.</li></ol><p className="mt-5 leading-relaxed text-gray-700">At the end of the month, you can see which decisions were made, who is doing the work and when we will check the results.</p></div></div></div></section>
 <FractionalCmoWorkExamples/>
 <FractionalCmoTradeLinks/>
 <section className="bg-[#fafaf8] py-16"><div className="mx-auto max-w-4xl px-6 lg:px-8"><h2 className="text-3xl font-extrabold text-[#0D2318]">Before we work together</h2><div className="mt-8 space-y-4">{offerFaqs.map(faq => <details key={faq.question} className="rounded-xl border border-gray-200 p-6"><summary className="cursor-pointer text-lg font-bold">{faq.question}</summary><p className="mt-4 leading-relaxed text-gray-700">{faq.answer}</p></details>)}</div><Link href="/contact#book" className="mt-8 inline-flex min-h-12 items-center rounded-lg bg-[#1A5C3A] px-7 py-3 font-bold text-white">Book a 15-minute call</Link><p className="mt-6 text-base text-gray-600">Results vary. Rankings, lead volume and AI recommendations are not guaranteed.</p></div></section>
 </>;
}
