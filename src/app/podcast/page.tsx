import type { Metadata } from "next";
import Link from "next/link";
import { publishedVideos } from "@/data/podcast-videos";
const showName = "A Chat with Chat: Home Service Marketing and AI";
const description = "Marketing and AI conversations for home service owners, hosted by Aaron Husak and ChatGPT. Watch episodes and read complete timestamped transcripts.";
export const metadata: Metadata = { title: `${showName} | Sequoia GEO`, description, alternates: { canonical: "https://www.sequoiageo.com/podcast" }, openGraph: { title: showName, description, url: "https://www.sequoiageo.com/podcast", type: "website" } };
export const dynamic = "force-dynamic";
export default function PodcastIndex() {
  return <section className="bg-[#fafaf8] py-16"><div className="mx-auto max-w-6xl px-6 lg:px-8">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "PodcastSeries", "@id": "https://www.sequoiageo.com/podcast#series", name: showName, url: "https://www.sequoiageo.com/podcast", description, inLanguage: "en", publisher: { "@type": "Organization", name: "Sequoia GEO", url: "https://www.sequoiageo.com" } }).replace(/</g, "\\u003c") }} />
    <Link href="/media" className="font-semibold text-[#1A5C3A] underline">Media and writing</Link>
    <h1 className="mt-6 text-4xl font-extrabold text-[#0D2318]">A Chat with Chat</h1>
    <p className="mt-3 text-2xl font-semibold text-[#1A5C3A]">Home Service Marketing and AI</p>
    <p className="mt-5 max-w-3xl text-lg leading-relaxed text-gray-700">Conversations and live walkthroughs about AI search and marketing for home service businesses. Watch each video, read the complete transcript, and explore the practical takeaways.</p>
    <section className="mt-8 rounded-2xl bg-[#0d3023] p-6 text-white sm:p-8">
      <h2 className="font-serif text-3xl font-bold">Would AI recommend your company for the job you want?</h2>
      <p className="my-4 max-w-2xl text-lg">Watch Aaron run a local search, then try the same exercise in your town. Save the questions, names and sources so you can check again next month.</p>
      <div className="flex flex-wrap gap-4 font-semibold text-[#f4cd80] underline">
        <Link href="/podcast/episode-2#field-test">Phoenix AC repair test</Link>
        <Link href="/podcast/las-vegas-plumbing-ai-search#field-test">Las Vegas plumbing test</Link>
        <a download href="/research/homeowner-search-worksheet.csv">Download the worksheet</a>
      </div>
      <p className="mt-5">If you want us to run the searches, <Link className="font-semibold underline" data-analytics-source="podcast_hub_snapshot" href="/ai-search-assessment">get a free AI Search Snapshot</Link> by email within two business days.</p>
    </section>
    <div className="mt-10 grid gap-6 md:grid-cols-2">{[...publishedVideos()].sort((a, b) => b.date.localeCompare(a.date)).map(video => <Link key={video.slug} href={`/podcast/${video.slug}`} className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm hover:shadow-md">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={`https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`} alt={video.title} width="480" height="360" loading="lazy" className="aspect-video w-full object-cover" />
      <div className="p-7"><p className="font-semibold text-[#1A5C3A]">{video.label} · {video.runtime}</p><h2 className="mt-3 text-2xl font-bold text-[#0D2318]">{video.title}</h2><p className="mt-4 leading-relaxed text-gray-600">{video.description}</p><span className="mt-5 inline-block font-semibold text-[#1A5C3A] underline underline-offset-4">Watch and read the transcript</span></div>
    </Link>)}</div>
    <aside className="mt-8 rounded-xl border border-[#1A5C3A]/20 bg-white p-6"><h2 className="text-xl font-bold text-[#0D2318]">Want to create videos for your own business?</h2><p className="mt-3 leading-relaxed text-gray-700">We help turn your experience into guided interviews, edited videos, and social clips.</p><Link href="/podcast-production" className="mt-4 inline-flex min-h-11 items-center font-bold text-[#1A5C3A] underline underline-offset-4">Explore our podcast and video content service</Link></aside>
  </div></section>;
}
