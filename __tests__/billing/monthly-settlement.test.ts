import { createHash } from "node:crypto";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { emptyAccount } from "@/lib/billing/subscription/domain";
import { projectMonthlyFinanceSnapshot } from "@/lib/billing/subscription/finance";
import { monthlyStripeFixture } from "./monthly-stripe-fixture";

const epoch = (utc: string) => Date.parse(utc) / 1000;
type Fixture = Awaited<ReturnType<typeof monthlyStripeFixture>>;
const account = (f: Fixture) => f.store.accounts.get("stripe-test:alice")!;
const order = (f: Fixture) => account(f).signups[f.result.orderId];

beforeEach(() => vi.stubGlobal("fetch", () => { throw new Error("External fetch forbidden"); }));
afterEach(() => vi.unstubAllGlobals());

it("reopens a completed overcharge review if the bank later returns the refund", async () => {
  const review = vi.fn(async () => true);
  const cutoff = epoch("2027-02-28T00:00Z");
  const end = epoch("2027-03-31T00:00Z");
  const f = await monthlyStripeFixture({
    startedAt: "2027-01-31T00:00Z", examEndAt: epoch("2027-02-10T15:00Z"), examFullMonth: true, reviewExamCharge: review,
  });
  f.setClock(new Date((cutoff + 8000) * 1000));
  Object.assign(f.invoice, { id: "in_late", billing_reason: "subscription_cycle" });
  f.allocation.invoice = f.invoice.id;
  f.sub.latest_invoice = f.invoice.id;
  f.line.period = { start: cutoff, end };
  Object.assign(f.sub.items.data[0], { current_period_start: cutoff, current_period_end: end });

  await f.service.reconcileExamEnd("alice", f.result.orderId, f.provider);
  expect(review).toHaveBeenLastCalledWith(f.result.orderId, f.invoice.id, { card: 980, balance: 0 });
  const refund = { id: "re_bank", payment_intent: f.payment.id, currency: "jpy", amount: 980, status: "succeeded" };
  f.refunds.push(refund);
  await f.service.receive(f.event("refund.updated", refund.id, "evt_ok"), "ok", f.provider);
  expect(order(f)).toMatchObject({ examChargeReviews: { in_late: "resolved" }, examFinalChecked: true });

  review.mockClear();
  const returned = f.event("refund.failed", refund.id, "evt_returned");
  // The signed correction can arrive ahead of Stripe's list and detail reads.
  Object.assign(returned.data.object, { status: "failed" });
  await f.service.receive(returned, "returned", f.provider);
  expect(account(f).payments[f.payment.id].refunds[refund.id].state).toBe("failed");
  expect(order(f).examChargeReviews?.in_late).toBe("pending");
  expect(order(f).examFinalChecked).toBeUndefined();
  expect(review).toHaveBeenCalledExactlyOnceWith(f.result.orderId, f.invoice.id, { card: 980, balance: 0 }, 1);

  refund.status = "failed";
  f.refunds.push({ ...refund, id: "re_replacement", status: "succeeded" });
  await f.service.receive(f.event("refund.updated", "re_replacement", "evt_replaced"), "replaced", f.provider);
  expect(order(f)).toMatchObject({ examChargeReviews: { in_late: "resolved" }, examFinalChecked: true });
  expect(review).toHaveBeenCalledTimes(1);
});

it("retains ordinary paid service while part of the invoice is still funded by credit", async () => {
  const f = await monthlyStripeFixture();
  await f.service.receive(f.event(), "original purchase", f.provider);
  const start = f.line.period.end;
  const end = epoch("2026-03-31T00:00Z");
  f.setClock(new Date((start + 86400) * 1000));
  f.line.period = { start, end };
  Object.assign(f.sub.items.data[0], { current_period_start: start, current_period_end: end });
  f.invoice.id = "in_funded_cycle";
  f.payment.id = "pi_funded_cycle";
  Object.assign(f.allocation, { id: "inpay_funded_cycle", invoice: f.invoice.id, payment: { type: "payment_intent", payment_intent: f.payment.id } });
  f.sub.latest_invoice = f.invoice.id;
  Object.assign(f.invoice, { billing_reason: "subscription_cycle", starting_balance: -310, ending_balance: 0, amount_due: 670, amount_paid: 670 });
  f.addBalance("adjustment", -310, null);
  f.addBalance("applied_to_invoice", 310, f.invoice.id);
  Object.assign(f.payment, { amount: 670, amount_received: 670 });
  f.allocation.amount_paid = 670;
  await f.service.receive(f.event("invoice.paid", f.invoice.id, "evt_renewal"), "paid", f.provider);
  const refund = { id: "re_partial", payment_intent: f.payment.id, currency: "jpy", amount: 669, status: "succeeded" };
  f.refunds.push(refund);
  await f.service.receive(f.event("refund.updated", refund.id, "evt_first"), "first", f.provider);
  expect((await f.service.status("alice")).entitled).toBe(true);

  f.refunds.push({ ...refund, id: "re_one", amount: 1 });
  await f.service.receive(f.event("refund.updated", "re_one", "evt_second"), "second", f.provider);
  const status = () => f.service.status("alice", f.result.orderId);
  expect(await status()).toMatchObject({ entitled: true, expiresAt: new Date(end * 1000).toISOString(), purchase: { status: "paid" } });

  f.addBalance("adjustment", -310, null);
  await f.service.receive(f.event("invoice.paid", f.invoice.id, "evt_unrelated_balance"), "unrelated credit", f.provider);
  expect((await status()).entitled).toBe(true);
  f.addBalance("unapplied_from_invoice", -310, f.invoice.id);
  await f.service.receive(f.event("invoice.paid", f.invoice.id, "evt_restored"), "credit restored", f.provider);
  expect(await status()).toMatchObject({ entitled: false, purchase: { status: "refunded" }, subscription: { cancelAtPeriodEnd: false } });
});

