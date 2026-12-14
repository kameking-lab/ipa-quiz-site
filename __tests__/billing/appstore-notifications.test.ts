// @vitest-environment node
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { X509Certificate, createPrivateKey, randomUUID, sign } from "node:crypto";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { appleRootCertificates } from "@/lib/billing/appstore/apple-root-ca";
import { appStoreNotificationHandler, type AppStoreHandlerDeps } from "@/lib/billing/appstore/handler";
import { composeAppStoreMail, sendAppStoreMail, type TransportFactory } from "@/lib/billing/appstore/mail";
import type { AppStoreNotificationRow } from "@/lib/billing/appstore/notification";
import { PostgresAppStoreNotificationStore, type AppStoreNotificationStore } from "@/lib/billing/appstore/store";
import { AppStoreNotificationVerifier } from "@/lib/billing/appstore/verify";
import { acceptedStreams, rejectedStreams, streamedNotification } from "./notification-stream";

// TEST-ONLY chain with Apple's OID markers (see fixtures/appstore/generate-test-chain.sh). Never trusted in production.
const dir = join(__dirname, "fixtures/appstore");
const pem = (name: string) => readFileSync(join(dir, name), "utf8");
const der = (name: string) => new X509Certificate(pem(name)).raw;
const TEST_ROOT = der("root.crt");
const leafKey = createPrivateKey(pem("leaf.test-only.pk8"));
const CHAIN = ["leaf.crt", "inter.crt", "root.crt"].map(n => der(n).toString("base64"));

const KAKOMON = { bundleId: "jp.kakomon-ai.app", appAppleId: 6830358918 };
const PRINTAPP = { bundleId: "com.kamekinglab.printapp" };
const SECRET_IDS = { transactionId: "2000000999888777", originalTransactionId: "2000000111222333", appAccountToken: "7e3fb20b-4cdb-47cc-936d-99d65f608138", webOrderLineItemId: "2000000044455566" };

const b64url = (value: unknown) => Buffer.from(JSON.stringify(value)).toString("base64url");
function jws(payload: unknown, chain = CHAIN) {
  const input = `${b64url({ alg: "ES256", x5c: chain })}.${b64url(payload)}`;
  return `${input}.${sign("sha256", Buffer.from(input), { key: leafKey, dsaEncoding: "ieee-p1363" }).toString("base64url")}`;
}
function transaction(overrides: Record<string, unknown> = {}) {
  const now = Date.now();
  return { ...SECRET_IDS, bundleId: KAKOMON.bundleId, productId: "jp.kakomon_ai.monthly", subscriptionGroupIdentifier: "21500000",
    purchaseDate: now - 1000, originalPurchaseDate: now - 1000, expiresDate: now + 7 * 86400_000, quantity: 1, type: "Auto-Renewable Subscription",
    inAppOwnershipType: "PURCHASED", signedDate: now, environment: "Production", transactionReason: "PURCHASE", storefront: "JPN", storefrontId: "143462",
    price: 980000, currency: "JPY", offerType: 1, offerDiscountType: "FREE_TRIAL", ...overrides };
}
function notification(overrides: Record<string, unknown> = {}, data: Record<string, unknown> = {}) {
  return { notificationType: "SUBSCRIBED", subtype: "INITIAL_BUY", notificationUUID: randomUUID(), version: "2.0", signedDate: Date.now(),
    data: { ...KAKOMON, environment: "Production", bundleVersion: "1.0", status: 1, signedTransactionInfo: jws(transaction()), ...data }, ...overrides };
}

class MemoryStore implements AppStoreNotificationStore {
  rows = new Map<string, AppStoreNotificationRow>();
  async insert(row: AppStoreNotificationRow) {
    if (this.rows.has(row.notificationUuid)) return false;
    this.rows.set(row.notificationUuid, row);
    return true;
  }
}

let store: MemoryStore, notify: ReturnType<typeof vi.fn<(row: AppStoreNotificationRow) => Promise<unknown>>>, deferred: Promise<unknown>[];
function handler(overrides: Partial<AppStoreHandlerDeps> = {}) {
  return appStoreNotificationHandler({ verifier: new AppStoreNotificationVerifier([TEST_ROOT]), store: () => store,
    defer: task => { deferred.push(task()); }, notify, ...overrides });
}
const post = (body: unknown, h = handler()) => h(new Request("https://www.kakomon-ai.jp/api/billing/appstore/notifications",
  { method: "POST", headers: { "content-type": "application/json" }, body: typeof body === "string" ? body : JSON.stringify(body) }));

