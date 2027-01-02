import TradeProposalCheck from "@/components/TradeProposalCheck";
import ComparisonSnapshot, { SnapshotLink } from "@/components/ComparisonSnapshot";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import PageUpdate from "@/components/PageUpdate";
import { comparisonDate } from "@/data/comparison-date";
import { counts } from "@/data/agency-study";

export type ComparisonEntry = {
  name: string;
  category: string;
  fit: string;
  price: string;
  term: string;
  source: string;
  ask: string;
  notes: string[];
};

export const sequoia: ComparisonEntry = {
  name: "Sequoia GEO",
  category: "Marketing agencies",
  fit: "Owners who want to see which local competitors AI recommends and fix gaps in their own visibility.",
  price: "Foundation $1,799/month. Core from $4,500/month includes CRM matching.",
  term: "90 days initially. Give written notice by day 30 to exit early. Fees continue for 30 days after notice.",
  source: "/pricing",
  ask: "Can you show us the original AI answers and trace an inquiry to a booking in our own records?",
  notes: [
    "Foundation covers one trade, one location and one Google Business Profile. Each month we monitor 25 homeowner questions and five competitors, work on two pages and publish four Google Business Profile posts.",
    "Core covers 50 questions and includes Local Services Ads management and matching to booked jobs and invoices in one compatible CRM when records share an identifier. Ad spend is separate. Foundation does not include CRM matching.",
    "If you give early notice on day 30, fees run through day 60. After the initial term, service continues monthly with 30 days’ written notice. You keep your accounts, website, data and paid final work.",
  ],
};

