"use client";

import type { MouseEvent, ReactNode } from "react";
import { posthogCapture } from "@/lib/posthog";

interface Props {
  variant: "qualification_top" | "exam_year" | "exam_topic" | "topic_tag" | "related_resources_open" | "kisho_study";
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
