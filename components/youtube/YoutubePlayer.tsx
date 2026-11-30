"use client";

import { useState } from "react";
import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { nativeClient } from "@/mobile/shared/contracts";
import { youtubeEmbedUrl, youtubeThumbnailUrl } from "@/lib/youtube/presentation";

export function YoutubePlayer({ youtubeId, title, startSec }: {
  youtubeId: string;
  title: string;
  startSec?: number;
}) {
  const [playing, setPlaying] = useState(false);
  return (
    <div className="native-app-hidden relative aspect-video min-h-[200px] w-full min-w-0 overflow-hidden rounded-lg bg-black">
      {playing ? (
        <iframe
          className="absolute inset-0 size-full border-0"
          src={`${youtubeEmbedUrl(youtubeId)}?autoplay=1&playsinline=1${startSec === undefined ? "" : `&start=${startSec}`}`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          ref={(frame) => frame?.focus()}
        />
      ) : (
        <Button
          type="button"
          variant="ghost"
          className="absolute inset-0 size-full rounded-none p-0 focus-visible:ring-inset"
          aria-label={`${title}を再生`}
          onClick={() => { if (!nativeClient()) setPlaying(true); }}
        >
          {/* Direct, small YouTube poster with reserved dimensions. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={youtubeThumbnailUrl(youtubeId)}
            alt=""
            width={320}
            height={180}
            loading="lazy"
            fetchPriority="low"
            className="absolute inset-0 size-full object-contain"
          />
          <span className="relative grid size-14 place-items-center rounded-full bg-black/80 text-white">
            <Play className="size-6 fill-current" aria-hidden="true" />
          </span>
        </Button>
      )}
    </div>
  );
}
