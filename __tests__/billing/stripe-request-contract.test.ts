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
  Object.assign(exam.invoice, { billing_reason: "subscription_cycle", status: "open", amount_paid: 0, amount_remaining: 980 });
  exam.line.period = { start: cutoff, end: Date.parse("2026-03-31T00:00:00Z") / 1000 };
  await exam.provider.checkFullMonthEnd(exam.sub.id, exam.customer.id, order, cutoff + 60);

  const trial = await monthlyStripeFixture({ trialDays: 7 });
  const item = trial.sub.items.data[0];
  item.current_period_end = item.current_period_start + 7 * 86400;
  Object.assign(trial.sub, { status: "trialing", trial_end: item.current_period_end, default_payment_method: "pm_trial" });
  Object.assign(trial.invoice, { total: 0, amount_paid: 0, amount_due: 0, amount_remaining: 0 });
  await trial.provider.observe({ customerId: trial.customer.id, subscriptionIds: [trial.sub.id], invoiceIds: [] });
  await trial.provider.endTrial(trial.sub.id, "evt_duplicate");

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
