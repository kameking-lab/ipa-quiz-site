import type { LimitSource } from "./paywall";

// UI navigation only. Never authorizes practice or changes billing/history data.
const KEY = "ipa-quiz:billing-return:v1";
const TTL = 48 * 60 * 60 * 1000;
type Store = Pick<Storage, "getItem" | "setItem">;

/**
 * A local page to return to after purchase: a continuous-quiz position
 * (/quiz?…&question=…) or any other study page such as /q/… . Billing, sign-in
 * and API paths are never return targets (no loops, no open redirect).
 */
export function safeQuizReturn(value: unknown): string | null {
  if (typeof value !== "string" || value.length > 8192 || !value.startsWith("/") || value.startsWith("//") || /[\\\u0000- ]/.test(value)) return null;
  try {
    const url = new URL(value, "https://quiz.invalid");
    if (url.origin !== "https://quiz.invalid" || url.pathname.startsWith("//") || url.hash) return null;
    if (/^\/(billing|auth|api)(\/|$)/.test(url.pathname)) return null;
    if (url.pathname === "/quiz" && !url.searchParams.get("question")) return null;
    return url.pathname + url.search;
  } catch { return null; }
}

function key(order?: string): string | null {
  if (order === undefined) return KEY;
  return /^[a-zA-Z0-9_-]{1,160}$/.test(order) ? `${KEY}:order:${order}` : null;
}

export function saveQuizReturn(store: Store, value: unknown, now = Date.now(), order?: string): boolean {
  const href = safeQuizReturn(value), target = key(order);
  if (!href || !target) return false;
  try { store.setItem(target, JSON.stringify({ href, expiresAt: now + TTL })); return true; } catch { return false; }
}

export function readQuizReturn(store: Store, now = Date.now(), order?: string): string | null {
  const target = key(order);
  if (!target) return null;
  try {
    const item = JSON.parse(store.getItem(target) ?? "null");
    if (!item || !Number.isFinite(item.expiresAt) || item.expiresAt <= now || item.expiresAt > now + TTL) return null;
    return safeQuizReturn(item.href);
  } catch { return null; }
}

export function studyCheckoutHeading(href: string | null) {
  const safe = safeQuizReturn(href);
  if (!safe) return null;
  const target = new URL(safe, "https://quiz.invalid");
  return target.pathname === "/me" && target.searchParams.has("exam") ? "月額プランで今週の復習を始める" : null;
}

export function billingHref(href: string, source?: LimitSource): string {
  const params = offerParams(href, source);
  return params.size ? `/billing?${params}` : "/billing";
}

export type CheckoutIntent = "trial" | "exam" | "monthly";

export function readCheckoutIntent(value: unknown): CheckoutIntent | undefined {
  return value === "trial" || value === "exam" || value === "monthly" ? value : undefined;
}

export function readTrialAttempt(value: unknown): string | undefined {
  return typeof value === "string" && /^[a-f0-9]{8}-[a-f0-9]{4}-4[a-f0-9]{3}-[89ab][a-f0-9]{3}-[a-f0-9]{12}$/.test(value) ? value : undefined;
}

/** Carry the original study location through plan selection or a direct trial signup. */
export function planStartHref(href: string, source?: LimitSource | boolean, selection?: {
  intent?: CheckoutIntent; trialAttempt?: string; examDate?: string | null;
}): string {
  const params = offerParams(href, source);
  if (selection?.intent) params.set("intent", selection.intent);
  if (selection?.intent === "trial" && selection.trialAttempt) params.set("trialAttempt", selection.trialAttempt);
  if (selection?.intent === "exam" && selection.examDate) params.set("examDate", selection.examDate);
  return params.size ? `/billing/start?${params}` : "/billing/start";
}

function offerParams(href: string, source?: LimitSource | boolean): URLSearchParams {
  const safe = safeQuizReturn(href);
  const params = new URLSearchParams();
  if (safe) params.set("returnTo", safe);
  if (source) params.set("from", "limit");
  if (typeof source === "string" && source !== "limit") params.set("paywall_version", source);
  return params;
}
