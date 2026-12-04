import { afterEach, expect, it, vi } from "vitest";
import { monthlyTerms } from "@/lib/billing/subscription/service";
import { monthlyStripeFixture } from "./monthly-stripe-fixture";
import { fixture } from "./stripe-fixture";
import { stripeOperations, validateStripeRequest } from "./stripe-request-contract";

afterEach(() => vi.unstubAllGlobals());

it("covers every pinned Stripe operation through the two billing adapters", async () => {
  vi.stubGlobal("fetch", () => { throw new Error("Unexpected external fetch"); });
  const testPass = fixture();
  await testPass.provider.create(testPass.purchase);
  await testPass.provider.snapshot(testPass.event(), "paid");
  await testPass.provider.snapshot(testPass.event("refund.updated"), "refund");
  const livePass = fixture(true);
  await livePass.provider.create(livePass.purchase);

  const monthly = await monthlyStripeFixture({ trialDays: 7 });
  const signup = monthly.store.accounts.get("stripe-test:alice")!.signups[monthly.result.orderId];
  monthly.visible(false);
  await monthly.provider.checkout(monthly.customer.id, signup, "alice@example.invalid");
  await monthly.provider.checkoutSession(monthly.customer.id, { ...signup, sessionId: null });
  await monthly.provider.portal(monthly.customer.id, monthly.config.portalConfigurationId);
  await monthly.provider.resolve({ ...monthly.event("charge.refunded", "ch_monthly"), data: { object: { id: "ch_monthly" } } });
  monthly.disputes.push({ id: "dp_fixture", livemode: false, payment_intent: monthly.payment.id, status: "needs_response" });
  await monthly.service.receive(monthly.event("charge.dispute.created", "dp_fixture"), "dispute", monthly.provider);
  monthly.session.status = "open";
  await monthly.provider.expireCheckout(monthly.session.id);

  const examEndAt = Date.parse("2026-02-03T15:00:00Z") / 1000;
  const exam = await monthlyStripeFixture({ examEndAt, examFullMonth: true });
  await exam.service.receive(exam.event(), "initial", exam.provider);
  const order = exam.store.accounts.get("stripe-test:alice")!.signups[exam.result.orderId];
  const cutoff = Date.parse("2026-02-28T00:00:00Z") / 1000;
  exam.setClock(new Date((cutoff + 60) * 1000));
  Object.assign(exam.invoice, { billing_reason: "subscription_cycle", status: "draft", amount_paid: 0, amount_remaining: 980 });
  exam.line.period = { start: cutoff, end: Date.parse("2026-03-31T00:00:00Z") / 1000 };
  await exam.provider.checkFullMonthEnd(exam.sub.id, exam.customer.id, order, cutoff + 60);
  expect(exam.invoice.status).toBe("void");

  const trial = await monthlyStripeFixture({ trialDays: 7 });
  const item = trial.sub.items.data[0];
  item.current_period_end = item.current_period_start + 7 * 86400;
  Object.assign(trial.sub, { status: "trialing", trial_end: item.current_period_end, default_payment_method: "pm_trial" });
  Object.assign(trial.invoice, { total: 0, amount_paid: 0, amount_due: 0, amount_remaining: 0 });
  await trial.provider.observe({ customerId: trial.customer.id, subscriptionIds: [trial.sub.id], invoiceIds: [] });
  await trial.provider.endTrial(trial.sub.id, "evt_duplicate", item.current_period_start);

  const writeoff = await monthlyStripeFixture({ examEndAt });
  const smallInvoice = { id: writeoff.invoice.id, customerId: writeoff.customer.id, subscriptionId: writeoff.sub.id,
    priceId: writeoff.price.id, amount: 24, periodStart: writeoff.line.period.start, periodEnd: examEndAt,
    paid: false, examFinalCycle: true as const, payments: [] };
  Object.assign(writeoff.invoice, { billing_reason: "subscription_cycle", total: 24, amount_paid: 0,
    amount_due: 24, amount_remaining: 24, status: "draft" });
  await writeoff.provider.clearSmallExamBalance(writeoff.customer.id, smallInvoice);
  Object.assign(writeoff.invoice, { status: "paid", amount_remaining: 0, ending_balance: 24 });
  writeoff.addBalance("invoice_too_small", 24, writeoff.invoice.id);
  await writeoff.provider.clearSmallExamBalance(writeoff.customer.id, smallInvoice);

  // Also send the legacy trial and legacy cancellation form through the same request checks.
  const legacy = await monthlyStripeFixture({ trialDays: 7, examEndAt });
  legacy.visible(false);
  await legacy.service.checkout("alice", monthlyTerms(legacy.config), legacy.provider);

  const calls = [testPass, livePass, monthly, exam, trial, writeoff, legacy].flatMap(f => vi.mocked(f.fetcher).mock.calls);
  const exercised = new Set(calls.map(([input, init]) => validateStripeRequest(input, init)));
  expect([...exercised].sort()).toEqual([...stripeOperations].sort());
});

