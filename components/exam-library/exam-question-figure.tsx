import type { ExamQuestion } from "@/lib/exam-library-model";
import { QuestionFigure } from "@/components/quiz/QuestionFigure";

interface ExamQuestionFigureProps {
  question: ExamQuestion;
  exam: string;
  prompt?: string;
}

/** Body text stays selectable and readable; only actual diagrams/tables use images. */
export function ExamQuestionFigure({ question, exam, prompt }: ExamQuestionFigureProps) {
  const figures = question.presentation?.figures ?? [];
  return (
    <div className="min-w-0 space-y-4">
      <p className="whitespace-pre-wrap text-base leading-8 [overflow-wrap:anywhere]">
        {(question.presentation?.prompt ?? prompt ?? question.text).replace(/^問\s*[0-9０-９]+[\s　]*/, "")}
      </p>
      {figures.map((figure) => (
        <figure key={figure.src} className="rounded-xl border border-slate-300 bg-white text-slate-900">
          <QuestionFigure src={figure.src} alt={figure.alt} exam={exam} placement="exam_library"
            width={figure.width} height={figure.height} />
          <figcaption className="rounded-b-xl border-t border-slate-200 bg-slate-50 px-3 py-2 text-sm">{figure.alt}</figcaption>
        </figure>
      ))}
    </div>
  );
}
