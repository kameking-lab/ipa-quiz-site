"use client";

import { recordLearningAction } from "@/lib/study-plan/pace-storage";
import { readSettings } from "@/lib/storage/settings";
import { AiProcessingNotice } from "@/components/ai/AiProcessingNotice";

import * as React from "react";
import dynamic from "next/dynamic";
import { createPortal } from "react-dom";
import { choiceDisplayLabel } from "@/lib/questions/display";
import {
  MessageCircle,
  Send,
  Loader2,
  Square,
  X,
  ChevronDown,
  Zap,
  RefreshCw,
  WifiOff,
  Search,
} from "lucide-react";
import type { Question } from "@/lib/questions/types";
import { Button } from "@/components/ui/button";
import { setCopilotPanelOpen } from "@/lib/copilot/visibility";
import { FOCUSABLE_SELECTOR, trapTabTarget } from "@/lib/a11y/focus-trap";

const Markdown = dynamic(
  () => import("@/components/ui/markdown").then((m) => m.Markdown),
  {
    ssr: false,
    loading: () => (
      <div className="h-4 w-24 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
    ),
  },
);
import { cn } from "@/lib/utils";
import {
  QUICK_ACTIONS,
  type QuickActionId,
  type LearnerProfile,
  type ResponseLength,
} from "@/lib/ai/prompts";
import {
  decodeCitationsHeader,
  type CitationMeta,
} from "@/lib/copilot/header-codec";
import {
  decodeRelatedHeader,
  type RelatedQuestion,
} from "@/lib/copilot/header-codec";
import { CitationCards } from "@/components/copilot/CitationCards";
import { stripCitationFooter } from "@/lib/copilot/citations";
import { COPILOT_PARTIAL_ANSWER } from "@/lib/copilot/response-status";
import { RelatedQuestionsSection } from "@/components/copilot/RelatedQuestions";
import { LS_KEYS } from "@/lib/storage/keys";
import { buildLearnerProfileFromHistory } from "@/lib/ai/learner-profile-client";
import { useChatSession } from "@/hooks/useChatSession";
import { posthogCapture } from "@/lib/posthog";
import { AiAccessNotice, refreshAiQuota, useAiQuota } from "@/components/ai/AiAccessNotice";
import { aiPolicyDenialMessage, clearAiCheckoutDraft, fetchWithAiGuestCookie, readAiCheckoutDraft } from "@/lib/ai/access-client";
import { copilotRestriction, type CopilotRestriction } from "./restriction-copy";

interface Message {
  role: "user" | "assistant";
  content: string;
  quickAction?: QuickActionId;
  /** Retrieval candidates; rendered as citations only when the answer references them. */
  citations?: CitationMeta[];
  /** 関連問題サジェスト。X-Related-Questions ヘッダから復号して保持する。 */
  relatedQuestions?: RelatedQuestion[];
  /** ユーザが「停止」ボタンで途中停止したアシスタント応答であるかを示すフラグ。 */
  stoppedByUser?: boolean;
}

/**
 * Streaming phase used to drive the progress indicator shown above the
 * input form. Phases progress monotonically per send():
 *   idle → sending → searching → generating → streaming → idle
 *
 * - sending: request is in-flight, awaiting response headers.
 * - searching: response headers arrived; reading first chunk (RAG / provider warmup).
 * - generating: first chunk arrived but body is still very short.
 * - streaming: body has visible content; cursor is shown at the tail.
 */
type StreamStatus =
  | "idle"
  | "sending"
  | "searching"
  | "generating"
  | "streaming";

const STREAM_STATUS_LABEL: Record<Exclude<StreamStatus, "idle">, string> = {
  sending: "リクエスト送信中…",
  searching: "出典を検索しています…",
  generating: "回答を生成しています…",
  streaming: "回答を生成中…",
};

const ACTION_CHOICES: Partial<Record<QuickActionId, "ア" | "イ" | "ウ" | "エ">> = {
  "analyze-a": "ア", "analyze-i": "イ", "analyze-u": "ウ", "analyze-e": "エ",
};

interface Props {
  question: Question;
  selectedChoice?: string;
  isCorrect?: boolean;
  initialPrompt?: string;
  onClose?: () => void;
  headerRight?: React.ReactNode;
  className?: string;
  handle?: React.ReactNode;
  compact?: boolean;
  short?: boolean;
  paper?: boolean;
  focusRequest?: { sequence: number; prompt?: string };
}

