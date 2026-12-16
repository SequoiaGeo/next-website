import Link from "next/link";

const offers = [
  {
    id: "snapshot", name: "Free AI Search Snapshot", price: "Free", cadence: "One public review",
    fit: "You want to see who comes up before committing to a project.",
    scope: [
      "Aaron checks 10 to 20 homeowner questions for your trade and market using public information.",
      "Get an emailed summary of businesses named, sources cited and three priorities to check. No account access required.",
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
    fit: "You want us to make the changes for one trade, one location and one Google Business Profile.",
    scope: [
      "First month included. Agree on your service area, check listings and website facts, set up call tracking and record how new inquiries reach you.",
      "Each month we check 25 homeowner questions across ChatGPT, Gemini and Google AI Overviews. We track five local competitors and the sources behind recommendations.",
      "We create or improve two website pages per month, correct business information and pursue five relevant directory or citation opportunities. Publishers control inclusion.",
      "We manage your Google Business Profile with four posts per month and responses to new reviews.",
      "Get a one-page monthly report and a 30-minute review with Aaron. We match inquiries to booked jobs where your records allow and flag unknown sources.",
      "90-day initial term, then month to month with 30 days’ notice.",
    ],
    action: "Discuss Foundation with Aaron", href: "/contact#book",
  },
  {
    id: "core", name: "Core marketing execution", price: "$4,500", cadence: "Per month, starting",
    fit: "You need a team to handle a larger publishing schedule and follow inquiries through to booked work.",
    scope: [
      "Includes Foundation for one trade, location and Google Business Profile. Monthly totals increase to 50 homeowner questions and four new or improved service or local pages.",
      "We manage listings and reviews, correct website issues within the agreed scope and build content from approved job examples.",
      "We review call sources and booking records with your team, report gaps and agree on next actions at the monthly owner call.",
      "90-day initial term, then month to month. Google Ads and Local Services Ads management are quoted separately.",
    ],
    action: "Discuss Core execution", href: "/contact#book",
  },
];

export default function SearchPlans({ detail = false }: {detail?: boolean}) {
  return <section id="pricing-plans" className="bg-[#fafaf8] px-5 py-14 text-[#0D2318]">
    <div className="mx-auto max-w-6xl">
      <h2 className="font-serif text-3xl font-bold sm:text-4xl">What would you like us to handle?</h2>
      <p className="my-5 max-w-3xl text-lg">Choose a first look, a plan your team can use, or monthly work. The paid review is optional.</p>
      <div className={detail ? "grid gap-6 lg:grid-cols-2" : "grid gap-4 sm:grid-cols-2 lg:grid-cols-4"}>
        {offers.map(o => <article key={o.id} id={o.id} className={"flex min-w-0 scroll-mt-32 flex-col rounded-2xl border p-6 " + (o.id === "foundation" ? "border-[#1A5C3A] bg-[#e7f4e9]" : "border-gray-200 bg-white")}>
          <h3 className="text-xl font-bold">{o.name}</h3>
          <p className="mb-1 mt-5 text-4xl font-extrabold">{o.price}</p>
          <p className="font-semibold text-[#24593b]">{o.cadence}</p>
          <p className="my-5 leading-relaxed">{o.fit}</p>
          {detail && <ul className="mb-6 list-disc space-y-3 pl-5 leading-relaxed">{o.scope.map(x=><li key={x}>{x}</li>)}</ul>}
          <Link className="mt-auto inline-flex min-h-12 items-center justify-center rounded-lg bg-[#0D2318] px-4 py-3 text-center font-bold text-white hover:bg-[#1A5C3A]" href={detail || o.id === "snapshot" ? o.href : "/pricing#"+o.id}>{detail || o.id === "snapshot" ? o.action : "See "+o.name+" details"}</Link>
        </article>)}
      </div>
      <p className="mt-6 max-w-4xl leading-relaxed">Extra locations, additional trades, advertising management and major site work are quoted separately. Ad spend and approved third-party software, including paid tracking tools, are additional. We commit to the agreed work. Rankings, citations, leads and booked jobs cannot be guaranteed.</p>
    </div>
  </section>;
}
