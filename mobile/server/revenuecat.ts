import "server-only";
import { createHmac, timingSafeEqual } from "node:crypto";
import { z } from "zod";
import { prisma } from "@/lib/db/prisma";
import { BillingError, MEMBERSHIP_CHECK_PENDING } from "@/lib/billing/domain";
import type { AppStorePurchaseState, Realm } from "@/lib/billing/subscription/domain";
import { requireMobileReady, mobileConfig } from "./config";
import { auditDuplicatePurchases } from "@/lib/billing/duplicate-purchase-runtime";

export function appUserIdentity(userId: string, secret: string) {
  if (secret.length < 32) throw new BillingError("mobile_identity_unconfigured", 503);
  return `kakomon_${createHmac("sha256", secret).update(`rc:v1:${userId}`).digest("hex")}`;
}
export function validWebhookAuthorization(actual: string | null, expected: string) {
  return expected.length >= 32 && actual !== null && Buffer.byteLength(actual) === Buffer.byteLength(expected)
    && timingSafeEqual(Buffer.from(actual), Buffer.from(expected));
}
const storeDate = z.iso.datetime({ offset: true });
const optionalStoreDate = z.string().nullable().optional();
const subscriberSchema = z.object({ subscriber: z.object({
  entitlements: z.record(z.string(), z.object({
    product_identifier: z.string(), expires_date: storeDate.nullable(),
    purchase_date: storeDate, grace_period_expires_date: optionalStoreDate,
  })),
  subscriptions: z.record(z.string(), z.object({
    store: z.string(), is_sandbox: z.boolean(), expires_date: storeDate.nullable(),
    refunded_at: optionalStoreDate, grace_period_expires_date: optionalStoreDate,
    billing_issues_detected_at: optionalStoreDate, unsubscribe_detected_at: optionalStoreDate,
  })),
}) });
type StoreConfig = { entitlement: string; productId: string; environment: string };
export type AppStoreAccessScope = "web" | "app";

function accessPolicy(c: ReturnType<typeof mobileConfig>, userId: string, scope: AppStoreAccessScope, now: number) {
  if (scope === "web") return { environment: "PRODUCTION", sandboxUntil: 0 };
  if (c.environment === "SANDBOX") return { environment: "SANDBOX", sandboxUntil: Infinity };
  const sandboxUntil = c.sandboxAccessUntil?.(userId, now) ?? 0;
  return { environment: sandboxUntil > now ? "APP_STORE" : "PRODUCTION", sandboxUntil };
}

const UNEXPECTED_SUBSCRIBER_RESPONSE = "mobile_verification_unexpected_response";
function parseSubscriber(body: unknown) {
  const parsed = subscriberSchema.safeParse(body);
  if (!parsed.success) {
    console.error("[revenuecat] unexpected subscriber shape", parsed.error.issues.slice(0, 5).map(issue => issue.path.join(".")).join(","));
    throw new BillingError(UNEXPECTED_SUBSCRIBER_RESPONSE, 503);
  }
  return parsed.data.subscriber;
}
type Subscriber = ReturnType<typeof parseSubscriber>;
function verifiedAppStoreSubscription(subscriber: Subscriber, config: StoreConfig) {
  if (!["PRODUCTION","SANDBOX","APP_STORE"].includes(config.environment)) return null;
  const sub = subscriber.subscriptions[config.productId];
  return sub && sub.store === "app_store" && !sub.refunded_at
    && (config.environment === "APP_STORE" || sub.is_sandbox === (config.environment === "SANDBOX")) ? sub : null;
}
function accessExpiration(subscriber: Subscriber, config: StoreConfig, now: number): string | null {
  const e = subscriber.entitlements[config.entitlement], sub = verifiedAppStoreSubscription(subscriber, config);
  if (!e || !sub || e.product_identifier !== config.productId || !e.expires_date || !sub.expires_date) return null;
  const regularEnd = Math.min(Date.parse(e.expires_date), Date.parse(sub.expires_date));
  // Only RevenueCat's verified App Store grace extends access; a billing issue
  // or cancellation alone never creates a new paid period.
  const subscriptionGrace=sub.grace_period_expires_date?Date.parse(sub.grace_period_expires_date):0;
  const entitlementGrace=e.grace_period_expires_date?Date.parse(e.grace_period_expires_date):subscriptionGrace;
  const graceEnd=Math.min(subscriptionGrace,entitlementGrace);
  const end=Math.max(regularEnd,Number.isFinite(graceEnd)?graceEnd:0);
  const purchased=Date.parse(e.purchase_date);
  if (!Number.isFinite(end) || end <= now || !Number.isFinite(purchased) || purchased > now) return null;
  return new Date(end).toISOString();
}
export function verifiedExpiration(body: unknown, config: StoreConfig, now: number): string | null {
  if (!["PRODUCTION","SANDBOX","APP_STORE"].includes(config.environment)) return null;
  return accessExpiration(parseSubscriber(body), config, now);
}
export function appStorePurchaseState(body: unknown, config: StoreConfig, now: number) {
  return purchaseStateForSubscriber(parseSubscriber(body), config, now);
}
function purchaseStateForSubscriber(subscriber: Subscriber, config: StoreConfig, now: number): AppStorePurchaseState {
  if (accessExpiration(subscriber, config, now)) return "active";
  const sub = verifiedAppStoreSubscription(subscriber, config);
  if (!sub?.expires_date) return null;
  const expiration = Date.parse(sub.expires_date);
  if (expiration > now) return "processing";
  const billingIssue = Date.parse(sub.billing_issues_detected_at ?? "");
  const unsubscribe = Date.parse(sub.unsubscribe_detected_at ?? "");
  // Apple may retry a lapsed renewal for up to 60 days. This affects purchases only.
  if (billingIssue <= now && !(unsubscribe < billingIssue) && now < expiration + 60 * 86400000) return "processing";
  return null;
}

