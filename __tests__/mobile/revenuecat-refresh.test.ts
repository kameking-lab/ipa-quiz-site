// @vitest-environment node
import { PGlite } from "@electric-sql/pglite";
import { generateKeyPairSync } from "node:crypto";
import { readFileSync } from "node:fs";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { APP_REVIEW_USER_ID } from "@/lib/auth/app-review-config";
import { verifyLease } from "@/mobile/src/lease";

const db = vi.hoisted(() => ({ query: vi.fn(), execute: vi.fn() }));
vi.mock("@/lib/db/prisma", () => ({ prisma: { $queryRawUnsafe: db.query, $executeRawUnsafe: db.execute } }));
vi.mock("@/lib/billing/duplicate-purchase-runtime", () => ({ auditDuplicatePurchases: async () => {} }));
const session = vi.hoisted(() => ({ user: { id: "alice" }, mobileSession: true, reviewVersion: "" }));
vi.mock("@/lib/billing/runtime", () => ({
  optionalBillingSession: async () => session, sameOrigin: () => {},
  billingRuntime: () => ({ service: { status: async () => ({ entitled: false }) } }),
  json: (body: unknown) => Response.json(body),
  billingFailure: (e: { status: number; code: string }) => Response.json({ error: e.code }, { status: e.status }),
}));
vi.mock("@/lib/billing/subscription/config", () => ({ monthlySelected: () => false }));
vi.mock("@/lib/billing/subscription/runtime", () => ({ monthlyRuntime: vi.fn() }));
vi.mock("@/mobile/server/catalog", () => ({
  examCatalog: async () => ({ code: "ip", revision: "abc" }), examContent: async () => [{ id: "q1" }],
}));
vi.mock("@/mobile/server/config", async importOriginal => {
  const { mobileConfig } = await importOriginal<typeof import("@/mobile/server/config")>();
  const config = () => mobileConfig({
    NODE_ENV: "production", MOBILE_IAP_ENABLED: "true", MOBILE_RC_SECRET_KEY: "fixture",
    MOBILE_RC_IDENTITY_SECRET: "public-fixture-identity-for-testing", MOBILE_RC_PRODUCT_ID: "monthly",
    MOBILE_RC_ENTITLEMENT: "pro", MOBILE_RC_SANDBOX_USER_IDS: process.env.MOBILE_RC_SANDBOX_USER_IDS,
    MOBILE_LEASE_PRIVATE_KEY: keys.privateKey, MOBILE_LEASE_PUBLIC_KEY: keys.publicKey,
  });
  return { mobileConfig: config, requireMobileReady: config };
});

import { appStorePurchaseCheck, appStorePurchaseStatus, readAppStorePurchaseStatus, refreshRevenueCat, revenueCatAccess } from "@/mobile/server/revenuecat";
import { download, status } from "@/mobile/server/routes";

const keys = generateKeyPairSync("ec", {
  namedCurve: "prime256v1", privateKeyEncoding: { type: "pkcs8", format: "pem" }, publicKeyEncoding: { type: "spki", format: "pem" },
});
beforeEach(() => {
  // Existing Sandbox approval and outage fixtures represent a designated tester.
  vi.stubEnv("MOBILE_RC_SANDBOX_USER_IDS", "alice");
  session.user.id = "alice";
  session.mobileSession = true;
  session.reviewVersion = "";
});
afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); });

async function setupAccounts(pg: PGlite) {
  await pg.exec('CREATE TABLE "User" (id TEXT PRIMARY KEY); INSERT INTO "User" VALUES (\'alice\');');
  for (const migration of ["20261104000000_mobile_revenuecat", "20261104020000_mobile_store_environments"]) {
    await pg.exec(readFileSync(`prisma/migrations/${migration}/migration.sql`, "utf8"));
  }
  db.query.mockImplementation(async (sql: string, ...values: unknown[]) => (await pg.query(sql, values)).rows);
  db.execute.mockImplementation(async (sql: string, ...values: unknown[]) => (await pg.query(sql, values)).affectedRows);
}

