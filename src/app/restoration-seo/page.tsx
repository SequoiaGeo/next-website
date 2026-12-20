import Link from "next/link";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import ServiceJsonLd from "@/components/ServiceJsonLd";
import FaqJsonLd from "@/components/FaqJsonLd";
import FieldExpert from "@/components/FieldExpert";

const url = "https://www.sequoiageo.com/restoration-seo";
const description = "Restoration SEO and AI search for water, fire and mold services. Check who gets recommended, where the call goes and whether a crew can respond.";
export const metadata = {
  title: "Restoration SEO and AI Search for Water and Fire Damage | Sequoia GEO",
  description, alternates: { canonical: url }, other: { "dcterms.modified": "2026-12-20" }
};

const searches = [
  ["Who can remove water from my basement tonight?", "Water extraction", "Does the answer name the right emergency number and a town the night crew covers? Can dispatch confirm availability?"],
  ["Who handles smoke odor after a kitchen fire?", "Smoke and fire cleanup", "Does the company describe odor treatment and contents cleaning? Who arranges the inspection?"],
  ["Which local contractor repairs drywall after a leak?", "Reconstruction", "Do the website and public profiles distinguish drying from rebuilding? Which team can quote the repair?"],
];
const faqs = [
  {question:"Should every city have a restoration page?",answer:"Give a city its own page when you can show what a crew handles there, how dispatch works and a local example you have permission to share. Otherwise explain the area on the main service page."},
  {question:"Can I advertise a 24-hour response?",answer:"State what actually happens overnight. A staffed phone, a callback from a technician and a crew arriving on site are different commitments. Check the wording against dispatch records before publishing it."},
  {question:"Do we need separate pages for mold, fire and water damage?",answer:"Separate them when the homeowner needs different help. Explain the services you perform, what the initial visit covers and how to reach the right person. List limits and referral arrangements accurately."},
  {question:"How do you handle insurance work?",answer:"Describe the documentation your team can provide. Avoid predicting what a carrier will cover. Record insurer and third-party administrator assignments separately from homeowners who chose you directly."},
  {question:"What does restoration SEO cost?",answer:"AI Search Foundation is $1,799 a month for one location and trade. Core starts at $4,500 a month and includes Local Services Ads management. Growth costs $6,950 monthly for one brand and website covering up to three locations and two trades. Ad spend and approved software are separate."},
];

