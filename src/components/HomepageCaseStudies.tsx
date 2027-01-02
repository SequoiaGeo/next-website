import ResultHeadline from "@/components/ResultHeadline";

export const studies = [
  {
    name: "Window and insulation contractor",
    href: "/case-studies/window-insulation-company",
    service: "Paid advertising · February to March 2026",
    headline: "39% lower cost per verified inquiry",
    result: "Combined cost per inquiry across Google and Meta fell from $125.38 to $76.04. The smaller budget brought in 98 inquiries in March, down from 242 in February.",
    work: "We stopped treating visits as leads, then cut campaigns that weren’t producing local requests.",
    link: "See the spend and lead counts",
  },
  {
    name: "Luma Exteriors",
    href: "/case-studies/luma-exteriors",
    service: "Local search · May to June 2026",
    headline: "39% more Google Business Profile interactions",
    result: "Google recorded 61 interactions in June, up from 44 in May. These include website clicks and call taps.",
    work: "We updated the siding contractor’s profile and flagged a paid auto glass inquiry that Google later credited.",
    link: "See the profile and lead review",
  },
  {
    name: "KABAM Plumbing Services",
    href: "/case-studies/kabam-plumbing",
    service: "Client-reported experience · May 2026",
    headline: "50% more weekly calls at the low end of the owner’s estimate",
    result: "Michael Bissett estimated the change in weekly calls across his business. He recalled 10 to 12 calls a week before and 15 to 20 afterward. We compared 10 with 15.",
    work: "We rebuilt the plumbing service pages and fixed a tracking issue that could count one form twice.",
    source: "https://www.youtube.com/watch?v=IpbCaelX2jo&t=52",
    link: "See the plumbing case study",
  },
];

export function CaseCards() {
  return <div className="mt-7 grid gap-5 lg:grid-cols-3">
    {studies.map(s=><article key={s.href} className="flex flex-col rounded-2xl border border-[#cad9d0] bg-white p-6">
      <p className="text-base font-semibold text-[#325d46]">{s.service}</p>
      <h3 className="mt-3 font-serif text-2xl font-bold leading-tight text-[#103d2c]"><ResultHeadline title={s.headline} /></h3>
      <p className="mt-4 font-bold">{s.name}</p>
      <p className="mt-2 leading-7">{s.result}{s.source && <> <a className="font-semibold underline underline-offset-4" href={s.source}>Hear Mike at 0:52</a></>}</p>
      <p className="mb-5 mt-3 leading-7">{s.work}</p>
      <a className="mt-auto inline-flex min-h-11 items-center border-t border-[#cad9d0] pt-3 font-bold text-[#165439] underline underline-offset-4" href={s.href}>{s.link}</a>
    </article>)}
  </div>;
}

export default function HomepageCaseStudies() {
  return <section id="client-case-studies" aria-labelledby="client-case-studies-heading" className="scroll-mt-28 border-b border-[#173629]/15 bg-[#f7f3e9] py-12 text-[#0d2318]">
    <div className="mx-auto max-w-6xl px-5">
      <p className="font-semibold uppercase tracking-wider text-[#1a5c3a]">Client case studies</p>
      <h2 id="client-case-studies-heading" className="mt-3 font-serif text-3xl font-bold sm:text-4xl">What changed for these contractors?</h2>
      <CaseCards />
      <a href="/case-studies" className="mt-6 inline-block font-bold text-[#165439] underline underline-offset-4">See more client work and how we check bookings</a>
    </div>
  </section>;
}
