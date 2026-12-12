import { questionNumberForLearner } from "@/lib/questions/display";
import type { Question, QuestionImageSizes } from "@/lib/questions/types";

const zoomLabel = "図表を拡大して表示";

export function QuestionFigures({ question, imageSizes }: { question: Question; imageSizes?: QuestionImageSizes }) {
  if (!question.imageUrls?.length) return null;
  return <div className="mt-4 space-y-4">
    {question.imageUrls.map((url, index) => ({ url, index })).filter(({ url }) => url.trim()).map(({ url, index }) => {
      const alt = question.imageAltTexts?.[index] || `${questionNumberForLearner(question)}の図表${index + 1}`;
      return (
        <figure key={url} data-question-figure className="overflow-x-auto rounded-lg border border-border bg-white p-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={url} alt={alt} {...imageSizes?.[url]} className="mx-auto h-auto max-w-full" loading="lazy" />
          <figcaption className="mt-2 text-sm">
            <a href={url} target="_blank" rel="noopener noreferrer" aria-label={`${zoomLabel}（${alt}、新しいタブ）`}
              className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
              {zoomLabel}
            </a>
          </figcaption>
        </figure>
      );
    })}
  </div>;
}
