"use client";

import * as React from "react";
import { ChoiceFrequency } from "@/components/frequency/QuestionFrequency";
import type { FrequencyChoice } from "@/lib/frequency/display";
import { cn } from "@/lib/utils";
import { Check, X } from "lucide-react";
import type { ChoiceKey, Question, QuestionImageSizes } from "@/lib/questions/types";
import { CachedImage } from "@/mobile/shared/CachedImage";
import { QuestionBody } from "./QuestionBody";
import { QuestionFigure } from "./QuestionFigure";

interface Props {
  choiceKey: ChoiceKey | `${number}`;
  displayLabel?: string;
  text: string;
  imageUrl?: string;
  imageInAnswer?: boolean;
  imageDimensions?: QuestionImageSizes[string];
  imageExam?: Question["exam"];
  /** 選択肢が図そのものの場合の代替テキスト。 */
  imageAlt?: string;
  frequency?: { choice: FrequencyChoice; years: number };
  revealed: boolean;
  selected: boolean;
  correct: boolean;
  disabled: boolean;
  onClick: () => void;
  /** null は数字キーの割り当てがない肢（11肢目以降）。 */
  shortcutIndex?: number | null;
  /** Roving-tabindex value from useQuizChoiceRoving (single Tab stop). */
  tabIndex?: number;
  /** Arrow-key roving handler from useQuizChoiceRoving. */
  onKeyDown?: React.KeyboardEventHandler<HTMLButtonElement>;
  /** 「二つとも答えなさい」形式。押すたびに選択を切り替えるチェックボックスとして振る舞う。 */
  multiSelect?: boolean;
  paper?: boolean;
}

const CHOICE_INDEX: Partial<Record<string, number>> = { ア: 1, イ: 2, ウ: 3, エ: 4, オ: 5, カ: 6, キ: 7, ク: 8, ケ: 9, コ: 0 };

export const ChoiceButton = React.forwardRef<HTMLButtonElement, Props>(function ChoiceButton(
  {
    choiceKey,
    displayLabel,
    text,
    imageUrl,
    imageInAnswer = false,
    imageDimensions,
    imageExam,
    imageAlt,
    frequency,
    revealed,
    selected,
    correct,
    disabled,
    onClick,
    shortcutIndex,
    tabIndex,
    onKeyDown,
    multiSelect = false,
    paper = false,
  },
  ref,
) {
  let state: "idle" | "selected" | "wrong" | "revealed-correct" = "idle";
  if (revealed) {
    if (correct) state = "revealed-correct";
    else if (selected) state = "wrong";
  } else if (selected) {
    state = "selected";
  }

  const numberKey = shortcutIndex === null ? null : shortcutIndex ?? CHOICE_INDEX[choiceKey] ?? 0;
  const baseLabel = `選択肢 ${displayLabel ?? choiceKey}: ${text}`;
  const stateLabel = !revealed
    ? numberKey === null ? "" : multiSelect
      ? `数字キー${numberKey}でも選択・解除できます`
      : `数字キー${numberKey}でも選択できます`
    : state === "revealed-correct"
      ? "（正解）"
      : state === "wrong"
        ? "（あなたが選んだ不正解）"
        : "";
  const ariaLabel = `${baseLabel} ${stateLabel}`.trim();
  const figureAlt = imageAlt ?? `選択肢${displayLabel ?? choiceKey}の図`;

  const answer = (
    <button
      ref={ref}
      type="button"
      role={multiSelect ? "checkbox" : "radio"}
      onClick={onClick}
      onKeyDown={onKeyDown}
      tabIndex={tabIndex}
      disabled={disabled}
      aria-label={ariaLabel}
      aria-checked={selected}
      aria-disabled={disabled}
      aria-keyshortcuts={!revealed && numberKey !== null ? String(numberKey) : undefined}
      data-state={state}
      className={cn(
        "p3-choice group study-focus relative flex w-full touch-manipulation items-center gap-3 rounded-2xl bg-card px-3 py-2 text-left shadow-paper disabled:cursor-default sm:px-4",
        paper ? "min-h-14" : "min-h-16",
        !revealed && !disabled && "hover:bg-primary-soft active:bg-primary-soft",
        state === "selected" && "bg-primary-soft ring-2 ring-primary",
        state === "revealed-correct" && "bg-success-soft text-success-soft-foreground ring-1 ring-success",
        state === "wrong" && "bg-danger-soft text-danger-soft-foreground ring-1 ring-destructive",
        revealed && state === "idle" && "text-muted-foreground",
      )}
    >
      <span
        aria-hidden="true"
        className={cn(
          "p3-choice-number flex min-h-8 min-w-8 shrink-0 items-center justify-center rounded-full px-1 text-sm font-bold",
          state === "revealed-correct" && (selected
            ? "bg-success-soft-foreground text-success-soft"
            : "text-success-soft-foreground ring-1 ring-inset ring-success-soft-foreground"),
          state === "wrong" && "bg-danger-soft-foreground text-danger-soft",
          state === "selected" && "bg-primary text-primary-foreground",
          state === "idle" && "bg-primary-soft text-primary group-active:bg-primary group-active:text-primary-foreground",
        )}
      >
        {displayLabel ?? choiceKey}
      </span>
      <div className="min-w-0 flex-1 text-base leading-[1.7] wrap-anywhere">
        <QuestionBody text={text} />
        {imageUrl && imageInAnswer && (
          <CachedImage src={imageUrl} alt={figureAlt} {...imageDimensions} loading="lazy"
            className="mt-3 h-auto w-full max-w-full rounded border border-border bg-white md:w-auto" />
        )}
      </div>
      <span aria-hidden="true" className="size-5 shrink-0">
        {state === "revealed-correct" && <Check className="size-5 text-success" strokeWidth={3} />}
        {state === "wrong" && <X className="size-5 text-destructive" strokeWidth={3} />}
      </span>
    </button>
  );
  const evidence = revealed && frequency ? <ChoiceFrequency {...frequency} /> : null;
  if (!imageUrl && !evidence) return answer;
  return (
    <div className="min-w-0">
      {answer}
      {imageUrl && <QuestionFigure src={imageUrl} alt={figureAlt} exam={imageExam} placement="choice_figure"
        showThumbnail={!imageInAnswer} {...imageDimensions} />}
      {evidence}
    </div>
  );
});
