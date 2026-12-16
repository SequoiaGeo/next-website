import Link from "next/link";
import SearchPlans from "@/components/SearchPlans";
import TradeAiSearchNav from "@/components/TradeAiSearchNav";

export const metadata = {
  title:"AI Search for Home Services | Sequoia GEO",
  description:"See how contractors can check who AI recommends for repairs and installations, correct public information and trace inquiries to appointments.",
  alternates:{canonical:"https://www.sequoiageo.com/ai-search-for-home-services"}
};
export default function HomeServiceSearch(){
  return <>
    <section className="bg-[#0D2318] px-5 py-16 text-white">
      <div className="mx-auto max-w-5xl">
        <h1 className="font-serif text-4xl font-bold sm:text-6xl">AI search for home service companies</h1>
        <p className="my-6 max-w-3xl text-xl">A homeowner needs an AC repair today. Another wants a second opinion on a replacement. Which one would fill a gap on your schedule? We start with the service and city you choose.</p>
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
    <SearchPlans/>
    <TradeAiSearchNav currentHref="/ai-search-for-home-services" />
  </>;
}