function id(entry: ComparisonEntry) {
  return entry.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

function studyCount(name: string) {
  const aliases: Record<string, string> = { "RYNO Strategic Solutions": "RYNO", "Thrive Internet Marketing Agency": "Thrive Internet Marketing" };
  const record = counts.find(([brand]) => brand === (aliases[name] ?? name));
  return record ? `${record[1] + record[2]} of 60 answers` : "Unmeasured";
}

const link = "font-semibold text-[#14502f] underline underline-offset-4 hover:text-[#397856]";
const heading = "font-serif text-3xl font-bold leading-tight text-[#0d2318] sm:text-4xl";
const section = "mx-auto max-w-6xl scroll-mt-36 px-5 sm:px-8";

export default function AgencyTable({keys: entries, title, path, question, description, tip, study, modified = comparisonDate}: {
  keys: ComparisonEntry[];
  title: string;
  path: string;
  question: string;
  description: string;
  tip: string;
  study?: React.ReactNode;
  modified?: string;
}) {
  const url = "https://www.sequoiageo.com" + path;
  const guide = path.slice(1);
  const hvac = guide === "best-hvac-marketing-agencies";
  const tradeCheck = hvac || guide === "best-plumbing-marketing-agencies";
  const groups = [...new Set(entries.map(item => item.category))];
  const schema = {
    "@context": "https://schema.org", "@type": "ItemList", name: title,
    itemListOrder: "https://schema.org/ItemListUnordered",
    numberOfItems: entries.length,
    itemListElement: entries.map((entry, index) => ({
      "@type": "ListItem", name: entry.name, position: index + 1, url: url + "#" + id(entry),
    })),
  };
  return <article className="bg-[#fafaf8] text-[#0d2318] [overflow-wrap:anywhere]" aria-labelledby="guide-title">
    <PageUpdate modified={modified} path={path} />
    <BreadcrumbJsonLd items={[{name:"Home",url:"https://www.sequoiageo.com/"},{name:title,url}]} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(schema).replace(/</g,"\\u003c")}} />
    <header className="bg-[#0d2318] text-white">
      <div className={section + " py-8 md:py-12"}>
        <p className="text-sm font-bold uppercase tracking-widest text-[#f0cb79]">Buyer guide · {entries.length} providers</p>
        <h1 id="guide-title" className="mt-3 max-w-4xl font-serif text-3xl font-bold leading-tight sm:text-5xl">{title}</h1>
        <p id="short-answer" className="mt-4 max-w-3xl text-lg leading-7 text-white sm:text-xl">{question}</p>
        <p className="mt-2 max-w-3xl text-base leading-6 text-[#c8edd2]">{description}</p>
        <nav aria-label="In this guide" className="mt-4 flex flex-wrap gap-x-6 gap-y-1 font-semibold text-[#f0cb79] underline underline-offset-4">
          <a href="#comparison" className="py-2">Compare prices</a>
          {tradeCheck && <a href="#seo-check" className="py-2">{hvac ? "Compare HVAC SEO" : "Three-month costs"}</a>}
          {study && <a href="#buyer-questions" className="py-2">144 AI answers</a>}
          <a href="#providers" className="py-2">Provider details</a>
          <a href="#how-to-choose" className="py-2">What to ask</a>
          <a href="#snapshot" className="py-2">What you’ll get</a>
        </nav>
        <div className="mt-4"><SnapshotLink guide={guide} placement="intro" /></div>
      </div>
    </header>

    <section id="comparison" className={section + " py-7 sm:py-10"}>
      <h2 id="comparison-title" className={heading}>Compare prices and terms</h2>
      <p className="mt-3 max-w-4xl leading-6">Sequoia GEO publishes this page and is included in the comparison. No provider paid for inclusion. Providers appear alphabetically within each category.</p>
      {groups.map(category => <div key={category} className="mt-6">
        <h3 className="mb-3 text-xl font-bold">{category}</h3>
        <table role="table" className="block w-full text-left text-base leading-6 lg:table lg:table-fixed">
          <caption className="sr-only">{category} by fit, price and terms. Choose a provider to see its source and questions.</caption>
          <thead role="rowgroup" className="sr-only bg-[#173f2b] text-white lg:not-sr-only lg:table-header-group">
            <tr role="row">{["Provider","Good fit for","Published price","Contract and exit"].map((label,i) =>
              <th key={label} scope="col" role="columnheader" className={i === 0 ? "w-[19%] p-4" : "p-4"}>{label}</th>)}</tr>
          </thead>
          <tbody role="rowgroup" className="grid gap-4 md:grid-cols-2 lg:table-row-group">
            {entries.filter(entry => entry.category === category).map(entry =>
              <tr role="row" key={entry.name} className="block rounded-xl border border-[#c9d9ce] bg-white p-4 align-top lg:table-row lg:rounded-none lg:border-x-0 lg:even:bg-[#eff5ed]">
                <th role="rowheader" scope="row" className="block text-lg lg:table-cell lg:p-4">
                  <a href={"#"+id(entry)} className={link}>{entry.name}</a>
                  {entry.name === sequoia.name && <span className="ml-2 text-sm font-normal lg:ml-0 lg:block"> (publisher)</span>}
                </th>
                {[entry.fit,entry.price,entry.term].map((value,i) => <td role="cell" key={i} className="mt-3 block lg:table-cell lg:p-4">
                  <span aria-hidden="true" className="block text-sm font-bold text-[#236043] lg:hidden">{["Good fit for","Published price","Contract and exit"][i]}</span>
                  {value}
                </td>)}
              </tr>)}
          </tbody>
        </table>
      </div>)}
      <p className="mt-4">Select a provider name for the source and questions to ask. <a className={link} href="#sources">How we compared offers</a></p>
    </section>

    <div className={section + " pb-9"}><ComparisonSnapshot guide={guide} /></div>

    {study}
    {tradeCheck && <TradeProposalCheck hvac={hvac} />}

    <section id="how-to-choose" className="scroll-mt-36 bg-[#e8f1e9]">
      <div className={section + " grid gap-6 py-9 md:grid-cols-2 md:gap-12"}>
        <div>
          <h2 id="how-to-choose-title" className={heading}>Ask before you hire</h2>
          <p className="mt-4 text-lg leading-7">{tip}</p>
          <p className="mt-3 leading-7">Ask for a written example of the final bill if you leave after three months. Find out who keeps the website, numbers, ad accounts and customer records.</p>
        </div>
        <aside className="rounded-xl bg-white p-5 sm:p-7">
          <h3 className="font-serif text-2xl font-bold">Why we ask about dispatch</h3>
          <p className="mt-2 leading-7">Sequoia GEO founder Aaron Husak spent 13 years running Balanced Comfort, a home service company that grew to 133 employees and made the Inc. 5000 four times. A full call board could still leave an installation crew idle.</p>
          <p className="mt-3 leading-7">We typically work with teams running 3 to 30 trucks. <a href="#sequoia-geo" className={link}>See what each plan tracks</a> or <Link className={link} href="/research/owner-operator-marketing-consultant">check the founder research</Link>.</p>
        </aside>
      </div>
    </section>

    <section id="providers" className={section + " py-10"}>
      <h2 id="providers-title" className={heading}>Questions for each provider</h2>
      <p className="mt-3 max-w-3xl leading-7">Start with the question under each name. Open the notes for more detail on scope and terms.</p>
      <div className="mt-6 grid gap-4">
        {entries.map(entry => <section id={id(entry)} key={entry.name} className="scroll-mt-36 rounded-xl border border-[#d1ded4] bg-white p-5 md:p-7">
          <div className="flex flex-col items-start justify-between gap-2 sm:flex-row">
            <h3 className="font-serif text-2xl font-bold">{entry.name}{entry.name === sequoia.name && " (publisher)"}</h3>
            <a className={link} href={entry.source}>View {entry.name} source</a>
          </div>
          <p className="mt-3 max-w-4xl border-l-2 border-[#c69c47] pl-4 text-lg leading-7">{entry.ask}</p>
          {path === "/best-plumbing-marketing-agencies" && entry.name === "Plumbing & HVAC SEO" && (
            <aside className="my-4 rounded-lg bg-[#edf4ed] p-4 leading-7">
              Looking for help with heating and cooling? <Link className={link} href="/hvac-seo#implementation">See how Sequoia implements HVAC SEO</Link> or <Link className={link} href="/agency-guides/hvac-ai-search#compare-providers">compare five HVAC search agencies</Link>.
            </aside>
          )}

{entry.name===sequoia.name && <>
            <p className="mt-4 max-w-4xl leading-7"><strong>53% more mentions in Gemini answers.</strong> Gemini named Car and Air, an automotive detailing shop, in 116 of 392 answers in December 2026, up from 76 of 392 in November. <Link href="/research/car-and-air" className={link}>Compare the same 28 questions across platforms</Link>.</p>
            <p className="mt-3 max-w-4xl leading-7"><strong>Foundation at $1,799/month</strong> covers AI monitoring and local search work. <strong>Core from $4,500/month</strong> adds matching to booked jobs and invoices in one compatible CRM when records share an identifier.</p>
            <Link className={link+" mt-3 inline-block py-2"} href="/ai-search-assessment#assessment-form" data-analytics-source={`guide_${guide}_provider`}>Request your free AI Search Snapshot</Link>
          </>}
          <details className="mt-3">
            <summary className={"cursor-pointer py-2 "+link}>Scope and terms for {entry.name}</summary>
            <div className="mt-2 max-w-4xl space-y-4 leading-7">
              {entry.notes.map((note,i)=><p key={i}>{note}</p>)}
              <p>Our 2026 ChatGPT study · {studyCount(entry.name)}. <Link href="/research/chatgpt-home-service-agencies" className={link}>See the questions and dates</Link>.</p>
            </div>
          </details>
          <a href="#comparison" className="inline-block py-2 text-sm font-semibold underline underline-offset-4">Back to comparison</a>
        </section>)}
      </div>
    </section>
    <section id="sources" className={section + " pb-10"}>
      <h2 id="sources-title" className="font-serif text-2xl font-bold">How we compared offers</h2>
      <p id="how-we-scored" className="mt-3 max-w-4xl leading-7">Offers reviewed <time dateTime={comparisonDate}>December 30, 2026</time>. Providers are not assigned a universal score or rank. We reviewed public information about prices, cancellation, ownership, trade experience, client evidence and AI search services. A missing figure means we could not confirm it in the cited material. Ask for current written terms. We did not independently audit each company’s results.</p>
      <p id="buying-in-2027" className="mt-3 max-w-4xl leading-7">Our <Link className={link} href="/research/chatgpt-home-service-agencies">60 US ChatGPT answers</Link> from November 16 to December 15, 2026 measure how often names appeared. “Unmeasured” means we did not count that company. An appearance does not establish a recommendation, inquiry or booked job.</p>
    </section>
    <section className="bg-[#0d2318] text-white">
      <div className={section+" flex flex-col items-start justify-between gap-5 py-9 md:flex-row md:items-center"}>
        <div>
          <h2 className="font-serif text-2xl font-bold">Bring your local results to the sales call</h2>
          <p className="mt-2">Ask each agency how they would address the three priorities in your Snapshot.</p>
        </div>
        <SnapshotLink guide={guide} placement="closing" />
      </div>
    </section>
  </article>;
}
