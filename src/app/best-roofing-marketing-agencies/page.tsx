import AgencyGuides from "@/components/AgencyGuides";
import type { Metadata } from "next";
import Link from "next/link";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";
import AiSearchEvidencePath from "@/components/AiSearchEvidencePath";

export const metadata: Metadata = {
  title: "Best Roofing Marketing Agencies 2026 | Buyer’s Guide",
  description:
    "Compare nine roofing marketing providers by published services, local SEO, AI visibility, ownership, and reporting. An editorial shortlist with source links and a publisher disclosure.",
  alternates: { canonical: "https://www.sequoiageo.com/best-roofing-marketing-agencies" },
  openGraph: {
    type: "article",
    title: "Best Roofing Marketing Agencies 2026 | Buyer's Guide",
    description: "Compare nine providers by published services, local SEO, AI visibility, ownership and reporting.",
    url: "https://www.sequoiageo.com/best-roofing-marketing-agencies",
    modifiedTime: "2026-12-04",
    images: [{ url: "/og-image.png", alt: "Sequoia GEO roofing marketing buyer's guide" }],
  },
};

// Alphabetical display order, not a performance ranking.
const agencies = [
  {
    id: "built-right-digital",
    name: "Built-Right Digital",
    focus: "Websites and paid media",
    summary: "Built-Right Digital publishes a roofing service offering alongside its broader home services practice. Its roofing page describes websites, SEO, Google Ads, Local Services Ads, and Meta advertising.",
    fit: "Consider when you want to compare a defined package across website work and acquisition channels.",
    questions: ["Which channels and deliverables are included in the proposed package?", "How are media spend, setup costs, tracking, and website handover handled?"],
    source: "https://builtrightdigital.com/roofers/",
    sourceLabel: "Built-Right Digital roofing services",
  },
  {
    id: "contractor-marketing-pros",
    name: "Contractor Marketing Pros",
    focus: "Multiple marketing channels",
    summary: "Contractor Marketing Pros identifies itself as the successor to Roofing Marketing Pros and now serves multiple home service trades. Its published services include website design, SEO, paid advertising, and lead automation.",
    fit: "Consider when your brief includes both acquisition and follow-up workflows.",
    questions: ["Which parts of follow-up are automated, and who handles replies and missed calls?", "How does the report separate new inquiries, qualified roofing leads, appointments, and jobs booked?"],
    source: "https://contractormarketingpros.net/",
    sourceLabel: "Contractor Marketing Pros services and company background",
  },
  {
    id: "hook-agency",
    name: "Hook Agency",
    focus: "Roofing SEO and website work",
    summary: "Hook Agency’s roofing SEO page describes content, link building, technical changes, and monthly reporting, with designers and developers available for website changes. These are published service descriptions, not independently verified performance results.",
    fit: "Consider when the main brief is improving the roofing website and organic search program.",
    questions: ["What technical, content, and local search work will be delivered each month?", "Who owns the website, content, accounts, and reporting access after the engagement ends?"],
    source: "https://hookagency.com/roofing-marketing/seo/",
    sourceLabel: "Hook Agency roofing SEO services",
  },
  {
    id: "jobnimbus-marketing",
    name: "JobNimbus Marketing",
    focus: "Roofing websites, SEO, and ads",
    summary: "JobNimbus Marketing publishes website creation, roofing SEO, and paid advertising services using Google and Meta. Its service page discusses emergency repairs, storm damage, insurance restoration, and seasonal demand.",
    fit: "Consider when evaluating marketing alongside your roofing operations software.",
    questions: ["Does the proposed scope require a JobNimbus subscription, and what does each subscription cover?", "Can the team demonstrate how source data reaches your CRM and how records can be exported?"],
    source: "https://www.jobnimbus.com/marketing",
    sourceLabel: "JobNimbus Marketing services",
  },
  {
    id: "profit-roofing-systems",
    name: "Profit Roofing Systems",
    focus: "Digital and neighborhood marketing",
    summary: "Profit Roofing Systems lists SEO, Google Ads, Facebook Ads, social media, and website services. It also describes NeighborGOOD as neighborhood visibility and supported door-knocking work.",
    fit: "Consider when your plan includes local field activity alongside digital acquisition.",
    questions: ["What does neighborhood support include, and which tasks remain with your field team?", "How will digital inquiries and canvassing appointments be attributed without double counting?"],
    source: "https://profitroofingsystems.com/",
    sourceLabel: "Profit Roofing Systems services and NeighborGOOD overview",
  },
  {
    id: "rival-digital",
    name: "Rival Digital",
    focus: "Roofing and broader home services",
    summary: "Rival Digital has a dedicated roofing marketing page covering SEO, paid advertising, and Local Services Ads. Its service navigation also lists website design, local SEO, and AI search optimization.",
    fit: "Consider when comparing roofing support with a broader home services marketing scope.",
    questions: ["Which roofing deliverables and AI search activities are included in this proposal?", "Who executes each channel, and what evidence will show progress in the markets you serve?"],
    source: "https://rivaldigital.com/industries/roofing/",
    sourceLabel: "Rival Digital roofing services",
  },
  {
    id: "roofing-webmasters",
    name: "Roofing Webmasters",
    focus: "Local SEO and AI search",
    summary: "Roofing Webmasters publishes SEO, website design, local SEO, reputation, and answer engine optimization services. Its DataPins software is described as publishing jobsite information and supporting review requests.",
    fit: "Consider when your team can supply project details and wants to evaluate a software-supported local search program.",
    questions: ["What project information must your crews collect, and who checks accuracy before publication?", "What happens to the website, jobsite content, and data exports if the software subscription ends?"],
    source: "https://www.roofingwebmasters.com/",
    sourceLabel: "Roofing Webmasters services and DataPins overview",
  },
  {
    id: "ryno-strategic-solutions",
    name: "RYNO Strategic Solutions",
    focus: "Marketing and call handling",
    summary: "RYNO’s roofing page lists websites, paid media, SEO, generative engine optimization, Local Services Ads, CSR coaching, and RYNOtrax reporting. It also describes call classification and website ownership.",
    fit: "Consider when the brief includes call handling and reporting alongside marketing delivery.",
    questions: ["Can the team demonstrate attribution using your actual CRM and booking workflow?", "What assets can you export, and which reporting or coaching features carry separate fees?"],
    source: "https://rynoss.com/industries/roofing/",
    sourceLabel: "RYNO roofing services",
  },
  {
    id: "sequoia-geo",
    name: "Sequoia GEO",
    focus: "Local search and lead attribution",
    summary: "Sequoia GEO’s roofing SEO scope covers Google Business Profile, service and location pages, technical health, content, reputation, and reporting to qualified inquiries and jobs booked. Sequoia GEO publishes this guide and is a provider on the shortlist.",
    fit: "Consider when you want to evaluate local search work alongside the path from inquiry to booked work.",
    questions: ["Which work will be delivered directly, and what access or staff participation is required?", "Which evidence comes from roofing work, and which comes from adjacent home service trades?"],
    source: "https://www.sequoiageo.com/roofing-seo",
    sourceLabel: "Sequoia GEO roofing SEO scope",
  },
];

