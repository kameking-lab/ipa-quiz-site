import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { optionalBillingIdentity } from "@/lib/billing/runtime";
import { monthlyConfig, monthlySelected } from "@/lib/billing/subscription/config";
import { monthlyTerms } from "@/lib/billing/subscription/service";
import { readLimitSource } from "@/lib/billing/paywall";
import { billingHref, planStartHref, readCheckoutIntent, readTrialAttempt, safeQuizReturn } from "@/lib/billing/quiz-return";
import { AutoCheckout } from "./AutoCheckout";
import { jstDateString } from "@/lib/streak/core";
import { practiceExam } from "@/lib/billing/practice-exam";
import { firstCheckoutExamDate, publishedExamSessions } from "@/lib/billing/exam-end";
import { getExamSchedule } from "@/lib/study-plan/schedule-server";
import { examSignupState } from "@/lib/billing/subscription/exam-signups";
import { dayNumber } from "@/lib/study-plan/pace";

export const dynamic = "force-dynamic";
export const metadata: Metadata = { title: "使う期間を選ぶ", robots: { index: false, follow: false } };

/**
 * Continue the selected trial or collect the exam end preference after sign-in.
 */
export default async function StartCheckoutPage({ searchParams }: { searchParams: Promise<{
  returnTo?: string; from?: string; paywall_version?: string; intent?: string; trialAttempt?: string; examDate?: string;
}> }) {
  const params = await searchParams;
  const back = safeQuizReturn(params.returnTo);
  const limitSource = readLimitSource(params.from, params.paywall_version);
  const intent = readCheckoutIntent(params.intent);
  const trialAttempt = intent === "trial" ? readTrialAttempt(params.trialAttempt) : undefined;
  const examDate = intent === "exam" && typeof params.examDate === "string" && dayNumber(params.examDate) !== null ? params.examDate : undefined;
  const self = planStartHref(back ?? "", limitSource, { intent, trialAttempt, examDate });
  const fallback = billingHref(back ?? "", limitSource);
  let config: ReturnType<typeof monthlyConfig> | null = null;
  try { if (monthlySelected()) config = monthlyConfig(); } catch { /* Not on sale: /billing explains. */ }
  if (!config?.enabled) redirect(fallback);
  let userId: string | null = null, member = false, contract = false, trialDays = 0;
  let recoveredUrl: string | undefined;
  try {
    userId = await optionalBillingIdentity();
    if (userId) {
      const { service, provider } = (await import("@/lib/billing/subscription/runtime")).monthlyRuntime();
      recoveredUrl = (await service.recoverPendingCheckout(userId, provider))?.url;
      if (!recoveredUrl) {
        await service.recoverElapsedExamEnds(userId, provider);
        const state = await service.status(userId);
        member = state.entitled;
        contract = !!state.subscription && !["canceled", "incomplete_expired"].includes(state.subscription.status);
        trialDays = state.trialDays;
      }
    }
  } catch { redirect(fallback); }
  if (!userId) redirect(`/auth/signin?callbackUrl=${encodeURIComponent(self)}`);
  if (recoveredUrl) redirect(recoveredUrl);
  if (member) redirect(back ?? "/billing");
  if (contract) redirect(fallback);
  const target = back ? new URL(back, config.origin) : null;
  const question = limitSource && (target?.pathname === "/quiz" || target?.pathname === "/review") ? target.searchParams.get("question") : null;
  const examCode = target?.pathname.startsWith("/q/") ? target.pathname.split("/")[2] : target?.searchParams.get("exam");
  const exam = practiceExam(question, examCode);
  const now = new Date();
  const firstExamDate = firstCheckoutExamDate(now, config.examFullMonth);
  const examSignupsOpen = await examSignupState(config) === "open";
  const officialDates = !limitSource && intent !== "trial" && examSignupsOpen && exam
    ? publishedExamSessions((await getExamSchedule(exam)).sessions, firstExamDate, exam)
    : undefined;
  return <AutoCheckout key={self} terms={monthlyTerms(config)} returnTo={back} fallback={fallback} today={jstDateString(now)}
    firstExamDate={firstExamDate} trialDays={trialDays} exam={exam} officialDates={officialDates} quotedAt={now.toISOString()}
    examFullMonth={config.examFullMonth} examSignupsOpen={examSignupsOpen} testMode={config.mode === "stripe-test"} limitSource={limitSource}
    intent={intent} trialCheckoutHref={trialAttempt ? self : undefined} initialExamDate={examDate} />;
}
