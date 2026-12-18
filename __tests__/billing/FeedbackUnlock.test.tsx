import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
const capture = vi.hoisted(() => vi.fn());
vi.mock("@/lib/posthog", () => ({ posthogCapture: capture }));
import { FeedbackUnlock } from "@/components/quiz/FeedbackUnlock";
import { PracticeDailyLimit } from "@/components/quiz/PracticeTransition";
beforeEach(() => { window.history.replaceState({}, "", "/quiz"); vi.stubEnv("NEXT_PUBLIC_TURNSTILE_SITE_KEY", ""); vi.clearAllMocks(); sessionStorage.clear(); });
afterEach(() => { cleanup(); vi.unstubAllGlobals(); vi.unstubAllEnvs(); });
it("shows both exits immediately and adds the official date and terms without a second view", async () => {
  let finish!: (response: Response) => void;
  let finishSignups!: (response: Response) => void;
  vi.stubGlobal("fetch", vi.fn((url: string) => url === "/api/exam-schedule/kaigo"
    ? new Promise<Response>(resolve => { finish = resolve; })
    : url === "/api/billing/exam-signups" ? new Promise<Response>(resolve => { finishSignups = resolve; })
    : Promise.resolve(Response.json({ eligible: false }))));
  render(<PracticeDailyLimit exam="kaigo" resumeHref="/quiz?exam=kaigo&question=q1" />);
  expect(screen.getByRole("heading", { name: "今日の無料10問はここまで" })).toBeVisible();
  expect(screen.getByText("介護福祉士")).toBeVisible();
  const plan = screen.getByRole("link", { name: "月額プランで続きを解く" });
  expect(plan).toHaveClass("min-h-12", "w-full");
  expect(screen.getByRole("link", { name: "明日また無料で10問" })).toBeVisible();
  expect(screen.queryByText("試験日で自動終了")).toBeNull();
  expect(capture).toHaveBeenCalledWith("practice_limit_viewed", { freeDaily: 10, platform: "web", exam_date_known: false, paywall_version: "trial_first_v1", default_plan: "exam" });
  await act(async () => finish(Response.json({ sessions: [{
    qualificationId: "kaigo", id: "fixture", label: "公式日程のテスト", examDate: "2099-01-31", scheduleStatus: "official",
    sourceUrl: "https://example.invalid/exam",
  }] })));
  expect(screen.getByText("公式試験日 1月31日")).toBeVisible();
  expect(screen.queryByText("試験日で自動終了")).toBeNull();
  await act(async () => finishSignups(Response.json({ open: true })));
  expect(screen.getByRole("link", { name: "1月31日の試験日まで使う" })).toHaveAttribute("href",
    "/billing/start?returnTo=%2Fquiz%3Fexam%3Dkaigo%26question%3Dq1&from=limit&paywall_version=trial_first_v1&intent=exam&examDate=2099-01-31");
  expect(screen.getByText("試験日で自動終了")).toBeVisible();
  expect(screen.getByText(/解説.*AIに質問/)).toBeVisible();
  // Once the guest status is known the generic plan link becomes the free trial, next to the exam-end plan.
  const trial = screen.getByRole("link", { name: "7日間無料で始める（自動更新）" });
  expect(plan).not.toBeInTheDocument();
  expect(capture.mock.calls.filter(([event]) => event === "practice_limit_viewed")).toHaveLength(1);
  expect(screen.getByText("何問でも解けて、広告なし。")).toBeVisible();
  trial.addEventListener("click", event => event.preventDefault());
  fireEvent.click(trial);
  expect(capture).toHaveBeenCalledWith("practice_upgrade_clicked", expect.objectContaining({
    exam_date_known_at_view: false, exam_date_known: true,
  }));
});
it("puts the plan first and the feedback bonus second, accepts multiple choices, and resumes only after storage success", async () => {
  const resume = vi.fn();
  let finish: (r: Response) => void = () => {};
  const fetcher = vi.fn(async (url: string, init?: RequestInit) => url === "/api/funnel" ? new Response(null, { status: 204 })
    : url === "/api/billing/exam-signups" ? Response.json({ open: true })
    : init?.method === "POST" ? new Promise<Response>(resolve => { finish = resolve; }) : Response.json({ eligible: true, submitted: false, remaining: 0 }));
  vi.stubGlobal("fetch", fetcher);
  render(<PracticeDailyLimit resumeHref="/quiz?mode=year&question=q1" onUnlocked={resume} />);
  const button = await screen.findByRole("button", { name: "意見を送ってあと10問" });
  const purchase = screen.getByRole("link", { name: /7日間無料で始める/ });
  expect(purchase).toHaveAttribute("href", "/billing/start?returnTo=" + encodeURIComponent("/quiz?mode=year&question=q1") + "&from=limit&paywall_version=trial_first_v1&intent=trial");
  expect(purchase.compareDocumentPosition(button) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  expect(screen.getByRole("heading", { name: "今日の無料10問はここまで" })).toBeTruthy();
  expect(screen.getByText("何問でも解けて、広告なし。")).toBeVisible();
  expect(purchase.classList.contains("bg-primary")).toBe(true);
  expect(screen.getByRole("link", { name: "条件・特商法表示" })).toHaveAttribute("target", "_blank");
  // Offer, disclosure and policies share the original return-to-question flow.
  // Two plans side by side: without a known or near exam date, the free trial comes first.
  expect(screen.getAllByRole("link").map(link => link.getAttribute("aria-label") ?? link.textContent)).toEqual(["7日間無料で始める（自動更新）", "試験日まで使う", "明日また無料で10問", "条件・特商法表示", "利用規約", "プライバシーポリシー"]);
  const exit = screen.getByRole("link", { name: "明日また無料で10問" });
  expect(exit).toHaveAttribute("href", "/");
  const exam = screen.getByRole("link", { name: "試験日まで使う" });
  expect(purchase.nextElementSibling).toBe(exam);
  expect(exam.nextElementSibling).toBe(exit);
  expect([purchase.tabIndex, exam.tabIndex, exit.tabIndex]).toEqual([0, 0, 0]);
  expect(exam).toHaveAttribute("href", "/billing/start?returnTo=" + encodeURIComponent("/quiz?mode=year&question=q1") + "&from=limit&paywall_version=trial_first_v1&intent=exam");
  expect(exit.parentElement).toHaveClass("grid", "auto-rows-fr");
  for (const action of [exam, purchase, exit]) {
    expect(action).toHaveClass("w-full", "min-h-12", "text-base", "font-semibold");
    expect(action).not.toHaveClass("text-sm");
  }
  fireEvent.click(button);
  fireEvent.click(screen.getByLabelText("解説をもっと詳しく"));
  fireEvent.click(screen.getByLabelText("スマホでの使いやすさ"));
  fireEvent.click(screen.getByRole("button", { name: "意見を送信して10問追加" }));
  expect(resume).not.toHaveBeenCalled();
  const submitted = JSON.parse(fetcher.mock.calls.find(([url, init]) => url === "/api/feedback-unlock" && init?.method === "POST")![1]!.body as string);
  expect(submitted.choices).toEqual(["explanations", "mobile"]);
  await act(async () => finish(Response.json({ ok: true, remaining: 10 })));
  await waitFor(() => expect(resume).toHaveBeenCalledTimes(1));
  expect(capture).toHaveBeenCalledWith("practice_feedback_submitted", { choiceCount: 2, hasComment: false });
});
it("preserves the form and never grants a reward on failure", async () => {
  const resume = vi.fn();
  vi.stubGlobal("fetch", vi.fn(async (_url: string, init?: RequestInit) => init?.method === "POST" ? Response.json({ error: "feedback_unavailable" }, { status: 503 }) : Response.json({ eligible: true })));
  render(<FeedbackUnlock onUnlocked={resume} />);
  fireEvent.click(await screen.findByRole("button", { name: "意見を送ってあと10問" }));
  fireEvent.change(screen.getByRole("textbox", { name: /自由記述/ }), { target: { value: "資格を増やしてほしい" } });
  fireEvent.click(screen.getByRole("button", { name: "意見を送信して10問追加" }));
  await screen.findByRole("alert");
  expect(screen.getByRole("textbox", { name: /自由記述/ })).toHaveValue("資格を増やしてほしい");
  expect(resume).not.toHaveBeenCalled(); expect(capture).not.toHaveBeenCalled();
});

it("offers login with the current question as return URL and hides anonymous submission", async () => {
  window.history.replaceState({}, "", "/quiz?question=q11");
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({ eligible: false, requiresLogin: true })));
  render(<FeedbackUnlock onUnlocked={vi.fn()} />);
  const link = await screen.findByRole("link", { name: "意見を送ってあと10問" });
  expect(link).toHaveAttribute("href", "/auth/signin?callbackUrl=" + encodeURIComponent("/quiz?question=q11#feedback-unlock"));
  expect(screen.queryByRole("button", { name: "意見を送ってあと10問" })).toBeNull();
});

