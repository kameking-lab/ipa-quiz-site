import "server-only";
import { createHash } from "node:crypto";
import { isIP } from "node:net";
import { sharedNormalUseStore, type NormalUseWindow } from "@/lib/ai/normal-use-kv";
import { auth } from "@/lib/auth";
import { clientNetwork } from "@/lib/billing/guest-practice";

// Search debounces typing by 300 ms. Review loads a queue on entry, filter
// changes and retries, not when moving to the next question.
const PER_MINUTE = { search: 120, review: 30 } as const;
const MINUTE_MS = 60_000;
// usageKvCommand has a 3s deadline. Keep the old key briefly for in-flight
// admissions without delaying the next minute's requests or Retry-After.
const RETENTION_MS = 5_000;

function isOfflineRun() {
  if (process.env.VERCEL || process.env.KV_REST_API_URL || process.env.KV_REST_API_TOKEN) return false;
  // playwright.config.ts passes the same fixture user to its local next start
  // process. Neither a request header nor CI alone enables the in-memory store.
  return process.env.NODE_ENV !== "production" ||
    (!!process.env.E2E_ADMIN_USER && process.env.E2E_ADMIN_USER === process.env.ADMIN_BASIC_USER &&
      !process.env.E2E_BASE_URL);
}

const offlineCounts = new Map<string, { count: number; expiresAt: number }>();
function admitOffline({ key, limit, resetAt }: NormalUseWindow) {
  const now = Date.now();
  for (const [id, entry] of offlineCounts) {
    if (entry.expiresAt <= now) offlineCounts.delete(id);
  }
  const count = offlineCounts.get(key)?.count ?? 0;
  if (count >= limit) return false;
  offlineCounts.set(key, { count: count + 1, expiresAt: resetAt });
  return true;
}

function anonymousNetwork(req: Request) {
  // Only trust the deployment proxy. Missing or ambiguous addresses share one
  // bucket instead of letting the caller choose an identifier.
  if (process.env.VERCEL !== "1") return "unknown";
  const ip = req.headers.get("x-vercel-forwarded-for") ?? req.headers.get("x-real-ip");
  return ip && isIP(ip) ? clientNetwork(ip) : "unknown";
}

export async function limitQuestionRequests(req: Request, scope: keyof typeof PER_MINUTE) {
  try {
    const offline = isOfflineRun();
    const userId = offline && !process.env.AUTH_SECRET ? undefined : (await auth())?.user?.id;
    const subject = userId ? `user:${userId}` : `network:${anonymousNetwork(req)}`;
    const minute = Math.floor(Date.now() / MINUTE_MS);
    const resetAt = (minute + 1) * MINUTE_MS;
    const hash = createHash("sha256").update(`${scope}:${minute}:${subject}`).digest("hex");
    const counter: NormalUseWindow = {
      key: `rl:questions:${scope}:${minute}:${hash}`,
      limit: PER_MINUTE[scope], resetAt: resetAt + RETENTION_MS, reason: "minute",
    };
    const allowed = offline ? admitOffline(counter) : (await sharedNormalUseStore.admit([counter])).allowed;
    if (allowed) return null;
    const retryAfter = Math.max(1, Math.ceil((resetAt - Date.now()) / 1000));
    return Response.json({ error: "rate_limited" }, {
      status: 429,
      headers: { "Cache-Control": "private, no-store", "Retry-After": String(retryAfter) },
    });
  } catch {
    return Response.json({ error: "temporarily_unavailable" }, {
      status: 503, headers: { "Cache-Control": "private, no-store" },
    });
  }
}
