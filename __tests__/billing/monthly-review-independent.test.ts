import { afterEach, expect, it, vi } from "vitest";
import { createElement } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { monthlyTerms } from "@/lib/billing/subscription/service";
import { AutoCheckout } from "@/app/billing/start/AutoCheckout";
import { monthlyStripeFixture } from "@/__tests__/billing/monthly-stripe-fixture";
afterEach(() => { cleanup(); vi.useRealTimers(); });
// The submit button reads "決済へ進む", or "N日間無料で始める（カード登録へ）" for a trial.
const CHECKOUT_BUTTON = /^(決済へ進む|\d+日間無料で始める（カード登録へ）)$/;
it("keeps the review open after the 780-yen refund until the 200-yen invoice credit is restored", async () => {
  const cutoff = sec("2027-02-28T00:00Z");
  const end = sec("2027-03-31T00:00Z");
  const review = vi.fn(async()=>true);
  const f=await monthlyStripeFixture({startedAt:"2027-01-31T00:00Z",examEndAt:sec("2027-02-03T15:00Z"),examFullMonth:true,reviewExamCharge:review});
  f.setClock(new Date((cutoff+7201)*1000));
  Object.assign(f.invoice,{id:"in_late",billing_reason:"subscription_cycle",starting_balance:-200,amount_due:780,amount_paid:780});
  f.addBalance("adjustment",-200,null);
  f.addBalance("applied_to_invoice",200,f.invoice.id);
  Object.assign(f.payment,{amount:780,amount_received:780});
  Object.assign(f.allocation,{invoice:f.invoice.id,amount_paid:780});
  Object.assign(f.sub.items.data[0],{current_period_start:cutoff,current_period_end:end});
  f.line.period={start:cutoff,end};
  f.sub.latest_invoice=f.invoice.id;
  f.refunds.push({id:"re_cash",payment_intent:f.payment.id,currency:"jpy",amount:780,status:"succeeded"});
  await f.service.reconcileExamEnd("alice",f.result.orderId,f.provider);
  const a=f.store.accounts.get("stripe-test:alice")!;
  expect(a.invoices.in_late.customerCredit).toBe(200);
  expect(a.signups[f.result.orderId].examChargeReviews?.in_late).toBe("pending");
  expect(a.signups[f.result.orderId].examFinalChecked).toBeUndefined();
  expect(review).toHaveBeenCalledExactlyOnceWith(f.result.orderId, f.invoice.id, { card: 0, balance: 200 });
  expect(f.customer.balance).toBe(0);
  // A late correction must also reopen legacy reviews that had been marked done.
  a.signups[f.result.orderId].examChargeReviews!.in_late = "notified";
  a.signups[f.result.orderId].examFinalChecked = true;
  f.addBalance("unapplied_from_invoice", -200, f.invoice.id);
  f.addBalance("applied_to_invoice", 200, f.invoice.id);
  f.addBalance("adjustment", -200, null);
  await f.service.reconcileExamEnd("alice", f.result.orderId, f.provider);
  expect(review).toHaveBeenCalledTimes(2);
  expect(review).toHaveBeenLastCalledWith(f.result.orderId, f.invoice.id, { card: 0, balance: 200 });
  f.addBalance("adjustment", -70, null, { exam_overcharge_invoice: f.invoice.id, source_instance: f.config.sourceInstance });
  await f.service.reconcileExamEnd("alice", f.result.orderId, f.provider);
  expect(review).toHaveBeenLastCalledWith(f.result.orderId, f.invoice.id, { card: 0, balance: 130 });
  f.addBalance("adjustment", -130, null, { exam_overcharge_invoice: f.invoice.id, source_instance: f.config.sourceInstance });
  await f.service.reconcileExamEnd("alice", f.result.orderId, f.provider);
  const latest = f.store.accounts.get("stripe-test:alice")!.signups[f.result.orderId];
  expect(latest.examChargeReviews?.in_late).toBe("resolved");
  expect(latest.examFinalChecked).toBe(true);
  expect(review).toHaveBeenCalledTimes(3);
});
const sec = (s: string) => Date.parse(s)/1000;

