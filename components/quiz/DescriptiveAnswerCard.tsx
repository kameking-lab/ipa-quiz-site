"use client";

import { questionFormatCopy } from "@/lib/questions/format-copy";
import { posthogCapture } from "@/lib/posthog";
import { useState } from "react";
import type { Question } from "@/lib/questions/types";
import { Button } from "@/components/ui/button";
import { Markdown } from "@/components/ui/markdown";
import { AiTransparencyDisclaimer } from "./AiTransparencyDisclaimer";
import { QuestionFigures } from "./QuestionFigures";

interface Props {
  question: Question;
  defaultOpen?: boolean;
  showExplanation?: boolean;
  onReveal?: (open: boolean) => void;
  onNext?: () => void;
  nextLabel?: string;
}

/** 記述・作図を解答例と比較する。 */
export function DescriptiveAnswerCard({
  question,
  defaultOpen = false,
  showExplanation = true,
  onReveal,
  onNext,
  nextLabel = "次の問題へ",
}: Props) {
  const independentEssay = question.type === "essay" && question.modelAnswerAuthority === "independent";
  const isKhk = question.exam === "khk-kagaku";
  const [checked, setChecked] = useState<number[]>([]);
  const rubric = question.selfAssessment ?? [];
  const totalPoints = rubric.reduce((sum, item) => sum + item.points, 0);
  const points = rubric.reduce((sum, item, index) => sum + (checked.includes(index) ? item.points : 0), 0);
  const khk = isKhk || question.exam.startsWith("khk-reito-") || question.exam === "khk-kikai-kou";
  const official = question.exam === "gyosei";
  const officialExample = question.officialAnswerExample === true;
  const showOfficialExplanation = officialExample && showExplanation;
  const hasOfficialAnswer = official || officialExample;
  const ministry = question.exam === "chosashi";
  const modelAnswer = (question.modelAnswer ?? String(question.answer)).replace(
    /^公式問題に基づく独自解答例（法務省の公式解答ではありません）\s*/,
    "",
  );
  return (
    <section aria-label={hasOfficialAnswer ? "記述式の公式正解例" : "記述の独自解答例"} className="space-y-4 rounded-2xl border border-border bg-card p-5">
      <p className="text-sm font-semibold">
        {independentEssay ? "過去問AIが独自に作成した学習用参考例" : isKhk ? "公式問題に基づく独自解答例・自己採点" : khk ? "公式解答例と照合した独自解説" : official ? "行政書士試験研究センターの公式正解例" : showOfficialExplanation ? "公式解答と独自解説" : officialExample ? "公式解答例" : ministry ? "公式問題に基づく独自解答例（法務省の公式解答ではありません）" : "公式問題に基づく独自解答例"}
      </p>
      <p className="text-sm text-muted-foreground">
        {independentEssay ? "自分の答案を書いてから、参考例と論点や根拠を照らし合わせてください。" : official ? "答案を公式正解例と照らして自己確認してください。" : officialExample ? "答案を公式解答と照らして確認してください。" : "記述・作図は答案用紙に解き、解答例の計算過程・申請内容・図面と照らして確認してください。"}
        この画面では記述答案の自動採点を行いません。
        {isKhk && "自己採点の観点・配点は独自作成で、公式の採点基準や合否判定ではありません。"}
      </p>
      <details open={defaultOpen} onToggle={(event) => onReveal?.(event.currentTarget.open)}>
        <summary
          className="min-h-11 cursor-pointer py-3 font-semibold"
          onClick={independentEssay ? (event) => {
            const details = event.currentTarget.closest("details");
            if (details && !details.open) posthogCapture("written_example_opened", { exam: question.exam, questionId: question.id });
          } : undefined}
        >
          {independentEssay ? "学習用参考例を確認する" : isKhk ? "独自解答例と自己採点基準を確認する" : official ? "公式正解例を確認する" : showOfficialExplanation ? "公式解答と解説を確認する" : officialExample ? "公式解答例を確認する" : "独自解答例と作図例を確認する"}
        </summary>
        {officialExample
          ? <p className="my-2 whitespace-pre-wrap break-words text-sm leading-relaxed">{modelAnswer}</p>
          : <Markdown>{modelAnswer}</Markdown>}
        <QuestionFigures question={{ ...question, imageUrls: question.answerImageUrls, imageAltTexts: question.answerImageAltTexts }} />
        {showOfficialExplanation && (
          <div className="mt-5 border-t border-border pt-4">
            <h3 className="font-semibold">独自解説</h3>
            <Markdown>{questionFormatCopy(question.explanation ?? "")}</Markdown>
          </div>
        )}
        {question.scoringCriteria && (
          <div className="mt-5 border-t border-border pt-4">
            <h3 className="font-semibold">{officialExample ? "確認のポイント" : "自己確認の観点（独自作成）"}</h3>
            <Markdown>{question.scoringCriteria}</Markdown>
          </div>
        )}
        {isKhk && rubric.length > 0 && (
          <fieldset className="mt-4 space-y-3 border-t border-border pt-4">
            <legend className="font-semibold">自己採点：満たした観点を選択</legend>
            {rubric.map((item, index) => (
              <label key={item.label} className="flex min-h-11 items-start gap-3 py-2">
                <input type="checkbox" className="mt-1 size-5" checked={checked.includes(index)} onChange={(event) => {
                  const selected = event.currentTarget.checked;
                  setChecked((previous) => selected ? [...previous.filter((value) => value !== index), index] : previous.filter((value) => value !== index));
                }} />
                <span>{item.criterion}（{item.points}点）</span>
              </label>
            ))}
            <p role="status" aria-live="polite">自己採点 {points} / {totalPoints} 点</p>
          </fieldset>
        )}
      </details>
      <AiTransparencyDisclaimer question={question} />
      {onNext && <Button onClick={onNext} className="min-h-11">{nextLabel}</Button>}
    </section>
  );
}