beforeEach(() => {
  store = new MemoryStore();
  notify = vi.fn(async () => "sent");
  deferred = [];
  vi.spyOn(console, "warn").mockImplementation(() => {});
  vi.spyOn(console, "error").mockImplementation(() => {});
});

describe("POST /api/billing/appstore/notifications", () => {
  it.each(acceptedStreams)("verifies split notifications and deduplicates retries %j", async options => {
    const payload = { signedPayload: jws(notification()) };
    const receive = handler();
    expect((await receive(streamedNotification(payload, options).request)).status).toBe(200);
    const retry = await receive(streamedNotification(payload, options).request);
    expect(retry.status).toBe(200);
    expect(await retry.json()).toEqual({ received: true, duplicate: true });
    expect(store.rows.size).toBe(1);
    expect(notify).toHaveBeenCalledTimes(1);
  });

  it.each(rejectedStreams)("stops on $name before verification or storage", async options => {
    const { request, pull, cancel } = streamedNotification({ signedPayload: jws(notification()) }, options);
    const verifier = new AppStoreNotificationVerifier([TEST_ROOT]);
    const verify = vi.spyOn(verifier, "verify");
    const openStore = vi.fn(() => store);
    const response = await handler({ verifier, store: openStore })(request);
    expect(response.status).toBe(options.status);
    if (options.status === 413) expect(await response.json()).toEqual({ error: "too_large" });
    expect(pull).toHaveBeenCalledTimes(options.pulls);
    expect(cancel).toHaveBeenCalledTimes(options.end === "error" ? 0 : 1);
    expect(request.body?.locked).toBe(false);
    expect(verify).not.toHaveBeenCalled();
    expect(openStore).not.toHaveBeenCalled();
    expect(notify).not.toHaveBeenCalled();
  });

  it("accepts a verified purchase and stores only non-personal fields", async () => {
    const payload = notification();
    const response = await post({ signedPayload: jws(payload) });
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ received: true, duplicate: false });
    const row = store.rows.get(payload.notificationUUID)!;
    expect(row).toMatchObject({ notificationType: "SUBSCRIBED", subtype: "INITIAL_BUY", bundleId: KAKOMON.bundleId, appName: "過去問AI", environment: "Production",
      productId: "jp.kakomon_ai.monthly", price: 980000, currency: "JPY", offerType: 1, offerDiscountType: "FREE_TRIAL", isTrial: true, transactionReason: "PURCHASE" });
    const serialized = JSON.stringify(row);
    for (const id of Object.values(SECRET_IDS)) expect(serialized).not.toContain(id);
    await Promise.all(deferred);
    expect(notify).toHaveBeenCalledTimes(1);
  });

  it("tells the two apps apart by the signed bundleId", async () => {
    const payload = notification({}, { bundleId: PRINTAPP.bundleId, appAppleId: 6759537402,
      signedTransactionInfo: jws(transaction({ bundleId: PRINTAPP.bundleId, productId: "com.kamekinglab.printapp.pro" })) });
    expect((await post({ signedPayload: jws(payload) })).status).toBe(200);
    expect(store.rows.get(payload.notificationUUID)).toMatchObject({ bundleId: PRINTAPP.bundleId, appName: "パシャっと管理" });
  });

  it("rejects a tampered payload and stores nothing", async () => {
    const [header, , signature] = jws(notification()).split(".");
    const forged = `${header}.${b64url(notification({ notificationType: "REFUND" }))}.${signature}`;
    expect((await post({ signedPayload: forged })).status).toBe(400);
    expect(console.warn).toHaveBeenLastCalledWith("[appstore-notifications] rejected", "signature");
    expect(store.rows.size).toBe(0);
    expect(notify).not.toHaveBeenCalled();
  });

  it("rejects a tampered inner transaction even when the outer signature is valid", async () => {
    const [header, , signature] = jws(transaction()).split(".");
    const inner = `${header}.${b64url(transaction({ price: 1 }))}.${signature}`;
    expect((await post({ signedPayload: jws(notification({}, { signedTransactionInfo: inner })) })).status).toBe(400);
    expect(console.warn).toHaveBeenLastCalledWith("[appstore-notifications] rejected", "transaction_signature");
    expect(store.rows.size).toBe(0);
  });

  it("rejects the test chain under the real Apple Root CA - G3", async () => {
    const real = handler({ verifier: new AppStoreNotificationVerifier(appleRootCertificates()) });
    expect((await post({ signedPayload: jws(notification()) }, real)).status).toBe(400);
    expect(console.warn).toHaveBeenLastCalledWith("[appstore-notifications] rejected", "signature");
    expect(store.rows.size).toBe(0);
  });

  it("rejects a leaf certificate without Apple's OID marker", async () => {
    const chain = [der("leaf-no-oid.crt").toString("base64"), CHAIN[1]!, CHAIN[2]!];
    expect((await post({ signedPayload: jws(notification(), chain) })).status).toBe(400);
    expect(console.warn).toHaveBeenLastCalledWith("[appstore-notifications] rejected", "signature");
  });

  it.each([
    ["an unknown app", notification({}, { bundleId: "com.example.other" })],
    ["unsigned Xcode data", notification({}, { environment: "Xcode" })],
    ["a wrong Apple ID in Production", notification({}, { appAppleId: 1 })],
    ["a transaction from another environment", notification({}, { signedTransactionInfo: jws(transaction({ environment: "Sandbox" })) })],
  ])("rejects %s", async (_label, payload) => {
    expect((await post({ signedPayload: jws(payload) })).status).toBe(400);
    expect(store.rows.size).toBe(0);
  });

  it.each(["not json", {}, { signedPayload: "a.b.c" }, { signedPayload: 1 }])("rejects malformed bodies (%j)", async body => {
    expect((await post(body)).status).toBe(400);
  });

  it("stores a duplicate notificationUUID once and mails once", async () => {
    const signedPayload = jws(notification());
    const first = await post({ signedPayload });
    const second = await post({ signedPayload });
    expect([first.status, second.status]).toEqual([200, 200]);
    expect(await second.json()).toEqual({ received: true, duplicate: true });
    expect(store.rows.size).toBe(1);
    await Promise.all(deferred);
    expect(notify).toHaveBeenCalledTimes(1);
  });

  it("handles a Sandbox TEST notification", async () => {
    const payload = { notificationType: "TEST", notificationUUID: randomUUID(), version: "2.0", signedDate: Date.now(),
      data: { bundleId: PRINTAPP.bundleId, environment: "Sandbox" } };
    expect((await post({ signedPayload: jws(payload) })).status).toBe(200);
    expect(store.rows.get(payload.notificationUUID)).toMatchObject({ notificationType: "TEST", environment: "Sandbox", bundleId: PRINTAPP.bundleId,
      productId: null, price: null, isTrial: false });
    expect(composeAppStoreMail(store.rows.get(payload.notificationUUID)!)).toBeNull();
  });

  it("answers 503 when storage fails so Apple retries", async () => {
    const failing = handler({ store: () => ({ insert: async () => { throw new Error("db down"); } }) });
    expect((await post({ signedPayload: jws(notification()) }, failing)).status).toBe(503);
  });

  it("still answers 200 when the email fails", async () => {
    notify.mockRejectedValueOnce(new Error("smtp down"));
    expect((await post({ signedPayload: jws(notification()) })).status).toBe(200);
    await expect(Promise.all(deferred)).resolves.toBeDefined();
  });
});