async function fetchSubscriber(appUserId: string, apiKey: string, transport: typeof fetch): Promise<Subscriber | null> {
  const response = await transport(`https://api.revenuecat.com/v1/subscribers/${encodeURIComponent(appUserId)}`, {
    headers: { Authorization: `Bearer ${apiKey}`, Accept: "application/json" }, cache: "no-store", signal: AbortSignal.timeout(8000), redirect: "error",
  });
  if (response.status === 404) return null;
  if (!response.ok) {
    console.error("[revenuecat] subscriber lookup failed", response.status);
    throw new BillingError(`mobile_verification_unavailable_${response.status}`, 503);
  }
  let body: unknown;
  try {
    body = await response.json();
  } catch (error) {
    if (!(error instanceof SyntaxError)) throw error;
    throw new BillingError(UNEXPECTED_SUBSCRIBER_RESPONSE, 503);
  }
  // Only an HTTP 404 represents an absent subscriber. Successful responses must supply a document.
  return parseSubscriber(body);
}

// The subscriber document has one entry per product. A Sandbox entry cannot
// revoke or extend a previously verified production period for that product.
function retainedProduction(account: Pick<AccountRow, "productionExpiresAt" | "checkedAt">, subscriber: Subscriber | null, productId: string, now: number) {
  const sub = subscriber?.subscriptions[productId];
  return sub?.store === "app_store" && sub.is_sandbox && account.checkedAt
    && account.productionExpiresAt && account.productionExpiresAt.getTime() > now ? account.productionExpiresAt : null;
}

async function accountForUser(userId: string) {
  const [account] = await prisma.$queryRawUnsafe<AccountRow[]>('SELECT * FROM "MobileRevenueCatAccount" WHERE "userId"=$1', userId);
  return account;
}

/** Callers hold the billing lock. Never start a duplicate-purchase audit here. */
export async function readAppStorePurchaseStatus(userId: string, mode: Realm): Promise<AppStorePurchaseState> {
  let account = await accountForUser(userId);
  for (let attempt = 0; attempt < 4; attempt++) {
    if (!account) return null;
    const c = requireMobileReady();
    const subscriber = await fetchSubscriber(account.appUserId, c.apiKey, fetch);
    if (mode !== "stripe-live") {
      return subscriber && purchaseStateForSubscriber(subscriber, { ...c, environment: "SANDBOX" }, Date.now());
    }
    // A webhook may have revoked or restored the purchase during the lookup.
    const latest = await accountForUser(userId);
    if (!latest) return null;
    if (account.appUserId !== latest.appUserId || account.checkedAt?.getTime() !== latest.checkedAt?.getTime()) {
      account = latest;
      continue;
    }
    const now = Date.now();
    if (retainedProduction(latest, subscriber, c.productId, now)) return "active";
    const state = subscriber && purchaseStateForSubscriber(subscriber, { ...c, environment: "PRODUCTION" }, now);
    if (state === "active" || !latest.productionExpiresAt || latest.productionExpiresAt.getTime() <= now) return state;
    // A confirmed loss of access must also invalidate the cached paid period.
    if (await writeSnapshot(latest, { expiresAt: null, productionExpiresAt: null, sandboxExpiresAt: null }, now)) return state;
    account = await accountForUser(userId);
  }
  throw new BillingError("mobile_verification_unavailable", 503);
}

