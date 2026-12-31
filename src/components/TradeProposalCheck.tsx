import Link from "next/link";

const questions = [
  ["Lemon Seed Marketing", "If the proposal covers brand strategy, who will also maintain our Maps profile and replacement pages?"],
  ["Rival Digital", "Show us how you would preserve our highest-performing URLs and call attribution through a rebuild."],
  ["RYNO Strategic Solutions", "Show one call in your report and the corresponding repair visit or estimate in our dispatch system."],
  ["Scorpion", "If we change platforms, what can we export and who will rebuild the service pages and set up redirects?"],
  ["Sequoia GEO", "Show the two pages you would change first. Which plan connects a lead to a booked job in our CRM?"],
];
const anchor = "font-semibold underline underline-offset-4 text-[#14502f]";

export default function TradeProposalCheck({hvac}:{hvac:boolean}) {
  return <section id="seo-check" aria-labelledby="proposal-title" className="mx-auto max-w-6xl scroll-mt-32 px-5 pb-10 sm:px-8">
    <h2 id="proposal-title" className="font-serif text-3xl font-bold">{hvac ? "How to compare HVAC SEO proposals" : "What would three months of plumbing marketing cost?"}</h2>
    {hvac ? <>
      <p className="mt-3 max-w-3xl text-lg leading-7">Give all five agencies the same two jobs, an AC repair tonight and a replacement estimate next week. Ask for the Maps listing, the page each homeowner lands on, the call record and the appointment type. Then ask what you keep if you leave.</p>
      <dl className="my-5 divide-y divide-[#ccdacd] rounded-xl border border-[#ccdacd] bg-white px-5">
        {questions.map(([name,ask])=><div key={name} className="grid gap-2 py-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,3fr)]">
          <dt className="font-bold">{name}</dt><dd>{ask}</dd>
        </div>)}
      </dl>
      <Link href="/hvac-seo#hvac-client-result" className={anchor}>See how one shop separates repair visits from estimates</Link>
    </> : <p className="mt-3 max-w-3xl leading-7">Ask for a drain call and a sewer replacement example. Can you see which calls led to appointments? A monthly listing service and a program that matches calls to jobs cover different work.</p>}
    <div className="mt-6 rounded-2xl border border-[#c7d9cc] bg-[#eaf2e8] p-5 sm:p-7">
      <h3 className="font-serif text-2xl font-bold">Compare three monthly payments</h3>
      <p className="mt-2">Use these as starting amounts for the named scope. Add setup, required media, taxes and usage fees where applicable. Confirm any minimum term beyond month three.</p>
      <dl className="my-5 grid gap-4 md:grid-cols-2">
        {hvac ? <div className="rounded-xl bg-white p-4">
          <dt className="font-bold"><a href="https://www.contractorcommerce.com/pricing/" className={anchor}>Contractor Commerce Ignite</a> · software</dt>
          <dd className="mt-2">From $1,850 including setup. Three payments of $450 plus $500 setup for online quoting. Confirm transaction fees.</dd>
        </div> : <div className="rounded-xl bg-white p-4">
          <dt className="font-bold"><a href="https://builtrightdigital.com/pricing/" className={anchor}>Built-Right Digital</a> · local search</dt>
          <dd className="mt-2">Local SEO starts at $299 a month, or $897 for three payments. The separate Essentials package starts at $499 a month, or $1,497. Ask for AI search pricing.</dd>
        </div>}
        <div className="rounded-xl bg-white p-4">
          <dt className="font-bold"><Link href="/pricing" className={anchor}>Sequoia GEO</Link> · AI search and marketing</dt>
          <dd className="mt-2">Foundation costs $5,397 for three payments of $1,799. Core starts at $13,500 for three payments of $4,500 and includes matching in one compatible CRM. Ad spend is separate.</dd>
        </div>
      </dl>
      <p>For a custom quote, request the setup fee, three monthly invoices and the cost of leaving on day 90. Treat a blank fee as unknown. <Link href={"/how-much-does-seo-cost-for-contractors#"+(hvac?"hvac":"plumbing")} className={anchor}>Check our cost examples and early exit terms</Link>.</p>
    </div>
  </section>;
}
