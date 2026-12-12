/** Wrapper class of the part of a study page that the daily free quota can replace (client-safe). */
export const PAYWALLED_CLASS = "paywalled-question";
/** The same element as a CSS selector, declared in JSON-LD (isAccessibleForFree=false). */
export const PAYWALLED_SELECTOR = `.${PAYWALLED_CLASS}`;

/** Shared across the limit screen, sign-in and checkout analytics. */
export const PRACTICE_PAYWALL_VERSION = "trial_first_v1";
export const LIMIT_DEFAULT_PLAN = "monthly_trial";

const EXAM_FIRST_WITHIN_DAYS = 7;

export function planDisplayOrder(showExam: boolean, daysUntilExam?: number) {
  if (!showExam) return "monthly_only";
  return daysUntilExam !== undefined && daysUntilExam >= 0 && daysUntilExam <= EXAM_FIRST_WITHIN_DAYS ? "exam_first" : "monthly_first";
}

export type PlanDisplayOrder = ReturnType<typeof planDisplayOrder>;

export type LimitSource = "limit" | typeof PRACTICE_PAYWALL_VERSION;

/** A tab opened before rollout carries only from=limit. Keep its return path without attributing a new offer. */
export function readLimitSource(from: unknown, version: unknown): LimitSource | undefined {
  if (from !== "limit") return undefined;
  return version === PRACTICE_PAYWALL_VERSION ? PRACTICE_PAYWALL_VERSION : "limit";
}

// The native app uses first-party activity counts. Only these public action names are accepted.
export const PAYWALL_ACTIONS = [
  "upgrade", "tomorrow", "reminder", "show_qr", "hide_qr", "app_store",
  "billing_terms", "terms", "privacy", "feedback_signin", "feedback_toggle",
  "membership", "account_signin", "access_recheck", "feedback_submit", "feedback_recheck", "feedback_resume",
] as const;

export type PaywallStep = typeof PAYWALL_ACTIONS[number] | "view" | "checkout" | "checkout_click" | "signin";

export function nativePaywallEvent(action: PaywallStep) {
  return `native_paywall_${action}_${PRACTICE_PAYWALL_VERSION}` as const;
}
