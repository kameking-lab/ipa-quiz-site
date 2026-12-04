"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics/events";
import { studyAgeDays, studyReviewMilestones } from "@/lib/sharing/milestone-storage";
import { dailyReviewProgress, qualifiesForReview } from "@/lib/sharing/milestones";
import { jstDateString } from "@/lib/streak/core";
import { readStreak } from "@/lib/streak/storage";
import { readSettings } from "@/lib/storage/settings";
import { paceAttempts } from "@/lib/study-plan/client";
import { nativeClient } from "@/mobile/shared/contracts";

const REVIEW_DELAY_MS = 1500;
const MAX_RESULT_AGE_MS = 60_000;

export function StudyReviewAfterResult({ answered, correct, dailyAnswerAt }: {
  answered?: number; correct?: number; dailyAnswerAt?: number;
}) {
  useEffect(() => {
    if (!nativeClient() || !readSettings().recordHistory || (!answered && dailyAnswerAt === undefined)) return;
    const href = location.href;
    let active = true;
    const blocked = () => !active || href !== location.href || document.visibilityState !== "visible" ||
      /^\/(?:billing|auth|account|settings|me)(?:\/|$)/.test(location.pathname) ||
      !!document.querySelector("#native-settings, [data-native-banner-exclude], [role=dialog][data-state=open]");
    const timer = window.setTimeout(() => {
      if (blocked()) return;
      void import("@/mobile/src/study-review").then(async review => {
        if (blocked() || review.isStudyReviewQuiet()) return;
        const today = jstDateString();
        const daily = dailyReviewProgress(paceAttempts(), today);
        const at = dailyAnswerAt ?? daily.lastAt;
        if (at === undefined || Date.now() - at > MAX_RESULT_AGE_MS) return;
        const reason = qualifiesForReview({
          ageDays: studyAgeDays(today),
          daily,
          at,
          score: answered !== undefined && correct !== undefined ? { answered, correct } : undefined,
          paid: review.isStudyReviewPaid(),
          streak: readStreak().currentStreak,
          ...studyReviewMilestones(today),
        });
        if (reason && await review.requestStudyReview()) trackEvent({ name: "review_prompt", reason });
      }).catch(() => {});
    }, REVIEW_DELAY_MS);
    return () => { active = false; window.clearTimeout(timer); };
  }, [answered, correct, dailyAnswerAt]);
  return null;
}
