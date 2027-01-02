import SearchPlans from "@/components/SearchPlans";
import Link from "next/link";
import type { Metadata } from "next";
import BreadcrumbJsonLd from "@/components/BreadcrumbJsonLd";

export const metadata: Metadata = {
  title: "AI Search Services for Contractors | Sequoia GEO",
  description:
    "Compare a free AI Search Snapshot, a written Owner Review and monthly implementation.",
  alternates: { types: { "text/markdown": "https://www.sequoiageo.com/content/pages/services.md" },
    canonical: "https://www.sequoiageo.com/services",
  },
};

const services = [
  {
    title: "Podcast & Video Content",
    description: "Guided interviews turned into edited videos and social clips. Available as a separately scoped content project, with no fractional CMO engagement required.",
    href: "/podcast-production",
  },
  {
    title: "Google Ads & Local Service Ads",
    description: "Advertising management where scoped, with reporting on genuine inquiries, qualified leads and booked jobs when records support the connection.",
    href: "/contact",
  },
  {
    title: "Local SEO & Google Business Profile",
    description: "Map Pack presence built on real signals: reviews, citations, content, and GBP optimization. No keyword stuffing, no fake tactics.",
    href: "/contact",
  },
  {
    title: "Website Optimization",
    description: "Conversion-focused, not just pretty. Page speed, booking flow, trust signals, and call tracking, every element tied to phone calls and form submissions.",
    href: "/contact",
  },
  {
    title: "Review Generation Systems",
    description: "Review-request workflows designed around your service process, with supported integrations and approvals defined before implementation.",
    href: "/contact",
  },
  {
    title: "Marketing Attribution",
    description: "Call, form and CRM measurement that keeps inquiries, qualified leads and booked jobs as separate stages, with attribution limits visible.",
    href: "/contact",
  },
  {
    title: "AI Search Visibility (GEO)",
    description: "SEO and GEO implementation built on accurate service information, supporting evidence, technical access and repeatable visibility measurements.",
    href: "/contact",
  },
  {
    title: "Vendor Management",
    description: "Leadership evaluates and coordinates existing providers against agreed priorities and performance measures. You approve provider and spending changes.",
    href: "/contact",
  },
  {
    title: "Operational Insights",
    description: "Coordinate with sales and dispatch on inquiry handling and service capacity. Your team remains responsible for answering, selling and fulfilling jobs.",
    href: "/contact",
  },
];

const tradePages = [
  { label: "HVAC SEO", href: "/hvac-seo" },
  { label: "Plumbing SEO", href: "/plumbing-seo" },
  { label: "Roofing SEO", href: "/roofing-seo" },
  { label: "Auto Detailing Marketing", href: "/auto-detailing-marketing" },
  { label: "Restoration SEO", href: "/restoration-seo" },
  { label: "Fractional CMO", href: "/fractional-cmo" },
  { label: "AI Automation", href: "/ai-automation" },
];

export default function ServicesPage() {
  return (
    <>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: "https://www.sequoiageo.com/" },
          { name: "Services", url: "https://www.sequoiageo.com/services" },
        ]}
      />
      {/* Hero */}
      <section className="bg-[#fafaf8] py-20 sm:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#3A9E6A]/30 bg-white px-5 py-2 text-sm font-medium text-[#1A5C3A] shadow-sm mb-6">
              <span className="inline-block h-2 w-2 rounded-full bg-[#3A9E6A]" />
              AI search for home services
            </div>
            <h1 className="text-4xl font-extrabold tracking-tight text-[#1a1a1a] sm:text-5xl">
              When homeowners ask who to hire, does your company come up?
            </h1>
            <p className="mt-6 text-xl leading-relaxed text-gray-600">
              Sequoia GEO checks 10 to 20 questions homeowners ask about your trade in your city. Your free AI Search Snapshot names the companies that appear, shows which sources AI cites and gives you three priorities.</p>
            <p className="mt-4 text-base text-gray-500">
              <Link href="/ai-search-assessment" className="inline-block rounded-lg bg-[#0D2318] p-4 font-bold text-white">Get My Free AI Search Snapshot</Link> <Link href="/ai-search-for-home-services" className="inline-block p-4 font-bold text-[#0D2318] underline">How AI search works</Link>
            </p>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify({
        "@context":"https://schema.org","@type":"Service",name:"AI search services for contractors",
        serviceType:"AI search visibility for home service companies",url:"https://www.sequoiageo.com/services",
        provider:{"@type":"Organization",name:"Sequoia GEO",url:"https://www.sequoiageo.com/"}
      })}} />
      <SearchPlans />
      <section className="mx-auto max-w-5xl px-6 pt-10 text-[#0D2318]">
        <h2 className="text-2xl font-bold">Who handles the work if you have no marketing manager?</h2>
        <p className="mt-3 max-w-3xl leading-7">Give each agency one job you want more of. Ask who edits the page, who corrects your listing and who checks the next ten inquiries against dispatch records.</p>
        <div className="mt-3 flex flex-wrap gap-x-6 font-semibold text-[#185636] underline underline-offset-4">
          <Link className="py-3" href="/blog/one-agency-local-seo-google-profile-ai-search">Test a combined SEO, Google profile and AI proposal</Link>
          <Link className="py-3" href="/agency-guides/plumbing-ai-search">Compare plumbing agency responsibilities</Link>
          <Link className="py-3" href="/agency-guides/hvac-ai-search">Compare HVAC agency responsibilities</Link>
        </div>
      </section>
      <div className="mx-auto max-w-5xl px-6 pt-10"><h2 className="text-3xl font-bold">Additional services by agreement</h2><p className="mt-4">For teams that need fractional leadership, Aaron leads the strategy, priorities, budget recommendations and providers. You approve hiring and spending commitments. The services below are scoped separately.</p></div>
      {/* Services grid */}
      <section className="bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {services.map((service) => (
              <div
                key={service.title}
                className="flex flex-col rounded-2xl border border-gray-200 bg-[#fafaf8] p-6 shadow-sm"
              >
                <span className="mb-3 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#C8EDD2]">
                  <svg className="h-4 w-4 text-[#1A5C3A]" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                </span>
                <h2 className="text-base font-bold text-[#1a1a1a]">{service.title}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-600">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trade-specific pages */}
      <section className="bg-[#fafaf8] py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center mb-10">
            <h2 className="text-2xl font-extrabold text-[#1a1a1a]">Trade-Specific Pages</h2>
            <p className="mt-3 text-base text-gray-600">
              Deep-dives into how I approach marketing for specific home service trades.
            </p>
          </div>
          <div className="flex flex-wrap justify-center gap-4">
            {tradePages.map((page) => (
              <Link
                key={page.href}
                href={page.href}
                className="rounded-xl border border-[#3A9E6A]/30 bg-white px-6 py-3 text-base font-semibold text-[#1A5C3A] shadow-sm transition hover:bg-[#C8EDD2] hover:border-[#3A9E6A]"
              >
                {page.label}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <div className="p-8 text-center"><Link className="underline" href="/pricing">Compare AI search plans and pricing</Link></div>
    </>
  );
}
