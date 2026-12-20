import { foundation } from "@/data/ai-scope";
import Link from "next/link";

const offers = [
  {
    id: "snapshot", name: "Free AI Search Snapshot", price: "Free", cadence: "By email",
    fit: "You want to see who comes up before committing to a project.",
    scope: ["Aaron checks 10 to 20 local homeowner questions. Within two business days, we email who appeared, sources cited and three priorities. No account access or call required."],
    action: "Get My Free AI Search Snapshot", href: "/ai-search-assessment",
  },
  {
    id: "owner-review", name: "Owner Review", price: "$750", cadence: "One time",
    fit: "You have a team to do the work and want a written plan you can hand them.",
    scope: ["A dated check of ChatGPT, Google AI, Gemini and Perplexity, including questions, markets and available answers.", "Aaron compares your website, Google profile, reviews and listings. You get a fix list, a booking worksheet and a decision call.", "Start Foundation within 30 days for a $750 credit. Your first month costs $1,049."],
    action: "Discuss the $750 review", href: "/contact#book",
  },
  {
    id: "foundation", name: "AI Search Foundation", price: "$1,799", cadence: "Per month. 90-day initial term.",
    fit: "You have one location and one trade. Your team handles calls and follow-up.",
    scope: ["Setup is included. We check 25 questions each month and compare five local competitors.", foundation.monthly + " You get a one-page report and a 30-minute review with Aaron."],
    action: "Discuss Foundation with Aaron", href: "/contact#book",
  },
  {
    id: "core", name: "Core marketing execution", price: "$4,500", cadence: "Per month. 90-day initial term.",
    fit: "You want local search, Local Services Ads and a review of which inquiries turn into booked jobs.",
    scope: ["One location and trade. We check 50 questions, work on four pages and review up to 20 tracked calls per month."],
    action: "Discuss Core execution", href: "/contact#book",
  },
  {
    id: "growth", name: "AI Search Growth", price: "$6,950", cadence: "Per month for all included locations. 90-day initial term.",
    fit: "Run up to three locations and two trades under one brand and website. See which markets generate qualified calls and booked jobs.",
    scope: ["One monthly allowance across the business. We check 100 questions, work on eight pages and review up to 40 tracked calls. Local Services Ads management covers all included locations."],
    action: "Discuss Growth with Aaron", href: "/contact#book",
  },
];

export default function SearchPlans({ detail = false }: {detail?: boolean}) {
  return <section id="pricing-plans" className="bg-[#fafaf8] px-5 py-14 text-[#0D2318]">
    <div className="mx-auto max-w-6xl">
      <h2 className="font-serif text-3xl font-bold sm:text-4xl">What would you like us to handle?</h2>
      {detail && <nav aria-label="Choose a plan by need" className="mt-5 flex flex-wrap gap-3 text-base font-semibold">
        {[
          ["snapshot","See who gets named"],
          ["owner-review","Get a written plan"],
          ["foundation","Improve local visibility"],
          ["core","Manage marketing for one location"],
          ["growth","Cover up to three locations"],
        ].map(([id,label])=><a key={id} className="rounded-lg border border-[#1A5C3A] bg-white px-4 py-3 underline underline-offset-4 hover:bg-[#e7f4e9]" href={"#"+id}>{label}</a>)}
      </nav>}
      <p className="my-5 max-w-3xl text-lg">We typically work with home service teams running 10 to 30 trucks. You can start any monthly plan directly.</p>
      <p className="mb-6 max-w-3xl leading-relaxed">{detail ? "Comparing answer engine optimization (AEO) and generative engine optimization (GEO) proposals? Check the number of questions, the platforms and who makes the changes. " : ""}Foundation covers {foundation.monitoring} each month for one trade and location.</p>
      <div className={detail ? "grid gap-6 lg:grid-cols-2" : "grid gap-4 sm:grid-cols-2 lg:grid-cols-4"}>
        {offers.map(o => <article key={o.id} id={o.id} className={"flex min-w-0 scroll-mt-32 flex-col rounded-2xl border p-6 " + (o.id === "growth" ? "col-span-full border-[#1A5C3A] bg-[#e7f4e9] sm:p-8" : o.id === "foundation" ? "border-[#1A5C3A] bg-[#e7f4e9]" : "border-gray-200 bg-white")}>
          {o.id === "growth" && <p className="mb-2 text-sm font-bold uppercase tracking-widest text-[#24593b]">For multi-location shops</p>}
          <h3 className={!detail && o.id !== "growth" ? "text-xl font-bold lg:min-h-14" : "text-xl font-bold"}>{o.name}</h3>
          <p className="mb-1 mt-5 text-4xl font-extrabold">{o.id === "core" && <span className="text-xl">From </span>}{o.price}</p>
          <p className="font-semibold text-[#24593b]">{o.cadence}</p>
          <p className="my-5 leading-relaxed">{o.fit}</p>
          {detail && <ul className={"mb-6 list-disc pl-5 leading-relaxed " + (o.id === "growth" ? "grid gap-x-10 gap-y-3 md:grid-cols-2" : "space-y-3")}>{o.scope.map(x=><li key={x}>{x}</li>)}</ul>}
          <Link className="mt-auto inline-flex min-h-12 items-center justify-center rounded-lg bg-[#0D2318] px-4 py-3 text-center font-bold text-white hover:bg-[#1A5C3A]" href={detail || o.id === "snapshot" ? o.href : "/pricing#"+o.id}>{detail || o.id === "snapshot" ? o.action : "See "+o.name+" details"}</Link>
        </article>)}
      </div>
      <p className="mt-6 max-w-4xl leading-relaxed">Ad spend, paid tracking tools, other approved software and work beyond plan limits cost extra. We guarantee the agreed work. Rankings, AI citations, leads and bookings can vary.</p>
      <p className="mt-3 max-w-4xl leading-relaxed">Monthly plans start with 90 days, then renew monthly. <Link href={detail ? "#guarantee" : "/pricing#guarantee"} className="font-bold underline">Compare notice terms, the 30-day early exit and work guarantee</Link>.</p>
      {detail && <a className="mt-4 inline-block font-bold underline" href="#comparison">Compare monthly deliverables side by side</a>}
    </div>
  </section>;
}
