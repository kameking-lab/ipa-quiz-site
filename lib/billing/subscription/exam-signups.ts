import "server-only";
import { BillingError } from "../domain";
import type { MonthlyConfig } from "./domain";

type Scope = Pick<MonthlyConfig, "mode" | "sourceInstance">;

async function set(scope: Scope, value: "open" | "paused", options: string[] = []) {
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) throw new BillingError("exam_signup_switch_unavailable", 503);
  const key = `billing:exam-signups:${scope.mode}:${scope.sourceInstance}`;
  const response = await fetch(url, {
    method: "POST", cache: "no-store", redirect: "error", signal: AbortSignal.timeout(2000),
    headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
    body: JSON.stringify(["SET", key, value, ...options]),
  });
  if (!response.ok) throw new BillingError("exam_signup_switch_unavailable", 503);
  const body = await response.json() as { result?: unknown };
  return body.result;
}

export async function examSignupState(scope: Scope): Promise<"open" | "paused" | "unavailable"> {
  try {
    // Use the key's write leader. An ordinary GET could still see an open
    // replica just after the admin writes paused; NX leaves an existing value intact.
    const result = await set(scope, "open", ["NX", "GET"]);
    if (result === null || result === "open") return "open";
    if (result === "paused") return "paused";
  } catch { /* Close new exam signups when their switch cannot be read. */ }
  return "unavailable";
}

export async function assertExamSignupsOpen(scope: Scope) {
  if (await examSignupState(scope) !== "open") throw new BillingError("exam_signup_paused", 409);
}

export async function setExamSignupState(scope: Scope, state: "open" | "paused") {
  if (await set(scope, state) !== "OK")
    throw new BillingError("exam_signup_switch_unavailable", 503);
}
