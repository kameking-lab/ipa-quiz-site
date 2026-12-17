import { trackDailyFunnel } from "@/lib/analytics/daily-funnel-client";
import { posthogCapture } from "@/lib/posthog";
import { recordExam } from "@/lib/me/records";
import type { Question } from "@/lib/questions/types";
import type { PracticeAccess } from "./practice-contract";
import { nativeClient, NATIVE_HEADER } from "@/mobile/shared/contracts";
import { shuffleChoices } from "@/lib/questions/filter";

const LOCK_NAME = "kakomon-ai:practice-cookie:v1";
const REQUEST_TIMEOUT_MS = 20_000;
let requestQueue: Promise<void> = Promise.resolve();

export class PracticeRequestError extends Error {
  constructor(public readonly code: string, public readonly access: PracticeAccess | null) {
    super(code);
    this.name = "PracticeRequestError";
  }
}

function aborted() {
  return new DOMException("The question request was cancelled.", "AbortError");
}

function readAccess(value: unknown): PracticeAccess | null {
  if (!value || typeof value !== "object") return null;
  const access = value as Record<string, unknown>;
  if (!["free", "sample", "trial", "pass", "guest", "unavailable"].includes(String(access.kind)) ||
      !Number.isInteger(access.freeDaily) || (access.freeDaily as number) < 0 ||
      (access.remaining !== null && (!Number.isInteger(access.remaining) || (access.remaining as number) < 0)) ||
      typeof access.resetAt !== "string" || !Number.isFinite(Date.parse(access.resetAt)) ||
      (access.retryAfter !== null && (typeof access.retryAfter !== "number" || !Number.isFinite(access.retryAfter) || access.retryAfter < 0))) return null;
  return value as PracticeAccess;
}

// One milestone per quota window across players, including a direct visit to
// an already blocked question. Never derive a limit from a generic 429.
let reportedReset: string | undefined;
export function reportPracticeLimit(raw: unknown, reason: "denied" | "last_free_question", questionId?: string, mode?: "frequent") {
  const access = readAccess(raw);
  if (!access || (access.kind !== "guest" && access.kind !== "trial") ||
      access.remaining !== 0 || access.feedbackBonus || access.resetAt === reportedReset) return;
  reportedReset = access.resetAt;
  posthogCapture("practice_free_limit_reached", {
    exam: questionId ? recordExam(questionId) : undefined, free_daily: access.freeDaily, reset_at: access.resetAt, reason, ...(mode ? { mode } : {}),
  });
}

async function postQuestion(id: string, shuffle: boolean, paper?: string, hash?:string) {
  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
  try {
    const response = await fetch("/api/billing/question", {
      method: "POST", cache: "no-store", credentials: "same-origin",
      headers: { "Content-Type": "application/json", ...(nativeClient() ? { [NATIVE_HEADER]: "ios" } : {}), ...(paper ? { "X-Kakomon-Paper": paper } : {}),...(hash?{"X-Kakomon-Question-Hash":hash}:{}) },
      body: JSON.stringify({ id, shuffle }), signal: controller.signal,
    });
    const body: unknown = await response.json();
    const payload = body && typeof body === "object" ? body as Record<string, unknown> : {};
    return { response, payload, access: readAccess(payload.access) };
  } catch {
    throw new PracticeRequestError("billing_unavailable", null);
  } finally {
    clearTimeout(timeout);
  }
}

