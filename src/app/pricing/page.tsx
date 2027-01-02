import AiSearchTrustPanel from "@/components/AiSearchTrustPanel";
import PageUpdate from "@/components/PageUpdate";
import Link from "next/link";
import SearchPlans from "@/components/SearchPlans";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import PlanComparison from "@/components/PlanComparison";
import FaqJsonLd from "@/components/FaqJsonLd";


export const metadata = {
  other: { "dcterms.modified": "2027-01-02" },
  title: "AI Search Pricing for Home Services | Sequoia GEO",
  description: "Compare AI Search Foundation at $1,799 a month with Core from $4,500. See monthly work, second location costs, notice terms and the work guarantee.",
  alternates: {canonical:"https://www.sequoiageo.com/pricing"},
};

const workGuarantee = "If we miss a named deliverable within our control, notify us within 15 days after the monthly report. We will complete it without an extra charge, agree on a comparable substitute or credit the portion of the fee attributable to work we cannot complete. We cannot guarantee rankings, AI recommendations, citations, calls, leads or booked jobs.";
const ownership = {
  question: "Who owns my website and accounts if I leave?",
  answer: "You keep your domain, website, Google Business Profile, Google Ads and Local Services Ads accounts, Search Console, analytics, call-tracking account and your data. You grant Sequoia GEO manager or delegated access where available. Our access ends when the engagement ends. Published pages stay on your site. Ownership of work we create transfers when the applicable invoice is paid in full, subject to your signed agreement.",
};
const faqs = [
  {question:"What would three locations and two trades cost?",answer:"We provide a written quote based on the markets, trades and profiles you want us to cover. Core starts at $4,500 per month for one location and one trade. A second location adds $1,950 per month. Ad spend and approved software are separate."},
  {question:"Can I choose Foundation if I have more than one location?",answer:"Yes. Choose one location, one Google Business Profile and one trade for us to work on. Your fleet size does not limit which plan you can buy."},
  {question:"Can I keep my current agency?",answer:"Yes. You can take the free Snapshot or the $750 written review to your team. If we also implement changes, we agree who owns each task before starting."},
  {question:"What do you need from me?",answer:"For the free Snapshot, share your name, email, business name, trade, city and state. Your website and phone are optional. For monthly work we agree on access to your site, Google Business Profile and relevant call and booking records. Never send passwords through the form."},
  {question:"What does the monthly report show?",answer:"See what changed, where competitors appeared and which sources were cited. We separate phone taps from inquiries and identify booked jobs when your records support the match."},
  {question:"Can Core cover two locations?",answer:"Yes. Core starts at $4,500 a month for one location. A second location costs $1,950 a month, bringing the starting total to $6,450 per month plus ad spend and approved software."},


  {question:"Is the Owner Review required?",answer:"No. Start Foundation directly or apply the $750 review credit by starting Foundation within 30 days of your review. Your first monthly bill after the credit is $1,049."},
];
const catalog = {
  "@context":"https://schema.org", "@type":"OfferCatalog", name:"Sequoia GEO service options",
  itemListElement:[
    { name: "AI Search Snapshot", price: 0, unit: "one time" },
    { name: "Owner Review", price: 750, unit: "one time" },
    { name: "AI Search Foundation", price: 1799, unit: "month" },
    { name: "Core marketing execution", price: 4500, unit: "month" },
    { name: "Additional Core location", price: 1950, unit: "month" },
    { name: "Google Ads management with Core", price: 1500, unit: "month" },
    { name: "Fractional CMO leadership", price: 7000, unit: "month" },
    { name: "Leadership and Core", price: 11500, unit: "month" },
  ].map(({name,price,unit})=>({
    "@type":"Offer",itemOffered:{"@type":"Service",name},
    priceSpecification:{"@type":"UnitPriceSpecification",priceCurrency:"USD",unitText:unit,...([1500,4500,7000,11500].includes(price)?{minPrice:price}:{price})}
  }))
};
export default function PricingPage(){
  return <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(catalog)}}/>
    <PageUpdate path="/pricing" modified="2027-01-02" />
      <BreadcrumbJsonLd items={[{name:"Home",url:"https://www.sequoiageo.com/"},{name:"Pricing",url:"https://www.sequoiageo.com/pricing"}]} />
    <FaqJsonLd faqs={[ownership, ...faqs]}/>
    <section className="bg-[#0D2318] px-5 py-16 text-white">
      <div className="mx-auto max-w-6xl">
        <p className="mb-4 font-semibold text-[#f0cb79]">Sequoia GEO · Updated January 2, 2027</p>
        <h1 className="max-w-4xl font-serif text-4xl font-bold sm:text-6xl">AI search pricing for home service companies</h1>
        <p className="mt-5 max-w-3xl text-lg">For HVAC, plumbing and other home service companies. Existing clients keep their signed terms.</p>
        <p className="my-6 max-w-3xl text-xl">Start free with a Snapshot. Get a written plan for $750 once, or have us put it to work from $1,799 a month.</p>
        <p className="mb-5 text-lg"><Link className="font-bold underline underline-offset-4" href="#add-ons">Managing multiple locations? See what a second Core location adds.</Link></p>
        <Link className="inline-block rounded-lg bg-[#C8EDD2] px-5 py-4 font-bold text-[#0D2318]" href="/ai-search-assessment">Get My Free AI Search Snapshot</Link>
        <Link className="inline-block p-4 font-semibold underline" href="#comparison">Compare deliverables</Link>
        <Link className="inline-block p-4 font-semibold underline" href="#account-ownership">What do I keep if I leave?</Link>
        <p className="mt-5 text-[#c8edd2]"><Link className="underline" href="/research/sample-snapshot">Preview the free Snapshot</Link> · <Link className="underline" href="/research/car-and-air">See a client visibility study</Link></p>
      </div>
    </section>
    <SearchPlans detail/>
    <aside className="mx-auto max-w-5xl px-5 pb-10 text-[#0d2318]">
      <h2 className="font-serif text-2xl font-bold">See the work behind the monthly reports</h2>
      <div className="mt-5 grid gap-5 sm:grid-cols-2">
        <Link className="rounded-xl border border-[#bdd0c4] p-5" href="/research/car-and-air">
          <strong className="block underline">AI visibility checks</strong>
          <p className="mt-2">In December 2026, ChatGPT named one shop in 13 of 14 luxury detailing answers and zero of 14 ceramic coating answers. See the questions behind the difference.</p>
        </Link>
        <Link className="rounded-xl border border-[#bdd0c4] p-5" href="/case-studies/window-insulation-company">
          <strong className="block underline">Paid campaign review</strong>
          <p className="mt-2">One contractor’s cost per verified inquiry fell <strong>39%</strong>, from $125.38 in February to $76.04 in March 2026. With less ad spend, inquiries fell from 242 to 98.</p>
        </Link>
      </div>
      <p className="mt-3">These are examples of work across engagements. The comparison above defines what each plan includes.</p>
    </aside>
    <section id="account-ownership" aria-labelledby="ownership-question" className="scroll-mt-28 bg-[#f8f5ed] px-5 py-10 text-[#0D2318]">
      <div className="mx-auto max-w-5xl border-l-4 border-[#ba8838] pl-5 sm:pl-8">
        <h2 id="ownership-question" className="font-serif text-2xl font-bold sm:text-3xl">{ownership.question}</h2>
        <p className="mt-4 max-w-3xl text-lg leading-relaxed">{ownership.answer}</p>
        <p className="mt-3 max-w-3xl text-lg leading-relaxed">
          You pay ad platforms and your call-tracking provider directly.{" "}
          <Link className="font-semibold underline underline-offset-4" href="/terms-conditions#account-ownership">Read the account and ownership terms</Link>.
        </p>
      </div>
    </section>
    <section aria-labelledby="combined-search" className="mx-auto max-w-5xl px-5 pt-10 text-lg leading-8 text-[#0D2318]">
      <h2 id="combined-search" className="scroll-mt-32 font-serif text-3xl font-bold">Can one agency handle local SEO, Google Business Profile and AI search?</h2>
      <p className="mt-4">Yes. For one trade at one location, Sequoia GEO’s Foundation plan costs $1,799 a month. We work on two website pages, publish four Google Business Profile posts and check 25 homeowner questions each month. Your office handles calls and records appointments.</p>
      <p className="mt-3">Want us to check which calls led to work? Core starts at $4,500 a month. We review up to 20 calls or transcripts each month and match jobs to leads in one compatible CRM when the records allow. Both plans start with 90 days.</p>
      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 font-semibold underline underline-offset-4">
        <Link href="/agency-guides/hvac-ai-search#compare-providers">Compare five HVAC agencies</Link>
        <Link href="/research/ai-search-booked-jobs#one-job">See how we counted a repeat caller</Link>
        <a href="#guarantee">Read the early exit terms</a>
      </div>
    </section>
    <PlanComparison/>
    <section className="mx-auto max-w-5xl scroll-mt-28 space-y-5 px-5 pt-14 text-lg leading-relaxed text-[#0D2318]" id="add-ons">
      {/* Keep existing bookmarks pointing to the multi-location options. */}
      <h2 id="growth" className="scroll-mt-32 font-serif text-3xl font-bold">What changes your monthly cost?</h2>
      <p>Fifty trucks working from one office still count as one location. Price the trades, profiles and call volume you need covered. Compare <Link className="font-semibold underline" href="/agency-guides/plumbing-ai-search#plumbing-fleet">plumbing agency costs by fleet size</Link> or see <Link className="font-semibold underline" href="/blog/fifty-truck-hvac-agency-scope">how to scope a 50-truck HVAC shop</Link>.</p>
      <div className="grid gap-5 md:grid-cols-2">
        <article className="rounded-2xl bg-[#edf4ed] p-6">
          <h3 className="text-xl font-bold">Another Core location</h3>
          <p className="my-3 text-3xl font-bold">+$1,950/month</p>
          <p>The second location gets its own market, Google Business Profile and Local Services Ads management. Each month we check 25 local questions, work on two pages, publish eight posts, provide uncapped automated review replies and pursue five citation or digital PR opportunities.</p>
          <p className="mt-3">You get separate location reporting. Both locations share the owner meeting, quarterly analysis and technical work.</p>
        </article>
        <article className="rounded-2xl bg-[#edf4ed] p-6">
          <h3 className="text-xl font-bold">Google Ads with Core</h3>
          <p className="my-3 text-3xl font-bold">From $1,500/month</p>
          <p>Add this to Core ($4,500/month). For one location, trade and account, we manage search campaigns, landing page alignment, call and conversion tracking, optimization and reporting.</p>
          <p className="mt-3">We confirm the budget and campaign scope in writing. You pay ad spend directly to Google.</p>
        </article>
      </div>
      <p>Monthly monitoring covers ChatGPT, Gemini and Google AI Overviews. The Owner Review adds Perplexity.</p>
      <p>Ask for a written quote for three or more locations, additional trades or profiles beyond plan limits, or Meta campaigns.</p>
      <p><strong>Core includes revenue matching for one compatible CRM.</strong> We match inquiries to booked jobs and invoices when the records share an identifier. We flag records we cannot match. Custom integrations and historical cleanup are quoted separately.</p>
      <p>Automated review replies have no monthly cap across included profiles. Sensitive or disputed reviews go to you for approval.</p>
    </section>
    <section className="mx-auto max-w-5xl space-y-6 px-5 py-14 text-lg leading-relaxed text-[#0D2318]">
      <h2 id="leadership" className="scroll-mt-28 font-serif text-3xl font-bold">Need someone to lead the whole marketing team?</h2>
      <p><strong>Fractional CMO leadership starts at $7,000 per month.</strong> Aaron directs your existing team and agencies, sets a rolling 90-day plan and makes budget recommendations. You get weekly decision meetings and a monthly performance review. Leadership includes matching inquiries and booked jobs to revenue where your CRM records permit. You approve spending and hiring. Six-month initial term, then month to month. Give 30 days of written notice to end service at or after the initial term. You can give notice during the term.</p>
      <p><strong>Leadership and Core together start at $11,500 per month.</strong> You get both scopes with a shared scorecard. Each keeps its initial term. You can buy either separately.</p>
      <div id="guarantee" className="scroll-mt-28 space-y-4 rounded-2xl border border-[#bed2c3] p-6">
        <h2 className="font-serif text-3xl font-bold">30-day early exit and work guarantee</h2>
        <p>For Foundation, Core or leadership, you can give written notice on or before day 30 to end the service early. Fees continue for the 30-day notice period. For example, notice on day 30 means fees through day 60. We continue work during notice unless you request a pause in writing.</p>
        <p>We do not refund completed work. You keep your accounts, website, data and paid-for final work. If you stay beyond the early exit window, your initial term applies. Foundation and Core each start with 90 days. Leadership starts with six months. Each continues month to month afterward. For Core and leadership, you can give 30 days of written notice during the initial term to end at or after its completion.</p>
        <h3 className="font-bold">What happens if we miss agreed work?</h3>
        <p>{workGuarantee}</p>
        <p>We document delays due to missing access, publisher decisions or platform restrictions and explain the next step. These decisions are outside our control.</p>
      </div>
      <Link className="inline-block font-bold underline" href="/contact#book">Book a 15-minute call with Aaron</Link>
      <h2 className="font-serif text-3xl font-bold">Standalone website projects</h2>
      <p>Website setup starts at $2,500. Custom website projects start at $7,500. Both are one-time projects with a written scope. Monthly AI Search Foundation is a separate service.</p>
      <h2 className="font-serif text-3xl font-bold">Before you start</h2>
      {faqs.map(f=><details className="border-b pb-5" key={f.question}><summary className="cursor-pointer font-bold">{f.question}</summary><p className="mt-3">{f.answer}</p></details>)}
    </section>
    <AiSearchTrustPanel compact />
  </>;
}