function checkoutOrder(f: Awaited<ReturnType<typeof monthlyStripeFixture>>) {
  return f.store.accounts.get("stripe-test:alice")!.signups[f.result.orderId];
}

it("checks the Checkout expiry retry and a previous exam invoice on reapplication", async () => {
  const examEndAt = Date.parse("2026-02-03T15:00:00Z") / 1000;
  const f = await monthlyStripeFixture({ examEndAt, examFullMonth: true });
  f.session.status = "open";
  f.fail(`checkout/sessions/${f.session.id}/expire`, "POST");
  const mockFetch = vi.mocked(f.fetcher);
  const respond = mockFetch.getMockImplementation()!;
  mockFetch.mockImplementation(async (input, init) => {
    if (String(input).endsWith("/expire")) f.session.status = "expired";
    return respond(input, init);
  });
  await f.provider.expireCheckout(f.session.id);
  expect(mockFetch.mock.calls.filter(([input]) => String(input).endsWith(`/checkout/sessions/${f.session.id}`))).toHaveLength(2);

  f.sub.status = "canceled";
  await f.provider.checkout(f.customer.id, checkoutOrder(f));
  expect(mockFetch.mock.calls.some(([input]) => String(input).endsWith(`/invoices/${f.invoice.id}`))).toBe(true);
});

it("checks both the unallocated payment lookup and the individual refund lookup", async () => {
  const f = await monthlyStripeFixture();
  f.allocationsVisible(false);
  f.refundDetails.set("re_early", { id: "re_early", payment_intent: f.payment.id, currency: "jpy", amount: 980, status: "succeeded" });

  expect(await f.service.receive(f.event("refund.updated", "re_early"), "refund before allocation", f.provider)).toBe("processed");
  const operations = vi.mocked(f.fetcher).mock.calls.map(([input, init]) => validateStripeRequest(input, init));
  expect(operations.filter(op => op === "GET /v1/payment_intents/{intent}")).toHaveLength(2);
  expect(operations).toContain("GET /v1/refunds/{refund}");
});

it("checks the distinct subscription updates for member cancellation, App Store overlap and description repair", async () => {
  const member = await monthlyStripeFixture();
  await member.service.receive(member.event(), "paid", member.provider);
  const change = await member.service.changeEnding("alice", member.result.orderId, { kind: "cancel" }, member.provider);
  expect(change.management?.cancelAtPeriodEnd).toBe(true);

  const overlap = await monthlyStripeFixture();
  await expect(overlap.provider.stopAppStoreOverlapRenewal(overlap.sub.id, overlap.customer.id, checkoutOrder(overlap)))
    .resolves.toBe(overlap.sub.items.data[0].current_period_end);

  const examEndAt = Date.parse("2026-02-03T15:00:00Z") / 1000;
  const exam = await monthlyStripeFixture({ examEndAt, examFullMonth: true });
  exam.sub.description = "受験日 2026-02-03。試験日で自動終了";
  exam.sub.metadata.member_ending = "renew";
  await exam.provider.repairExamDescription(exam.sub.id, exam.customer.id, checkoutOrder(exam));
  expect(exam.sub.description).toBe("過去問AI 月額プラン");
});

