import { Headphones } from "lucide-react";
import listeningVideos from "@/data/youtube/listening-videos.json";
import { youtubeWatchUrl } from "@/lib/youtube/presentation";

const videoIds: Readonly<Partial<Record<string, string>>> = listeningVideos;

export function ExamListeningLink({ exam }: { exam: string }) {
  if (!Object.hasOwn(videoIds, exam)) return null;
  const videoId = videoIds[exam];
  if (!videoId) return null;

  return (
    <a
      href={youtubeWatchUrl(videoId)}
      className="inline-flex min-h-11 w-fit items-center gap-1.5 text-sm text-muted-foreground underline underline-offset-4 hover:text-foreground"
    >
      <Headphones className="size-4 shrink-0" aria-hidden="true" />
      聞き流し動画
    </a>
  );
}
