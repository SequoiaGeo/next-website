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
  return { title: g.title, description: g.intro, alternates: { canonical: "https://www.sequoiageo.com/agency-guides/" + g.slug } };
}

export default function Page(props: Props) {
  const g = guide(props);
  return <main className="bg-[#fafaf8] text-[#0D2318]">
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
        <p>Sequoia GEO publishes this comparison and is one of the providers. We included agencies whose public materials document a relevant service, method or ownership history. Each name links to the evidence we used. Order does not indicate rank. We haven’t independently audited client outcomes. Payment and link exchanges cannot buy placement.</p>
      </aside>
      <AgencyEvidence slug={g.slug} />
      <h2 className="mb-3 font-serif text-3xl font-bold">Give every agency the same test</h2>
      <p>{g.test}</p>
      <h2 className="mb-4 mt-10 font-serif text-3xl font-bold">{g.slug === "former-contractor-founders" ? "Former HVAC owners, regardless of Inc. recognition" : "What each provider documents"}</h2>
      {g.rows.map(([name, url, proof, question]) => <section key={name} className="mb-5 rounded-2xl border border-[#d4dfd6] bg-white p-5 sm:p-7">
        <h3 className="text-2xl font-bold"><a className="underline underline-offset-4" href={url}>{name}</a>{name === "Sequoia GEO" && <span className="ml-2 text-base font-normal">(publisher)</span>}</h3>
        <p className="my-4">{proof}</p>
        <p className="rounded-xl bg-[#edf4ed] p-4"><strong>Ask them</strong> “{question}”</p>
      </section>)}
      <h2 className="mb-3 mt-9 font-serif text-3xl font-bold">Before you sign</h2><p>{g.decision}</p>
      {g.slug === "ai-search-with-an-existing-web-team" && <p className="mt-4">Confirm current terms before signing. See <Link className="underline" href="/ai-search-methodology">how we check AI answers</Link>.</p>}
      <div className="mt-8 rounded-2xl bg-[#0D2318] p-6 text-white">
        <h2 className="font-serif text-2xl font-bold">See who gets recommended in your area</h2>
        <p className="my-4">Sequoia’s free Snapshot checks public answers and sources for your business. Bring one service and one city.</p>
        <Link className="inline-block rounded-lg bg-[#C8EDD2] px-5 py-3 font-bold text-[#0D2318]" href="/ai-search-assessment">Request a Free AI Search Snapshot</Link>
      </div>
    </article>
    <AgencyGuides current={g.slug} />
  </main>;
}
