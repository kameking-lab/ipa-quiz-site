import { ChoiceFrequency } from "@/components/frequency/QuestionFrequency";
import { choiceFrequency, type FrequencyDisplay } from "@/lib/frequency/display";
import { getChoiceKeys, isAcceptedAnswer } from "@/lib/questions/answers";
import { choiceDisplayLabel } from "@/lib/questions/display";
import { displayQuestionExplanation } from "@/lib/questions/explanation-display";
import type { Question } from "@/lib/questions/types";
import { cn } from "@/lib/utils";
import { QuestionBody } from "./QuestionBody";

export function QuestionChoiceExplanations({
  question, showChoiceText = false, incorrectSelections, frequency,
}: {
  question: Question;
  showChoiceText?: boolean;
  incorrectSelections?: readonly string[];
  frequency?: FrequencyDisplay;
}) {
  const keys = getChoiceKeys(question.choices).filter(key => question.choiceExplanations?.[key]?.trim());
  if (keys.length === 0) return null;

  return (
    <section aria-label="選択肢ごとの解説" className="mb-4 rounded-xl border border-border bg-card p-2 sm:p-3">
      <h3 className="mb-2 px-2 text-base font-semibold text-foreground">{showChoiceText ? "各選択肢の解説" : "選択肢ごとの解説"}</h3>
      <dl className="space-y-2 text-base leading-[1.75]">
        {keys.map(key => {
          const correct = isAcceptedAnswer(question.answer, key);
          const selected = !correct && !question.acceptedAnswerCombinations && incorrectSelections?.includes(key);
          const evidence = choiceFrequency(frequency, key);
          const label = choiceDisplayLabel(question, key);
          return (
            <div key={key} data-selected-choice={selected || undefined} data-correct-choice={correct || undefined}
              className={cn("grid grid-cols-[max-content_minmax(0,1fr)] gap-2 rounded-lg px-2 py-2",
                correct && showChoiceText && "bg-success-soft",
                selected && "bg-red-100 ring-1 ring-red-300 dark:bg-red-950/50 dark:ring-red-800")}>
              <dt className="font-bold whitespace-nowrap text-primary">{label}</dt>
              <dd className="space-y-1 wrap-anywhere text-foreground">
                {showChoiceText && <div className="font-medium"><QuestionBody text={question.choices?.[key] ?? ""} /></div>}
                {selected && (
                  <h4 className="font-semibold" aria-label={`あなたが選んだ「${label}」が違う理由`}>
                    あなたが選んだ誤答の理由
                  </h4>
                )}
                <QuestionBody text={displayQuestionExplanation(question, question.choiceExplanations?.[key])} linkReferences />
                {frequency && evidence && <ChoiceFrequency choice={evidence} years={frequency.years} />}
              </dd>
            </div>
          );
        })}
      </dl>
    </section>
  );
}
