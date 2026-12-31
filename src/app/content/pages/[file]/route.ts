import { officeSummary } from "@/lib/office-hours";
import { articleMarkdown } from "@/lib/article-markdown";
import FractionalCmo from "@/app/fractional-cmo/page";
import Services from "@/app/services/page";
import Geo from "@/app/geo-agency/page";
import Websites from "@/app/websites/page";
import Lsa from "@/app/lsa-management/page";
import Automation from "@/app/ai-automation/page";
import About from "@/app/about-sequoia-geo/page";
import Proof from "@/app/proof-system/page";

import Page0 from "@/app/page";
import ResearchStudy from "@/app/research/[study]/page";
import AmazingAirSolutions from "@/app/case-studies/amazing-air-solutions/page";
import KabamPlumbing from "@/app/case-studies/kabam-plumbing/page";
import BalancedComfort from "@/app/case-studies/balanced-comfort/page";
import FiremansChimneySweep from "@/app/case-studies/firemans-chimney-sweep/page";
import LumaExteriors from "@/app/case-studies/luma-exteriors/page";
import WindowInsulationCompany from "@/app/case-studies/window-insulation-company/page";
import AiSearchBookedJobs from "@/app/research/ai-search-booked-jobs/page";
import FresnoMaps from "@/app/local-seo-fresno/page";
import FresnoContractor from "@/app/seo-agency-fresno/page";
import RestorationAi from "@/app/geo-for-restoration/page";
import GarageAgencies from "@/app/best-garage-door-marketing-agencies/page";
import VisibilityTools from "@/app/best-ai-visibility-tools-home-services/page";
import HvacAgencies from "@/app/best-hvac-marketing-agencies/page";
import RoofingAgencies from "@/app/best-roofing-marketing-agencies/page";
import PlumbingAgencies from "@/app/best-plumbing-marketing-agencies/page";
import ContractorPricing from "@/app/how-much-does-seo-cost-for-contractors/page";
import HvacSeo from "@/app/hvac-seo/page";
import PlumbingSeo from "@/app/plumbing-seo/page";
import RoofingSeo from "@/app/roofing-seo/page";
import RestorationSeo from "@/app/restoration-seo/page";
import Page1 from "@/app/pricing/page";
import Terms from "@/app/terms-conditions/page";
import Page2 from "@/app/ai-search-for-home-services/page";
import Page3 from "@/app/ai-search-assessment/page";
import Page4 from "@/app/ai-search-methodology/page";
import Page5 from "@/app/ai-seo-for-hvac/page";
import Page6 from "@/app/geo-for-plumbers/page";
import Page7 from "@/app/ai-seo-for-roofers/page";
import Page8 from "@/app/case-studies/page";
import Page9 from "@/app/contact/page";
import Page10 from "@/app/best-ai-seo-agencies-home-services/page";
import Page11 from "@/app/research/chatgpt-home-service-agencies/page";
import Predictions2027 from "@/app/research/2027-home-service-predictions/page";
import OwnerOperatorConsultant from "@/app/research/owner-operator-marketing-consultant/page";
import Guide from "@/app/agency-guides/[specialty]/page";
import { guides } from "@/data/agency-guides";
import { primaryPages } from "@/lib/primary-pages";

