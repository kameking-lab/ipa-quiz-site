import { useEffect, useRef, useState } from "react";
import { Loader2, Sparkles } from "lucide-react";
import { refreshAiQuota } from "@/components/ai/AiAccessNotice";
import { AiProcessingNotice } from "@/components/ai/AiProcessingNotice";
import { Button } from "@/components/ui/button";
import { fetchWithAiGuestCookie } from "@/lib/ai/access-client";
import { comparisonChoices, WHY_WRONG_MESSAGE } from "@/lib/copilot/why-wrong";
import { getChoiceKeys, isAcceptedAnswer } from "@/lib/questions/answers";
import type { Question } from "@/lib/questions/types";
import { nativeClient } from "@/mobile/shared/contracts";

export function WhyWrongButton({ question, selected }: { question: Question; selected: string }) {
  const choices = comparisonChoices(question);
  if (!choices || isAcceptedAnswer(question.answer, selected)
    || !getChoiceKeys(question.choices).some(key => key === selected)) return null;

  return <Comparison key={JSON.stringify([question.id, selected, choices])} id={question.id} selected={selected} choices={choices} />;
}

function Comparison({ id, selected, choices }: { id: string; selected: string; choices: string[] }) {
  const [pending, setPending] = useState(false);
  const [answer, setAnswer] = useState<string | null>(null);
  const request = useRef<AbortController | null>(null);
  useEffect(() => () => request.current?.abort(), []);

  async function ask() {
    if (request.current) return;
    const controller = new AbortController();
    request.current = controller;
    setPending(true);
    let sentence = "";
    try {
      const response = await fetchWithAiGuestCookie("/api/copilot", {
        method: "POST",
        headers: { "Content-Type": "application/json", "X-Kakomon-AI-Consent": "20261103" },
        signal: controller.signal,
        body: JSON.stringify({
          question: { id },
          selectedChoice: selected,
          comparisonChoices: choices,
          quickAction: "why-wrong",
          responseLength: "short",
          messages: [{ role: "user", content: WHY_WRONG_MESSAGE }],
        }),
      });
      if (response.ok && response.headers.get("X-RAG-Grounded") === "1"
        && response.headers.get("Content-Type")?.startsWith("text/plain")) {
        const text = (await response.text()).trim();
        if (text.length <= 150 && !/[\r\n\[]/.test(text)) sentence = text;
      }
    } catch {
      // The published explanation remains available even when the request fails.
    } finally {
      if (!controller.signal.aborted) {
        setPending(false);
        setAnswer(sentence);
        refreshAiQuota();
      }
    }
  }

  if (answer === "") return null;
  return (
    <div className="mb-3" aria-live="polite" aria-busy={pending}>
      {answer ? (
        <p className="selectable-content rounded-xl bg-primary-soft px-3 py-2 text-sm leading-6 text-primary-soft-foreground [overflow-wrap:anywhere]">
          <span className="mr-2 font-semibold">AI</span>{answer}
        </p>
      ) : (
        <>
          <Button type="button" variant="soft" size="sm" className="h-auto min-h-11 whitespace-normal text-sm"
            disabled={pending} onClick={ask}>
            {pending ? <Loader2 aria-hidden="true" className="size-4 motion-safe:animate-spin" /> : <Sparkles aria-hidden="true" className="size-4" />}
            {pending ? "比較中…" : "AIに違いを一言で聞く"}
          </Button>
          {nativeClient() && <AiProcessingNotice />}
        </>
      )}
    </div>
  );
}
