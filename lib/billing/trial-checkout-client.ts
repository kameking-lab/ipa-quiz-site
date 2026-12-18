import { LS_KEYS } from "@/lib/storage/keys";
import type { LimitSource } from "./paywall";
import { planStartHref } from "./quiz-return";

const key = LS_KEYS.billingTrialCheckout;
const maxAge = 30 * 60 * 1000;

/** Why a returning sign-in did not open the trial checkout by itself (practice_paywall handoff reason). */
export type TrialHandoffReason = "no_attempt" | "mismatch" | "expired" | "storage_error";
export type TrialHandoff = { ok: true; locks: boolean } | { ok: false; locks: boolean; reason: TrialHandoffReason };

function hasLocks() {
  return typeof navigator !== "undefined" && !!navigator.locks && typeof navigator.locks.request === "function";
}

// A sign-in link can return in another tab. Use the same browser lock to save and consume the attempt.
// Browsers without Web Locks still save the attempt: a duplicate tab can only reach the same checkout.
function withLock<T>(callback: () => T, signal?: AbortSignal): Promise<T> {
  if (!hasLocks()) return Promise.resolve().then(callback);
  return navigator.locks.request(key, signal ? { signal } : {}, callback) as Promise<T>;
}

export async function createTrialCheckoutHref(returnTo: string, source: LimitSource): Promise<string | null> {
  try {
    const href = planStartHref(returnTo, source, { intent: "trial", trialAttempt: crypto.randomUUID() });
    return await withLock(() => {
      localStorage.setItem(key, JSON.stringify({ href, renewal: "monthly", expiresAt: Date.now() + maxAge }));
      return href;
    });
  } catch { return null; }
}

export async function consumeTrialCheckout(href: string, signal: AbortSignal): Promise<TrialHandoff> {
  const locks = hasLocks();
  try {
    return await withLock((): TrialHandoff => {
      if (signal.aborted) return { ok: false, locks, reason: "storage_error" };
      const attempt: { href?: unknown; renewal?: unknown; expiresAt?: unknown } | null = JSON.parse(localStorage.getItem(key) ?? "null");
      if (attempt?.href !== href) return { ok: false, locks, reason: "mismatch" };
      localStorage.removeItem(key);
      const now = Date.now();
      const valid = attempt.renewal === "monthly" && typeof attempt.expiresAt === "number" && attempt.expiresAt > now && attempt.expiresAt <= now + maxAge;
      return valid ? { ok: true, locks } : { ok: false, locks, reason: "expired" };
    }, signal);
  } catch { return { ok: false, locks, reason: "storage_error" }; }
}
