import { AlertTriangle } from "lucide-react";
import { AiTransparencyDisclaimer } from "./AiTransparencyDisclaimer";
import { DescriptiveAnswerCard } from "./DescriptiveAnswerCard";
import { ExplanationLayers } from "./ExplanationLayers";
import { QuestionAnswerCard } from "./QuestionAnswerCard";
import { QuestionBody, QuestionInlineText } from "./QuestionBody";
import { QuestionSourcePresentation } from "./QuestionSourcePresentation";
import { QuestionVideoExplanation } from "@/components/youtube/VideoExplanations";
import { hasUnrenderableContent } from "@/lib/questions/content-quality";
import { isSelfReviewedDescriptiveQuestion } from "@/lib/questions/descriptive";
import { choiceDisplayLabel } from "@/lib/questions/display";
import { displayQuestionExplanation } from "@/lib/questions/explanation-display";
import { isPlaceholderExplanation } from "@/lib/questions/filter";
import type { ChoiceKey, Question } from "@/lib/questions/types";
import type { QuestionVideoMatch } from "@/lib/youtube/schema";

export function QuestionSolution({ question: q, showQuestionNotice = false, explanationVideo }: {
  question: Question;
  showQuestionNotice?: boolean;
  explanationVideo?: QuestionVideoMatch;
}) {
  const answerKeys = Array.isArray(q.answer) ? q.answer : [q.answer];
  const answerText = q.type === "ordering" || !q.choices ? undefined
    : answerKeys.map(key => q.choices?.[key as ChoiceKey]).filter(Boolean).join(" ／ ");
  const showRealExplanation = !isPlaceholderExplanation(q);

  const explanation = (
    <section id="explanation" aria-label="解説" className="p3-listed mt-4 scroll-mt-20 p-3.5">
      <h2 className="mb-3 text-xl font-bold">解説</h2>
      {showRealExplanation ? (
        <>
          <ExplanationLayers explanation={displayQuestionExplanation(q.exam, q.explanation)} />
          {q.choiceExplanations && q.choices && (
            <div className="mt-6">
              <h3 className="mb-2 font-bold text-foreground">各選択肢の解説</h3>
              <dl className="divide-y divide-hairline text-sm leading-[1.75]">
                {Object.entries(q.choices).map(([key, choice]) => (
                  <div key={key} className={`grid grid-cols-[26px_minmax(0,1fr)] gap-2 rounded-lg py-2.5 px-2 ${answerKeys.includes(key as ChoiceKey) ? "bg-success-soft" : ""}`}>
                    <dt className="font-bold text-primary">{choiceDisplayLabel(q.exam, key as ChoiceKey)}</dt>
                    <dd>
                      <div className="font-medium text-foreground"><QuestionBody text={choice} /></div>
                      <p className="mt-1 text-muted-foreground">
                        <QuestionInlineText text={displayQuestionExplanation(q.exam, q.choiceExplanations?.[key as ChoiceKey])} linkReferences />
                      </p>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </>
      ) : (
        <div className="flex items-start gap-2.5 rounded-lg bg-warning-soft p-4 text-sm text-warning-soft-foreground">
          <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0" />
          <span>
            解説は準備中です。AI コパイロットに詳しい解説を依頼してください。
          </span>
        </div>
      )}

      {explanationVideo && <QuestionVideoExplanation match={explanationVideo} qNumber={q.qNumber} />}
      <QuestionSourcePresentation question={q} phase="after" />
    </section>
  );
  const selfReviewed = isSelfReviewedDescriptiveQuestion(q);
  const source = !selfReviewed && <AiTransparencyDisclaimer question={q} />;
  const hasAnswerCard = (q.type === "native-b" || q.type === "numeric" || q.choices) && !hasUnrenderableContent(q);

  return (
    <>
      {showQuestionNotice && q.questionNotice && (
        <QuestionSourcePresentation question={{ exam: q.exam, questionNotice: q.questionNotice }} phase="before" />
      )}
      {hasAnswerCard && (
        <section aria-label={q.type === "native-b" ? "五つの空欄と解答" : q.type === "numeric" ? "数値記入と解答" : "選択肢と解答"} className="mt-4" data-auto-ad-keep-clear="question-choices">
          <h2 className="mb-1.5 text-sm font-bold">{q.type === "native-b" ? "五つの空欄" : q.type === "numeric" ? "数値記入" : "選択肢"}</h2>
          <QuestionAnswerCard
            key={q.id}
            question={q}
            questionId={q.id}
            choices={q.choices}
            choiceImageUrls={q.choiceImageUrls}
            answerKey={q.answer}
            answerText={answerText}
            exam={q.exam}
            year={q.year}
            season={q.season}
            session={q.session}
            qNumber={q.qNumber}
            part={q.part}
            explanation={explanation}
            source={source}
            requiredSelections={q.requiredSelections}
          />
        </section>
      )}

      {selfReviewed && (
        <div className="mt-5">
          <DescriptiveAnswerCard question={q} showExplanation={false} />
        </div>
      )}

      {!hasAnswerCard && <>{explanation}{source}</>}
    </>
  );
}