it("does not persist a stale paid snapshot after another RevenueCat refresh has cleared it", async () => {
  const pg = new PGlite();
  const started = Promise.withResolvers<void>(), resume = Promise.withResolvers<void>();
  const expiresDate = new Date(Date.now() + 86400000).toISOString();
  const paid = { subscriber: {
    entitlements: { pro: { product_identifier: "monthly", expires_date: expiresDate, purchase_date: new Date(0).toISOString() } },
    subscriptions: { monthly: { store: "app_store", is_sandbox: true, expires_date: expiresDate } },
  } };
  const slow = vi.fn<typeof fetch>()
    .mockImplementationOnce(async () => {
      started.resolve();
      await resume.promise;
      return Response.json(paid);
    })
    .mockImplementation(async () => new Response(null, { status: 404 }));
  try {
    await setupAccounts(pg);
    await pg.exec('INSERT INTO "MobileRevenueCatAccount" ("userId","appUserId") VALUES (\'alice\',\'fixture-account\');');
    const delayed = refreshRevenueCat("fixture-account", { transport: slow });
    await started.promise;
    try {
      await expect(refreshRevenueCat("fixture-account", { transport: async () => new Response(null, { status: 404 }) }))
        .resolves.toMatchObject({ expiresAt: null });
    } finally { resume.resolve(); }
    await expect(delayed).resolves.toMatchObject({ expiresAt: null });
    expect(slow).toHaveBeenCalledTimes(2);
  } finally {
    await pg.close();
  }
});

it("makes a newly approved purchase accessible as soon as its receipt is verified", async () => {
  const pg = new PGlite();
  try {
    await setupAccounts(pg);
    const expiresAt = new Date(Date.now() + 86400000);
    const lookup = vi.fn()
      .mockResolvedValueOnce(Response.json({ subscriber: { entitlements: {}, subscriptions: {} } }))
      .mockResolvedValueOnce(Response.json({ subscriber: {
        entitlements: { pro: { product_identifier: "monthly", expires_date: expiresAt.toISOString(), purchase_date: new Date().toISOString() } },
        subscriptions: { monthly: { store: "app_store", is_sandbox: true, expires_date: expiresAt.toISOString() } },
      } }));
    vi.stubGlobal("fetch", lookup);

    await expect(appStorePurchaseStatus("alice", true)).resolves.toBeNull();
    await expect(appStorePurchaseStatus("alice", true)).resolves.toBe("active");
    await expect(revenueCatAccess("alice", { scope: "app" })).resolves.toMatchObject({ userId: "alice", expiresAt });
    await expect(revenueCatAccess("alice")).resolves.toBeNull();
    expect(lookup).toHaveBeenCalledTimes(2);
  } finally {
    await pg.close();
  }
});

it.each([true, false])("isolates a verified is_sandbox=%s purchase on fresh, cached and expired reads", async isSandbox => {
  const pg = new PGlite();
  try {
    await setupAccounts(pg);
    const expiresAt = new Date(Date.now() + 60_000);
    const paid = { subscriber: {
      entitlements: { pro: { product_identifier: "monthly", expires_date: expiresAt.toISOString(), purchase_date: new Date(0).toISOString() } },
      subscriptions: { monthly: { store: "app_store", is_sandbox: isSandbox, expires_date: expiresAt.toISOString() } },
    } };
    const lookup = vi.fn(async () => Response.json(paid));
    vi.stubGlobal("fetch", lookup);

    await expect(revenueCatAccess("alice", { scope: "app", fresh: true })).resolves.toMatchObject({ expiresAt });
    const web = await revenueCatAccess("alice");
    expect(web?.expiresAt ?? null).toEqual(isSandbox ? null : expiresAt);
    expect(lookup).toHaveBeenCalledTimes(1);
    await expect(appStorePurchaseStatus("alice", false, "web")).resolves.toBe(isSandbox ? null : "active");

    // Expired rights never survive provider downtime, including the stored-study fallback.
    const expired = new Date(Date.now() - 1000);
    await pg.query('UPDATE "MobileRevenueCatAccount" SET "expiresAt"=$1, "productionExpiresAt"=$2, "sandboxExpiresAt"=$3',
      [expired, isSandbox ? null : expired, isSandbox ? expired : null]);
    lookup.mockImplementation(async () => new Response(null, { status: 503 }));
    await expect(revenueCatAccess("alice", { scope: "app", allowStoredStudyAccess: true }))
      .rejects.toMatchObject({ code: "membership_check_pending" });
    const webFallback = revenueCatAccess("alice", { allowStoredStudyAccess: true });
    if (isSandbox) await expect(webFallback).resolves.toBeNull();
    else await expect(webFallback).rejects.toMatchObject({ code: "membership_check_pending" });
    lookup.mockImplementation(async () => new Response(null, { status: 404 }));
    await expect(revenueCatAccess("alice", { scope: "app" })).resolves.toBeNull();
  } finally { await pg.close(); }
});

