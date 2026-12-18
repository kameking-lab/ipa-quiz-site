import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { StrictMode } from "react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import SignInPage from "@/app/auth/signin/page";
import StartCheckoutPage from "@/app/billing/start/page";
import { PracticeDailyLimit } from "@/components/quiz/PracticeTransition";
import { planStartHref, readQuizReturn } from "@/lib/billing/quiz-return";
import { PLAN_OFFER } from "@/lib/billing/plan-offer";
import { PRACTICE_PAYWALL_VERSION } from "@/lib/billing/paywall";
import { createTrialCheckoutHref } from "@/lib/billing/trial-checkout-client";
import { LS_KEYS } from "@/lib/storage/keys";

// The submit button reads "決済へ進む", or "N日間無料で始める（カード登録へ）" for a trial.
const CHECKOUT_BUTTON = /^(決済へ進む|\d+日間無料で始める（カード登録へ）)$/;
const { auth, redirect, signIn, status, examSignupState, capture, trackEvent } = vi.hoisted(() => ({
  auth: vi.fn<() => Promise<{ user: { id: string } } | null>>(),
  redirect: vi.fn((href: string) => { throw new Error(href); }),
  signIn: vi.fn(),
  status: vi.fn(),
  examSignupState: vi.fn(),
  capture: vi.fn(),
  trackEvent: vi.fn(),
}));
vi.mock("next/navigation", async importActual => ({ ...await importActual<typeof import("next/navigation")>(), redirect }));
vi.mock("next-auth/react", () => ({ signIn, signOut: vi.fn() }));
vi.mock("@/lib/auth", () => ({ auth }));
vi.mock("@/lib/auth/config", () => ({ authConfig: { providers: [{ id: "google" }] } }));
vi.mock("@/lib/auth/app-review-config", () => ({ appReviewConfig: () => null }));
vi.mock("@/components/account/AccountNavigation", () => ({ useAccountStatus: () => "unauthenticated" }));
vi.mock("@/lib/billing/runtime", () => ({ optionalBillingIdentity: async () => (await auth())?.user.id ?? null }));
vi.mock("@/lib/billing/subscription/config", () => ({
  monthlySelected: () => true,
  monthlyConfig: () => ({ ...PLAN_OFFER, enabled: true, mode: "stripe-live", origin: "https://www.kakomon-ai.jp", examFullMonth: true }),
}));
vi.mock("@/lib/billing/subscription/runtime", () => ({
  monthlyRuntime: () => ({ service: { status, recoverPendingCheckout: async () => null, recoverElapsedExamEnds: async () => {} } }),
}));
vi.mock("@/lib/billing/subscription/exam-signups", () => ({ examSignupState }));
vi.mock("@/lib/posthog", () => ({ posthogCapture: capture }));
vi.mock("@/lib/analytics/events", () => ({ trackEvent }));

const question = "/quiz?mode=year&exam=ap&question=ap-2023h-am-q12";
const stripe = "https://checkout.stripe.com/c/pay/cs_test_fixture";
const searchParams = (href: string) => Promise.resolve(Object.fromEntries(new URL(href, location.origin).searchParams));
const issueTrial = async () => (await createTrialCheckoutHref(question, PRACTICE_PAYWALL_VERSION))!;

beforeEach(() => {
  vi.clearAllMocks();
  auth.mockResolvedValue(null);
  examSignupState.mockResolvedValue("paused");
  sessionStorage.clear();
  localStorage.clear();
  let queue = Promise.resolve<unknown>(undefined);
  Object.defineProperty(navigator, "locks", { configurable: true, value: {
    request: (_name: string, options: LockOptions | (() => unknown), callback?: () => unknown) => {
      const task = queue.then(typeof options === "function" ? options : callback);
      queue = task.catch(() => {});
      return task;
    },
  } });
});
afterEach(() => { cleanup(); Reflect.deleteProperty(navigator, "locks"); vi.unstubAllGlobals(); vi.restoreAllMocks(); });

