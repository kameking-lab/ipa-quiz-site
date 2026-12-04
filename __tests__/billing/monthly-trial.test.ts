import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { monthlyStripeFixture } from "./monthly-stripe-fixture";
import { createHash } from "node:crypto";
import { monthlyTerms } from "@/lib/billing/subscription/service";
import { emptyAccount } from "@/lib/billing/subscription/domain";
import { claimTrialCard } from "@/lib/billing/subscription/trial-card";

beforeEach(() => vi.stubGlobal("fetch", () => { throw new Error("External fetch forbidden"); }));
afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); });

const day = 86400;
const checkoutBodies = (f: Awaited<ReturnType<typeof monthlyStripeFixture>>) => vi.mocked(f.fetcher).mock.calls
  .filter(([url, init]) => String(url).endsWith("/checkout/sessions") && init?.method === "POST").map(([, init]) => init?.body as URLSearchParams);

/** Stripe's shape for a subscription that starts with a free trial: nothing is charged today. */
function startTrial(f: Awaited<ReturnType<typeof monthlyStripeFixture>>, days = 7) {
  const start = f.sub.items.data[0].current_period_start, end = start + days * day;
  f.session.amount_subtotal = 0; f.session.amount_total = 0;
  Object.assign(f.sub, { status: "trialing", trial_end: end, default_payment_method: "pm_trial" }); f.sub.items.data[0].current_period_end = end;
  Object.assign(f.invoice, { total: 0, amount_paid: 0, amount_due: 0, amount_remaining: 0, status: "paid", billing_reason: "subscription_create" });
  return { start, end };
}

