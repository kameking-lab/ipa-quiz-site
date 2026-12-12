import { createHmac } from "node:crypto";
import { jstDay } from "@/lib/billing/domain";

export const DAY_MS = 86_400_000;
const RETENTION_DAYS = 95;
export interface StripeMetric {
  qualification: string;
  kind: "trial" | "payment";
  amount: number;
}

function practiceKey(day: string, unit: "cookie" | "device") {
  return `metrics:daily:v1:production:practice:${unit}:${day}`;
}
function stripeKey(day: string, source: string) {
  return `metrics:daily:v1:production:stripe:${source}:${day}`;
}

export function capturesExecutiveMetrics() {
  return process.env.VERCEL_ENV === "production" &&
    Boolean(process.env.AUTH_SECRET && process.env.KV_REST_API_URL && process.env.KV_REST_API_TOKEN);
}

interface RedisResult { result: unknown }

function isRedisResult(row: unknown): row is RedisResult {
  return Boolean(row && typeof row === "object" && !("error" in row) && "result" in row);
}

async function pipeline(commands: string[][], timeout = 3000): Promise<unknown[] | null> {
  const url = process.env.KV_REST_API_URL?.replace(/\/+$/, "");
  const token = process.env.KV_REST_API_TOKEN;
  if (!url || !token) return null;
  try {
    const response = await fetch(`${url}/pipeline`, {
      method: "POST", cache: "no-store", signal: AbortSignal.timeout(timeout),
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify(commands),
    });
    if (!response.ok) return null;
    const payload: unknown = await response.json();
    if (!Array.isArray(payload) || payload.length !== commands.length || !payload.every(isRedisResult)) return null;
    return payload.map(row => row.result);
  } catch {
    return null;
  }
}

const ADD_PRACTICE = `
redis.call('SADD', KEYS[1], ARGV[1])
return redis.call('EXPIREAT', KEYS[1], ARGV[2])`;

const ADD_STRIPE = `
redis.call('HSETNX', KEYS[1], ARGV[1], ARGV[2])
return redis.call('EXPIREAT', KEYS[1], ARGV[3])`;

function expiry(day: string) {
  return String((Date.parse(`${day}T00:00:00+09:00`) + RETENTION_DAYS * DAY_MS) / 1000);
}

async function record(day: string, key: string, identifier: string, script: string, values: string[]) {
  const secret = process.env.AUTH_SECRET;
  const expiresAt = expiry(day);
  if (!capturesExecutiveMetrics() || !secret || Number(expiresAt) * 1000 <= Date.now()) return;
  const member = createHmac("sha256", secret).update(JSON.stringify([key, identifier])).digest("hex");
  const result = await pipeline([["EVAL", script, "1", key, member, ...values, expiresAt]], 1500);
  if (result?.[0] !== 1) console.warn("[executive-metrics] recording unavailable");
}

export async function recordGuestPracticeLimit(cookie: string | null, device: string | null, at: number) {
  const day = jstDay(new Date(at));
  await Promise.all([
    cookie && record(day, practiceKey(day, "cookie"), cookie, ADD_PRACTICE, []),
    device && record(day, practiceKey(day, "device"), device, ADD_PRACTICE, []),
  ]);
}

export function recordStripeMetric(source: string, identifier: string, at: number, metric: StripeMetric) {
  const day = jstDay(new Date(at));
  return record(day, stripeKey(day, source), identifier, ADD_STRIPE, [JSON.stringify(metric)]);
}

const count = (value: unknown): value is number =>
  typeof value === "number" && Number.isSafeInteger(value) && value >= 0;

export async function readGuestPracticeLimits(days: string[]) {
  const values = await pipeline(days.flatMap(day => [
    ["SCARD", practiceKey(day, "cookie")], ["SCARD", practiceKey(day, "device")],
  ]));
  if (!values?.every(count)) return null;
  return new Map(days.map((day, i) => [day, { cookie: values[i * 2] || null, device: values[i * 2 + 1] || null }]));
}

function stripeMetric(raw: unknown, qualificationFor: (value: unknown) => string): StripeMetric | null {
  if (typeof raw !== "string") return null;
  const metric: unknown = JSON.parse(raw);
  if (!metric || typeof metric !== "object" || !("qualification" in metric) || !("amount" in metric) || !("kind" in metric) ||
    typeof metric.qualification !== "string" || qualificationFor(metric.qualification) !== metric.qualification ||
    !count(metric.amount) || !(metric.kind === "trial" && metric.amount === 0 || metric.kind === "payment" && metric.amount > 0)) return null;
  return { qualification: metric.qualification, kind: metric.kind, amount: metric.amount };
}

export async function readStripeMetrics(days: string[]): Promise<Map<string, StripeMetric[]> | null> {
  const source = process.env.BILLING_SOURCE_INSTANCE;
  if (!source || !/^[a-zA-Z0-9][a-zA-Z0-9._-]{0,99}$/.test(source)) return null;
  const values = await pipeline(days.map(day => ["HVALS", stripeKey(day, source)]));
  if (!values) return null;
  const { executiveQualification } = await import("./executive-qualification");
  const rows = new Map<string, StripeMetric[]>();
  try {
    for (const [i, day] of days.entries()) {
      const items = values[i];
      if (!Array.isArray(items)) return null;
      const metrics = items.map(item => stripeMetric(item, executiveQualification));
      if (!metrics.every(metric => metric !== null)) return null;
      rows.set(day, metrics);
    }
    return rows;
  } catch {
    return null;
  }
}
