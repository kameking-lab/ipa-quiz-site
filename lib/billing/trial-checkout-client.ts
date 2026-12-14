import { LS_KEYS } from "@/lib/storage/keys";
import type { LimitSource } from "./paywall";
import { planStartHref } from "./quiz-return";

const key = LS_KEYS.billingTrialCheckout;
const maxAge = 30 * 60 * 1000;

// A sign-in link can return in another tab. Use the same browser lock to save and consume the attempt.
export async function createTrialCheckoutHref(returnTo: string, source: LimitSource): Promise<string | null> {
  try {
    const href = planStartHref(returnTo, source, { intent: "trial", trialAttempt: crypto.randomUUID() });
    return await navigator.locks.request(key, () => {
      localStorage.setItem(key, JSON.stringify({ href, renewal: "monthly", expiresAt: Date.now() + maxAge }));
      return href;
    });
  } catch { return null; }
}

export async function consumeTrialCheckout(href: string, signal: AbortSignal): Promise<boolean> {
  try {
    return await navigator.locks.request(key, { signal }, () => {
      if (signal.aborted) return false;
      const attempt: { href?: unknown; renewal?: unknown; expiresAt?: unknown } | null = JSON.parse(localStorage.getItem(key) ?? "null");
      if (attempt?.href !== href) return false;
      localStorage.removeItem(key);
      const now = Date.now();
      return attempt.renewal === "monthly" && typeof attempt.expiresAt === "number" && attempt.expiresAt > now && attempt.expiresAt <= now + maxAge;
    });
  } catch { return false; }
}
