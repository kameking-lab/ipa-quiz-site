import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { monthlyStripeFixture } from "./monthly-stripe-fixture";
import { monthlyTerms } from "@/lib/billing/subscription/service";
beforeEach(() => vi.stubGlobal("fetch", () => { throw new Error("External fetch forbidden"); }));
afterEach(() => vi.unstubAllGlobals());
describe("monthly Stripe adapter (public API fixtures)", () => {
  it.each(["exam", "monthly"])("uses the same price and only schedules an end for the exam option (%s)", async renewal => {
    const examEndAt = renewal === "exam" ? Date.parse("2027-02-10T15:00:00Z") / 1000 : undefined;
    const f = await monthlyStripeFixture({ examFullMonth: true, examEndAt, startedAt: "2027-01-31T00:00:00Z" });
    const request = vi.mocked(f.fetcher).mock.calls.find(([url]) => String(url).endsWith("/checkout/sessions"))!;
    const body = request[1]?.body as URLSearchParams;
    expect(body.get("line_items[0][price]")).toBe("price_monthly");
    expect(body.get("subscription_data[metadata][exam_end_at]")).toBe(examEndAt?.toString() ?? null);
    const text = body.get("custom_text[submit][message]");
    expect(text).toContain("980円（税込）");
    expect(text).toContain("更新設定を変更・解約");
    expect(text).toContain(renewal === "exam" ? "期間で自動終了" : "で自動更新");
    expect(text).toContain(renewal === "exam" ? "次回請求なし" : "次回請求日 2月28日");
    await f.service.receive(f.event(), "initial", f.provider);
    expect(f.sub.cancel_at).toBe(renewal === "exam" ? f.line.period.end : null);
    expect(f.sub.cancel_at_period_end).toBe(false);
  });
  it.each([
    ["2027-01-15", true],
    ["2027-01-31", true],
    ["2027-04-15", false],
  ] as const)("shows remaining renewals for a legacy exam ending on %s", async (examDate, endsEarly) => {
    const examEndAt = Date.parse(examDate + "T15:00:00Z") / 1000;
    const f = await monthlyStripeFixture({ startedAt: "2027-01-01T00:00:00Z", examEndAt });
    await f.service.receive(f.event(), "initial", f.provider);
    const { management } = await f.service.status("alice");
    expect(management?.examDate).toBe(examDate);
    expect(management?.examEndsAt).toBeUndefined();
    expect(management?.nextRenewal).toEqual(endsEarly ? undefined : { at: "2027-02-01T00:00:00.000Z", monthlyAmount: 980 });
    expect(f.sub.cancel_at).toBe(examEndAt);
  });
  it("does not reopen an auto-renewing checkout with conflicting exam metadata", async () => {
    const f = await monthlyStripeFixture();
    f.session.status = "open";
    f.session.metadata.exam_end_at = "1800000000";
    await expect(f.service.checkout("alice", monthlyTerms(f.config), f.provider)).rejects.toMatchObject({ code: "checkout_owner_mismatch" });
  });
  it("creates recurring Checkout with durable idempotency and a card allowlist", async () => {
    const f = await monthlyStripeFixture();
    const call = vi.mocked(f.fetcher).mock.calls.find(([url]) => String(url).endsWith("/checkout/sessions"))!;
    const body = call[1]?.body as URLSearchParams;
    expect(body.get("mode")).toBe("subscription"); expect(body.get("line_items[0][price]")).toBe("price_monthly");
    expect(body.get("customer")).toBe("cus_monthly");
    expect(body.get("allowed_payment_method_types[0]")).toBe("card");
    expect(body.get("payment_method_types[0]")).toBeNull();
    expect(body.get("integration_identifier")).toMatch(/^kakomon-monthly-[a-z]{8}$/);
    expect((call[1]?.headers as Record<string, string>)["Idempotency-Key"]).toContain(f.result.orderId);
  });
  it("resolves invoices through their contract and verifies paid allocations before access", async () => {
    const f = await monthlyStripeFixture(); await f.service.receive(f.event(), "digest", f.provider);
    const state = await f.service.status("alice"); expect(state.entitled).toBe(true); expect(state.expiresAt).toBe("2026-02-28T00:00:00.000Z");
    expect(f.store.accounts.get("stripe-test:alice")!.invoices.in_monthly.payments[0].id).toBe("inpay_monthly");
  });
  it("handles invoice arrival before checkout completion and then links the same signup", async () => {
    const f = await monthlyStripeFixture(); await f.service.receive(f.event(), "first", f.provider);
    await f.service.receive(f.event("checkout.session.completed", f.session.id, "evt_checkout"), "second", f.provider);
    expect(Object.keys(f.store.accounts.get("stripe-test:alice")!.contracts)).toEqual(["sub_monthly"]);
  });
  it.each(["invoice.payment_failed", "invoice.payment_action_required", "invoice.finalization_failed"])("does not grant for %s and an unpaid invoice", async type => {
    const f = await monthlyStripeFixture(); f.invoice.status = "open"; f.invoice.amount_paid = 0; f.invoice.amount_remaining = 980; f.sub.status = "incomplete";
    await f.service.receive(f.event(type), type, f.provider); expect((await f.service.status("alice")).entitled).toBe(false);
  });
  it("uses current API facts when an old failure arrives after a successful invoice", async () => {
    const f = await monthlyStripeFixture(); await f.service.receive(f.event("invoice.payment_failed"), "old event", f.provider);
    expect((await f.service.status("alice")).entitled).toBe(true);
  });
  it("rejects unverified manual-paid or credit-funded invoices", async () => {
    const f = await monthlyStripeFixture(); f.allocation.amount_paid = 0;
    await expect(f.service.receive(f.event(), "x", f.provider)).rejects.toMatchObject({ code: "invoice_payment_mismatch" });
    expect((await f.service.status("alice")).entitled).toBe(false);
  });
  it.each(["customer", "amount_received"])("rejects mismatched PaymentIntent %s", async field => {
    const f = await monthlyStripeFixture(); if (field === "customer") f.payment.customer = "cus_other"; else f.payment.amount_received = 100;
    await expect(f.service.receive(f.event(), "x", f.provider)).rejects.toMatchObject({ code: "payment_owner_mismatch" });
  });
  it("rejects a cross-realm signed object or recurring interval mismatch", async () => {
    const f = await monthlyStripeFixture(); await expect(f.provider.resolve({ ...f.event(), livemode: true })).rejects.toMatchObject({ code: "payment_mode_mismatch" });
    f.price.recurring.interval = "year"; await expect(f.service.receive(f.event(), "x", f.provider)).rejects.toThrow();
  });
  it("resolves a partial refund through invoice payments without changing access or renewal", async () => {
    const f = await monthlyStripeFixture(); await f.service.receive(f.event(), "paid", f.provider);
    f.refunds.push({ id: "re_partial", amount: 100, payment_intent: f.payment.id, currency: "jpy", status: "succeeded" });
    await f.service.receive(f.event("refund.updated", "re_partial", "evt_refund"), "refund", f.provider);
    expect((await f.service.status("alice")).entitled).toBe(true); expect(f.sub.cancel_at_period_end).toBe(false);
    expect(vi.mocked(f.fetcher).mock.calls.some(([url]) => String(url).includes("payment%5Bpayment_intent%5D=pi_monthly"))).toBe(true);
  });
  it("commits a paid account's dispute hold before a renewal-stop outage; retries through stored outbox", async () => {
    const f = await monthlyStripeFixture(); await f.service.receive(f.event(), "paid", f.provider);
    f.disputes.push({ id: "du_open", payment_intent: f.payment.id, livemode: false, status: "needs_response" });
    const original = f.provider.stopRenewal.bind(f.provider); vi.spyOn(f.provider, "stopRenewal").mockRejectedValueOnce(new Error("stop failed"));
    const event = f.event("charge.dispute.created", "du_open", "evt_dispute"); await expect(f.service.receive(event, "dispute", f.provider)).rejects.toThrow();
    expect((await f.service.status("alice")).entitled).toBe(false);
    vi.mocked(f.provider.stopRenewal).mockImplementation(original); expect(await f.service.receive(event, "dispute", f.provider)).toBe("duplicate");
    expect(f.sub.cancel_at_period_end).toBe(true);
  });
  it("does not create another subscription when provider knows one even if local callbacks are delayed", async () => {
    const f = await monthlyStripeFixture(); const a = f.store.accounts.get("stripe-test:alice")!, signup = a.signups[f.result.orderId];
    signup.sessionId = null; signup.url = null;
    await expect(f.service.checkout("alice", monthlyTerms(f.config), f.provider)).resolves.toMatchObject({ recovered: true, orderId: signup.id });
    expect((await f.service.status("alice", signup.id)).entitled).toBe(true);
    expect(vi.mocked(f.fetcher).mock.calls.filter(([url, init]) => String(url).endsWith("/checkout/sessions") && init?.method === "POST")).toHaveLength(1);
  });
  it.each(["paid", "paid with unused credit", "open", "wrong customer", "wrong subscription"])("handles an ended exam contract with a zero-yen change invoice (%s)", async scenario => {
    const f = await monthlyStripeFixture({ examFullMonth: true, examEndAt: Date.parse("2026-02-03T15:00:00Z") / 1000 });
    f.session.payment_status = "paid";
    await f.service.receive(f.event(), "paid", f.provider);
    f.setClock(new Date("2026-03-01T00:00:00Z"));
    await f.service.recoverElapsedExamEnds("alice", f.provider);
    Object.assign(f.invoice, { billing_reason: "subscription_update", total: 0, amount_paid: 0, amount_due: 0,
      ...(scenario === "open" ? { status: "open" } : {}), ...(scenario === "wrong customer" ? { customer: "cus_other" } : {}) });
    if (scenario === "paid with unused credit") {
      f.addBalance("adjustment", -200, null);
      Object.assign(f.invoice, { starting_balance: -200, ending_balance: -200 });
    }
    if (scenario === "wrong subscription") f.invoice.parent.subscription_details.subscription = "sub_other";
    const result = f.service.checkout("alice", monthlyTerms(f.config), f.provider);
    if (scenario.startsWith("paid")) await expect(result).resolves.toMatchObject({ url: f.session.url });
    else await expect(result).rejects.toThrow();
  });
  it("a fully expired checkout with no subscription closes the pending reservation", async () => {
    const f = await monthlyStripeFixture(); f.session.status = "expired"; (f.session as { subscription: string | null }).subscription = null;
    await f.service.receive(f.event("checkout.session.expired", f.session.id), "expired", f.provider);
    expect(f.store.accounts.get("stripe-test:alice")!.signups[f.result.orderId].state).toBe("expired");
  });
  it("provider failure does not persist a half-applied invoice or receipt", async () => {
    const f = await monthlyStripeFixture(); f.fail("payment_intents/pi_monthly");
    await expect(f.service.receive(f.event(), "x", f.provider)).rejects.toMatchObject({ code: "payment_provider_unavailable" });
    expect(f.store.accounts.get("stripe-test:alice")!.invoices).toEqual({});
  });
  it("rejects post-payment credits unsupported by the fixed-price first release", async () => {
    const f = await monthlyStripeFixture(); f.invoice.post_payment_credit_notes_amount = 100;
    await expect(f.service.receive(f.event(), "credit", f.provider)).rejects.toThrow();
    expect((await f.service.status("alice")).entitled).toBe(false);
  });
  it("refuses a Portal configuration that permits plan changes or immediate cancellation", async () => {
    const f = await monthlyStripeFixture(); f.portalConfiguration.features.subscription_update.enabled = true;
    await expect(f.service.portal("alice", f.provider)).rejects.toThrow(); f.portalConfiguration.features.subscription_update.enabled = false;
    f.portalConfiguration.features.subscription_cancel.mode = "immediately"; await expect(f.service.portal("alice", f.provider)).rejects.toThrow();
  });
  it("retains a signed refund failure correction despite a stale API list and replay", async () => {
    const f = await monthlyStripeFixture(); await f.service.receive(f.event(), "paid", f.provider);
    f.refunds.push({ id: "re_old", payment_intent: f.payment.id, amount: 100, currency: "jpy", status: "pending" });
    const e = f.event("refund.failed", "re_old", "evt_failed"); Object.assign(e.data.object, { amount: 100, currency: "jpy", status: "failed" });
    await f.service.receive(e, "signed-failed", f.provider); await f.service.receive(e, "signed-failed", f.provider);
    expect((await f.service.status("alice")).entitled).toBe(true);
    expect(f.store.accounts.get("stripe-test:alice")!.payments.pi_monthly.refunds.re_old.state).toBe("failed");
  });
});
