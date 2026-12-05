import { articleMarkdown } from "@/lib/article-markdown";
import FractionalCmo from "@/app/fractional-cmo/page";
import Services from "@/app/services/page";
import Geo from "@/app/geo-agency/page";
import Websites from "@/app/websites/page";
import Lsa from "@/app/lsa-management/page";
import Automation from "@/app/ai-automation/page";
import About from "@/app/about-sequoia-geo/page";
import Proof from "@/app/proof-system/page";

export const dynamic = "force-static";
export const dynamicParams = false;
// Explicit public-page allowlist. Never expose drafts or arbitrary app modules.
const pages = {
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
  const canonical = `https://www.sequoiageo.com/${slug}`;
  const Page = pages[slug as keyof typeof pages];
  const body = `Source: ${canonical}\n\n${articleMarkdown(Page(), canonical)}\n`;
  return new Response(body, { headers: {
    "Content-Type": "text/markdown; charset=utf-8",
    "Link": `<${canonical}>; rel="canonical", <https://www.sequoiageo.com/llms.txt>; rel="describedby"`,
    "X-Content-Type-Options": "nosniff",
  } });
}
