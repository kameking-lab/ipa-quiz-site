import type { BillingMode, RefundState } from "../domain";

export type Realm = Exclude<BillingMode, "mock">;
export const stripeMinimumYenCharge = 50;
export type ContractStatus = "incomplete" | "incomplete_expired" | "trialing" | "active" | "past_due" | "unpaid" | "canceled" | "paused";
export type EndingChange = { kind: "cancel" | "renew" } | { kind: "exam"; at: number };
export type MemberEnding = { kind: "cancel"; at: number } | { kind: "renew" } | { kind: "exam"; at: number; renewalEnd: number };
export type FullMonthEndCheck =
  | { kind: "pending" | "scheduled" | "superseded" }
  | { kind: "ended"; cutoff: number; invoiceIds: string[]; reviewInvoiceIds: string[]; invoiceCheckFailed?: true };
export interface SubscriptionManagement {
  orderId: string;
  periodEnd: string;
  examDate: string | null;
  cancelAtPeriodEnd: boolean;
  examEndsAt?: string;
  examEndPending?: true;
  nextRenewal?: { at: string; monthlyAmount: number };
}
export interface MonthlyConfig {
  mode: Realm; sourceInstance: string; origin: string; enabled: boolean;
  priceId: string; priceYen: number; freeDaily: number; portalConfigurationId: string;
  /** Free days on the first contract of an account; 0 disables the trial. */
  trialDays: number;
  examFullMonth: boolean;
  termsVersion: string; seller: { name: string; address: string; phone: string; support: string; refund: string };
}
export interface Signup {
  id: string; createdAt: string; terms: string; amount: number; priceId: string;
  state: "pending" | "expired" | "failed" | "attached"; sessionId: string | null; url: string | null; subscriptionId: string | null;
  /** Time allowed for the request that is preparing this Checkout URL. */
  preparingUntil?: string;
  /** Trial offered with this signup (first contract only). Missing on older signups = no trial. */
  trialDays?: number;
  examEndAt?: number;
  examFullMonth?: true;
  checkoutPayment?: "paid" | "no_payment_required";
  exam?: string;
  returnTo?: string;
  examEndApplied?: true;
  examEndEnforced?: true;
  /** Next scheduled retry, including the lease held by an in-flight cron run. */
  examEndCheckAt?: number;
  /** Legacy `notified` entries still need verification of compensation. */
  examChargeReviews?: Record<string, "pending" | "notified" | "resolved">;
  examChargeReopenCount?: Record<string, number>;
  preventedDisputeReviews?: Record<string, "pending" | "notified">;
  examWriteOffJobs?: string[];
  examFinalChecked?: true;
  examDescriptionChecked?: true;
  trialCardCheck?: TrialCardCheck;
  /** Verified overlap retained for billing review after renewal is resolved. */
  appStoreOverlap?: { appStoreUserId: string; detectedAt: string; renewal: "pending" | "stopped" | "already_ending" | "discarded"; renewalAttempt?: number };
}
export type TrialCardCheck =
  | { status: "pending"; reason: "trial_card_fingerprint" | "trial_card_claim"; retryUntil: number;
      paymentMethodId?: string; hash?: string; notified?: true }
  | { status: "duplicate" | "unresolved"; reason: "trial_card_duplicate" | "trial_card_unresolved"; notified?: true };
