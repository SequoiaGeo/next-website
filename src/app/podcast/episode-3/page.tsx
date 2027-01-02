import PodcastWatchPage, { watchMetadata } from "@/components/PodcastWatchPage";
import { podcastVideos } from "@/data/podcast-videos";

const video = podcastVideos[2];
export const metadata = {
  ...watchMetadata(video),
  title: "HVAC Leads from ChatGPT with Shaurya Jain | Sequoia GEO",
  description: "Aaron Husak and Shaurya Jain discuss HVAC website research, customer reviews and how to check whether inquiries came from ChatGPT.",
};
export default function Page() { return <PodcastWatchPage video={video} />; }
