import { questionNumberForLearner } from "@/lib/questions/display";
import type { Question } from "@/lib/questions/types";
import { QuestionFigure } from "./QuestionFigure";

export function QuestionFigures({ question }: { question: Question }) {
  if (!question.imageUrls?.length) return null;
  return <div className="mt-4 space-y-4">
    {question.imageUrls.map((url, index) => ({ url, index })).filter(({ url }) => url.trim()).map(({ url, index }) => {
      const alt = question.imageAltTexts?.[index] || `${questionNumberForLearner(question)}の図表${index + 1}`;
      return (
        <figure key={url} className="rounded-lg border border-border bg-white p-2 text-slate-900">
          <QuestionFigure src={url} alt={alt} exam={question.exam} placement="question_figure"
            {...question.figureDimensions?.[url]} />
        </figure>
      );
    })}
  </div>;
}