it("the monthly offer uses the end of the trial even if the subscription starts after midnight", async () => {
  const quotedAt = "2027-01-31T14:59:00Z";
  const startedAt = "2027-01-31T15:01:00Z";
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(quotedAt));
  render(createElement(AutoCheckout, {terms:"test",returnTo:null,fallback:"/billing",
    today:"2027-01-31",quotedAt,trialDays:7,officialDates:[]}));
  fireEvent.click(screen.getByRole("radio",{name:"自動更新（いつでも解約できる）"}));
  expect(screen.getByRole("radio", { name: "自動更新（いつでも解約できる）" })).toHaveAccessibleDescription(/無料が終わる日に\s*980円/);
  const notice = "次回請求日 2月7日（1月31日申込の場合）。次回請求日 2月8日（2月1日申込の場合）。";
  expect(screen.getByRole("button", { name: CHECKOUT_BUTTON })).toHaveAccessibleDescription(expect.stringContaining(notice));
  const f = await monthlyStripeFixture({ trialDays: 7, startedAt: quotedAt });
  const sessions = () => vi.mocked(f.fetcher).mock.calls
    .filter(([url, opt]) => String(url).endsWith("/checkout/sessions") && opt?.method === "POST")
    .map(([, opt]) => opt!.body as URLSearchParams);
  expect(sessions()[0].get("custom_text[submit][message]")).toContain(notice);
  f.visible(false);
  f.session.status = "open";
  const resume = () => f.service.checkout("alice", monthlyTerms(f.config), f.provider);
  expect((await resume()).orderId).toBe(f.result.orderId);
  f.setClock(new Date(startedAt));
  vi.setSystemTime(new Date(startedAt));
  fireEvent(window, new Event("pageshow"));
  expect(screen.getByRole("button", { name: CHECKOUT_BUTTON })).toHaveAccessibleDescription(/次回請求日 2月8日（2月1日申込の場合）。次回請求日 2月9日（2月2日申込の場合）。/);
  expect(screen.getByRole("button", { name: CHECKOUT_BUTTON })).not.toHaveAccessibleDescription(/2月7日/);
  expect(await resume()).toMatchObject({ orderId: f.result.orderId, url: f.result.url });
  expect(f.store.accounts.get("stripe-test:alice")!.signups[f.result.orderId].state).toBe("pending");
  expect(sessions()).toHaveLength(1);
  const body = sessions()[0];
  expect(body.has("expires_at")).toBe(false);
  expect(body.get("subscription_data[trial_period_days]")).toBe("7");
  expect(body.has("subscription_data[trial_end]")).toBe(false);
  expect(body.get("custom_text[submit][message]")).toContain("以前に無料期間を使ったカードでは申込時に980円（税込）を請求します");
  expect(body.get("custom_text[submit][message]")).toContain(notice);
  expect(body.get("custom_text[submit][message]")).not.toContain("2月9日");
  expect(new Date((sec(startedAt)+7*86400)*1000).toLocaleDateString("ja-JP",{timeZone:"Asia/Tokyo"})).toBe("2027/2/8");
});

it("lists only possible renewal dates across JST and UTC month-end without a trial", async () => {
  const startedAt = "2027-02-28T14:59:00Z";
  const f = await monthlyStripeFixture({ startedAt });
  const body = vi.mocked(f.fetcher).mock.calls.find(([url]) => String(url).endsWith("/checkout/sessions"))![1]!.body as URLSearchParams;
  expect(body.has("expires_at")).toBe(false);
  const message = body.get("custom_text[submit][message]");
  expect(message).toContain("次回請求日 3月28日（2月28日申込の場合）");
  expect(message).toContain("次回請求日 3月29日または4月1日（3月1日申込の場合）");
});

