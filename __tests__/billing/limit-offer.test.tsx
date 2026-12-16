import { StrictMode } from "react";
import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { PracticeDailyLimit } from "@/components/quiz/PracticeTransition";
import { QuestionPracticeGate } from "@/components/quiz/QuestionPracticeGate";
import { AutoCheckout } from "@/app/billing/start/AutoCheckout";
import { PurchaseStatus } from "@/app/billing/PurchaseStatus";
import { markPaidReviewReturn, saveQuizReturn, takeLimitReturn } from "@/lib/billing/quiz-return";
import { publishedExamSessions } from "@/lib/billing/exam-end";
import { parseRegistration } from "@/lib/study-plan/schedule";
import { LS_KEYS } from "@/lib/storage/keys";
import { AP_QUESTIONS_2023_SPRING } from "@/data/questions/ap/by-year/2023-spring";
import type { PostHog } from "posthog-js";
import { setPostHogClient } from "@/lib/posthog";

const capture = vi.fn();
const { conversion, funnel } = vi.hoisted(() => ({ conversion: vi.fn(), funnel: vi.fn() }));
vi.mock("@/lib/billing/conversion-client", () => ({ sendConversion: conversion }));
vi.mock("@/lib/billing/funnel-client", () => ({ sendFunnelEvent: funnel }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock("@/components/quiz/FeedbackUnlock", () => ({ FeedbackUnlock: () => null }));
const resume = "/q/ap/2023-spring/am/4";
const order = "private-order";
const access = { kind: "guest", freeDaily: 10, remaining: 0, resetAt: "2027-01-01T15:00:00.000Z", retryAfter: null };
const official = { key: "first", date: "2027-01-25", label: "第1回", sourceUrl: "https://example.invalid" };
const props = { fromLimit: true, terms: "terms", returnTo: resume, fallback: "/billing", today: "2027-01-01", testMode: true };
const replace = vi.fn();

beforeEach(() => {
  vi.clearAllMocks();
  sessionStorage.clear();
  setPostHogClient({ capture: (name: string, props: unknown) => { capture(name, props); return { event: name }; } } as unknown as PostHog);
  localStorage.clear();
  window.history.replaceState(null, "", resume);
  vi.stubGlobal("location", { ...window.location, replace });
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({})));
});
afterEach(() => { setPostHogClient(null); cleanup(); vi.unstubAllGlobals(); vi.useRealTimers(); });

it("measures a direct denial before rendering the offer, without waiting for dates or repeating on rerender", async () => {
  vi.stubGlobal("fetch", vi.fn(async url => url === "/api/billing/question"
    ? Response.json({ error: "daily_limit", access }, { status: 429 }) : Response.json({})));
  const gate = <StrictMode><QuestionPracticeGate id="ap-2023h-am-q4" exam="ap" enabled>本文</QuestionPracticeGate></StrictMode>;
  const view = render(gate);
  const plan = await screen.findByRole("link", { name: "月額プランで続きを解く" });
  view.rerender(gate);
  plan.addEventListener("click", event => event.preventDefault());
  fireEvent.click(plan);
  expect(capture.mock.calls).toEqual([
    ["practice_free_limit_reached", { exam: "ap", free_daily: 10, reset_at: access.resetAt, reason: "denied" }],
    ["practice_limit_viewed", { freeDaily: 10, platform: "web", exam_date_known: false, paywall_version: "trial_first_v1", default_plan: "exam" }],
    ["practice_upgrade_clicked", { source: "daily_limit", platform: "web", paywall_version: "trial_first_v1", default_plan: "exam", exam_date_known_at_view: false, exam_date_known: false }],
  ]);
});

it("keeps the view cohort when a published date arrives before the click", async () => {
  vi.stubGlobal("fetch", vi.fn(async url => url === "/api/exam-schedule/ap"
    ? Response.json({ sessions: [{ id: "spring", qualificationId: "ap", label: "春", scheduleStatus: "official",
      sourceUrl: official.sourceUrl, examDate: "2099-04-12" }] }) : Response.json({})));
  render(<PracticeDailyLimit exam="ap" resumeHref={resume} />);
  expect(await screen.findByText("公式試験日 4月12日")).toBeVisible();
  const link = screen.getByRole("link", { name: "月額プランで続きを解く" });
  link.addEventListener("click", event => event.preventDefault());
  fireEvent.click(link);
  expect(funnel.mock.calls).toEqual([["free_limit_reached", "web_unknown"], ["paywall_plan_click", "web_unknown"]]);
  expect(capture).toHaveBeenCalledWith("practice_upgrade_clicked", {
    source: "daily_limit", platform: "web", paywall_version: "trial_first_v1", default_plan: "exam", exam_date_known_at_view: false, exam_date_known: true,
  });
});

