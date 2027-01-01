import { officeLines, appointmentNote } from "@/lib/office-hours";
import Image from "next/image";

const services = [
  { label: "AI SEO / Search Visibility", href: "/geo-agency" },
  { label: "Free AI Search Snapshot", href: "/ai-search-assessment" },
  { label: "AI SEO for HVAC", href: "/ai-seo-for-hvac" },
  { label: "AI SEO for Plumbers", href: "/geo-for-plumbers" },
  { label: "AI SEO for Roofers", href: "/ai-seo-for-roofers" },
  { label: "AI SEO for Restoration", href: "/geo-for-restoration" },
  { label: "Podcast & Video Content", href: "/podcast-production" },
  { label: "ChatGPT Ads", href: "/chatgpt-ads" },
  { label: "HVAC SEO", href: "/hvac-seo" },
  { label: "Plumbing SEO", href: "/plumbing-seo" },
  { label: "Roofing SEO", href: "/roofing-seo" },
  { label: "Auto Detailing Marketing", href: "/auto-detailing-marketing" },
  { label: "LSA Management", href: "/lsa-management" },
  { label: "Fractional CMO Leadership", href: "/fractional-cmo" },
  { label: "AI Automation", href: "/ai-automation" },
  { label: "Fresno SEO Agency", href: "/seo-agency-fresno" },
  { label: "AI Marketing Agents", href: "/marketing-agents" },
];

const resources = [
  { label: "Sequoia Scorecard", href: "/scorecard" },
  ...(process.env.NEXT_PUBLIC_SCOREBOARD_LOGIN === "enabled"
    ? [{ label: "Client Scoreboard login", href: "https://portal.sequoiageo.com/" }] : []),
  { label: "Fractional CMO Directory", href: "/resources/fractional-cmos-home-services" },
  { label: "ClovisFest Checklist & QR", href: "/clovis" },
  { label: "Owner Tools & Worksheets", href: "/resources" },
  { label: "Ask Sequoia", href: "/ask-sequoia" },
  { label: "Free LSA Guide", href: "/lsa-guide" },
  { label: "AI SEO Guide", href: "/ai-website-seo-guide" },
  { label: "Search and Marketing Pricing", href: "/pricing" },
  { label: "Sequoia Proof System", href: "/proof-system" },
  { label: "AI Search Measurement Method", href: "/ai-search-methodology" },
  { label: "AI and Client Data Policy", href: "/ai-and-client-data-policy" },
  { label: "AI SEO Agency Comparison", href: "/best-ai-seo-agencies-home-services" },
  { label: "GitHub Tools for Home Services", href: "/github-repos-home-service-businesses" },
  { label: "HVAC Statistics 2026", href: "/hvac-statistics" },
  { label: "Plumbing Statistics 2026", href: "/plumbing-statistics" },
  { label: "LSA Statistics 2026", href: "/local-services-ads-statistics" },
  { label: "Best HVAC Agencies", href: "/best-hvac-marketing-agencies" },
  { label: "Best Plumbing Agencies", href: "/best-plumbing-marketing-agencies" },
  { label: "Best Roofing Agencies", href: "/best-roofing-marketing-agencies" },
  { label: "Best Garage Door Agencies", href: "/best-garage-door-marketing-agencies" },
  { label: "Leaving Your Agency?", href: "/leaving-my-marketing-agency" },
];

const markets = [
  { label: "AI SEO Markets", href: "/geo-agency#markets" },
  { label: "Boise, ID", href: "/hvac-marketing/boise-id" },
  { label: "Colorado Springs, CO", href: "/hvac-marketing/colorado-springs-co" },
  { label: "Knoxville, TN", href: "/hvac-marketing/knoxville-tn" },
  { label: "Bakersfield, CA", href: "/hvac-marketing/bakersfield-ca" },
  { label: "All Markets", href: "/hvac-marketing" },
];

const legalLinks = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "AI and Client Data Policy", href: "/ai-and-client-data-policy" },
  { label: "Terms & Conditions", href: "/terms-conditions" },
];

export default function Footer() {
  return (
    <footer className="forest-footer bg-dark-green text-white">
      <div className="container-narrow py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8">

          {/* Company info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <Image
                src="/logo.png"
                alt="Sequoia GEO logo"
                width={40}
                height={40}
                className="rounded-lg brightness-110"
              />
              <span className="text-xl font-bold tracking-tight">
                Sequoia GEO
              </span>
            </div>
            <p className="text-pale-green/80 text-sm leading-relaxed max-w-md mb-4">
              AI search for home service companies. Aaron Husak helps contractors see who gets recommended locally and improve the information homeowners find.
              Founded by Aaron Husak, whose home-services career began in 2006 and includes 13 years operating Balanced Comfort.
            </p>
            <p className="text-pale-green/60 text-xs leading-relaxed max-w-md mb-6">
              4x Inc 5000 (2021 to 2024) &middot; Serving Nationwide
            </p>
            <p className="mt-3 text-sm leading-relaxed text-gray-400">Headquarters: 9617 East Olive Avenue, Sanger, CA 93657</p>
            <div className="flex flex-col gap-2 text-sm">
              <a href="/card" className="font-semibold text-white hover:text-accent-green transition-colors">
                Save Aaron’s Contact Details
              </a>
              <a href="/contact#book" className="font-semibold text-white hover:text-accent-green transition-colors">
                Choose a Time With Aaron
              </a>
              <a href="tel:5595213122" className="text-pale-green/70 hover:text-white transition-colors">
                (559) 521-3122
              </a>
              <a href="mailto:Aaron@sequoiageo.com" className="text-pale-green/70 hover:text-white transition-colors">
                Aaron@sequoiageo.com
              </a>
              <a href="/case-studies" className="text-pale-green/70 hover:text-white transition-colors mt-1">
                Case Studies
              </a>
              <a href="/about-sequoia-geo" className="text-pale-green/70 hover:text-white transition-colors">
                About
              </a>
              <a href="/media" className="text-pale-green/70 hover:text-white transition-colors">
                Media and Writing
              </a>
              <a href="/blog" className="text-pale-green/70 hover:text-white transition-colors">
                Blog
              </a>
              <a href="/podcast" className="text-pale-green/70 hover:text-white transition-colors">
                Podcast and Transcripts
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-accent-green mb-4">
              Services
            </h3>
            <ul className="lg:space-y-1">
              {services.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-11 items-center text-sm text-pale-green/70 transition-colors hover:text-white lg:min-h-7"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-accent-green mb-4">
              Resources
            </h3>
            <ul className="lg:space-y-1">
              {resources.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-11 items-center text-sm text-pale-green/70 transition-colors hover:text-white lg:min-h-7"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Markets */}
          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-accent-green mb-4">
              Markets
            </h3>
            <ul className="lg:space-y-1">
              {markets.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="inline-flex min-h-11 items-center text-sm text-pale-green/70 transition-colors hover:text-white lg:min-h-7"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="mt-6">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-accent-green mb-2">
                Office hours (Pacific time)
              </h3>
              <ul className="space-y-1 text-sm leading-6 text-pale-green/90">
                {officeLines.map(line => <li key={line}>{line}</li>)}
              </ul>
              <p className="mt-2 text-sm text-pale-green">{appointmentNote}</p>
            </div>
          </div>

        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/10">
        <div className="container-narrow py-5 flex flex-col sm:flex-row items-center justify-between gap-3">
          <p className="text-sm text-pale-green">
            &copy; 2026 Sequoia GEO. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            {legalLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="inline-flex min-h-11 items-center text-sm text-pale-green transition-colors hover:text-white lg:min-h-7"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
