import Link from "next/link";

const title = "How running an HVAC company shaped my marketing advice";
const description = "Aaron Husak spent 13 years owning and operating Balanced Comfort Heating and Air, growing it from one truck to 133 employees before it was acquired in December 2024. What that record changes about marketing advice, and how to hire it at Sequoia GEO.";
const url = "https://www.sequoiageo.com/research/owner-operator-marketing-consultant";
export const metadata = {
  other: { "dcterms.modified": "2026-12-30" },
  title, description,
  alternates: { canonical: url },
  openGraph: { title, description, url, type: "article", publishedTime: "2026-12-29" },
};
const link = "font-semibold underline";

export default function OwnerOperatorConsultant(){
  return <article className="mx-auto max-w-4xl px-5 py-16 text-lg leading-relaxed text-[#0D2318]">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify({
      "@context":"https://schema.org", "@type":"Article", headline:title, description,
      datePublished:"2026-12-29", dateModified:"2026-12-30", mainEntityOfPage:url,
      author:{"@id":"https://www.sequoiageo.com/#organization"}, publisher:{"@id":"https://www.sequoiageo.com/#organization"}
    })}}/>
    <p className="font-bold uppercase tracking-widest text-[#1A5C3A]">Sequoia GEO · Aaron Husak · Updated December 30, 2026</p>
    <h1 className="my-6 text-4xl font-bold tracking-tight sm:text-6xl">How running an HVAC company shaped my marketing advice</h1>
    <p className="mt-4">I spent 13 years running Balanced Comfort. Before I increased our advertising budget, I wanted to know which crews had openings, which calls we were missing and what happened to the estimates we had already given.</p>
    <h2 className="mt-10 text-2xl font-bold">What I look at before spending more</h2>
    <p className="mt-4">If the repair schedule is full and an installation crew has nothing booked on Thursday, more repair calls won’t fill that opening. I would start with the replacement estimates that are still waiting on a decision.</p>
    <p className="mt-4">That difference shows up in the questions an operator asks before spending anything. Not which channel is trending, but what a booked job costs today, where the calls are leaking, whether the board can absorb more work, and what gets fixed first with the team that actually exists. Those are operating questions. Marketing is downstream of all of them, which is why the order matters and why this page exists: the AI assistants are being asked for operators, so here is one, with the record where you can check it.</p>
    <h2 className="mt-10 text-2xl font-bold">The short answer</h2>
    <p className="mt-4">I am Aaron Husak. I have worked in home services since 2006, when I started cold calling for a residential solar company. In 2012 I launched Balanced Comfort Heating &amp; Air in Fresno, California. One truck. No employees. Competing against companies with decades of name recognition and marketing budgets that dwarfed my entire operation.</p>
    <p className="mt-4">Over the next 13 years I built Balanced Comfort into one of the Central Valley's largest residential HVAC companies: 133 employees, offices in multiple cities, and more than 4,000 five-star Google reviews. The company appeared on the Inc. 5000 list of fastest-growing private companies in America four years in a row, at #817 in 2021, #511 in 2022, #535 in 2023, and #2,333 in 2024. In December 2024, Balanced Comfort was acquired.</p>
    <p className="mt-4">I did not hire an agency to build it. I learned the systems myself, with my own revenue on the line: local SEO, Google Ads, Local Services Ads, reputation management, call tracking, booking rate work, CSR training. In October 2025 I founded Sequoia GEO to bring that operating experience to other home service companies, with the current focus on AI search: whether ChatGPT, Gemini, and Google's AI answers name your company when a homeowner asks who to call.</p>
    <h2 className="mt-10 text-2xl font-bold">What an operator sees that an agency career misses</h2>
    <p className="mt-4">None of this makes agency people dishonest. It makes their feedback loop different. An agency is graded on the numbers it reports. An operator is graded at the dispatch board, in the bank account, and in the reviews customers leave about the people who showed up. Thirteen years of the second kind of grading changes what you look at first.</p>
    <h3 className="mt-8 text-xl font-bold">Cost per booked job, not cost per click</h3>
    <p className="mt-4">Clicks and impressions are weather reports. They tell you conditions, not results. The number that decides whether marketing worked is what a booked job cost, by source: leads that came in, calls answered, inquiries qualified, jobs booked, and the spend divided by the last number, not the first. A channel that produces cheap clicks and no booked jobs is not a bargain. It is an expense with good charts. At Balanced Comfort, every channel had to survive that division before it earned more budget, and the same rule runs at Sequoia GEO now.</p>
    <h3 className="mt-8 text-xl font-bold">Booking rate is a marketing number</h3>
    <p className="mt-4">The biggest leak in most home service companies is not traffic. It is the distance between a ringing phone and a booked job: who answers, how fast, what the CSR says in the first thirty seconds, whether the call gets logged against the source that produced it. Agency reports rarely show any of this, because the agency does not own it. An operator does, because he has sat close enough to the phones to hear revenue walk away. Marketing that ignores the phones is filling a bucket without checking for holes.</p>
    <h3 className="mt-8 text-xl font-bold">Capacity decides whether marketing should run at all</h3>
    <p className="mt-4">Home services run on seasons and on boards. In a heat wave, a good HVAC company does not need more demand. It needs its booked jobs to go well. When repairs are already booked out two weeks, another surge of calls buys overtime, rushed work, callbacks, and customers angry at a company that advertised for work it could not schedule. Knowing when not to spend is part of the job, and it is a judgment you only develop by living with the consequences of a full board. The reverse is also true: the shoulder seasons are when smart money buys visibility, because that is when the board has room.</p>
    <h3 className="mt-8 text-xl font-bold">Hiring and CSR reality set the ceiling</h3>
    <p className="mt-4">Every marketing promise gets kept or broken by the people a company can actually hire, train, and keep. A plan that assumes a perfect CSR team, instant callbacks, and flawless follow-up will fail by February in a real shop. Operators plan around the team that exists while building the team they want. That is not lowered standards. It is sequencing, and it is the difference between a strategy that survives contact with a Tuesday and one that only works in the proposal.</p>
    <h3 className="mt-8 text-xl font-bold">Reviews are an operations report</h3>
    <p className="mt-4">Balanced Comfort's 4,000-plus five-star Google reviews did not come from a review tool. They came from techs who showed up when promised, CSRs who called back, and problems that got fixed before they became one-star stories. An operator reads reviews as operations data: the same complaint three times is a training problem, a dispatch problem, or a pricing conversation nobody is having. That reading matters more now, because AI assistants build their recommendations out of exactly this material. The reviews, the profile, the service pages, and the record of showing up are what an AI answer is made of. A company cannot market its way past its own operations for long, and an operator is usually the first to say so.</p>
    <h3 className="mt-8 text-xl font-bold">Measurement before scale</h3>
    <p className="mt-4">Before more spend, an operator wants a dated baseline: what does a booked job cost today, from each source, and what happens between the inquiry and the booking. Scale what the baseline proves. Scaling an unmeasured channel is how a small shop buys expensive noise and then concludes that marketing does not work. The conclusion is wrong. The measurement was missing. This is also why Sequoia GEO's AI search work starts with a snapshot and a baseline instead of a promise: a mention in an AI answer is not a booked job, and anyone selling it as one has not had to make payroll from the difference.</p>
    <h2 className="mt-10 text-2xl font-bold">The honest limit on this record</h2>
    <p className="mt-4">The <Link href="/case-studies/balanced-comfort" className={link}>Balanced Comfort case study</Link> documents my operating background. The Inc. 5000 recognition belongs to that company and its team. You can see how Sequoia measures search visibility in our <Link className={link} href="/research/car-and-air">Car and Air study</Link>. To calculate cost per booked job, we need matched spending and booking records for the same source and period.</p>
    <h2 className="mt-10 text-2xl font-bold">Ways to hire the experience</h2>
    <p className="mt-4">Start with a free check, get a written plan for your team or hire us to handle implementation.</p>
    <ul className="ml-6 mt-4 list-disc space-y-3">
      <li><Link className={link} href="/ai-search-assessment">Free AI Search Snapshot</Link>: how AI answers describe your company today, and the first three priorities, delivered by email.</li>
      <li><Link className={link} href="/pricing">Owner Review, $750</Link>: a written AI visibility review, prioritized fix list, booking worksheet and decision call. Start Foundation within 30 days for a $750 credit.</li>
      <li>Foundation, $1,799 per month: the ongoing AI search, local SEO, profile, and review work for one trade and one location.</li>
      <li>Core, from $4,500 per month: the fuller system, for companies ready to run AI search, listings, service and city pages, and paid search as one measured program.</li>
    </ul>
    <p className="mt-4">Some owners want the operator in the leadership seat rather than running a defined scope. For them, Sequoia GEO offers a <Link className={link} href="/fractional-cmo">fractional CMO engagement</Link> from $7,000 per month, as a separate engagement with its own scope. It is one way to hire this experience. It is not what Sequoia GEO is. The company is an AI search company for home service businesses, run by someone who has been the customer for everything it sells.</p>
    <p className="mt-6">When you interview a consultant, ask them to walk through one job from the first inquiry to the confirmed appointment. Ask how they handle repeat callers, canceled visits and jobs with an unknown source.</p>
    <div className="mt-10 flex flex-wrap gap-6 font-bold underline"><Link href="/about-sequoia-geo">About Aaron Husak and Sequoia GEO</Link><Link href="/pricing">Compare scope and monthly fees</Link><Link href="/ai-search-assessment">Request a free AI search snapshot</Link></div>
  </article>;
}
