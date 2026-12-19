import PageUpdate from "@/components/PageUpdate";
import Link from "next/link";
import FaqJsonLd from "@/components/FaqJsonLd";
import TradeAiSearchNav from "@/components/TradeAiSearchNav";

export const metadata = {
  other: { "dcterms.modified": "2026-12-19" },
  title:"AI Search for Home Services | Sequoia GEO",
  description:"See how contractors can check who AI recommends for repairs and installations, correct public information and trace inquiries to appointments.",
  alternates:{canonical:"https://www.sequoiageo.com/ai-search-for-home-services"}
};
const faqs = [
  {question: "How do I check whether AI recommends my business?", answer: "Choose one job and one city. Ask the same question on different days without naming your company. Save the date, the full answer, which contractors it recommends and the sites it cites. Check whether those sources describe your services and hours accurately."},
  {question: "Which platforms do you check?", answer: "Monthly monitoring covers ChatGPT, Gemini and Google AI Overviews. The optional one-time Owner Review also checks Perplexity."},
  {question: "Does appearing in an answer mean we got a customer?", answer: "No. Ask new callers how they found you before suggesting a source. Keep that answer alongside the contact channel. Match the inquiry to your appointment record before counting a booked job."},
];
const plans = [
  ["Snapshot", "Free", "10 to 20 local questions and three priorities by email within two business days"],
  ["Owner Review", "$750 once", "Written assessment and a plan your team can use"],
  ["Foundation", "$1,799/month", "One location and trade, 25 questions and two pages each month"],
  ["Core", "From $4,500/month", "One location, 50 questions and Local Services Ads management"],
  ["Growth", "$6,950/month", "Up to three locations and two trades sharing 100 questions"],
];
export default function HomeServiceSearch(){
  return <>
    <PageUpdate path="/ai-search-for-home-services" />
      <section className="bg-[#0D2318] px-5 py-16 text-white">
      <div className="mx-auto max-w-5xl">
        <p className="mb-4 font-semibold text-[#f0cb79]">Sequoia GEO · Updated December 19, 2026</p>
        <h1 className="font-serif text-4xl font-bold sm:text-6xl">AI search for home service companies</h1>
        <p className="my-6 max-w-3xl text-xl">A homeowner needs an AC repair today. Another wants a second opinion on a replacement. Which one would fill a gap on your schedule? We start with the service and city you choose.</p>
        <p className="mb-6 max-w-3xl text-lg text-[#c8edd2]">Best fit for shops running 10 to 30 trucks. Monthly work starts at $1,799. <Link className="underline" href="/research/car-and-air">See why Gemini and ChatGPT moved in opposite directions for Car and Air.</Link></p>
        <Link className="inline-block rounded-lg bg-[#C8EDD2] px-6 py-4 font-bold text-[#0D2318]" href="/ai-search-assessment">Get My Free AI Search Snapshot</Link>
      </div>
    </section>
    <article className="mx-auto max-w-4xl space-y-5 px-5 py-14 text-lg leading-relaxed text-[#0D2318]">
      <h2 className="font-serif text-3xl font-bold">One city, two very different searches</h2>
      <p>Imagine a homeowner asking who can repair a leak tonight. We compare the businesses recommended with their published hours and emergency coverage. If an answer promises an overnight visit but dispatch takes messages until morning, we find the conflicting source and request a correction.</p>
      <p>For a water heater installation, we look for local projects, equipment experience and an estimate request that reaches the right team. An emergency call button alone won’t tell a homeowner how to compare installers.</p>
      <h2 className="font-serif text-3xl font-bold">What happens after the first check?</h2>
      <p>We repeat the questions on a regular schedule. We document who gets named, which sources are cited and what changed on your website and profiles. When booking records are available we check whether inquiries became appointments. Calls without source evidence stay unattributed.</p>
      <p><Link className="font-semibold underline" href="/ai-search-methodology">See the measurement method</Link> or <Link href="/geo-agency" className="font-semibold underline">review our technical approach</Link>.</p>
    </article>
    <section className="bg-[#eef4eb] px-5 py-12 text-[#0d2318]">
      <div className="mx-auto max-w-4xl">
        <h2 className="font-serif text-3xl font-bold">Choose how much to hand off</h2>
        <table className="my-6 w-full table-fixed text-left leading-6">
          <caption className="sr-only">Sequoia GEO service options, fees in US dollars and scope</caption>
          <thead className="bg-[#0d2318] text-white"><tr><th scope="col" className="w-[45%] p-3 sm:w-1/3">Plan and fee</th><th scope="col" className="p-3">What you get</th></tr></thead>
          <tbody>{plans.map(([name,fee,scope])=><tr key={name} className="border-b border-[#d1dacd] bg-white align-top"><th className="p-3" scope="row">{name}<span className="block font-normal">{fee}</span></th><td className="p-3">{scope}</td></tr>)}</tbody>
        </table>
        <p>Core and Growth include revenue matching for one compatible CRM. Ad spend is separate. <Link className="font-bold underline" href="/pricing">Compare all deliverables, terms and exclusions</Link>.</p>
      </div>
    </section>
    <section className="mx-auto max-w-4xl px-5 py-12 text-[#0d2318]">
      <FaqJsonLd faqs={faqs} />
      <h2 className="mb-5 font-serif text-3xl font-bold">Questions from the service desk</h2>
      {faqs.map(({question,answer})=><div key={question} className="border-t py-5"><h3 className="text-xl font-bold">{question}</h3><p className="mt-2 text-lg leading-8">{answer}</p></div>)}
      <Link href="/research/sample-snapshot" className="font-bold underline">See five real San Antonio AC repair questions</Link>
    </section>
    <TradeAiSearchNav currentHref="/ai-search-for-home-services" />
  </>;
}