it.each(["guest_rate_limited", "billing_unavailable", "pass", "feedback", "last"])("keeps the offer hidden on %s", async kind => {
  const error = kind === "guest_rate_limited" || kind === "billing_unavailable";
  const grant = { ...access, resetAt: "2027-02-01T15:00:00Z", kind: kind === "pass" ? "pass" : "trial",
    feedbackBonus: kind === "feedback" ? { remaining: 0, newlyUsed: true } : undefined };
  vi.stubGlobal("fetch", vi.fn(async () => error ? Response.json({ error: kind, access: grant }, { status: 429 })
    : Response.json({ question: { id: "ap-q1" }, access: grant })));
  render(<QuestionPracticeGate id="ap-q1" enabled exam="ap">本文</QuestionPracticeGate>);
  await act(async () => {});
  expect(screen.getByText("本文")).toBeVisible();
  expect(screen.queryByRole("link", { name: "月額プランで続きを解く" })).toBeNull();
  if (kind === "last") expect(capture).toHaveBeenCalledExactlyOnceWith("practice_free_limit_reached", expect.objectContaining({ reason: "last_free_question" }));
  else expect(capture).not.toHaveBeenCalled();
});

it("counts each question once using today's latest grade in JST and all recorded answers for the remainder", async () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2027-01-01T16:00:00Z"));
  const at = Date.parse("2027-01-01T15:00:00Z");
  localStorage.setItem(LS_KEYS.history, JSON.stringify({ entries: [
    { id: "ap-1", correct: true, at: at - 1 }, { id: "ap-2", correct: false, at },
    { id: "ap-2", correct: true, at: at + 1 }, { id: "ap-3", correct: false, at },
    { id: "fe-1", correct: true, at }, { id: "ap-4", correct: true, at: at + 86400000 },
  ] }));
  localStorage.setItem(LS_KEYS.studyPlans, JSON.stringify([{ input: { exam: "ap", examDate: "2027-01-12" } }]));
  vi.stubGlobal("fetch", vi.fn(async url => url === "/api/study-plan/catalog/ap"
    ? Response.json({ questions: ["ap-1", "ap-2", "ap-3", "ap-4", "ap-4"].map(id => ({ id, exam: "ap" })) })
    : Response.json({ open: false })));
  render(<PracticeDailyLimit exam="ap" resumeHref={resume} />);
  expect(screen.getByText("受験日 1月12日")).toBeVisible();
  expect(await screen.findByText("未回答はあと1問")).toBeVisible();
  expect(screen.getByText("2問中1問正解 · 正答率50%")).toBeVisible();
  expect(screen.queryByText("試験日で自動終了")).toBeNull();
  expect(JSON.stringify(capture.mock.calls)).not.toMatch(/2027-01-12|ap-1|50%|correct|accuracy/);
});

it("does not choose an arbitrary date or recurring payment for multiple sittings", () => {
  render(<AutoCheckout {...props} exam="ap" officialDates={[official, { ...official, key: "second", label: "第2回", date: "2027-04-10" }]} />);
  expect(screen.getByRole("radio", { name: "期間で自動終了" })).toBeChecked();
  expect(screen.getByRole("radio", { name: "自動更新（いつでも解約できる）" })).not.toBeChecked();
  expect(screen.getByRole("combobox")).toHaveValue("");
  expect(screen.getByRole("button", { name: "受験日を選んでください" })).toBeDisabled();
  fireEvent.click(screen.getByRole("radio", { name: "期間で自動終了" }));
  expect(screen.getByRole("button", { name: "受験日を選んでください" })).toBeDisabled();
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "second" } });
  expect(screen.getByRole("button", { name: "決済へ進む" })).toBeEnabled();
});

