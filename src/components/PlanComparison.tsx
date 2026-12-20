const comparison = [
  ["Coverage", "One location, one profile and one trade", "One location, one profile and one trade", "Up to three locations, three profiles and two trades across those locations"],
  ["AI search", "25 fixed homeowner questions and five local competitors", "50 fixed homeowner questions and 10 local competitors, plus a quarterly market review", "100 fixed homeowner questions, 20 competitors and a quarterly market review"],
  ["Website", "Two new or materially improved pages", "Four new or materially improved pages", "Eight new or materially improved pages"],
  ["Google Business Profile", "Four posts and uncapped automated review replies", "Eight posts, uncapped automated review replies and a monthly review request check", "18 posts and uncapped automated review replies across included profiles"],
  ["Directory and media outreach", "Five directory or citation opportunities pursued", "10 directory, citation or digital PR opportunities pursued", "20 directory, citation or digital PR opportunities pursued"],
  ["Technical work and conversions", "Metadata, internal links and structured data on the pages we work on", "Up to 10 URL fixes or one shared technical issue, plus one conversion improvement", "Two conversion improvements across the shared website"],
  ["Local Services Ads", "No ad management", "One account. Weekly review of up to 40 charged leads per month in total", "All included locations. Review up to 100 charged leads per month in total"],
  ["Calls and bookings", "Inquiry sources and bookings evident in your records. No call listening", "Review up to 20 calls or transcripts. Separate answered calls, qualified inquiries and bookings", "Review up to 40 tracked calls and compare qualified inquiries and bookings by location"],
  ["Monthly reporting", "One-page report and a 30-minute meeting with Aaron", "Monthly report and 60-minute meeting with Aaron. Cost per booked job where spend and bookings are known", "Location-specific reporting and a monthly strategy meeting with Aaron"],
  ["Matching jobs to revenue", "Outside this plan", "Revenue matching included for one compatible CRM with accessible job and invoice records. Custom integrations and historical cleanup quoted separately.", "Revenue matching included for one compatible CRM with accessible job and invoice records. Custom integrations and historical cleanup quoted separately."],
];

const details = [
  ["What does setup cover?", "Your first monthly fee covers access checks, a dated baseline, corrections to key business information and setup for one agreed call-tracking configuration. You own the tracking account and approve the provider, numbers, recording settings and consent process. You pay the provider directly. See the account ownership section above for what stays with your business."],
  ["How do you test AI recommendations?", "We repeat the same questions in ChatGPT, Gemini and Google AI Overviews each month. We record the market, date, businesses named and sources cited. Answers can vary by searcher and date. We report missing answers and unknown inquiry sources separately."],
  ["What counts as a page?", "One service, location or answer page addresses one customer question in your existing design. We use facts and photos you supply or approve and include one consolidated round of factual revisions per page. Redesigns, migrations, custom development and booking or CRM integrations require separate scope."],
  ["What if you need something from us?", "You provide access and approve claims, offers and customer examples. We flag sensitive or disputed reviews for your decision. We report outreach separately from published listings. Publishers decide what goes live. Monthly quantities apply to that cycle and do not accumulate. If access or approval delays work, we document the blocker and agree on the next step."],
  ["Who handles Local Services Ads and customer calls?", "On Core and Growth we manage job types, service area, schedule, photos, profile links and pacing within your approved budget. We review charged leads weekly and pursue eligible credits where Google allows. Google controls eligibility and credits. Your team answers inquiries, requests reviews from real customers and books jobs. We sample authorized calls across channels and outcomes to identify where follow-up breaks down."],
];

export default function PlanComparison() {
  return <section id="comparison" className="scroll-mt-28 bg-[#0D2318] px-5 py-14 text-white">
    <div className="mx-auto max-w-6xl">
      <h2 className="font-serif text-3xl font-bold sm:text-4xl">Compare the monthly work</h2>
      <p className="my-5 max-w-3xl text-lg">Each plan covers one brand and one website. The numbers below are monthly totals for the entire plan, shared across enrolled locations and trades.</p>
      <div className="overflow-clip rounded-2xl bg-white text-[#0D2318]">
        <table role="table" className="block w-full text-left text-base leading-7 lg:text-lg md:table md:table-fixed">
          <caption className="sr-only">Monthly scope and pricing for one brand and website</caption>
          <thead role="rowgroup" className="sr-only bg-[#c8edd2] md:not-sr-only"><tr role="row">
            {["Each month", "Foundation · $1,799", "Core · From $4,500", "Growth · $6,950"].map(label =>
              <th key={label} role="columnheader" scope="col" className="bg-[#c8edd2] p-4 md:sticky md:top-[72px] lg:top-20 md:z-10 md:shadow-sm">{label}</th>)}
          </tr></thead>
          <tbody role="rowgroup" className="block md:table-row-group">
            {comparison.map(([name,...values]) => <tr role="row" key={name} className="block border-b border-[#d4dfd6] p-5 align-top last:border-0 md:table-row">
              <th role="rowheader" scope="row" className="block md:table-cell md:p-4">{name}</th>
              {values.map((value,i) => <td role="cell" key={i} className="block pt-3 md:table-cell md:p-4">
                <strong aria-hidden="true" className="block text-[#24593b] md:hidden">{["Foundation","Core","Growth"][i]}</strong>{value}
              </td>)}
            </tr>)}
          </tbody>
        </table>
      </div>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        {[["Two Core locations","From $6,450"],["Core with Google Ads management","From $6,000"],["Growth for three locations and two trades","$6,950"]].map(([label,amount])=>
          <div className="rounded-xl border border-[#c8edd2]/40 p-5" key={label}><p>{label}</p><strong className="mt-2 block text-xl text-[#f0cb79]">{amount} per month</strong></div>)}
      </div>
      <p className="mt-3">Ad spend and approved software are separate.</p>
      <div className="mt-7">{details.map(([title,body])=><details className="border-b border-white/25 py-4" key={title}><summary className="cursor-pointer text-lg font-semibold">{title}</summary><p className="mt-3 max-w-3xl leading-relaxed">{body}</p></details>)}</div>
    </div>
  </section>;
}
