"use client";

import { createContext, useContext, type MouseEvent } from "react";
import { ArrowRight } from "lucide-react";
import { QuestionDiscoveryLinks } from "@/components/analytics/QuestionDiscoveryLinks";
import { OfflineStudyLink } from "@/components/offline/RememberOfflineQuestion";
import Link from "@/components/navigation/SiteLink";
import { Button, buttonVariants } from "@/components/ui/button";
import { trackExplanationContinuation } from "@/lib/analytics/explanation-continuation";
import type { PracticeAccess } from "@/lib/billing/practice-contract";
import type { TopicContinuation } from "@/lib/questions/question-topic-practice";
import { cn } from "@/lib/utils";

export const ExplanationAccess = createContext<PracticeAccess | null>(null);

export interface ExplanationDestinations {
  nextHref: string;
  nextQuestionId?: string;
  topic?: TopicContinuation;
  relatedQuestions?: ReadonlyArray<{ href: string; label: string; excerpt: string }>;
}

function isSameTab(event: MouseEvent<HTMLAnchorElement>) {
  return !event.defaultPrevented && !event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey;
}

export function FixedQuestionNextLink({
  children, className, exam, questionId, nextHref, nextQuestionId,
}: React.PropsWithChildren<{
  className: string; exam: string; questionId: string; nextHref: string; nextQuestionId?: string;
}>) {
  return <OfflineStudyLink href={nextHref} className={className} onClick={event => {
    const answered = !!event.currentTarget.closest("main")?.querySelector('[data-question-answered="true"]');
    trackExplanationContinuation({
      action: nextQuestionId ? "next_question" : "paper_index", variant: "fixed_navigation",
      exam, questionId, answered, destination: nextHref, nextQuestionId,
    }, isSameTab(event));
  }}>{children}</OfflineStudyLink>;
}

export function ExplanationContinuation({
  destinations, topic = destinations?.topic, questionId, exam, answered = false, onNavigate, onNext, nextLabel, navigation,
}: {
  destinations?: ExplanationDestinations;
  topic?: TopicContinuation;
  questionId: string;
  exam: string;
  answered?: boolean;
  onNavigate?: () => void;
  onNext?: () => void;
  nextLabel?: string;
  navigation?: React.ReactNode;
}) {
  const access = useContext(ExplanationAccess);
  const remaining = access?.kind === "guest" || access?.kind === "trial" ? access.remaining : null;
  const { nextHref, nextQuestionId } = destinations ?? {};
  const buttonClass = "w-full whitespace-normal px-4 py-3 text-center";
  const measurement = { exam, questionId, answered, variant: "explanation_footer" } as const;

  return (
    <nav aria-label="解説のあとに学ぶ" className="mt-4 space-y-2 print:hidden">
      <p className="min-h-5 text-sm text-muted-foreground" aria-live="polite">
        {remaining !== null && (access?.feedbackBonus ? `今日あと${remaining}問無料（追加枠）` : `今日あと${remaining}問無料`)}
      </p>
      <div className={cn("grid gap-2", topic && !navigation && "sm:grid-cols-2")}>
        {navigation || (nextHref ? (
          <OfflineStudyLink href={nextHref}
            className={cn(buttonVariants({ size: "xl" }), buttonClass)}
            onClick={event => trackExplanationContinuation({
              ...measurement, action: nextQuestionId ? "next_question" : "paper_index", destination: nextHref, nextQuestionId,
            }, isSameTab(event))}
            onNavigate={onNavigate}>
            {nextQuestionId ? "次の問題へ" : "年度の問題一覧へ戻る"}<ArrowRight aria-hidden="true" className="size-4 shrink-0" />
          </OfflineStudyLink>
        ) : (
          <Button size="xl" onClick={onNext} className={buttonClass}>
            {nextLabel}<ArrowRight aria-hidden="true" className="size-4 shrink-0" />
          </Button>
        ))}
        {topic && (
          <Link href={topic.href} prefetch={false}
            className={cn(buttonVariants({ variant: "outline", size: "xl" }), buttonClass)}
            onClick={event => trackExplanationContinuation({
              ...measurement, action: topic.questionId ? "continue_topic" : topic.annualIndex ? "paper_index" : "topic_index",
              destination: topic.href, nextQuestionId: topic.questionId,
            }, isSameTab(event))}
            onNavigate={onNavigate}>
            {topic.questionId ? "この分野を続けて解く" : topic.annualIndex ? "年度別演習の一覧を見る" : "分野の一覧を見る"}
          </Link>
        )}
      </div>
      {!!destinations?.relatedQuestions?.length && (
        <QuestionDiscoveryLinks variant="related_questions_inline">
          <p aria-hidden="true" className="text-xs font-semibold leading-6">関連する問題</p>
          <ul aria-label="関連する問題" className="text-sm">
            {destinations.relatedQuestions.map(({ href, label, excerpt }) => (
              <li key={href}>
                <Link href={href} prefetch={false} className="flex min-w-0 gap-2 leading-6 underline underline-offset-4">
                  <span className="shrink-0 whitespace-nowrap">{label}</span>{" "}
                  <span className="min-w-0 truncate">{excerpt}</span>
                </Link>
              </li>
            ))}
          </ul>
        </QuestionDiscoveryLinks>
      )}
    </nav>
  );
}
