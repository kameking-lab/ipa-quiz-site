"use client";

import { ImageZoom } from "@/components/ui/image-zoom";
import { trackEvent } from "@/lib/analytics/events";
import { CachedImage } from "@/mobile/shared/CachedImage";
import { cn } from "@/lib/utils";

export function QuestionFigure({ src, alt, width, height, exam, placement }: {
  src: string;
  alt: string;
  width?: number;
  height?: number;
  exam?: string;
  placement: "question_figure" | "exam_library" | "fp_practical" | "choice_figure";
}) {
  const choiceFigure = placement === "choice_figure";
  return (
    <div className={choiceFigure ? "flex flex-wrap items-center gap-x-2 px-2" : "text-center"}>
      <ImageZoom src={src} alt={alt} width={width} height={height} className={choiceFigure ? undefined : "w-full"}
        onOpen={() => {
          if (exam) trackEvent({ name: "question_figure_zoom_click", exam, placement });
        }}>
        {!choiceFigure && (
          <CachedImage src={src} alt={alt} width={width} height={height} loading="lazy"
            className={cn("mx-auto h-auto w-full max-w-full md:w-auto", placement === "fp_practical" && "rounded border border-border")} />
        )}
        <span className="inline-flex min-h-11 items-center px-2 text-sm font-semibold underline underline-offset-4">
          図表を拡大して表示
        </span>
      </ImageZoom>
      <a href={src} target="_blank" rel="noopener noreferrer"
        className="inline-flex min-h-11 items-center px-2 text-sm font-semibold underline underline-offset-4">
        原寸画像を開く<span className="sr-only">（{alt}・新しいタブ）</span>
      </a>
    </div>
  );
}