describe("monthly Checkout seller name and first-contract free trial", () => {
  it("names the seller 過去問AI on Checkout and offers no trial when the trial is off", async () => {
    const f = await monthlyStripeFixture();
    const [body] = checkoutBodies(f);
    expect(body.get("branding_settings[display_name]")).toBe("過去問AI");
    expect(body.get("subscription_data[trial_period_days]")).toBeNull();
    expect(body.get("custom_text[submit][message]")).not.toContain("無料");
  });

  it("offers a 7-day trial on the first contract and states when the first charge happens", async () => {
    const f = await monthlyStripeFixture({ trialDays: 7 });
    const [body] = checkoutBodies(f);
    expect(body.get("subscription_data[trial_period_days]")).toBe("7");
    expect(body.get("allowed_payment_method_types[0]")).toBe("card");
    expect(body.get("branding_settings[display_name]")).toBe("過去問AI");
    expect(body.get("custom_text[submit][message]")).toContain("初回7日間無料");
    expect(body.get("custom_text[submit][message]")).toContain("無料期間中に契約管理から解約すれば請求はありません");
    expect(f.store.accounts.get("stripe-test:alice")!.signups[f.result.orderId].trialDays).toBe(7);
    expect(monthlyTerms(f.config)).not.toBe(monthlyTerms({ ...f.config, trialDays: 0 }));
  });

  it("grants access during the trial from the contract, not from the zero-yen invoice", async () => {
    const f = await monthlyStripeFixture({ trialDays: 7 });
    const { end } = startTrial(f);
    await f.service.receive(f.event("checkout.session.completed", f.session.id, "evt_checkout"), "checkout", f.provider);
    await f.service.receive(f.event(), "invoice", f.provider);
    const state = await f.service.status("alice", f.result.orderId);
    expect(state.entitled).toBe(true);
    expect(state.expiresAt).toBe(new Date(end * 1000).toISOString());
    expect(state.purchase?.status).toBe("paid");
    const account = f.store.accounts.get("stripe-test:alice")!;
    expect(account.invoices).toEqual({});
    expect(account.payments).toEqual({});
    expect(await f.service.grant("alice", "any-question")).toEqual({ kind: "pass", remaining: null });
  });

  it("remembers the trial's card only as an irreversible hash", async () => {
    const f = await monthlyStripeFixture({ trialDays: 7 });
    startTrial(f); Object.assign(f.sub, { default_payment_method: "pm_trial" });
    await f.service.receive(f.event(), "invoice", f.provider);
    const cards = f.store.accounts.get("stripe-test:alice")!.trialCards!;
    expect(Object.values(cards)).toEqual(["sub_monthly"]);
    expect(JSON.stringify(cards)).not.toContain("fp_fixture_card");
    expect((await f.service.status("alice")).entitled).toBe(true);
    expect(f.trialEnds).toHaveLength(0);
  });

  it("gives no second trial to a card that already had one on another account and charges now", async () => {
    const f = await monthlyStripeFixture({ trialDays: 7 });
    const hash = createHash("sha256").update("kakomon-trial-card:v1:fp_fixture_card").digest("hex");
    f.store.accounts.set("stripe-test:bob", { ...emptyAccount("bob", "stripe-test", f.config.sourceInstance), trialCards: { [hash]: "sub_old" } });
    startTrial(f); Object.assign(f.sub, { default_payment_method: "pm_trial" });
    await f.service.receive(f.event(), "invoice", f.provider);
    const account = f.store.accounts.get("stripe-test:alice")!;
    expect(account.contracts.sub_monthly.trialRevoked).toBe(true);
    expect(account.trialCards ?? {}).toEqual({});
    expect(account.trialEndJobs ?? {}).toEqual({});
    expect(f.trialEnds).toHaveLength(1);
    expect(f.trialEnds[0].get("proration_behavior")).toBe("none");
    expect((await f.service.status("alice")).entitled).toBe(false);
    // A later observation of the same trial keeps it revoked and does not end it twice.
    await f.service.receive(f.event("customer.subscription.updated", f.sub.id, "evt_updated"), "updated", f.provider);
    expect(f.store.accounts.get("stripe-test:alice")!.contracts.sub_monthly.trialRevoked).toBe(true);
    expect(f.trialEnds).toHaveLength(1);
  });

  it("lets a card used for a trial on the same account keep that trial", async () => {
    const f = await monthlyStripeFixture({ trialDays: 7 });
    startTrial(f); Object.assign(f.sub, { default_payment_method: "pm_trial" });
    await f.service.receive(f.event(), "first", f.provider);
    await f.service.receive(f.event("customer.subscription.updated", f.sub.id, "evt_updated"), "again", f.provider);
    expect((await f.service.status("alice")).entitled).toBe(true);
    expect(f.trialEnds).toHaveLength(0);
  });

  it("preserves trial access across an ambiguous KV write and reconciles the original claim", async () => {
    const review = vi.fn(async () => true);
    const f = await monthlyStripeFixture({ trialDays: 7, reviewPurchase: review });
    startTrial(f);
    const write = f.store.claimTrialCard.bind(f.store);
    const claim = vi.spyOn(f.store, "claimTrialCard").mockImplementationOnce(async (...args) => {
      await write(...args);
      throw new Error("KV timed out after writing");
    });
    await expect(f.service.receive(f.event(), "invoice", f.provider)).resolves.toBe("processed");
    expect((await f.service.status("alice")).entitled).toBe(true);
    expect(review).toHaveBeenCalledExactlyOnceWith(f.result.orderId, "trial_card_claim");
    expect(f.trialEnds).toHaveLength(0);
    await expect(f.service.receive(f.event(), "invoice", f.provider)).resolves.toBe("duplicate");
    await f.service.runExamEndCheck("alice", f.result.orderId, f.provider, async () => null);
    expect(claim).toHaveBeenCalledTimes(2);
    expect(claim.mock.calls[1]).toEqual(claim.mock.calls[0]);
    const account = f.store.accounts.get("stripe-test:alice")!;
    expect(account.signups[f.result.orderId].trialCardCheck).toBeUndefined();
    expect(Object.values(account.trialCards ?? {})).toEqual([f.sub.id]);
    expect((await f.service.status("alice")).entitled).toBe(true);
  });

  it.each(["link", "null fingerprint", "absent fingerprint", "unavailable payment method"])("unlocks a verified trial with %s and records the outcome", async scenario => {
    const review = vi.fn(async () => true);
    const f = await monthlyStripeFixture({ trialDays: 7, reviewPurchase: review });
    startTrial(f);
    if (scenario === "link") f.card.type = "link";
    else if (scenario === "null fingerprint") f.card.fingerprint = null;
    else if (scenario === "absent fingerprint") f.card.fingerprint = undefined;
    else f.fail("payment_methods/pm_trial");
    await f.service.receive(f.event("checkout.session.completed", f.session.id), "checkout", f.provider);
    expect(await f.service.grant("alice", "eleventh-question")).toEqual({ kind: "pass", remaining: null });
    expect(f.trialEnds).toHaveLength(0);
    expect(review).toHaveBeenCalledExactlyOnceWith(f.result.orderId, "trial_card_fingerprint");
    expect(f.store.accounts.get("stripe-test:alice")!.signups[f.result.orderId].trialCardCheck)
      .toMatchObject({ status: "pending", notified: true });
  });

  it("records a duplicate found after access was granted and keeps the originally scheduled charge", async () => {
    const review = vi.fn(async () => true);
    const f = await monthlyStripeFixture({ trialDays: 7, reviewPurchase: review });
    const { end } = startTrial(f);
    const fingerprint = f.card.fingerprint!;
    f.card.fingerprint = null;
    await f.service.receive(f.event(), "invoice", f.provider);
    const hash = createHash("sha256").update(`kakomon-trial-card:v1:${fingerprint}`).digest("hex");
    f.store.accounts.set("stripe-test:bob", { ...emptyAccount("bob", "stripe-test", f.config.sourceInstance), trialCards: { [hash]: "sub_old" } });
    f.card.fingerprint = fingerprint;
    await f.service.runExamEndCheck("alice", f.result.orderId, f.provider, async () => null);
    expect(f.store.accounts.get("stripe-test:alice")!.signups[f.result.orderId].trialCardCheck)
      .toMatchObject({ status: "duplicate", notified: true });
    expect(review).toHaveBeenLastCalledWith(f.result.orderId, "trial_card_duplicate");
    expect(await f.service.status("alice")).toMatchObject({ entitled: true, expiresAt: new Date(end * 1000).toISOString() });
    expect(f.trialEnds).toHaveLength(0);
  });

  it.each([false, true])("retries a known duplicate's provider write only before the trial expires (%s)", async expired => {
    const f = await monthlyStripeFixture({ trialDays: 7 });
    const { end } = startTrial(f);
    const hash = createHash("sha256").update(`kakomon-trial-card:v1:${f.card.fingerprint}`).digest("hex");
    f.store.accounts.set("stripe-test:bob", { ...emptyAccount("bob", "stripe-test", f.config.sourceInstance), trialCards: { [hash]: "sub_old" } });
    f.fail(`subscriptions/${f.sub.id}`, "POST");
    await expect(f.service.receive(f.event(), "invoice", f.provider)).rejects.toMatchObject({ code: "payment_provider_unavailable" });
    expect(f.store.accounts.get("stripe-test:alice")!.trialEndJobs).toMatchObject({ [f.sub.id]: "evt_monthly" });
    if (expired) f.setClock(new Date(end * 1000));
    f.fail("");
    await f.service.runExamEndCheck("alice", f.result.orderId, f.provider, async () => null);
    expect(f.trialEnds).toHaveLength(expired ? 0 : 1);
    expect(f.store.accounts.get("stripe-test:alice")!.trialEndJobs).toEqual({});
  });

  it("lets only one simultaneous trial claim win and allows retries by the same Stripe subscription", async () => {
    vi.stubEnv("KV_REST_API_URL", "https://mock-kv.example.invalid");
    vi.stubEnv("KV_REST_API_TOKEN", "test-placeholder");
    const values = new Map<string, string>();
    vi.stubGlobal("fetch", vi.fn(async (_: string, init: RequestInit) => {
      const [command, key, subscription, ...options] = JSON.parse(String(init.body));
      expect([command, ...options]).toEqual(["SET", "NX", "GET"]);
      const previous = values.get(key) ?? null;
      if (!previous) values.set(key, subscription);
      return Response.json({ result: previous });
    }));
    const scope = { mode: "stripe-test" as const, sourceInstance: "test-scope" };
    const claim = (subscription: string) => claimTrialCard(scope, "hashed-card", subscription);
    expect(await Promise.all([claim("sub_alice"), claim("sub_bob")])).toEqual([true, false]);
    expect(await claim("sub_alice")).toBe(true);
    expect(await claim("sub_bob")).toBe(false);
    expect(await claimTrialCard({ ...scope, mode: "stripe-live" }, "hashed-card", "sub_bob")).toBe(true);
    vi.stubEnv("KV_REST_API_URL", "");
    await expect(claim("sub_unknown")).rejects.toMatchObject({ code: "trial_card_check_unavailable" });
  });

  it("rejects a trial longer than the one offered", async () => {
    const f = await monthlyStripeFixture({ trialDays: 7 });
    startTrial(f, 30);
    await expect(f.service.receive(f.event(), "invoice", f.provider)).rejects.toMatchObject({ code: "unsupported_subscription" });
    expect((await f.service.status("alice")).entitled).toBe(false);
  });

  it("rejects trial subscriptions when the trial is off", async () => {
    const f = await monthlyStripeFixture();
    startTrial(f);
    await expect(f.service.receive(f.event(), "invoice", f.provider)).rejects.toMatchObject({ code: "unsupported_subscription" });
  });

  it("ends access at the trial end when the first charge is not paid", async () => {
    const f = await monthlyStripeFixture({ trialDays: 7 });
    const start = f.sub.items.data[0].current_period_start, trialEnd = start + 7 * day;
    Object.assign(f.sub, { status: "past_due", trial_end: trialEnd });
    f.sub.items.data[0].current_period_start = trialEnd; f.sub.items.data[0].current_period_end = trialEnd + 28 * day;
    Object.assign(f.invoice, { status: "open", amount_paid: 0, amount_remaining: 980, billing_reason: "subscription_cycle" });
    f.line.period = { start: trialEnd, end: trialEnd + 28 * day };
    await f.service.receive(f.event("invoice.payment_failed"), "failed", f.provider);
    expect((await f.service.status("alice")).entitled).toBe(false);
  });

  it("keeps the paid month after the trial like any other paid invoice", async () => {
    const f = await monthlyStripeFixture({ trialDays: 7 });
    const start = Date.parse("2026-01-25T00:00:00Z") / 1000, trialEnd = start + 7 * day;
    Object.assign(f.sub, { status: "active", trial_end: trialEnd });
    f.sub.items.data[0].current_period_start = trialEnd; f.sub.items.data[0].current_period_end = trialEnd + 28 * day;
    f.invoice.billing_reason = "subscription_cycle"; f.line.period = { start: trialEnd, end: trialEnd + 28 * day };
    await f.service.receive(f.event(), "paid", f.provider);
    expect((await f.service.status("alice")).entitled).toBe(true);
  });

  it("offers no second trial once the account had a contract", async () => {
    const f = await monthlyStripeFixture({ trialDays: 7 });
    startTrial(f);
    await f.service.receive(f.event(), "invoice", f.provider);
    f.sub.status = "canceled";
    await f.service.receive(f.event("customer.subscription.deleted", f.sub.id, "evt_deleted"), "deleted", f.provider);
    f.session.amount_subtotal = 980; f.session.amount_total = 980;
    const again = await f.service.checkout("alice", monthlyTerms(f.config), f.provider);
    expect(f.store.accounts.get("stripe-test:alice")!.signups[again.orderId].trialDays).toBeUndefined();
    expect(checkoutBodies(f).at(-1)!.get("subscription_data[trial_period_days]")).toBeNull();
  });
});