it.each([true, false])("requires a personal date for a regional exam (from limit: %s)", fromLimit => {
  const exam = "kikenbutsu-kou";
  const dates = [{ ...official, label: "東京", date: "2027-02-07" }];
  const view = render(<AutoCheckout {...props} fromLimit={fromLimit} exam={exam} officialDates={dates} />);
  expect(screen.getByRole("combobox")).toHaveValue("");
  expect(screen.getByRole("button", { name: "受験日を選んでください" })).toBeDisabled();
  fireEvent.change(screen.getByRole("combobox"), { target: { value: "first" } });
  expect(screen.getByRole("button", { name: "決済へ進む" })).toBeEnabled();
  view.unmount();
  localStorage.setItem(LS_KEYS.studyPlans, JSON.stringify([{ input: { exam, examDate: "2027-02-12" } }]));
  render(<AutoCheckout {...props} fromLimit={fromLimit} exam={exam} officialDates={dates} />);
  expect(screen.getByRole("combobox")).toHaveValue("plan");
  expect(screen.getByRole("button", { name: "決済へ進む" })).toBeEnabled();
});

it("keeps the last venue-specific sitting unselected after normalizing the label", () => {
  const sessions = parseRegistration({ id: "denko2", sessions: [
    { id: "site", label: "技能試験（試験地指定日：2月7日）", examDate: "2027-02-07", scheduleStatus: "official", sourceUrl: official.sourceUrl },
  ] }, "denko2");
  render(<AutoCheckout {...props} exam="denko2" officialDates={publishedExamSessions(sessions, props.today, "denko2")} />);
  expect(screen.getByRole("combobox")).toHaveValue("");
  expect(screen.getByRole("button", { name: "受験日を選んでください" })).toBeDisabled();
});

it("does not fall back to an unrelated plan or switch to recurring payment when exam signups close", () => {
  localStorage.setItem(LS_KEYS.studyPlans, JSON.stringify([{ input: { exam: "fe", examDate: "2027-01-12" } }]));
  const view = render(<AutoCheckout {...props} />);
  expect(screen.getByRole("radio", { name: "期間で自動終了" })).toBeChecked();
  expect(screen.getByRole("radio", { name: "自動更新（いつでも解約できる）" })).not.toBeChecked();
  expect(screen.getByLabelText("受験日")).toHaveValue("");
  expect(screen.queryByRole("combobox")).toBeNull();
  expect(screen.getByRole("button", { name: "受験日を選んでください" })).toBeDisabled();
  view.unmount();
  render(<AutoCheckout {...props} exam="ap" examSignupsOpen={false} />);
  expect(screen.getByRole("radio", { name: "自動更新（いつでも解約できる）" })).not.toBeChecked();
  expect(screen.getByRole("button", { name: "期間を選んでください" })).toBeDisabled();
});

it("preselects a single exam date, records Checkout and returns once to the original gate on confirmed cancellation", async () => {
  const url = "https://checkout.stripe.com/fixture";
  const fetcher = vi.fn(async (path: string, init?: RequestInit) => path === "/api/billing/checkout" && init?.method === "POST"
    ? Response.json({ url, orderId: order })
    : Response.json({ billingModel: "subscription", entitled: false, purchase: { id: order, status: "expired", returnTo: resume } }));
  vi.stubGlobal("fetch", fetcher);
  const start = render(<AutoCheckout {...props} exam="ap" officialDates={[official]} />);
  expect(screen.getByRole("radio", { name: "期間で自動終了" })).toBeChecked();
  expect(screen.getByRole("radio", { name: "自動更新（いつでも解約できる）" })).not.toBeChecked();
  fireEvent.click(screen.getByRole("button", { name: "決済へ進む" }));
  await waitFor(() => expect(replace).toHaveBeenCalledWith(url));
  start.unmount();
  const status = <StrictMode><PurchaseStatus order={order} canceled closeCheckout /></StrictMode>;
  const view = render(status);
  await waitFor(() => expect(replace).toHaveBeenLastCalledWith(resume));
  expect(capture.mock.calls).toEqual([
    ["checkout_started", { plan: "monthly", test_mode: true, source: "plan_button", from_limit: true, renewal: "exam" }],
    ["checkout_canceled", { plan: "monthly", test_mode: true }],
  ]);
  expect(conversion).toHaveBeenCalledWith("checkout_canceled");
  expect(funnel).toHaveBeenCalledWith("checkout_canceled");
  view.unmount();
  render(status);
  await screen.findByText("決済手続きを中止しました。");
  expect(replace).toHaveBeenCalledTimes(2);
  expect(capture.mock.calls.filter(([event]) => event === "checkout_canceled")).toHaveLength(1);
  expect(fetcher.mock.calls.filter(([path, init]) => path === "/api/billing/checkout" && init?.method === "POST")).toHaveLength(1);
});

