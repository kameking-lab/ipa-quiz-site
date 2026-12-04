import { Play } from "lucide-react";
import listeningVideos from "@/data/youtube/listening-videos.json";
import { youtubeThumbnailUrl, youtubeWatchUrl } from "@/lib/youtube/presentation";

interface ListeningVideo {
  youtubeId: string;
  edition: string;
  duration: string;
}

const videos: Readonly<Partial<Record<string, ListeningVideo>>> = listeningVideos;

export function ExamListeningLink({ exam }: { exam: string }) {
  if (!Object.hasOwn(videos, exam)) return null;
  const video = videos[exam];
  if (!video) return null;

  return (
    <a
      href={youtubeWatchUrl(video.youtubeId)}
      target="_blank"
      rel="noopener noreferrer"
      className="mt-3 flex items-center gap-3 rounded-2xl border bg-card p-2 text-card-foreground transition-colors hover:bg-accent/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <span className="relative block aspect-video w-36 shrink-0 overflow-hidden rounded-lg bg-muted">
        {/* eslint-disable-next-line @next/next/no-img-element -- YouTube のサムネイルは最適化の対象外 */}
        <img src={youtubeThumbnailUrl(video.youtubeId)} alt="" width={320} height={180} loading="lazy" className="size-full object-cover" />
        <span className="absolute bottom-1 right-1 rounded bg-black/80 px-1.5 py-0.5 text-xs leading-none tabular-nums text-white">
          {video.duration}
        </span>
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm font-bold">YouTubeで見る</span>
        <span className="block text-sm text-muted-foreground">{video.edition}</span>
      </span>
      <span className="mr-1 grid size-9 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground" aria-hidden="true">
        <Play className="size-4 fill-current" />
      </span>
    </a>
  );
}
