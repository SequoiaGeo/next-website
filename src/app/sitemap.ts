import { buyerStudyDate, comparisonDate, tradePageDate } from "@/data/comparison-date";
import reports from "@/data/field-reports.json";
import { guides } from "@/data/agency-guides";
import { MetadataRoute } from "next";
import { blogPostsMeta } from "@/data/blog-posts";
import { cities } from "./hvac-marketing/city-data";

import { episode11, episode11Published } from "@/data/podcast-videos";
export const dynamic = "force-dynamic";
const BASE_URL = "https://www.sequoiageo.com";

export default function sitemap(): MetadataRoute.Sitemap {
  // Static pages with stable lastModified dates (not new Date() which changes every build)
  const staticPages: MetadataRoute.Sitemap = [
    { url: `${BASE_URL}/auto-detailing-marketing`, lastModified: "2026-10-12", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/research/chatgpt-home-service-agencies`, lastModified: "2027-01-01", changeFrequency: "monthly", priority: 0.8 },
    ...guides.map(g => ({ url: BASE_URL + "/agency-guides/" + g.slug, lastModified: ["hvac-ai-search", "plumbing-ai-search"].includes(g.slug) ? "2027-01-02" : comparisonDate })),
    { url: BASE_URL + "/submit-your-agency", lastModified: "2026-12-16" },
    { url: BASE_URL + "/ai-search-for-home-services", lastModified: "2027-01-02", changeFrequency: "monthly", priority: 0.8 },
    // Core pages
    { url: BASE_URL, lastModified: "2027-01-02", changeFrequency: "weekly", priority: 1.0 },
    { url: `${BASE_URL}/about-sequoia-geo`, lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/media`, lastModified: "2026-11-23", changeFrequency: "weekly", priority: 0.6 },
    { url: `${BASE_URL}/podcast`, lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/podcast/episode-7`, lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/podcast/episode-6`, lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/podcast/episode-5`, lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/podcast/episode-4`, lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/podcast/episode-1`, lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/podcast/episode-2`, lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/podcast/episode-3`, lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/podcast/las-vegas-plumbing-ai-search`, lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/contact`, lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/how-it-works`, lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/services`, lastModified: "2027-01-02", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/github-repos-home-service-businesses`, lastModified: "2026-08-20", changeFrequency: "monthly", priority: 0.7 },

    { url: `${BASE_URL}/resources/fractional-cmos-home-services`, lastModified: "2026-11-18", changeFrequency: "monthly", priority: 0.7 },

    // Service pages
    { url: `${BASE_URL}/podcast-production`, lastModified: "2026-11-18", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/marketing-agents`, lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/chatgpt-ads`, lastModified: "2026-12-19", changeFrequency: "weekly", priority: 0.9 },
    { url: `${BASE_URL}/geo-agency`, lastModified: "2026-12-16", changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/ai-search-assessment`, lastModified: buyerStudyDate, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/geo-for-plumbers`, lastModified: "2027-01-02", changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/geo-for-restoration`, lastModified: buyerStudyDate, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/ai-seo-for-hvac`, lastModified: "2027-01-02", changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/ai-seo-for-roofers`, lastModified: buyerStudyDate, changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/geo-agency/fresno-ca`, lastModified: "2026-08-29", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/geo-agency/colorado-springs-co`, lastModified: "2026-08-29", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/geo-agency/boise-id`, lastModified: "2026-08-29", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/geo-agency/chattanooga-tn`, lastModified: "2026-08-29", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/geo-agency/reno-nv`, lastModified: "2026-08-29", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/fractional-cmo`, lastModified: "2027-01-02", changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/fractional-cmo-for-hvac-companies`, lastModified: "2026-11-06", changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/fractional-cmo-for-plumbing-companies`, lastModified: "2027-01-02", changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/fractional-cmo-for-roofing-companies`, lastModified: "2026-11-06", changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/lsa-management`, lastModified: "2026-12-19", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/ai-automation`, lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/websites`, lastModified: "2027-01-02", changeFrequency: "monthly", priority: 0.8 },

    // Trade-specific SEO pages
    { url: `${BASE_URL}/hvac-seo`, lastModified: tradePageDate, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/plumbing-seo`, lastModified: tradePageDate, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/roofing-seo`, lastModified: "2027-01-02", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/restoration-seo`, lastModified: "2026-12-21", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/hvac-marketing`, lastModified: "2027-01-02", changeFrequency: "monthly", priority: 0.8 },

    // Fresno local pages
    { url: `${BASE_URL}/seo-agency-fresno`, lastModified: "2027-01-02", changeFrequency: "monthly", priority: 0.9 },
    { url: `${BASE_URL}/local-seo-fresno`, lastModified: tradePageDate, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/google-ads-fresno`, lastModified: "2026-12-19", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/web-design-fresno`, lastModified: "2026-12-19", changeFrequency: "monthly", priority: 0.8 },

    // Trade-specific comparison pages
    { url: `${BASE_URL}/best-hvac-marketing-agencies`, lastModified: buyerStudyDate, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/best-plumbing-marketing-agencies`, lastModified: comparisonDate, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/best-roofing-marketing-agencies`, lastModified: comparisonDate, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/best-garage-door-marketing-agencies`, lastModified: comparisonDate, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/best-ai-seo-agencies-home-services`, lastModified: buyerStudyDate, changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/best-ai-visibility-tools-home-services`, lastModified: comparisonDate, changeFrequency: "monthly", priority: 0.8 },

    // Case studies
    { url: `${BASE_URL}/case-studies`, lastModified: "2027-01-02", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/case-studies/balanced-comfort`, lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/case-studies/firemans-chimney-sweep`, lastModified: "2027-01-02", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/case-studies/amazing-air-solutions`, lastModified: "2027-01-02", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/case-studies/kabam-plumbing`, lastModified: "2027-01-02", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/case-studies/luma-exteriors`, lastModified: "2027-01-02", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/case-studies/window-insulation-company`, lastModified: "2027-01-02", changeFrequency: "monthly", priority: 0.7 },

    // Guides and resources
    { url: `${BASE_URL}/resources/ai-search-workbook`, lastModified: "2027-01-01", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/clovis`, lastModified: "2026-09-25", changeFrequency: "monthly", priority: 0.5 },
    { url: `${BASE_URL}/resources/will-chatgpt-choose-your-estimate`, lastModified: "2026-09-25", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/resources`, lastModified: buyerStudyDate, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/resources/where-are-my-calls-going`, lastModified: buyerStudyDate, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/resources/ai-search-with-your-current-agency`, lastModified: buyerStudyDate, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/resources/ai-recommendation-comparison`, lastModified: buyerStudyDate, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/lsa-guide`, lastModified: "2026-12-18", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/ai-website-seo-guide`, lastModified: buyerStudyDate, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/contractors-guide-ai-search`, lastModified: "2026-12-19", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/proof-system`, lastModified: "2026-08-29", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/ai-search-methodology`, lastModified: "2026-08-30", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/ai-and-client-data-policy`, lastModified: "2026-08-30", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/leaving-my-marketing-agency`, lastModified: "2027-01-02", changeFrequency: "monthly", priority: 0.6 },

    // Question pages (answer-first, built for the queries contractors type into ChatGPT and Google)
    { url: `${BASE_URL}/how-much-should-hvac-companies-spend-on-marketing`, lastModified: buyerStudyDate, changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/how-much-should-plumbers-spend-on-marketing`, lastModified: "2026-12-19", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/how-much-do-hvac-plumbing-leads-cost`, lastModified: "2026-08-03", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/how-much-does-seo-cost-for-contractors`, lastModified: "2026-12-21", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/terms-conditions`, lastModified: "2026-12-20", changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE_URL}/privacy-policy`, lastModified: "2026-12-20", changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE_URL}/refund-policy`, lastModified: "2026-12-20", changeFrequency: "yearly", priority: 0.3 },
    { url: `${BASE_URL}/pricing`, lastModified: "2027-01-02", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/google-lsa-changes-2026`, lastModified: "2026-08-03", changeFrequency: "weekly", priority: 0.8 },

    // Statistics pages
    { url: `${BASE_URL}/hvac-statistics`, lastModified: "2026-12-19", changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/plumbing-statistics`, lastModified: "2026-12-20", changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/local-services-ads-statistics`, lastModified: "2026-12-19", changeFrequency: "monthly", priority: 0.6 },

    // Tools
    { url: `${BASE_URL}/sales-training`, lastModified: "2026-12-19", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/scorecard`, lastModified: "2027-01-02", changeFrequency: "monthly", priority: 0.8 },
    { url: `${BASE_URL}/audit`, lastModified: "2027-01-02", changeFrequency: "monthly", priority: 0.7 },
    { url: `${BASE_URL}/csr-calculator`, lastModified: "2026-12-18", changeFrequency: "monthly", priority: 0.6 },
    { url: `${BASE_URL}/marketing-leak-calculator`, lastModified: "2026-12-18", changeFrequency: "monthly", priority: 0.6 },

    // Blog index
    { url: `${BASE_URL}/blog`, lastModified: buyerStudyDate, changeFrequency: "weekly", priority: 0.6 },
  ];

  // Programmatic HVAC city pages, generated from the same source list that
  // generates the pages so the sitemap never drifts out of sync.
  const cityPages: MetadataRoute.Sitemap = cities.map((c) => ({
    url: `${BASE_URL}/hvac-marketing/${c.slug}`,
    lastModified: "2026-12-19",
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Individual blog post pages, generated from the shared blog metadata
  const blogPages: MetadataRoute.Sitemap = blogPostsMeta.map((post) => ({
    url: `${BASE_URL}/blog/${post.slug}`,
    lastModified: post.modifiedDateISO ?? post.dateISO,
    changeFrequency: "monthly" as const,
    priority: 0.5,
  }));

  const studies = ["", "/ai-search-booked-jobs", "/2027-home-service-predictions", "/owner-operator-marketing-consultant", ...reports.map(r=>"/"+r.slug)].map(path=>({url:BASE_URL+"/research"+path,lastModified:!path || path==="/car-and-air"?"2027-01-02":path==="/hvac-plumbing-ai-agencies"?"2026-12-21":path==="/ai-search-booked-jobs"?buyerStudyDate:path==="/2027-home-service-predictions"?"2026-12-28":path==="/owner-operator-marketing-consultant"?"2026-12-30":path==="/ai-platform-overlap"?"2027-01-01":"2026-12-18"}));
  if (episode11Published()) staticPages.push({ url: BASE_URL + "/podcast/" + episode11.slug, lastModified: episode11.date, changeFrequency: "monthly", priority: 0.6 });
  return [...staticPages, ...cityPages, ...blogPages, ...studies];
}

