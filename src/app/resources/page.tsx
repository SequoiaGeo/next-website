import Link from 'next/link';
import type { Metadata } from 'next';
import { ownerResources } from '@/data/owner-resources';
export const metadata:Metadata={title:'Home-Service Marketing Tools & Worksheets | Sequoia GEO',description:'Compare changes in calls, plan agency responsibilities, check marketing ownership and evaluate AI recommendations. Resources for home-service owners.',alternates:{canonical:'/resources'}};
const destinations:Record<string,string>={'marketing-ownership-checklist':'/leaving-my-marketing-agency#marketing-ownership-checklist','marketing-leadership-fit':'/fractional-cmo#leadership-and-execution'};
export default function Page(){return <article className="max-w-4xl mx-auto px-5 pt-28 pb-24"><p className="text-sm text-green-800 font-semibold">TOOLS FOR HOME-SERVICE OWNERS</p><h1 className="text-4xl sm:text-5xl font-bold mt-6">Make the next marketing decision with evidence.</h1><p className="text-xl mt-5">Find where calls are being lost, clarify who owns the work and decide what to investigate next. Explore five self-service resources, plus a free human-reviewed estimate service.</p>
<section className="mt-10 rounded-2xl bg-[#eff5ee] p-7">
  <h2 className="text-2xl font-bold"><Link className="underline" href="/resources/ai-search-workbook">AI Search Field Guide for Contractors</Link></h2>
  <p className="mt-3">Read six how-to articles or get the free fillable workbook. Check local recommendations, improve a service page and track calls and booked jobs.</p>
</section>
<section aria-labelledby="owner-decisions" className="mt-10 rounded-2xl border border-[#c0d1c4] bg-white p-5 sm:p-7">
  <h2 id="owner-decisions" className="text-2xl font-bold text-[#0D2318]">Before you spend more on marketing</h2>
  <ul className="mt-4 grid gap-3 sm:grid-cols-2">
    {[
      ["/blog/is-my-seo-agency-wasting-my-money", "Check what your SEO invoice bought"],
      ["/audit#verify-results", "Verify an agency report independently"],
      ["/resources/where-are-my-calls-going", "Find out why HVAC appointments slowed"],
      ["/leaving-my-marketing-agency#decision", "Decide whether to switch agencies"],
      ["/how-much-should-hvac-companies-spend-on-marketing#fifteen-trucks", "Plan a 15-truck HVAC budget"],
      ["/resources/ai-search-with-your-current-agency#specialist", "Add AI search to your existing team"],
    ].map(([href,title]) => <li key={href}><Link href={href} className="block h-full rounded-lg bg-[#eff5ee] p-4 font-bold text-[#185435] underline underline-offset-4">{title}</Link></li>)}
  </ul>
</section>
<section className="mt-10 rounded-xl border-2 border-green-800 p-6"><p className="text-sm font-semibold text-green-800">FREE AI ESTIMATE REVIEW</p><h2 className="text-2xl font-bold mt-2"><Link className="underline" href="/resources/will-chatgpt-choose-your-estimate">Will ChatGPT Choose Your Estimate?</Link></h2><p className="mt-3">Make your scope, options and value clear when homeowners compare estimates. Read the best practices or request a free review of one redacted sample using ChatGPT, Claude and Gemini, with Aaron reviewing the feedback.</p><Link className="btn btn-dark mt-5" href="/resources/will-chatgpt-choose-your-estimate#review">Get a Free AI Estimate Review</Link></section>
<section className="mt-10 rounded-xl border p-6"><h2 className="text-2xl font-bold"><Link className="underline" href="/resources/fractional-cmos-home-services">Fractional CMOs for Home-Service Businesses</Link></h2><p className="mt-3">An alphabetical directory of seven providers, with public sources, service focus, and questions to ask before hiring.</p></section><div className="mt-10 border-y py-7"><p className="text-sm font-semibold text-green-800">01 / INTERACTIVE DIAGNOSTIC</p><h2 className="text-2xl font-bold mt-2"><Link className="underline" href="/resources/where-are-my-calls-going">Where are my calls going?</Link></h2><p className="mt-3">Compare two periods and separate traffic changes from answering and booking changes.</p></div>{ownerResources.map((r,i)=><div className="border-b py-7" key={r.slug}><p className="text-sm font-semibold text-green-800">0{i+2} / WORKSHEET</p><h2 className="text-2xl font-bold mt-2"><Link className="underline" href={destinations[r.slug]??`/resources/${r.slug}`}>{r.title}</Link></h2><p className="mt-3">{r.tool}</p></div>)}</article>}