it("takes a signed-out PC learner from the free-trial link through sign-in to hosted checkout", async () => {
  vi.spyOn(navigator, "userAgent", "get").mockReturnValue("Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/143.0 Safari/537.36 Edg/143.0");
  const fetcher = vi.fn<(url: string, init?: RequestInit) => Promise<Response>>(async url => url === "/api/billing/checkout"
    ? Response.json({ url: stripe, orderId: "order-1" }) : Response.json({ open: false }));
  const assign = vi.fn<(href: string) => void>();
  const replace = vi.fn();
  vi.stubGlobal("fetch", fetcher);
  vi.stubGlobal("location", { ...window.location, assign, replace });

  render(<PracticeDailyLimit resumeHref={question} allowFeedback={false} />);
  const trial = await screen.findByRole("link", { name: "7日間無料で始める（自動更新）" });
  expect(screen.getByText("このPCで申し込めます。")).toBeVisible();
  expect(screen.getByRole("button", { name: "スマホで続ける" })).toBeVisible();
  fireEvent.click(trial);
  await waitFor(() => expect(assign).toHaveBeenCalledOnce());
  const [[checkout]] = assign.mock.calls;
  const target = new URL(checkout, location.origin);
  expect(target.pathname).toBe("/billing/start");
  expect(target.searchParams.get("trialAttempt")).toBeTruthy();
  await expect(StartCheckoutPage({ searchParams: searchParams(checkout) })).rejects.toThrow("/auth/signin?");
  expect(fetcher.mock.calls.some(([url]) => url === "/api/billing/checkout")).toBe(false);
  cleanup();

  const signInHref = redirect.mock.calls[0][0];
  render(await SignInPage({ searchParams: searchParams(signInHref) }));
  expect(screen.getByRole("link", { name: "元の学習ページに戻る" })).toHaveAttribute("href", question);
  fireEvent.click(screen.getByRole("button", { name: "Google でログイン" }));
  expect(signIn).toHaveBeenCalledWith("google", { callbackUrl: checkout }, undefined);
  const callback = signIn.mock.calls[0][1].callbackUrl;
  cleanup();

  auth.mockResolvedValue({ user: { id: "learner" } });
  status.mockResolvedValue({ entitled: false, subscription: null, trialDays: PLAN_OFFER.trialDays });
  render(<StrictMode>{await StartCheckoutPage({ searchParams: searchParams(callback) })}</StrictMode>);
  expect(screen.getByRole("link", { name: "元の学習ページに戻る" })).toHaveAttribute("href", question);
  await waitFor(() => expect(replace).toHaveBeenCalledExactlyOnceWith(stripe));
  const checkoutRequests = fetcher.mock.calls.filter(([url]) => url === "/api/billing/checkout");
  expect(checkoutRequests).toHaveLength(1);
  expect(checkoutRequests[0][1]?.method).toBe("POST");
  expect(JSON.parse(checkoutRequests[0][1]?.body as string)).toEqual({ terms: expect.stringMatching(/^[a-f0-9]{64}$/), renewal: "monthly", examDate: null, returnTo: question });
  expect(readQuizReturn(sessionStorage, Date.now(), "order-1")).toBe(question);
  expect(capture).toHaveBeenCalledWith("checkout_started", expect.objectContaining({ source: "trial_auto", renewal: "monthly" }), "order-1");
  expect(capture).not.toHaveBeenCalledWith("checkout_plan_viewed", expect.anything());
  expect(trackEvent).not.toHaveBeenCalledWith(expect.objectContaining({ step: "checkout_click" }));
  expect(trackEvent).toHaveBeenCalledWith(expect.objectContaining({ step: "handoff", plan: "trial", result: "opening", reason: "matched", locks: true }));
  expect(trackEvent).toHaveBeenCalledWith(expect.objectContaining({ step: "checkout", plan: "trial", result: "opening" }));

  cleanup();
  render(await StartCheckoutPage({ searchParams: searchParams(callback) }));
  // A used attempt keeps the free trial selected: one tap, never a second plan choice.
  expect(await screen.findByRole("radio", { name: "自動更新（いつでも解約できる）" })).toBeChecked();
  expect(await screen.findByRole("button", { name: CHECKOUT_BUTTON })).toBeEnabled();
  expect(fetcher.mock.calls.filter(([url]) => url === "/api/billing/checkout")).toHaveLength(1);
  await waitFor(() => expect(capture).toHaveBeenCalledWith("checkout_plan_viewed", expect.anything()));
});

