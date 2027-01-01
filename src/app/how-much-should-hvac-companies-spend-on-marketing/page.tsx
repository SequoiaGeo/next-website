import HvacBookingBudget from "@/components/HvacBookingBudget";
import PageUpdate from "@/components/PageUpdate";
import Link from "next/link";
import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import FaqJsonLd from "@/components/FaqJsonLd";
import InlineLeadForm from "@/components/InlineLeadForm";

export const metadata: Metadata = {
  other: { "dcterms.modified": "2027-01-01" },
  title: "How Much Should HVAC Companies Spend on Marketing?",
  description:
    "Estimate what it would cost to fill your open appointments. Use a 15-truck HVAC example and a calculator based on your own spend and booking rate.",
  alternates: {
    canonical: "https://www.sequoiageo.com/how-much-should-hvac-companies-spend-on-marketing",
  },
  openGraph: {
    title: "How Much Should HVAC Companies Spend on Marketing?",
    description:
      "Estimate what it would cost to fill your open appointments. Use a 15-truck HVAC example and a calculator based on your own spend and booking rate.",
    url: "https://www.sequoiageo.com/how-much-should-hvac-companies-spend-on-marketing",
    type: "website",
  },
};

const faqs = [
  {
    question: "How much should a 15-truck HVAC company spend on marketing?",
    answer: "Start with the appointments you need to fill. In our example, a shop with 24 open service slots and a past cost of $75 per booking would model $1,800 in additional channel spend. The shop would budget separately for existing commitments. Your cost depends on your own booking history.",
  },
  {
    question: "Should I include agency fees in the calculation?",
    answer: "When comparing channels, include the share of fees each channel uses. When deciding how much more to spend next month, include only costs that rise with volume. Keep fixed fees in the total plan and count each cost once.",
  },
  {
    question: "What if no inquiries became appointments?",
    answer: "Check which calls were eligible, who answered them and what the office offered. With zero bookings you have no observed cost per booking. Use a comparable period with verified appointments before projecting spend.",
  },
  {
    question: "Can I combine repairs and replacement estimates?",
    answer: "Run them separately. A repair uses technician time. A replacement estimate uses sales capacity and may lead to an installation later. Count those events separately so you can see which calendar is actually filling.",
  },
];

