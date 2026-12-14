"use client";

import { useEffect, useState } from "react";
import { MessageCircleQuestion } from "lucide-react";
import dynamic from "next/dynamic";
import type { Question } from "@/lib/questions/types";
import { readAiCheckoutDraft } from "@/lib/ai/access-client";

const CopilotInline = dynamic(
  () => import("@/components/copilot/CopilotPanel").then((module) => module.CopilotInline),
  { ssr: false },
);

export function QuestionAiFollowup({ question, selectedChoice, isCorrect, paper }: {
  question: Question;
  selectedChoice?: string;
  isCorrect?: boolean;
  paper?: boolean;
}) {
  const [open, setOpen] = useState(false);
  const [opening, setOpening] = useState(0);
  useEffect(() => {
    if (readAiCheckoutDraft(`copilot:${question.id}`) !== null) setOpen(true);
  }, [question.id]);
  const wrongAnswerPrompt = isCorrect === false
    ? "私が選んだ答えがなぜ違うのか、正解との違いをこの問題に沿って説明してください。"
    : undefined;

  return (
    <details open={open} className={paper ? "p3-followup mt-4 open:study-surface" : "p3-followup mt-4"} onToggle={(event) => {
      setOpen(event.currentTarget.open);
      if (event.currentTarget.open) setOpening((value) => value + 1);
    }}>
      <summary className="study-focus study-press ml-auto flex min-h-11 w-fit cursor-pointer items-center gap-1.5 rounded-full bg-primary-soft px-4 text-sm font-bold text-primary">
        <MessageCircleQuestion aria-hidden="true" className="size-5" />AIに質問
      </summary>
      {opening > 0 && <CopilotInline question={question} selectedChoice={selectedChoice} isCorrect={isCorrect} active={open} paper={paper}
        focusRequest={{ sequence: open ? opening : 0, prompt: wrongAnswerPrompt }} />}
    </details>
  );
}
