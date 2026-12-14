"use client";

import type { ReactNode } from "react";
import { posthogCapture, type PostHogEventProps } from "@/lib/posthog";

export function TrackedDisclosure({ children, properties, className }: {
  children: ReactNode;
  properties: PostHogEventProps;
  className?: string;
}) {
  return <details className={className} onToggle={event => {
    if (event.currentTarget.open) posthogCapture("faq_expanded", properties);
  }}>{children}</details>;
}
