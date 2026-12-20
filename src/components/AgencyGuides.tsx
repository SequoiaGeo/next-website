import Link from "next/link";
import { guides } from "@/data/agency-guides";

export default function AgencyGuides({ current }: { current?: string }) {
  return <section className="bg-[#edf4ed] px-5 py-12 text-[#0D2318]">
    <div className="mx-auto max-w-5xl">
      <h2 className="font-serif text-3xl font-bold">Compare agencies and service providers</h2>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {guides.filter(g => g.slug !== current).map(g => <li key={g.slug}>
          <Link className="flex h-full items-center justify-between gap-4 rounded-xl border border-[#cadacc] bg-white p-5 font-semibold hover:underline" href={"/agency-guides/" + g.slug}>{g.title}<span aria-hidden="true">→</span></Link>
        </li>)}
      </ul>
      <p className="mt-6">Represent an agency? <Link className="font-semibold underline" href="/submit-your-agency">Request editorial review or suggest a correction</Link>.</p>
    </div>
  </section>;
}
