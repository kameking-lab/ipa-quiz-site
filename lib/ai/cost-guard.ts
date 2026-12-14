// Monthly AI spend cap — the CLAUDE.md §0 hard safety control.
//
// "月間 API コストが 5 万円に達した場合、新規 AI リクエストを自動停止し、Slack 通知を送る。
//  この上限はユーザーの承認なしに変更してはならない。"
//
// This module is the live-path enforcement of that mandate. Every real (non-mock)
// AI request checks the running monthly total in Upstash KV before calling the
// provider and records its estimated cost after. At ¥40,000 it warns Slack, at
// ¥50,000 it stops new requests and sends an emergency Slack notification.
//
// Persistence: Upstash KV via the REST API (same backend as lib/rate-limit/server).
// The monthly bucket key (ai_cost:YYYY-MM, JST) rotates at month start, which is
// the reset mechanism; a 70-day TTL is set on first write for cleanup hygiene.
//
// Real providers stop when the cost state cannot be verified. Mock requests do
// not incur provider spend. Every HTTP generation path uses atomic spend
// reservation before provider work, including concurrent calls. The Slack path:
// if SLACK_WEBHOOK_URL is unset when a threshold is crossed, the breach is logged
// via console.error (no fail-open swallow).

import { costJpy } from "@/lib/ai/cost-tracker";
import type { ModelTier } from "@/lib/ai/cost-tracker";
import { createHmac, randomUUID } from "node:crypto";
import { isIP } from "node:net";
import { logAiKvFailure } from "./kv-diagnostics";

export const MONTHLY_COST_CAP_JPY = 50_000;
export const MONTHLY_COST_WARN_JPY = 40_000;

// 31 days at regular prices: 500 Flash 3.8 explanations/day (2k in, 1.2k out)
// + 15 Flash grading calls/day (8k in, 8k out) = ¥29,462.40. This is the
// default reserve. Raising the non-learning cap reduces the guaranteed share.
export const MONTHLY_LEARNING_RESERVE_JPY = 30_000;
const DEFAULT_NON_LEARNING_CAP_JPY = MONTHLY_COST_CAP_JPY - MONTHLY_LEARNING_RESERVE_JPY;
type BudgetScope = "learning" | "non-learning";

function nonLearningCap(): number {
  const raw = process.env.AI_NON_LEARNING_CAP_JPY;
  if (raw === undefined) return DEFAULT_NON_LEARNING_CAP_JPY;
  const cap = Number(raw);
  if (/^\d+$/.test(raw) && cap >= DEFAULT_NON_LEARNING_CAP_JPY && cap <= 40_000) return cap;
  console.warn("[cost-guard] AI_NON_LEARNING_CAP_JPY が不正です。月額20,000円を適用します。");
  return DEFAULT_NON_LEARNING_CAP_JPY;
}

// Never send an IP to the budget store. Rotate the pseudonym at the JST month boundary.
export function budgetCallerHash(ip: string, reservation?: CostReservation): string | undefined {
  const secret = process.env.AUTH_SECRET || process.env.KV_REST_API_TOKEN;
  if (!secret || !reservation || !isIP(ip) || ip === "0.0.0.0" || ip === "::") return;
  return createHmac("sha256", secret).update(`ai-budget:v1:${reservation.key}:${ip}`).digest("hex").slice(0, 16);
}

const CALLER_HASH = /^[a-f0-9]{16}$/;

const KV_TIMEOUT_MS = 1_500;
// Both non-learning routes have a 120-second execution limit. Keep the receipt
// for late corrections, but stop excluding abandoned holds from alerts.
const HOLD_TIMEOUT_MS = 180_000;
// Month bucket + threshold-notification flags live ~70 days, comfortably past
// the month they track, then auto-expire.
const BUCKET_TTL_SEC = 70 * 24 * 60 * 60;

// Both Flash 3.8 rates in cost-tracker double at 09:00 JST, independently
// of the monthly reset. Cover the entire time a receipt can still be settled,
// including KV admission latency. Settlement always uses the measured usage
// and the price at completion, releasing any unused part of the hold.
const FLASH_38_STANDARD_START_MS = Date.UTC(2027, 0, 1);

