import Link from "next/link";
import SearchPlans from "@/components/SearchPlans";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import { offerFaqs } from "@/lib/marketing-offer";
import FaqJsonLd from "@/components/FaqJsonLd";
import AiSearchTrustPanel from "@/components/AiSearchTrustPanel";

export const metadata = {
  title: "AI Search Pricing for Home Services | Sequoia GEO",
  description: "Compare the free AI Search Snapshot, $750 Owner Review, $1,799 monthly Foundation and Core marketing execution from $4,500 a month.",
  alternates: {canonical:"https://www.sequoiageo.com/pricing"},
};

const faqs = [
  {question:"Can I keep my current agency?",answer:"Yes. You can take the free Snapshot or the $750 written review to your team. If we also implement changes, we agree who owns each task before starting."},
  {question:"What do you need from me?",answer:"For the free review, tell us your trade, service area and business. For monthly work we agree on access to your site, Google Business Profile and relevant call and booking records. Never send passwords through the form."},
  {question:"What does the monthly report show?",answer:"See what changed, where competitors appeared and which sources were cited. We separate phone taps from inquiries and identify booked jobs when your records support the match."},
  ...offerFaqs.filter(f=>f.question.toLowerCase().includes("guarantee"))
];
const catalog = {
  "@context":"https://schema.org", "@type":"OfferCatalog", name:"Sequoia GEO service options",
  itemListElement:[
    { name: "AI Search Snapshot", price: 0, unit: "one time" },
    { name: "Owner Review", price: 750, unit: "one time" },
    { name: "AI Search Foundation", price: 1799, unit: "month" },
    { name: "Core marketing execution", price: 4500, unit: "month" },
    { name: "Fractional CMO leadership", price: 7000, unit: "month" },
    { name: "Leadership and Core", price: 11500, unit: "month" },
  ].map(({name,price,unit})=>({
    "@type":"Offer",itemOffered:{"@type":"Service",name},
    priceSpecification:{"@type":"UnitPriceSpecification",priceCurrency:"USD",unitText:unit,...(price>=4500?{minPrice:price}:{price})}
  }))
};
export default function PricingPage(){
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(catalog)}}/>
    <BreadcrumbJsonLd items={[{name:"Home",url:"https://www.sequoiageo.com/"},{name:"Pricing",url:"https://www.sequoiageo.com/pricing"}]} />
    <FaqJsonLd faqs={faqs}/>
    <section className="bg-[#0D2318] px-5 py-16 text-white">
      <div className="mx-auto max-w-6xl">
        <h1 className="max-w-4xl font-serif text-4xl font-bold sm:text-6xl">AI search pricing for home service companies</h1>
        <p className="my-6 max-w-3xl text-xl">See who gets recommended in your service area for free. A written Owner Review costs $750 once. Monthly implementation starts at $1,799.</p>
        <Link className="inline-block rounded-lg bg-[#C8EDD2] px-5 py-4 font-bold text-[#0D2318]" href="/ai-search-assessment">Get My Free AI Search Snapshot</Link>
        <Link className="inline-block p-4 font-semibold underline" href="#pricing-plans">Compare deliverables</Link>
      </div>
    </section>
    <SearchPlans detail/>
    <section className="mx-auto max-w-5xl space-y-6 px-5 py-14 text-lg leading-relaxed text-[#0D2318]">
      <h2 className="font-serif text-3xl font-bold">Need someone to lead the whole marketing team?</h2>
      <p><strong>Fractional CMO leadership starts at $7,000 per month.</strong> Aaron directs your existing team and agencies, sets a rolling 90-day plan and makes budget recommendations. You get weekly decision meetings and a monthly performance review. You approve spending and hiring. Six-month initial term, then month to month.</p>
      <p><strong>Leadership and Core together start at $11,500 per month.</strong> You get both scopes with a shared scorecard. Each keeps its initial term. You can buy either separately.</p>
      <p>Ask Aaron to walk through the leadership Satisfaction Guarantee and the cancellation and notice terms in your written agreement before signing.</p>
      <Link className="inline-block font-bold underline" href="/contact#book">Book a 15-minute call with Aaron</Link>
      <h2 className="font-serif text-3xl font-bold">Standalone website projects</h2>
      <p>Website setup starts at $2,500. Custom website projects start at $7,500. Both are one-time projects with a written scope. Monthly AI Search Foundation is a separate service.</p>
      <h2 className="font-serif text-3xl font-bold">Before you start</h2>
      {faqs.map(f=><details className="border-b pb-5" key={f.question}><summary className="cursor-pointer font-bold">{f.question}</summary><p className="mt-3">{f.answer}</p></details>)}
    </section>
    <AiSearchTrustPanel />
  </>;
}
