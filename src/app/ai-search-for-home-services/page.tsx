import ServiceJsonLd from "@/components/ServiceJsonLd";
import PageUpdate from "@/components/PageUpdate";
import Link from "next/link";
import FaqJsonLd from "@/components/FaqJsonLd";
import TradeAiSearchNav from "@/components/TradeAiSearchNav";

export const metadata = {
  other: { "dcterms.modified": "2027-01-02" },
  title:"AI Search for Home Services | Sequoia GEO",
  description:"See how contractors can check who AI recommends for repairs and installations, correct public information and trace inquiries to appointments.",
  alternates:{canonical:"https://www.sequoiageo.com/ai-search-for-home-services"}
};
const faqs = [
  {question: "Who at Sequoia GEO works with HVAC and plumbing companies?", answer: "Aaron Husak leads Sequoia GEO. He ran Balanced Comfort for 13 years. He reviews which jobs your crews want, who AI recommends for those jobs and how you can match inquiries to appointments."},
  {question: "How do I check whether AI recommends my business?", answer: "Choose one job and one city. Ask the same question on different days without naming your company. Save the date, the full answer, which contractors it recommends and the sites it cites. Check whether those sources describe your services and hours accurately."},
  {question: "Which platforms do you check?", answer: "Monthly monitoring covers ChatGPT, Gemini and Google AI Overviews. The optional one-time Owner Review also checks Perplexity."},
  {question: "Does appearing in an answer mean we got a customer?", answer: "No. Ask new callers how they found you before suggesting a source. Keep that answer alongside the contact channel. Match the inquiry to your appointment record before counting a booked job."},
];
const plans = [
  ["Snapshot", "Free", "10 to 20 local questions and three priorities by email within two business days"],
  ["Owner Review", "$750 once", "Written assessment and a plan your team can use"],
  ["Foundation", "$1,799/month", "One location and trade, 25 questions and two pages each month"],
  ["Core", "From $4,500/month", "One location, 50 questions and Local Services Ads management"],
];
export default function HomeServiceSearch(){
  return <>
    <PageUpdate path="/ai-search-for-home-services" modified="2027-01-02" />
    <ServiceJsonLd serviceType="AI search visibility for HVAC, plumbing and home service companies" description="Sequoia GEO checks local recommendations in ChatGPT, Gemini and Google AI Overviews, improves service pages and business listings, and compares answers with the same questions over time." url="https://www.sequoiageo.com/ai-search-for-home-services" />
      <section className="bg-[#0D2318] px-5 py-16 text-white">
      <div className="mx-auto max-w-5xl">
        <p className="mb-4 font-semibold text-[#f0cb79]">Sequoia GEO · Updated January 2, 2027</p>
        <h1 className="font-serif text-4xl font-bold sm:text-6xl">AI search for home service companies</h1>
        <p className="my-6 max-w-3xl text-xl">Sequoia GEO helps home service companies get found in ChatGPT, Gemini and Google AI Overviews. We test local questions, check the sources each answer cites, correct service pages and business listings, then repeat the searches.</p>
        <p className="mb-6 max-w-3xl text-lg text-[#c8edd2]">If you rely on referrals and have room for more jobs, see who gets recommended when a homeowner has no one to ask. Foundation covers 25 fixed homeowner questions each month for one trade and location. <Link href="/pricing#foundation" className="underline">$1,799 per month</Link>.</p>
        <Link className="inline-block rounded-lg bg-[#C8EDD2] px-6 py-4 font-bold text-[#0D2318]" href="/scorecard">Run Sequoia Scorecard</Link>
        <p className="mt-4">Start with your website. No email required. Prefer a personal review? <Link className="underline" href="/ai-search-assessment">Get a free AI Search Snapshot</Link>.</p>
      </div>
    </section>
    <article className="mx-auto max-w-4xl space-y-5 px-5 py-14 text-lg leading-relaxed text-[#0D2318]">
      <h2 className="font-serif text-3xl font-bold">What can you verify before hiring us?</h2>
      <p>You may see this work called answer engine optimization (AEO), generative engine optimization (GEO) or AI SEO. Start with a job you have room to book. Does the agency show you the actual search, update the page and check again?</p>
      <p>Compare <Link className="underline" href="/agency-guides/hvac-ai-search">HVAC agencies</Link> or <Link className="underline" href="/agency-guides/plumbing-ai-search">plumbing agencies</Link> by monitoring, implementation, fees and terms.</p>
      <p>Need one company to manage your site and Google profile too? <Link className="font-semibold underline" href="/blog/one-agency-local-seo-google-profile-ai-search">Give each bidder the same three-part assignment</Link>.</p>
      <p>These three records show why the distinction matters.</p>
      <dl className="divide-y divide-[#bcd2c1] rounded-xl border border-[#bcd2c1] bg-[#f7faf6] px-5">
        <div className="py-5"><dt className="font-bold">Which companies did AI name?</dt><dd><strong>53% more mentions in Gemini answers.</strong> Gemini named Car and Air, an automotive detailing shop, in 116 of 392 answers in December 2026, up from 76 of 392 in November. <Link href="/research/car-and-air" className="font-semibold underline">Check all 28 questions and platform counts</Link>.</dd></div>
        <div className="py-5"><dt className="font-bold">What happens after a homeowner clicks?</dt><dd>We tested four mobile paths for Amazing Air Solutions so visitors can check service fees and request a visit. <Link href="/case-studies/amazing-air-solutions" className="font-semibold underline">See how the service request works</Link>.</dd></div>
        <div className="py-5"><dt className="font-bold">Did more people call the plumber?</dt><dd>In May 2026, KABAM’s owner reported higher weekly call volume. His Google profile measures taps. <Link href="/case-studies/kabam-plumbing" className="font-semibold underline">Hear the owner and see what the records support</Link>.</dd></div>
      </dl>
      <p>For a <Link className="underline" href="/ai-seo-for-hvac">heating and cooling company</Link>, we compare emergency repair with scheduled replacement. For a <Link className="underline" href="/geo-for-plumbers">plumbing shop</Link>, compare drain cleaning with water heater installation. A single score could hide the gap between them.</p>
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
        <p>Core includes revenue matching for one compatible CRM. A second Core location adds $1,950 per month. Three or more locations or additional trades require a written quote. Ad spend is separate. <Link className="font-bold underline" href="/pricing">Compare all deliverables, terms and exclusions</Link>.</p>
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
