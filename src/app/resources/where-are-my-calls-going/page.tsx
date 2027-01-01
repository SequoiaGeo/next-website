import PageUpdate from "@/components/PageUpdate";
import type { Metadata } from "next";
import Link from "next/link";
import CallsDiagnostic from "@/components/CallsDiagnostic";
export const metadata:Metadata={other:{"dcterms.modified":"2027-01-01"},title:"HVAC Marketing Not Generating Enough Calls? | Sequoia GEO",description:"Separate traffic changes from call-answering and booking changes with a transparent diagnostic for home-service owners.",alternates:{canonical:'/resources/where-are-my-calls-going'}};
export default function Page(){return <article className="max-w-4xl mx-auto px-5 pt-12 pb-24">
  <PageUpdate path="/resources/where-are-my-calls-going" modified="2027-01-01" />
  <Link href="/resources" className="inline-block underline mt-4">Owner decision resources</Link>
  <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mt-8">My HVAC marketing company isn’t generating enough calls. What should I do?</h1>
  <p className="text-xl leading-relaxed mt-6">Start by calling the number on your AC repair page from a phone outside the office. Verify who answers, what happens after hours and which source dispatch sees. Then compare two complete periods to find where you lost appointments.</p>
  <p className="mt-5 text-gray-700">For HVAC, plumbing and other home-service owners. Compare observed counts, identify the next report to inspect, and bring a better question to your marketing meeting.</p>
  <a href="#diagnostic" className="btn btn-dark mt-6">Compare my numbers</a>
  <section className="mt-12"><h2 className="text-2xl font-bold">Is it seasonality or your agency?</h2><p className="mt-4 leading-relaxed">A drop in calls alone cannot answer that. Compare the same services and sources over complete periods, then inspect demand, visibility, tracking, website actions and call handling separately. Seasonal comparisons also need local weather, comparable prior-year periods and service mix. This tool does not retrieve those reports or diagnose causation.</p></section>
  <section className="mt-8 rounded-2xl bg-[#edf4ed] p-5 leading-7 sm:p-7">
    <h2 className="text-2xl font-bold">Nine fewer appointments with the same number of calls</h2>
    <p className="mt-3">Try the example in the calculator. In both periods, 50 eligible calls came in. The office answered 45 the first time and 30 the second. With a 60% booking rate on answered calls, appointments dropped from 27 to 18.</p>
    <p className="mt-3">In this illustration, the drop happened at pickup. Break the 20 unanswered calls in the second period down by hour. Check which were returned and booked later before calling them lost jobs.</p>
    <p className="mt-3">If eligible calls actually fell, ask for AC repair and replacement results separately by ZIP code. Check whether the busiest repair days coincided with fewer requests for replacement estimates. Then compare those dates with your ad schedule and search visibility.</p>
  </section>
  <CallsDiagnostic/>
  <section className="space-y-5"><h2 className="text-2xl font-bold">Read the pattern before choosing the fix</h2>
    <h3 className="font-bold text-lg">Traffic fell, but call handling held up</h3><p>Inspect Search Console by query and page, and GA4 by source and landing page. Check whether tracking, paid budgets, hours or service areas changed. Your website impressions are not a measurement of the entire market.</p>
    <h3 className="font-bold text-lg">Calls held up, but fewer were answered</h3><p>Review missed calls, time of day, staffing and callback outcomes. In the illustrative example, 50 eligible calls arrive in each period, but answered calls fall from 45 to 30. The answer rate falls from 90% to 60%, while the booking rate among answered calls stays at 60%. That points to call handling as a place to investigate, not proof that marketing is healthy.</p>
    <h3 className="font-bold text-lg">Answering held up, but bookings fell</h3><p>Listen to appropriately authorized recordings and review dispositions. Appointment availability, job fit, geographic coverage and customer objections can affect booking. Do not assume the CSR or agency caused the decline.</p>
    <h3 className="font-bold text-lg">What if you do not have the numbers?</h3><p>Leave them blank. Ask for source-level call logs, booking outcomes and consistent reporting dates. Do not substitute phone-button clicks for actual calls or calendar clicks for completed bookings.</p>
  </section>
  <section className="border-t mt-10 pt-8"><h2 className="text-2xl font-bold">How the calculation works</h2><p className="mt-4">Count change is later minus earlier. Percentage change is that difference divided by the earlier count. A zero earlier count has no defined percentage change. Answer rate is answered eligible calls divided by eligible calls. Booking rate is bookings divided by those answered calls. Rates require matched call sets and positive denominators.</p><p className="mt-4">There is no proprietary score, industry benchmark or statistical significance claim. Source-level visits and calls are not joined, so the tool does not calculate a website conversion rate. Appointment bookings are not completed jobs.</p></section>
  <section className="mt-10 bg-[#eef3ed] p-6 rounded-xl"><h2 className="text-2xl font-bold">Bring the call log and dispatch report</h2><p className="mt-3">Book a 15-minute call to discuss what changed and what evidence to collect next. Your entries are not automatically sent with the booking.</p><Link href="/contact#book" className="btn btn-dark mt-5">Book a 15-Minute Call</Link></section>
  <p className="mt-8"><Link className="underline" href="/how-much-should-hvac-companies-spend-on-marketing#budget-calculator">Estimate an HVAC budget</Link> · <Link className="underline" href="/leaving-my-marketing-agency">Agency transitions</Link> · <Link className="underline" href="/ai-search-methodology">AI-search measurement</Link></p>
</article>}