it("keeps unclassified legacy purchases pending until the store confirms their environment", async () => {
  const pg = new PGlite();
  try {
    await setupAccounts(pg);
    vi.stubGlobal("fetch", vi.fn(async () => new Response(null, { status: 404 })));
    await revenueCatAccess("alice", { fresh: true });
    await pg.query('UPDATE "MobileRevenueCatAccount" SET "expiresAt"=$1', [new Date(Date.now() + 60_000)]);
    vi.stubGlobal("fetch", vi.fn(async () => new Response(null, { status: 503 })));
    await expect(revenueCatAccess("alice")).rejects.toMatchObject({ code: "membership_check_pending", status: 503 });
    await expect(revenueCatAccess("alice", { allowStoredStudyAccess: true }))
      .rejects.toMatchObject({ code: "membership_check_pending", status: 503 });
    vi.stubGlobal("fetch", vi.fn(async () => new Response(null, { status: 404 })));
    await expect(revenueCatAccess("alice", { allowStoredStudyAccess: true })).resolves.toBeNull();
  } finally { await pg.close(); }
});

it("uses the saved study expiry for 429, 5xx and timeout while keeping purchase verification strict", async () => {
  const pg = new PGlite();
  try {
    await setupAccounts(pg);
    const expiresAt = new Date(Date.now() + 86_400_000);
    const paid = { subscriber: {
      entitlements: { pro: { product_identifier: "monthly", expires_date: expiresAt.toISOString(), purchase_date: new Date(0).toISOString() } },
      subscriptions: { monthly: { store: "app_store", is_sandbox: true, expires_date: expiresAt.toISOString() } },
    } };
    const transport = vi.fn<typeof fetch>().mockResolvedValueOnce(Response.json(paid))
      .mockImplementation(async () => new Response(null, { status: 503 }));
    vi.stubGlobal("fetch", transport);
    await appStorePurchaseStatus("alice", true);
    const setChecked = (age: number) => pg.query('UPDATE "MobileRevenueCatAccount" SET "checkedAt"=$1', [new Date(Date.now() - age)]);
    await setChecked(86_400_000);
    await expect(revenueCatAccess("alice", { scope: "app", allowStoredStudyAccess: true })).resolves.toMatchObject({ expiresAt });
    await expect(revenueCatAccess("alice", { scope: "app", fresh: true })).rejects.toThrow();
    transport.mockResolvedValueOnce(new Response(null, { status: 429 }));
    await expect(revenueCatAccess("alice", { scope: "app", allowStoredStudyAccess: true })).resolves.toMatchObject({ expiresAt });
    transport.mockRejectedValueOnce(new DOMException("test timeout", "TimeoutError"));
    await expect(revenueCatAccess("alice", { scope: "app", allowStoredStudyAccess: true })).resolves.toMatchObject({ expiresAt });
    transport.mockResolvedValueOnce(new Response(null, { status: 401 }));
    await expect(revenueCatAccess("alice", { scope: "app", allowStoredStudyAccess: true })).rejects.toThrow();
    transport.mockImplementationOnce(async () => {
      await pg.query('UPDATE "MobileRevenueCatAccount" SET "expiresAt"=NULL, "checkedAt"=$1', [new Date()]);
      return new Response(null, { status: 503 });
    });
    await expect(revenueCatAccess("alice", { scope: "app", allowStoredStudyAccess: true })).resolves.toBeNull();
    // An old negative snapshot cannot stand in for a failed recheck.
    await setChecked(86_400_000);
    transport.mockResolvedValueOnce(new Response(null, { status: 503 }));
    await expect(revenueCatAccess("alice", { scope: "app", allowStoredStudyAccess: true })).rejects.toMatchObject({ code: "membership_check_pending", status: 503 });
    // A first-time account has no verified snapshot at all.
    await pg.exec('DELETE FROM "MobileRevenueCatAccount" WHERE "userId"=\'alice\'');
    transport.mockResolvedValueOnce(new Response(null, { status: 429 }));
    await expect(revenueCatAccess("alice", { scope: "app", allowStoredStudyAccess: true })).rejects.toMatchObject({ code: "membership_check_pending", status: 503 });
    // The checked snapshot can still be recent when a paid period turns over.
    await pg.query('UPDATE "MobileRevenueCatAccount" SET "expiresAt"=$1, "checkedAt"=$2',
      [new Date(Date.now() - 1_000), new Date()]);
    transport.mockRejectedValueOnce(new DOMException("test timeout", "TimeoutError"));
    await expect(revenueCatAccess("alice", { scope: "app", allowStoredStudyAccess: true })).rejects.toMatchObject({ code: "membership_check_pending", status: 503 });
    transport.mockResolvedValueOnce(Response.json(paid));
    await expect(revenueCatAccess("alice", { scope: "app", allowStoredStudyAccess: true })).resolves.toMatchObject({ expiresAt });
    await pg.query('UPDATE "MobileRevenueCatAccount" SET "expiresAt"=$1', [new Date(Date.now() - 1_000)]);
    transport.mockResolvedValueOnce(new Response(null, { status: 404 }));
    await expect(revenueCatAccess("alice", { scope: "app", allowStoredStudyAccess: true })).resolves.toBeNull();
  } finally { await pg.close(); }
});

