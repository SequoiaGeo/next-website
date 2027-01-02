"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { trackCallIntent, trackCtaIntent } from "@/lib/analytics";

const serviceLinks = [
  {
    group: "AI Search for Home Services",
    items: [
      { label: "AI SEO / Search Visibility", href: "/geo-agency" },
      { label: "Sequoia Scorecard", href: "/scorecard" },
      { label: "AI Search Snapshot", href: "/ai-search-assessment" },
      { label: "AI SEO by Market", href: "/geo-agency#markets" },
    ],
  },
  {
    group: "AI Search by Trade",
    items: [
      { label: "AI SEO for HVAC", href: "/ai-seo-for-hvac" },
      { label: "AI SEO for Plumbing", href: "/geo-for-plumbers" },
      { label: "AI SEO for Roofing", href: "/ai-seo-for-roofers" },
      { label: "AI SEO for Restoration", href: "/geo-for-restoration" },
    ],
  },
];

const resourceLinks = [
  {
    group: "Company and services",
    items: [
      { label: "ChatGPT Agency Study", href: "/research/chatgpt-home-service-agencies" },
      { label: "How We Measure", href: "/ai-search-methodology" },
      { label: "Blog", href: "/blog" },
      { label: "Media and workshops", href: "/media" },
      { label: "Fractional CMO Leadership", href: "/fractional-cmo" },
    ],
  },
  {
    group: "Guides and Standards",
    items: [
      { label: "AI SEO Guide", href: "/ai-website-seo-guide" },
      { label: "Sequoia Proof System", href: "/proof-system" },
      { label: "AI and Client Data Policy", href: "/ai-and-client-data-policy" },
      { label: "AI SEO Agency Comparison", href: "/best-ai-seo-agencies-home-services" },
    ],
  },
];