export default function RestorationSeoPage() {
  return <>
    <BreadcrumbJsonLd items={[{name:"Home",url:"https://www.sequoiageo.com/"},{name:"Services",url:"https://www.sequoiageo.com/services"},{name:"Restoration SEO",url}]} />
    <ServiceJsonLd serviceType="Restoration SEO and AI search" description={description} url={url} />
    <FaqJsonLd faqs={faqs} />
    <header className="bg-[#0d3023] px-5 py-14 text-white">
      <div className="mx-auto max-w-5xl">
        <p className="font-semibold text-[#f0cb79]">Sequoia GEO · Restoration SEO · December 20, 2026</p>
        <h1 className="my-5 max-w-4xl font-serif text-4xl font-bold leading-tight sm:text-6xl">Who does AI recommend for water damage tonight?</h1>
        <p className="max-w-3xl text-xl leading-8">If a homeowner calls at 11 p.m., can your crew reach that address? We check who appears in Google and AI answers, which number the homeowner sees and whether the promise matches your dispatch coverage.</p>
        <div className="mt-6 flex flex-wrap items-center gap-5">
          <Link href="/ai-search-assessment" className="rounded-lg bg-[#f0cb79] px-5 py-3 font-bold text-[#0d3023]">Get my free AI Search Snapshot</Link>
          <Link href="/contact#book" className="py-3 font-bold underline">Book a 15-minute call</Link>
        </div>
      </div>
    </header>
    <article className="mx-auto max-w-5xl space-y-10 px-5 py-10 text-lg leading-8 text-[#0d3023]">
      <section>
        <h2 className="font-serif text-3xl font-bold">Three searches that should reach different people</h2>
        <p className="mt-3">Try these questions in a town you serve. Leave your company name out. Record which companies appear, which sources the answer cites and which details could send the caller to the wrong team.</p>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {searches.map(([query,service,test])=><div key={service} className="rounded-2xl border border-[#c5d5c8] bg-[#f6f6ef] p-5">
            <p className="text-base font-bold text-[#24593b]">{service}</p>
            <h3 className="my-3 font-serif text-2xl font-bold">“{query}”</h3>
            <p className="text-base leading-7">{test}</p>
          </div>)}
        </div>
        <p className="mt-3 text-base">These are examples you can run. See <Link className="font-bold underline" href="/geo-for-restoration">how we check AI recommendations for restoration contractors</Link>.</p>
      </section>
      <section>
        <h2 className="font-serif text-3xl font-bold">What we would fix first</h2>
        <ol className="mt-4 list-decimal space-y-4 pl-5 marker:font-bold">
          <li><strong>Resolve conflicting hours and phone numbers.</strong> Compare your Google Business Profile, website and directory listings with the actual on-call schedule. Give emergency callers a working phone link near the top of the mobile page.</li>
          <li><strong>Show the work a crew can take.</strong> Explain when you provide water removal, structural drying, fire cleanup or reconstruction. Use approved project photos and a description of the job. Leave homeowner identities, addresses and claim details out.</li>
          <li><strong>Check the local search results.</strong> Fix broken service links, indexing issues and duplicate pages. Make the service area, business identity and hours consistent in visible text and structured data. Ask publishers to correct conflicting listings and verify each change.</li>
          <li><strong>Repeat the searches.</strong> Compare the same questions by city and platform. Save the dates, businesses named and cited sources. One answer can change tomorrow. No agency can guarantee placement.</li>
        </ol>
      </section>
      <FieldExpert job="water mitigation or reconstruction" />
      <section>
        <h2 className="font-serif text-3xl font-bold">Which jobs came from local search?</h2>
        <p className="mt-4">An adjuster sends a homeowner your name. The homeowner finds your phone number on Google and calls twice. Keep the adjuster as the original source, record Google as the way they reached you and count one request.</p>
        <p className="mt-4">Use the same approach if someone mentions ChatGPT. Ask how they first heard about you. Review each distinct request against the service area, job type and dispatch record. A booked inspection and a signed mitigation job are separate outcomes.</p>
        <p className="mt-4">Group results by direct homeowner inquiries, plumber referrals, insurer assignments and other sources. Flag unknowns. Compare qualified requests, appointments and jobs booked for each group. A storm can change demand across all of them.</p>
        <Link href="/research/ai-search-booked-jobs" className="mt-5 inline-block font-bold underline">Use the call worksheet and see an HVAC example</Link>
      </section>
      <section>
        <h2 className="mb-4 font-serif text-3xl font-bold">Questions restoration owners ask</h2>
        {faqs.map(({question,answer})=><details className="border-t py-4" key={question}><summary className="cursor-pointer font-semibold">{question}</summary><p className="mt-3">{answer}</p></details>)}
      </section>
      <section className="rounded-2xl bg-[#edf4ed] p-6">
        <h2 className="font-serif text-3xl font-bold">Start with one service and one city</h2>
        <p className="my-4">We check 10 to 20 homeowner questions and email you the companies named, sources cited and three priorities within two business days. No call required.</p>
        <div className="flex flex-wrap items-center gap-5">
          <Link href="/ai-search-assessment" className="rounded-lg bg-[#0d3023] px-5 py-3 font-bold text-white">Get my free AI Search Snapshot</Link>
          <Link href="/pricing#comparison" className="font-semibold underline">Compare monthly plans</Link>
        </div>
      </section>
    </article>
  </>;
}
