import { nativePaywallEvent, PRACTICE_PAYWALL_VERSION, type PaywallStep } from "@/lib/billing/paywall";
import { captureActivity } from "./activity-client";
import { trackEvent } from "./events";

/** No question IDs, return URLs or answers are needed to group a paywall funnel. */
export function trackPaywall(step: PaywallStep, native = false, exam?: string | null, mode?: "frequent") {
  if (native) captureActivity(nativePaywallEvent(step), { exam });
  else trackEvent({ name: "practice_paywall", step, paywall_version: PRACTICE_PAYWALL_VERSION, ...(mode ? { mode } : {}) });
}
