import "server-only";
import { billingConfig, gateReady } from "./config";
import { monthlyConfig, monthlySelected } from "./subscription/config";
import { strictContentGateEnabled } from "./content-policy";
import { NATIVE_HEADER } from "@/mobile/shared/contracts";

/** The practice UI and question endpoint must select the same product gate. */
export function practiceGateEnabled(env: Readonly<Record<string, string | undefined>> = process.env) {
  return strictContentGateEnabled(env) || (monthlySelected(env) ? monthlyConfig(env).enabled : gateReady(billingConfig(env)));
}

/** Only schedule a question-page check if all approvals will be valid at the cutoff. */
export function scheduledPracticeGateStart(env: Readonly<Record<string, string | undefined>> = process.env) {
  const monthly = monthlySelected(env);
  const start = Date.parse((monthly ? env.BILLING_STARTS_AT : env.BILLING_TRANSITION_STARTS_AT) ?? "");
  if (!Number.isFinite(start)) return undefined;
  const approved = monthly ? monthlyConfig(env, start).enabled : gateReady(billingConfig(env), new Date(start));
  return approved ? start : undefined;
}

/** Route protected content through the grant handler even if billing configuration cannot be read. */
export function requiresPracticeContentGrant(request: Request, app = false) {
  if (app && request.headers.get(NATIVE_HEADER) === "ios") return true;
  try { return practiceGateEnabled(); }
  catch { return true; }
}
