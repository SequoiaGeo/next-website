export const dynamic = "force-static";
export function GET() {
  const paths = ["sitemaps/pages.xml", "sitemaps/articles.xml", "sitemaps/locations.xml", "video-sitemap.xml"];
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map(path => `<sitemap><loc>https://www.sequoiageo.com/${path}</loc></sitemap>`).join("\n")}</sitemapindex>`, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