export function CopilotPanel({
  question,
  selectedChoice,
  isCorrect,
  initialPrompt,
  onClose,
  headerRight,
  className,
  handle,
  compact = false,
  short = false,
  paper = false,
  focusRequest,
}: Props) {
  const { quota, beginRequest, denials } = useAiQuota("copilot");
  const draftId = `copilot:${question.id}`;
  const [messages, setMessages] = React.useState<Message[]>([]);
  const [input, setInput] = React.useState(initialPrompt ?? "");
  const [online, setOnline] = React.useState(true);
  const [restriction, setRestriction] = React.useState<CopilotRestriction | null>(null);
  const inputRef = React.useRef<HTMLTextAreaElement>(null);
  const [showActions, setShowActions] = React.useState(false);
  const [streaming, setStreaming] = React.useState(false);
  const [streamStatus, setStreamStatus] = React.useState<StreamStatus>("idle");
  const [errorState, setErrorState] = React.useState<{
    type: "server_error" | "network_error" | "timeout";
    retryFn: () => void;
  } | null>(null);
  const [profile, setProfile] = React.useState<LearnerProfile | undefined>(undefined);
  const [responseLength, setResponseLength] = React.useState<ResponseLength>("medium");

  const scrollRef = React.useRef<HTMLDivElement>(null);
  const abortRef = React.useRef<AbortController | null>(null);
  // Distinguishes a user-initiated stop (Stop button) from a system-side abort
  // (question-change, unmount). Only user stops should annotate the partial
  // message with a "(停止しました)" marker; system aborts should be silent.
  const userStoppedRef = React.useRef(false);
  const lastSendArgsRef = React.useRef<{ text: string; quickAction?: QuickActionId; messages: Message[] } | null>(null);
  const sendRef = React.useRef<(text: string, quickAction?: QuickActionId) => void>(() => {});
  useChatSession(question, messages);

  React.useEffect(() => {
    const update = () => setOnline(navigator.onLine !== false);
    update();
    window.addEventListener("online", update);
    window.addEventListener("offline", update);
    return () => {
      window.removeEventListener("online", update);
      window.removeEventListener("offline", update);
    };
  }, []);

  React.useEffect(() => () => {
    const pending = abortRef.current;
    abortRef.current = null;
    pending?.abort();
  }, []);

  // Reset conversation when question changes; refresh profile snapshot
  React.useEffect(() => {

    setMessages([]);
    setInput(readAiCheckoutDraft(draftId) ?? initialPrompt ?? "");
    lastSendArgsRef.current = null;
    // Question-change abort is system-driven, not user-driven, so leave the
    // userStoppedRef flag false to avoid annotating the discarded message.
    userStoppedRef.current = false;
    const pending = abortRef.current;
    abortRef.current = null;
    pending?.abort();
    setStreaming(false);
    setErrorState(null);
    setRestriction(null);
    setStreamStatus("idle");
    setProfile(buildLearnerProfileFromHistory());
  }, [draftId, initialPrompt]);

  const requestSequence = focusRequest?.sequence;
  const requestedPrompt = focusRequest?.prompt;
  React.useEffect(() => {
    if (!requestSequence) return;
    // A follow-up is a focus request, never a new chat or an automatic send.
    if (requestedPrompt) setInput((draft) => draft.trim() ? draft : requestedPrompt);
    inputRef.current?.focus({ preventScroll: true });
  }, [requestSequence, requestedPrompt]);

  React.useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const stored = window.localStorage.getItem(LS_KEYS.copilotResponseLength);
      if (stored === "short" || stored === "medium" || stored === "long") {
        setResponseLength(stored);
      }
    } catch {
      // ignore
    }
  }, []);

  // Older WebViews do not yet expand textareas with field-sizing: content.
  React.useLayoutEffect(() => {
    const field = inputRef.current;
    if (!field || window.CSS?.supports?.("field-sizing", "content")) return;
    const fit = () => {
      field.style.height = "auto";
      field.style.height = field.scrollHeight + 2 + "px";
    };
    fit();
    window.addEventListener("resize", fit);
    return () => window.removeEventListener("resize", fit);
  }, [input, requestSequence]);

  // Follow only the start of a new bubble. Markdown can load asynchronously,
  // so wait for enough content to scroll there, unless the reader scrolls first.
  React.useLayoutEffect(() => {
    const log = scrollRef.current;
    const latest = log?.children[messages.length - 1];
    if (!log || !(latest instanceof HTMLElement)) return;
    let lastTop = log.scrollTop;
    const stop = () => {
      observer?.disconnect();
      log.removeEventListener("scroll", onScroll);
    };
    const onScroll = () => {
      if (log.scrollTop !== lastTop) stop();
    };
    const reveal = () => {
      if (log.scrollTop !== lastTop) return stop();
      const target = latest.offsetTop - 8;
      log.scrollTop = target;
      lastTop = log.scrollTop;
      if (lastTop >= target - 1) stop();
    };
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(reveal);
    observer?.observe(latest);
    log.addEventListener("scroll", onScroll);
    reveal();
    return stop;
  }, [messages.length]);

  const send = React.useCallback(
    async (text: string, quickAction?: QuickActionId) => {
      if (streaming || abortRef.current) return;
      if (typeof navigator !== "undefined" && navigator.onLine === false) {
        setOnline(false);
        return;
      }
      const trimmed = text.trim();
      if (!trimmed && !quickAction) return;

      setErrorState(null);
      setRestriction(null);
      const previous = lastSendArgsRef.current;

      const userMsg: Message = {
        role: "user",
        content: trimmed || QUICK_ACTIONS[quickAction!].label,
        quickAction,
      };
      const nextMessages = previous && previous.text === trimmed && previous.quickAction === quickAction
        ? previous.messages : [...messages, userMsg];
      lastSendArgsRef.current = { text: trimmed, quickAction, messages: nextMessages };
      setMessages(nextMessages);
      // A Retry can send captured text while the editor holds a newer draft.
      if (!quickAction) setInput((draft) => draft.trim() === trimmed ? "" : draft);
      setStreaming(true);
      setStreamStatus("sending");
      userStoppedRef.current = false;

      const controller = new AbortController();
      abortRef.current = controller;
      const currentRequest = () => abortRef.current === controller;
      const restoreDraft = () => {
        if (!quickAction) setInput((draft) => draft || text);
      };

      let quotaDenied = false;
      try {
        posthogCapture("ai_query_sent", {
          questionId: question?.id,
          exam: question?.exam,
          quickAction: quickAction ?? null,
        });
        const applyQuotaDenial = beginRequest();
        const res = await fetchWithAiGuestCookie("/api/copilot", {
          method: "POST",
          headers: { "content-type": "application/json", "X-Kakomon-AI-Consent": "20261103" },
          signal: controller.signal,
          body: JSON.stringify({
            question: { id: question.id },
            selectedChoice,
            isCorrect,
            tier: "free",
            quickAction,
            learnerProfile: profile,
            responseLength,
            messages: nextMessages.slice(-20).map((m) => ({ role: m.role, content: m.content })),
          }),
        });

        if (!currentRequest()) return;
        const responseBody = !res.ok ? await res.clone().json().catch(() => null) : null;
        if (!currentRequest()) return;
        quotaDenied = applyQuotaDenial(res, responseBody);
        if (quotaDenied) {
          restoreDraft();
          setMessages(messages);
          return;
        }
        if (!res.ok) {
          setRestriction(copilotRestriction(res, responseBody));
          restoreDraft();
        }
        if (res.status === 400 && responseBody?.error === "original_question_explanation_only" && typeof responseBody.message === "string") {
          setMessages((prev) => [...prev, { role: "assistant", content: responseBody.message }]);
          return;
        }
        if (!res.ok && res.status !== 429) {
          const denial = aiPolicyDenialMessage(res.status, responseBody);
          if (denial) {
            setMessages((prev) => [...prev, { role: "assistant", content: denial }]);
            setStreaming(false);
            setStreamStatus("idle");
            return;
          }
        }

        if (res.status === 429) {
          const body = (responseBody ?? {}) as { message?: string; reason?: string };
          setMessages((prev) => [
            ...prev,
            { role: "assistant", content: body.message ?? "レート制限に達しました。" },
          ]);
          setStreaming(false);
          setStreamStatus("idle");
          return;
        }

        if (!res.ok || !res.body) {
          restoreDraft();
          const args = lastSendArgsRef.current;
          setErrorState({
            type: "server_error",
            retryFn: () => args && sendRef.current(args.text, args.quickAction),
          });
          setStreaming(false);
          setStreamStatus("idle");
          return;
        }

        // 構造化 citation メタと関連問題は HTTP ヘッダで返ってくる。
        // ヘッダは body 読み出し前に確定しているので、最初のメッセージ追加時に同梱しておく。
        const citationHeaderValue = res.headers.get("X-RAG-Citation-Candidates") ?? res.headers.get("X-RAG-Citations");
        const relatedHeaderValue = res.headers.get("X-Related-Questions");
        const citations = decodeCitationsHeader(citationHeaderValue);
        const relatedQuestions = decodeRelatedHeader(relatedHeaderValue);

        // Response headers landed: transition to "searching" so the user sees
        // a more specific status while we wait for the provider's first token.
        // Citation headers being present is a strong signal that RAG ran;
        // otherwise we fall back to "generating" since the model is warming up.
        setStreamStatus(
          citations.length > 0 || relatedQuestions.length > 0
            ? "searching"
            : "generating",
        );

        const reader = res.body.getReader();
        const decoder = new TextDecoder();
        let acc = "";
        setMessages((prev) => [
          ...prev,
          {
            role: "assistant",
            content: "",
            citations: citations.length > 0 ? citations : undefined,
            relatedQuestions:
              relatedQuestions.length > 0 ? relatedQuestions : undefined,
          },
        ]);

        while (true) {
          const { value, done } = await reader.read();
          if (!currentRequest()) return;
          if (done) break;
          const chunk = decoder.decode(value, { stream: true });
          acc += chunk;
          // First non-empty chunk flips us into "streaming" so the cursor
          // takes over from the skeleton placeholder. React bails out if the
          // value is unchanged, so this is safe to call on every chunk.
          if (acc.length > 0) setStreamStatus("streaming");
          setMessages((prev) => {
            const copy = [...prev];
            const previous = copy[copy.length - 1];
            copy[copy.length - 1] = {
              role: "assistant",
              content: acc,
              citations: previous.citations,
              relatedQuestions: previous.relatedQuestions,
            };
            return copy;
          });
        }

        // Server emits an in-stream sentinel like "[タイムアウト]" or "[エラー]"
        // at the tail when the upstream provider fails or times out. Convert
        // that into a typed error banner so the user gets retry affordance.
        const isTimeout = acc.includes("[タイムアウト]");
        const isServerError = acc.includes("[エラー] AI応答の取得に失敗");
        if (isTimeout || isServerError) {
          restoreDraft();
          const args = lastSendArgsRef.current;
          setErrorState({
            type: isTimeout ? "timeout" : "server_error",
            retryFn: () => args && sendRef.current(args.text, args.quickAction),
          });
        } else if (acc.includes(COPILOT_PARTIAL_ANSWER)) {
          restoreDraft();
        } else if (acc.trim()) {
          lastSendArgsRef.current = null;
          clearAiCheckoutDraft(draftId);
        }

        if (acc.trim() && !isTimeout && !isServerError && readSettings().recordHistory) {
          recordLearningAction({ id: crypto.randomUUID(), kind: "ai-question", questionId: question.id,
            exam: question.exam, at: Date.now() });
        }
        posthogCapture("copilot_response_received", {
          questionId: question?.id,
          exam: question?.exam,
          response_length: acc.length,
          had_timeout: isTimeout,
          had_server_error: isServerError,
        });
      } catch (err) {
        if (!currentRequest()) return;
        if ((err as Error).name === "AbortError") {
          // User-initiated stop: keep whatever was already streamed and mark
          // the last assistant message so the UI can render a "(停止しました)"
          // hint instead of dropping the partial response. If the assistant
          // bubble was not yet pushed (aborted before headers landed) we fall
          // back to the explicit cancellation message.
          if (userStoppedRef.current) {
            setMessages((prev) => {
              const last = prev[prev.length - 1];
              if (last && last.role === "assistant") {
                const copy = [...prev];
                copy[copy.length - 1] = { ...last, stoppedByUser: true };
                return copy;
              }
              return [
                ...prev,
                {
                  role: "assistant",
                  content: "(停止しました)",
                  stoppedByUser: true,
                },
              ];
            });
            posthogCapture("copilot_response_stopped", {
              questionId: question?.id,
              exam: question?.exam,
            });
          } else {
            setMessages((prev) => [
              ...prev,
              { role: "assistant", content: "(キャンセルされました)" },
            ]);
          }
        } else {
          restoreDraft();
          const args = lastSendArgsRef.current;
          setErrorState({
            type: "network_error",
            retryFn: () => args && sendRef.current(args.text, args.quickAction),
          });
        }
      } finally {
        if (currentRequest()) {
          abortRef.current = null;
          setStreaming(false);
          setStreamStatus("idle");
          userStoppedRef.current = false;
          if (!quotaDenied) refreshAiQuota();
        }
      }
    },
    [
      streaming,
      messages,
      question,
      selectedChoice,
      isCorrect,
      profile,
      responseLength,
      beginRequest, draftId,
    ],
  );

  // Keep a ref to `send` so retryFn closures can call the latest version
  // without triggering use-before-declared lint errors.
  React.useEffect(() => {
    sendRef.current = (text, quickAction) => {
      void send(text, quickAction);
    };
  }, [send]);

  const handleStop = React.useCallback(() => {
    if (!streaming) return;
    userStoppedRef.current = true;
    abortRef.current?.abort();
  }, [streaming]);

  const collapseActions = messages.length > 0 || compact || short;
  const inputForm = (
    <>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          send(input);
        }}
        className="flex shrink-0 items-end gap-2 border-t border-hairline px-3 pt-2"
      >
        <textarea
          ref={inputRef}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.nativeEvent.isComposing || e.keyCode === 229) return;
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              if (!streaming) send(input);
            }
          }}
          rows={1}
          aria-label="AIへの質問を入力（Enter で送信、Shift+Enter で改行）"
          placeholder="AIに質問…"
          className="min-h-11 max-h-[calc(4lh+1rem+2px)] min-w-0 flex-1 resize-none field-sizing-content rounded-xl border border-input bg-card px-3 py-2 text-base placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring"
        />
        {streaming ? (
          // While streaming, the primary action swaps to "Stop". The user can
          // cancel a long answer without losing what's been streamed so far.
          <Button
            type="button"
            variant="primary"
            size="icon"
            onClick={handleStop}
            aria-label="生成を停止"
            title="生成を停止"
            className="bg-red-600 hover:bg-red-700 focus-visible:ring-red-500 min-h-11 min-w-11 h-auto whitespace-normal py-2.5"
          >
            <Square className="h-4 w-4 fill-current" />
          </Button>
        ) : (
          <Button className={cn("min-h-11 min-w-11 h-auto whitespace-normal py-2.5", paper && "shadow-none hover:shadow-none")}
            type="submit"
            variant="primary"
            size="icon"
            disabled={!input.trim() || !online}
            aria-label="送信"
          >
            <Send className="h-4 w-4" />
          </Button>
        )}
      </form>
      <div className="shrink-0 px-3 text-center [&_a]:inline-flex [&_a]:min-h-11 [&_a]:items-center"><AiProcessingNotice /></div>
    </>
  );

  const header = (
    <>
      <div className="relative flex shrink-0 items-center gap-1 border-b border-hairline pr-1 pl-3">
        <MessageCircle aria-hidden="true" className="size-4 shrink-0 text-primary" />
        <span className="mr-auto truncate text-sm font-semibold">{handle ? "AIに質問" : "この問題をAIに質問"}</span>
        {handle}
        {headerRight}
        {handle && collapseActions && (
          <Button type="button" variant="ghost" size="icon" aria-label="クイックアクション"
            aria-expanded={showActions} onClick={() => setShowActions(!showActions)}>
            <Zap className="size-4 text-primary" />
          </Button>
        )}
        {onClose && (
          <Button type="button" variant="ghost" size="icon" onClick={onClose} aria-label="閉じる">
            <X className="size-5" />
          </Button>
        )}
      </div>
      {handle && (!collapseActions || showActions) && (
        <div role="group" aria-label="クイックアクション"
          className="flex shrink-0 gap-2 overflow-x-auto overscroll-x-contain px-3 py-1">
          {(Object.keys(QUICK_ACTIONS) as QuickActionId[]).map((id) => {
            const choice = ACTION_CHOICES[id];
            if (choice && (!question.choices?.[choice] || choiceDisplayLabel(question, choice) !== choice)) return null;
            if (id === "why-wrong" && isCorrect !== false) return null;
            return (
              <button key={id} type="button" disabled={!online || streaming}
                className="study-focus min-h-11 shrink-0 rounded-full bg-primary-soft px-3 text-sm font-semibold text-primary-soft-foreground hover:bg-muted disabled:opacity-50"
                onClick={() => {
                  setShowActions(false);
                  inputRef.current?.focus({ preventScroll: true });
                  void send("", id);
                }}>
                {QUICK_ACTIONS[id].label}
              </button>
            );
          })}
        </div>
      )}
    </>
  );

  const notices = (
    <div className={cn("shrink-0 overflow-y-auto overscroll-contain empty:hidden",
      compact ? "max-h-[44%] [&>aside]:my-0 [&>aside]:py-1" : "max-h-[36%]")}>
      {/* Error banner — role="alert" forces immediate SR announcement */}
      {errorState && (
        <div
          role="alert"
          className={cn(
            "mx-3 mb-2 flex items-start gap-2 rounded-xl border px-3 py-2.5 text-xs",
            errorState.type === "network_error"
              ? "border-zinc-200 bg-zinc-50 text-zinc-600 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-400"
              : "border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200",
          )}
        >
          {errorState.type === "network_error" ? (
            <WifiOff className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          ) : (
            <RefreshCw className="mt-0.5 h-3.5 w-3.5 shrink-0" />
          )}
          <div className="flex-1">
            <span>
              {errorState.type === "timeout"
                ? "AIの応答が遅延しました。再試行で改善することがあります。"
                : errorState.type === "server_error"
                  ? "AIが一時的に応答できません。"
                  : "接続を確認してください。"}
            </span>
            {errorState.type !== "network_error" && (
              <button
                onClick={() => {
                  setErrorState(null);
                  errorState.retryFn();
                }}
                className="ml-2 font-semibold underline hover:no-underline"
              >
                再試行
              </button>
            )}
          </div>
        </div>
      )}

      {!online && (
        <p role="status" className="px-3 py-2 text-sm text-amber-800 dark:text-amber-200">
          オフラインのためAIに接続できません。
        </p>
      )}
      {restriction && (
        <aside aria-label="AIの利用制限" className="space-y-1 px-3 py-2 text-sm text-amber-800 dark:text-amber-200">
          <p role="status">{restriction.reason} {restriction.resume}</p>
          <a href="/contact" target="_blank" rel="noopener noreferrer" className="inline-block min-h-11 py-2 underline">問い合わせ</a>
        </aside>
      )}
      <AiAccessNotice quota={quota} denials={denials} draft={input} draftId={draftId}
        returnTo={typeof window === "undefined" ? "" : window.location.pathname + window.location.search}
        onDismiss={() => inputRef.current?.focus()} />
    </div>
  );

  // Above the keyboard the sheet grows with the composer. Reserve 132px
  // for the log and notices, then let them share any extra available height.
  const conversation = (
    <div className={cn("flex min-h-0 flex-col", compact ? "flex-[1_1_8.25rem]" : "flex-1")}>
      <div
        ref={scrollRef}
        className="relative min-h-0 min-w-0 flex-1 space-y-2 overflow-y-auto overscroll-contain px-3 py-2 wrap-anywhere empty:p-0"
        tabIndex={0}
        role="log"
        aria-live="polite"
        aria-label="AI コパイロットの応答"
      >
        {messages.map((m, i) => (
          <div
            key={i}
            className={cn(
              "group/message relative rounded-xl px-3 py-2 text-[15px] leading-relaxed",
              m.role === "user"
                ? "ml-auto w-fit max-w-[92%] bg-primary-soft text-primary-soft-foreground"
                : "bg-background text-foreground [&_p[role=note]]:text-muted-foreground",
            )}
          >
            {m.role === "assistant" ? (
              <>
                {m.content.length === 0 ? (
                  // First-chunk skeleton: three pulsing lines simulate the
                  // shape of a typical 200-400字 answer so the layout doesn't
                  // pop when the first token arrives.
                  <div
                    className="space-y-2 py-1"
                    aria-label="回答を生成中"
                    role="status"
                  >
                    <div className="h-3 w-11/12 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
                    <div className="h-3 w-10/12 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
                    <div className="h-3 w-7/12 animate-pulse rounded bg-zinc-200 dark:bg-zinc-800" />
                  </div>
                ) : (
                  <Markdown className="text-[15px] text-foreground dark:text-foreground [&>:first-child]:mt-0 [&>:last-child]:mb-0">
                    {stripCitationFooter(m.content)}
                  </Markdown>
                )}
                {/* Typing cursor: only on the last assistant message while
                    actively streaming. aria-hidden so SR users aren't told
                    about a cursor that's just a visual affordance. */}
                {streaming &&
                  i === messages.length - 1 &&
                  m.content.length > 0 && (
                    <span
                      aria-hidden="true"
                      className="ml-0.5 inline-block h-3.5 w-1.5 translate-y-[2px] animate-pulse rounded-sm bg-sky-500 dark:bg-sky-400"
                    />
                  )}
                {m.stoppedByUser && (
                  <p className="mt-1.5 text-[11px] text-zinc-500 dark:text-zinc-400">
                    （ここで停止しました）
                  </p>
                )}
                <CitationCards citations={m.citations ?? []} response={m.content} isStreaming={streaming && i === messages.length - 1} messageIndex={i} />
                {m.relatedQuestions && m.relatedQuestions.length > 0 && (
                  <RelatedQuestionsSection
                    items={m.relatedQuestions}
                    messageIndex={i}
                  />
                )}
              </>
            ) : (
              <div className="whitespace-pre-wrap">{m.content}</div>
            )}
          </div>
        ))}
        {streaming && streamStatus !== "idle" && streamStatus !== "streaming" && (
          // Pre-stream phase indicator. While the assistant bubble is showing
          // its skeleton, surface what the system is doing (searching docs,
          // calling the model). Hidden during "streaming" because the typing
          // cursor in the message bubble already conveys live progress.
          <div
            role="status"
            aria-live="polite"
            className="mt-1 flex items-center gap-2 text-xs text-zinc-500 dark:text-zinc-400"
          >
            {streamStatus === "searching" ? (
              <Search className="h-3 w-3 animate-pulse" aria-hidden="true" />
            ) : (
              <Loader2 className="h-3 w-3 animate-spin" aria-hidden="true" />
            )}
            <span>{STREAM_STATUS_LABEL[streamStatus]}</span>
          </div>
        )}
      </div>
      {notices}
    </div>
  );

  return (
    <div className={cn("flex min-h-0 w-full min-w-0 flex-col bg-card text-foreground",
      compact ? "flex-auto" : "h-full", short && "overflow-y-auto overscroll-contain", className)}>
      {header}
      {conversation}
      {inputForm}
    </div>
  );
}

