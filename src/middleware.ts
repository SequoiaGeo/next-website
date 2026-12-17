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

export function middleware(request: NextRequest) {
  const entry = primaryPages.find(p=>p.path === request.nextUrl.pathname);
  if (!entry || !["GET","HEAD"].includes(request.method) || request.headers.has("rsc") ||
      request.headers.has("next-router-prefetch") || request.nextUrl.searchParams.has("_rsc")) return NextResponse.next();
  const alternate = "/content/pages/"+entry.file+".md";
  const markdown = wantsMarkdown(request.headers.get("accept") || "");
  const target = request.nextUrl.clone();
  target.pathname = alternate;
  target.search = "";
  const result = markdown ? NextResponse.rewrite(target) : NextResponse.next();
  result.headers.append("Vary","Accept");
  result.headers.set("Link", '<https://www.sequoiageo.com'+alternate+'>; rel="alternate"; type="text/markdown", <https://www.sequoiageo.com/sitemap-index.xml>; rel="sitemap"');
  if (markdown) result.headers.set("Cache-Control","private, no-store");
  return result;
}

export const config = {
  matcher: ["/", "/pricing", "/ai-search-for-home-services", "/ai-search-assessment", "/ai-search-methodology", "/ai-seo-for-hvac", "/geo-for-plumbers", "/ai-seo-for-roofers", "/case-studies", "/contact", "/best-ai-seo-agencies-home-services", "/research/chatgpt-home-service-agencies", "/fractional-cmo", "/services", "/geo-agency", "/websites", "/lsa-management", "/ai-automation", "/about-sequoia-geo", "/proof-system", "/agency-guides/:specialty"],
};