it.each([undefined, "c965a749-d7a5-49a2-a193-814771f90b14"])("keeps the trial one tap away for a trial URL without a matching click (%s)", async trialAttempt => {
  auth.mockResolvedValue({ user: { id: "learner" } });
  status.mockResolvedValue({ entitled: false, subscription: null, trialDays: PLAN_OFFER.trialDays });
  const fetcher = vi.fn();
  vi.stubGlobal("fetch", fetcher);
  const href = planStartHref(question, PRACTICE_PAYWALL_VERSION, { intent: "trial", trialAttempt });
  render(await StartCheckoutPage({ searchParams: searchParams(href) }));
  expect(await screen.findByRole("button", { name: CHECKOUT_BUTTON })).toBeEnabled();
  expect(screen.getByRole("radio", { name: "自動更新（いつでも解約できる）" })).toBeChecked();
  expect(screen.getByText(/下のボタンから無料体験を始めてください/)).toBeVisible();
  expect(fetcher).not.toHaveBeenCalled();
  expect(trackEvent).toHaveBeenCalledWith(expect.objectContaining({ step: "handoff", plan: "trial", result: "manual",
    reason: trialAttempt ? "mismatch" : "no_attempt" }));
});

it.each(["no_locks", "expired", "checkout"])("keeps the trial selected after a failed trial handoff with an available exam date (%s)", async failure => {
  auth.mockResolvedValue({ user: { id: "learner" } });
  examSignupState.mockResolvedValue("open");
  status.mockResolvedValue({ entitled: false, subscription: null, trialDays: PLAN_OFFER.trialDays });
  localStorage.setItem(LS_KEYS.studyPlans, JSON.stringify([{ input: { exam: "ap", examDate: "2099-01-31" } }]));
  // Without Web Locks the attempt is still saved and consumed; only the checkout request fails here.
  if (failure === "no_locks") Reflect.deleteProperty(navigator, "locks");
  const href = await issueTrial() ?? planStartHref(question, PRACTICE_PAYWALL_VERSION, { intent: "trial" });
  if (failure === "expired") {
    const attempt = JSON.parse(localStorage.getItem(LS_KEYS.billingTrialCheckout)!);
    localStorage.setItem(LS_KEYS.billingTrialCheckout, JSON.stringify({ ...attempt, expiresAt: Date.now() - 1 }));
  }
  const checkout = vi.fn(async () => Response.json({}, { status: 503 }));
  vi.stubGlobal("fetch", vi.fn(async (url: string) => url === "/api/billing/checkout" ? checkout() : Response.json({ sessions: [] })));
  render(await StartCheckoutPage({ searchParams: searchParams(href) }));
  expect(await screen.findByRole("button", { name: CHECKOUT_BUTTON })).toBeEnabled();
  const exam = screen.getByRole("radio", { name: "期間で自動終了" });
  expect(exam).not.toBeChecked();
  expect(screen.getByRole("radio", { name: "自動更新（いつでも解約できる）" })).toBeChecked();
  expect(checkout).toHaveBeenCalledTimes(failure === "expired" ? 0 : 1);
  expect(trackEvent).toHaveBeenCalledWith(expect.objectContaining({ step: "handoff",
    ...(failure === "expired" ? { result: "manual", reason: "expired" } : { result: "opening", locks: failure !== "no_locks" }) }));
  fireEvent.click(exam);
  expect(screen.getByRole("combobox")).toHaveValue("plan");
  expect(screen.getByRole("button", { name: CHECKOUT_BUTTON })).toBeEnabled();
});

it("requires confirmation if the signed-in account already used its trial", async () => {
  auth.mockResolvedValue({ user: { id: "returning" } });
  status.mockResolvedValue({ entitled: false, subscription: null, trialDays: 0 });
  const fetcher = vi.fn();
  vi.stubGlobal("fetch", fetcher);
  render(await StartCheckoutPage({ searchParams: searchParams(await issueTrial()) }));
  expect(await screen.findByText(/このアカウントは無料体験の対象外です。/)).toBeVisible();
  expect(screen.getByRole("radio", { name: "自動更新（いつでも解約できる）" })).toHaveAccessibleDescription(/申込時に\s*980円/);
  expect(screen.getByRole("radio", { name: "自動更新（いつでも解約できる）" })).toBeChecked();
  expect(await screen.findByRole("button", { name: CHECKOUT_BUTTON })).toBeEnabled();
  expect(screen.getByRole("link", { name: "元の学習ページに戻る" })).toHaveAttribute("href", question);
  expect(fetcher).not.toHaveBeenCalled();
});

