// Run after next build. Verify the public artifacts instead of source strings.
import { readFileSync, readdirSync } from "node:fs";
import assert from "node:assert/strict";
import test from "node:test";

const read = path => readFileSync(path, "utf8");
const built = path => read(".next/server/app/" + path);
const slugs = readdirSync("src/data/podcast-transcripts").filter(name => name.endsWith(".json")).map(name => name.slice(0, -5));

test("Every episode has a transcript, two discovery links and both sitemap entries", () => {
  const pages = built("sitemaps/pages.xml.body");
  const videos = built("video-sitemap.xml.body");
  const hub = built("podcast.html");
  const media = built("media.html");
  for (const slug of slugs) {
    const path = "/podcast/" + slug;
    const url = "https://www.sequoiageo.com" + path;
    for (const index of [hub, media]) assert.ok(index.includes(`href="${path}"`), path);
    for (const map of [pages, videos]) assert.equal(map.split(`<loc>${url}</loc>`).length, 2, path);
    const page = built("podcast/" + slug + ".html");
    assert.ok(page.includes(`rel="canonical" href="${url}"`), path);
    assert.ok(page.includes('id="transcript"'), path);
    assert.ok(read(`public/transcripts/${slug}.txt`).trim(), path);
  }
});

for (const [number, video, audio, duration] of [
  [8, "97gw1OLt-CY", "20204530", 2376],
  [9, "SHswEzZwH6s", "20278541", 2319],
  [10, "Mmg8r72xXfk", "20278540", 2072],
]) {
  test(`Episode ${number} matches its video, audio, FAQ timestamps and transcript`, () => {
    const slug = "episode-" + number;
    const html = built(`podcast/${slug}.html`);
    const cues = JSON.parse(read(`src/data/podcast-transcripts/${slug}.json`));
    const faqs = JSON.parse(read("src/data/podcast-faqs.json"))[slug];
    const download = read(`public/transcripts/${slug}.txt`);
    const schema = [...html.matchAll(/<script[^>]*type="application\/ld\+json"[^>]*>(.*?)<\/script>/gs)].map(match => JSON.parse(match[1]));
    const episode = schema.find(item => item["@type"] === "PodcastEpisode");
    assert.equal(episode.episodeNumber, number);
    assert.ok(episode.sameAs.endsWith("/episodes/" + audio));
    assert.ok(html.includes(`href="${episode.sameAs}"`));
    assert.ok(html.includes(`src="https://www.youtube-nocookie.com/embed/${video}"`));
    assert.equal(schema.find(item => item["@type"] === "VideoObject").transcript, cues.map(cue => cue.text).join(" "));
    assert.ok(cues[0].seconds < 10 && cues.at(-1).seconds > duration - 45);
    for (const [i, cue] of cues.entries()) {
      assert.ok(download.includes(`[${cue.timestamp}] ${cue.text}`));
      assert.ok(!i || cue.seconds > cues[i - 1].seconds);
    }
    assert.ok(faqs.length >= 3);
    for (const cue of [...cues, ...faqs]) {
      assert.ok(cue.seconds >= 0 && cue.seconds < duration);
      assert.equal(cue.timestamp, Math.floor(cue.seconds / 60) + ":" + String(cue.seconds % 60).padStart(2, "0"));
      assert.ok(html.includes(`watch?v=${video}&amp;t=${cue.seconds}s`));
    }
  });
}