it.each(["pending", "different-order", "different-page", "ordinary", "yesterday"])("does not automatically return for %s", async kind => {
  saveQuizReturn(sessionStorage, resume, Date.now() - (kind === "yesterday" ? 86400000 : 0), order, kind !== "ordinary");
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({ entitled: false, purchase: {
    id: kind === "different-order" ? "other" : order, status: kind === "pending" ? "pending" : "expired",
    returnTo: kind === "different-page" ? "/q/fe" : resume,
  } })));
  render(<PurchaseStatus order={order} canceled closeCheckout />);
  await screen.findByText(kind === "pending" ? /確認が反映/ : "決済手続きを中止しました。");
  expect(replace).not.toHaveBeenCalled();
  if (kind === "different-order") {
    expect(conversion).not.toHaveBeenCalledWith("checkout_canceled");
    expect(funnel).not.toHaveBeenCalledWith("checkout_canceled");
    expect(capture).not.toHaveBeenCalledWith("checkout_canceled", expect.anything());
  }
  expect(capture).not.toHaveBeenCalledWith("checkout_completed", expect.anything());
});

it("counts only completion when the returning order was paid in another tab", async () => {
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({ billingModel: "subscription", entitled: true,
    purchase: { id: order, status: "paid", returnTo: resume } })));
  render(<PurchaseStatus order={order} canceled closeCheckout testMode={false} />);
  await waitFor(() => expect(replace).toHaveBeenCalledWith(resume));
  expect(conversion).not.toHaveBeenCalledWith("checkout_canceled");
  expect(funnel).not.toHaveBeenCalledWith("checkout_canceled");
  expect(capture).toHaveBeenCalledExactlyOnceWith("checkout_completed", { plan: "monthly", test_mode: false });
});

it.each(["mock", "review"])("shows the shared offer only after the %s request is denied", async player => {
  const resetAt = player === "mock" ? "2027-05-01T15:00:00Z" : "2027-06-01T15:00:00Z";
  vi.stubGlobal("fetch", vi.fn(async (url: string) => {
    if (url === "/api/review/due") return Response.json({ questions: [{ id: "ap-new", exam: "ap" }], seenCount: 1 });
    if (url === "/api/billing/question" || url.startsWith("/api/mock-exam/"))
      return Response.json({ error: "daily_limit", access: { ...access, resetAt } }, { status: 429 });
    return Response.json({});
  }));
  if (player === "mock") {
    const { MockExamLanding } = await import("@/app/mock-exam/MockExamLanding");
    render(<MockExamLanding examFromQuery="ap" countFromQuery="10" />);
    expect(screen.queryByText("今日の無料10問はここまで")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "模試を開始する" }));
  } else {
    const { DueReview } = await import("@/app/review/DueReview");
    render(<DueReview initialExam="ap" />);
  }
  const link = await screen.findByRole("link", { name: "月額プランで続きを解く" });
  const target = new URL(link.getAttribute("href")!, location.origin);
  expect(target.searchParams.get("returnTo")).toBe(player === "mock" ? "/mock-exam?exam=ap&count=10" : "/review?exam=ap&question=ap-new");
  // The link commits before the offer's analytics effect can run.
  await waitFor(() => expect(capture.mock.calls.map(([event]) => event).filter(event => event.startsWith("practice_")))
    .toEqual(["practice_free_limit_reached", "practice_limit_viewed"]));
});

it.each([10, 3])("records the last free grant on a successful %i-question mock without blocking it", async count => {
  const { MockExamLanding } = await import("@/app/mock-exam/MockExamLanding");
  const questions = Array.from({ length: count }, (_, i) => ({
    id: `ap-q${i}`, question: "模試の問題", choices: { ア: "選択肢" }, answer: "ア", category: "test",
  }));
  const resetAt = `2027-07-${String(count).padStart(2, "0")}T15:00:00Z`;
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({ questions, access: { ...access, resetAt } })));
  render(<MockExamLanding examFromQuery="ap" countFromQuery="10" />);
  fireEvent.click(screen.getByRole("button", { name: "模試を開始する" }));
  await screen.findByText("模試の問題");
  expect(screen.queryByText("今日の無料10問はここまで")).toBeNull();
  expect(capture).toHaveBeenCalledWith("practice_free_limit_reached", {
    exam: "ap", free_daily: 10, reset_at: resetAt, reason: "last_free_question",
  });
});

