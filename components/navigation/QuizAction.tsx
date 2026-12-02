"use client";

import { useRouter } from "next/navigation";
import type { ReactNode } from "react";

/** A practice session is started by a user action, including on the native router. */
export function QuizAction({ href, className, children }: { href: string; className: string; children: ReactNode }) {
  const router = useRouter();
  return <button type="button" className={className} onClick={() => router.push(href)}>{children}</button>;
}