async function performRequest(id: string, shuffle: boolean, signal?: AbortSignal, paper?: string, mode?: "frequent") {
  if (signal?.aborted) throw aborted();
  let cached:Question|null=null,hash:string|undefined;
  if(nativeClient()&&!paper) {
    try {
      const {downloads,hex}=await import("@/mobile/src/downloads");cached=await downloads.findQuestion(id);
      if(cached)hash=hex(await crypto.subtle.digest("SHA-256",new TextEncoder().encode(JSON.stringify(cached))));
    }catch{/* Free users and expired caches always use the server response. */}
  }
  let result = await postQuestion(id, shuffle, paper,hash);
  if (signal?.aborted) throw aborted();
  // The first 428 only establishes the HttpOnly cookie; it grants no question.
  if (result.response.status === 428 && result.payload.error === "guest_cookie_required") {
    result = await postQuestion(id, shuffle, paper,hash);
    if (signal?.aborted) throw aborted();
  }
  const { response, payload, access } = result;
  if ((access?.kind === "guest" || access?.kind === "trial") && access.remaining === 0 &&
      (response.ok || payload.error === "daily_limit")) void trackDailyFunnel("free_limit_reached");
  if (!response.ok) {
    if (payload.error === "daily_limit") reportPracticeLimit(access, "denied", id, mode);
    throw new PracticeRequestError(typeof payload.error === "string" ? payload.error : "billing_unavailable", access);
  }
  if (!access || !payload.question || typeof payload.question !== "object" ||
      typeof (payload.question as Record<string, unknown>).id !== "string") {
    throw new PracticeRequestError("billing_unavailable", access);
  }
  if (payload.cached === true && (!cached || !hash)) throw new PracticeRequestError("cache_unavailable", access);
  reportPracticeLimit(access, "last_free_question", id, mode);
  if (payload.cached === true && cached) {
    const { frequency } = payload.question as Pick<Question, "frequency">;
    const question = frequency ? { ...cached, frequency } : cached;
    return { question: shuffle ? shuffleChoices(question) : question, access };
  }
  return { question: payload.question as Question, access };
}

/**
 * Serialize the initial POST and its one cookie-confirmation retry across this
 * tab and, where Web Locks is available, every tab on this origin. With no Web
 * Locks the queue still works within this tab; simultaneous first visits in
 * different tabs cannot be guaranteed to establish a single anonymous ID.
 */
function withPracticeCookieLock<T>(task: () => Promise<T>, signal?: AbortSignal) {
  if (signal?.aborted) return Promise.reject(aborted());
  const run = () => {
    if (signal?.aborted) throw aborted();
    return task();
  };
  const pending = requestQueue.then(async () => {
    if (signal?.aborted) throw aborted();
    if (typeof navigator !== "undefined" && navigator.locks?.request) {
      return navigator.locks.request(LOCK_NAME, { mode: "exclusive" }, run);
    }
    return run();
  });
  requestQueue = pending.then(() => undefined, () => undefined);
  return pending;
}

/** Retry legacy batch requests after the same HttpOnly guest cookie handshake. */
export function fetchPracticeBatch(url: string, init?: RequestInit) {
  const headers = new Headers(init?.headers);
  if (nativeClient()) headers.set(NATIVE_HEADER, "ios");
  return withPracticeCookieLock(async () => {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);
    const options = { ...init, headers, signal: controller.signal, cache: "no-store" as const };
    try {
      const response = await fetch(url, options);
      if (init?.signal?.aborted) throw aborted();
      if (response.status === 428 && (await response.clone().json().catch(() => null))?.error === "guest_cookie_required") {
        if (init?.signal?.aborted) throw aborted();
        return await fetch(url, options);
      }
      return response;
    } finally {
      clearTimeout(timeout);
    }
  }, init?.signal ?? undefined);
}

export function fetchPracticeQuestion(id: string, shuffle: boolean, signal?: AbortSignal, paper?: string, mode?: "frequent") {
  if (signal?.aborted) return Promise.reject(aborted());
  const pending = withPracticeCookieLock(() => performRequest(id, shuffle, signal, paper, mode), signal);
  if (!signal) return pending;

  // Detach an unmounted consumer promptly, but drain in-flight HTTP before
  // releasing the lock: a delayed 428 may still set the shared browser cookie.
  // Only the bounded transport timeout aborts that HTTP request itself.
  return new Promise<Awaited<typeof pending>>((resolve, reject) => {
    const onAbort = () => reject(aborted());
    signal.addEventListener("abort", onAbort, { once: true });
    pending.then(resolve, reject).finally(() => signal.removeEventListener("abort", onAbort));
  });
}
