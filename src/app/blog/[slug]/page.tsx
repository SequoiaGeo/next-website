import ArticleContents from "@/components/ArticleContents";
import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import { posts } from "@/data/blog-content";
import { blogPostsMeta } from "@/data/blog-posts";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = posts[slug];
  if (!post) return { title: "Post Not Found" };
  return {
    title: `${post.searchTitle ?? post.title} | Sequoia GEO`,
    description: post.description,
    openGraph: {
      type: "article",
      title: post.title,
      description: post.description,
      url: `https://www.sequoiageo.com/blog/${slug}`,
      publishedTime: post.dateISO,
      modifiedTime: post.modifiedDateISO ?? post.dateISO,
      images: [{ url: post.image || "/og-image.png", alt: post.title }],
    },
    alternates: {
      canonical: `https://www.sequoiageo.com/blog/${slug}`,
      types: blogPostsMeta.some(entry => entry.slug === slug) ? {
        "text/markdown": `https://www.sequoiageo.com/content/blog/${slug}.md`,
      } : undefined,
    },
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = posts[slug];

  if (!post) {
    notFound();
  }

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.dateISO,
    dateModified: post.modifiedDateISO ?? post.dateISO,
    author: {
      "@type": "Person",
      "@id": "https://www.sequoiageo.com/#aaron-husak",
      name: "Aaron Husak",
      url: "https://www.sequoiageo.com/about-sequoia-geo",
      jobTitle: "Founder, Sequoia GEO",
      description: "Former California contractor qualifier (B, C-2, C-20, C-36). 13 years as an owner and operator at Balanced Comfort. 4x Inc 5000 honoree.",
    },
    publisher: {
      "@type": "Organization",
      "@id": "https://www.sequoiageo.com/#organization",
      name: "Sequoia GEO",
      url: "https://www.sequoiageo.com",
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `https://www.sequoiageo.com/blog/${slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />

      <article aria-labelledby="article-title">
      {/* Article header */}
      <header className="bg-[#fafaf8] py-16 sm:py-20">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          {/* Breadcrumb */}
          <nav className="mb-6 flex items-center gap-2 text-sm text-gray-500">
            <Link href="/" className="hover:text-[#1A5C3A] transition-colors">Home</Link>
            <span>/</span>
            <Link href="/blog" className="hover:text-[#1A5C3A] transition-colors">Blog</Link>
            <span>/</span>
            <span className="text-[#1a1a1a] truncate max-w-xs">{post.title}</span>
          </nav>

          <div className="mb-4">
            <span className="rounded-full bg-[#C8EDD2] px-3 py-1 text-xs font-semibold text-[#0D2318]">
              {post.category}
            </span>
          </div>

          <h1 id="article-title" className="text-3xl font-extrabold tracking-tight text-[#1a1a1a] sm:text-4xl lg:text-5xl leading-tight">
            {post.title}
          </h1>

          {/* Meta */}
          <div className="mt-6 flex flex-wrap items-center gap-4 text-sm text-gray-500">
            <div className="flex items-center gap-2">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0D2318] text-xs font-bold text-white">
                AH
              </div>
              <Link href="/about-sequoia-geo" className="font-medium text-[#1A5C3A] hover:text-[#0D2318] transition-colors">
                Aaron Husak
              </Link>
            </div>
            <time dateTime={post.dateISO}>{post.date}</time>
            {post.modifiedDateISO && <span>Updated <time dateTime={post.modifiedDateISO}>{post.modifiedDate}</time></span>}
            <span>{post.readTime}</span>
          </div>
        </div>
      </header>

      {/* Article body */}
      <section className="bg-white py-12 sm:py-16">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="text-gray-700 leading-relaxed [&_h2]:text-2xl [&_h2]:font-extrabold [&_h2]:text-[#1a1a1a] [&_h2]:mt-10 [&_h2]:mb-4 [&_h3]:text-xl [&_h3]:font-bold [&_h3]:text-[#1a1a1a] [&_h3]:mt-8 [&_h3]:mb-3 [&_p]:mb-5 [&_p]:leading-relaxed [&_ul]:my-4 [&_ul]:space-y-2 [&_ul]:pl-6 [&_ul>li]:relative [&_ul>li]:before:content-['\2013'] [&_ul>li]:before:absolute [&_ul>li]:before:-left-4 [&_ul>li]:before:text-[#3A9E6A] [&_ol]:my-4 [&_ol]:space-y-2 [&_ol]:pl-6 [&_ol]:list-decimal [&_strong]:font-bold [&_strong]:text-[#1a1a1a]">
            {["contractor-marketing-services-local-seo", "ai-red-flags-contractor-marketing"].includes(slug)
              ? <ArticleContents content={post.content} />
              : post.content}
          </div>
        </div>
      </section>

      </article>

      {/* Author bio */}
      <aside aria-label="About the author" className="bg-[#fafaf8] py-12">
        <div className="mx-auto max-w-4xl px-6 lg:px-8">
          <div className="rounded-2xl border border-[#3A9E6A]/20 bg-white p-6 sm:p-8">
            <div className="flex gap-4 items-start">
              <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#0D2318]">
                <span className="text-lg font-bold text-white">AH</span>
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-base font-bold text-[#1a1a1a]">Aaron Husak</span>
                  <span className="rounded-full bg-[#C8EDD2] px-3 py-0.5 text-xs font-semibold text-[#0D2318]">
                    Founder, Sequoia GEO
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-gray-600">
                  13 years building Balanced Comfort Heating &amp; Air from startup to 133 employees.
                  4x Inc 5000 (2021 to 2024). Former California contractor qualifier: B, C-2, C-20, C-36.
                  Now working directly with local and home service businesses as a growth operator and marketing lead.
                </p>
                <Link
                  href="/about-sequoia-geo"
                  className="mt-3 inline-flex items-center text-sm font-semibold text-[#1A5C3A] hover:text-[#0D2318] transition-colors"
                >
                  About Aaron
                  <svg className="ml-1 h-4 w-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </aside>

      {/* CTA */}
      <section className="bg-[#1A5C3A] py-16">
        <div className="mx-auto max-w-3xl px-6 text-center">
          <p className="text-xl font-bold text-white">
            Want an operator&rsquo;s read on your marketing?
          </p>
          <p className="mt-2 text-base text-[#C8EDD2]/80">
            Review your marketing priorities, the evidence available and what needs attention next.
          </p>
          <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Link
              href="/ai-search-assessment"
              className="inline-flex items-center justify-center rounded-lg bg-white px-7 py-3.5 text-base font-semibold text-[#1A5C3A] transition hover:bg-[#C8EDD2]"
            >
              Get My Free AI Search Snapshot
            </Link>
            <a href="tel:5595213122" className="text-base font-medium text-[#C8EDD2] hover:text-white transition-colors">
              (559) 521-3122
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