it.each(["mock", "review"])("restores the %s offer after canceling the same order, once", async player => {
  const { MockExamLanding } = await import("@/app/mock-exam/MockExamLanding");
  const { DueReview } = await import("@/app/review/DueReview");
  const href = player === "mock" ? "/mock-exam?exam=ap&count=10" : "/review?exam=ap&question=ap-blocked";
  saveQuizReturn(sessionStorage, href, Date.now(), order, true);
  const requested: string[] = [];
  vi.stubGlobal("fetch", vi.fn(async (url: string, init?: RequestInit) => {
    if (url.startsWith("/api/billing/status")) return Response.json({ entitled: false,
      purchase: { id: order, status: "expired", returnTo: href } });
    if (url === "/api/billing/practice-access") return Response.json({ limited: true });
    if (url === "/api/review/due") return Response.json({ questions: [
      { id: "ap-shuffled", exam: "ap" }, { id: "ap-blocked", exam: "ap" },
    ], seenCount: 2 });
    if (url === "/api/billing/question") {
      requested.push(JSON.parse(String(init?.body)).id);
      return Response.json({ error: "daily_limit", access }, { status: 429 });
    }
    return Response.json({});
  }));
  const status = render(<PurchaseStatus order={order} canceled closeCheckout />);
  await waitFor(() => expect(replace).toHaveBeenCalledWith(href));
  status.unmount();
  vi.stubGlobal("location", new URL(href, location.origin));
  const page = <StrictMode>{player === "mock" ? <MockExamLanding examFromQuery="ap" countFromQuery="10" /> :
    <DueReview initialExam="ap" />}</StrictMode>;
  const view = render(page);
  const plan = await screen.findByRole("link", { name: "月額プランで続きを解く" });
  expect(new URL(plan.getAttribute("href")!, location.origin).searchParams.get("returnTo")).toBe(href);
  expect(requested).toEqual(player === "mock" ? [] : ["ap-blocked"]);
  view.unmount();
  render(page);
  if (player === "mock") expect(screen.getByRole("button", { name: "模試を開始する" })).toBeVisible();
  else await waitFor(() => expect(requested.at(-1)).toBe("ap-shuffled"));
});

it("checks the current account and day before restoring a canceled mock limit", async () => {
  const { MockExamLanding } = await import("@/app/mock-exam/MockExamLanding");
  const href = "/mock-exam?exam=ap&count=10";
  saveQuizReturn(sessionStorage, href, Date.now(), order, true);
  expect(takeLimitReturn(sessionStorage, order, href)).toBe(href);
  vi.stubGlobal("location", new URL(href, location.origin));
  const fetcher = vi.fn(async () => Response.json({ limited: false }));
  vi.stubGlobal("fetch", fetcher);
  render(<StrictMode><MockExamLanding examFromQuery="ap" countFromQuery="10" allowFeedback={false} /></StrictMode>);
  await waitFor(() => expect(screen.getByRole("button", { name: "模試を開始する" })).toBeEnabled());
  expect(fetcher).toHaveBeenCalledWith("/api/billing/practice-access", expect.objectContaining({ cache: "no-store" }));
  expect(screen.queryByText("今日の無料10問はここまで")).toBeNull();
});

