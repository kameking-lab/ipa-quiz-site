import { safeQuizReturn } from "@/lib/billing/quiz-return";
import { FREQUENCY_PUBLIC, requestedFrequentExam } from "@/lib/frequency/config";
import manifest from "@/data/frequency/manifest.json";
import { posthogCapture } from "@/lib/posthog";
import { trackEvent } from "./events";

export function trackFrequencyEvent(name: "frequency_ranking_viewed" | "frequent_mode_started", exam: string) {
  trackEvent({ name, exam });
  posthogCapture(name, { exam });
}

export function frequencyCheckoutSource(returnTo: unknown): "frequent" | undefined {
  if (!FREQUENCY_PUBLIC) return;
  const href = safeQuizReturn(returnTo);
  if (!href) return;
  const url = new URL(href, "https://quiz.invalid");
  const exam = requestedFrequentExam(url.searchParams);
  if (url.pathname === "/quiz" && url.searchParams.get("mode") === "frequent" && exam && manifest.some(entry => entry.exam === exam && entry.status === "passed" && entry.frequentMode)) return "frequent";
}
