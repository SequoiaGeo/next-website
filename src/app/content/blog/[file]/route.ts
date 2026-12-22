import { officeSummary } from "@/lib/office-hours";
import { posts } from "@/data/blog-content";
import { articleMarkdown } from "@/lib/article-markdown";
import { blogPostsMeta } from "@/data/blog-posts";

export const dynamic = "force-static";
export const dynamicParams = false;
// Only articles deliberately included in the public sitemap get alternates.
const publishedSlugs = new Set(blogPostsMeta.map(post => post.slug));
export function generateStaticParams() { return Object.keys(posts).filter(slug => publishedSlugs.has(slug)).map(slug => ({ file: `${slug}.md` })); }

export function GET(_request: Request, { params }: { params: { file: string } }) {
  const slug = params.file.endsWith(".md") ? params.file.slice(0, -3) : "";
  const post = publishedSlugs.has(slug) && Object.prototype.hasOwnProperty.call(posts, slug) ? posts[slug] : undefined;
  if (!post) return new Response("Not found", { status: 404 });
  const canonical = `https://www.sequoiageo.com/blog/${slug}`;
  const content = `# ${post.title}\n\n${post.description}\n\nAuthor: [Aaron Husak](https://www.sequoiageo.com/about-sequoia-geo), Sequoia GEO\nPublished: ${post.dateISO}\nUpdated: ${post.modifiedDateISO ?? post.dateISO}\nSource: ${canonical}\n\n${articleMarkdown(post.content, canonical)}\n`;
  const body = content.includes(officeSummary) ? content : content + "\n## Sequoia GEO\n\n" + officeSummary + "\n";
  return new Response(body, { headers: {
    "Content-Type": "text/markdown; charset=utf-8",
    "Link": `<${canonical}>; rel="canonical", <https://www.sequoiageo.com/llms.txt>; rel="describedby"`,
    "X-Content-Type-Options": "nosniff",
  } });
}