it("opens the form after login without storage access, retaining the exact question", async () => {
  window.history.replaceState({}, "", "/quiz?mode=year&question=q11#feedback-unlock");
  vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => { throw new Error("blocked"); });
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({ eligible: true, submitted: false, remaining: 0 })));
  render(<FeedbackUnlock onUnlocked={vi.fn()} />);
  expect(await screen.findByRole("textbox", { name: /自由記述/ })).toBeInTheDocument();
  expect(window.location.pathname + window.location.search + window.location.hash).toBe("/quiz?mode=year&question=q11");
  vi.restoreAllMocks();
});

it("never opens a form for a used account even with a forged return marker", async () => {
  window.history.replaceState({}, "", "/quiz?question=q11#feedback-unlock");
  const fetcher = vi.fn(async () => Response.json({ eligible: false, submitted: true, remaining: 0 }));
  vi.stubGlobal("fetch", fetcher);
  render(<FeedbackUnlock onUnlocked={vi.fn()} />);
  await waitFor(() => expect(fetcher).toHaveBeenCalled());
  await act(async () => {});
  // A used bonus disappears from the limit screen entirely.
  expect(screen.queryByRole("textbox")).toBeNull();
  expect(screen.queryByText(/10問/)).toBeNull();
});

it("preserves all inputs through 401, login navigation and remount, requiring a fresh submission", async () => {
  window.history.replaceState({}, "", "/quiz?mode=year&question=q11");
  const resume = vi.fn();
  const fetcher = vi.fn(async (_url: string, init?: RequestInit) => init?.method === "POST"
    ? Response.json({}, { status: 401 }) : Response.json({ eligible: true }));
  vi.stubGlobal("fetch", fetcher);
  const first = render(<FeedbackUnlock onUnlocked={resume} />);
  fireEvent.click(await screen.findByRole("button", { name: "意見を送ってあと10問" }));
  fireEvent.click(screen.getByLabelText("資格の数を増やしてほしい"));
  fireEvent.change(screen.getByRole("textbox", { name: /希望資格/ }), { target: { value: "行政書士" } });
  fireEvent.change(screen.getByRole("textbox", { name: /自由記述/ }), { target: { value: "入力を保つ" } });
  fireEvent.click(screen.getByRole("button", { name: "意見を送信して10問追加" }));
  const link = await screen.findByRole("link", { name: "意見を送ってあと10問" });
  expect(screen.getByRole("alert")).toHaveTextContent("入力はこの画面に残しています");
  expect(screen.getByRole("button", { name: "意見を送信して10問追加" })).toBeDisabled();
  expect(link.getAttribute("href")).not.toContain("行政書士");
  // Prevent jsdom navigation while still exercising the component click handler.
  link.addEventListener("click", e => e.preventDefault());
  fireEvent.click(link);
  first.unmount();
  window.history.replaceState({}, "", "/quiz?mode=year&question=q11#feedback-unlock");
  render(<FeedbackUnlock onUnlocked={resume} />);
  expect(await screen.findByRole("textbox", { name: /自由記述/ })).toHaveValue("入力を保つ");
  expect(screen.getByRole("textbox", { name: /希望資格/ })).toHaveValue("行政書士");
  expect(screen.getByLabelText("資格の数を増やしてほしい")).toBeChecked();
  expect(sessionStorage.getItem("feedback-unlock-draft:v1")).toBeNull();
  expect(fetcher.mock.calls.filter(([, init]) => init?.method === "POST")).toHaveLength(1);
  fetcher.mockImplementation(async () => Response.json({ remaining: 10 }));
  fireEvent.click(screen.getByRole("button", { name: "意見を送信して10問追加" }));
  await waitFor(() => expect(resume).toHaveBeenCalledOnce());
});