it("persists snapshots only for verified subscriber documents or a 404", async () => {
  const pg = new PGlite();
  try {
    await setupAccounts(pg);
    const expiresAt = new Date(Date.now() + 86_400_000);
    const paid = { subscriber: {
      entitlements: { pro: { product_identifier: "monthly", expires_date: expiresAt.toISOString(), purchase_date: new Date(0).toISOString() } },
      subscriptions: { monthly: { store: "app_store", is_sandbox: true, expires_date: expiresAt.toISOString() } },
    } };
    const verifiedFree = { subscriber: { entitlements: {}, subscriptions: {} } };
    const lookup = vi.fn<typeof fetch>();
    vi.stubGlobal("fetch", lookup);
    const snapshot = async () => (await pg.query(
      'SELECT "expiresAt", "productionExpiresAt", "sandboxExpiresAt", "checkedAt" FROM "MobileRevenueCatAccount" WHERE "userId"=$1',
      ["alice"],
    )).rows[0];
    const oldCheck = new Date(Date.now() - 61_000);

    for (const invalidResponse of [
      () => Response.json(null),
      () => Response.json(false),
      () => Response.json({ subscriber: { entitlements: {} } }),
      () => Response.json({ subscriber: { ...paid.subscriber, subscriptions: {
        monthly: { ...paid.subscriber.subscriptions.monthly, expires_date: "unparseable expiry" },
      } } }),
      () => new Response("{", { status: 200 }),
      () => new Response(null, { status: 204 }),
    ]) {
      lookup.mockImplementation(async () => Response.json(paid));
      await expect(revenueCatAccess("alice", { scope: "app", fresh: true })).resolves.toMatchObject({ expiresAt });
      await pg.query('UPDATE "MobileRevenueCatAccount" SET "checkedAt"=$1', [oldCheck]);
      const verified = { expiresAt, sandboxExpiresAt: expiresAt, productionExpiresAt: null, checkedAt: oldCheck };
      expect(await snapshot()).toEqual(verified);
      lookup.mockImplementation(async () => invalidResponse());
      const error = { code: "mobile_verification_unexpected_response", status: 503 };
      await expect.soft(revenueCatAccess("alice", { scope: "app", allowStoredStudyAccess: true })).resolves.toMatchObject({ expiresAt });
      expect.soft(await snapshot()).toEqual(verified);
      await expect.soft(revenueCatAccess("alice", { scope: "app", fresh: true })).rejects.toMatchObject(error);
      await expect.soft(appStorePurchaseStatus("alice", true)).rejects.toMatchObject(error);
      await expect.soft(readAppStorePurchaseStatus("alice", "stripe-test")).rejects.toMatchObject(error);
      expect.soft(await snapshot()).toEqual(verified);
    }

    for (const freeResponse of [
      () => Response.json(verifiedFree),
      () => new Response(null, { status: 404 }),
    ]) {
      lookup.mockImplementation(async () => Response.json(paid));
      await expect(revenueCatAccess("alice", { scope: "app", fresh: true })).resolves.toMatchObject({ expiresAt });
      await pg.query('UPDATE "MobileRevenueCatAccount" SET "checkedAt"=$1', [oldCheck]);
      lookup.mockImplementation(async () => freeResponse());
      await expect(revenueCatAccess("alice", { scope: "app", allowStoredStudyAccess: true })).resolves.toBeNull();
      expect(await snapshot()).toMatchObject({ expiresAt: null, sandboxExpiresAt: null, productionExpiresAt: null });
      expect(await snapshot()).not.toMatchObject({ checkedAt: oldCheck });
    }
  } finally {
    await pg.close();
  }
});