describe("Postgres store", () => {
  it("inserts idempotently without customer identifiers", async () => {
    const calls: { sql: string; values: unknown[] }[] = [];
    let first = true;
    const pg = new PostgresAppStoreNotificationStore({ query: async <T,>(sql: string, values: unknown[]) => {
      calls.push({ sql, values });
      const result = first ? [{ notification_uuid: values[0] }] : [];
      first = false;
      return result as T[];
    } });
    const signedPayload = jws(notification());
    const verified = await new AppStoreNotificationVerifier([TEST_ROOT]).verify(signedPayload);
    const { notificationRow } = await import("@/lib/billing/appstore/notification");
    const row = notificationRow(verified);
    expect(await pg.insert(row)).toBe(true);
    expect(await pg.insert(row)).toBe(false);
    expect(calls[0]!.sql).toMatch(/ON CONFLICT \(notification_uuid\) DO NOTHING/);
    for (const id of Object.values(SECRET_IDS)) expect(JSON.stringify(calls[0]!.values)).not.toContain(id);
  });
});

describe("Apple root certificate", () => {
  it("embeds Apple Root CA - G3", () => {
    const [root] = appleRootCertificates();
    expect(new X509Certificate(root!).subject).toContain("CN=Apple Root CA - G3");
  });
});

