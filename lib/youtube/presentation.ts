import type { YoutubeVideo } from "./schema";

export function youtubeThumbnailUrl(id: string): string {
  return `https://i.ytimg.com/vi/${id}/mqdefault.jpg`;
}

export function youtubeWatchUrl(id: string, startSec?: number): string {
  return `https://www.youtube.com/watch?v=${id}${startSec === undefined ? "" : `&t=${startSec}s`}`;
}

export function youtubeEmbedUrl(id: string): string {
  return `https://www.youtube-nocookie.com/embed/${id}`;
}

function durationIso(seconds: number): string {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor(seconds % 3600 / 60);
  const remainder = seconds % 60;
  return `PT${hours ? `${hours}H` : ""}${minutes ? `${minutes}M` : ""}${remainder ? `${remainder}S` : ""}`;
}

export function buildVideoObject(video: YoutubeVideo) {
  const { youtubeId, title, publishedAt, durationSec, chapters } = video;
  return {
    "@type": "VideoObject",
    name: title,
    description: `${title}。過去問の問${video.from}〜${video.to}を解説します。`,
    thumbnailUrl: youtubeThumbnailUrl(youtubeId),
    uploadDate: publishedAt,
    duration: durationIso(durationSec),
    embedUrl: youtubeEmbedUrl(youtubeId),
    contentUrl: youtubeWatchUrl(youtubeId),
    ...(chapters?.length && {
      hasPart: chapters.map((chapter, index) => ({
        "@type": "Clip",
        name: chapter.label,
        startOffset: chapter.startSec,
        endOffset: chapters[index + 1]?.startSec ?? durationSec,
        url: youtubeWatchUrl(youtubeId, chapter.startSec),
      })),
    }),
  };
}
