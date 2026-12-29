import PodcastFieldTest from "@/components/PodcastFieldTest";
import type { Metadata } from "next";
import Link from "next/link";
import { podcastVideos, type PodcastVideo } from "@/data/podcast-videos";
import one from "@/data/podcast-transcripts/episode-1.json";
import two from "@/data/podcast-transcripts/episode-2.json";
import three from "@/data/podcast-transcripts/episode-3.json";
import four from "@/data/podcast-transcripts/episode-4.json";
import seven from "@/data/podcast-transcripts/episode-7.json";
import eight from "@/data/podcast-transcripts/episode-8.json";
import nine from "@/data/podcast-transcripts/episode-9.json";
import ten from "@/data/podcast-transcripts/episode-10.json";
import six from "@/data/podcast-transcripts/episode-6.json";
import five from "@/data/podcast-transcripts/episode-5.json";
import plumbing from "@/data/podcast-transcripts/las-vegas-plumbing-ai-search.json";
import podcastFaqs from "@/data/podcast-faqs.json";
import podcastAudiences from "@/data/podcast-audiences.json";

const transcripts = {
  "episode-1": one, "episode-2": two, "episode-3": three,
  "episode-4": four, "episode-5": five, "episode-6": six,
  "episode-7": seven, "episode-8": eight, "episode-9": nine,
  "episode-10": ten, "las-vegas-plumbing-ai-search": plumbing,
};
const base = "https://www.sequoiageo.com";
export function watchMetadata(video: PodcastVideo): Metadata {
  return { title: `${video.title} | Sequoia GEO`, description: video.description,
    alternates: { canonical: `${base}/podcast/${video.slug}` },
    openGraph: { title: video.title, description: video.description, url: `${base}/podcast/${video.slug}`, type: "article", images: [{ url: `https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`, alt: video.title }] } };
}