it.each(["paid", "canceled"])("keeps all qualifications and resumes only the blocked ID after a %s review return", async outcome => {
  const { DueReview } = await import("@/app/review/DueReview");
  const href = "/review?question=ap-blocked";
  if (outcome === "paid") markPaidReviewReturn(sessionStorage, order, href);
  else {
    saveQuizReturn(sessionStorage, href, Date.now(), order, true);
    expect(takeLimitReturn(sessionStorage, order, href)).toBe(href);
  }
  vi.stubGlobal("location", new URL(href, location.origin));
  const requested: string[] = [];
  vi.stubGlobal("fetch", vi.fn(async (url: string, init?: RequestInit) => {
    if (url === "/api/review/due") {
      expect(JSON.parse(String(init?.body))).not.toHaveProperty("exam");
      return Response.json({ questions: [{ id: "fe-first", exam: "fe" }, { id: "ap-blocked", exam: "ap" }], seenCount: 2 });
    }
    if (url === "/api/billing/question") {
      requested.push(JSON.parse(String(init?.body)).id);
      return Response.json({ error: "daily_limit", access }, { status: 429 });
    }
    return Response.json({});
  }));
  render(<StrictMode><DueReview initialExam="" /></StrictMode>);
  const link = await screen.findByRole("link", { name: "月額プランで続きを解く" });
  expect(requested).toEqual(["ap-blocked"]);
  expect(new URL(link.getAttribute("href")!, location.origin).searchParams.get("returnTo")).toBe(href);
  fireEvent.click(screen.getByRole("button", { name: "次の復習問題へ" }));
  await waitFor(() => expect(requested).toEqual(["ap-blocked", "fe-first"]));
});

it.each([true, false])("resumes a paid review through the new queue and question grant (still due: %s)", async stillDue => {
  const { DueReview } = await import("@/app/review/DueReview");
  const href = "/review?exam=ap&question=ap-blocked";
  saveQuizReturn(sessionStorage, href, Date.now() - 86400000, order, true);
  const requested: string[] = [];
  vi.stubGlobal("fetch", vi.fn(async (url: string, init?: RequestInit) => {
    if (url.startsWith("/api/billing/status")) return Response.json({ entitled: true,
      purchase: { id: order, status: "paid", returnTo: href } });
    if (url === "/api/review/due") return Response.json({ questions: [
      { id: "ap-shuffled", exam: "ap" }, ...(stillDue ? [{ id: "ap-blocked", exam: "ap" }] : []),
    ], seenCount: 2 });
    if (url === "/api/billing/question") {
      const { id } = JSON.parse(String(init?.body));
      requested.push(id);
      return Response.json({ access: { ...access, kind: "pass", remaining: null },
        question: { ...AP_QUESTIONS_2023_SPRING[0], id, question: "復習 " + id } });
    }
    return Response.json({});
  }));
  const status = render(<PurchaseStatus order={order} />);
  await waitFor(() => expect(replace).toHaveBeenCalledWith(href));
  status.unmount();
  vi.stubGlobal("location", new URL(href, location.origin));
  const page = <StrictMode><DueReview initialExam="ap" /></StrictMode>;
  const view = render(page);
  const first = stillDue ? "ap-blocked" : "ap-shuffled";
  expect(await screen.findByText("復習 " + first)).toBeVisible();
  expect(requested).toEqual([first]);
  view.unmount();
  render(page);
  await screen.findByText("復習 ap-shuffled");
  expect(requested).toEqual([first, "ap-shuffled"]);
});

it("uses the published qualification for legacy question IDs and falls back to the requested exam", async () => {
  const { practiceExam } = await import("@/lib/billing/practice-exam");
  const id = "haikan-plant1-2024-gakka-q1";
  expect(practiceExam(id, "ap")).toBe("plant-haikan1");
  expect(practiceExam("unknown-question", "fe")).toBe("fe");
  expect(practiceExam("unknown-question", "search")).toBeUndefined();
  localStorage.setItem(LS_KEYS.studyPlans, JSON.stringify([{ input: { exam: "plant-haikan1", examDate: "2099-01-12" } }]));
  render(<PracticeDailyLimit exam={practiceExam(id, "ap")} resumeHref={resume} />);
  expect(screen.getByText("受験日 1月12日")).toBeVisible();
  await act(async () => {});
});

it("counts the frequent-mode limit offer with its mode and keeps the return to the current question", () => {
  const url = "/quiz?mode=frequent&exam=ap&question=ap-2025a-am-q1";
  render(<PracticeDailyLimit exam="ap" resumeHref={url} mode="frequent" />);
  expect(capture).toHaveBeenCalledWith("practice_limit_viewed", expect.objectContaining({ exam: "ap", mode: "frequent" }));
  const link = screen.getByRole("link", { name: "月額プランで続きを解く" });
  expect(new URL(link.getAttribute("href")!, window.location.origin).searchParams.get("returnTo")).toBe(url);
});
