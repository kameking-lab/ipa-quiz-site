"use client";

import { questionExplanationParts } from "@/lib/questions/explanation-display";

import type { TopicContinuation } from "@/lib/questions/question-topic-practice";
import type { NativeBGrade } from "@/lib/questions/types";
import { NativeBFeedback } from "./NativeBAnswer";
import { ArrowRight, AlertCircle, CheckCircle2 } from "lucide-react";
import type { Question } from "@/lib/questions/types";
import { formatQuestionAnswerForDisplay } from "@/lib/questions/display";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { AiTransparencyDisclaimer } from "./AiTransparencyDisclaimer";
import { WhyWrongButton } from "./WhyWrongButton";
import { QuestionAiFollowup } from "./QuestionAiFollowup";
import { QuestionBody } from "./QuestionBody";
import { QuestionChoiceExplanations } from "./QuestionChoiceExplanations";
import { QuestionSourcePresentation, QuestionSupplementaryExplanation } from "./QuestionSourcePresentation";
import { RikuTech2CylinderGuide } from "./RikuTech2CylinderGuide";
import { ExplanationContinuation, type ExplanationDestinations } from "./ExplanationContinuation";
import { LearningPetCorner } from "@/components/pet/LearningPetCorner";
import type { Ref } from "react";

function isPlaceholderExplanation(explanation: string): boolean {
  return /^正解は[アイウエ]です[。.]?$/.test(explanation.trim()) || explanation.trim() === "";
}

interface Props {
  question: Question;
  nativeBResult?: NativeBGrade;
  selected: string | undefined;
  isCorrect: boolean;
  onNext: () => void;
  nextLabel?: string;
  continuation?: { destinations: ExplanationDestinations; onNavigate: () => void };
  topic?: TopicContinuation;
  onTopicNavigate?: () => void;
  explanationEndRef?: Ref<HTMLSpanElement>;
}

export function ExplanationCard({
  question,
  nativeBResult,
  selected,
  isCorrect,
  onNext,
  nextLabel = "次の問題へ",
  continuation,
  topic,
  onTopicNavigate,
  explanationEndRef,
}: Props) {
  const { reason, body } = questionExplanationParts(question);
  const answerLabel = formatQuestionAnswerForDisplay(question, question.answer);
  const end = explanationEndRef && <span ref={explanationEndRef} aria-hidden="true" className="block h-px" />;
  const next = continuation
    ? <ExplanationContinuation {...continuation} questionId={question.id} exam={question.exam} answered />
    : topic ? <ExplanationContinuation topic={topic} questionId={question.id} exam={question.exam} answered
        onNext={onNext} nextLabel={nextLabel} onNavigate={onTopicNavigate} />
    : <Button size="xl" onClick={onNext} className="w-full min-w-11 whitespace-normal px-5 py-2.5 sm:w-auto">
        {nextLabel}<ArrowRight aria-hidden="true" className="h-4 w-4" />
      </Button>;
  if (question.type === "native-b" && question.nativeB) return <div className="space-y-4" role="region" aria-label="五枠の解説">
    <p className="font-semibold">正解: {answerLabel}{reason && ` — ${reason}`}</p>
    <NativeBFeedback data={question.nativeB} result={nativeBResult} />
    <QuestionBody text={body} linkReferences />
    <QuestionSupplementaryExplanation question={question} />
    {end}
    {next}
    <LearningPetCorner qualificationId={question.exam} questionId={question.id} compact />
    <QuestionSourcePresentation question={question} phase="after" includeExplanation={false} />
    <AiTransparencyDisclaimer question={question} />
  </div>;

  return (
    <div
      role="region"
      aria-label={isCorrect ? "正解の解説" : "不正解の解説"}
      className={cn(
        "motion-safe:animate-in motion-safe:slide-in-from-bottom-4 motion-safe:duration-200",
        "p3-explanation rounded-2xl border border-hairline bg-card p-4 sm:p-5",
      )}
    >
      <div className="p3-question-result p3-landscape mb-4 rounded-2xl p-3" data-outcome={isCorrect ? "correct" : "incorrect"}>
        <p className="wrap-anywhere text-base font-semibold">正解: {answerLabel}{reason && ` — ${reason}`}</p>
        <div className="mt-1 flex min-w-0 flex-wrap items-center gap-2">
          {isCorrect ? (
            <CheckCircle2
              aria-hidden="true"
              className="h-5 w-5 text-emerald-700 dark:text-emerald-300"
            />
          ) : (
            <AlertCircle
              aria-hidden="true"
              className="h-5 w-5 text-red-700 dark:text-red-300"
            />
          )}
          <span
            className={cn(
              "text-xl font-bold",
              isCorrect
                ? "text-emerald-900 dark:text-emerald-100"
                : "text-red-800 dark:text-red-200",
            )}
          >
            {isCorrect ? "正解!" : "不正解"}
          </span>
          {selected && <span className="wrap-anywhere text-base font-medium text-foreground">
            あなた: {formatQuestionAnswerForDisplay(question, selected)}
          </span>}
        </div>
      </div>

      {!isCorrect && selected && <WhyWrongButton question={question} selected={selected} />}
      <QuestionChoiceExplanations question={question} incorrectSelections={isCorrect ? undefined : selected?.split("・")} />

      {isPlaceholderExplanation(question.explanation) && !reason ? (
        <div className="selectable-content mb-4 rounded-xl bg-amber-50 p-3 text-sm text-amber-800 dark:bg-amber-950/30 dark:text-amber-200">
          解説は準備中です。AI コパイロットに詳しい解説を依頼してください。
        </div>
      ) : body && (
        <div className="selectable-content mb-4 min-w-0 text-base leading-[1.8] wrap-anywhere text-foreground">
          <QuestionBody text={body} linkReferences />
        </div>
      )}

      <QuestionSupplementaryExplanation question={question} />
      <RikuTech2CylinderGuide questionId={question.id} revealed />
      {end}
      <div className={continuation || topic ? undefined : "mt-4"}>{next}</div>
      <LearningPetCorner qualificationId={question.exam} questionId={question.id} compact />
      <QuestionSourcePresentation question={question} phase="after" includeExplanation={false} />
      <QuestionAiFollowup key={question.id} question={question} selectedChoice={selected} isCorrect={isCorrect} />
      <AiTransparencyDisclaimer question={question} />
    </div>
  );
}
