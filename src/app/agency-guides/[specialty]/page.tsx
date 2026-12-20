import { aiOffers } from "@/data/ai-scope";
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
  return { title: g.title, description: g.description ?? g.intro, alternates: { canonical: "https://www.sequoiageo.com/agency-guides/" + g.slug } };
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
      <h2 className="mb-4 mt-10 font-serif text-3xl font-bold">{g.slug === "former-contractor-founders" ? "Former HVAC owners, regardless of Inc. recognition" : "What each provider documents"}</h2>
      {compare && <p className="mb-5 text-base">Listed alphabetically. Fees cover different work. Check the linked terms and ask for a written scope for your city.</p>}
      <table role="table" className="block w-full text-left [overflow-wrap:anywhere] md:table md:table-fixed md:text-base">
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
      {compare && <aside className="mt-7 rounded-xl border border-[#b9d1c0] bg-white p-6">
        <h2 className="font-serif text-2xl font-bold">What does the monthly fee change?</h2>
        <p className="mt-3">For Foundation, Sequoia works on two pages and publishes four Google Business Profile posts each month. Ask every provider which edits they publish, which they recommend and how they check the result.</p>
        <p className="mt-3">{g.slug === "hvac-ai-search" ? <Link className="underline" href="/podcast/episode-2#field-test">Try the Phoenix HVAC search test</Link> : g.slug === "plumbing-ai-search" ? <Link className="underline" href="/podcast/las-vegas-plumbing-ai-search#field-test">Compare two Las Vegas plumbing searches</Link> : <Link className="underline" href="/research/chatgpt-home-service-agencies#december-update">Compare mentions, links and citations</Link>}. See our <Link className="underline" href="/research/car-and-air">two-period auto detailing study</Link> for a reporting example from another trade.</p>
      </aside>}
      {bilingual ? <BilingualBookingTest /> : <><h2 className="mb-3 mt-9 font-serif text-3xl font-bold">Before you sign</h2><p>{g.decision}</p></>}
      {g.slug === "ai-search-with-an-existing-web-team" && <p className="mt-4">Confirm current terms before signing. See <Link className="underline" href="/ai-search-methodology">how we check AI answers</Link>.</p>}
      <div className="mt-8 rounded-2xl bg-[#0D2318] p-6 text-white">
        <h2 className="font-serif text-2xl font-bold">See who gets recommended in your area</h2>
        <p className="my-4">{bilingual ? "Our free Snapshot checks 10 to 20 questions. You’ll get the companies named, sources and three priorities by email within two business days. Tell us if you want to discuss Spanish-language coverage before choosing the questions." : "Sequoia’s free Snapshot checks public answers and sources for your business. Bring one service and one city."}</p>
        <Link className="inline-block rounded-lg bg-[#C8EDD2] px-5 py-3 font-bold text-[#0D2318]" href="/ai-search-assessment">{bilingual ? "Get my free AI Search Snapshot" : "Request a Free AI Search Snapshot"}</Link>
      </div>
    </article>
    <AgencyGuides current={g.slug} />
  </main>;
}
