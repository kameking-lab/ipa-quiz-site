import { jstDateString } from "@/lib/streak/core";

// UI navigation only. Never authorizes practice or changes billing/history data.
const KEY = "ipa-quiz:billing-return:v1";
const RETURNED_LIMIT = KEY + ":returned-limit";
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

export function saveQuizReturn(store: Store, value: unknown, now = Date.now(), order?: string, fromLimit = false): boolean {
  const href = safeQuizReturn(value), target = key(order);
  if (!href || !target) return false;
  const limitDay = order && fromLimit ? jstDateString(new Date(now)) : undefined;
  try { store.setItem(target, JSON.stringify({ href, expiresAt: now + TTL, limitDay })); return true; } catch { return false; }
}

function storedReturn(store: Store, now: number, order?: string) {
  const target = key(order);
  if (!target) return null;
  try {
    const item = JSON.parse(store.getItem(target) ?? "null") as { href?: unknown; expiresAt?: unknown; limitDay?: unknown } | null;
    if (!item || typeof item.expiresAt !== "number" || !Number.isFinite(item.expiresAt) || item.expiresAt <= now || item.expiresAt > now + TTL) return null;
    const href = safeQuizReturn(item.href);
    return href ? { target, href, expiresAt: item.expiresAt, limitDay: item.limitDay } : null;
  } catch { return null; }
}

export function readQuizReturn(store: Store, now = Date.now(), order?: string): string | null {
  return storedReturn(store, now, order)?.href ?? null;
}

/** Match the server's order before consuming a same-tab, same-day limit return.
 * Keep the normal resume link intact on refresh. */
export function takeLimitReturn(store: Store, order: string, returnTo: unknown, now = Date.now()): string | null {
  const item = storedReturn(store, now, order);
  if (!item || item.limitDay !== jstDateString(new Date(now)) || item.href !== safeQuizReturn(returnTo)) return null;
  try {
    store.setItem(item.target, JSON.stringify({ href: item.href, expiresAt: item.expiresAt }));
    const path = new URL(item.href, "https://quiz.invalid").pathname;
    if (path === "/mock-exam" || path === "/review") {
      store.setItem(RETURNED_LIMIT, JSON.stringify({ order, day: item.limitDay }));
    }
    return item.href;
  } catch { return null; }
}

/** A paid return may cross midnight. Resume a review question, never a mock-exam limit. */
export function markPaidReviewReturn(store: Store, order: string, returnTo: string, now = Date.now()) {
  const href = safeQuizReturn(returnTo);
  if (!href) return;
  const url = new URL(href, "https://quiz.invalid");
  if (url.pathname !== "/review" || !url.searchParams.get("question")) return;
  if (saveQuizReturn(store, href, now, order)) {
    store.setItem(RETURNED_LIMIT, JSON.stringify({ order, day: jstDateString(new Date(now)) }));
  }
}

/** Only restore the first matching page after a verified checkout return. */
export function takeReturnedLimit(now = Date.now()): URL | null {
  try {
    const store = window.sessionStorage;
    const item = JSON.parse(store.getItem(RETURNED_LIMIT) ?? "null");
    if (!item) return null;
    store.removeItem(RETURNED_LIMIT);
    if (typeof item.order !== "string" || item.day !== jstDateString(new Date(now))) return null;
    const href = readQuizReturn(store, now, item.order);
    const current = new URL(window.location.href);
    return href === current.pathname + current.search ? current : null;
  } catch { return null; }
}

export function studyCheckoutHeading(href: string | null) {
  const safe = safeQuizReturn(href);
  if (!safe) return null;
  const target = new URL(safe, "https://quiz.invalid");
  return target.pathname === "/me" && target.searchParams.has("exam") ? "月額プランで今週の復習を始める" : null;
}

export function billingHref(href: string): string {
  const safe = safeQuizReturn(href);
  return safe ? `/billing?returnTo=${encodeURIComponent(safe)}` : "/billing";
}

/** The plan button leads to checkout setup and carries the original study location. */
export function planStartHref(href: string, fromLimit = false): string {
  const safe = safeQuizReturn(href);
  if (safe) return `/billing/start?returnTo=${encodeURIComponent(safe)}${fromLimit ? "&from=limit" : ""}`;
  return fromLimit ? "/billing/start?from=limit" : "/billing/start";
}
