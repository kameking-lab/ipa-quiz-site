import { questionNumberForLearner } from "@/lib/questions/display";
import type { Question, QuestionImageSizes } from "@/lib/questions/types";

export function QuestionFigures({ question, imageSizes }: { question: Question; imageSizes?: QuestionImageSizes }) {
  if (!question.imageUrls?.length) return null;
  return <div className="mt-4 space-y-4">
    {question.imageUrls.map((url, index) => ({ url, index })).filter(({ url }) => url.trim()).map(({ url, index }) => (
      <figure key={url} className="overflow-x-auto rounded-lg border border-border bg-white p-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img {...imageSizes?.[url]} src={url} alt={question.imageAltTexts?.[index] || `${questionNumberForLearner(question)}の図表${index + 1}`} className="mx-auto h-auto max-w-full" loading="lazy" />
        <figcaption className="mt-2 text-sm">
          <a href={url} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4">
            図表を拡大して表示
          </a>
        </figcaption>
      </figure>
    ))}
  </div>;
}