/** Keep the same conversation mounted when dismissed or crossing the desktop breakpoint. */
export function CopilotSheet({ active, onClose, ...props }: Props & { active: boolean; onClose: () => void }) {
  const sheet = React.useRef<HTMLElement>(null);
  const [full, setFull] = React.useState(false);
  const [compact, setCompact] = React.useState(false);
  const [short, setShort] = React.useState(false);
  const dragStart = React.useRef<number | null>(null);
  const dragged = React.useRef(false);

  React.useLayoutEffect(() => {
    const panel = sheet.current;
    if (!active || !panel) {
      setFull(false);
      return;
    }
    const nav = document.querySelector<HTMLElement>('nav[aria-label="問題ナビ"], nav[aria-label="問題の移動"]');
    // The navigation is fixed to the viewport, so reserve the right column there too.
    const layout = ["min-[60rem]:[--copilot-width:clamp(400px,35vw,480px)]", "min-[60rem]:mr-(--copilot-width)"];
    const bar = ["min-[60rem]:right-(--copilot-width)", "min-[60rem]:w-auto"];
    document.body.classList.add(...layout);
    nav?.classList.add(...bar);

    const viewport = window.visualViewport;
    const desktop = window.matchMedia("(min-width: 60rem)");
    const position = () => {
      const height = viewport?.height ?? window.innerHeight;
      const inset = Math.max(0, window.innerHeight - height - (viewport?.offsetTop ?? 0));
      const keyboard = !desktop.matches && window.innerHeight - height > 1;
      if (desktop.matches) setFull(false);
      setCompact(keyboard);
      setShort(!desktop.matches && !keyboard && height < 440);
      panel.style.setProperty("--visible-height", height + "px");
      panel.style.setProperty("--keyboard", inset + "px");
      panel.style.setProperty("--bar", keyboard ? "0px" : nav ? nav.offsetHeight + "px" : "var(--safe-bottom)");
    };
    position();
    const observer = typeof ResizeObserver === "undefined" ? null : new ResizeObserver(position);
    if (nav) observer?.observe(nav);
    desktop.addEventListener("change", position);
    viewport?.addEventListener("resize", position);
    viewport?.addEventListener("scroll", position);
    window.addEventListener("resize", position);

    const card = document.querySelector<HTMLElement>('[data-auto-ad-keep-clear="question-body"], .p3-quiz-hero + .selectable-content');
    // QuestionBody starts with a paragraph, code block or table. Skip the
    // optional law date and all nested original material and attribution.
    const question = card?.querySelector<HTMLElement>(
      ':scope > p:not(.text-muted-foreground), :scope > pre, :scope > div > table',
    ) ?? card;
    if (question) {
      const sticky = document.querySelector<HTMLElement>('[aria-label="クイズナビゲーション"]');
      window.scrollBy({ top: question.getBoundingClientRect().top - (sticky?.offsetHeight ?? 0) - 8, behavior: "instant" });
    }
    setCopilotPanelOpen(true);
    return () => {
      setCopilotPanelOpen(false);
      observer?.disconnect();
      desktop.removeEventListener("change", position);
      viewport?.removeEventListener("resize", position);
      viewport?.removeEventListener("scroll", position);
      window.removeEventListener("resize", position);
      document.body.classList.remove(...layout);
      nav?.classList.remove(...bar);
    };
  }, [active]);

  React.useLayoutEffect(() => {
    const panel = sheet.current;
    if (!active || !full || !panel) return;
    if (!panel.contains(document.activeElement)) {
      panel.querySelector<HTMLElement>(FOCUSABLE_SELECTOR)?.focus({ preventScroll: true });
    }
    const background = Array.from(document.body.children).filter(
      (node): node is HTMLElement => node instanceof HTMLElement && node !== panel && !node.inert,
    );
    for (const node of background) node.inert = true;
    return () => {
      for (const node of background) node.inert = false;
    };
  }, [active, full]);

  const handle = (
    <button
      type="button"
      aria-label={full ? "全画面を解除" : "全画面で表示"}
      className="study-focus absolute left-1/2 flex h-11 w-20 -translate-x-1/2 touch-none items-center justify-center rounded-xl min-[60rem]:hidden"
      onPointerDown={(event) => {
        if (!event.isPrimary) return;
        event.currentTarget.setPointerCapture(event.pointerId);
        dragStart.current = event.clientY;
        dragged.current = false;
      }}
      onPointerCancel={() => { dragStart.current = null; }}
      onPointerUp={(event) => {
        if (!event.isPrimary || dragStart.current === null) return;
        const delta = event.clientY - dragStart.current;
        dragStart.current = null;
        if (Math.abs(delta) < 32) return;
        dragged.current = true;
        if (delta > 0 && !full) onClose();
        else setFull(delta < 0);
      }}
      onClick={(event) => {
        if (!dragged.current || event.detail === 0) setFull(!full);
      }}
    >
      <span className="h-1.5 w-12 rounded-full bg-muted-foreground/60" />
    </button>
  );

  return createPortal(
    <section
      ref={sheet}
      data-copilot-sheet=""
      role={full ? "dialog" : "region"}
      aria-modal={full || undefined}
      aria-label="この問題についてAIに質問"
      hidden={!active}
      className={cn(
        "fixed right-0 z-50 w-full overflow-hidden border-hairline bg-card shadow-2xl print:hidden",
        compact && "flex flex-col",
        full ? cn(
          "bottom-(--keyboard) h-(--visible-height) pt-(--safe-top)",
          !compact && "pb-(--safe-bottom)",
        ) : cn(
          "bottom-[calc(var(--keyboard)+var(--bar))] max-h-[calc(var(--visible-height)-var(--bar))] rounded-t-2xl border-t",
          compact ? "min-h-[calc(var(--visible-height)*0.6)]" : "h-[min(calc(var(--visible-height)*0.6),calc(var(--visible-height)-var(--bar)-5rem))]",
        ),
        "min-[60rem]:bottom-(--keyboard) min-[60rem]:h-(--visible-height) min-[60rem]:max-h-none min-[60rem]:w-(--copilot-width) min-[60rem]:rounded-none min-[60rem]:border-t-0 min-[60rem]:border-l min-[60rem]:shadow-paper",
      )}
      onKeyDown={(event) => {
        if (!full || event.key !== "Tab") return;
        const focusables = Array.from(event.currentTarget.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR))
          .filter((element) => element.getClientRects().length > 0);
        const target = trapTabTarget(focusables, document.activeElement, event.shiftKey);
        if (target instanceof HTMLElement) {
          event.preventDefault();
          target.focus();
        }
      }}
      onTouchStart={(event) => event.stopPropagation()}
      onTouchEnd={(event) => event.stopPropagation()}
    >
      <CopilotPanel {...props} handle={handle} compact={compact} short={short && !full} onClose={onClose} />
    </section>,
    document.body,
  );
}

