import ResultHeadline from "@/components/ResultHeadline";
import Link from "next/link";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import PageUpdate from "@/components/PageUpdate";

type Case = {
  slug: string; name: string; title: string; summary: string; published: string;
  evidence: string; question: string; action: string; next: string;
  columns: string[]; rows: string[][]; method: string;
};
const modified = "2027-01-02";
const base = "https://www.sequoiageo.com";
const pathFor = (c: Case) => "/case-studies/" + c.slug;
export function caseMeta(c: Case): Metadata {
  const canonical = base + pathFor(c);
  return { title: c.title + " | Sequoia GEO", description: c.summary,
    alternates: {canonical}, other: {"dcterms.modified": modified},
    openGraph: {title: c.title, description: c.summary, url: canonical, type: "article"} };
}

export default function ClientCase({data: c, children}: {data: Case; children?: ReactNode}) {
  const url = base + pathFor(c);
  const org = {"@type":"Organization","@id":base+"/#organization",name:"Sequoia GEO"};
  return <article className="bg-[#faf9f4] text-[#0D2318]">
    <PageUpdate path={pathFor(c)} modified={modified} />
    <BreadcrumbJsonLd items={[{name:"Home",url:base+"/"},{name:"Case studies",url:base+"/case-studies"},{name:c.name,url}]} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({
      "@context":"https://schema.org", "@type":"Article", headline:c.title, description:c.summary,
      datePublished:c.published,dateModified:modified,mainEntityOfPage:url,author:org,publisher:org
    })}} />
    <header className="bg-[#0d3023] px-5 py-12 text-white sm:py-16">
      <div className="mx-auto max-w-4xl">
        <Link href="/case-studies" className="font-semibold text-[#f0cb79] underline underline-offset-4">All client work</Link>
        <p className="mt-8 font-bold text-[#c8edd2]">{c.name}</p>
        <h1 className="mt-3 max-w-4xl font-serif text-4xl font-bold leading-tight sm:text-5xl"><ResultHeadline title={c.title} dark /></h1>
        <p className="mt-5 max-w-3xl text-xl leading-8">{c.summary}</p>
        <p className="mt-6 text-base text-[#c8edd2]">{c.evidence}</p>
      </div>
    </header>
    <div className="mx-auto max-w-4xl space-y-9 px-5 py-10 text-lg leading-8 sm:py-14">
      <section><h2 className="font-serif text-3xl font-bold">{c.question}</h2><p className="mt-3">{c.action}</p></section>
      <figure>
        <figcaption className="mb-3 text-xl font-bold">{c.columns[0]}</figcaption>
        <div className="overflow-x-auto rounded-xl border border-[#c2d4c6] bg-white focus-visible:outline-2" role="region" aria-label={c.columns[0]} tabIndex={0}>
          <table className="w-full text-left text-base leading-6">
            <caption className="sr-only">{c.name}. {c.evidence}</caption>
            <thead className="bg-[#194c36] text-white"><tr>{c.columns.slice(1).map(h=><th scope="col" className="px-3 py-4 sm:px-5" key={h}>{h}</th>)}</tr></thead>
            <tbody>{c.rows.map(([label,...values])=><tr className="border-t border-[#d2dfd6] even:bg-[#f2f7f2]" key={label}>
              <th scope="row" className="px-3 py-4 sm:px-5">{label}</th>
              {values.map((v,i)=><td key={i} className="px-3 py-4 tabular-nums sm:px-5">{v}</td>)}
            </tr>)}</tbody>
          </table>
        </div>
      </figure>
      {children}
      <section className="rounded-xl border-l-4 border-[#b88724] bg-[#f7eed7] p-6">
        <h2 className="text-2xl font-bold">What to check in your shop</h2><p className="mt-3">{c.next}</p>
      </section>
      <aside className="border-t border-[#c2d4c6] pt-5 text-base leading-7 text-[#385446]">
        <h2 className="font-bold">Source and method</h2><p className="mt-2">{c.method}</p>
        <Link className="mt-3 inline-block font-semibold underline" href="/research/ai-search-booked-jobs">Use the worksheet to match calls to booked jobs</Link>
      </aside>
      <section className="rounded-xl bg-[#103d2c] p-6 text-white sm:p-8">
        <h2 className="font-serif text-3xl font-bold">Can homeowners find you and request a job?</h2>
        <p className="my-4 max-w-2xl text-lg">Enter your website to check local visibility, phone links and booking options. Get a 30-day action plan. No email required.</p>
        <Link href="/scorecard" className="forest-button">Run Sequoia Scorecard</Link>
        <p className="mt-5">Prefer a personal review? <Link className="font-semibold underline underline-offset-4" href="/ai-search-assessment">Request a free AI Search Snapshot</Link>.</p>
      </section>
    </div>
  </article>;
}
