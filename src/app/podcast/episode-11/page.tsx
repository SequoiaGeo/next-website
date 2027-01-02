import { notFound } from "next/navigation";
import PodcastWatchPage, { watchMetadata } from "@/components/PodcastWatchPage";
import { episode11, episode11Published } from "@/data/podcast-videos";

export const dynamic = "force-dynamic";

export function generateMetadata() {
  if (!episode11Published()) notFound();
  return watchMetadata(episode11);
}

export default function Page() {
  if (!episode11Published()) notFound();
  return <PodcastWatchPage video={episode11} />;
}
