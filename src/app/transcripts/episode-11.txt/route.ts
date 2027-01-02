import { episode11, episode11Published } from "@/data/podcast-videos";
import transcript from "@/data/podcast-transcripts/episode-11.json";

export const dynamic = "force-dynamic";
export function GET() {
  if (!episode11Published()) return new Response(null, { status: 404, headers: { "Cache-Control": "no-store" } });
  const lines = transcript.map(cue => cue.timestamp + "  " + cue.text);
  return new Response([episode11.title, ...lines].join("\n\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8", "Content-Disposition": 'attachment; filename="episode-11.txt"' }
  });
}