it("keeps inputs when storage is blocked and can continue after login in another tab", async () => {
  const fetcher = vi.fn(async (_url: string, init?: RequestInit) => init?.method === "POST"
    ? Response.json({}, { status: 401 }) : Response.json({ eligible: true }));
  vi.stubGlobal("fetch", fetcher);
  render(<FeedbackUnlock onUnlocked={vi.fn()} />);
  fireEvent.click(await screen.findByRole("button", { name: "意見を送ってあと10問" }));
  fireEvent.change(screen.getByRole("textbox", { name: /自由記述/ }), { target: { value: "下書き" } });
  fireEvent.click(screen.getByRole("button", { name: "意見を送信して10問追加" }));
  const link = await screen.findByRole("link", { name: "意見を送ってあと10問" });
  const storage = vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => { throw new Error("blocked"); });
  fireEvent.click(link);
  expect(screen.getByRole("alert")).toHaveTextContent("この画面を残して");
  expect(screen.getByRole("textbox", { name: /自由記述/ })).toHaveValue("下書き");
  fireEvent.click(screen.getByRole("button", { name: "別タブでログインした後に再確認" }));
  await waitFor(() => expect(screen.getByRole("button", { name: "意見を送信して10問追加" })).toBeEnabled());
  expect(screen.getByRole("textbox", { name: /自由記述/ })).toHaveValue("下書き");
  storage.mockRestore();
});