export async function appStorePurchaseStatus(userId: string, requireVerification = false, scope: AppStoreAccessScope = "app"): Promise<AppStorePurchaseState> {
  const config = mobileConfig();
  if ((!requireVerification && !config.enabled) || (scope === "web" && config.environment === "SANDBOX")) return null;
  const c = requireMobileReady();
  for (let attempt = 0; attempt < 4; attempt++) {
    const account = await ensureRevenueCatAccount(userId);
    const subscriber = await fetchSubscriber(account.appUserId, c.apiKey, fetch), now = Date.now();
    const { environment } = accessPolicy(c, userId, scope, now);
    const state = environment !== "SANDBOX" && retainedProduction(account, subscriber, c.productId, now)
      ? "active" : subscriber && purchaseStateForSubscriber(subscriber, { ...c, environment }, now);
    // Fence revocations and approvals alike, even before the webhook arrives.
    if (await saveRevenueCatSnapshot(account, subscriber, c, now)) return state;
  }
  throw new BillingError("mobile_verification_unavailable", 503);
}
export async function appStorePurchaseCheck(userId: string, activeCode = "app_store_subscription_exists", mode?: Realm, scope: AppStoreAccessScope = "web") {
  const state = mode ? await readAppStorePurchaseStatus(userId, mode) : await appStorePurchaseStatus(userId, false, scope);
  if (state) throw new BillingError(state === "active" ? activeCode : "app_store_purchase_pending", 409);
}
interface AccountRow {
  userId: string; appUserId: string; expiresAt: Date | null; checkedAt: Date | null;
  productionExpiresAt: Date | null; sandboxExpiresAt: Date | null;
}
export async function ensureRevenueCatAccount(userId: string) {
  const c = requireMobileReady(), appUserId = appUserIdentity(userId, c.identitySecret);
  // Practice revalidates the persisted snapshot on every check. Existing
  // accounts need no write; the first creation remains safe across requests.
  let account = await accountForUser(userId);
  if (!account) {
    await prisma.$executeRawUnsafe('INSERT INTO "MobileRevenueCatAccount" ("userId", "appUserId") VALUES ($1,$2) ON CONFLICT ("userId") DO NOTHING', userId, appUserId);
    account = await accountForUser(userId);
  }
  if (account?.appUserId !== appUserId) throw new BillingError("mobile_identity_conflict", 503);
  return account;
}
type StoreExpiries = Pick<AccountRow, "productionExpiresAt" | "sandboxExpiresAt">;

function permittedExpiry(row: StoreExpiries, policy: ReturnType<typeof accessPolicy>, now: number) {
  const production = policy.environment === "SANDBOX" ? null : row.productionExpiresAt;
  if (production && production.getTime() > now) return production;
  if (policy.sandboxUntil > now && row.sandboxExpiresAt) {
    return new Date(Math.min(row.sandboxExpiresAt.getTime(), policy.sandboxUntil));
  }
  return production;
}

async function saveRevenueCatSnapshot(before: AccountRow, subscriber: Subscriber | null, c: ReturnType<typeof mobileConfig>, now: number, retryOverlapAudit = false) {
  const expiry = (environment: string) => {
    const date = subscriber && accessExpiration(subscriber, { ...c, environment }, now);
    return date ? new Date(date) : null;
  };
  const productionExpiresAt = expiry("PRODUCTION") ?? retainedProduction(before, subscriber, c.productId, now);
  const sandboxExpiresAt = expiry("SANDBOX");
  // Store receipt dates independently of the current tester list. The legacy
  // column records the verified period, never permission to use it.
  const expiresAt = c.environment === "SANDBOX" ? sandboxExpiresAt : productionExpiresAt ?? sandboxExpiresAt;
  const saved = await writeSnapshot(before, { expiresAt, productionExpiresAt, sandboxExpiresAt }, now);
  if (saved && (productionExpiresAt || sandboxExpiresAt)) {
    await auditDuplicatePurchases(saved.userId, { retryOnFailure: retryOverlapAudit });
  }
  return saved;
}