export const dynamic = "force-static";
export const dynamicParams = false;
// Explicit public-page allowlist. Never expose drafts or arbitrary app modules.
const pages: Record<string, () => React.ReactNode> = {
  "home": Page0,
  "amazing-air-solutions": AmazingAirSolutions,
  "kabam-plumbing": KabamPlumbing,
  "balanced-comfort": BalancedComfort,
  "firemans-chimney-sweep": FiremansChimneySweep,
  "luma-exteriors": LumaExteriors,
  "window-insulation-company": WindowInsulationCompany,
  "car-and-air": () => ResearchStudy({ params: {study: "car-and-air"} }),
  "ai-platform-overlap": () => ResearchStudy({ params: {study: "ai-platform-overlap"} }),
  "ai-search-booked-jobs": AiSearchBookedJobs,
  "home-service-ai-search-agencies": () => ResearchStudy({ params: {study: "home-service-ai-search-agencies"} }),
  "hvac-plumbing-ai-agencies": () => ResearchStudy({ params: {study: "hvac-plumbing-ai-agencies"} }),
  "hvac-25-cities": () => ResearchStudy({ params: {study: "hvac-25-cities"} }),
  "repeat-hvac": () => ResearchStudy({ params: {study: "repeat-hvac"} }),
  "plumbing-directories": () => ResearchStudy({ params: {study: "plumbing-directories"} }),
  "google-reviews-ai": () => ResearchStudy({ params: {study: "google-reviews-ai"} }),
  "sample-snapshot": () => ResearchStudy({ params: {study: "sample-snapshot"} }),
  "local-seo-fresno": FresnoMaps,
  "seo-agency-fresno": FresnoContractor,
  "geo-for-restoration": RestorationAi,
  "best-garage-door-marketing-agencies": GarageAgencies,
  "best-ai-visibility-tools-home-services": VisibilityTools,
  "best-hvac-marketing-agencies": HvacAgencies,
  "best-roofing-marketing-agencies": RoofingAgencies,
  "best-plumbing-marketing-agencies": PlumbingAgencies,
  "how-much-does-seo-cost-for-contractors": ContractorPricing,
  "hvac-seo": HvacSeo,
  "plumbing-seo": PlumbingSeo,
  "roofing-seo": RoofingSeo,
  "restoration-seo": RestorationSeo,
  "pricing": Page1,
  "terms-conditions": Terms,
  "ai-search-for-home-services": Page2,
  "ai-search-assessment": Page3,
  "ai-search-methodology": Page4,
  "ai-seo-for-hvac": Page5,
  "geo-for-plumbers": Page6,
  "ai-seo-for-roofers": Page7,
  "case-studies": Page8,
  "contact": Page9,
  "best-ai-seo-agencies-home-services": Page10,
  "chatgpt-home-service-agencies": Page11,
  "2027-home-service-predictions": Predictions2027,
  "owner-operator-marketing-consultant": OwnerOperatorConsultant,
  ...Object.fromEntries(guides.map(g => ["guide-"+g.slug, () => Guide({ params:{ specialty:g.slug } })])),
  "fractional-cmo": FractionalCmo,
  services: Services,
  "geo-agency": Geo,
  websites: Websites,
  "lsa-management": Lsa,
  "ai-automation": Automation,
  "about-sequoia-geo": About,
  "proof-system": Proof,
};
export function generateStaticParams() {
  return Object.keys(pages).map(slug => ({ file: `${slug}.md` }));
}
export function GET(_request: Request, { params }: { params: { file: string } }) {
  const slug = params.file.endsWith(".md") ? params.file.slice(0, -3) : "";
  if (!Object.prototype.hasOwnProperty.call(pages, slug)) return new Response("Not found", { status: 404 });
  const entry = primaryPages.find(row => row.file === slug);
  if (!entry) return new Response("Not found", { status:404 });
  const canonical = "https://www.sequoiageo.com" + entry.path;
  const Page = pages[slug as keyof typeof pages];
  const content = `Source: ${canonical}\n\n${articleMarkdown(Page(), canonical).replaceAll("Open the interactive content on the article", "Open the interactive page")}\n`;
  const body = content.includes(officeSummary) ? content : content + "\n## Sequoia GEO\n\n" + officeSummary + "\n";
  return new Response(body, { headers: {
    "Vary": "Accept",
    "Content-Type": "text/markdown; charset=utf-8",
    "Link": `<${canonical}>; rel="canonical", <https://www.sequoiageo.com/llms.txt>; rel="describedby"`,
    "X-Content-Type-Options": "nosniff",
  } });
}

