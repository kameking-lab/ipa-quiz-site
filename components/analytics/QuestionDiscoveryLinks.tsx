"use client";

import type { MouseEvent, ReactNode } from "react";
import { posthogCapture } from "@/lib/posthog";

interface Props {
  variant: "qualification_top" | "exam_year" | "exam_topic" | "topic_tag" | "related_resources_collapsed" | "related_questions_inline" | "kisho_study";
  children: ReactNode;
  className?: string;
}

export function QuestionDiscoveryLinks({ variant, children, className }: Props) {
  function trackClick({ target }: MouseEvent<HTMLDivElement>) {
    if (!(target instanceof Element)) return;
    const href = target.closest("a[href]")?.getAttribute("href");
    if (!href) return;

    posthogCapture("question_discovery_link_clicked", {
      variant,
      destination: href.startsWith("/") ? href.split(/[?#]/, 1)[0] : "external",
    });
  }

  return <div className={className} onClickCapture={trackClick}>{children}</div>;
}

export function RelatedQuestionResources({ children }: { children: ReactNode }) {
  const variant = "related_resources_collapsed";

  return (
    <details className="my-6 border-y border-hairline print:hidden" onToggle={event => {
      if (event.target === event.currentTarget && event.currentTarget.open) {
        posthogCapture("question_discovery_resources_opened", { variant });
      }
    }}>
      <summary className="study-focus min-h-11 cursor-pointer py-3 font-semibold">関連資料（似た問題・分野・学習ガイド）</summary>
      <QuestionDiscoveryLinks variant={variant} className="space-y-5 pb-4 text-sm">{children}</QuestionDiscoveryLinks>
    </details>
  );
}
