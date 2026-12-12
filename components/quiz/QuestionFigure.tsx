"use client";

import { ImageZoom } from "@/components/ui/image-zoom";
import { trackEvent } from "@/lib/analytics/events";
import { CachedImage } from "@/mobile/shared/CachedImage";
import { cn } from "@/lib/utils";

const zoomLabel = "図表を拡大して表示";

export function QuestionFigure({ src, alt, width, height, exam, placement, showThumbnail = true }: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  exam?: string;
  placement: "question_figure" | "exam_library" | "fp_practical" | "choice_figure";
  showThumbnail?: boolean;
}) {
  function trackZoom() {
    if (exam) trackEvent({ name: "question_figure_zoom_click", exam, placement });
  }
  return (
    <div className={showThumbnail ? "text-center" : "flex flex-wrap items-center gap-x-2 px-2"}>
      <ImageZoom src={src} alt={alt} width={width} height={height} className={showThumbnail ? "w-full" : undefined}
        triggerLabel={zoomLabel} onOpen={trackZoom}>
        {showThumbnail && (
          <CachedImage src={src} alt={alt} width={width} height={height} loading="lazy"
            className={cn("mx-auto h-auto w-full max-w-full md:w-auto",
              placement === "fp_practical" && "rounded border border-border",
              placement === "choice_figure" && "rounded border border-border bg-white")} />
        )}
        <span className="inline-flex min-h-11 items-center px-2 text-sm font-semibold underline underline-offset-4">
          {zoomLabel}
        </span>
      </ImageZoom>
      <a href={src} onClick={trackZoom} target="_blank" rel="noopener noreferrer"
        className="inline-flex min-h-11 items-center px-2 text-sm font-semibold underline underline-offset-4">
        原寸画像を開く<span className="sr-only">（{alt}・新しいタブ）</span>
      </a>
    </div>
  );
}