export default function HvacMarketingBudgetPage() {
  return (
    <>
      <PageUpdate path="/how-much-should-hvac-companies-spend-on-marketing" modified="2027-01-01" />
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://www.sequoiageo.com/" },
          {
            name: "How Much Should HVAC Companies Spend on Marketing?",
            url: "https://www.sequoiageo.com/how-much-should-hvac-companies-spend-on-marketing",
          },
        ]}
      />
      <FaqJsonLd faqs={faqs} />

      <section className="bg-[#f7f3e9] py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-5 text-[#0D2318] sm:px-8">
          <p className="section-overline mb-4">HVAC marketing budgets</p>
          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl">How much should HVAC companies spend on marketing?</h1>
          <p className="mt-5 text-xl leading-8">Start with next month’s dispatch board. Count the appointments you still need after maintenance work, referrals and existing campaigns. Multiply those openings by what it has cost you to book the same kind of work.</p>
          <a className="mt-6 inline-block rounded-lg bg-[#184c32] px-5 py-3 font-bold text-white" href="#budget-calculator">Calculate my budget</a>
          <p className="mt-5 leading-7">Aaron Husak ran Balanced Comfort for 13 years. His rough annual planning range of 6 to 10 percent of gross revenue reflects that experience. Use your own costs and open capacity to decide whether another dollar of advertising makes sense this month.</p>
        </div>
      </section>
      <section id="fifteen-trucks" className="scroll-mt-32 bg-white py-12">
        <div className="mx-auto max-w-3xl space-y-6 px-5 text-[#0D2318] sm:px-8">
          <h2 className="text-3xl font-bold">How much should a 15-truck HVAC company spend on marketing?</h2>
          <p className="leading-7">Imagine a shop with 15 trucks and 40 repair slots still open after the work already scheduled for next month. The office expects another 16 bookings from current campaigns and referrals. That leaves 24 slots. If the office can already fill them from a callback list, start there.</p>
          <table className="w-full text-left text-base">
            <caption className="pb-3 text-left font-bold">Illustrative example for one repair campaign</caption>
            <thead className="bg-[#0D2318] text-white"><tr><th className="p-3" scope="col">Planning question</th><th className="p-3" scope="col">Calculation</th></tr></thead>
            <tbody>{[
              ["How much work booked last month?", "48 of 80 qualified inquiries (60%)"],
              ["What did each booking cost?", "$3,600 divided by 48 = $75"],
              ["How many inquiries fill the gap at that rate?", "24 divided by 60% = 40"],
              ["What would the extra bookings cost?", "24 times $75 = $1,800"],
            ].map(([label,value]) => <tr key={label} className="border-b border-[#cbd9ce] align-top"><th scope="row" className="p-3 font-medium">{label}</th><td className="p-3">{value}</td></tr>)}</tbody>
          </table>
          <p className="leading-7"><strong>$1,800 is the extra spend in this example.</strong> If the shop keeps the same $3,600 campaign running, that puts this channel at $5,400 for the month. Add any separate fees and other channels once to get the full marketing budget.</p>
          <HvacBookingBudget />
        </div>
      </section>
      <section className="bg-[#eff4ee] py-14">
        <div className="mx-auto max-w-3xl space-y-5 px-5 leading-7 text-[#0D2318] sm:px-8">
          <h2 className="text-3xl font-bold">What if you can fill the board without more ads?</h2>
          <p>In that same example, moving from 48 to 56 appointments from 80 qualified inquiries would fill eight of the open slots. Review the 32 unbooked inquiries first. Were homeowners waiting on a callback? Did the service fee surprise them? Were they outside your coverage area?</p>
          <p>If the office recovers eight appointments, recalculate with 16 open slots. Keep the historical $75 cost for planning until your new booking rate holds up. That brings the extra spend estimate down to $1,200.</p>
          <p>Track repair calls separately from replacement estimates. If your installers need work, look at unsold proposals before buying another batch of emergency repair calls.</p>
          <div className="flex flex-wrap gap-5 font-bold underline underline-offset-4">
            <Link href="/resources/where-are-my-calls-going#diagnostic">Compare calls with bookings</Link>
            <Link href="/blog/is-my-seo-agency-wasting-my-money">Check an SEO invoice</Link>
            <Link href="/lsa-management">Review Local Services Ads</Link>
          </div>
        </div>
      </section>

      {/* On-page capture */}
      <InlineLeadForm
        source="how_much_should_hvac_companies_spend_on_marketing"
        heading="Get a free HVAC marketing budget review"
        subtext="Tell me how to reach you. We can compare your open appointments with the work you’re paying to bring in. Your calculator entries stay on this page."
      />

      {/* FAQ */}
      <section className="bg-white py-20">
        <div className="mx-auto max-w-3xl px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#1a1a1a]">
              HVAC Marketing Budget Questions
            </h2>
          </div>
          <div className="space-y-6">
            {faqs.map((item) => (
              <div key={item.question} className="rounded-2xl border border-gray-200 p-7">
                <h3 className="text-base font-bold text-[#1a1a1a]">{item.question}</h3>
                <p className="mt-3 text-sm leading-relaxed text-gray-600">{item.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Related pages */}
      <section className="bg-[#fafaf8] py-16">
        <div className="mx-auto max-w-5xl px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-extrabold tracking-tight text-[#1a1a1a]">
              Keep Going
            </h2>
          </div>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { label: "HVAC SEO", href: "/hvac-seo" },
              { label: "LSA Management", href: "/lsa-management" },
              { label: "What HVAC and Plumbing Leads Cost", href: "/how-much-do-hvac-plumbing-leads-cost" },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center justify-between rounded-xl border border-gray-200 bg-white px-5 py-4 text-sm font-semibold text-[#1A5C3A] shadow-sm hover:border-[#3A9E6A]/40 hover:shadow-md transition"
              >
                {link.label}
                <svg className="h-4 w-4 shrink-0" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