async function writeSnapshot(before: AccountRow, dates: StoreExpiries & { expiresAt: Date | null }, now: number) {
  const { expiresAt, productionExpiresAt, sandboxExpiresAt } = dates;
  const checkedAt = new Date(Math.max(now, (before.checkedAt?.getTime() ?? 0) + 1));
  // Fence concurrent refreshes, including two that finish in the same ms.
  const [saved] = await prisma.$queryRawUnsafe<AccountRow[]>(`UPDATE "MobileRevenueCatAccount"
    SET "expiresAt"=$2, "checkedAt"=$3, "productionExpiresAt"=$4, "sandboxExpiresAt"=$5
    WHERE "appUserId"=$1 AND "userId"=$7 AND "checkedAt" IS NOT DISTINCT FROM $6::timestamptz
    RETURNING "userId","appUserId","expiresAt","checkedAt","productionExpiresAt","sandboxExpiresAt"`, before.appUserId, expiresAt, checkedAt,
  productionExpiresAt, sandboxExpiresAt, before.checkedAt, before.userId);
  return saved;
}

/** Retry if another request saved a snapshot while RevenueCat was responding. */
export async function refreshRevenueCat(appUserId: string, { transport = fetch, retryOverlapAudit = false } = {}) {
  const c = requireMobileReady();
  for (let attempt = 0; attempt < 4; attempt++) {
    const [before] = await prisma.$queryRawUnsafe<AccountRow[]>('SELECT * FROM "MobileRevenueCatAccount" WHERE "appUserId"=$1', appUserId);
    if (!before) return null;
    const subscriber = await fetchSubscriber(appUserId, c.apiKey, transport), now = Date.now();
    const saved = await saveRevenueCatSnapshot(before, subscriber, c, now, retryOverlapAudit);
    if (saved) return saved;
  }
  throw new BillingError("mobile_verification_unavailable", 503);
}
type AccessOptions = { scope?: AppStoreAccessScope; fresh?: boolean; allowStoredStudyAccess?: boolean };

function needsStoreClassification(row: AccountRow) {
  return !!row.expiresAt && !row.productionExpiresAt && !row.sandboxExpiresAt;
}

export async function revenueCatAccess(userId: string, { scope = "web", fresh = false, allowStoredStudyAccess = false }: AccessOptions = {}) {
  const config = mobileConfig();
  if (!config.enabled || (scope === "web" && config.environment === "SANDBOX")) return null;
  const account = await ensureRevenueCatAccount(userId);
  const now = Date.now();
  const checkedAt = account.checkedAt?.getTime() ?? 0;
  const expiresForScope = (row: AccountRow, at = Date.now()) =>
    permittedExpiry(row, accessPolicy(config, userId, scope, at), at);
  // A legacy writer could revoke or shorten just the app period. Resolve the
  // conflicting dates with RevenueCat before relying on the Sandbox receipt.
  const conflictingSandbox = (row: AccountRow, expiry: Date | null) =>
    !!expiry && !row.productionExpiresAt && (!row.expiresAt || row.expiresAt < expiry);
  const expiresAt = expiresForScope(account, now);
  if (!fresh && account.checkedAt && now - checkedAt <= 60_000
    && !needsStoreClassification(account) && !conflictingSandbox(account, expiresAt)
    && (!expiresAt || expiresAt.getTime() > now)) {
    return expiresAt ? { ...account, expiresAt } : null;
  }

  let row: AccountRow | null;
  try {
    row = await refreshRevenueCat(account.appUserId);
  } catch (error) {
    const temporary = error instanceof TypeError || (error instanceof Error && error.name === "TimeoutError")
      || (error instanceof BillingError && (error.code === UNEXPECTED_SUBSCRIBER_RESPONSE
        || /^mobile_verification_unavailable_(429|5\d\d)$/.test(error.code)));
    if (fresh || !temporary) throw error;
    if (!allowStoredStudyAccess) {
      if (needsStoreClassification(account)) throw new BillingError(MEMBERSHIP_CHECK_PENDING, 503);
      throw error;
    }
    // Re-read after a failed lookup because a concurrent refresh may have changed the snapshot.
    row = await ensureRevenueCatAccount(userId);
    const stored = expiresForScope(row);
    if (needsStoreClassification(row) || !row.checkedAt
      || ((!stored || conflictingSandbox(row, stored)) && row.checkedAt.getTime() <= checkedAt)) {
      throw new BillingError(MEMBERSHIP_CHECK_PENDING, 503);
    }
    if (conflictingSandbox(row, stored)) return null;
  }
  const verifiedExpiry = row && expiresForScope(row);
  if (!row || (verifiedExpiry && verifiedExpiry.getTime() <= Date.now())) {
    throw new BillingError(MEMBERSHIP_CHECK_PENDING, 503);
  }
  return verifiedExpiry ? { ...row, expiresAt: verifiedExpiry } : null;
}