export type PurchaseReviewReason = "exam_writeoff" | "customer_balance" | "exam_end" | "dispute_prevented" | TrialCardCheck["reason"];
export interface Contract {
  id: string; customerId: string; signupId: string; priceId: string; amount: number;
  /** Missing subscription defaults are unknown; only independently verified paid invoices grant access. */
  subscriptionTaxState?: "unknown";
  status: ContractStatus; periodStart: number; periodEnd: number; cancelAtPeriodEnd: boolean;
  examCancelAt?: number;
  /** Original exam booking's whole-month boundary, derived from Stripe's anchor. */
  examFullMonthEnd?: number;
  memberEnding?: MemberEnding;
  /** A dispute decision never silently resumes renewal when it later clears. */
  renewalBlocked: boolean;
  /** Missing on legacy flags: requires explicit reconciliation before provider writes. */
  renewalBlockReason?: "dispute";
  /** The card already had a free trial on another account: no trial access, the trial is ended at Stripe. */
  trialRevoked?: true;
}
export interface Refund { id: string; amount: number; state: RefundState }
export type DisputeState = "open" | "won" | "lost" | "prevented";
export const holdsPayment = (state: DisputeState) => state === "open" || state === "lost";
export interface Payment {
  id: string; customerId: string; amount: number; refunds: Record<string, Refund>;
  disputes: Record<string, DisputeState>;
}
export interface Invoice {
  id: string; subscriptionId: string; customerId: string; priceId: string;
  periodStart: number; periodEnd: number; amount: number; paid: boolean;
  initial?: true;
  examFinalCycle?: true;
  /** Legacy observations saved before automatic write-off. */
  deferredBalance?: string;
  /** Verified invoice balance debit left for a later invoice. */
  deferredDebit?: { transactionId: string; amount: number };
  /** An earlier invoice balance debit applied to this invoice. */
  carryover?: { transactionId: string; amount: number };
  /** A sub-minimum final exam invoice with no card payment. */
  examWriteOff?: true;
  examWaived?: true;
  /** Customer credit verified on this invoice. Cash allocations exclude this amount. */
  customerCredit?: number;
  /** Card amount collected on a post-end invoice that has not been fully paid. */
  examCollected?: number;
  /** Verified invoice-linked customer balance compensation. Also used for exam overcharge reviews. */
  examBalanceRestored?: number;
  /** Paid allocations, not an assumption that a PaymentIntent belongs to exactly one invoice. */
  payments: { id: string; paymentId: string; amount: number }[];
}
export const invoiceCashDue = (invoice: Invoice) => invoice.amount + (invoice.carryover?.amount ?? 0)
  - (invoice.customerCredit ?? 0) - (invoice.deferredDebit?.amount ?? 0);
