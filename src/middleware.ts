import { crawlerName, scoreEvent } from "@/lib/scorecard-events";
import { NextResponse, type NextRequest } from "next/server";
import { primaryPages } from "@/lib/primary-pages";

function wantsMarkdown(accept: string) {
  let markdown = 0, html = 0;
  for (const range of accept.toLowerCase().split(",")) {
    const [type,...params] = range.trim().split(/\s*;\s*/);
    const quality = params.find(p=>p.startsWith("q="));
    const q = quality ? Number(quality.slice(2)) : 1;
    if (!(q > 0 && q <= 1)) continue;
    if (type === "text/markdown") markdown = Math.max(markdown,q);
    if (type === "text/html" || type === "application/xhtml+xml") html = Math.max(html,q);
  }
  return markdown > html;
}

export async function middleware(request: NextRequest) {
  const crawler = crawlerName(request.headers.get("user-agent") || "");
  if (crawler && !/prefetch/i.test((request.headers.get("purpose")||"")+" "+(request.headers.get("sec-purpose")||"")) &&
      request.method === "GET" && !request.headers.has("rsc") &&
      !request.headers.has("next-router-prefetch") && !request.nextUrl.searchParams.has("_rsc") &&
      /^\/(?:[a-z0-9-]+\/)*[a-z0-9-]*(?:\.md)?$/.test(request.nextUrl.pathname) && request.nextUrl.pathname.length <= 165) {
    scoreEvent("crawler_request", {requestId: crypto.randomUUID(), crawler, path: request.nextUrl.pathname});
  }
  const entry = primaryPages.find(p=>p.path === request.nextUrl.pathname);
  if (!entry || !["GET","HEAD"].includes(request.method) || request.headers.has("rsc") ||
      request.headers.has("next-router-prefetch") || request.nextUrl.searchParams.has("_rsc")) return NextResponse.next();
  const alternate = "/content/pages/"+entry.file+".md";
  const markdown = wantsMarkdown(request.headers.get("accept") || "");
  const target = request.nextUrl.clone();
  target.pathname = alternate;
  target.search = "";
  // Next overwrites Vary on a rewrite. Serve the static representation directly
  // for explicit Markdown requests only. Never forward cookies, query or Host.
  let result = NextResponse.next();
  if (markdown) {
    result = NextResponse.rewrite(target);
    const origin = process.env.VERCEL_ENV === "production"
      ? "https://www.sequoiageo.com"
      : !process.env.VERCEL && request.nextUrl.port === (process.env.PORT || "34371") && ["127.0.0.1", "localhost"].includes(request.nextUrl.hostname)
        ? "http://127.0.0.1:" + request.nextUrl.port : null;
    if (origin) {
      try {
        const resource = await fetch(origin + alternate, {
          method: request.method, redirect: "manual", credentials: "omit",
          signal: AbortSignal.timeout(4000),
        });
        if (resource.status === 200 && resource.headers.get("content-type")?.startsWith("text/markdown")) {
          result = new NextResponse(request.method === "HEAD" ? null : await resource.text(), {
            headers: { "Content-Type": "text/markdown; charset=utf-8", "X-Content-Type-Options":"nosniff" },
          });
        }
      } catch {
        // Keep the static rewrite as a fallback if the edge fetch is unavailable.
      }
    }
  }
  result.headers.append("Vary","Accept");
  result.headers.set("Link", '<https://www.sequoiageo.com'+alternate+'>; rel="alternate"; type="text/markdown", <https://www.sequoiageo.com/sitemap-index.xml>; rel="sitemap"');
  if (markdown) result.headers.set("Cache-Control","private, no-store");
  return result;
}

export const config = {
  // Next strips router headers inside the handler. Exclude these at route matching time.
  matcher: [
    {source:"/",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/pricing",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/terms-conditions",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/ai-search-for-home-services",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/ai-search-assessment",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/ai-search-methodology",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/ai-seo-for-hvac",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/geo-for-plumbers",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/ai-seo-for-roofers",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/case-studies",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/contact",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/best-ai-seo-agencies-home-services",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/research/chatgpt-home-service-agencies",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/research/2027-home-service-predictions",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/research/owner-operator-marketing-consultant",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/fractional-cmo",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/services",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/geo-agency",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/websites",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/lsa-management",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/ai-automation",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/about-sequoia-geo",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/proof-system",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/case-studies/amazing-air-solutions",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/case-studies/kabam-plumbing",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/case-studies/balanced-comfort",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/case-studies/firemans-chimney-sweep",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/case-studies/luma-exteriors",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/case-studies/window-insulation-company",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/research/car-and-air",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/research/ai-platform-overlap",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/research/ai-search-booked-jobs",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/research/home-service-ai-search-agencies",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/research/hvac-plumbing-ai-agencies",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/research/hvac-25-cities",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/research/repeat-hvac",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/research/plumbing-directories",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/research/google-reviews-ai",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/research/sample-snapshot",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/hvac-seo",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/plumbing-seo",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/roofing-seo",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/restoration-seo",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/geo-for-restoration",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/local-seo-fresno",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/seo-agency-fresno",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/best-garage-door-marketing-agencies",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/best-ai-visibility-tools-home-services",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/best-hvac-marketing-agencies",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/best-roofing-marketing-agencies",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/best-plumbing-marketing-agencies",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/how-much-does-seo-cost-for-contractors",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/agency-guides/:path*",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/blog/:path*",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/resources/:path*",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/podcast/:path*",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/geo-agency/:path*",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/hvac-marketing/:path*",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/content/blog/:path*",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/content/pages/:path*",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/scorecard",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/ai-and-client-data-policy",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/ai-website-seo-guide",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/audit",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/auto-detailing-marketing",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/blog",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/chatgpt-ads",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/clovis",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/contractors-guide-ai-search",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/csr-calculator",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/fractional-cmo-for-hvac-companies",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/fractional-cmo-for-plumbing-companies",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/fractional-cmo-for-roofing-companies",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/github-repos-home-service-businesses",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/google-ads-fresno",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/google-lsa-changes-2026",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/how-it-works",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/how-much-do-hvac-plumbing-leads-cost",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/how-much-should-hvac-companies-spend-on-marketing",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/how-much-should-plumbers-spend-on-marketing",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/hvac-marketing",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/hvac-statistics",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/leaving-my-marketing-agency",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/local-services-ads-statistics",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/lsa-guide",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/marketing-agents",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/marketing-leak-calculator",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/media",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/plumbing-statistics",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/podcast",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/podcast-production",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/privacy-policy",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/refund-policy",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/research",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/resources",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/sales-training",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/submit-your-agency",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
    {source:"/web-design-fresno",missing:[{type:"header",key:"rsc"},{type:"header",key:"next-router-prefetch"}]},
  ],
};