function receipt(sandbox: boolean, end: Date, refunded = false) {
  const expires_date = end.toISOString();
  return Response.json({ subscriber: {
    entitlements: { pro: { product_identifier: "monthly", expires_date, purchase_date: new Date(0).toISOString() } },
    subscriptions: { monthly: { store: "app_store", is_sandbox: sandbox, expires_date,
      refunded_at: refunded ? new Date().toISOString() : null } },
  } });
}

const headers = { "X-Kakomon-Native": "ios", "X-TestFlight": "true" };
const membership = (method = "GET") => status(new Request("https://site.test/api/mobile/entitlement?sandbox=true", { method, headers }));
const materials = () => download(new Request("https://site.test/api/mobile/download?exam=ip&userId=alice", { headers }));

it.each(["refund", "expiry", "missing subscriber", "refund during Web check"])(
  "does not restore production access from a later Sandbox receipt after %s", async reason => {
    const pg = new PGlite();
    try {
      await setupAccounts(pg);
      vi.stubEnv("MOBILE_RC_SANDBOX_USER_IDS", undefined);
      const end = new Date(Date.now() + 3_600_000);
      const lookup = vi.fn<typeof fetch>(async () => receipt(true, end))
        .mockResolvedValueOnce(receipt(false, end));
      vi.stubGlobal("fetch", lookup);
      await expect(appStorePurchaseStatus("alice", true)).resolves.toBe("active");
      expect((await materials()).status).toBe(200);

      lookup.mockResolvedValueOnce(reason === "missing subscriber" ? new Response(null, { status: 404 })
        : reason === "expiry" ? receipt(false, new Date(Date.now() - 1)) : receipt(false, end, true));
      const check = reason === "refund during Web check"
        ? readAppStorePurchaseStatus("alice", "stripe-live") : appStorePurchaseStatus("alice", true);
      await expect(check).resolves.toBeNull();
      expect((await materials()).status).toBe(403);
      await expect(appStorePurchaseStatus("alice", true)).resolves.toBeNull();
      await expect(readAppStorePurchaseStatus("alice", "stripe-live")).resolves.toBeNull();
      await expect(revenueCatAccess("alice", { scope: "app", fresh: true })).resolves.toBeNull();
      expect((await materials()).status).toBe(403);
      expect(await (await membership()).json()).toMatchObject({ entitlement: { entitled: false, lease: null } });
    } finally { await pg.close(); }
  },
);

it("rechecks a production period revoked during a Web overlap lookup", async () => {
  const pg = new PGlite();
  try {
    await setupAccounts(pg);
    const end = new Date(Date.now() + 3_600_000);
    const lookup = vi.fn<typeof fetch>(async () => receipt(true, end))
      .mockResolvedValueOnce(receipt(false, end));
    vi.stubGlobal("fetch", lookup);
    const paid = await revenueCatAccess("alice", { fresh: true });
    expect(paid?.expiresAt).toEqual(end);
    lookup.mockImplementationOnce(async () => {
      await expect(refreshRevenueCat(paid!.appUserId, { transport: async () => receipt(false, end, true) }))
        .resolves.toMatchObject({ productionExpiresAt: null });
      return receipt(true, end);
    });
    await expect(readAppStorePurchaseStatus("alice", "stripe-live")).resolves.toBeNull();
    expect(lookup).toHaveBeenCalledTimes(3);
    await expect(revenueCatAccess("alice")).resolves.toBeNull();
  } finally { await pg.close(); }
});