export function invoiceCardOutstanding(invoice: Invoice, payments: Readonly<Record<string, Payment>>): number | null {
  const allocations = new Map<string, number>();
  for (const { paymentId, amount } of invoice.payments) allocations.set(paymentId, (allocations.get(paymentId) ?? 0) + amount);
  let card = 0;
  for (const [id, amount] of allocations) {
    const payment = payments[id];
    if (!payment) return null;
    const refunded = Object.values(payment.refunds).reduce((sum, r) => sum + (r.state === "succeeded" ? r.amount : 0), 0);
    // A refund on a shared PaymentIntent can cover its other allocations first.
    card += Math.min(amount, Math.max(0, payment.amount - refunded));
  }
  return card;
}
export interface ExamChargeOutstanding { card: number; balance: number }
export interface AppStorePurchase {
  id: string; expiresAt: string; attemptId?: string;
  /** Older reservations have no phase. Treat them as potentially presented to StoreKit. */
  phase?: "preparing" | "closing_checkout" | "ready" | "uncertain" | "approval";
  checkedMemberIds?: string[];
  startedAt?: string;
}
export type AppStorePurchaseState = "active" | "processing" | null;
export type AppStorePurchaseHold = "processing" | { approval: { reservationId: string } } | null;
export type AppStoreRecovery = { reservationId: string; action?: "approval" } | { attemptId: string } | { expiresAt: string } | { legacy: true };
export interface Account {
  userId: string; mode: Realm; sourceInstance: string;
  customer: { attemptId: string; createdAt: string; id: string | null } | null;
  signups: Record<string, Signup>; contracts: Record<string, Contract>;
  invoices: Record<string, Invoice>; payments: Record<string, Payment>;
  renewalStopJobs: Record<string, { token: string; reason?: "dispute" }>;
  events: Record<string, string>; grants: Record<string, string[]>;
  /** Next time the contract page may check an unconfirmed Web renewal. */
  renewalRecoveryAt?: number;
  /** StoreKit may still be completing a purchase that RevenueCat cannot see yet. */
  appStorePurchase?: AppStorePurchase;
  /** A recovery request may reach the lock before the POST for the same attempt. */
  abandonedAppStoreAttempts?: Record<string, number>;
  /** Hashed card fingerprints that started a free trial on this account -> subscription. Missing on older accounts. */
  trialCards?: Record<string, string>;
  /** Trials to end at Stripe because the card was already used for a trial (subscription -> event token). */
  trialEndJobs?: Record<string, string>;
}
export interface MonthlyStore {
  owner(customerId: string, mode: Realm): Promise<string | null>;
  transaction<T>(userId: string, mode: Realm, sourceInstance: string, fn: (account: Account) => Promise<T>, readOnly?: boolean): Promise<T>;
  purchaseTransaction<T>(userId: string, mode: Realm, sourceInstance: string, fn: (account: Account, members: Account[], verifiedMembers?: ReadonlySet<string>) => T | Promise<T>): Promise<T>;
  /** Another account (if any) that already started a free trial with this hashed card. */
  trialCardOwner(cardHash: string, mode: Realm, exceptUserId: string): Promise<string | null>;
  claimTrialCard(cardHash: string, mode: Realm, subscriptionId: string): Promise<boolean>;
}
export interface Target { customerId: string; subscriptionIds: string[]; invoiceIds: string[]; sessionId?: string;
  examReviewInvoiceIds?: string[];
  skipLatestInvoice?: true;
  /** Retry the original trial card even if the subscription has since renewed or ended. */
  trialCardRetry?: { subscriptionId: string; paymentMethodId?: string };
  /** A verified refund/PI may be stored before its paid invoice allocation is visible. */
  unallocatedRefund?: true;
  risk?: { kind: "refund" | "dispute"; id: string; paymentId: string; signed?: { amount?: number; state: string } };
}
export interface Observation {
  contracts: (Omit<Contract, "renewalBlocked" | "renewalBlockReason" | "trialRevoked"> & { sourceInstance: string; terms: string;
    fullMonthEndScheduled?: true;
    /** Hashed fingerprint of the trial's card; null when unavailable. */
    trialCard?: string | null; trialPaymentMethodId?: string })[];
  invoices: Invoice[]; payments: Payment[];
  session?: { id: string; signupId: string; customerId: string; terms: string; state: "open" | "complete" | "expired"; subscriptionId: string | null;
    paymentStatus?: "paid" | "unpaid" | "no_payment_required" };
}
export interface WebhookObservationHint {
  customerId: string;
  /** Fetch the authoritative entry after reading the account revision, on every attempt. */
  prepare(): Promise<{ target: Target; observe(): Promise<Observation> }>;
}
export interface MonthlyProvider {
  customer(attemptId: string): Promise<string>;
  checkout(customerId: string, signup: Signup, email?: string, beforeCreate?: () => Promise<void>): Promise<{ id: string; url: string }>;
  checkoutSession(customerId: string, signup: Signup): Promise<{ id: string; status: "open" | "complete" | "expired"; subscriptionId?: string } | null>;
  /** Close an unpaid Checkout session; rejects with subscription_exists if it was completed. */
  expireCheckout(sessionId: string): Promise<void>;
  portal(customerId: string, configurationId: string): Promise<string>;
  /** The incoming event has already passed signature verification. */
  webhookObservationHint?(event: unknown): WebhookObservationHint | undefined;
  resolve(event: unknown): Promise<Target | null>;
  observe(target: Target): Promise<Observation>;
  clearSmallExamBalance?(customerId: string, invoice: Invoice): Promise<void>;
  stopRenewal(subscriptionId: string, eventId: string): Promise<void>;
  /** Stop an overlapping Web contract at period end, returning the scheduled cutoff, if changed. */
  stopAppStoreOverlapRenewal?(subscriptionId: string, customerId: string, signup: Signup): Promise<number | null>;
  scheduleExamEnd?(subscriptionId: string, customerId: string, signup: Signup, now: number): Promise<"scheduled" | "ended" | "conflict" | "superseded">;
  checkFullMonthEnd?(subscriptionId: string, customerId: string, signup: Signup, now: number): Promise<FullMonthEndCheck>;
  repairExamDescription?(subscriptionId: string, customerId: string, signup: Signup): Promise<void>;
  changeEnding?(subscriptionId: string, customerId: string, signup: Signup, change: EndingChange, now: number, beforeExtension?: () => Promise<void>): Promise<void>;
  endMemberExam?(subscriptionId: string, customerId: string, signup: Signup, now: number): Promise<void>;
  /** End a trial now so Stripe charges the first month immediately. */
  endTrial(subscriptionId: string, eventId: string, now: number): Promise<void>;
}
export const terminal = (status: ContractStatus) => status === "canceled" || status === "incomplete_expired";
export const emptyAccount = (userId: string, mode: Realm, sourceInstance: string): Account => ({
  userId, mode, sourceInstance, customer: null, signups: {}, contracts: {}, invoices: {}, payments: {}, renewalStopJobs: {}, events: {}, grants: {},
});
