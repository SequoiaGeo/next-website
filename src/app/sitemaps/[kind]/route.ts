import sitemap from "@/app/sitemap";

export const dynamic = "force-static";
export const dynamicParams = false;
const kinds = ["pages.xml", "articles.xml", "locations.xml"];
export function generateStaticParams() { return kinds.map(kind => ({ kind })); }
const xml = (value: string) => value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

export function GET(_request: Request, { params }: { params: { kind: string } }) {
  if (!kinds.includes(params.kind)) return new Response("Not found", { status: 404 });
  const entries = sitemap().filter(entry => {
    const path = new URL(entry.url).pathname;
    const category = path.startsWith("/blog/") ? "articles.xml" : path.startsWith("/hvac-marketing/") || path.startsWith("/geo-agency/") ? "locations.xml" : "pages.xml";
    return category === params.kind;
  });
  const body = entries.map(entry => `<url><loc>${xml(entry.url)}</loc>${entry.lastModified ? `<lastmod>${xml(entry.lastModified instanceof Date ? entry.lastModified.toISOString() : entry.lastModified)}</lastmod>` : ""}</url>`).join("\n");
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>`, { headers: { "Content-Type": "application/xml; charset=utf-8" } });
}