const buyingCriteria = [
  { title: "Match scope to the work you want", text: "Define residential or commercial work, repair or replacement, retail or storm demand, and the locations your crews can serve. Ask for a written delivery plan, channel responsibilities, total fees, media spend, initial term, cancellation terms, and any exclusivity limits. A package name does not establish its scope." },
  { title: "Confirm ownership before signing", text: "Document ownership and administrator access for the domain, website, content, Google Business Profile, ad accounts, analytics, tracking numbers, and CRM data. Include export formats, transfer costs, and a handover process. Ask which software or licensed features stop working when you leave." },
  { title: "Inspect the local SEO plan", text: "Ask how the provider will check crawlability, service and location accuracy, Google Business Profile information, review requests, and useful project evidence. Request examples of proposed pages and the reporting baseline. Pages should reflect services and locations the roofer can actually fulfill." },
  { title: "Define AI visibility separately", text: "Ask which products, prompts, markets, and dates will be monitored, and how mentions, citations, recommendations, and referral visits will be distinguished. Keep the original answers or source captures. A monitored mention is an observation for that prompt and run, not proof of a qualified lead or a booked job." },
  { title: "Measure qualified leads and jobs booked", text: "Agree on qualification rules, deduplication, service-area eligibility, and spam handling. Report calls, forms, qualified leads, booked inspections, and booked roofing jobs as separate stages. Define what counts as a booked job in your CRM, and show cost per qualified lead and cost per booked job with the period and cost basis attached." },
  { title: "Test evidence and delivery capacity", text: "Request a relevant reference or a case study with dates, starting conditions, scope, spend, and metric definitions. Ask who does the work and how often you can review it. Provider case studies can inform a conversation, but results from another contractor do not establish what your market will produce." },
];

