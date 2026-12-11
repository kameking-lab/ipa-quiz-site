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
    if (url.origin !== "https://quiz.invalid" || url.hash) return null;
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
  return offerHref("/billing", href, source);
}

/** The plan button leads to checkout setup and carries the original study location. */
export function planStartHref(href: string, source?: LimitSource | boolean): string {
  return offerHref("/billing/start", href, source);
}

function offerHref(path: string, href: string, source?: LimitSource | boolean): string {
  const safe = safeQuizReturn(href);
  const params = new URLSearchParams();
  if (safe) params.set("returnTo", safe);
  if (source) params.set("from", "limit");
  if (typeof source === "string" && source !== "limit") params.set("paywall_version", source);
  return params.size ? `${path}?${params}` : path;
}
