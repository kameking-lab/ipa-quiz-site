"use client";

import type { ReactNode } from "react";
import Link from "@/components/navigation/SiteLink";
import { posthogCapture } from "@/lib/posthog";
import type { ExamCode } from "@/lib/questions/types";

export function ExamStudyGuideLink({ exam, href, destination, children }: {
  exam: ExamCode;
  href: string;
  destination: "study" | "source";
  children: ReactNode;
}) {
  return (
    <Link
      href={href}
      prefetch={false}
      className="inline-flex min-h-11 items-center text-sm text-primary underline underline-offset-4"
      onClick={() => posthogCapture("exam_study_guide_link_clicked", { exam, href, destination })}
    >
      {children}
    </Link>
  );
}