export function CopilotMobileSheet({
  question,
  selectedChoice,
  isCorrect,
  initialPrompt,
  defaultOpen = false,
}: Omit<Props, "className" | "onClose" | "headerRight"> & { defaultOpen?: boolean }) {
  const [open, setOpen] = React.useState(defaultOpen);
  const fabRef = React.useRef<HTMLButtonElement | null>(null);
  const dialogRef = React.useRef<HTMLDivElement | null>(null);
  const prevOpenRef = React.useRef(open);

  // Escape キーでシートを閉じる（キーボードユーザーの脱出経路）
  React.useEffect(() => {
    if (!open) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [open]);

  // シートを閉じたらトリガー(FAB)へフォーカスを戻す。シート内の入力を操作した
  // キーボード利用者が、閉じた後に document.body へ取り残されるのを防ぐ。
  React.useEffect(() => {
    if (prevOpenRef.current && !open) {
      fabRef.current?.focus({ preventScroll: true });
    }
    prevOpenRef.current = open;
  }, [open]);

  // 開いたらシート内へフォーカスを送り込む。FAB は open 中アンマウントされるため、
  // これが無いとキーボード利用者は document.body に取り残され、Tab で背後の
  // ページ内容に入り込んでしまう（aria-modal の前提が崩れる）。
  React.useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => {
      const first = dialogRef.current?.querySelector<HTMLElement>(FOCUSABLE_SELECTOR);
      first?.focus({ preventScroll: true });
    }, 0);
    return () => window.clearTimeout(t);
  }, [open]);

  // Tab フォーカスをシート内に閉じ込める（WCAG 2.4.3）。aria-modal だけでは
  // ブラウザは Tab を背後の DOM へ移してしまうため、端で巻き戻す。
  const onDialogKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "Tab" || !dialogRef.current) return;
    const focusables = Array.from(
      dialogRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
    ).filter((el) => el.offsetParent !== null || el === document.activeElement);
    const target = trapTabTarget(
      focusables,
      document.activeElement as HTMLElement | null,
      e.shiftKey,
    );
    if (target) {
      e.preventDefault();
      target.focus({ preventScroll: true });
    }
  };

  // Mirror the open state into the shared signal so the global AI quota
  // badge only shows while a copilot panel is actually open.
  React.useEffect(() => {
    if (!open) return;
    setCopilotPanelOpen(true);
    return () => setCopilotPanelOpen(false);
  }, [open]);

  return (
    <>
      {!open && (
        <button
          ref={fabRef}
          onClick={() => setOpen(true)}
          className="my-4 inline-flex min-h-11 items-center gap-2 rounded-full border border-primary/30 bg-card px-5 py-3 text-sm font-semibold text-primary hover:bg-primary-soft sm:hidden"
        >
          <MessageCircle className="h-4 w-4" />
          AIに聞く
        </button>
      )}
      {open && (
        <div
          ref={dialogRef}
          className="fixed inset-0 z-50 sm:hidden"
          role="dialog"
          aria-modal="true"
          aria-label="AI コパイロット"
          onKeyDown={onDialogKeyDown}
        >
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div className="absolute inset-x-0 bottom-0 top-12 flex min-h-0 flex-col overflow-hidden rounded-t-2xl bg-white shadow-2xl dark:bg-zinc-950">
            <button
              onClick={() => setOpen(false)}
              className="mx-auto mt-2 flex w-16 items-center justify-center rounded-full bg-zinc-300 py-1 dark:bg-zinc-700"
              aria-label="閉じる"
            >
              <ChevronDown className="h-3 w-3 text-zinc-600 dark:text-zinc-300" />
            </button>
            <CopilotPanel
              question={question}
              selectedChoice={selectedChoice}
              isCorrect={isCorrect}
              initialPrompt={initialPrompt}
              onClose={() => setOpen(false)}
              className="min-h-0 flex-1 rounded-t-2xl"
            />
          </div>
        </div>
      )}
    </>
  );
}

