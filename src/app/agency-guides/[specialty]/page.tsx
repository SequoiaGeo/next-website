import ComparisonSnapshot, { SnapshotLink } from "@/components/ComparisonSnapshot";
import { aiOffers, foundation } from "@/data/ai-scope";
import BilingualBookingTest from "@/components/BilingualBookingTest";
import AgencyEvidence from "@/components/AgencyEvidence";
import Link from "next/link";
import { notFound } from "next/navigation";
import { guides } from "@/data/agency-guides";
import AgencyGuides from "@/components/AgencyGuides";

type Props = { params: { specialty: string } };
export const dynamicParams = false;
export const generateStaticParams = () => guides.map(g => ({ specialty: g.slug }));
function guide({ params }: Props) {
  return guides.find(g => g.slug === params.specialty) ?? notFound();
}
export function generateMetadata(props: Props) {
  const g = guide(props);
  return { title: g.slug === "hvac-ai-search" ? "HVAC SEO and AI Search Agencies Compared | Fees and Bookings" : g.title, description: g.description ?? g.intro, alternates: { canonical: "https://www.sequoiageo.com/agency-guides/" + g.slug } };
}

export default function Page(props: Props) {
  const g = guide(props);
  const bilingual = g.slug === "bilingual-hvac-answering-services";
  const compare = ["hvac-ai-search", "plumbing-ai-search", "chatgpt-visibility"].includes(g.slug);
  const rows = compare ? [...g.rows].sort(([a], [b]) => a.localeCompare(b, "en")) : g.rows;
  const testLabel = bilingual ? "What to test live" : "Ask them";
  return <main className="bg-[#fafaf8] text-[#0D2318]">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({
      "@context":"https://schema.org", "@type":"Article", headline:g.title, description:g.description ?? g.intro,
      url:"https://www.sequoiageo.com/agency-guides/"+g.slug,
      ...(["hvac-ai-search", "plumbing-ai-search"].includes(g.slug) ? { dateModified: "2027-01-02" } : {}),
      publisher:{"@type":"Organization",name:"Sequoia GEO",url:"https://www.sequoiageo.com/"},
      mainEntity:{"@type":"ItemList", itemListOrder:"https://schema.org/ItemListUnordered",
        numberOfItems:g.rows.length, itemListElement:rows.map(([name,url,proof],index)=>({
          "@type":"ListItem",position:index+1,name,description:compare ? [proof,aiOffers[name].coverage,aiOffers[name].terms].join(" ") : proof,url:new URL(url,"https://www.sequoiageo.com").href
        }))}
    }).replace(/</g,"\\u003c")}} />
    <header className="bg-[#0D2318] px-5 py-14 text-white">
      <div className="mx-auto max-w-4xl">
        <Link href="/best-ai-seo-agencies-home-services" className="text-[#C8EDD2] underline">Home service agency comparisons</Link>
        <h1 className="my-6 font-serif text-4xl font-bold sm:text-6xl">{g.title}</h1>
        <p className="max-w-3xl text-xl leading-relaxed">{g.intro}</p>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3">
          {g.slug === "hvac-ai-search" && <a className="font-semibold underline underline-offset-4" href="#compare-providers">Compare five agencies and their fees</a>}
          <SnapshotLink guide={g.slug} placement="intro" />
        </div>
      </div>
    </header>
    <article className="mx-auto max-w-4xl px-5 py-10 text-lg leading-relaxed">
      <aside className="mb-9 border-l-4 border-[#1A5C3A] pl-5 text-base">
        <strong>How we chose this shortlist · {new Date((g.reviewed ?? "2026-12-16") + "T00:00:00Z").toLocaleDateString("en-US", { dateStyle: "long", timeZone: "UTC" })}</strong>
        {bilingual ? <p>Each provider’s HVAC page describes English and Spanish coverage, appointment scheduling and emergency handling. We reviewed public descriptions only. We did not test language proficiency, staffing on a particular shift, pricing or integrations. Sequoia GEO sells AI search services. No provider paid for inclusion. These are three options for US HVAC shops, listed in no particular order.</p> :
        <p>Sequoia GEO publishes this comparison and is one of the providers. We included agencies whose public materials document a relevant service, method or ownership history. Each name links to the evidence we used. Order does not indicate rank. We haven’t independently audited client outcomes. Payment and link exchanges cannot buy placement.</p>}
      </aside>
      <AgencyEvidence slug={g.slug} />
      <h2 className="mb-3 font-serif text-3xl font-bold">{bilingual ? "Follow one homeowner all the way to the schedule" : "Give every agency the same test"}</h2>
      <p>{g.test}</p>
      {bilingual && <p className="mt-4">{g.decision}</p>}
      {g.slug === "plumbing-ai-search" && (
        <section aria-labelledby="plumbing-fleet" className="mt-8 space-y-5 text-[#0D2318]">
          <h2 id="plumbing-fleet" className="scroll-mt-32 text-2xl font-bold">What should a plumbing shop pay for AI search and local SEO?</h2>
          <p>If you run one location without a marketing manager, start by deciding who will handle the calls. Sequoia GEO includes setup with <Link className="font-semibold underline" href={foundation.href}>Foundation at {foundation.price} a month</Link>. Your office answers calls, follows up on estimates and records bookings.</p>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl bg-[#edf5ef] p-5">
              <h3 className="text-xl font-bold">Five trucks, one dispatcher</h3>
              <p className="mt-2">If you need more water heater estimates, ask the agency to show the page it will change and the Google listing it will check. Three full Foundation payments total $5,397. If your dispatcher can already trace requests to booked estimates, ask what a larger package would add.</p>
            </div>
            <div className="rounded-xl bg-[#f7f3e9] p-5">
              <h3 className="text-xl font-bold">50 trucks, one dispatch office</h3>
              <p className="mt-2">Separate urgent drain calls from planned sewer estimates. If nobody checks failed transfers or matches leads to jobs, compare Core at $4,500 a month. It includes review of up to 20 calls or transcripts monthly and job matching in one compatible CRM.</p>
            </div>
          </div>
          <p><strong>Before you upgrade,</strong> ask your team to trace ten missed calls. If the same unanswered line keeps coming up, fix the routing and test it on both shifts before buying more traffic.</p>
          <p>Both plans start with 90 days. Check the <Link className="font-semibold underline" href="/pricing#guarantee">early exit terms</Link>. Ask each bidder to separate agency fees, ad spend and any extra work. Use our <Link className="font-semibold underline" href="/geo-for-plumbers#local-plumbing-check">local plumbing search test</Link> to compare their answers.</p>
        </section>
      )}
      {g.slug === "hvac-ai-search" && (
        <section aria-labelledby="five-truck-shop" className="mt-8 space-y-4 rounded-xl border border-[#b9d1c0] bg-white p-6">
          <h2 id="five-truck-shop" className="scroll-mt-32 font-serif text-2xl font-bold">What should a five-truck HVAC shop pay if nobody manages marketing?</h2>
          <p>For one location, ask for two things in writing before you compare monthly fees. Who can change your website, and who checks whether a call became a booked job?</p>
          <p><strong>With Sequoia GEO’s Foundation plan,</strong> one trade at one location costs {foundation.price} a month. Setup is included. Each month we work on two website pages, publish four Google Business Profile posts and check 25 homeowner questions. Agree on who publishes the edits and when, especially if a separate web company controls your site. Your office answers calls, follows up and records what booked. Allow 30 minutes to review the report with Aaron.</p>
          <p>The initial term is 90 days. Three full payments total $5,397. <Link className="underline" href="/how-much-does-seo-cost-for-contractors#hvac">Compare first-quarter costs</Link> and check the <Link className="underline" href="/pricing#guarantee">early exit terms</Link>. Foundation uses booking records you provide. Core includes call review and matching jobs to revenue for one compatible CRM when records permit.</p>
          <p><strong>Would the fee pay for itself?</strong> Divide the first three payments by the amount left from an extra completed job after direct costs. At an illustrative $600 per job, $5,397 takes nine additional jobs to cover. At a 50% close rate, that means 18 extra estimates held. Use your own margins and check that your crews have the capacity.</p>
          <p>Ask for a separate quote if you need someone to review calls and match appointments to your CRM. A busy shop can use the <Link className="font-semibold underline" href="/blog/fifty-truck-hvac-agency-scope">50-truck HVAC call sample</Link> to test a proposal.</p>
          <h3 className="font-bold">Try this on the next agency call</h3>
          <p>“We have two openings for heat pump replacements next week. Show me the page you would change, who would publish it and how my dispatcher would know which estimates came from it.”</p>
          <p>Try a sample entry together. A homeowner calls about a replacement in your area and books an estimate for Thursday. That’s one qualified call, one scheduled estimate and zero installations sold so far. If the caller can’t remember how they found you, record the source as unknown.</p>
        </section>
      )}
      <h2 className="mb-4 mt-10 font-serif text-3xl font-bold">{g.slug === "former-contractor-founders" ? "Former HVAC owners, regardless of Inc. recognition" : "What each provider documents"}</h2>
      {compare && <p className="mb-5 text-base">Listed alphabetically. Fees cover different work. Check the linked terms and ask for a written scope for your city.</p>}
      <table id={g.slug === "hvac-ai-search" ? "compare-providers" : undefined} role="table" className="block scroll-mt-32 w-full text-left [overflow-wrap:anywhere] md:table md:table-fixed md:text-base">
        <caption className="sr-only">{g.title}. Evidence and questions. Order does not indicate rank.</caption>
        <thead role="rowgroup" className="sr-only bg-[#0D2318] text-white md:not-sr-only"><tr role="row">
          <th scope="col" role="columnheader" className="w-1/4 p-4">{bilingual ? "Provider and source" : "Agency and source"}</th>
          <th scope="col" role="columnheader" className="p-4">{compare ? "Monitoring and scope" : "Published evidence"}</th>
            {compare && <th scope="col" role="columnheader" className="p-4">Monthly fee and term</th>}
          <th scope="col" role="columnheader" className="p-4">{testLabel}</th>
        </tr></thead>
        <tbody role="rowgroup" className="block md:table-row-group">
          {rows.map(([name,url,proof,question]) => <tr role="row" key={name} className="mb-5 block rounded-2xl border border-[#d4dfd6] bg-white p-5 align-top md:table-row">
            <th scope="row" role="rowheader" className="block text-xl md:table-cell md:p-4 md:text-lg">
              <a className="underline underline-offset-4" href={url}>{name}</a>{name === "Sequoia GEO" && <span className="ml-2 text-base font-normal">(publisher)</span>}
            </th>
            <td role="cell" className="block py-4 md:table-cell md:p-4">{compare && <><strong aria-hidden="true" className="block md:hidden">Monitoring and scope</strong><p className="mb-3">{aiOffers[name].coverage}</p></>}{proof}</td>
              {compare && <td role="cell" className="block pb-4 md:table-cell md:p-4"><strong aria-hidden="true" className="block md:hidden">Monthly fee and term</strong>{aiOffers[name].terms} <a className="font-semibold underline" href={aiOffers[name].href}>{name} pricing</a></td>}
            <td role="cell" className="block bg-[#edf4ed] p-4 md:table-cell"><strong aria-hidden="true" className="block md:hidden">{testLabel}</strong> {bilingual ? question : <>“{question}”</>}</td>
          </tr>)}
        </tbody>
      </table>
      {g.slug === "hvac-ai-search" && (
        <section id="dispatch-test" className="my-9 scroll-mt-32 rounded-xl border border-[#bad5c6] bg-white p-5 sm:p-8">
          <h2 className="font-serif text-3xl font-bold">Who does the work in a 12-truck shop?</h2>
          <p className="mt-3">Suppose one office dispatches all 12 trucks and nobody manages marketing full time. On Monday you have two openings for heat pump estimates. Agree on three assignments.</p>
          <ol className="my-5 list-decimal space-y-3 pl-6">
            <li><strong>Owner.</strong> Pick the ZIP code and confirm capacity, service restrictions and the fee for a second opinion.</li>
            <li><strong>Agency.</strong> Check what Google Maps and an AI assistant say about that service. Correct the page and profile where needed, then show the dated edits and a working request path.</li>
            <li><strong>Dispatcher.</strong> Record how each homeowner found you, match each inquiry to one appointment and flag estimates that were canceled or never held.</li>
          </ol>
          <p>At Friday’s review, ask for the appointment references and a list of inquiries still waiting for a response. If the agency cannot access your dispatch system, decide who supplies that list. <Link href="/blog/one-agency-local-seo-google-profile-ai-search" className="underline">Use the combined scope checklist</Link>.</p>
          <div className="mt-6 rounded-xl bg-[#10382e] p-5 text-white">
            <h3 className="text-xl font-semibold">Start with the page a homeowner will see</h3>
            <p className="my-3">Sequoia Scorecard checks public website and contact signals. Bring one service and one ZIP code to <Link className="underline" href="/contact#book">a review with Aaron</Link>. We can then walk through <Link className="underline" href="/research/ai-search-booked-jobs#second-opinion">how to verify the booking</Link> with your office.</p>
            <Link className="inline-block rounded-full bg-[#ffdd98] px-5 py-3 font-bold text-[#10382e]" href="/scorecard">Check my website</Link>
          </div>
        </section>
      )}
      {compare && <aside className="mt-7 rounded-xl border border-[#b9d1c0] bg-white p-6">
        <h2 className="font-serif text-2xl font-bold">What does the monthly fee change?</h2>
        <p className="mt-3">For Foundation, Sequoia works on two pages and publishes four Google Business Profile posts each month. Ask every provider which edits they publish, which they recommend and how they check the result.</p>
        {g.slug === "hvac-ai-search" && <p className="mt-4 rounded-lg bg-[#edf4ed] p-4"><strong>HVAC booking example.</strong> At Amazing Air Solutions, a homeowner can check when a diagnostic fee applies and when a replacement estimate is free. <Link className="font-semibold underline" href="/case-studies/amazing-air-solutions">See the mobile booking path we tested</Link>.</p>}
        {g.slug === "plumbing-ai-search" && <p className="mt-4 rounded-lg bg-[#edf4ed] p-4"><strong>Plumbing call volume.</strong> KABAM’s owner estimated the shop was receiving 15 to 20 calls a week, up from 10 to 12. We also fixed a tracking issue that could count one quote request twice. <Link className="font-semibold underline" href="/case-studies/kabam-plumbing">Read the interview and see how calls were counted</Link>.</p>}

<p className="mt-3">{g.slug === "hvac-ai-search" ? <Link className="underline" href="/podcast/episode-2#field-test">Try the Phoenix HVAC search test</Link> : g.slug === "plumbing-ai-search" ? <Link className="underline" href="/podcast/las-vegas-plumbing-ai-search#field-test">Compare two Las Vegas plumbing searches</Link> : <Link className="underline" href="/research/chatgpt-home-service-agencies#december-update">Compare mentions, links and citations</Link>}. See our <Link className="underline" href="/research/car-and-air">two-period auto detailing study</Link> for a reporting example from another trade.</p>
      </aside>}
      {bilingual ? <BilingualBookingTest /> : <><h2 className="mb-3 mt-9 font-serif text-3xl font-bold">Before you sign</h2><p>{g.decision}</p></>}
      {g.slug === "ai-search-with-an-existing-web-team" && <p className="mt-4">Confirm current terms before signing. See <Link className="underline" href="/ai-search-methodology">how we check AI answers</Link>.</p>}
      <div className="mt-8"><ComparisonSnapshot guide={g.slug} /></div>
    </article>
    <AgencyGuides current={g.slug} />
  </main>;
}
