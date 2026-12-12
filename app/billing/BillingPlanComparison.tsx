"use client";

import { useEffect, useRef, useState } from "react";
import { PlanComparison } from "@/components/billing/MonthlyOffer";
import { useJapanDate } from "@/hooks/useJapanDate";
import { trackEvent } from "@/lib/analytics/events";
import { checkoutReturnPlan, confirmedPlanDate, fetchExamSessions, readCheckoutExamPlan } from "@/lib/billing/exam-end-client";
import { planDisplayOrder } from "@/lib/billing/paywall";
import { paywallCountdown } from "@/lib/billing/paywall-countdown";
import { dateCountdown } from "@/lib/study-plan/countdown";
import { nativeClient } from "@/mobile/shared/contracts";

export function BillingPlanComparison({ exam, returnTo, fromLimit, showExam, showTrial, today }: {
  exam?: string; returnTo?: string; fromLimit?: boolean; showExam: boolean; showTrial: boolean; today: string;
}) {
  const currentDay = useJapanDate() ?? today;
  const [examDate, setExamDate] = useState<string | null>();
  const measured = useRef(false);
  useEffect(() => {
    if (!showExam || nativeClient() || document.documentElement.classList.contains("native-app")) return;
    const returnPlan = checkoutReturnPlan(returnTo);
    if (returnPlan !== undefined) {
      setExamDate(confirmedPlanDate(returnPlan, currentDay));
      return;
    }
    const plan = readCheckoutExamPlan(currentDay, exam);
    if (plan?.examDate) {
      setExamDate(plan.examDate);
      return;
    }
    const official = paywallCountdown(exam, currentDay);
    setExamDate(official?.date ?? null);
    if (official || !exam) return;
    const controller = new AbortController();
    void fetchExamSessions(exam, controller.signal).then(sessions => {
      if (!controller.signal.aborted) setExamDate(paywallCountdown(exam, currentDay, null, sessions)?.date ?? null);
    });
    return () => controller.abort();
  }, [currentDay, exam, returnTo, showExam]);

  const order = planDisplayOrder(showExam, dateCountdown(examDate, currentDay)?.days);
  useEffect(() => {
    if (measured.current || (showExam && examDate === undefined) || nativeClient() || document.documentElement.classList.contains("native-app")) return;
    // The impression describes the first order shown, even if a public schedule arrives later.
    measured.current = true;
    trackEvent({ name: "pricing_view", source: fromLimit ? "upsell" : "direct", plan_order: order });
  }, [examDate, fromLimit, order, showExam]);
  return <PlanComparison trial={showTrial ? "available" : "unavailable"} order={order} />;
}