export default function PodcastWatchPage({ video }: { video: PodcastVideo }) {
  const transcript = transcripts[video.slug];
  const faqs = podcastFaqs[video.slug];
  const url = `${base}/podcast/${video.slug}`;
  const episode = "audioId" in video ? video : null;
  const audioUrl = episode ? `https://www.buzzsprout.com/2651769/episodes/${episode.audioId}` : null;
  const episodeSchema = episode && {
    "@context": "https://schema.org", "@type": "PodcastEpisode", "@id": url + "#episode",
    name: episode.title, url, description: episode.description, datePublished: episode.date,
    episodeNumber: Number(episode.slug.split("-")[1]), timeRequired: episode.duration,
    partOfSeries: { "@type": "PodcastSeries", "@id": base + "/podcast#series", name: "A Chat with Chat: Home Service Marketing and AI" },
    actor: [{ "@type": "Person", name: "Aaron Husak" }, { "@type": "Person", name: episode.guest, url: episode.guestUrl }],
    video: { "@id": url + "#video" }, sameAs: audioUrl,
  };
  const schema = { "@context": "https://schema.org", "@type": "VideoObject", "@id": `${url}#video`, name: video.title, description: video.description,
    thumbnailUrl: `https://i.ytimg.com/vi/${video.videoId}/hqdefault.jpg`, uploadDate: video.date, duration: video.duration,
    embedUrl: `https://www.youtube-nocookie.com/embed/${video.videoId}`, url, inLanguage: "en", transcript: transcript.map(cue => cue.text).join(" "),
    publisher: { "@type": "Organization", "@id": `${base}/#organization`, name: "Sequoia GEO", url: base } };
  return <>
    {episodeSchema && <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(episodeSchema).replace(/</g, "\\u003c") }} />}
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
    <section className="bg-[#0D2318] py-12 sm:py-16">
      <div className="mx-auto max-w-5xl px-6 lg:px-8">
        <Link href="/podcast" className="font-semibold text-[#C8EDD2] underline underline-offset-4">All videos and transcripts</Link>
        <p className="mt-6 font-semibold text-[#C8EDD2]">{video.label} · {video.runtime} · Published <time dateTime={video.date}>{video.date}</time></p>
        <h1 className="mt-4 text-3xl font-extrabold leading-tight text-white sm:text-4xl">{video.title}</h1>
        <p className="mt-5 max-w-4xl text-lg leading-relaxed text-white/85">{video.description}</p>
        <div className="relative mt-8 aspect-video overflow-hidden rounded-xl bg-black">
          <iframe className="absolute inset-0 h-full w-full" src={`https://www.youtube-nocookie.com/embed/${video.videoId}`} title={video.title} allow="accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
        </div>
        <div className="mt-5 flex flex-wrap gap-5 font-semibold text-[#C8EDD2]">
          <a href="#transcript" className="underline underline-offset-4">Read the full transcript</a>
          <a href="#episode-faq" className="underline underline-offset-4">Episode questions and answers</a>
          {audioUrl && <a href={audioUrl} className="underline underline-offset-4">Listen on Buzzsprout</a>}
          <a href={`https://www.youtube.com/watch?v=${video.videoId}`} target="_blank" rel="noopener noreferrer" className="underline underline-offset-4">Watch on YouTube</a>
          {video.slug === "episode-7" && <a href="https://www.buzzsprout.com/2651769/episodes/20171364" className="underline underline-offset-4">Listen to the audio episode</a>}
          {video.slug === "episode-2" && <a href="https://www.buzzsprout.com/2651769/episodes/19889912" className="underline underline-offset-4">Listen to the audio episode</a>}
          {video.slug === "episode-6" && <a href="https://www.buzzsprout.com/2651769/episodes/20127258" className="underline underline-offset-4">Listen to the audio episode</a>}
          {video.slug === "episode-5" && <a href="https://www.buzzsprout.com/2651769/episodes/20063951" className="underline underline-offset-4">Listen to the audio episode</a>}
        </div>
      </div>
    </section>
    <section className="bg-white py-12">
      <div className="mx-auto max-w-4xl px-6 lg:px-8">
        <section aria-labelledby="episode-audience-heading" className="mb-10">
          <h2 id="episode-audience-heading" className="text-2xl font-bold text-[#0D2318]">Who this episode is for</h2>
          <p className="mt-4 leading-8 text-gray-700">{podcastAudiences[video.slug]}</p>
        </section>
        <h2 className="text-2xl font-bold text-[#0D2318]">What this conversation covers</h2>
        <ul className="mt-5 list-disc space-y-3 pl-6 leading-relaxed text-gray-700">{video.takeaways.map(item => <li key={item}>{item}</li>)}</ul>
        {episode && <section aria-labelledby="office-exercise" className="mt-8 rounded-2xl bg-[#edf5ef] p-5 sm:p-8">
          <p className="font-semibold text-[#1A5C3A]">Try this with your team</p>
          <h2 id="office-exercise" className="mt-2 text-2xl font-bold text-[#0D2318]">{episode.exerciseTitle}</h2>
          <p className="mt-4 leading-7 text-gray-800">{episode.exercise}</p>
          <p className="mt-3 leading-7 text-gray-800">{episode.example}</p>
          {episode.slug === "episode-8" && <Link href="/research/ai-search-booked-jobs" className="mt-4 inline-block font-semibold text-[#1A5C3A] underline">See how to match inquiries to booked jobs</Link>}
        </section>}
        <p className="mt-6 leading-relaxed text-gray-600">These conversations are exploratory. Guest experiences and claims in the recording are attributed to the speaker and have not all been independently verified. AI recommendations can change. A mention, a website visit, an inquiry, and a job booked are separate outcomes.{video.slug !== "episode-10" && " ChatGPT participates as an AI co-host with a synthetic voice."}</p>
        {video.slug === "episode-4" && <p className="mt-5 leading-relaxed text-gray-600">Music: <a href="https://incompetech.com/music/royalty-free/index.html?Search=Search&amp;isrc=USUAN1100844" className="underline underline-offset-4">Cipher by Kevin MacLeod</a>, licensed under <a href="https://creativecommons.org/licenses/by/4.0/" className="underline underline-offset-4">CC BY 4.0</a>. Shortened and faded for this episode.</p>}
        {video.slug === "episode-5" && <p className="mt-5 leading-relaxed text-gray-600">Music: <a href="https://incompetech.com/music/royalty-free/index.html?isrc=USUAN1100844" className="underline underline-offset-4">Cipher by Kevin MacLeod</a>, licensed under <a href="https://creativecommons.org/licenses/by/4.0/" className="underline underline-offset-4">CC BY 4.0</a>. Excerpt trimmed and volume adjusted for this episode.</p>}
        <div className="mt-7 flex flex-wrap gap-5 font-semibold text-[#1A5C3A]">
          {video.slug === "episode-6" && <a href="https://jasonwade.com/" className="underline underline-offset-4">Connect with Jason AI Wade</a>}
          {video.slug === "episode-5" && <a href="https://www.brandinglosangeles.com/" className="underline underline-offset-4">Benjamin&apos;s company: Branding Los Angeles</a>}
          {"article" in video && <Link href={`/blog/${video.article}`} className="underline underline-offset-4">Read the companion article</Link>}
          {episode && <a href={episode.guestUrl} className="underline underline-offset-4">{episode.guest} at {episode.guestCompany}</a>}
          <Link href={video.service} className="underline underline-offset-4">{episode?.serviceLabel ?? "Explore related services"}</Link>
          {video.slug !== "episode-2" && video.slug !== "las-vegas-plumbing-ai-search" && <Link href="/ai-search-assessment" data-analytics-source={`podcast_${video.slug}_snapshot`} className="underline underline-offset-4">Get a free AI Search Snapshot</Link>}
        </div>
        <PodcastFieldTest slug={video.slug} videoId={video.videoId} />
        {(video.slug === "episode-5" || video.slug === "episode-7") && <aside className="mt-10 border-l-4 border-[#1A5C3A] bg-[#fafaf8] p-6" aria-labelledby="leadership-next-step">
          <h2 id="leadership-next-step" className="text-xl font-bold text-[#0D2318]">Put the discussion to work in your business</h2>
          <p className="mt-3 leading-relaxed text-gray-700">{video.slug === "episode-5" ? "If your reputation, messaging and customer follow-up are being handled by different people, someone needs to coordinate the priorities." : "If your providers report rankings and clicks but you need to decide what deserves the next investment, use a shared scorecard that separates visibility, inquiries and booked jobs."} Aaron&apos;s <Link href="/fractional-cmo" className="font-semibold text-[#1A5C3A] underline underline-offset-4">fractional CMO services for home-service companies</Link> connect those decisions across your team and providers. <Link href="/fractional-cmo#sample-scorecard" className="font-semibold text-[#1A5C3A] underline underline-offset-4">See the sample scorecard and 90-day plan.</Link></p>
        </aside>}
        <section id="episode-faq" aria-labelledby="episode-faq-heading" className="mt-14 scroll-mt-24 border-t border-gray-200 pt-10">
          <h2 id="episode-faq-heading" className="text-3xl font-bold text-[#0D2318]">Questions answered in this episode</h2>
          <p className="mt-4 leading-relaxed text-gray-600">Summarized from the conversation. Follow each timestamp to hear the discussion in context.</p>
          <div className="mt-8 space-y-8">{faqs.map(faq => <article key={faq.question}>
            <h3 className="text-xl font-bold text-[#0D2318]">{faq.question}</h3>
            <p className="mt-3 leading-8 text-gray-800">{faq.answer}</p>
            <a href={`https://www.youtube.com/watch?v=${video.videoId}&t=${faq.seconds}s`} target="_blank" rel="noopener noreferrer" aria-label={`Watch the discussion of ${faq.question} at ${faq.timestamp}`} className="mt-3 inline-block font-semibold text-[#1A5C3A] underline underline-offset-4">Watch this discussion at {faq.timestamp}</a>
          </article>)}</div>
        </section>
        <section id="transcript" className="mt-14 scroll-mt-24 border-t border-gray-200 pt-10">
          <h2 className="text-3xl font-bold text-[#0D2318]">Full transcript</h2>
          <p className="mt-4 leading-relaxed text-gray-600">{episode ? "From Buzzsprout, lightly edited for names and transcription artifacts." : video.slug === "episode-7" ? "From the published Buzzsprout transcript of this episode." : (video.slug === "episode-4" || video.slug === "episode-5" || video.slug === "episode-6") ? "From the Descript transcript of the published episode." : "From the published YouTube captions, lightly corrected for names."} Automatic transcription may contain errors. Timestamps open the corresponding point on YouTube. The recording is the source of truth.</p>
          <a href={`/transcripts/${video.slug}.txt`} download className="mt-4 inline-block font-semibold text-[#1A5C3A] underline underline-offset-4">Download the text transcript</a>
          <div className="mt-8 space-y-6">{transcript.map(cue => <p key={cue.seconds} className="leading-8 text-gray-800"><a href={`https://www.youtube.com/watch?v=${video.videoId}&t=${cue.seconds}s`} target="_blank" rel="noopener noreferrer" aria-label={`Watch at ${cue.timestamp}`} className="mr-3 inline-block rounded bg-[#edf5ef] px-2 font-mono text-sm font-semibold text-[#1A5C3A]">{cue.timestamp}</a>{cue.text}</p>)}</div>
        </section>
        {video.slug === "episode-4" && <p className="mt-8 text-lg text-gray-700">For a written reference, <Link href="/ai-website-seo-guide" className="font-semibold text-[#1A5C3A] underline underline-offset-4">read the AI website and search guide</Link>.</p>}
        <nav aria-label="More episodes" className="mt-12 border-t border-gray-200 pt-8"><h2 className="text-2xl font-bold text-[#0D2318]">More from Sequoia GEO</h2><ul className="mt-5 space-y-4">{podcastVideos.filter(item => item.slug !== video.slug).map(item => <li key={item.slug}><Link className="font-semibold text-[#1A5C3A] underline underline-offset-4" href={`/podcast/${item.slug}`}>{item.title}</Link></li>)}</ul></nav>
      </div>
    </section>
  </>;
}
