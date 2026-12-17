// クライアント側のアナリティクスイベント定義。
//
// CVR ファネルの主要ステップ:
//   pricing_view → checkout_started → checkout_completed
//                                   ↘ checkout_canceled
//   signin_started → signin_completed → checkout_started ...
//   subscription_canceled / payment_failed は Webhook 由来
//   （server-side は lib/analytics/server-events.ts へ）
//
// すべてのイベントは破壊的に投げない。track() が失敗しても黙殺する。

import { inject, track } from "@vercel/analytics";
import { nativeClient } from "@/mobile/shared/contracts";
import type { PaywallStep } from "@/lib/billing/paywall";
import type { StudyReviewReason } from "@/lib/sharing/milestones";

export type AnalyticsEvent =
  | { name: "share"; kind: "card" | "question" }
  | { name: "review_prompt"; reason: StudyReviewReason }
  | { name: "frequency_ranking_viewed" | "frequent_mode_started"; exam: string }
  | { name: "quiz_start"; exam: string; mode: string }
  | { name: "quiz_answer"; exam: string; correct: boolean; mode?: "frequent" }
  | { name: "quiz_complete"; exam: string; total: number; accuracy: number; mode?: "frequent" }
  | { name: "practice_limit_viewed"; exam?: string; mode: "frequent" }
  | { name: "copilot_send"; exam: string; premium: boolean; actionId?: string }
  | { name: "copilot_limit_reached"; remaining: 0 }
  | { name: "pricing_view"; source: "home" | "upsell" | "direct" }
  | { name: "email_signup"; source: "pricing" | "upsell-dialog" | "other"; plan?: string }
  | { name: "streak_milestone"; days: 3 | 7 | 14 | 30 | 100 }
  | { name: "exam_select"; exam: string }
  | { name: "question_figure_zoom_click"; exam: string; placement: "question_figure" | "exam_library" | "fp_practical" | "choice_figure" }
  | { name: "site_menu_open"; placement: "header" }
  | { name: "site_menu_link_click"; placement: "header"; destination: "search" | "study_record" }
  | { name: "billing_link_click"; placement: "header_menu" }
  | { name: "post_exam_qualification_click"; exam: string; nextExam: string; placement: "exam_top" | "home_plan" }
  | {
      name: "book_click";
      exam: string;
      bookId: string;
      retailer: "amazon" | "rakuten";
      placement: "recommended_books_page" | "quiz_inline_hint";
    }
  // ----- CVR funnel -----
  | { name: "practice_paywall"; step: PaywallStep; paywall_version: string; mode?: "frequent" }
  | { name: "signin_started"; provider: "google" | "github" | "apple" | "email"; source?: string; paywall_version?: string }
  | { name: "signin_completed"; provider: string; firstTime?: boolean }
  | {
      name: "checkout_started";
      plan: "premium" | "team" | "monthly";
      source: "pricing" | "upsell" | "account" | "frequent";
    }
  | { name: "checkout_completed"; plan: "premium" | "team" | "monthly"; sessionId?: string; source?: "frequent" }
  | { name: "checkout_canceled"; plan?: "premium" | "team"; source?: string }
  | { name: "billing_portal_opened"; plan: string };

let nativeMilestoneAnalytics = false;

export function trackEvent(event: AnalyticsEvent): void {
  if (typeof window === "undefined") return;
  const { name, ...rest } = event;
  try {
    if (nativeClient()) {
      if (name !== "share" && name !== "review_prompt") return;
      if (!nativeMilestoneAnalytics) {
        inject({
          disableAutoTrack: true,
          beforeSend: event => event.type === "event" ? { ...event, url: new URL("/", location.origin).href } : null,
        });
        nativeMilestoneAnalytics = true;
      }
    }
    track(name, rest as Record<string, string | number | boolean | null>);
  } catch {
    // analytics must never throw
  }
}
