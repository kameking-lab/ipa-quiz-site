import { describe, expect, it, vi } from "vitest";
import { examEndTimestamp, fullMonthExamQuoteLabels, monthlyBoundaryAtOrAfter } from "@/lib/billing/exam-end";
import { monthlyTerms } from "@/lib/billing/subscription/service";
import { checkoutBillingStats } from "@/lib/billing/subscription/trial-stats";
import { examFullMonthEnabled } from "@/lib/billing/subscription/config";
import { monthlyStripeFixture } from "./monthly-stripe-fixture";

const seconds = (iso: string) => Date.parse(iso) / 1000;
const account = (f: Awaited<ReturnType<typeof monthlyStripeFixture>>) => f.store.accounts.get("stripe-test:alice")!;
function checkoutBody(f: Awaited<ReturnType<typeof monthlyStripeFixture>>) {
  return vi.mocked(f.fetcher).mock.calls.findLast(([url, init]) => String(url).endsWith("/checkout/sessions") && init?.method === "POST")?.[1]?.body as URLSearchParams;
}

describe("new Web exam bookings charge full months", () => {
  it("charges 980 at signup even when the exam ends during the former trial, and unlocks the whole month", async () => {
    const cutoff = seconds("2026-02-03T15:00:00Z");
    const f = await monthlyStripeFixture({ examFullMonth: true, examEndAt: cutoff, trialDays: 7, exam: "ip" });
    const body = checkoutBody(f);
    expect(body.has("subscription_data[trial_period_days]")).toBe(false);
    expect(body.get("subscription_data[metadata][exam_billing]")).toBe("full_month");
    expect(body.get("allowed_payment_method_types[0]")).toBe("card");
    expect(body.get("subscription_data[description]")).toBe("過去問AI 月額プラン");
    expect(body.get("custom_text[submit][message]")).toContain("1回・980円");
    expect(account(f).signups[f.result.orderId]).not.toHaveProperty("trialDays");
    f.session.payment_status = "paid";
    await f.service.receive(f.event("checkout.session.completed", f.session.id), "checkout", f.provider);
    const final = "2026-02-28T00:00:00.000Z";
    expect(f.sub).toMatchObject({ cancel_at: seconds(final), description: "過去問AI 月額プラン" });
    expect(await f.service.status("alice", f.result.orderId)).toMatchObject({ expiresAt: final,
      management: { examDate: "2026-02-03", examEndsAt: final }, purchase: { paidAtSignup: 980 } });
    expect(checkoutBillingStats([account(f)]).exam).toEqual({ checkout: 1, charged: 1, noCharge: 0, unknown: 0 });
    f.setClock(new Date((cutoff + 1) * 1000));
    await f.service.runExamEndCheck("alice", f.result.orderId, f.provider, async () => null);
    expect((await f.service.status("alice")).entitled).toBe(true);
    expect(vi.mocked(f.fetcher).mock.calls.some(([, init]) => init?.method === "DELETE")).toBe(false);
    f.setClock(new Date(final));
    expect((await f.service.status("alice")).entitled).toBe(false);
    await f.service.recoverElapsedExamEnds("alice", f.provider);
    expect(f.sub.status).toBe("canceled");
    expect(Object.values(account(f).invoices).map(invoice => invoice.amount)).toEqual([980]);
  });

  it("renews for a full 980 yen in the last month, including month-end clamping", async () => {
    const cutoff = seconds("2026-03-16T15:00:00Z");
    const f = await monthlyStripeFixture({ examFullMonth: true, examEndAt: cutoff });
    await f.service.receive(f.event(), "first", f.provider);
    const final = "2026-03-31T00:00:00.000Z";
    const renewal = "2026-02-28T00:00:00.000Z";
    expect(await f.service.status("alice")).toMatchObject({ management: { examEndsAt: final, nextRenewal: { at: renewal, monthlyAmount: 980 } } });
    expect(f.sub).toMatchObject({ cancel_at: seconds(final) });
    f.setClock(new Date(renewal));
    Object.assign(f.invoice, { id: "in_renewal", billing_reason: "subscription_cycle" });
    Object.assign(f.allocation, { id: "inpay_renewal", invoice: f.invoice.id, payment: { type: "payment_intent", payment_intent: "pi_renewal" } });
    f.payment.id = "pi_renewal";
    f.line.period = { start: seconds(renewal), end: seconds(final) };
    Object.assign(f.sub.items.data[0], { current_period_start: seconds(renewal), current_period_end: seconds(final) });
    f.sub.latest_invoice = f.invoice.id;
    await f.service.receive(f.event("invoice.paid", f.invoice.id, "evt_renewal"), "renewal", f.provider);
    expect(Object.values(account(f).invoices).map(invoice => invoice.amount)).toEqual([980, 980]);
    expect((await f.service.status("alice")).management).not.toHaveProperty("nextRenewal");
    f.setClock(new Date((cutoff + 1) * 1000));
    expect((await f.service.status("alice")).expiresAt).toBe(final);
  });

  it("keeps the original policy through rollback and still charges immediately for a returning buyer", async () => {
    const cutoff = seconds("2026-02-03T15:00:00Z");
    const f = await monthlyStripeFixture({ examFullMonth: true, examEndAt: cutoff, trialDays: 7 });
    f.config.examFullMonth = false;
    await f.service.receive(f.event(), "first", f.provider);
    expect(f.sub).toMatchObject({ cancel_at: seconds("2026-02-28T00:00:00Z") });
    await f.service.runExamEndCheck("alice", f.result.orderId, f.provider, async () => null);
    f.setClock(new Date("2026-03-01T00:00:00Z"));
    await f.service.recoverElapsedExamEnds("alice", f.provider);
    f.config.examFullMonth = true;
    const second = await f.service.checkout("alice", monthlyTerms(f.config), f.provider, undefined, undefined, undefined, seconds("2026-03-17T15:00:00Z"));
    expect(account(f).signups[second.orderId]).toMatchObject({ examFullMonth: true, amount: 980 });
    expect(checkoutBody(f).has("subscription_data[trial_period_days]")).toBe(false);
  });

  it("keeps the monthly trial and supports reverting the exam offer for new signups", async () => {
    expect(examFullMonthEnabled({})).toBe(true);
    expect(examFullMonthEnabled({ BILLING_EXAM_FULL_MONTH: "false" })).toBe(false);
    const monthly = await monthlyStripeFixture({ examFullMonth: true, trialDays: 7 });
    expect(checkoutBody(monthly).get("subscription_data[trial_period_days]")).toBe("7");
    monthly.session.payment_status = "no_payment_required";
    Object.assign(monthly.sub, { status: "trialing", trial_end: seconds("2026-02-07T00:00:00Z"), default_payment_method: "pm_trial" });
    monthly.sub.items.data[0].current_period_end = seconds("2026-02-07T00:00:00Z");
    Object.assign(monthly.invoice, { total: 0, amount_paid: 0, amount_due: 0 });
    await monthly.service.receive(monthly.event("checkout.session.completed", monthly.session.id), "trial", monthly.provider);
    expect(checkoutBillingStats([account(monthly)]).monthly).toEqual({ checkout: 1, charged: 0, noCharge: 1, unknown: 0 });
    const legacy = await monthlyStripeFixture({ trialDays: 7, examEndAt: seconds("2026-02-03T15:00:00Z") });
    expect(checkoutBody(legacy).get("subscription_data[trial_period_days]")).toBe("7");
    expect(checkoutBody(legacy).has("metadata[exam_billing]")).toBe(false);
  });

  it("uses the boundary itself if the exam cutoff lands exactly on it", () => {
    const anchor = seconds("2028-01-31T15:00:00Z");
    const leapDay = seconds("2028-02-29T15:00:00Z");
    expect(monthlyBoundaryAtOrAfter(anchor, leapDay)).toBe(leapDay);
    expect(monthlyBoundaryAtOrAfter(anchor, leapDay + 1)).toBe(seconds("2028-03-31T15:00:00Z"));
  });

  it("admits today's exam after 23:29 JST and lets Checkout remain open beyond midnight", async () => {
    const startedAt = "2027-01-31T14:59:00Z";
    const now = new Date(startedAt);
    const cutoff = examEndTimestamp("2027-01-31", now, true)!;
    expect(cutoff).toBe(seconds("2027-01-31T15:00:00Z"));
    expect(examEndTimestamp("2027-01-31", new Date("2027-01-31T15:00:00Z"), true)).toBeNull();
    const f = await monthlyStripeFixture({ examFullMonth: true, examEndAt: cutoff, startedAt });
    expect(checkoutBody(f).get("expires_at")).toBe(String(seconds("2027-01-31T16:00:00Z")));
    expect(checkoutBody(f).get("custom_text[submit][message]")).toContain("1回・980円");
    f.session.status = "open";
    f.setClock(new Date((cutoff + 1) * 1000));
    await f.service.runExamEndCheck("alice", f.result.orderId, f.provider, async () => null);
    expect(account(f).signups[f.result.orderId].state).toBe("pending");
  });

  it("quotes both amounts and both local end dates at a month-clamping boundary", async () => {
    const startedAt = "2027-01-30T23:59:00Z";
    const cutoff = seconds("2027-02-28T15:00:00Z");
    const f = await monthlyStripeFixture({ examFullMonth: true, examEndAt: cutoff, startedAt });
    const quote = fullMonthExamQuoteLabels(seconds(startedAt), cutoff, 980);
    expect(quote).toMatchObject({ charges: "1〜2回・980〜1,960円", ending: "3月1日〜3月31日" });
    expect(checkoutBody(f).get("custom_text[submit][message]")).toContain(`支払総額 ${quote.charges}`);
    expect(checkoutBody(f).get("custom_text[submit][message]")).toContain(`終了予定日 ${quote.ending}`);
  });

  it("retries a missed reservation, rechecks it before renewal, and honors a subsequent explicit change", async () => {
    const cutoff = seconds("2026-02-03T15:00:00Z");
    const final = seconds("2026-02-28T00:00:00Z");
    const f = await monthlyStripeFixture({ examFullMonth: true, examEndAt: cutoff });
    f.fail("subscriptions/sub_monthly", "POST");
    await expect(f.service.receive(f.event(), "first", f.provider)).rejects.toMatchObject({ code: "payment_provider_unavailable" });
    expect(await f.service.status("alice")).toMatchObject({ management: { examEndPending: true } });
    f.fail("");
    await f.service.runExamEndCheck("alice", f.result.orderId, f.provider, async () => null);
    expect(f.sub).toMatchObject({ cancel_at: final });
    Object.assign(f.sub, { cancel_at: null });
    f.setClock(new Date((final - 3600) * 1000));
    await f.service.runExamEndCheck("alice", f.result.orderId, f.provider, async () => null);
    expect(f.sub).toMatchObject({ cancel_at: final });
    f.sub.description = "受験日が含まれる既存の説明";
    await f.service.changeEnding("alice", f.result.orderId, { kind: "exam", at: seconds("2026-03-15T15:00:00Z") }, f.provider);
    expect(f.sub).toMatchObject({ cancel_at: seconds("2026-03-31T00:00:00Z"), description: "過去問AI 月額プラン" });
    await f.service.changeEnding("alice", f.result.orderId, { kind: "renew" }, f.provider);
    expect(f.sub).toMatchObject({ cancel_at: null, description: "過去問AI 月額プラン" });
  });

  it.each(["draft", "open", "paid"])("stops a late renewal with a %s invoice", async status => {
    const review = vi.fn(async () => true);
    const cutoff = seconds("2026-02-28T00:00:00Z");
    const f = await monthlyStripeFixture({ examFullMonth: true, examEndAt: seconds("2026-02-03T15:00:00Z"), reviewExamCharge: review });
    const initial = structuredClone(f.invoice);
    f.earlierInvoices.set(initial.id, { invoice: initial, line: structuredClone(f.line) });
    const end = seconds("2026-03-31T00:00:00Z");
    f.setClock(new Date(cutoff * 1000));
    Object.assign(f.invoice, { id: "in_late", billing_reason: "subscription_cycle", status,
      amount_paid: status === "paid" ? 980 : 0, amount_remaining: status === "paid" ? 0 : 980 });
    Object.assign(f.allocation, { invoice: f.invoice.id });
    Object.assign(f.sub.items.data[0], { current_period_start: cutoff, current_period_end: end });
    f.sub.latest_invoice = f.invoice.id;
    f.line.period = { start: cutoff, end };
    await f.service.receive(f.event(status === "paid" ? "invoice.paid" : "invoice.created"), "late", f.provider);
    expect(f.sub.status).toBe("canceled");
    expect(initial.status).toBe("paid");
    expect((await f.service.status("alice")).entitled).toBe(false);
    if (status === "paid") {
      expect(f.invoice.status).toBe("paid");
      expect(review).toHaveBeenCalledExactlyOnceWith(f.result.orderId, f.invoice.id, { card: 980, balance: 0 });
      expect(account(f).signups[f.result.orderId].examChargeReviews).toEqual({ in_late: "pending" });
      const refund = { id: "re_late", payment_intent: f.payment.id, amount: 980, currency: "jpy", status: "succeeded" };
      f.refunds.push(refund);
      await f.service.receive(f.event("refund.updated", refund.id, "evt_reviewed_refund"), "refunded", f.provider);
      expect(account(f).payments[f.payment.id].refunds.re_late).toMatchObject({ amount: 980, state: "succeeded" });
      expect(account(f).signups[f.result.orderId].examChargeReviews).toEqual({ in_late: "resolved" });
      expect(review).toHaveBeenCalledTimes(1);
    } else {
      expect(f.invoice).toMatchObject({ status: "void", auto_advance: false });
      expect(review).not.toHaveBeenCalled();
    }
    await f.service.runExamEndCheck("alice", f.result.orderId, f.provider, async () => null);
    const calls = vi.mocked(f.fetcher).mock.calls;
    expect(calls.filter(([url]) => String(url).endsWith("/void"))).toHaveLength(status === "paid" ? 0 : 1);
    expect(calls.some(([url, init]) => String(url).endsWith("/refunds") && init?.method === "POST")).toBe(false);
  });
});
