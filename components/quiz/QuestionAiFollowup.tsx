"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { MessageCircleQuestion } from "lucide-react";
import dynamic from "next/dynamic";
import type { Question } from "@/lib/questions/types";
import { readAiCheckoutDraft } from "@/lib/ai/access-client";

const CopilotSheet = dynamic(
  () => import("@/components/copilot/CopilotPanel").then((module) => module.CopilotSheet),
  { ssr: false },
);

export function QuestionAiFollowup({ question, selectedChoice, isCorrect, paper }: {
  question: Question;
  selectedChoice?: string;
  isCorrect?: boolean;
  paper?: boolean;
}) {
  const trigger = useRef<HTMLElement>(null);
  const [open, setOpen] = useState(false);
  const [opening, setOpening] = useState(0);
  useEffect(() => {
    if (readAiCheckoutDraft(`copilot:${question.id}`) === null) return;
    // QuizPlayer prepares the explanation before the learner answers. A portal
    // escapes its inert ancestor, so wait for the actual reveal before mounting.
    const pending = trigger.current?.closest("[inert]");
    if (!pending) {
      setOpen(true);
      return;
    }
    const observer = new MutationObserver(() => {
      if (pending.hasAttribute("inert")) return;
      observer.disconnect();
      setOpen(true);
    });
    observer.observe(pending, { attributes: true, attributeFilter: ["inert"] });
    return () => observer.disconnect();
  }, [question.id]);
  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    if (!open) {
      if (opening) trigger.current?.focus();
      return;
    }
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented && !event.isComposing) close();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, opening, close]);

  const wrongAnswerPrompt = isCorrect === false
    ? "私が選んだ答えがなぜ違うのか、正解との違いをこの問題に沿って説明してください。"
    : undefined;

  return (
    <details open={open} className="p3-followup mt-4" onToggle={(event) => {
      setOpen(event.currentTarget.open);
      if (event.currentTarget.open) setOpening((value) => value + 1);
    }}>
      <summary ref={trigger} className="study-focus study-press ml-auto flex min-h-11 w-fit cursor-pointer items-center gap-1.5 rounded-full bg-primary-soft px-4 text-sm font-bold text-primary">
        <MessageCircleQuestion aria-hidden="true" className="size-5" />AIに質問
      </summary>
      {opening > 0 && (
        <CopilotSheet key={question.id} question={question} selectedChoice={selectedChoice}
          isCorrect={isCorrect} active={open} paper={paper} onClose={close}
          focusRequest={{ sequence: open ? opening : 0, prompt: wrongAnswerPrompt }} />
      )}
    </details>
  );
}
