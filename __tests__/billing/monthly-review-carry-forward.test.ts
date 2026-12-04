import { expect, it, vi } from "vitest";
import { monthlyStripeFixture } from "@/__tests__/billing/monthly-stripe-fixture";
import { monthlyTerms } from "@/lib/billing/subscription/service";

const seconds = (iso: string) => Date.parse(iso) / 1000;
const first = "2027-01-31T00:00:00Z";
const exam = seconds("2027-02-03T15:00:00Z");
const renewal = seconds("2027-02-28T00:00:00Z");
const following = seconds("2027-03-31T00:00:00Z");

it("a late installation after a collected renewal queues the invoice for review", async () => {
  const review = vi.fn(async () => true);
  const f = await monthlyStripeFixture({ startedAt: first, examEndAt: exam, examFullMonth: true, reviewExamCharge: review });
  // Model Stripe having already invoiced and collected while all reconciliation was unavailable.
  f.setClock(new Date((renewal + 7200) * 1000));
  Object.assign(f.invoice, { id: "in_late", billing_reason: "subscription_cycle" });
  Object.assign(f.allocation, { id: "inpay_late", invoice: f.invoice.id });
  f.sub.latest_invoice = f.invoice.id;
  Object.assign(f.line.period, { start: renewal, end: following });
  Object.assign(f.sub.items.data[0], { current_period_start: renewal, current_period_end: following });
  await f.service.reconcileExamEnd("alice", f.result.orderId, f.provider);
  expect(f.sub.status).toBe("canceled");
  expect(f.invoice.amount_paid).toBe(980);
  expect(f.refunds).toHaveLength(0);
  expect(review).toHaveBeenCalledWith(f.result.orderId, f.invoice.id, { card: 980, balance: 0 });
});

it("switching or rebooking monthly on the same account never starts a trial", async () => {
  const f = await monthlyStripeFixture({ startedAt: first, examEndAt: exam, examFullMonth: true, trialDays: 7 });
  await f.service.receive(f.event(), "first", f.provider);
  await f.service.changeEnding("alice", f.result.orderId, { kind: "renew" }, f.provider);
  expect(f.sub).toMatchObject({ cancel_at: null, status: "active", trial_end: null });
  await f.service.changeEnding("alice", f.result.orderId, { kind: "cancel" }, f.provider);
  f.setClock(new Date((renewal + 1) * 1000));
  Object.assign(f.sub, {status:"canceled", ended_at:renewal});
  await f.service.receive(f.event("customer.subscription.deleted", f.sub.id, "evt_ended"), "ended", f.provider);
  const second = await f.service.checkout("alice", monthlyTerms(f.config), f.provider);
  expect(f.store.accounts.get("stripe-test:alice")!.signups[second.orderId].trialDays).toBeUndefined();
  const calls = vi.mocked(f.fetcher).mock.calls.filter(([url, init]) => String(url).endsWith("/checkout/sessions") && init?.method === "POST");
  expect((calls.at(-1)![1]!.body as URLSearchParams).has("subscription_data[trial_period_days]")).toBe(false);
});

it("an existing monthly member sees the face price when the next invoice has a credit", async () => {
  const f = await monthlyStripeFixture({ startedAt: first, examFullMonth: true });
  await f.service.receive(f.event(), "initial", f.provider);
  f.addBalance("adjustment", -200, null);
  const before = await f.service.status("alice");
  expect(before.management?.nextRenewal?.monthlyAmount).toBe(980);
  f.setClock(new Date((renewal + 7200) * 1000));
  Object.assign(f.invoice, { id:"in_credit", billing_reason:"subscription_cycle", starting_balance:-200, amount_due:780, amount_paid:780 });
  Object.assign(f.payment, { id:"pi_credit", amount:780, amount_received:780 });
  Object.assign(f.allocation,{id:"inpay_credit",invoice:f.invoice.id,amount_paid:780,payment:{type:"payment_intent",payment_intent:f.payment.id}});
  Object.assign(f.line.period,{start:renewal,end:following});
  Object.assign(f.sub.items.data[0],{current_period_start:renewal,current_period_end:following});
  f.sub.latest_invoice=f.invoice.id;
  await f.service.receive(f.event("invoice.paid",f.invoice.id,"evt_credit"),"credit",f.provider);
  expect(f.store.accounts.get("stripe-test:alice")!.invoices[f.invoice.id].payments[0].amount).toBe(780);
});


const oldDescription = "受験日 2027-02-03。申込時と以後1か月ごとに980円（税込）。受験日の翌日以降、最初の更新日に自動終了。終了日時・契約管理 https://www.kakomon-ai.jp/billing";

it.each(["受験日 2027-02-03。試験日で自動終了", oldDescription])("replaces a stale description on an already-renewing pre-fix contract (%s)", async description => {
  const f = await monthlyStripeFixture({startedAt:first, examEndAt:exam, examFullMonth:true});
  await f.service.receive(f.event(),"initial",f.provider);
  await f.service.changeEnding("alice",f.result.orderId,{kind:"renew"},f.provider);
  f.sub.description = description;
  await f.service.reconcileExamEnd("alice",f.result.orderId,f.provider);
  expect(f.sub.description).toBe("過去問AI 月額プラン");
  const writes = vi.mocked(f.fetcher).mock.calls.filter(([url, options]) => String(url).endsWith("/subscriptions/sub_monthly") && options?.method === "POST");
  expect(Object.fromEntries(writes.at(-1)![1]!.body as URLSearchParams)).toEqual({ description: "過去問AI 月額プラン" });
  expect((await f.service.status("alice")).management?.examDate).toBeNull();
});

it.each([oldDescription, "運用担当が設定した説明"])("preserves the description of an unchanged exam contract (%s)", async description => {
  const f = await monthlyStripeFixture({ startedAt: first, examEndAt: exam, examFullMonth: true });
  await f.service.receive(f.event(), "initial", f.provider);
  f.sub.description = description;
  const account = f.store.accounts.get("stripe-test:alice")!;
  delete account.signups[f.result.orderId].examDescriptionChecked;
  await f.service.reconcileExamEnd("alice", f.result.orderId, f.provider);
  expect(f.sub.description).toBe(description);
});
