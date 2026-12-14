import { Play } from "lucide-react";
import listeningVideos from "@/data/youtube/listening-videos.json";
import { youtubeThumbnailUrl, youtubeWatchUrl } from "@/lib/youtube/presentation";

interface ListeningVideo {
  youtubeId: string;
  edition: string;
  duration: string;
}

const videos: Readonly<Partial<Record<string, ListeningVideo>>> = listeningVideos.featured;

export function ExamListeningLink({ exam, listedYoutubeIds = [] }: {
  exam: string;
  listedYoutubeIds?: readonly string[];
}) {
  if (!Object.hasOwn(videos, exam)) return null;
  const video = videos[exam];
  if (!video || listedYoutubeIds.includes(video.youtubeId)) return null;

  return (
    <a
      href={youtubeWatchUrl(video.youtubeId)}
      target="_blank"
      rel="noopener noreferrer"
      className="@container mt-3 block rounded-2xl border bg-card p-2 text-card-foreground transition-colors hover:bg-accent/40 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
    >
      <span className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-2 @2xs:grid-cols-[minmax(0,9rem)_minmax(0,1fr)_auto] @2xs:gap-3">
        <span className="relative col-span-2 block aspect-video w-full max-w-36 overflow-hidden rounded-lg bg-muted @2xs:col-span-1">
          {/* eslint-disable-next-line @next/next/no-img-element -- YouTube のサムネイルは最適化の対象外 */}
          <img src={youtubeThumbnailUrl(video.youtubeId)} alt="" width={320} height={180} loading="lazy" className="size-full object-cover" />
          <span className="absolute bottom-1 right-1 rounded bg-black/80 px-1 py-0.5 text-[clamp(0.625rem,3vw,0.75rem)] leading-none tabular-nums text-white">
            {video.duration}
          </span>
        </span>
        <span className="min-w-0 [overflow-wrap:anywhere]">
          <span className="block text-sm font-bold">YouTubeで見る</span>
          <span className="block text-sm text-muted-foreground">{video.edition}</span>
        </span>
        <span className="mr-1 grid size-9 max-h-[44px] max-w-[44px] place-items-center rounded-full bg-primary text-primary-foreground" aria-hidden="true">
          <Play className="size-4 fill-current" />
        </span>
      </span>
    </a>
  );
}
