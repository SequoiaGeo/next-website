import Link from "next/link";
import Image from "next/image";
export default function FieldExpert({job, caseHref, caseLabel}:{job:string; caseHref?:string; caseLabel?:string}){return <aside className="my-7 rounded-2xl border border-[#c69c47] bg-[#0d3023] p-5 text-left text-white sm:flex sm:items-center sm:gap-5">
<Image src="/aaron-husak.webp" width={96} height={96} alt="Aaron Husak" className="mb-3 h-24 w-24 shrink-0 rounded-full object-cover object-top sm:mb-0"/>
<div><p className="font-bold text-[#f0cb79]">AI search expertise from a former HVAC owner</p>
<p className="my-2 text-base leading-7">Aaron Husak ran Balanced Comfort for 13 years. When your team has room for {job}, he checks who gets recommended for that work and how your office tracks the resulting calls.</p>
<p className="text-base"><Link className="underline" href="/pricing">Monthly work from $1,799</Link></p>
<Link className="mt-3 inline-block font-bold text-[#f0cb79] underline" href="/research/sample-snapshot">See five real questions</Link>
<div className="mt-3 flex flex-wrap gap-x-4 gap-y-2 text-base underline"><Link href="/ai-search-for-home-services">How AI search works</Link><Link href={caseHref ? "#trade-snapshot" : "/ai-search-assessment#assessment-form"}>Get my free AI Search Snapshot</Link><Link href={caseHref ?? "/research/car-and-air"}>{caseLabel ?? "See an AI study from auto detailing"}</Link></div></div></aside>}