it("applies TestFlight additions and removals to cached receipts and offline study fallback", async () => {
  const pg = new PGlite();
  try {
    await setupAccounts(pg);
    vi.stubEnv("MOBILE_RC_SANDBOX_USER_IDS", undefined);
    const end = new Date(Date.now() + 3_600_000);
    const lookup = vi.fn<typeof fetch>().mockResolvedValueOnce(receipt(true, end)).mockRejectedValue(new TypeError("offline"));
    vi.stubGlobal("fetch", lookup);
    await expect(revenueCatAccess("alice", { scope: "app", fresh: true })).resolves.toBeNull();
    expect((await materials()).status).toBe(403);
    vi.stubEnv("MOBILE_RC_SANDBOX_USER_IDS", "alice");
    const checkDownload = async () => {
      const response = await materials();
      expect(response.status).toBe(200);
      const { entitlement } = await response.json();
      await expect(verifyLease(entitlement.lease, keys.publicKey, "alice")).resolves.toMatchObject({ expiresAt: end.getTime() });
    };
    await checkDownload();
    await expect(revenueCatAccess("alice")).resolves.toBeNull();
    vi.stubEnv("MOBILE_RC_SANDBOX_USER_IDS", undefined);
    expect((await materials()).status).toBe(403);
    expect(lookup).toHaveBeenCalledTimes(1);

    await pg.query('UPDATE "MobileRevenueCatAccount" SET "checkedAt"=$1', [new Date(Date.now() - 61_000)]);
    vi.stubEnv("MOBILE_RC_SANDBOX_USER_IDS", "alice");
    await checkDownload();
    vi.stubEnv("MOBILE_RC_SANDBOX_USER_IDS", undefined);
    expect((await materials()).status).toBe(503);
    expect(lookup).toHaveBeenCalledTimes(3);
  } finally { await pg.close(); }
});