it.each([
  [0, "2027-02-28", "次回請求なし。"],
  [0, "2027-03-01", "次回請求日 2月28日（日割り額が50円以上の場合のみ）"],
  [0, "2027-03-15", "次回請求日 2月28日"],
  [7, "2027-02-06", "次回請求なし。"],
  [7, "2027-02-07", "次回請求なし。"],
  [7, "2027-02-08", "次回請求日 2月7日（日割り額が50円以上の場合のみ）"],
] as const)("matches prorated Checkout and the offer for a %i-day trial and %s exam", async (trialDays, date, expected) => {
  const startedAt = "2027-01-31T00:00:00Z";
  render(createElement(AutoCheckout, {
    terms: "test", returnTo: null, fallback: "/billing", today: "2027-01-31", quotedAt: startedAt, trialDays,
    examFullMonth: false, officialDates: [{ key: "exam", date, label: "試験日", sourceUrl: "https://example.invalid/exam" }],
  }));
  const f = await monthlyStripeFixture({ startedAt, trialDays, examEndAt: sec(date + "T15:00:00Z") });
  const body = vi.mocked(f.fetcher).mock.calls.find(([url]) => String(url).endsWith("/checkout/sessions"))![1]!.body as URLSearchParams;
  expect(Number(body.get("expires_at"))).toBe(Math.min(sec(startedAt) + 23 * 3600, sec(date + "T15:00:00Z")));
  const notice = screen.getByText(/次回請求(日|なし)/).textContent!;
  expect(notice).toContain(expected);
  expect(body.get("custom_text[submit][message]")).toContain(notice);
  if (expected === "次回請求なし。") expect(notice).not.toContain("次回請求日");
});

it.each([false, true])("verifies the later cycle invoice independently (an unconfirmed cycle is present: %s)", async unconfirmed => {
  const cutoff = sec("2027-02-28T00:00Z");
  const end = sec("2027-03-31T00:00Z");
  const review = vi.fn(async()=>true);
  const f=await monthlyStripeFixture({startedAt:"2027-01-31T00:00Z",examEndAt:sec("2027-02-03T15:00Z"),examFullMonth:true,reviewExamCharge:review});
  f.setClock(new Date((cutoff+7200)*1000));
  const unrelated = {...structuredClone(f.invoice),id:"in_change",billing_reason:"subscription_update"};
  f.earlierInvoices.set(unrelated.id,{invoice:unrelated,line:{...structuredClone(f.line),period:{start:cutoff+1,end}}});
  const manual = { ...unrelated, id: "in_manual", billing_reason: "manual" };
  f.earlierInvoices.set(manual.id, { invoice: manual, line: { ...structuredClone(f.line), period: { start: cutoff + 2, end } } });
  if (unconfirmed) {
    const wrong = { ...unrelated, id: "in_wrong", billing_reason: "subscription_cycle", total: 979 };
    f.earlierInvoices.set(wrong.id, { invoice: wrong, line: { ...structuredClone(f.line), period: { start: cutoff, end } } });
  }
  Object.assign(f.invoice,{id:"in_late",billing_reason:"subscription_cycle"});
  Object.assign(f.allocation,{invoice:f.invoice.id});
  Object.assign(f.sub.items.data[0],{current_period_start:cutoff,current_period_end:end});
  f.line.period={start:cutoff,end};
  f.sub.latest_invoice = unconfirmed ? "in_wrong" : unrelated.id;
  const reconciled = f.service.reconcileExamEnd("alice", f.result.orderId, f.provider);
  if (unconfirmed) await expect(reconciled).rejects.toMatchObject({ code: "exam_overcharge_invoice_unconfirmed" });
  else await reconciled;
  expect(f.sub.status).toBe("canceled");
  expect(f.invoice.amount_paid).toBe(980);
  expect(review).toHaveBeenCalledExactlyOnceWith(f.result.orderId, f.invoice.id, { card: 980, balance: 0 });
  expect(f.store.accounts.get("stripe-test:alice")!.signups[f.result.orderId].examChargeReviews).toEqual({ in_late: "pending" });
  expect(vi.mocked(f.fetcher).mock.calls.filter(([url, options]) => /\/invoices\/in_(change|manual|wrong)/.test(String(url)) && options?.method !== "GET")).toEqual([]);
});

it("midnight hides a completed full-month checkout from the pending checkout lookup until reconciliation",async()=>{
  const f=await monthlyStripeFixture({startedAt:"2027-01-31T14:59:00Z",examEndAt:sec("2027-01-31T15:00Z"),examFullMonth:true});
  f.session.payment_status="paid";
  f.setClock(new Date("2027-01-31T15:01:00Z"));
  expect(f.session.status).toBe("complete");
  expect(await f.service.recoverPendingCheckout("alice",f.provider)).toBeNull();
  await f.service.recoverElapsedExamEnds("alice",f.provider);
  expect((await f.service.status("alice")).entitled).toBe(true);
});