/**
 * PC variant of the AI copilot. Replaces the previous always-on right-rail
 * sidebar with a floating action button at the lower-right and a right-
 * docked slide-in panel — mirroring the mobile pattern so users keep the
 * problem at full width while reading and only open AI when they need it.
 */
export function CopilotDesktopFloating({
  question,
  selectedChoice,
  isCorrect,
  initialPrompt,
  headerRight,
  defaultOpen = false,
}: Omit<Props, "className" | "onClose"> & { defaultOpen?: boolean }) {
  const [open, setOpen] = React.useState(defaultOpen);
  const panelRef = React.useRef<HTMLDivElement | null>(null);
  const fabRef = React.useRef<HTMLButtonElement | null>(null);
  const prevOpenRef = React.useRef(open);

  React.useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Restore focus to the trigger when the panel closes. The open effect below
  // pushes focus into the panel; without this, closing (Escape / overlay /
  // 内部の閉じる) would strand keyboard users at the document body.
  React.useEffect(() => {
    if (prevOpenRef.current && !open) {
      fabRef.current?.focus({ preventScroll: true });
    }
    prevOpenRef.current = open;
  }, [open]);

  // When the panel opens, push focus into the first input (search box) so
  // the keyboard user lands somewhere useful inside the dialog.
  React.useEffect(() => {
    if (!open) return;
    const t = window.setTimeout(() => {
      const target =
        panelRef.current?.querySelector<HTMLElement>(
          "input[type='search'], textarea, input, [tabindex='0']",
        ) ?? panelRef.current;
      target?.focus({ preventScroll: true });
    }, 60);
    return () => window.clearTimeout(t);
  }, [open]);

  // Trap Tab focus inside the dialog (WCAG 2.4.3), mirroring the mobile sheet.
  // aria-modal alone does not stop the browser from tabbing into the page
  // behind the panel, so wrap at the edges. Focusables live inside panelRef
  // (the overlay is aria-hidden and not focusable).
  const onDialogKeyDown = (e: React.KeyboardEvent) => {
    if (e.key !== "Tab" || !panelRef.current) return;
    const focusables = Array.from(
      panelRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
    ).filter((el) => el.offsetParent !== null || el === document.activeElement);
    const target = trapTabTarget(
      focusables,
      document.activeElement as HTMLElement | null,
      e.shiftKey,
    );
    if (target) {
      e.preventDefault();
      target.focus({ preventScroll: true });
    }
  };

  // Mirror the open state into the shared signal so the global AI quota
  // badge only shows while a copilot panel is actually open.
  React.useEffect(() => {
    if (!open) return;
    setCopilotPanelOpen(true);
    return () => setCopilotPanelOpen(false);
  }, [open]);

  return (
    <>
      {!open && (
        <button
          ref={fabRef}
          type="button"
          onClick={() => setOpen(true)}
          aria-label="AI コパイロットを開く"
          aria-expanded={open}
          className="bottom-safe fixed right-6 z-40 hidden h-14 items-center gap-2 rounded-full bg-sky-600 pl-4 pr-5 text-sm font-semibold text-white shadow-xl transition hover:bg-sky-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-500 focus-visible:ring-offset-2 focus-visible:ring-offset-background sm:inline-flex"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          AIに聞く
        </button>
      )}
      {open && (
        <div
          className="fixed inset-0 z-50 hidden sm:block"
          role="dialog"
          aria-modal="true"
          aria-label="AI コパイロット"
          onKeyDown={onDialogKeyDown}
        >
          {/* Semi-transparent overlay so the underlying question stays readable. */}
          <div
            className="absolute inset-0 bg-zinc-900/30 backdrop-blur-[1px]"
            onClick={() => setOpen(false)}
            aria-hidden="true"
          />
          <div
            ref={panelRef}
            className="absolute inset-y-0 right-0 flex w-[min(420px,90vw)] flex-col bg-white shadow-2xl dark:bg-zinc-950"
          >
            <CopilotPanel
              question={question}
              selectedChoice={selectedChoice}
              isCorrect={isCorrect}
              initialPrompt={initialPrompt}
              onClose={() => setOpen(false)}
              headerRight={headerRight}
              className="h-full"
            />
          </div>
        </div>
      )}
    </>
  );
}