async function queueDuplicateTrial() {
  const f = await monthlyStripeFixture({ trialDays: 7 });
  const end = f.line.period.start + 7 * 86400;
  Object.assign(f.sub, { status: "trialing", trial_end: end, default_payment_method: "pm_trial" });
  f.sub.items.data[0].current_period_end = end;
  Object.assign(f.invoice, { total: 0, amount_due: 0, amount_paid: 0, amount_remaining: 0 });
  Object.assign(f.session, { amount_total: 0, amount_subtotal: 0 });
  const hash = createHash("sha256").update("kakomon-trial-card:v1:fp_fixture_card").digest("hex");
  f.store.accounts.set("stripe-test:bob", {
    ...emptyAccount("bob", "stripe-test", f.config.sourceInstance), trialCards: { [hash]: "sub_previous" },
  });
  f.fail("subscriptions/sub_monthly", "POST");
  await expect(f.service.receive(f.event(), "paid", f.provider)).rejects.toMatchObject({ code: "payment_provider_unavailable" });
  f.fail("");
  return { f, end };
}

it("does not advance a trial charge after a confirmed member cancellation while a provider retry is queued", async () => {
  const { f, end } = await queueDuplicateTrial();
  const changed = await f.service.changeEnding("alice", f.result.orderId, { kind: "cancel" }, f.provider);
  expect(changed.management).toMatchObject({ cancelAtPeriodEnd: true, periodEnd: new Date(end * 1000).toISOString() });
  await f.service.runExamEndCheck("alice", f.result.orderId, f.provider, async () => null);
  expect(f.trialEnds).toHaveLength(0);
  expect(f.sub.cancel_at).toBe(end);
  expect(account(f).trialEndJobs).toEqual({});
});

it.each(["period end", "cancel timestamp", "missing cancel timestamp"] as const)(
  "does not bill a queued duplicate trial if Stripe alone reports %s", async ending => {
    const { f, end } = await queueDuplicateTrial();
    if (ending === "period end") f.sub.cancel_at_period_end = true;
    else Object.assign(f.sub, { cancel_at: ending === "cancel timestamp" ? end : undefined });
    await f.service.runExamEndCheck("alice", f.result.orderId, f.provider, async () => null);
    expect(f.trialEnds).toHaveLength(0);
    expect(account(f).trialEndJobs).toEqual({});
  },
);

it("records and reports a prevented dispute without suspending a paid invoice", async () => {
  const review = vi.fn(async () => true);
  const f = await monthlyStripeFixture({ reviewPurchase: review });
  f.disputes.push({ id: "dp_new", livemode: false, payment_intent: f.payment.id, status: "prevented" });
  expect(await f.service.receive(f.event(), "paid", f.provider)).toBe("processed");
  expect(await f.service.status("alice")).toMatchObject({ entitled: true, subscription: { renewalBlocked: false } });
  expect(account(f).payments[f.payment.id].disputes.dp_new).toBe("prevented");
  expect(account(f).invoices[f.invoice.id].paid).toBe(true);
  expect(order(f).preventedDisputeReviews?.dp_new).toBe("notified");
  const snapshot = projectMonthlyFinanceSnapshot([account(f)], f.config.sourceInstance, f.config.mode, "2026-02-01T00:00:00Z");
  expect(snapshot.payments).toEqual([expect.objectContaining({ settledJPY: 980, disputeHold: false })]);

  await f.service.receive(f.event("charge.dispute.closed", "dp_new", "evt_closed"), "closed", f.provider);
  expect(review).toHaveBeenCalledExactlyOnceWith(f.result.orderId, "dispute_prevented", "dp_new");
});

it("preserves period-end cancellation after a lost local acknowledgement and a stale paid event", async () => {
  const f = await monthlyStripeFixture();
  await f.service.receive(f.event("invoice.paid", f.invoice.id, "evt_renewal"), "paid", f.provider);
  f.store.fail = true;
  await expect(f.service.changeEnding("alice", f.result.orderId, { kind: "cancel" }, f.provider)).rejects.toThrow();
  f.store.fail = false;
  await f.service.changeEnding("alice", f.result.orderId, { kind: "cancel" }, f.provider);
  await f.service.receive(f.event("invoice.paid", f.invoice.id, "evt_stale"), "again", f.provider);
  expect((await f.service.status("alice")).management?.cancelAtPeriodEnd).toBe(true);
  f.setClock(new Date(f.line.period.end * 1000));
  expect((await f.service.status("alice")).entitled).toBe(false);
  expect(vi.mocked(f.fetcher).mock.calls.filter(([url, init]) => String(url).endsWith("/subscriptions/sub_monthly") && init?.method === "POST"))
    .toHaveLength(1);
});
