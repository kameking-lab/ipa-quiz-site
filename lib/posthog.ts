// PostHog 軽量ラッパー。
//
// NEXT_PUBLIC_POSTHOG_KEY が未設定の環境では完全 no-op で動作し、
// 開発・テスト・OSS フォーク先でも追加コストゼロで安全に走らせられる。
//
// 使い方:
//   import { posthogCapture } from "@/lib/posthog";
//   posthogCapture("question_answered", { exam: "ap", correct: true });
//
// プロバイダ初期化はクライアント側 PostHogProvider で行う。

import { PRACTICE_PAYWALL_VERSION } from "@/lib/billing/paywall";
import type { PostHog } from "posthog-js";
import { sendConversion } from "@/lib/billing/conversion-client";
import { captureActivity } from "@/lib/analytics/activity-client";
import { hasReferralStage, markReferralStage, currentReferral, referralProps } from "@/lib/analytics/referral";
import { reportStudyAnswer } from "@/lib/study-presence-client";

const POSTHOG_KEY = process.env.NEXT_PUBLIC_POSTHOG_KEY;
const POSTHOG_HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST ?? "https://us.i.posthog.com";

export const isPostHogConfigured = Boolean(POSTHOG_KEY);

export const POSTHOG_CONFIG = {
  key: POSTHOG_KEY,
  host: POSTHOG_HOST,
} as const;

// 主要イベント名は型で固める（タイポ防止）。
// Vercel Analytics 既存イベント (lib/analytics/events.ts) とは独立に
// PostHog 単体でも分析できるよう、ファネル別の名称を素直に揃える。
export type PostHogEventName =
  | "frequency_ranking_viewed"
  | "frequent_mode_started"
  | "practice_limit_viewed"
  | "practice_feedback_submitted"
  | "practice_feedback_bonus_used"
  | "practice_feedback_customer_confirmation_viewed"
  | "page_view"
  | "referral_landed"
  | "referral_practice_clicked"
  | "practice_free_limit_reached"
  | "practice_upgrade_clicked"
  | "study_listening_started"
  | "study_listening_upgrade_clicked"
  | "checkout_plan_viewed"
  | "checkout_started"
  | "checkout_completed"
  | "question_page_viewed"
  | "question_weak_mark_changed"
  | "question_discovery_link_clicked"
  | "question_discovery_resources_opened"
  | "written_example_opened"
  | "checkout_canceled"
  | "question_answered"
  | "explanation_continuation_clicked"
  | "explanation_continuation_reached"
  | "ai_query_sent"
  | "feedback_submitted"
  | "quiz_started"
  | "quiz_completed"
  | "exam_study_guide_link_clicked"
  | "faq_expanded"
  | "blog_viewed"
  | "blog_practice_answered"
  | "blog_practice_continued"
  | "blog_article_scrolled"
  | "essay_viewed"
  | "essay_industry_switched"
  | "stats_viewed"
  | "copilot_response_received"
  | "copilot_response_stopped"
  | "copilot_citation_clicked"
  | "copilot_citation_detail_opened"
  | "copilot_citation_full_opened"
  | "copilot_related_question_clicked"
  | "copilot_question_example_clicked"
  | "contact_form_submitted"
  | "book_click"
  | "exam_library_answered"
  | "exam_library_ai_query"
  | "referrer_with_utm";

export type PostHogEventProps = Record<string, string | number | boolean | null | undefined>;

let posthogClient: PostHog | null = null;
const pending: { name: PostHogEventName; props?: PostHogEventProps }[] = [];
const landed = new Set<string>();
const deliveredStages = new Set<string>();

type CheckoutName = "checkout_started" | "checkout_completed" | "checkout_canceled";
interface CheckoutEvent {
  name: CheckoutName;
  order: string;
  props: PostHogEventProps;
  at: number;
}

const checkoutKey = "kakomon:pending-checkout-events:v1";
const checkoutTTL = 24 * 60 * 60 * 1000;

// Only the checkout fields below may be replayed. Never pass the local order
// key or arbitrary sessionStorage contents to capture().
function checkoutProps(props: PostHogEventProps): PostHogEventProps {
  const result: PostHogEventProps = { plan: props.plan === "monthly" ? "monthly" : "pass", test_mode: props.test_mode === true };
  if (props.source === "plan_button" || props.source === "trial_auto" || props.source === "frequent") result.source = props.source;
  if (props.checkout_trigger === "plan_button" || props.checkout_trigger === "trial_auto") result.checkout_trigger = props.checkout_trigger;
  if (props.platform === "web") result.platform = "web";
  if (props.paywall_version === PRACTICE_PAYWALL_VERSION) result.paywall_version = props.paywall_version;
  if (props.default_plan === "exam" || props.default_plan === null) result.default_plan = props.default_plan;
  if (props.selected_renewal === "monthly" || props.selected_renewal === "exam") result.selected_renewal = props.selected_renewal;
  if (typeof props.from_limit === "boolean") result.from_limit = props.from_limit;
  if (props.renewal === "monthly" || props.renewal === "exam") result.renewal = props.renewal;
  return result;
}

