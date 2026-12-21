const comparison = [
  ["Coverage", "One location, one profile and one trade", "One location, one profile and one trade"],
  ["Notice after 90 days", "30 days in writing", "30 days in writing. You may give notice during the initial term."],
  ["AI search", "25 fixed homeowner questions and five local competitors", "50 fixed homeowner questions and 10 local competitors, plus a quarterly market review"],
  ["Website", "Two new or materially improved pages", "Four new or materially improved pages"],
  ["Google Business Profile", "Four posts and uncapped automated review replies", "Eight posts, uncapped automated review replies and a monthly review request check"],
  ["Directory and media outreach", "Five directory or citation opportunities pursued", "10 directory, citation or digital PR opportunities pursued"],
  ["Technical work and conversions", "Metadata, internal links and structured data on the pages we work on", "Up to 10 URL fixes or one shared technical issue, plus one conversion improvement"],
  ["Local Services Ads", "No ad management", "One account. Weekly review of up to 40 charged leads per month in total"],
  ["Calls and bookings", "Inquiry sources and bookings evident in your records. No call listening", "Review up to 20 calls or transcripts. Separate answered calls, qualified inquiries and bookings"],
  ["Monthly reporting", "One-page report and a 30-minute meeting with Aaron", "Monthly report and 60-minute meeting with Aaron. Cost per booked job where spend and bookings are known"],
  ["Matching jobs to revenue", "Outside this plan", "One compatible CRM with accessible job and invoice records"],
];

const details = [
  ["What does setup cover?", "Your first fee covers access checks, a dated baseline, key business corrections and one call-tracking setup. You own the account and approve the provider, numbers, recording settings and consent process."],
  ["How do you test AI recommendations?", "Each month we repeat the same questions on ChatGPT, Gemini and Google AI Overviews. We record dates, markets, companies and sources. Missing answers and unknown inquiry sources stay separate."],
  ["What counts as a page?", "One service, location or answer page in your current design, using approved facts and photos. One consolidated factual revision is included. Redesigns, migrations, development and booking or CRM integrations need a separate scope."],
  ["What if you need something from us?", "You supply access and approve claims, offers and customer examples. We document delays and agree on next steps. Monthly allowances do not roll over. Publishers control placement, so we report outreach and live listings separately."],
  ["Who handles Local Services Ads and customer calls?", "For each enrolled location, Core covers job types, service areas, schedule, photos, profile links and budget pacing. We review charges weekly and pursue eligible credits. Google decides eligibility. You answer calls, request customer reviews and book jobs. We sample authorized calls for missed follow-up."],
];

export default function PlanComparison() {
  return <section id="comparison" className="scroll-mt-28 bg-[#0D2318] px-5 py-14 text-white">
    <div className="mx-auto max-w-6xl">
      <h2 className="font-serif text-3xl font-bold sm:text-4xl">Compare the monthly work</h2>
      <p className="my-5 max-w-3xl text-lg">Both plans cover one brand, one website, one trade and one location. See the <a className="font-bold underline" href="#add-ons">separate monthly work for a second Core location</a>.</p>
      <div className="overflow-clip rounded-2xl bg-white text-[#0D2318]">
        <table role="table" className="block w-full text-left text-base leading-7 lg:text-lg md:table md:table-fixed">
          <caption className="sr-only">Monthly scope and pricing for one brand and website</caption>
          <thead role="rowgroup" className="sr-only bg-[#c8edd2] md:not-sr-only"><tr role="row">
            {["Each month", "Foundation · $1,799", "Core · From $4,500"].map(label =>
              <th key={label} role="columnheader" scope="col" className="bg-[#c8edd2] p-4 md:sticky md:top-[72px] lg:top-20 md:z-10 md:shadow-sm">{label}</th>)}
          </tr></thead>
          <tbody role="rowgroup" className="block md:table-row-group">
            {comparison.map(([name,...values]) => <tr role="row" key={name} className="block border-b border-[#d4dfd6] p-5 align-top last:border-0 md:table-row">
              <th role="rowheader" scope="row" className="block md:table-cell md:p-4">{name}</th>
              {values.map((value,i) => <td role="cell" key={i} className="block pt-3 md:table-cell md:p-4">
                <strong aria-hidden="true" className="block text-[#24593b] md:hidden">{["Foundation","Core"][i]}</strong>{value}
              </td>)}
            </tr>)}
          </tbody>
        </table>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-2">
        {[["Two Core locations","From $6,450"],["Core with Google Ads management","From $6,000"]].map(([label,amount])=>
          <div className="rounded-xl border border-[#c8edd2]/40 p-5" key={label}><p>{label}</p><strong className="mt-2 block text-xl text-[#f0cb79]">{amount} per month</strong></div>)}
      </div>
      <p className="mt-3">Ad spend and approved software are separate. See the <a className="underline" href="/refund-policy">default cancellation policy</a> and <a className="underline" href="#guarantee">early exit terms</a>.</p>
      <div className="mt-7">{details.map(([title,body])=><details className="border-b border-white/25 py-4" key={title}><summary className="cursor-pointer text-lg font-semibold">{title}</summary><p className="mt-3 max-w-3xl leading-relaxed">{body}</p></details>)}</div>
    </div>
  </section>;
}