it("offers a manual retry and a return link when opening hosted checkout fails", async () => {
  auth.mockResolvedValue({ user: { id: "learner" } });
  status.mockResolvedValue({ entitled: false, subscription: null, trialDays: PLAN_OFFER.trialDays });
  const fetcher = vi.fn()
    .mockResolvedValueOnce(Response.json({ error: "purchase_check_unavailable" }, { status: 503 }))
    .mockResolvedValueOnce(Response.json({ url: stripe, orderId: "order-1" }));
  const replace = vi.fn();
  vi.stubGlobal("fetch", fetcher);
  vi.stubGlobal("location", { ...window.location, replace });
  render(await StartCheckoutPage({ searchParams: searchParams(await issueTrial()) }));
  expect(await screen.findByRole("alert")).toHaveTextContent("購入済みか確認できませんでした。");
  expect(screen.getByRole("link", { name: "元の学習ページに戻る" })).toHaveAttribute("href", question);
  expect(fetcher).toHaveBeenCalledTimes(1);
  expect(screen.getByRole("radio", { name: "自動更新（いつでも解約できる）" })).toBeChecked();
  fireEvent.click(await screen.findByRole("button", { name: CHECKOUT_BUTTON }));
  await waitFor(() => expect(replace).toHaveBeenCalledExactlyOnceWith(stripe));
  expect(fetcher).toHaveBeenCalledTimes(2);
});

it("selects the exam plan linked from the daily limit and waits for a date", async () => {
  examSignupState.mockResolvedValue("open");
  const fetcher = vi.fn(async (url: string) => url === "/api/billing/exam-signups"
    ? Response.json({ open: true }) : Response.json({ sessions: [] }));
  vi.stubGlobal("fetch", fetcher);
  render(<PracticeDailyLimit resumeHref={question} allowFeedback={false} />);
  const link = await screen.findByRole("link", { name: "試験日まで使う" });
  const href = link.getAttribute("href")!;
  await expect(StartCheckoutPage({ searchParams: searchParams(href) })).rejects.toThrow("/auth/signin?");
  const signInHref = redirect.mock.calls[0][0];
  cleanup();
  render(await SignInPage({ searchParams: searchParams(signInHref) }));
  expect(screen.getByText(/試験日までのプラン・月額980円（税込）。料金と終了日はログイン後に確認できます。/)).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "Google でログイン" }));
  expect(signIn).toHaveBeenCalledWith("google", { callbackUrl: href }, undefined);
  cleanup();

  auth.mockResolvedValue({ user: { id: "learner" } });
  status.mockResolvedValue({ entitled: false, subscription: null, trialDays: PLAN_OFFER.trialDays });
  render(await StartCheckoutPage({ searchParams: searchParams(href) }));
  const exam = await screen.findByRole("radio", { name: "期間で自動終了" });
  await waitFor(() => expect(exam).toBeEnabled());
  expect(exam).toBeChecked();
  expect(screen.getByRole("radio", { name: "自動更新（いつでも解約できる）" })).not.toBeChecked();
  expect(screen.getByLabelText("受験日")).toBeVisible();
  expect(screen.getByRole("button", { name: "受験日を選んでください" })).toBeDisabled();
  expect(fetcher.mock.calls.some(([url]) => url === "/api/billing/checkout")).toBe(false);
});

it("finds the blocked qualification without turning an all-exam review into a filtered review", async () => {
  auth.mockResolvedValue({ user: { id: "learner" } });
  examSignupState.mockResolvedValue("open");
  status.mockResolvedValue({ entitled: false, subscription: null, trialDays: PLAN_OFFER.trialDays });
  const returnTo = "/review?question=ap-2023h-am-q12";
  const href = planStartHref(returnTo, PRACTICE_PAYWALL_VERSION);
  const fetcher = vi.fn(async () => Response.json({ sessions: [] }));
  vi.stubGlobal("fetch", fetcher);
  render(await StartCheckoutPage({ searchParams: searchParams(href) }));
  expect(await screen.findByLabelText("受験日")).toBeVisible();
  expect(fetcher).toHaveBeenCalledWith("/api/exam-schedule/ap", expect.anything());
  expect(screen.getByRole("link", { name: "元の学習ページに戻る" })).toHaveAttribute("href", returnTo);
});

