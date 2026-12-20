import Link from "next/link";

const offers = [
  {
    id: "snapshot", name: "Free AI Search Snapshot", price: "Free", cadence: "One public review",
    fit: "You want to see who comes up before committing to a project.",
    scope: [
      "Aaron checks 10 to 20 homeowner questions for your trade and market using public information.",
      "Within two business days, get an emailed summary of businesses named, sources cited and three priorities to check. No account access required.",
    ],
    action: "Get My Free AI Search Snapshot", href: "/ai-search-assessment",
  },
  {
    id: "owner-review", name: "Owner Review", price: "$750", cadence: "One time",
    fit: "You have a team to do the work and want a written plan you can hand them.",
    scope: [
      "Get a dated baseline across ChatGPT, Google AI, Gemini and Perplexity, with the questions, markets and available answers documented.",
      "Aaron checks your website, Google Business Profile, reviews and listings for conflicting information.",
      "Leave with a prioritized fix list, a worksheet for matching inquiries to booked jobs and a decision call with Aaron.",
      "Start Foundation within 30 days of the review and we credit the full $750. Your first month then costs $1,049 after the credit. You can also start Foundation directly.",
    ],
    action: "Discuss the $750 review", href: "/contact#book",
  },
  {
    id: "foundation", name: "AI Search Foundation", price: "$1,799", cadence: "Per month",
    fit: "You want your business to show up for the right local searches. Your team handles calls and follow-up.",
    scope: [
      "The first monthly fee includes setup for one trade, location, website, Google Business Profile and service area.",
      "We check 25 homeowner questions, track five competitors, work on two pages and publish four profile posts each month. Automated review replies have no monthly cap.",
      "Get a one-page report on inquiries and their sources, plus a 30-minute monthly review with Aaron. We flag bookings where your records show a direct match.",
      "90-day initial term, then month to month with 30 days’ written notice. See the early exit terms below.",
    ],
    action: "Discuss Foundation with Aaron", href: "/contact#book",
  },
  {
    id: "core", name: "Core marketing execution", price: "$4,500", cadence: "Per month, starting",
    fit: "You want one team to manage local search and Local Services Ads and find out which inquiries turn into booked jobs.",
    scope: [
      "One location includes AI search, local SEO and Local Services Ads management. You pay Google directly for ads.",
      "Each month we check 50 homeowner questions, work on four pages, publish eight profile posts and review up to 20 tracked calls.",
      "Review qualified inquiries, booked jobs and follow-up gaps with Aaron each month. Revenue matching included for one compatible CRM with accessible job and invoice records. Custom integrations and historical cleanup quoted separately.",
      "90-day initial term, then month to month. Give 30 days of written notice to end service at or after the initial term. You can give notice during the term. See the early exit terms below.",
    ],
    action: "Discuss Core execution", href: "/contact#book",
  },
  {
    id: "growth", name: "AI Search Growth", price: "$6,950", cadence: "Per month across included locations",
    fit: "Run up to three locations and two trades under one brand and website. See which markets generate qualified calls and booked jobs.",
    scope: [
      "Cover up to three physical locations and three Google Business Profiles, with Local Services Ads management across all included locations.",
      "Each month we check 100 homeowner questions, monitor 20 competitors, create or improve eight pages and review up to 40 tracked calls across the business.",
      "Compare results by location with Aaron each month. Revenue matching included for one compatible CRM with accessible job and invoice records. Custom integrations and historical cleanup quoted separately.",
      "The monthly quantities are shared across locations and trades. The 90-day initial term includes the 30-day early exit option. Growth continues month to month afterward. Check your agreement for notice requirements.",
    ],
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
      <p className="my-5 max-w-3xl text-lg">Our expertise fits home service teams running 10 to 30 trucks. The paid review is optional.</p>
      <div className={detail ? "grid gap-6 lg:grid-cols-2" : "grid gap-4 sm:grid-cols-2 lg:grid-cols-4"}>
        {offers.map(o => <article key={o.id} id={o.id} className={"flex min-w-0 scroll-mt-32 flex-col rounded-2xl border p-6 " + (o.id === "growth" ? "col-span-full border-[#1A5C3A] bg-[#e7f4e9] sm:p-8" : o.id === "foundation" ? "border-[#1A5C3A] bg-[#e7f4e9]" : "border-gray-200 bg-white")}>
          {o.id === "growth" && <p className="mb-2 text-sm font-bold uppercase tracking-widest text-[#24593b]">For multi-location shops</p>}
          <h3 className={!detail && o.id !== "growth" ? "text-xl font-bold lg:min-h-14" : "text-xl font-bold"}>{o.name}</h3>
          <p className="mb-1 mt-5 text-4xl font-extrabold">{o.price}</p>
          <p className="font-semibold text-[#24593b]">{o.cadence}</p>
          <p className="my-5 leading-relaxed">{o.fit}</p>
          {detail && <ul className={"mb-6 list-disc pl-5 leading-relaxed " + (o.id === "growth" ? "grid gap-x-10 gap-y-3 md:grid-cols-2" : "space-y-3")}>{o.scope.map(x=><li key={x}>{x}</li>)}</ul>}
          <Link className="mt-auto inline-flex min-h-12 items-center justify-center rounded-lg bg-[#0D2318] px-4 py-3 text-center font-bold text-white hover:bg-[#1A5C3A]" href={detail || o.id === "snapshot" ? o.href : "/pricing#"+o.id}>{detail || o.id === "snapshot" ? o.action : "See "+o.name+" details"}</Link>
        </article>)}
      </div>
      <p className="mt-6 max-w-4xl leading-relaxed">Core includes Local Services Ads management for one location. Growth includes it for up to three. Google Ads campaigns, Meta, work beyond plan limits and major website projects cost extra. Ad spend and approved third-party software, including paid tracking tools, are additional. We commit to the agreed work. Rankings, citations, leads and booked jobs cannot be guaranteed.</p>
      <p className="mt-4 max-w-4xl">Monthly plans have a <Link href={detail ? "#guarantee" : "/pricing#guarantee"} className="font-bold underline">30-day early exit and work guarantee</Link>. Give written notice within the first 30 days. Fees remain due through the 30-day notice period.</p>
    </div>
  </section>;
}
