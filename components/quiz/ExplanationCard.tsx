"use client";

import { questionExplanationParts } from "@/lib/questions/explanation-display";

import type { TopicContinuation } from "@/lib/questions/question-topic-practice";
import type { NativeBGrade } from "@/lib/questions/types";
import { NativeBFeedback } from "./NativeBAnswer";
import { ArrowRight, AlertCircle, CheckCircle2 } from "lucide-react";
import type { Question } from "@/lib/questions/types";
import { formatQuestionAnswerForDisplay } from "@/lib/questions/display";
import { Button } from "@/components/ui/button";
import { AiTransparencyDisclaimer } from "./AiTransparencyDisclaimer";
import { WhyWrongButton } from "./WhyWrongButton";
import { QuestionAiFollowup } from "./QuestionAiFollowup";
import { QuestionBody } from "./QuestionBody";
import { QuestionChoiceExplanations } from "./QuestionChoiceExplanations";
import { QuestionSourcePresentation, QuestionSupplementaryExplanation } from "./QuestionSourcePresentation";
import { RikuTech2CylinderGuide } from "./RikuTech2CylinderGuide";
import { ExplanationContinuation, type ExplanationDestinations } from "./ExplanationContinuation";
import { LearningPetCorner } from "@/components/pet/LearningPetCorner";
import type { ReactNode, Ref } from "react";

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
  navigation?: ReactNode;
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
  navigation,
}: Props) {
  const { reason, body } = questionExplanationParts(question);
  const answerLabel = formatQuestionAnswerForDisplay(question, question.answer);
  const end = explanationEndRef && <span ref={explanationEndRef} aria-hidden="true" className="block h-px" />;
  const next = continuation
    ? <ExplanationContinuation {...continuation} questionId={question.id} exam={question.exam} answered />
    : topic ? <ExplanationContinuation topic={topic} questionId={question.id} exam={question.exam} answered
        navigation={navigation} onNext={onNext} nextLabel={nextLabel} onNavigate={onTopicNavigate} />
    : navigation || <Button size="xl" onClick={onNext} className="w-full min-w-11 whitespace-normal px-5 py-2.5 sm:w-auto">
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
      className="p3-explanation rounded-2xl bg-card p-4 shadow-paper sm:p-5"
    >
      <div className="p3-question-result mb-4 rounded-xl p-2.5" data-outcome={isCorrect ? "correct" : "incorrect"}>
        <div className="flex min-w-0 flex-wrap items-center gap-2">
          {isCorrect ? (
            <CheckCircle2
              aria-hidden="true"
              className="size-5 text-success"
            />
          ) : (
            <AlertCircle
              aria-hidden="true"
              className="size-5 text-destructive"
            />
          )}
          <span className="text-lg font-bold">
            {isCorrect ? "正解!" : "不正解"}
          </span>
          <span className="rounded-full bg-card px-3 py-1 text-[13px] font-semibold wrap-anywhere text-foreground">
            <span>正解: {answerLabel}{reason && ` — ${reason}`}</span>
            {selected && <> / <span>あなた: {formatQuestionAnswerForDisplay(question, selected)}</span></>}
          </span>
        </div>
      </div>

      <h2 className="mb-3 text-lg font-bold">解説</h2>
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
      <div className={continuation || topic || navigation ? undefined : "mt-4"}>{next}</div>
      <LearningPetCorner qualificationId={question.exam} questionId={question.id} compact />
      <QuestionSourcePresentation question={question} phase="after" includeExplanation={false} />
      <QuestionAiFollowup key={question.id} question={question} selectedChoice={selected} isCorrect={isCorrect} />
      <AiTransparencyDisclaimer question={question} />
    </div>
  );
}
