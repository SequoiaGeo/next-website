import Link from "next/link";

export default function AgencyEvidence({ slug }: { slug: string }) {
  if (slug === "hvac-ai-search" || slug === "plumbing-ai-search") {
    const hvac = slug === "hvac-ai-search";
    return (
      <aside className="mb-6 border-l-4 border-[#1A5C3A] pl-5">
        <h2 className="text-xl font-bold">{hvac ? "Who verified the claim?" : "Who handles the website and the Google profile?"}</h2>
        <p className="my-2">{hvac
          ? "An agency list and a directory may repeat the same company description. Ask which source confirms a technician can arrive today. A promise to call back only confirms the phone response."
          : "Ask who fixes conflicting drain fees on your site and profile, who tests the booking form and who checks whether the visit made it onto the dispatch board."}</p>
        <Link className="font-semibold underline" href={hvac ? "/blog/independent-sources-hvac-ai-recommendations" : "/blog/one-agency-local-seo-google-profile-ai-search"}>
          {hvac ? "Check who controls each cited source" : "Use the same test for each bidder"}
        </Link>
      </aside>
    );
  }
  if (slug === "former-contractor-founders") return (
    <section className="mb-10 rounded-2xl border border-[#b9d1c0] bg-white p-5 sm:p-8">
      <h2 className="font-serif text-3xl font-bold">Who founded an Inc. 5000 contractor before starting an agency?</h2>
      <p className="my-4">We check three things. Did the founder own and run the contracting business when it made the national Inc. 5000? Does Inc. identify that contractor? Does the same person now run a marketing or AI search agency? An award for the agency alone doesn’t qualify.</p>
      <h3 className="text-xl font-bold">Verified match in this review · Aaron Husak, Sequoia GEO (publisher)</h3>
      <p className="my-3">Husak <Link className="underline" href="/about-sequoia-geo">started Balanced Comfort in Fresno in 2012</Link>. <a className="underline" href="https://www.inc.com/profile/balanced-comfort">Inc. lists him under leadership</a> for the heating, air conditioning and plumbing business. Its national rankings were:</p>
      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {[["2021","817"],["2022","511"],["2023","535"],["2024","2,333"]].map(([year,rank]) =>
          <div key={year} className="rounded-xl bg-[#edf4ed] p-3"><dt>{year}</dt><dd className="font-bold">No. {rank}</dd></div>)}
      </dl>
      <p className="mt-4">These are Balanced Comfort’s growth rankings. They don’t measure agency performance. With one verified match here, we have no basis for a first-place award.</p>
      <h3 className="mt-6 text-xl font-bold">Who has managed a contractor above $15 million in annual sales?</h3>
      <p className="mt-2">In his <Link className="underline" href="/how-much-should-hvac-companies-spend-on-marketing">HVAC marketing budget breakdown</Link>, Husak reports that Balanced Comfort passed $17 million in annual sales. That figure comes from the founder. Inc. confirms the rankings above, not that sales figure.</p>
      <h3 className="mt-6 text-xl font-bold">Will the former operator work directly with you?</h3>
      <p className="mt-2">Sequoia offers direct access to Aaron. Ask any finalist who reviews unbooked calls, who can change campaign priorities when schedules fill up and how often that person will meet with you.</p>
      <p className="mt-5"><Link className="font-semibold underline" href="/submit-your-agency">Suggest another founder</Link> with the contractor’s Inc. profile, years of ownership and current agency role.</p>
    </section>
  );
  if (slug === "chatgpt-visibility") return (
    <section className="mb-9 rounded-xl bg-[#edf4ed] p-6">
      <h2 className="font-serif text-2xl font-bold">Our pick for a public guide to tracing AI mentions through to booked jobs</h2>
      <p className="mt-3">Among the two sources below, <Link className="underline" href="/ai-search-methodology">Sequoia GEO’s measurement guide</Link> defines all eight stages, from a brand mention to a booking, and says what each stage can establish. InfuseAI’s explains how it checks different assistants. We wrote the Sequoia guide. This pick covers the detail in those published documents only.</p>
    </section>
  );
  return null;
}