export default function Navigation() {
  const pathname = usePathname();
  const isHomepage = pathname === "/";
  const [mobileOpen, setMobileOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [resourcesOpen, setResourcesOpen] = useState(false);
  const [mobileResourcesOpen, setMobileResourcesOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const servicesDropdownRef = useRef<HTMLDivElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [pathname]);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileOpen(false);
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (servicesDropdownRef.current && !servicesDropdownRef.current.contains(e.target as Node)) {
        setServicesOpen(false);
      }
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setResourcesOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  useEffect(() => {
    const onEscape = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setServicesOpen(false);
      setResourcesOpen(false);
      if (mobileOpen) {
        setMobileOpen(false);
        document.getElementById("mobile-menu-toggle")?.focus();
      }
    };
    document.addEventListener("keydown", onEscape);
    return () => document.removeEventListener("keydown", onEscape);
  }, [mobileOpen]);

  return (
    <header
      data-homepage={isHomepage}
      data-over-hero={isHomepage && !scrolled && !mobileOpen && !servicesOpen && !resourcesOpen}
      className={`forest-navigation ${mobileOpen ? "fixed inset-x-0" : "sticky"} top-0 z-50 w-full transition-colors duration-300 ${
        scrolled ? "border-b border-gray-200 shadow-sm" : "border-b border-gray-100"
      }`}
    >
      <nav aria-label="Main navigation" className="container-narrow flex items-center justify-between py-3 lg:py-4">
        {/* Logo */}
        <Link prefetch={false} href="/" aria-label="Sequoia GEO homepage" className="flex items-center gap-3 shrink-0">
          <Image src="/logo.png" alt="Sequoia GEO" width={64} height={64} sizes={isHomepage ? "(max-width: 1023px) 68px, 84px" : "64px"} className="brand-logo" priority />
        </Link>

        {/* Desktop navigation */}
        <div className="hidden lg:flex items-center gap-4 xl:gap-8">
          {/* Services dropdown */}
          <div className="relative" ref={servicesDropdownRef}>
            <button
              onClick={() => { setServicesOpen(!servicesOpen); setResourcesOpen(false); }}
              className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-[#1A5C3A] transition-colors"
              aria-expanded={servicesOpen}
              aria-haspopup="true"
            >
              AI Search
              <svg
                className={`h-3.5 w-3.5 transition-transform duration-200 ${servicesOpen ? "rotate-180" : ""}`}
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            </button>

            {servicesOpen && (
              <div className="absolute top-full left-0 mt-2 max-h-[70vh] overflow-y-auto w-72 rounded-xl bg-white border border-gray-200 shadow-xl shadow-black/20 py-3 z-50">
                {serviceLinks.map((group) => (
                  <div key={group.group} className="px-2 mb-1 last:mb-0">
                    <p className="px-3 py-1.5 text-xs font-bold text-[#1A5C3A] uppercase tracking-wider">
                      {group.group}
                    </p>
                    {group.items.map((item) => (
                      <Link prefetch={false}
                        key={item.href}
                        href={item.href}
                        onClick={() => setServicesOpen(false)}
                        className="block px-3 py-2 text-sm text-gray-700 rounded-lg hover:bg-[#F5FAF7] hover:text-[#1A5C3A] transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>

          <Link prefetch={false}
            href="/case-studies"
            className="text-sm font-medium text-gray-700 hover:text-[#1A5C3A] transition-colors"
          >
            Client Work
          </Link>

          <Link prefetch={false}
            href="/pricing"
            className="text-sm font-medium whitespace-nowrap text-gray-700 hover:text-[#1A5C3A] transition-colors"
          >
            Pricing
          </Link>

          <Link prefetch={false}
            href="/podcast"
            className="text-sm font-medium text-gray-700 hover:text-[#1A5C3A] transition-colors"
          >
            Podcast
          </Link>

          {/* Resources dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => { setResourcesOpen(!resourcesOpen); setServicesOpen(false); }}
              className="flex items-center gap-1 text-sm font-medium text-gray-700 hover:text-[#1A5C3A] transition-colors"
              aria-expanded={resourcesOpen}
              aria-haspopup="true"
            >
              More
              <svg
                className={`h-3.5 w-3.5 transition-transform duration-200 ${resourcesOpen ? "rotate-180" : ""}`}
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            </button>

            {resourcesOpen && (
              <div className="absolute top-full right-0 mt-2 max-h-[70vh] overflow-y-auto w-72 rounded-xl bg-white border border-gray-200 shadow-xl shadow-black/20 py-3 z-50">
                {resourceLinks.map((group) => (
                  <div key={group.group} className="px-2 mb-1 last:mb-0">
                    <p className="px-3 py-1.5 text-xs font-bold text-[#1A5C3A] uppercase tracking-wider">
                      {group.group}
                    </p>
                    {group.items.map((item) => (
                      "external" in item && item.external ? (
                        <a
                          key={item.href}
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={() => setResourcesOpen(false)}
                          className="block px-3 py-2 text-sm text-gray-700 rounded-lg hover:bg-[#F5FAF7] hover:text-[#1A5C3A] transition-colors"
                        >
                          {item.label}
                        </a>
                      ) : (
                        <Link prefetch={false}
                          key={item.href}
                          href={item.href}
                          onClick={() => setResourcesOpen(false)}
                          className="block px-3 py-2 text-sm text-gray-700 rounded-lg hover:bg-[#F5FAF7] hover:text-[#1A5C3A] transition-colors"
                        >
                          {item.label}
                        </Link>
                      )
                    ))}
                  </div>
                ))}
              </div>
            )}
          </div>

          <Link prefetch={false}
            href="/about-sequoia-geo"
            className="text-sm font-medium text-gray-700 hover:text-[#1A5C3A] transition-colors"
          >
            About Us
          </Link>
        </div>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="tel:+15595213122"
            onClick={() => trackCallIntent("header_desktop")}
            className="inline-flex items-center gap-2 whitespace-nowrap text-sm font-semibold text-[#1A5C3A] hover:text-[#0D2318] transition-colors"
          >
            <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
            </svg>
            (559) 521-3122
          </a>
          <Link prefetch={false}
            href="/contact#book"
            onClick={() => trackCtaIntent("header_desktop", "booking")}
            className="forest-button forest-nav-button"
          >
            Book a time
          </Link>
        </div>

        {/* Mobile hamburger */}
        <div className="ml-auto mr-1 flex items-center gap-1 lg:hidden">
          <Link prefetch={false} href="/contact#book" onClick={() => { setMobileOpen(false); trackCtaIntent("header_mobile", "booking"); }} className="inline-flex min-h-11 items-center rounded-full bg-[#dda335] px-3 text-sm font-bold text-[#102b1f]">Book a time</Link>
          <a href="tel:+15595213122" onClick={() => trackCallIntent("header_mobile")} aria-label="Call (559) 521-3122" className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1 text-sm font-semibold text-inherit">
            <svg aria-hidden="true" fill="none" viewBox="0 0 24 24" width="19" height="19" stroke="currentColor" strokeWidth="2"><path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3l2 5-2 2a16 16 0 006 6l2-2 5 2v3a2 2 0 01-2 2C10 21 3 14 3 5Z" /></svg>
            <span className="hidden sm:inline">(559) 521-3122</span>
          </a>
        </div>
        <button
          id="mobile-menu-toggle"
          aria-controls="mobile-navigation"
          type="button"
          onClick={() => setMobileOpen(!mobileOpen)}
          className="lg:hidden flex flex-col justify-center items-center w-10 h-10 gap-1.5"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          <span className={`block w-6 h-0.5 bg-[#1A5C3A] transition-all duration-300 ${mobileOpen ? "rotate-45 translate-y-2" : ""}`} />
          <span className={`block w-6 h-0.5 bg-[#1A5C3A] transition-all duration-300 ${mobileOpen ? "opacity-0" : ""}`} />
          <span className={`block w-6 h-0.5 bg-[#1A5C3A] transition-all duration-300 ${mobileOpen ? "-rotate-45 -translate-y-2" : ""}`} />
        </button>
      </nav>

      {/* Mobile menu */}
      <div
        id="mobile-navigation"
        hidden={!mobileOpen}
        className={`lg:hidden fixed inset-x-0 top-[72px] bottom-0 bg-white border-t border-gray-200 transition-all duration-300 z-40 overflow-y-auto ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        {mobileOpen && <div className="flex flex-col px-6 py-8 gap-2">
          {/* Mobile Services accordion */}
          <button
            onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
            aria-expanded={mobileServicesOpen}
            className="flex items-center justify-between text-lg font-medium text-gray-800 hover:text-[#1A5C3A] py-3 border-b border-gray-100 transition-colors w-full text-left"
          >
            AI Search
            <svg
              className={`h-4 w-4 transition-transform duration-200 ${mobileServicesOpen ? "rotate-180" : ""}`}
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
            </svg>
          </button>

          {mobileServicesOpen && (
            <div className="pl-4 space-y-1 pb-2">
              {serviceLinks.map((group) => (
                <div key={group.group} className="mb-3">
                  <p className="text-xs font-bold text-[#3A9E6A] uppercase tracking-wider py-1">{group.group}</p>
                  {group.items.map((item) => (
                    <Link prefetch={false}
                      key={item.href}
                      href={item.href}
                      onClick={() => setMobileOpen(false)}
                      className="block text-base text-gray-600 hover:text-[#1A5C3A] py-1.5 transition-colors"
                    >
                      {item.label}
                    </Link>
                  ))}
                </div>
              ))}
            </div>
          )}

          <Link prefetch={false}
            href="/case-studies"
            onClick={() => setMobileOpen(false)}
            className="text-lg font-medium text-gray-800 hover:text-[#1A5C3A] py-3 border-b border-gray-100 transition-colors"
          >
            Client Work
          </Link>

          <Link prefetch={false}
            href="/pricing"
            onClick={() => setMobileOpen(false)}
            className="text-lg font-medium text-gray-800 hover:text-[#1A5C3A] py-3 border-b border-gray-100 transition-colors"
          >
            Pricing
          </Link>

          <Link prefetch={false}
            href="/podcast"
            onClick={() => setMobileOpen(false)}
            className="text-lg font-medium text-gray-800 hover:text-[#1A5C3A] py-3 border-b border-gray-100 transition-colors"
          >
            Podcast
          </Link>

          {/* Mobile Resources accordion */}
          <button
            onClick={() => setMobileResourcesOpen(!mobileResourcesOpen)}
            aria-expanded={mobileResourcesOpen}
            className="flex items-center justify-between text-lg font-medium text-gray-800 hover:text-[#1A5C3A] py-3 border-b border-gray-100 transition-colors w-full text-left"
          >
            More
            <svg
              className={`h-4 w-4 transition-transform duration-200 ${mobileResourcesOpen ? "rotate-180" : ""}`}
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={2.5}
              stroke="currentColor"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
            </svg>
          </button>

          {mobileResourcesOpen && (
            <div className="pl-4 space-y-1 pb-2">
              {resourceLinks.map((group) => (
                <div key={group.group} className="mb-3">
                  <p className="text-xs font-bold text-[#3A9E6A] uppercase tracking-wider py-1">{group.group}</p>
                  {group.items.map((item) => (
                    "external" in item && item.external ? (
                      <a
                        key={item.href}
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => setMobileOpen(false)}
                        className="block text-base text-gray-600 hover:text-[#1A5C3A] py-1.5 transition-colors"
                      >
                        {item.label}
                      </a>
                    ) : (
                      <Link prefetch={false}
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="block text-base text-gray-600 hover:text-[#1A5C3A] py-1.5 transition-colors"
                      >
                        {item.label}
                      </Link>
                    )
                  ))}
                </div>
              ))}
            </div>
          )}

          <Link prefetch={false}
            href="/about-sequoia-geo"
            onClick={() => setMobileOpen(false)}
            className="text-lg font-medium text-gray-800 hover:text-[#1A5C3A] py-3 border-b border-gray-100 transition-colors"
          >
            About Us
          </Link>

          <div className="mt-6 flex flex-col gap-4">
            <a
              href="tel:+15595213122"
              onClick={() => trackCallIntent("header_mobile")}
              className="inline-flex items-center justify-center gap-2 text-base font-medium text-gray-500 text-center"
            >
              <svg aria-hidden="true" className="h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
              </svg>
              (559) 521-3122
            </a>
            <Link prefetch={false}
              href="/contact#book"
              onClick={() => {
                setMobileOpen(false);
                trackCtaIntent("header_mobile", "booking");
              }}
              className="forest-button w-full"
            >
              Book a time
            </Link>
          </div>
        </div>}
      </div>
    </header>
  );
}