function readCheckouts(): CheckoutEvent[] {
  try {
    const items = JSON.parse(sessionStorage.getItem(checkoutKey) ?? "[]");
    if (!Array.isArray(items)) return [];
    return items.slice(-10).filter(item => item && typeof item.order === "string" && item.props &&
      ["checkout_started", "checkout_completed", "checkout_canceled"].includes(item.name) &&
      item.at <= Date.now() && Date.now() - item.at < checkoutTTL);
  } catch { return []; }
}

function writeCheckouts(items: CheckoutEvent[]) {
  try {
    if (items.length) sessionStorage.setItem(checkoutKey, JSON.stringify(items.slice(-10)));
    else sessionStorage.removeItem(checkoutKey);
  } catch { /* Storage can be disabled. Navigation must still work. */ }
}

function deliverCheckout(event: CheckoutEvent, replay = false): boolean {
  const key = `order:${event.order}`;
  if (hasReferralStage(key, event.name)) return true;
  if (!posthogClient) return false;
  try {
    const accepted = posthogClient.capture(event.name, { ...referralProps(), ...checkoutProps(event.props) },
      { send_instantly: true, transport: "sendBeacon", ...(replay ? { timestamp: new Date(event.at) } : {}) });
    if (!accepted) return false;
    markReferralStage(key, event.name);
    return true;
  } catch { return false; }
}

function deliver(name: PostHogEventName, props?: PostHogEventProps): void {
  if (!posthogClient) {
    if (isPostHogConfigured && pending.length < 100) pending.push({ name, props });
    return;
  }
  // An untagged visitor can also cross several documents (/quiz, /q and the
  // Checkout return). Mark the quota window only after the SDK accepts it.
  const referralId = typeof props?.referral_id === "string" ? props.referral_id
    : name === "practice_free_limit_reached" ? "direct" : null;
  const stage = name === "referral_landed" ? "landed"
    : name === "practice_free_limit_reached" ? `free_limit:${props?.reset_at ?? "unknown"}`
    : name === "checkout_completed" ? "checkout_completed" : null;
  const key = referralId && stage ? `${referralId}:${stage}` : null;
  if (key && (deliveredStages.has(key) || hasReferralStage(referralId!, stage!))) return;
  try {
    if (name === "checkout_started" || name === "checkout_canceled" || name === "checkout_completed") {
      // These events can immediately precede a full-document navigation.
      posthogClient.capture(name, props, { send_instantly: true, transport: "sendBeacon" });
    } else posthogClient.capture(name, props);
    if (key) {
      deliveredStages.add(key);
      markReferralStage(referralId!, stage!);
    }
  } catch {
    if (name === "referral_landed" && referralId) landed.delete(referralId);
    // A later milestone may retry its landing; analytics never blocks UI.
  }
}

export function setPostHogClient(client: PostHog | null): void {
  posthogClient = client;
  if (!client) return;
  const checkouts = readCheckouts();
  if (checkouts.length) writeCheckouts(checkouts.filter(event => !deliverCheckout(event, true)));
  for (const event of pending.splice(0)) deliver(event.name, event.props);
}

export function getPostHogClient(): PostHog | null {
  return posthogClient;
}

/** Configured clients buffer hydration events until the lazy SDK is ready. */
export function posthogCapture(name: PostHogEventName, props?: PostHogEventProps, localOrder?: string): void {
  if (name === "question_answered" || name === "blog_practice_answered") {
    if (typeof props?.exam === "string") reportStudyAnswer(props.exam);
    sendConversion("guest_answered");
  }
  // Page views have an independent root tracker, so SDK readiness cannot lose or double them.
  if (name !== "page_view") captureActivity(name, props);
  if (!posthogClient && !isPostHogConfigured) return;
  try {
    const referral = currentReferral();
    const attribution = referralProps();
    if (referral && !landed.has(referral.referral_id)) {
      landed.add(referral.referral_id);
      deliver("referral_landed", attribution);
    }
    if (localOrder && (name === "checkout_started" || name === "checkout_completed" || name === "checkout_canceled")) {
      const event: CheckoutEvent = { name, order: localOrder, props: checkoutProps(props ?? {}), at: Date.now() };
      if (!deliverCheckout(event)) {
        const others = readCheckouts().filter(item => item.order !== localOrder || item.name !== name);
        writeCheckouts([...others, event]);
      }
      return;
    }
    deliver(name, referral ? { ...attribution, ...props } : props);
  } catch {
    // analytics は決して例外で UI を壊さない
  }
}
