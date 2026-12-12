import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { BillingPlanComparison } from "@/app/billing/BillingPlanComparison";
import { PlanStudyContext } from "@/components/StudyAchievements";
import { PracticeDailyLimit } from "@/components/quiz/PracticeTransition";
import { LS_KEYS } from "@/lib/storage/keys";
import { createPacePlan, type PacePlan } from "@/lib/study-plan/pace";
import { savePacePlan } from "@/lib/study-plan/pace-storage";

const capture = vi.hoisted(() => vi.fn());
const track = vi.hoisted(() => vi.fn());
vi.mock("@/lib/posthog", () => ({ posthogCapture: capture }));
vi.mock("@/lib/analytics/events", () => ({ trackEvent: track }));

const today = "2027-01-24";
const now = `${today}T00:10:00+09:00`;
const resumeHref = "/quiz?exam=ip&question=q12";
const monthly = "月額（毎月更新）";
const examPlan = "試験日まで";

function saveExamDate(examDate: string, examDateSource: PacePlan["examDateSource"] = "manual", id = "plan") {
  const plan = createPacePlan({ id, exam: "ip", examDate, examDateSource, sessionId: null, startDate: today }, [], now);
  savePacePlan(plan);
  return plan;
}

beforeEach(() => {
  capture.mockClear();
  track.mockClear();
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date(now));
  vi.stubGlobal("fetch", vi.fn(async url => String(url) === "/api/funnel"
    ? new Response(null, { status: 204 }) : Response.json({ open: true, sessions: [], eligible: false })));
});

afterEach(() => {
  cleanup();
  localStorage.removeItem(LS_KEYS.pacePlans);
  document.documentElement.classList.remove("native-app");
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it.each([
  { date: "2027-01-24", order: "exam_first", first: examPlan, second: monthly },
  { date: "2027-01-31", order: "exam_first", first: examPlan, second: monthly },
  { date: "2027-02-01", order: "monthly_first", first: monthly, second: examPlan },
  { date: "2027-01-23", order: "monthly_first", first: monthly, second: examPlan },
  { date: null, order: "monthly_first", first: monthly, second: examPlan },
])("shows and measures $order at the limit for a saved exam date of $date", async ({ date, order, first, second }) => {
  if (date) saveExamDate(date);
  render(<PracticeDailyLimit resumeHref={resumeHref} exam="ip" allowFeedback={false} />);
  const wall = await screen.findByRole("region", { name: "今日の無料10問はここまで" });
  expect(within(wall).getAllByRole("heading", { level: 3 }).map(heading => heading.textContent)).toEqual([first, second]);
  const link = within(wall).getByRole("link", { name: "プランを選ぶ" });
  link.addEventListener("click", event => event.preventDefault());
  fireEvent.click(link);
  expect(capture).toHaveBeenCalledWith("practice_limit_viewed", expect.objectContaining({ plan_order: order }));
  expect(capture).toHaveBeenCalledWith("practice_upgrade_clicked", expect.objectContaining({ plan_order: order }));
});

it("uses a single known official date at the limit when the user has no saved plan", async () => {
  render(<PracticeDailyLimit resumeHref="/kaigo" exam="kaigo" allowFeedback={false} />);
  await screen.findByRole("heading", { name: examPlan });
  expect(screen.getAllByRole("heading", { level: 3 })[0]).toHaveTextContent(examPlan);
});

it("keeps the exam plan out of the iOS offer even when a saved date is near", async () => {
  saveExamDate(today);
  document.documentElement.classList.add("native-app");
  render(<PracticeDailyLimit resumeHref={resumeHref} exam="ip" allowFeedback={false} />);
  await screen.findByRole("heading", { name: "今日の無料10問はここまで" });
  expect(screen.queryByRole("heading", { name: examPlan })).toBeNull();
  expect(capture).toHaveBeenCalledWith("practice_limit_viewed", expect.objectContaining({ platform: "ios", plan_order: "monthly_only" }));
});

it.each([
  { source: "manual", first: examPlan, exam: undefined, order: "exam_first" },
  { source: "manual", first: monthly, exam: "fe", order: "monthly_first" },
  { source: "tentative", first: monthly, exam: "ip", order: "monthly_first" },
] as const)("uses a matching confirmed study plan on /billing ($source, $exam)", async ({ source, first, exam, order }) => {
  saveExamDate("2027-01-31", source);
  render(<BillingPlanComparison showExam showTrial today={today} exam={exam} />);
  expect(screen.getAllByRole("heading", { level: 2 })[0]).toHaveTextContent(first);
  await vi.waitFor(() => expect(track).toHaveBeenCalledExactlyOnceWith({ name: "pricing_view", source: "direct", plan_order: order }));
});

it("measures the initial order once and updates /billing when a published single-day schedule arrives", async () => {
  let finish!: (response: Response) => void;
  vi.stubGlobal("fetch", vi.fn(() => new Promise<Response>(resolve => { finish = resolve; })));
  render(<BillingPlanComparison showExam showTrial today={today} exam="test-schedule" />);
  expect(screen.getAllByRole("heading", { level: 2 })[0]).toHaveTextContent(monthly);
  expect(track).toHaveBeenCalledExactlyOnceWith({ name: "pricing_view", source: "direct", plan_order: "monthly_first" });
  await act(async () => finish(Response.json({ sessions: [
    { label: "試験", examDate: "2027-01-31", scheduleStatus: "official", sourceUrl: "https://example.com/schedule" },
  ] })));
  expect(screen.getAllByRole("heading", { level: 2 })[0]).toHaveTextContent(examPlan);
  expect(track).toHaveBeenCalledTimes(1);
});

it("records the visible /billing order when the viewer leaves before the schedule responds", () => {
  vi.stubGlobal("fetch", vi.fn(() => new Promise<Response>(() => {})));
  const page = render(<BillingPlanComparison showExam showTrial today={today} exam="test-schedule" />);
  expect(screen.getAllByRole("heading", { level: 2 })[0]).toHaveTextContent(monthly);
  expect(fetch).toHaveBeenCalledWith("/api/exam-schedule/test-schedule", expect.anything());
  page.unmount();
  expect(track).toHaveBeenCalledExactlyOnceWith({ name: "pricing_view", source: "direct", plan_order: "monthly_first" });
});

it("uses the active study plan over a more recently saved plan for the same exam", async () => {
  const plan = saveExamDate("2027-01-31");
  saveExamDate("2027-02-01", "manual", "newer");
  const returnTo = "/quiz/today?plan=plan&question=q12";
  const limit = render(<PlanStudyContext.Provider value={{ plan, catalog: [], ids: [], day: today }}>
    <PracticeDailyLimit resumeHref={returnTo} exam="ip" allowFeedback={false} />
  </PlanStudyContext.Provider>);
  await screen.findByRole("heading", { name: examPlan });
  expect(screen.getAllByRole("heading", { level: 3 })[0]).toHaveTextContent(examPlan);
  limit.unmount();

  render(<BillingPlanComparison showExam showTrial today={today} returnTo={returnTo} fromLimit />);
  expect(screen.getAllByRole("heading", { level: 2 })[0]).toHaveTextContent(examPlan);
  expect(track).toHaveBeenCalledWith({ name: "pricing_view", source: "upsell", plan_order: "exam_first" });
});
