import { createHmac } from "node:crypto";
import { beforeEach, afterEach, describe, expect, it, vi } from "vitest";
import { monthlyStripeFixture } from "./monthly-stripe-fixture";
const wiring = vi.hoisted(() => ({ runtime: null as unknown, user: "alice" as string | null, query: vi.fn() }));
vi.mock("@/lib/auth", () => ({
  auth: async () => wiring.user ? { user: { id: wiring.user } } : null,
}));
vi.mock("@/lib/db/prisma", () => ({ prisma: { $queryRawUnsafe: wiring.query } }));
vi.mock("@/lib/billing/subscription/runtime", () => ({ monthlyRuntime: () => wiring.runtime }));
vi.mock("@/lib/billing/runtime", async importOriginal => ({
  ...await importOriginal<typeof import("@/lib/billing/runtime")>(),
  sameOrigin: (request: Request) => {
    if (request.headers.get("origin") !== "http://localhost:3338") throw new BillingError("invalid_origin", 403);
  },
}));
import { POST as webhook } from "@/app/api/billing/webhook/route";
import { POST as portal } from "@/app/api/billing/portal/route";
import { POST as checkout } from "@/app/api/billing/checkout/route";
import { GET as status } from "@/app/api/billing/status/route";
import { PATCH as ending } from "@/app/api/billing/ending/route";
import { POST as signupSwitch } from "@/app/admin/billing-signups/change/route";
import { monthlyTerms } from "@/lib/billing/subscription/service";
import { examSignupState } from "@/lib/billing/subscription/exam-signups";
import { BillingError } from "@/lib/billing/domain";
const secret = "whsec_public_fixture_only";
function request(event: unknown, valid = true) {
  const body = JSON.stringify(event), time = Math.floor(Date.now() / 1000);
  const signature = createHmac("sha256", secret).update(`${time}.${body}`).digest("hex");
  return new Request("http://localhost:3338/api/billing/webhook", { method: "POST", body, headers: { "stripe-signature": `t=${time},v1=${valid ? signature : "0".repeat(64)}` } });
}
beforeEach(() => {
  vi.stubGlobal("fetch", () => { throw new Error("External fetch forbidden"); }); wiring.user = "alice";
  wiring.query.mockReset().mockImplementation(async (sql: string, userId: string) => {
    if (sql.startsWith('SELECT email,"emailVerified" FROM "User"') && userId === "alice") return [{ email: null }];
    throw new Error("Unexpected database query");
  });
  vi.stubEnv("MOBILE_IAP_ENABLED", "false");
  vi.stubEnv("FEEDBACK_UNLOCK_ENABLED", "false");
  vi.stubEnv("KV_REST_API_URL", "");
  vi.stubEnv("KV_REST_API_TOKEN", "");
  for (const [key, value] of Object.entries({ BILLING_PRODUCT: "subscription", BILLING_WEBHOOK_MODE: "stripe-test", BILLING_SOURCE_INSTANCE: "monthly-fixture", BILLING_ORIGIN: "http://localhost:3338", BILLING_STRIPE_TEST_WEBHOOK_SECRET: secret })) vi.stubEnv(key, value);
});
afterEach(() => { vi.unstubAllEnvs(); vi.unstubAllGlobals(); });
describe("signed monthly HTTP handler -> adapter -> service -> transactional memory (offline)", () => {
  it("requires sign-in, then sends the first renewal checkout to Stripe with a seven-day trial", async () => {
    const f = await monthlyStripeFixture({ trialDays: 7 });
    wiring.runtime = f;
    // Start the HTTP flow with no existing signup or visible Stripe subscription.
    f.store.accounts.clear();
    f.visible(false);
    vi.mocked(f.fetcher).mockClear();
    const start = () => checkout(new Request("http://localhost:3338/api/billing/checkout", {
      method: "POST", headers: { origin: "http://localhost:3338" },
      body: JSON.stringify({ terms: monthlyTerms(f.config), examDate: null }),
    }));
    wiring.user = null;
    const anonymous = await start();
    expect(anonymous.status).toBe(401);
    expect(await anonymous.json()).toEqual({ error: "sign_in_required" });
    expect(f.fetcher).not.toHaveBeenCalled();
    expect(wiring.query).not.toHaveBeenCalled();
    expect(f.store.accounts.size).toBe(0);

    wiring.user = "alice";
    const signedIn = await start();
    expect(signedIn.status).toBe(200);
    const { orderId, url } = await signedIn.json();
    expect(url).toBe(f.session.url);
    const writes = vi.mocked(f.fetcher).mock.calls.filter(([url, init]) =>
      String(url).endsWith("/checkout/sessions") && init?.method === "POST");
    expect(writes).toHaveLength(1);
    const form = writes[0][1]?.body as URLSearchParams;
    expect(form.get("subscription_data[trial_period_days]")).toBe("7");
    expect(form.get("line_items[0][price]")).toBe(f.config.priceId);
    expect(f.store.accounts.get("stripe-test:alice")?.signups[orderId]).toMatchObject({ amount: 980, trialDays: 7 });
    expect(await f.service.status("alice", orderId)).toMatchObject({ entitled: false });
  });

  it("reflects Stripe cancellation in status and preserves access only through the paid period", async () => {
    const f = await monthlyStripeFixture();
    wiring.runtime = f;
    const read = (query = "") => status(new Request(`http://localhost:3338/api/billing/status${query}`));
    expect((await webhook(request(f.event()))).status).toBe(200);
    const end = f.line.period.end * 1000;
    f.sub.cancel_at_period_end = true;
    const cancel = f.event("customer.subscription.updated", f.sub.id, "evt_cancel_at_end");
    expect((await webhook(request(cancel))).status).toBe(200);
    f.setClock(new Date(end - 1));
    expect(await (await read()).json()).toMatchObject({
      entitled: true, expiresAt: new Date(end).toISOString(), subscription: { cancelAtPeriodEnd: true },
    });
    f.setClock(new Date(end));
    expect(await (await read()).json()).toMatchObject({ entitled: false, expiresAt: null });
    Object.assign(f.sub, { status: "canceled", ended_at: end / 1000 });
    const deleted = f.event("customer.subscription.deleted", f.sub.id, "evt_canceled");
    expect((await webhook(request(deleted))).status).toBe(200);
    const replay = await webhook(request(cancel));
    expect(replay.status).toBe(200);
    expect(await replay.json()).toMatchObject({ result: "duplicate" });
    expect(await (await read()).json()).toMatchObject({
      entitled: false, appStore: false, subscription: null,
    });
    expect(await (await read(`?order=${f.result.orderId}`)).json()).toMatchObject({
      entitled: false, subscription: { status: "canceled" }, purchase: { status: "expired" },
    });
  });

  it("receives and replays a signed paid invoice without duplicating rights or money", async () => {
    const f = await monthlyStripeFixture(); wiring.runtime = f;
    expect((await webhook(request(f.event()))).status).toBe(200); expect((await webhook(request(f.event()))).status).toBe(200);
    const response = await status(new Request(`http://localhost:3338/api/billing/status?order=${f.result.orderId}`));
    expect((await response.json()).entitled).toBe(true); expect(Object.keys(f.store.accounts.get("stripe-test:alice")!.events)).toHaveLength(1);
  });
  it("rejects invalid signatures before provider reads or any state changes", async () => {
    const f = await monthlyStripeFixture(); wiring.runtime = f; const count = vi.mocked(f.fetcher).mock.calls.length;
    expect((await webhook(request(f.event(), false))).status).toBe(400); expect(vi.mocked(f.fetcher).mock.calls).toHaveLength(count);
  });
  it("returns retryable failure on DB commit error and succeeds on the same event later", async () => {
    const f = await monthlyStripeFixture(); wiring.runtime = f; f.store.fail = true;
    expect((await webhook(request(f.event()))).status).toBe(503); f.store.fail = false;
    expect((await webhook(request(f.event()))).status).toBe(200); expect((await f.service.status("alice")).entitled).toBe(true);
  });
  it("sales-off blocks new checkout but existing billing and portal stay operable", async () => {
    const f = await monthlyStripeFixture(); wiring.runtime = f; f.config.enabled = false;
    const post = (body: unknown) => new Request("http://localhost:3338/api/billing", { method: "POST", headers: { origin: "http://localhost:3338" }, body: JSON.stringify(body) });
    expect((await checkout(post({ terms: monthlyTerms(f.config) }))).status).toBe(503);
    expect((await webhook(request(f.event()))).status).toBe(200); expect((await portal(post({}))).status).toBe(200);
    wiring.user = "bob"; expect((await portal(post({}))).status).toBe(404); expect((await portal(post({ customer: "cus_monthly" }))).status).not.toBe(200);
  });
  it("GET status is a read: it leaves persisted state byte-for-byte unchanged", async () => {
    const f = await monthlyStripeFixture(); wiring.runtime = f; await webhook(request(f.event()));
    const before = JSON.stringify([...f.store.accounts]); await status(new Request("http://localhost:3338/api/billing/status"));
    expect(JSON.stringify([...f.store.accounts])).toBe(before);
  });
  it("stops new exam Checkout from the admin form while a prepaid booking can finish", async () => {
    const f = await monthlyStripeFixture({ examFullMonth: true, examEndAt: Date.parse("2026-02-03T15:00:00Z") / 1000 });
    wiring.runtime = f;
    vi.stubEnv("KV_REST_API_URL", "https://kv.example.invalid");
    vi.stubEnv("KV_REST_API_TOKEN", "fake-kv-fixture");
    let stored: string | null = null;
    vi.stubGlobal("fetch", vi.fn(async (url: string | URL | Request, init?: RequestInit) => {
      expect(url).toBe("https://kv.example.invalid");
      expect(init?.cache).toBe("no-store");
      const [command, key, value, ...options] = JSON.parse(init?.body as string);
      expect(command).toBe("SET");
      expect(key).toBe("billing:exam-signups:stripe-test:monthly-fixture");
      if (options.length) {
        expect(options).toEqual(["NX", "GET"]);
        const previous = stored;
        stored ??= value;
        return Response.json({ result: previous });
      }
      stored = value;
      return Response.json({ result: "OK" });
    }));
    const change = (state: string, origin = "http://localhost:3338") => new Request("http://localhost:3338/admin/billing-signups/change", {
      method: "POST", headers: { origin }, body: new URLSearchParams({ state }),
    });
    expect(await examSignupState(f.config)).toBe("open");
    expect((await signupSwitch(change("paused", "https://example.invalid"))).status).toBe(403);
    expect((await signupSwitch(change("paused"))).status).toBe(303);
    expect(await examSignupState(f.config)).toBe("paused");
    const response = await checkout(new Request("http://localhost:3338/api/billing/checkout", {
      method: "POST", headers: { origin: "http://localhost:3338" },
      body: JSON.stringify({ terms: monthlyTerms(f.config), examDate: "2026-02-03" }),
    }));
    expect(response.status).toBe(409);
    expect(await response.json()).toEqual({ error: "exam_signup_paused" });
    expect((await webhook(request(f.event()))).status).toBe(200);
    expect(await f.service.status("alice")).toMatchObject({
      entitled: true, management: { examEndsAt: "2026-02-28T00:00:00.000Z" },
    });
    expect((await signupSwitch(change("open"))).status).toBe(303);
    expect(await examSignupState(f.config)).toBe("open");
  });
  it("only the signed-in member can change renewal, including while sales are closed", async () => {
    const f = await monthlyStripeFixture(); wiring.runtime = f;
    await webhook(request(f.event()));
    f.config.enabled = false;
    const patch = (body: unknown, origin = "http://localhost:3338") => new Request("http://localhost:3338/api/billing/ending", {
      method: "PATCH", headers: { origin }, body: JSON.stringify(body),
    });
    const cancel = { orderId: f.result.orderId, kind: "cancel" };
    expect((await ending(patch(cancel, "https://example.invalid"))).status).toBe(403);
    expect((await ending(patch({ ...cancel, customer: f.sub.customer }))).status).toBe(400);
    expect((await ending(patch({ ...cancel, kind: "exam", examDate: "2026-02-30" }))).status).toBe(400);
    wiring.user = "bob";
    expect((await ending(patch(cancel))).status).toBe(404);
    wiring.user = "alice";
    expect(await (await ending(patch(cancel))).json()).toMatchObject({ management: { cancelAtPeriodEnd: true } });
  });
});
