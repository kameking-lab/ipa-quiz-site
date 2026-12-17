import { questionFormatCopy } from "@/lib/questions/format-copy";
import { practiceCategoryLabel } from "@/lib/questions/practice-session";
import { questionSourceEdition, questionSourceExam } from "@/lib/questions/source-label";
import { WeakMark } from "./WeakMark";
import { QuestionFigures } from "./QuestionFigures";
import { hasUnrenderableContent } from "@/lib/questions/content-quality";
import { P3Mascot, questionHeroClassName } from "@/components/ui/P3Mascot";
import { Badge } from "@/components/ui/badge";
import type { Question } from "@/lib/questions/types";
import { questionNumberForLearner } from "@/lib/questions/display";
import { questionSourceLinks } from "@/lib/questions/source-link";
import { QuestionBody } from "./QuestionBody";
import { QuestionSourcePresentation } from "./QuestionSourcePresentation";
import { TTSButton } from "./TTSButton";
import { cn } from "@/lib/utils";
import { FrequencyLevel } from "@/components/frequency/QuestionFrequency";
import type { FrequencyDisplay } from "@/lib/frequency/display";

export function QuestionCard({
  question,
  progress,
  illustrated = false,
  frequency,
}: {
  question: Question;
  progress?: { current: number; total: number };
  illustrated?: boolean;
  frequency?: FrequencyDisplay;
}) {
  const source = hasUnrenderableContent(question) ? questionSourceLinks(question).question : undefined;
  const progressLabel = progress && `${progress.current + 1}問目 / ${progress.total}問中`;
  return (
    <div data-study-presence-exam={question.exam} className={illustrated ? "space-y-2 sm:space-y-3" : "space-y-3"}>
      <div className={illustrated ? `${questionHeroClassName} p3-quiz-hero` : undefined}>
        <div className="flex min-w-0 flex-wrap items-center gap-1.5 self-center text-xs">
          <Badge variant="outline">{questionSourceExam(question)}</Badge>
          <Badge variant="outline">{questionSourceEdition(question)}</Badge>
          {illustrated
            ? <strong className="study-title">{questionNumberForLearner(question)}</strong>
            : <Badge variant="default">{questionNumberForLearner(question)}</Badge>}
          {question.explanationCoverage === "official-summary" && <Badge variant="outline">公式正答と一般解説</Badge>}
          <Badge variant="default">{practiceCategoryLabel(question.category, question.exam)}</Badge>
          {question.topicTags.slice(0, 3).map((t) => (
            <Badge key={t} variant="outline">
              #{questionFormatCopy(t, { question })}
            </Badge>
          ))}
          {question.isCalculation && <Badge variant="warn">計算</Badge>}
          {progressLabel && (
            illustrated
              ? <Badge className="tabular-nums">{progressLabel}</Badge>
              : <span className="ml-auto font-medium text-zinc-600 tabular-nums dark:text-zinc-300">{progressLabel}</span>
          )}
          {/* Share the metadata row to leave room for the answer choices. */}
          <FrequencyLevel frequency={frequency} compact />
        </div>
        {illustrated && <P3Mascot exam={question.exam} />}
      </div>
      <div className={cn("selectable-content flow-root rounded-2xl bg-card text-[17px] leading-[1.85] wrap-anywhere text-card-foreground shadow-paper",
        illustrated ? "px-4 py-3 sm:p-5" : "p-5")}>
        {illustrated && <WeakMark id={question.id} compact />}
        {question.lawReferenceDate && (
          <p className="mb-3 text-sm font-medium text-muted-foreground">
            法令基準日: {question.lawReferenceDate}（この日の制度で解答）
          </p>
        )}
        <QuestionSourcePresentation question={question} phase="before" />
        <QuestionBody text={question.question} />
        {question.questionAudioUrl ? (
          <audio key={question.id} src={question.questionAudioUrl} controls preload="none" aria-label="聞き取り音声" className="my-3 w-full" />
        ) : null}
        <QuestionFigures question={question} />
        <TTSButton text={question.question} />
        {source && (
          <div className="mt-3 flex items-start gap-1.5 rounded-xl border border-amber-200 bg-amber-50/70 px-3 py-2 text-xs text-amber-800 dark:border-amber-700/50 dark:bg-amber-950/30 dark:text-amber-200">
            <span className="shrink-0">※</span>
            <span>
              この問題には図表が含まれます。正確な内容は{" "}
              <a
                href={source.href}
                target="_blank"
                rel="noopener noreferrer"
                className="underline hover:text-amber-900 dark:hover:text-amber-100"
              >
                {source.label}
              </a>
              をご確認ください。
            </span>
          </div>
        )}
      </div>
    </div>
  );
}