export default function BestRoofingAgenciesPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[
        { name: "Home", url: "https://www.sequoiageo.com/" },
        { name: "Roofing Marketing Agency Buyer’s Guide", url: "https://www.sequoiageo.com/best-roofing-marketing-agencies" },
      ]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "Article",
        headline: "Best Roofing Marketing Agencies 2026: A Buyer’s Guide",
        description: metadata.description,
        author: { "@type": "Organization", name: "Sequoia GEO" },
        publisher: { "@type": "Organization", name: "Sequoia GEO", url: "https://www.sequoiageo.com" },
        dateModified: "2026-12-04",
        mainEntityOfPage: "https://www.sequoiageo.com/best-roofing-marketing-agencies",
      }) }} />
      <article aria-labelledby="guide-title">
        <header className="bg-[#0D2318] py-20 sm:py-28">
          <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center">
            <p className="section-overline on-dark mb-4">Roofing Agency Buyer’s Guide</p>
            <h1 id="guide-title" className="font-serif text-4xl font-extrabold tracking-tight text-white sm:text-5xl leading-tight">Best Roofing Marketing Agencies 2026: A Buyer’s Guide</h1>
            <p className="mt-6 text-xl leading-relaxed text-[#C8EDD2]/80 max-w-2xl mx-auto">Compare nine providers by published scope, ownership, local SEO, AI visibility, and the path from qualified leads to jobs booked.</p>
            <p className="mt-4 text-sm text-[#C8EDD2]/80">By Sequoia GEO. Reviewed <time dateTime="2026-12-04">December 4, 2026</time>.</p>
          </div>
        </header>
        <aside aria-label="Publisher disclosure" className="bg-amber-50 border-b border-amber-200">
          <p className="mx-auto max-w-4xl px-6 lg:px-8 py-5 text-sm text-amber-900"><strong>Disclosure:</strong> Sequoia GEO publishes this guide and sells services covered here. This is an editorial shortlist, arranged alphabetically, with no performance scores or numerical ranking. Our inclusion creates a commercial interest that readers should consider.</p>
        </aside>
        <div className="mx-auto max-w-4xl px-6 lg:px-8 py-12">
          <nav aria-label="Guide contents" className="rounded-2xl border border-gray-200 bg-[#fafaf8] p-6">
            <h2 className="text-lg font-bold text-[#1a1a1a]">In this guide</h2>
            <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-3 text-sm font-semibold text-[#1A5C3A]">
              <li><a href="#methodology" className="underline underline-offset-4">How to use this shortlist</a></li>
              <li><a href="#providers" className="underline underline-offset-4">Compare nine providers</a></li>
              <li><a href="#buying-criteria" className="underline underline-offset-4">Questions before you hire</a></li>
            </ul>
          </nav>
          <section id="methodology" aria-labelledby="methodology-title" className="pt-10 scroll-mt-24">
            <h2 id="methodology-title" className="text-2xl font-extrabold text-[#1a1a1a]">How to use this shortlist</h2>
            <p className="mt-4 text-gray-600 leading-relaxed">The best fit depends on your service mix, market, budget, operating capacity, and existing accounts. We reviewed the official service pages linked below on December 4, 2026 to check what each provider publicly offers. The list includes roofing specialists, broader home services agencies, and a software company’s marketing service. It is not an exhaustive market survey.</p>
            <p className="mt-4 text-gray-600 leading-relaxed">Published offerings are provider statements. We did not audit client accounts, independently validate case-study outcomes, or score delivery quality. The fit notes and questions are our editorial judgment. Get current pricing, scope, contract terms, and ownership commitments in writing from each provider.</p>
            <p className="mt-4 text-gray-600 leading-relaxed">We publish companion shortlists for the other trades, including <Link href="/best-plumbing-marketing-agencies" className="font-semibold text-[#1A5C3A] underline underline-offset-4">plumbing marketing agencies</Link>, built the same way: published offers only, with no audited outcomes or scores.</p>
          </section>
        </div>
        <section id="providers" aria-labelledby="providers-title" className="bg-white pb-16 scroll-mt-24">
          <div className="mx-auto max-w-4xl px-6 lg:px-8 space-y-8">
            <h2 id="providers-title" className="text-2xl font-extrabold text-[#1a1a1a]">Nine providers to evaluate</h2>
            {agencies.map((agency) => (
              <section key={agency.id} id={agency.id} aria-labelledby={`${agency.id}-title`} className={`rounded-2xl border p-6 sm:p-8 shadow-sm scroll-mt-24 ${agency.id === "sequoia-geo" ? "border-[#3A9E6A]/40 ring-2 ring-[#3A9E6A]/20" : "border-gray-200"}`}>
                <div className="flex flex-col items-start justify-between gap-4 sm:flex-row">
                  <h3 id={`${agency.id}-title`} className="text-xl font-extrabold text-[#1a1a1a]">{agency.name}</h3>
                  <span className="rounded-full border border-[#3A9E6A]/30 bg-[#C8EDD2]/50 px-3 py-1 text-sm font-semibold text-[#1A5C3A]">{agency.focus}</span>
                </div>
                <p className="mt-5 text-gray-600 leading-relaxed">{agency.summary}</p>
                <p className="mt-4 text-sm font-semibold text-[#1A5C3A]">{agency.fit}</p>
                <h4 className="mt-5 text-sm font-bold text-[#1a1a1a]">Ask before hiring</h4>
                <ul className="mt-2 list-disc pl-5 space-y-2 text-sm leading-relaxed text-gray-700">{agency.questions.map((question) => <li key={question}>{question}</li>)}</ul>
                <p className="mt-5 text-sm text-gray-600">Official source: <a href={agency.source} className="font-semibold text-[#1A5C3A] underline underline-offset-4">{agency.sourceLabel}</a>. Reviewed December 4, 2026.</p>
              </section>
            ))}
          </div>
        </section>
        <section id="buying-criteria" aria-labelledby="criteria-title" className="bg-[#fafaf8] py-16 scroll-mt-24">
          <div className="mx-auto max-w-4xl px-6 lg:px-8">
            <h2 id="criteria-title" className="text-2xl font-extrabold text-[#1a1a1a]">Questions before you hire a roofing marketing agency</h2>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">{buyingCriteria.map((item) => (
              <section key={item.title} className="rounded-xl border border-gray-200 bg-white p-6">
                <h3 className="font-bold text-[#1A5C3A]">{item.title}</h3>
                <p className="mt-3 text-sm text-gray-600 leading-relaxed">{item.text}</p>
              </section>
            ))}</div>
          </div>
        </section>
      </article>
      <aside aria-label="Related AI search evidence"><AiSearchEvidencePath /></aside>
      <aside aria-labelledby="resources-title" className="bg-white py-12">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <h2 id="resources-title" className="text-lg font-extrabold text-[#1a1a1a] mb-5">Roofing and home services resources</h2>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">{[
            { label: "Roofing SEO Services", href: "/roofing-seo" },
            { label: "Best HVAC Agencies", href: "/best-hvac-marketing-agencies" },
            { label: "Best Plumbing Agencies", href: "/best-plumbing-marketing-agencies" },
            { label: "Local Services Ads Guide", href: "/lsa-guide" },
            { label: "LSA Management", href: "/lsa-management" },
            { label: "Fractional CMO for Roofing Companies", href: "/fractional-cmo-for-roofing-companies" },
          ].map((link) => <Link key={link.href} href={link.href} className="rounded-xl border border-gray-200 bg-[#fafaf8] px-5 py-4 text-sm font-semibold text-[#1A5C3A] shadow-sm hover:border-[#3A9E6A]/40 hover:shadow-md transition">{link.label}</Link>)}</div>
        </div>
      </aside>
      <AgencyGuides />
      <section className="bg-[#1A5C3A] py-16">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <h2 className="font-serif text-2xl font-extrabold text-white sm:text-3xl">Discuss your roofing marketing priorities</h2>
          <p className="mt-4 text-base leading-relaxed text-[#C8EDD2]/80">Bring your current scope, reporting questions, and business goals. We can discuss the evidence needed to evaluate your next step.</p>
          <Link href="/contact#book" className="mt-8 inline-flex items-center justify-center rounded-lg bg-white px-8 py-4 text-base font-semibold text-[#1A5C3A] transition hover:bg-[#C8EDD2]">Choose a Time With Aaron</Link>
        </div>
      </section>
    </>
  );
}