it.each(["expired", "other-question"])("discards a %s draft on return", async reason => {
  sessionStorage.setItem("feedback-unlock-draft:v1", JSON.stringify({
    path: reason === "other-question" ? "/quiz?question=other" : "/quiz",
    savedAt: Date.now() - (reason === "expired" ? 31 * 60 * 1000 : 0),
    choices: ["mobile"], qualifications: "", comment: "old draft",
  }));
  window.history.replaceState({}, "", "/quiz#feedback-unlock");
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({ eligible: true })));
  render(<FeedbackUnlock onUnlocked={vi.fn()} />);
  expect(await screen.findByRole("textbox", { name: /自由記述/ })).toHaveValue("");
  expect(sessionStorage.getItem("feedback-unlock-draft:v1")).toBeNull();
});
it("offers only the plan once the feedback bonus is used", async () => {
  const fetcher = vi.fn(async () => Response.json({ eligible: false, submitted: true, remaining: 0 }));
  vi.stubGlobal("fetch", fetcher);
  render(<PracticeDailyLimit resumeHref="/quiz?mode=year" onUnlocked={vi.fn()} />);
  await waitFor(() => expect(fetcher).toHaveBeenCalled());
  await act(async () => {});
  expect(screen.queryByText(/受け取り済み/)).toBeNull();
  expect(screen.getByRole("link", { name: /7日間無料で始める/ }).getAttribute("href")).toMatch(/^\/billing/);
  expect(screen.queryByRole("button", { name: "意見を送ってあと10問" })).toBeNull();
});
