import PodcastWatchPage, { watchMetadata } from "@/components/PodcastWatchPage";
import { podcastVideos } from "@/data/podcast-videos";

const video = podcastVideos.find(item => item.slug === "episode-10")!;
export const metadata = watchMetadata(video);
export default function Page() { return <PodcastWatchPage video={video} />; }