it.each([
  { role: "regular", id: "ali", allowed: false },
  { role: "TestFlight", id: "alice", allowed: true },
  { role: "App Review", id: APP_REVIEW_USER_ID, allowed: true },
])("checks receipts, downloads and signed leases for $role", async ({ id, allowed }) => {
  const pg = new PGlite();
  try {
    await setupAccounts(pg);
    if (id !== "alice") await pg.query('INSERT INTO "User" VALUES ($1)', [id]);
    session.user.id = id;
    const reviewEnd = new Date(Date.now() + 600_000);
    const productionEnd = new Date(Date.now() + 3_600_000);
    const sandboxEnd = new Date(Date.now() + 7_200_000);
    const sandboxLimit = id === APP_REVIEW_USER_ID ? reviewEnd : sandboxEnd;
    vi.stubEnv("MOBILE_RC_SANDBOX_USER_IDS", " other, alice ,");
    if (id === APP_REVIEW_USER_ID) {
      session.reviewVersion = "verified-session";
      for (const [name, value] of Object.entries({
        APP_REVIEW_LOGIN_ENABLED: "true", APP_REVIEW_EXPIRES_AT: reviewEnd.toISOString(),
        APP_REVIEW_CODE_SHA256: "a".repeat(64), AUTH_URL: "https://site.test", AUTH_SECRET: "fixture",
        DATABASE_URL: "fixture", KV_REST_API_URL: "https://kv.invalid", KV_REST_API_TOKEN: "fixture",
      })) vi.stubEnv(name, value);
    }
    const lookup = vi.fn<typeof fetch>(async () => receipt(true, sandboxEnd));
    vi.stubGlobal("fetch", lookup);
    const stale = () => pg.query('UPDATE "MobileRevenueCatAccount" SET "checkedAt"=$1', [new Date(Date.now() - 61_000)]);
    async function checkAccess(response: Response, end: Date | null) {
      expect(response.status).toBe(200);
      const { entitlement } = await response.json();
      if (!end) {
        expect(entitlement).toMatchObject({ entitled: false, lease: null, source: "free" });
        return;
      }
      expect(entitlement).toMatchObject({ entitled: true, source: "app-store", expiresAt: end.toISOString() });
      await expect(verifyLease(entitlement.lease, keys.publicKey, id)).resolves.toMatchObject({ expiresAt: end.getTime() });
    }

    await expect(appStorePurchaseStatus(id, true)).resolves.toBe(allowed ? "active" : null);
    await checkAccess(await membership("POST"), allowed ? sandboxLimit : null);
    lookup.mockClear();
    await checkAccess(await membership(), allowed ? sandboxLimit : null);
    if (allowed) await checkAccess(await materials(), sandboxLimit);
    else expect((await materials()).status).toBe(403);
    session.mobileSession = false;
    await checkAccess(await membership(), null);
    expect((await materials()).status).toBe(403);
    session.mobileSession = true;
    if (id === APP_REVIEW_USER_ID) {
      session.reviewVersion = "";
      await checkAccess(await membership(), null);
      expect((await materials()).status).toBe(403);
      session.reviewVersion = "verified-session";
    }
    expect(lookup).not.toHaveBeenCalled();

    await stale();
    lookup.mockRejectedValue(new TypeError("offline"));
    if (allowed) await checkAccess(await materials(), sandboxLimit);
    else expect((await materials()).status).toBe(503);
    await expect(revenueCatAccess(id, { scope: "app", fresh: true })).rejects.toThrow("offline");

    // Recheck the server's designation even if a previously issued period is still valid.
    if (allowed) {
      if (id === APP_REVIEW_USER_ID) {
        vi.stubEnv("MOBILE_RC_SANDBOX_USER_IDS", APP_REVIEW_USER_ID);
        vi.stubEnv("APP_REVIEW_LOGIN_ENABLED", "false");
      } else vi.stubEnv("MOBILE_RC_SANDBOX_USER_IDS", undefined);
      expect((await materials()).status).toBe(503);
      await pg.query('UPDATE "MobileRevenueCatAccount" SET "checkedAt"=$1', [new Date()]);
      await checkAccess(await membership(), null);
      expect((await materials()).status).toBe(403);
      vi.stubEnv("MOBILE_RC_SANDBOX_USER_IDS", "alice");
      vi.stubEnv("APP_REVIEW_LOGIN_ENABLED", "true");
    }

    lookup.mockImplementation(async () => receipt(false, productionEnd));
    await checkAccess(await membership("POST"), productionEnd);
    await checkAccess(await materials(), productionEnd);
    await expect(revenueCatAccess(id)).resolves.toMatchObject({ expiresAt: productionEnd });
    await stale();
    lookup.mockRejectedValue(new TypeError("offline"));
    await checkAccess(await materials(), productionEnd);

    // A subsequent Sandbox lookup must neither replace nor extend the paid period.
    lookup.mockImplementation(async () => receipt(true, sandboxEnd));
    await checkAccess(await membership("POST"), productionEnd);
    await checkAccess(await materials(), productionEnd);
    await expect(revenueCatAccess(id)).resolves.toMatchObject({
      expiresAt: productionEnd, productionExpiresAt: productionEnd, sandboxExpiresAt: sandboxEnd,
    });
    await expect(appStorePurchaseCheck(id, undefined, "stripe-live")).rejects.toMatchObject({ status: 409 });
    await expect(appStorePurchaseStatus(id, true)).resolves.toBe("active");
    await stale();
    lookup.mockRejectedValue(new TypeError("offline"));
    await checkAccess(await materials(), productionEnd);

    lookup.mockImplementation(async () => receipt(false, productionEnd, true));
    await checkAccess(await membership("POST"), null);
    expect((await materials()).status).toBe(403);
    lookup.mockImplementation(async () => receipt(true, new Date(Date.now() - 1)));
    await checkAccess(await membership("POST"), null);

    // An old, unclassified positive must be rechecked even within the cache window.
    await pg.query('UPDATE "MobileRevenueCatAccount" SET "expiresAt"=$1', [sandboxEnd]);
    lookup.mockRejectedValue(new TypeError("offline"));
    expect((await materials()).status).toBe(503);
    lookup.mockImplementation(async () => receipt(true, sandboxEnd));
    await checkAccess(await membership(), allowed ? sandboxLimit : null);
    await pg.query('UPDATE "MobileRevenueCatAccount" SET "expiresAt"=$1, "sandboxExpiresAt"=NULL', [sandboxEnd]);
    lookup.mockImplementation(async () => receipt(false, productionEnd));
    await checkAccess(await materials(), productionEnd);
  } finally { await pg.close(); }
});