it("keeps a manual exam selection and date when retrying after sign-in", async () => {
  auth.mockResolvedValue({ user: { id: "learner" } });
  examSignupState.mockResolvedValue("open");
  status.mockResolvedValue({ entitled: false, subscription: null, trialDays: PLAN_OFFER.trialDays });
  let finishExam!: (response: Response) => void;
  const checkout = vi.fn<(body: string) => Promise<Response>>()
    .mockResolvedValueOnce(Response.json({ error: "purchase_check_unavailable" }, { status: 503 }))
    .mockImplementationOnce(() => new Promise(resolve => { finishExam = resolve; }));
  vi.stubGlobal("fetch", vi.fn(async (url: string, init?: RequestInit) => url === "/api/billing/checkout"
    ? checkout(String(init?.body)) : Response.json({ sessions: [] })));
  render(await StartCheckoutPage({ searchParams: searchParams(await issueTrial()) }));
  expect(await screen.findByRole("alert")).toBeVisible();
  const exam = await screen.findByRole("radio", { name: "期間で自動終了" });
  await waitFor(() => expect(exam).toBeEnabled());
  fireEvent.click(exam);
  const examDate = "2099-01-31";
  fireEvent.change(screen.getByLabelText("受験日"), { target: { value: examDate } });
  fireEvent.click(screen.getByRole("button", { name: CHECKOUT_BUTTON }));
  expect(JSON.parse(checkout.mock.calls[1][0])).toMatchObject({ examDate, exam: "ap" });
  expect(screen.getByRole("heading", { name: "使う期間を選ぶ" })).toBeVisible();
  expect(exam).not.toHaveAccessibleDescription(/日間無料/);
  expect(trackEvent.mock.calls.filter(([event]) => event.step === "checkout_click")).toEqual([[expect.objectContaining({ plan: "exam" })]]);
  await act(async () => finishExam(Response.json({ error: "sign_in_required" }, { status: 401 })));
  const signInHref = screen.getByRole("link", { name: "ログインし直す" }).getAttribute("href")!;
  const callback = new URL(signInHref, location.origin).searchParams.get("callbackUrl")!;
  expect(await searchParams(callback)).toMatchObject({ intent: "exam", examDate, returnTo: question });
  expect(await searchParams(callback)).not.toHaveProperty("trialAttempt");

  cleanup();
  render(await StartCheckoutPage({ searchParams: searchParams(callback) }));
  await waitFor(() => expect(screen.getByRole("button", { name: CHECKOUT_BUTTON })).toBeEnabled());
  expect(screen.getByRole("radio", { name: "期間で自動終了" })).toBeChecked();
  expect(screen.getByLabelText("受験日")).toHaveValue(examDate);
  expect(checkout).toHaveBeenCalledTimes(2);
});

it("does not open hosted checkout after the learner leaves the checkout page", async () => {
  auth.mockResolvedValue({ user: { id: "learner" } });
  status.mockResolvedValue({ entitled: false, subscription: null, trialDays: PLAN_OFFER.trialDays });
  let finish!: (response: Response) => void;
  const fetcher = vi.fn(() => new Promise<Response>(resolve => { finish = resolve; }));
  const replace = vi.fn();
  vi.stubGlobal("fetch", fetcher);
  vi.stubGlobal("location", { ...window.location, replace });
  const view = render(await StartCheckoutPage({ searchParams: searchParams(await issueTrial()) }));
  expect(screen.getByRole("link", { name: "元の学習ページに戻る" })).toHaveAttribute("href", question);
  await waitFor(() => expect(fetcher).toHaveBeenCalledTimes(1));
  view.unmount();
  await act(async () => finish(Response.json({ url: stripe, orderId: "order-1" })));
  expect(replace).not.toHaveBeenCalled();
});
