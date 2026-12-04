import { vi } from "vitest";
import { StripeMonthlyProvider } from "@/lib/billing/subscription/stripe";
import { MonthlyService, monthlyTerms } from "@/lib/billing/subscription/service";
import type { ExamChargeOutstanding, PurchaseReviewReason } from "@/lib/billing/subscription/domain";
import { monthlyBoundaryAtOrAfter } from "@/lib/billing/exam-end";
import { MonthlyMemoryStore, monthlyFixtureConfig } from "./monthly-fixture";
import { checkedStripeFetch } from "./stripe-request-contract";

/** Public API-shaped fixture; no credential, network, Stripe account or database is used. */
export async function monthlyStripeFixture(options: { trialDays?: number; examEndAt?: number; exam?: string; examFullMonth?: boolean; startedAt?: string;
  returnTo?: string; reviewExamCharge?: (order: string, invoice: string, outstanding: ExamChargeOutstanding | null, reopenCount?: number) => Promise<boolean>;
  reviewPurchase?: (order: string, reason: PurchaseReviewReason, disputeId?: string) => Promise<boolean> } = {}) {
  const config = { ...structuredClone(monthlyFixtureConfig), ...(options.trialDays ? { trialDays: options.trialDays } : {}),
    examFullMonth: options.examFullMonth ?? false }, store = new MonthlyMemoryStore();
  const price = { id: config.priceId, active: true, livemode: false, unit_amount: 980, currency: "jpy", recurring: { interval: "month", interval_count: 1, usage_type: "licensed" }, billing_scheme: "per_unit", tax_behavior: "unspecified" };
  const start = Math.floor(Date.parse(options.startedAt ?? "2026-01-31T00:00:00Z") / 1000), end = monthlyBoundaryAtOrAfter(start, start + 1);
  const meta = { signup_id: "00000000-0000-4000-8000-000000000001", source_instance: config.sourceInstance, terms_hash: monthlyTerms(config),
    exam_end_at: undefined as string | undefined, exam_billing: undefined as string | undefined, member_ending: undefined as string | undefined };
  const sub = { id: "sub_monthly", customer: "cus_monthly", livemode: false, status: "active", metadata: meta, cancel_at_period_end: false, billing_cycle_anchor: start,
    description: "", cancel_at: null as number | null,
    automatic_tax: { enabled: false }, default_tax_rates: [], latest_invoice: "in_monthly", trial_end: null, collection_method: "charge_automatically", pause_collection: null,
    items: { data: [{ id: "si_monthly", price, quantity: 1, tax_rates: [], current_period_start: start, current_period_end: end }], has_more: false } };
  const session = { id: "cs_test_monthly", livemode: false, mode: "subscription", customer: "cus_monthly", metadata: meta,
    automatic_tax: { enabled: false }, currency: "jpy", amount_subtotal: 980, amount_total: 980, total_details: { amount_tax: 0, amount_discount: 0, amount_shipping: 0 },
    client_reference_id: meta.signup_id, status: "complete", payment_status: undefined as string | undefined,
    subscription: "sub_monthly", url: "https://checkout.stripe.com/c/pay/monthly" };
  const invoice = { id: "in_monthly", customer: "cus_monthly", livemode: false, currency: "jpy", total: 980, amount_paid: 980, amount_due: 980,
    auto_advance: true,
    automatic_tax: { enabled: false }, default_tax_rates: [], total_taxes: [], amount_remaining: 0, starting_balance: 0, ending_balance: 0, status: "paid", collection_method: "charge_automatically", billing_reason: "subscription_create", discounts: [],
    pre_payment_credit_notes_amount: 0, post_payment_credit_notes_amount: 0,
    parent: { type: "subscription_details", subscription_details: { subscription: "sub_monthly" } } };
  const line = { id: "il_monthly", livemode: false, taxes: [], amount: 980, currency: "jpy", quantity: 1,
    period: { start, end }, pricing: { type: "price_details", price_details: { price: price.id } },
    parent: { type: "subscription_item_details", subscription_item_details: { subscription: "sub_monthly", proration: false } } };
  const allocation = { id: "inpay_monthly", livemode: false, invoice: "in_monthly", amount_paid: 980, currency: "jpy", status: "paid", payment: { type: "payment_intent", payment_intent: "pi_monthly" } };
  const earlierInvoices = new Map<string, { invoice: typeof invoice; line: typeof line }>();
  const payment = { id: "pi_monthly", livemode: false, customer: "cus_monthly", currency: "jpy", amount: 980, amount_received: 980, status: "succeeded" };
  const refunds: { id: string; payment_intent: string; amount: number; currency: string; status: string }[] = [];
  const customer = { id: "cus_monthly", livemode: false, currency: "jpy", balance: 0 };
  const ledger: (Omit<typeof customer, "balance" | "id"> & { id: string; customer: string; invoice: string | null;
    amount: number; ending_balance: number; type: string; created: number; metadata?: Record<string, string> })[] = [];
  const adjustments = new Map<string, typeof ledger[number]>();
  const addBalance = (type: string, amount: number, invoice: string | null, metadata?: Record<string, string>) => {
    customer.balance += amount;
    const entry = { id: `cbtxn_${ledger.length + 1}`, customer: customer.id, invoice, amount, ending_balance: customer.balance, created: Math.floor(clock.getTime() / 1000),
      type, metadata, currency: customer.currency, livemode: customer.livemode };
    ledger.unshift(entry);
    return entry;
  };
  const refundDetails = new Map<string, typeof refunds[number]>();
  const disputes: { id: string; payment_intent: string; livemode: boolean; status: string }[] = [];
  const portalConfiguration = { id: "bpc_fixture", active: true, livemode: false, features: {
    subscription_update: { enabled: false }, payment_method_update: { enabled: true }, invoice_history: { enabled: true },
    subscription_cancel: { enabled: true, mode: "at_period_end", proration_behavior: "none", retention: null },
  } };
  let visible = false, failPath = "", failMethod: string | undefined, clock = new Date(options.startedAt ?? "2026-02-01T00:00:00Z");
  const card = { fingerprint: "fp_fixture_card" as string | null | undefined, type: "card" }, trialEnds: URLSearchParams[] = [];
  let allocationsVisible: boolean | undefined;
  const list = (data: unknown[]) => ({ data, has_more: false });
  const fetcher = vi.fn(async (input: string | URL | Request, options?: RequestInit) => {
    const url = new URL(String(input)), path = url.pathname.replace("/v1/", "");
    if (failPath === path && (!failMethod || options?.method === failMethod)) return new Response("fixture error", { status: 500 });
    if (path === "customers" && options?.method === "POST") return Response.json(customer);
    if (path === "customers/cus_monthly") {
      return Response.json(customer);
    }
    if (path === "customers/cus_monthly/balance_transactions") {
      if (options?.method !== "POST") return Response.json(list(ledger));
      const key = new Headers(options.headers).get("idempotency-key")!;
      const existing = adjustments.get(key);
      if (existing) return Response.json(existing);
      const body = options.body as URLSearchParams;
      const entry = addBalance("adjustment", Number(body.get("amount")), null, {
        exam_invoice: body.get("metadata[exam_invoice]")!, source_instance: body.get("metadata[source_instance]")!,
      });
      adjustments.set(key, entry);
      return Response.json(entry);
    }
    if (path === "checkout/sessions" && options?.method === "POST") {
      const body = options.body as URLSearchParams;
      meta.signup_id = body.get("metadata[signup_id]")!; session.client_reference_id = meta.signup_id;
      meta.terms_hash = body.get("metadata[terms_hash]")!;
      meta.exam_end_at = body.get("metadata[exam_end_at]") ?? undefined;
      meta.exam_billing = body.get("metadata[exam_billing]") ?? undefined;
      sub.description = body.get("subscription_data[description]") ?? "";
      return Response.json({ ...session, status: "open", subscription: null,
        ...(body.has("expires_at") ? { expires_at: Number(body.get("expires_at")) } : {}) });
    }
    if (path === "checkout/sessions") return Response.json(list([session]));
    if (path === `checkout/sessions/${session.id}/expire`) {
      session.status = "expired";
      return Response.json(session);
    }
    if (path === "billing_portal/sessions") return Response.json({ url: "https://billing.stripe.com/p/session/monthly" });
    if (path === "billing_portal/configurations/bpc_fixture") return Response.json(portalConfiguration);
    if (path === "subscriptions") return Response.json(list(visible ? [sub] : []));
    if (path === "subscriptions/sub_monthly") {
      if (options?.method === "POST") {
        const body = options.body as URLSearchParams;
        if (body.get("trial_end") === "now") trialEnds.push(body);
        else if (body.has("metadata[member_ending]")) {
          if (body.get("proration_behavior") !== "none" || body.get("billing_cycle_anchor[type]") !== "unchanged") throw new Error("Unexpected billing changes");
          meta.member_ending = body.get("metadata[member_ending]")!;
          if (body.has("description")) sub.description = body.get("description")!;
          if (body.has("cancel_at")) {
            const value = body.get("cancel_at");
            Object.assign(sub, { cancel_at: value ? Number(value) : null });
            sub.items.data[0].current_period_end = Math.min(Number(sub.trial_end ?? end), value ? Number(value) : Infinity);
          }
        }
        else if (body.has("cancel_at")) {
          const cancelAt = Number(body.get("cancel_at"));
          Object.assign(sub, { cancel_at: cancelAt });
          sub.items.data[0].current_period_end = Math.min(sub.items.data[0].current_period_end, cancelAt);
        }
        else if (body.has("description")) sub.description = body.get("description")!;
        else sub.cancel_at_period_end = true;
      }
      if (options?.method === "DELETE") Object.assign(sub, { status: "canceled", ended_at: clock.getTime() / 1000 });
      return Response.json(sub);
    }
    if (path === "payment_methods/pm_trial") return Response.json({ id: "pm_trial", livemode: false, type: card.type,
      ...(card.type === "card" ? { card: { fingerprint: card.fingerprint } } : {}) });
    if (path === `prices/${price.id}`) return Response.json(price);
    if (path === `checkout/sessions/${session.id}`) return Response.json(session);
    if (path === "invoices") {
      const createdAt = Number(url.searchParams.get("created[gte]"));
      const invoices = [...earlierInvoices.values(), { invoice, line }]
        .filter(entry => entry.line.period.start >= createdAt).map(entry => entry.invoice);
      return Response.json(list(invoices));
    }
    if (path === `invoices/${invoice.id}`) {
      if (options?.method === "POST" && (options.body as URLSearchParams).get("auto_advance") === "false") invoice.auto_advance = false;
      return Response.json(invoice);
    }
    if (path === `invoices/${invoice.id}/finalize`) {
      if ((options?.body as URLSearchParams).get("auto_advance") !== "false") throw new Error("Unexpected automatic collection");
      invoice.status = "open";
      invoice.auto_advance = false;
      return Response.json(invoice);
    }
    if (path === `invoices/${invoice.id}/void`) {
      invoice.status = "void";
      return Response.json(invoice);
    }
    if (path === `invoices/${invoice.id}/lines`) return Response.json(list([line]));
    if (path.startsWith("invoices/")) {
      const [, earlierId, suffix] = path.split("/");
      const earlier = earlierInvoices.get(earlierId);
      if (earlier) return Response.json(suffix === "lines" ? list([earlier.line]) : earlier.invoice);
    }
    if (path === "invoice_payments") return Response.json(list((allocationsVisible ?? invoice.status === "paid") ? [allocation] : []));
    if (path === `payment_intents/${payment.id}`) return Response.json(payment);
    if (path === "charges/ch_monthly") return Response.json({ id: "ch_monthly", livemode: false, payment_intent: payment.id });
    if (path === "refunds") return Response.json(list(refunds));
    if (path.startsWith("refunds/")) return Response.json(refundDetails.get(path.split("/")[1]) ?? refunds.find(r => r.id === path.split("/")[1]));
    if (path === "disputes") return Response.json(list(disputes));
    if (path.startsWith("disputes/")) return Response.json(disputes.find(d => d.id === path.split("/")[1]));
    throw new Error(`Unexpected fixture request: ${path}`);
  }) as unknown as typeof fetch;
  const provider = new StripeMonthlyProvider(config, "rk_test_public_fixture_not_a_key", checkedStripeFetch(fetcher));
  const service = new MonthlyService(store, config, () => clock, undefined, options.reviewExamCharge, options.reviewPurchase);
  const result = await service.checkout("alice", monthlyTerms(config), provider, undefined, undefined, undefined, options.examEndAt, options.exam, options.returnTo); visible = true;
  const event = (type = "invoice.paid", objectId = invoice.id, eventId = "evt_monthly") => {
    const customerScoped = /^(checkout\.session\.|customer\.subscription\.|invoice\.)/.test(type);
    const refund = type.startsWith("refund.") ? refundDetails.get(objectId) ?? refunds.find(r => r.id === objectId) : undefined;
    return { id: eventId, type, livemode: false,
      data: { object: { ...(customerScoped ? { customer: customer.id } : {}), ...refund, id: objectId, payment_intent: payment.id,
        ...(type === "invoice.created" ? { billing_reason: invoice.billing_reason,
          parent: { subscription_details: { metadata: { ...meta } } } } : {}) } } };
  };
  return { card, trialEnds, config, store, provider, service, result, fetcher, price, sub, session, invoice, line, allocation, payment, refunds, disputes, portalConfiguration, event,
    refundDetails, customer, addBalance, ledger, adjustments, earlierInvoices, allocationsVisible: (value: boolean) => allocationsVisible = value,
    fail: (path: string, method?: string) => { failPath = path; failMethod = method; },
    visible: (value: boolean) => visible = value, setClock: (date: Date) => { clock = date; } };
}