describe("owner email", () => {
  const row: AppStoreNotificationRow = { notificationUuid: randomUUID(), notificationType: "SUBSCRIBED", subtype: "INITIAL_BUY", bundleId: KAKOMON.bundleId,
    appName: "過去問AI", environment: "Production", signedDate: Date.UTC(2026, 11, 7, 12, 0), productId: "jp.kakomon_ai.monthly", price: 980000, currency: "JPY",
    purchaseDate: Date.UTC(2026, 11, 7, 11, 59), originalPurchaseDate: Date.UTC(2026, 11, 7, 11, 59), offerType: 1, offerDiscountType: "FREE_TRIAL",
    isTrial: true, transactionReason: "PURCHASE" };

  it("is skipped silently while the env vars are unset", async () => {
    const factory = vi.fn<TransportFactory>();
    expect(await sendAppStoreMail(row, {}, factory)).toBe("skipped");
    expect(await sendAppStoreMail(row, { APPSTORE_NOTIFY_TO: "owner@example.com" }, factory)).toBe("skipped");
    expect(await sendAppStoreMail(row, { APPSTORE_NOTIFY_GMAIL_APP_PASSWORD: "abcd efgh ijkl mnop" }, factory)).toBe("skipped");
    expect(factory).not.toHaveBeenCalled();
  });

  it("sends through Gmail with the spaces stripped from the app password", async () => {
    const sendMail = vi.fn(async () => ({}));
    const factory = vi.fn<TransportFactory>(() => ({ sendMail }));
    const env = { APPSTORE_NOTIFY_GMAIL_APP_PASSWORD: " abcd efgh ijkl mnop ", APPSTORE_NOTIFY_TO: "owner@example.com" };
    expect(await sendAppStoreMail(row, env, factory)).toBe("sent");
    expect(factory).toHaveBeenCalledWith({ host: "smtp.gmail.com", port: 465, secure: true, auth: { user: "owner@example.com", pass: "abcdefghijklmnop" } });
    expect(sendMail).toHaveBeenCalledWith({ from: "owner@example.com", to: "owner@example.com", subject: "過去問AI App Store 新規 ¥980 (お試し)",
      text: expect.stringContaining("日時: 2026-12-07 20:59 JST") });
  });

  it("labels refunds and expirations and skips other types", () => {
    expect(composeAppStoreMail({ ...row, notificationType: "REFUND", subtype: null, isTrial: false })?.subject).toBe("過去問AI App Store 【返金】 ¥980");
    expect(composeAppStoreMail({ ...row, notificationType: "EXPIRED", subtype: "VOLUNTARY", isTrial: false })?.subject).toContain("【期限切れ】");
    expect(composeAppStoreMail({ ...row, environment: "Sandbox", notificationType: "DID_RENEW", subtype: null, isTrial: false })?.subject)
      .toBe("[Sandbox] 過去問AI App Store 更新 ¥980");
    expect(composeAppStoreMail({ ...row, notificationType: "DID_CHANGE_RENEWAL_PREF" })).toBeNull();
  });

  it("never fails the caller and logs only the error class", async () => {
    const error = Object.assign(new Error("535 auth failed for abcdefghijklmnop"), { code: "EAUTH" });
    const factory: TransportFactory = () => ({ sendMail: async () => { throw error; } });
    const env = { APPSTORE_NOTIFY_GMAIL_APP_PASSWORD: "abcdefghijklmnop", APPSTORE_NOTIFY_TO: "owner@example.com" };
    expect(await sendAppStoreMail(row, env, factory)).toBe("failed");
    expect(console.error).toHaveBeenCalledWith("[appstore-notifications] mail failed", "Error:EAUTH");
    expect(JSON.stringify(vi.mocked(console.error).mock.calls)).not.toContain("abcdefghijklmnop");
  });
});

describe("route wiring", () => {
  it("uses the real Apple root, so a test-chain payload is rejected before any database access", async () => {
    const { POST } = await import("@/app/api/billing/appstore/notifications/route");
    const request = (body: string) => new Request("https://www.kakomon-ai.jp/api/billing/appstore/notifications", { method: "POST", body });
    expect((await POST(request(JSON.stringify({ signedPayload: jws(notification()) })))).status).toBe(400);
    expect((await POST(request("{}"))).status).toBe(400);
  });
});