it("checks the legacy charge lookup when a refund event omits the payment intent", async () => {
  const f = fixture();
  vi.mocked(f.fetcher).mockImplementationOnce(async () => Response.json({
    id: f.intent.latest_charge.id, livemode: false, payment_intent: f.intent.id,
  }));
  await f.provider.snapshot({
    id: "evt_charge_only", type: "refund.updated", livemode: false,
    data: { object: { id: f.refund.id, charge: f.intent.latest_charge.id } },
  }, "refund");
  const [input, init] = vi.mocked(f.fetcher).mock.calls[0];
  expect(validateStripeRequest(input, init)).toBe("GET /v1/charges/{charge}");
});

const monthlyForm = { mode: "subscription", "line_items[0][price]": "price_fixture", "allowed_payment_method_types[0]": "card" };
const checkout = (form: Record<string, string>, stripeVersion = "2026-09-30.endive") => validateStripeRequest("https://api.stripe.com/v1/checkout/sessions", {
  method: "POST", headers: { "Stripe-Version": stripeVersion, "Content-Type": "application/x-www-form-urlencoded" },
  body: new URLSearchParams({ ...monthlyForm, ...form }),
});

it.each([
  ["removed field", { "payment_method_types[0]": "card" }, /unknown parameter/],
  ["unknown nested field", { "subscription_data[plan_description]": "plan" }, /unknown parameter/],
  ["boolean", { "automatic_tax[enabled]": "no" }, /expected boolean/],
  ["integer", { "line_items[0][quantity]": "1.5" }, /expected integer/],
  ["array", { "allowed_payment_method_types[2]": "card" }, /invalid array index/],
  ["enum", { "allowed_payment_method_types[0]": "appl_pay" }, /invalid enum value/],
  ["mode constraint", { "payment_intent_data[metadata][order_id]": "order" }, /incompatible with Checkout mode/],
  ["trial constraint", { "subscription_data[trial_end]": "1800000000", "subscription_data[trial_period_days]": "7" }, /mutually exclusive/],
  ["price constraint", { "line_items[0][price_data][currency]": "jpy" }, /exactly one of price and price_data/],
] as const)("rejects a request with an invalid %s", (_label, form, error) => {
  expect(() => checkout(form)).toThrow(error);
});

it("rejects wrong versions, misplaced form fields and unknown query parameters", () => {
  expect(() => checkout({}, "2026-08-26.dahlia")).toThrow(/Stripe-Version/);
  const headers = { "Stripe-Version": "2026-09-30.endive" };
  expect(() => validateStripeRequest("https://api.stripe.com/v1/subscriptions/sub_fixture?invoice_now=false", { method: "DELETE", headers })).not.toThrow();
  expect(() => validateStripeRequest("https://api.stripe.com/v1/subscriptions/sub_fixture?invoice_now=perhaps", { method: "DELETE", headers }))
    .toThrow(/query.invoice_now: expected boolean/);
  expect(() => validateStripeRequest("https://api.stripe.com/v1/invoices?subcription=sub_fixture", { headers }))
    .toThrow(/query.subcription: unknown parameter/);
});

it("checks Stripe's page size range and verifies expansion paths against the operation's response", () => {
  const headers = { "Stripe-Version": "2026-09-30.endive" };
  const read = (path: string) => validateStripeRequest(`https://api.stripe.com/v1/${path}`, { headers });
  for (const limit of [1, 100]) expect(read(`invoices?limit=${limit}`)).toBe("GET /v1/invoices");
  for (const limit of [0, 101]) expect(() => read(`invoices?limit=${limit}`)).toThrow(/limit must be between 1 and 100/);
  expect(read("checkout/sessions/cs_fixture?expand[]=payment_intent.latest_charge")).toBe("GET /v1/checkout/sessions/{session}");
  expect(read("invoices?expand[]=data.customer")).toBe("GET /v1/invoices");
  expect(() => read("invoices?expand[]=customer")).toThrow(/not expandable/);
  expect(() => read("payment_intents/pi_fixture?expand[]=no_such_field")).toThrow(/not expandable/);
  expect(() => read("payment_intents/pi_fixture?expand[]=latest_charge.id")).toThrow(/not expandable/);
  expect(() => read("invoices?expand[]=data.customer.default_source.customer.default_source")).toThrow(/not expandable/);
  expect(checkout({ "expand[0]": "payment_intent.latest_charge" })).toBe("POST /v1/checkout/sessions");
  expect(() => checkout({ "expand[0]": "payment_intent.unknown" })).toThrow(/not expandable/);
});
