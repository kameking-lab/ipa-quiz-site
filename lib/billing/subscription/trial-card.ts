import "server-only";
import { BillingError } from "../domain";
import type { MonthlyConfig } from "./domain";

export async function claimTrialCard(scope: Pick<MonthlyConfig, "mode" | "sourceInstance">, cardHash: string, subscriptionId: string) {
  const url = process.env.KV_REST_API_URL;
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) throw new BillingError("trial_card_check_unavailable", 503);
  const key = `billing:trial-card:v1:${scope.mode}:${scope.sourceInstance}:${cardHash}`;
  try {
    // NX + GET reads the previous value on the write leader. The claim has no
    // TTL: a timed-out caller or failed DB commit can retry with the same Stripe ID.
    const response = await fetch(url, {
      method: "POST", cache: "no-store", redirect: "error", signal: AbortSignal.timeout(2000),
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(["SET", key, subscriptionId, "NX", "GET"]),
    });
    if (response.ok) {
      const body = await response.json() as { result?: unknown; error?: unknown };
      if (!body.error && (body.result === null || body.result === subscriptionId)) return true;
      if (!body.error && typeof body.result === "string" && /^sub_[A-Za-z0-9_]+$/.test(body.result)) return false;
    }
  } catch { /* Retry the observation without granting access or ending the trial. */ }
  throw new BillingError("trial_card_check_unavailable", 503);
}