function reservationCostJpy({ tier, inputTokens, outputTokens }: RecordCostInput): number {
  const now = Date.now();
  const expiresAt = now + KV_TIMEOUT_MS + BUCKET_TTL_SEC * 1000;
  const spansPriceChange = tier === "flash-3.8" && now < FLASH_38_STANDARD_START_MS
    && expiresAt >= FLASH_38_STANDARD_START_MS;
  if (spansPriceChange) {
    const introductory = costJpy(tier, inputTokens, outputTokens);
    // If the clock ticked over during pricing, read the standard rate directly.
    if (Date.now() < FLASH_38_STANDARD_START_MS) return Number((introductory * 2).toFixed(8));
  }
  return Number(costJpy(tier, inputTokens, outputTokens).toFixed(8));
}

function kvConfig(): { url: string; token: string } | null {
  const url = process.env.KV_REST_API_URL?.replace(/\/$/, "");
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  return { url, token };
}

async function kvFetch<T>(path: string, method: "GET" | "POST" = "POST"): Promise<T | null> {
  const cfg = kvConfig();
  if (!cfg) return null;
  try {
    const res = await fetch(`${cfg.url}${path}`, {
      method,
      headers: { Authorization: `Bearer ${cfg.token}` },
      signal: AbortSignal.timeout(KV_TIMEOUT_MS),
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

async function readMonthlyCost(key: string): Promise<number | null> {
  const data = await kvFetch<unknown>(`/get/${encodeURIComponent(key)}`, "GET");
  if (typeof data !== "object" || data === null || !("result" in data) || "error" in data) return null;
  const raw = data.result;
  // A successful Redis GET of a missing bucket is known zero, not an outage.
  if (raw === null) return 0;
  if (typeof raw !== "number" && typeof raw !== "string") return null;
  if (typeof raw === "string" && !/^(?:\d+(?:\.\d*)?|\.\d+)(?:[eE][+-]?\d+)?$/.test(raw)) return null;
  const n = Number(raw);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

async function kvIncrByFloat(key: string, amount: number): Promise<number | null> {
  const data = await kvFetch<unknown>(
    `/incrbyfloat/${encodeURIComponent(key)}/${amount}`,
  );
  if (typeof data !== "object" || data === null || !("result" in data) || "error" in data) return null;
  return budgetNumber(data.result);
}

async function kvIncr(key: string): Promise<number | null> {
  const data = await kvFetch<{ result: number }>(`/incr/${encodeURIComponent(key)}`);
  return typeof data?.result === "number" ? data.result : null;
}

async function kvExpire(key: string, ttlSec: number): Promise<void> {
  await kvFetch(`/expire/${encodeURIComponent(key)}/${ttlSec}`);
}

function jstDay(now: Date): string {
  return new Date(now.getTime() + 9 * 60 * 60 * 1000).toISOString().slice(0, 10);
}

/** JST month bucket key, e.g. "ai_cost:2026-05". */
export function monthlyCostKey(now: Date = new Date()): string {
  return `ai_cost:${jstDay(now).slice(0, 7)}`;
}

/**
 * Estimate Gemini token count from a character count. Japanese tokenizes at
 * roughly ~1 token/char and English at ~1 token/4 chars; chars/2 is a deliberate
 * midpoint that errs slightly high, so the safety cap trips a little early rather
 * than late. Precision is not critical for a ¥50k backstop.
 *
 * This is the fallback path, not the primary one. The Gemini provider reports
 * usageMetadata through StreamChatParams.onComplete, and the grading routes
 * (/api/scoring, /api/essay-grade) record those measured counts — including
 * thinking tokens, which are billed as output and which a character-count
 * estimate cannot see at all. estimateTokens is used only when a stream ends
 * without usage metadata (e.g. the call threw part-way through).
 */
export function estimateTokens(charCount: number): number {
  return Math.ceil(Math.max(0, charCount) / 2);
}

export interface CostCapStatus {
  allowed: boolean;
  totalJpy: number | null;
  capJpy: number;
  reason?: "cost_capped" | "budget_unavailable";
  reservation?: CostReservation;
}

export interface CostReservation {
  key: string;
  receipt: string;
  amount: number;
  // Keep settlement on the same JST day and allowance as admission.
  nonLearning?: { day: string; cap: number };
}

/** Text-only byte fallback plus framing overhead; never estimate admission as chars/2. */
export function textBudget(tier: ModelTier, system: string, messages: readonly { content: string }[], maxTokens: number): RecordCostInput {
  return { tier, label: "reservation", inputTokens: Buffer.byteLength(system, "utf8")
    + messages.reduce((sum, m) => sum + Buffer.byteLength(m.content, "utf8") + 128, 0) + 1152,
    outputTokens: maxTokens };
}

// KEYS: existing monthly total, single-use receipt, learning subtotal.
// total - learning includes all unclassified legacy spend and outstanding holds.
// Old writers/receipts can still adjust the total without a migration or reset.
// Use integer units within Lua to avoid drift when subtracting two JPY balances.
// All current per-token prices fit in eight decimal places. KV remains in JPY.
const COST_STATE_LUA = `
local function units(raw)
  local n = tonumber(raw)
  if not n or n < 0 or n ~= n or n > 90000000 then return nil end
  return math.floor(n * 100000000 + 0.5)
end
local function yen(n) return string.format('%.8f', n / 100000000) end
local raw = redis.call('GET', KEYS[1])
local subtotal = redis.call('GET', KEYS[3])
local total = units(raw or '0')
local learning = units(subtotal or '0')
local amount, ttl = units(ARGV[1]), tonumber(ARGV[3])
if not total or not learning or learning > total or (subtotal and not raw)
  or not amount or not ttl or ttl < 1 or ttl ~= math.floor(ttl) then
  return redis.error_reply('invalid budget')
end

local function write(nextTotal, nextLearning, receipt)
  local updated = yen(nextTotal)
  if receipt then
    redis.call('MSET', KEYS[1], updated, KEYS[3], yen(nextLearning), KEYS[2], receipt)
    redis.call('EXPIRE', KEYS[2], ttl)
  else
    redis.call('MSET', KEYS[1], updated, KEYS[3], yen(nextLearning))
    redis.call('DEL', KEYS[2])
  end
  redis.call('EXPIRE', KEYS[1], ttl)
  redis.call('EXPIRE', KEYS[3], ttl)
  return updated
end
`;

export const RESERVE_COST_LUA = `-- SEC1_RESERVE
${COST_STATE_LUA}
local cap, otherCap, scope = units(ARGV[2]), units(ARGV[4]), ARGV[5]
if amount <= 0 or not cap or cap <= 0 or not otherCap or otherCap >= cap
  or (scope ~= 'learning' and scope ~= 'non-learning') then return redis.error_reply('invalid budget') end
if redis.call('EXISTS', KEYS[2]) ~= 0 then return redis.error_reply('duplicate reservation') end
local app, day, now, timeout = ARGV[6], ARGV[7], tonumber(ARGV[8]), tonumber(ARGV[9])
local function admission(status, updated)
  if scope ~= 'non-learning' then return {status, updated} end
  -- Reconcile even on denial. Late settlement can tell that a hold was
  -- already counted by its absence from the expiry index. No provider call
  -- is assumed until a callback confirms one.
  local alertDay = redis.call('HGET', KEYS[4], 'recoveredDay')
  for _, member in ipairs(redis.call('ZRANGEBYSCORE', KEYS[6], '-inf', now)) do
    local category, date, price = string.match(member, '^([^|]+)|([^|]+)|([^|]+)|')
    local charge = units(price)
    redis.call('HINCRBY', KEYS[4], 'pending', -charge)
    redis.call('HINCRBY', KEYS[4], category, charge)
    local daily = redis.call('HINCRBY', KEYS[4], date, charge)
    if not alertDay or daily > tonumber(redis.call('HGET', KEYS[4], alertDay) or '0') then
      alertDay = date
      redis.call('HSET', KEYS[4], 'recoveredDay', date)
    end
    redis.call('ZREM', KEYS[6], member)
  end
  if not alertDay then return {status, updated} end
  -- Retry the alert on subsequent requests if this reply is lost as well.
  local pending = tonumber(redis.call('HGET', KEYS[4], 'pending'))
  local used = yen(units(updated) - learning - pending)
  redis.call('HSET', KEYS[4], 'used', used, 'total', updated)
  return {status, updated, used, yen(tonumber(redis.call('HGET', KEYS[4], alertDay))), alertDay}
end
if total + amount > cap then return admission(0, yen(total)) end
if scope == 'non-learning' and total - learning + amount > otherCap then return admission(-1, yen(total)) end
local value = ARGV[1]
if scope == 'learning' then
  learning = learning + amount
else
  value = app .. '|' .. day .. '|' .. value
  redis.call('ZADD', KEYS[6], now + timeout, value .. '|' .. KEYS[2])
  redis.call('EXPIRE', KEYS[6], ttl)
  redis.call('HINCRBY', KEYS[4], 'pending', amount)
  redis.call('EXPIRE', KEYS[4], ttl)
end
return admission(1, write(total + amount, learning, scope .. ':' .. value))
`;

export const SETTLE_COST_LUA = `-- SEC1_SETTLE
${COST_STATE_LUA}
if not raw then return redis.error_reply('invalid budget') end
local receipt = redis.call('GET', KEYS[2])
local app, day, caller, mode = ARGV[6], ARGV[7], ARGV[8], ARGV[9]
local function snapshot(updated, pending, daily)
  if type(pending) ~= 'number' or pending < 0 or pending > total - learning then return updated end
  local used = yen(total - learning - pending)
  redis.pcall('HSET', KEYS[4], 'used', used, 'total', updated)
  redis.pcall('EXPIRE', KEYS[4], ttl)
  return {updated, used, type(daily) == 'number' and yen(daily) or false}
end
if not receipt then
  -- A lost acknowledgement may hide a successful settlement. Read without recharging.
  if KEYS[4] and mode == 'retain' then
    local pending = tonumber(redis.pcall('HGET', KEYS[4], 'pending'))
    local daily = tonumber(redis.pcall('HGET', KEYS[4], day))
    return snapshot(yen(total), pending, daily)
  end
  return yen(total)
end
-- Only the stored receipt determines attribution. Legacy receipts are bare amounts.
local scope, value = string.match(receipt, '^([^:]+):(.+)$')
if scope and (not subtotal or (scope ~= 'learning' and scope ~= 'non-learning')) then
  return redis.error_reply('invalid budget')
end
local retained = value and string.match(value, '^retained:(.+)$')
local category, date, price = string.match(value or '', '^([^|]+)|([^|]+)|(.+)$')
local reserved = units(retained or price or value or receipt)
local balance = scope == 'learning' and learning or total - learning
if not reserved or reserved <= 0 or reserved > balance then return redis.error_reply('inconsistent budget') end
if mode == 'cancel' and (scope ~= 'non-learning' or retained or amount ~= 0) then
  return redis.error_reply('invalid cancellation')
end
local expired = price and redis.call('ZREM', KEYS[6], value .. '|' .. KEYS[2]) == 0
if expired then app, day = category, date end
local updated
if mode == 'retain' then
  -- Missing usage or ambiguous KV failure: keep the original charge. A late
  -- measured settlement can still correct the amount, never the request count.
  if scope ~= 'non-learning' or not KEYS[4] or retained then return yen(total) end
  redis.call('SETEX', KEYS[2], ttl, 'non-learning:retained:' .. (price or value))
  amount = reserved
  updated = yen(total)
else
  local delta = amount - reserved
  total = total + delta
  if scope == 'learning' then learning = learning + delta end
  updated = write(total, learning)
  if retained then amount = delta end
end
-- Stats failures must not turn a successful settlement into a failed one.
if scope ~= 'non-learning' or not KEYS[4] then return updated end
if expired then amount = amount - reserved end
local pending = redis.pcall('HINCRBY', KEYS[4], 'pending', (retained or expired) and 0 or -reserved)
if mode == 'cancel' and not expired then return updated end
redis.pcall('HINCRBY', KEYS[4], app, amount)
local daily = redis.pcall('HINCRBY', KEYS[4], day, amount)
if not retained and mode ~= 'cancel' then
  redis.pcall('HINCRBY', KEYS[4], app .. ':count', 1)
  if caller ~= '' then
    redis.pcall('ZINCRBY', KEYS[5], 1, caller)
    redis.pcall('EXPIRE', KEYS[5], ttl)
  end
end
return snapshot(updated, pending, daily)
`;

type CostAttribution = Pick<RecordCostInput, "label" | "callerHash">;

async function budgetCommand(script: string, reservation: CostReservation, amount: number,
  { scope, settlement, mode = "settle" }: { scope?: BudgetScope; settlement?: CostAttribution; mode?: "settle" | "retain" | "cancel" }): Promise<unknown> {
  const operation = script === RESERVE_COST_LUA ? "cost-guard:reserve" : "cost-guard:settle";
  const cfg = kvConfig();
  if (!cfg) {
    logAiKvFailure(operation, "configuration");
    return null;
  }
  const signal = AbortSignal.timeout(KV_TIMEOUT_MS);
  let response: Response | undefined;
  try {
    const keys = [reservation.key, reservation.receipt, `${reservation.key}:learning`];
    const { nonLearning } = reservation;
    const args = [amount, MONTHLY_COST_CAP_JPY, BUCKET_TTL_SEC, nonLearning?.cap ?? DEFAULT_NON_LEARNING_CAP_JPY, scope ?? ""];
    if (nonLearning) {
      const { label = "", callerHash } = settlement ?? {};
      const app = label.startsWith("printapp-") ? "printapp" : label.startsWith("reizoko-") ? "reizoko" : "other";
      keys.push(`${reservation.key}:apps`, `${reservation.key}:callers`, `${reservation.key}:holds`);
      args.push(app, nonLearning.day);
      if (scope) args.push(Date.now(), HOLD_TIMEOUT_MS);
      else args.push(callerHash && CALLER_HASH.test(callerHash) ? callerHash : "", mode);
    }
    response = await fetch(cfg.url, { method: "POST", cache: "no-store", redirect: "error",
      headers: { Authorization: `Bearer ${cfg.token}`, "Content-Type": "application/json" },
      signal,
      body: JSON.stringify(["EVAL", script, keys.length, ...keys, ...args]),
    });
    const data: unknown = await response.json();
    const upstream = data && typeof data === "object" && "error" in data ? data.error : undefined;
    if (response.ok && data && typeof data === "object" && "result" in data && !("error" in data)) return data.result;
    logAiKvFailure(operation, response.ok ? "response" : "http", response.status, upstream);
  } catch {
    logAiKvFailure(operation, signal.aborted ? "timeout" : !response ? "network" : response.ok ? "response" : "http", response?.status);
  }
  return null; // Redis may already have committed the write.
}

function budgetNumber(value: unknown): number | null {
  if (typeof value !== "number" && (typeof value !== "string" || !/^\d+(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(value))) return null;
  const n = Number(value);
  return Number.isFinite(n) && n >= 0 ? n : null;
}

/**
 * Read the running monthly total and decide whether a new AI request may proceed.
 * The caller supplies its resolved provider name, never API-key presence.
 */
export async function checkMonthlyCostCap(providerName?: string, budget?: RecordCostInput & { scope?: BudgetScope }): Promise<CostCapStatus> {
  if (providerName === "mock") {
    return { allowed: true, totalJpy: 0, capJpy: MONTHLY_COST_CAP_JPY };
  }
  if (budget) {
    const now = new Date();
    const key = monthlyCostKey(now);
    const amount = reservationCostJpy(budget);
    const scope = budget.scope ?? "learning";
    const reservation: CostReservation = { key, amount, receipt: `${key}:reservation:${randomUUID()}` };
    if (scope === "non-learning") {
      reservation.nonLearning = { day: jstDay(now), cap: nonLearningCap() };
    }
    const unavailable: CostCapStatus = { allowed: false, totalJpy: null, capJpy: MONTHLY_COST_CAP_JPY, reason: "budget_unavailable" };
    if (!Number.isFinite(amount) || amount <= 0) return unavailable;
    const result = await budgetCommand(RESERVE_COST_LUA, reservation, amount, { scope, settlement: budget });
    if (!Array.isArray(result) || (result.length !== 2 && !(reservation.nonLearning && result.length === 5)) || ![-1, 0, 1].includes(result[0])) return unavailable;
    if (result[0] === -1 && !reservation.nonLearning) return unavailable;
    const total = budgetNumber(result[1]);
    if (total === null || result[0] === 1 && (total < amount || total > MONTHLY_COST_CAP_JPY)) return unavailable;
    if (result.length === 5 && reservation.nonLearning) {
      const day = result[4];
      if (typeof day !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(day)) return unavailable;
      await checkEarlyAlerts(reservation, result.slice(1, 4), day);
    }
    if (result[0] === -1 && reservation.nonLearning && await firstCrossing(`${key}:notified:non-learning-denied`)) {
      await notifySlack(`[過去問AI] 学習以外のAI予算（月額 ${yen(reservation.nonLearning.cap)}）の残額が不足する生成を停止しました。`);
    }
    if (result[0] === 0 && await firstCrossing(`${key}:notified:reservation-denied`)) {
      await notifySlack(`[過去問AI] 月間AI予算の残額が不足する生成を停止しました（上限 ¥${MONTHLY_COST_CAP_JPY.toLocaleString()}）。費用カウンタと予約を確認してください。`);
    }
    await maybeNotifyThresholds(key, total);
    return result[0] === 1
      ? { allowed: true, totalJpy: total, capJpy: MONTHLY_COST_CAP_JPY, reservation }
      : { allowed: false, totalJpy: total, capJpy: MONTHLY_COST_CAP_JPY, reason: "cost_capped" };
  }
  const total = await readMonthlyCost(monthlyCostKey());
  if (total === null) return {
    allowed: false, totalJpy: null, capJpy: MONTHLY_COST_CAP_JPY, reason: "budget_unavailable",
  };
  return {
    allowed: total < MONTHLY_COST_CAP_JPY,
    totalJpy: total,
    capJpy: MONTHLY_COST_CAP_JPY,
    ...(total >= MONTHLY_COST_CAP_JPY ? { reason: "cost_capped" as const } : {}),
  };
}

export interface RecordCostInput {
  tier: ModelTier;
  inputTokens: number;
  outputTokens: number;
  label: string;
  reservation?: CostReservation;
  callerHash?: string;
}

// 1 回の AI 呼び出しが実際に月次の費用に計上されたかを、ログで確かめられるようにする
// （CLAUDE.md §7: Preview で 1 回叩いて「コストが計上されているか」を見る）。金額のみで秘密値は含まない。
function logRecorded(label: string, jpy: number, monthTotalJpy: number | null): void {
  console.info("[cost-guard] recorded", {
    label,
    jpy: Math.round(jpy * 10000) / 10000,
    monthTotalJpy: monthTotalJpy === null ? null : Math.round(monthTotalJpy * 100) / 100,
  });
}

async function checkEarlyAlerts(reservation: CostReservation, result: unknown, day?: string) {
  const { key, nonLearning } = reservation;
  if (!nonLearning || !Array.isArray(result)) return;
  const total = budgetNumber(result[0]);
  const used = budgetNumber(result[1]);
  if (total !== null && used !== null && used <= total) {
    await notifyNonLearning(key, day ?? nonLearning.day, nonLearning.cap, total, used, budgetNumber(result[2]));
  }
}

/** Only for a confirmed abort before streamChat. Deleting the receipt in the
 * same EVAL as the refund makes a retry safe even if the first reply was lost. */
export async function cancelNonLearningReservation(reservation: CostReservation | undefined) {
  if (!reservation?.nonLearning) return;
  const cancel = () => budgetCommand(SETTLE_COST_LUA, reservation, 0, { mode: "cancel" });
  if (await cancel() === null) await cancel();
}

/** Complete an unmeasured call without releasing any part of its reservation. */
export async function retainNonLearningCost(reservation: CostReservation | undefined, settlement: CostAttribution) {
  if (!reservation?.nonLearning) return;
  try {
    const result = await budgetCommand(SETTLE_COST_LUA, reservation, 0, { settlement, mode: "retain" });
    await checkEarlyAlerts(reservation, result);
  } catch {
    console.error("[cost-guard] retained cost notification failed");
  }
}

/**
 * Record the estimated cost of one completed AI call into the monthly bucket and
 * fire Slack notifications when the ¥40k / ¥50k thresholds are first crossed.
 * Returns whether the monthly bucket write was confirmed; never throws.
 * Await before completing the response so serverless runtimes cannot drop it.
 */
export async function recordAiCost(input: RecordCostInput): Promise<"recorded" | "failed"> {
  let status: "recorded" | "failed" = "failed";
  try {
    if (!kvConfig()) return status;
    const jpy = costJpy(input.tier, input.inputTokens, input.outputTokens);
    if (input.reservation) {
      // Never repeat a measured write after an ambiguous response.
      const { key, nonLearning } = input.reservation;
      const result = await budgetCommand(SETTLE_COST_LUA, input.reservation, jpy, { settlement: input });
      const total = budgetNumber(nonLearning && Array.isArray(result) ? result[0] : result);
      if (total === null) {
        if (nonLearning) await retainNonLearningCost(input.reservation, input);
        return status;
      }
      logRecorded(input.label, jpy, total);
      status = "recorded";
      await maybeNotifyThresholds(key, total);
      if (nonLearning) await checkEarlyAlerts(input.reservation, result);
      return status;
    }
    if (jpy <= 0) return status;

    const key = monthlyCostKey();
    const total = await kvIncrByFloat(key, jpy);
    logRecorded(input.label, jpy, total);
    if (total === null) return status;
    status = "recorded";

    // First write into a fresh bucket → set the cleanup TTL.
    if (total - jpy < 0.0001) {
      await kvExpire(key, BUCKET_TTL_SEC);
    }

    await maybeNotifyThresholds(key, total);
  } catch {
    // Accounting must never break the user-facing AI response.
    console.error("[cost-guard] recordAiCost failed");
  }
  return status;
}

/** Keep existing stop flags permanent for the month. For retryable alerts,
 * claim with an atomic expiry so a lost KV reply cannot strand a flag. */
async function firstCrossing(flagKey: string, claimSeconds?: number): Promise<boolean> {
  if (claimSeconds) {
    const claim = await kvFetch<{ result: unknown }>(`/set/${encodeURIComponent(flagKey)}/1/NX/EX/${claimSeconds}`);
    return claim?.result === "OK";
  }
  const n = await kvIncr(flagKey);
  if (n === null) return false; // KV unreachable → don't notify (avoid flaky spam)
  if (n === 1) {
    await kvExpire(flagKey, BUCKET_TTL_SEC);
    return true;
  }
  return false;
}

function yen(value: number): string {
  return `¥${value.toLocaleString("ja-JP", { maximumFractionDigits: 8 })}`;
}

function topCallers(raw: unknown): string {
  const callers: string[] = [];
  if (Array.isArray(raw)) {
    for (let i = 0; i < Math.min(raw.length, 10); i += 2) {
      const id = raw[i];
      const count = budgetNumber(raw[i + 1]);
      if (typeof id === "string" && CALLER_HASH.test(id) && count && Number.isSafeInteger(count)) {
        callers.push(`${id}（${count}回）`);
      }
    }
  }
  return callers.join("、") || "記録なし";
}

async function notifyNonLearning(key: string, day: string, cap: number, total: number, used: number, daily: number | null) {
  const alerts: [string, string][] = [];
  if (used >= cap / 2) alerts.push(["50", "月間上限の50%に到達"]);
  if (used >= cap * 4 / 5) alerts.push(["80", "月間上限の80%に到達"]);
  if (daily !== null && daily > cap / 10) alerts.push(["daily", "1日の使用額が月間上限の10%を超過。急増の原因を確認してください"]);
  // A short claim prevents concurrent sends. Only a successful webhook earns
  // the month-long flag. If the worker is interrupted the claim expires.
  const flags = alerts.map(([id]) => `${key}:notified:non-learning-${id}`);
  const first = await Promise.all(flags.map(flag => firstCrossing(flag, 60)));
  if (!first.some(Boolean)) return;

  const [apps, callers] = await Promise.all([
    kvFetch<{ result: unknown }>(`/hmget/${encodeURIComponent(key + ":apps")}/printapp/printapp:count/reizoko/reizoko:count/other/other:count/used/total/${day}`),
    kvFetch<{ result: unknown }>(`/zrevrange/${encodeURIComponent(key + ":callers")}/0/4/WITHSCORES`),
  ]);
  const values = apps?.result;
  const breakdown = ["printapp", "reizoko", "その他"].map((app, index) => {
    if (!Array.isArray(values)) return `${app} 記録なし`;
    const amount = budgetNumber(values[2 * index] ?? 0);
    const count = budgetNumber(values[2 * index + 1] ?? 0);
    if (amount === null || count === null || !Number.isSafeInteger(count)) return `${app} 記録なし`;
    return `${app} ${yen(amount / 100_000_000)}（${count}回）`;
  });
  // Parallel settlements may have advanced the app totals since this crossing.
  // Display counters from the same hash snapshot when available.
  if (Array.isArray(values)) {
    const latest = budgetNumber(values[6]);
    const overall = budgetNumber(values[7]);
    const today = budgetNumber(values[8]);
    if (latest !== null && overall !== null && latest >= used && latest <= overall) {
      used = latest;
      total = overall;
      if (today !== null) daily = today / 100_000_000;
    }
  }
  const summary = [
    `今月の学習以外 ${yen(used)} / ${yen(cap)}　全体 ${yen(total)} / ${yen(MONTHLY_COST_CAP_JPY)}（予約分を含む）`,
    `今月の内訳（使用量不明時は予約額）　${breakdown.join("、")}`,
    `今日の学習以外（${day} JST）${daily === null ? "記録なし" : yen(daily)}`,
    `上位呼び出し元: ${topCallers(callers?.result)}`,
    "引き上げるには Vercel の AI_NON_LEARNING_CAP_JPY に 20000〜40000 の整数を設定して再デプロイしてください。全体上限は5万円です。",
  ].join("\n");
  for (const [i, [, title]] of alerts.entries()) {
    if (!first[i]) continue;
    const sent = await sendEarlyAlert(`⚠️ [過去問AI] 学習以外のAI予算　${title}\n${summary}`);
    if (sent) await kvExpire(flags[i], BUCKET_TTL_SEC);
    else await kvFetch(`/del/${encodeURIComponent(flags[i])}`);
  }
}

// Share a one-second webhook slot across concurrent serverless workers.
// Long Slack backoffs stay in KV so the AI response need not wait for them.
const SLACK_SLOT = encodeURIComponent("ai_cost:non-learning:slack-slot");
async function sendEarlyAlert(message: string): Promise<boolean> {
  let attempts = 0;
  let waited = 0;
  while (attempts < 2) {
    const slot = await kvFetch<{ result: unknown }>(`/set/${SLACK_SLOT}/1/NX/EX/1`);
    if (slot?.result === null) {
      const ttl = await kvFetch<{ result: number }>(`/pttl/${SLACK_SLOT}`);
      if (typeof ttl?.result !== "number") return false;
      const delay = Math.max(10, ttl.result);
      waited += delay;
      if (waited > 3000) return false;
      await new Promise(resolve => setTimeout(resolve, delay));
      continue;
    }
    if (slot?.result !== "OK") return false;
    attempts++;
    const result = await notifySlack(message);
    if (typeof result === "boolean") return result;
    const backoff = await kvFetch<{ result: unknown }>(`/set/${SLACK_SLOT}/1/EX/${result.retryAfter}`);
    if (backoff?.result !== "OK") return false;
  }
  return false;
}

async function maybeNotifyThresholds(monthKey: string, total: number): Promise<void> {
  if (total >= MONTHLY_COST_CAP_JPY) {
    if (await firstCrossing(`${monthKey}:notified:50k`)) {
      await notifySlack(
        `🚨 [過去問AI] 月間 AI コストが上限 ¥${MONTHLY_COST_CAP_JPY.toLocaleString()} に到達しました（現在 ¥${Math.ceil(total).toLocaleString()}）。新規 AI リクエストを自動停止しました。`,
      );
    }
    return;
  }
  if (total >= MONTHLY_COST_WARN_JPY) {
    if (await firstCrossing(`${monthKey}:notified:40k`)) {
      await notifySlack(
        `⚠️ [過去問AI] 月間 AI コストが警告ライン ¥${MONTHLY_COST_WARN_JPY.toLocaleString()} を超えました（現在 ¥${Math.ceil(total).toLocaleString()}）。上限 ¥${MONTHLY_COST_CAP_JPY.toLocaleString()} で自動停止します。`,
      );
    }
  }
}

async function notifySlack(message: string): Promise<boolean | { retryAfter: number }> {
  const url = process.env.SLACK_WEBHOOK_URL;
  if (!url) {
    // Never fail-open silently: the breach is recorded in logs even without Slack.
    console.error("[cost-guard] threshold crossed but SLACK_WEBHOOK_URL is unset:", message);
    return false;
  }
  try {
    const response = await fetch(url, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ text: message }),
      signal: AbortSignal.timeout(KV_TIMEOUT_MS),
    });
    if (response.ok) return true;
    console.error("[cost-guard] Slack notification failed", response.status);
    if (response.status === 429) {
      const seconds = Number(response.headers.get("Retry-After"));
      return { retryAfter: Number.isSafeInteger(seconds) && seconds > 0 ? seconds : 1 };
    }
  } catch {
    console.error("[cost-guard] Slack notification failed");
  }
  return false;
}
