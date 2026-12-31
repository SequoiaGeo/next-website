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
  matcher: ["/", "/pricing", "/terms-conditions", "/ai-search-for-home-services", "/ai-search-assessment", "/ai-search-methodology", "/ai-seo-for-hvac", "/geo-for-plumbers", "/ai-seo-for-roofers", "/case-studies", "/contact", "/best-ai-seo-agencies-home-services", "/research/chatgpt-home-service-agencies", "/research/2027-home-service-predictions", "/research/owner-operator-marketing-consultant", "/fractional-cmo", "/services", "/geo-agency", "/websites", "/lsa-management", "/ai-automation", "/about-sequoia-geo", "/proof-system", "/case-studies/amazing-air-solutions", "/case-studies/kabam-plumbing", "/case-studies/balanced-comfort", "/case-studies/firemans-chimney-sweep", "/case-studies/luma-exteriors", "/case-studies/window-insulation-company", "/research/car-and-air", "/research/ai-platform-overlap", "/research/ai-search-booked-jobs", "/research/home-service-ai-search-agencies", "/research/hvac-plumbing-ai-agencies", "/research/hvac-25-cities", "/research/repeat-hvac", "/research/plumbing-directories", "/research/google-reviews-ai", "/research/sample-snapshot", "/hvac-seo", "/plumbing-seo", "/roofing-seo", "/restoration-seo", "/geo-for-restoration", "/local-seo-fresno", "/seo-agency-fresno", "/best-garage-door-marketing-agencies", "/best-ai-visibility-tools-home-services", "/best-hvac-marketing-agencies", "/best-roofing-marketing-agencies", "/best-plumbing-marketing-agencies", "/how-much-does-seo-cost-for-contractors", "/agency-guides/:path*"],
};

