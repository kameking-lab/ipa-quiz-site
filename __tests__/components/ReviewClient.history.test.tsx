import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ReviewClient } from "@/app/review/ReviewClient";
import { DueReview } from "@/app/review/DueReview";
import ReviewPage from "@/app/review/page";
import { QuizPlayer } from "@/components/quiz/QuizPlayer";
import { createHistoryStore } from "@/lib/storage/history";
import { readLegacyAppointments } from "@/lib/learning/review-queue";
import { deriveSavedReviewPool } from "@/lib/questions/session-pool";
import { getLearningActions } from "@/lib/study-plan/pace-storage";
import { toggleBookmark } from "@/lib/storage/bookmarks";
import { LS_KEYS } from "@/lib/storage/keys";
import { IP_QUESTIONS } from "@/data/questions/ip";
import { calculatePace, createPacePlan } from "@/lib/study-plan/pace";
import { paceAttempts } from "@/lib/study-plan/client";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock("@/lib/home/home-directory", () => ({ getHomeDirectory: () => [] }));
vi.mock("@/lib/study-plan/catalog-keys", () => ({ planCatalogKeys: () => [] }));
const q = IP_QUESTIONS.find(q => q.id === "ip-2009a-am-q1")!;
const old = { id: q.id, selected: "ア", correct: false, at: Date.now() - 1000 };
const items = [{ key: "ip", name: "ITパスポート", href: "/ip" }];
const next = vi.fn();
beforeEach(() => {
  localStorage.clear();
  next.mockClear();
  vi.stubGlobal("fetch", vi.fn(async (url: string) => url.endsWith("/catalog/ip") ? Response.json({ questions: [q] }) : new Response(null, { status: 204 })));
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

describe("weak list uses the common assessed history", () => {
  it("lists one parent for regional due questions and requests the selected region", async () => {
    const regions = ["chori-ehime", "chori-nara"];
    const questions = regions.map(exam => ({ ...q, id: exam + "-q1", exam }));
    const fetchDue = vi.fn(async (_url: RequestInfo | URL, init?: RequestInit) => {
      const { exam } = JSON.parse(String(init?.body));
      return Response.json({ questions: questions.filter(item => !exam || exam === item.exam), seenCount: 2, nextReviewDate: null });
    });
    vi.stubGlobal("fetch", fetchDue);
    render(<DueReview initialExam="" />);
    const parent = await screen.findByRole("combobox", { name: "復習する資格" });
    const group = within(parent).getByRole<HTMLOptionElement>("option", { name: "調理師試験（都道府県別 2）" });
    expect(within(parent).getAllByRole("option")).toHaveLength(2);
    fireEvent.change(parent, { target: { value: group.value } });
    expect(screen.queryByText("復習問題を読み込み中…")).toBeNull();
    fireEvent.change(screen.getByRole("combobox", { name: "地域" }), { target: { value: regions[1] } });
    await screen.findByRole("radio", { name: /^選択肢 ア/ });
    expect(fetchDue).toHaveBeenCalledWith("/api/review/due", expect.objectContaining({ body: expect.stringContaining('"exam":"chori-nara"') }));
  });

  it.each(["/api/review/due", "/api/billing/question"])("offers an application without a feedback bonus when %s denies strict access", async denied => {
    vi.mocked(fetch).mockImplementation(async (url, init) => {
      if (String(url) === "/api/review/due" && !JSON.parse(String(init?.body)).exam)
        return Response.json({ questions: [q, { ...q, id: "ap-second", exam: "ap" }], seenCount: 2 });
      if (String(url) === denied) return Response.json({ error: "daily_limit" }, { status: 429 });
      return Response.json({ questions: [{ id: q.id, exam: q.exam }], sessions: [], seenCount: 1, eligible: true });
    });
    render(<DueReview initialExam="" allowFeedback={false} />);
    fireEvent.change(await screen.findByRole("combobox", { name: "復習する資格" }), { target: { value: "ip" } });
    const plan = await screen.findByRole("link", { name: "7日間無料で始める（自動更新）" });
    expect(new URL(plan.getAttribute("href")!, location.origin).searchParams.get("returnTo")).toBe(denied === "/api/billing/question" ? `/review?exam=ip&question=${q.id}` : "/review?exam=ip");
    expect(fetch).not.toHaveBeenCalledWith("/api/feedback-unlock", expect.anything());
  });

  it("reschedules once on grading and keeps the result after finishing", async () => {
    const history = createHistoryStore();
    history.record(old);
    const legacy = { [q.id]: { nextReviewAt: "2020-01-01", level: 1, correctStreak: 1 } };
    localStorage.setItem(LS_KEYS.reviewSchedule, JSON.stringify(legacy));
    vi.mocked(fetch).mockImplementation(async url => String(url) === "/api/review/due"
      ? Response.json({ questions: [q], seenCount: 1, nextReviewDate: null }) : new Response(null, { status: 204 }));
    render(<DueReview initialExam="ip" />);
    const key = Array.isArray(q.answer) ? q.answer[0] : q.answer;
    fireEvent.click(await screen.findByRole("radio", { name: new RegExp("^選択肢 " + key) }));
    expect(history.getAllEntries()).toMatchObject([old, { id: q.id, correct: true }]);
    expect(history.getWrongIds()).not.toContain(q.id);
    const graded = readLegacyAppointments();
    expect(graded[q.id]).toMatchObject({ level: 2, correctStreak: 2, lastReviewedAt: history.getAllEntries()[1].at });
    expect(fetch).toHaveBeenCalledWith("/api/review/due", expect.objectContaining({ method: "POST" }));
    fireEvent.click(screen.getByRole("button", { name: "結果を見る" }));
    expect(JSON.parse(localStorage.getItem(LS_KEYS.reviewSchedule)!)[q.id]).toMatchObject({ level: 2, correctStreak: 2 });
    expect(readLegacyAppointments()).toEqual(graded);
    expect(history.getAllEntries()).toHaveLength(2);
  });

  it.each([true, false])("persists before closing at JST midnight (correct=%s)", async correct => {
    const at = Date.parse("2026-12-12T14:59:59Z");
    const clock = vi.spyOn(Date, "now").mockReturnValue(at);
    const history = createHistoryStore();
    history.record({ ...old, at: at - 1000 });
    vi.mocked(fetch).mockImplementation(async url => String(url) === "/api/review/due"
      ? Response.json({ questions: [q], seenCount: 1 }) : new Response(null, { status: 204 }));
    const view = render(<DueReview initialExam="ip" />);
    const key = Object.keys(q.choices!).find(k => (k === q.answer) === correct);
    const choice = await screen.findByRole("radio", { name: new RegExp("^選択肢 " + key) });
    fireEvent.click(choice);
    fireEvent.click(choice);
    view.unmount();
    const nextReviewAt = correct ? "2026-12-15" : "2026-12-13";
    expect(readLegacyAppointments()[q.id]).toEqual({ questionId: q.id, level: Number(correct),
      correctStreak: Number(correct), lastReviewedAt: at, nextReviewAt });
    expect(history.getAllEntries()).toHaveLength(2);
    expect(deriveSavedReviewPool([q])).toEqual([]);
    clock.mockReturnValue(at + 1000);
    expect(deriveSavedReviewPool([q])).toEqual(correct ? [] : [q]);
  });

  it.each([true, false])("does not write a review with recording off (previous miss=%s)", async previous => {
    const history = createHistoryStore();
    if (previous) history.record(old);
    history.toggleStar(q.id);
    localStorage.setItem(LS_KEYS.settings, JSON.stringify({ recordHistory: false }));
    vi.mocked(fetch).mockImplementation(async url => String(url) === "/api/review/due"
      ? Response.json({ questions: [q], seenCount: 1 }) : new Response(null, { status: 204 }));
    render(<DueReview initialExam="ip" />);
    fireEvent.click(await screen.findByRole("radio", { name: new RegExp("^選択肢 " + q.answer) }));
    localStorage.setItem(LS_KEYS.settings, JSON.stringify({ recordHistory: true }));
    fireEvent.click(screen.getByRole("button", { name: "結果を見る" }));
    expect(history.getAllEntries()).toEqual(previous ? [old] : []);
    expect(history.getStarredIds()).toEqual([q.id]);
    expect(getLearningActions()).toEqual([]);
    expect(localStorage.getItem(LS_KEYS.reviewSchedule)).toBeNull();
    expect(localStorage.getItem(LS_KEYS.spacedRepetition)).toBeNull();
  });

  it("sends unscheduled correct IDs only on request", async () => {
    createHistoryStore().record({ ...old, correct: true });
    const requests: string[][] = [];
    vi.mocked(fetch).mockImplementation(async (url, init) => {
      if (String(url) !== "/api/review/due") return new Response(null, { status: 204 });
      const body = JSON.parse(String(init?.body));
      expect(body).not.toHaveProperty("unscheduledIds");
      requests.push(body.historyIds);
      return Response.json({ questions: body.historyIds.length ? [q] : [], seenCount: body.historyIds.length });
    });
    render(<DueReview initialExam="ip" />);
    await screen.findByText("復習キューはまだ空です");
    expect(requests).toEqual([[]]);
    fireEvent.click(screen.getByRole("button", { name: "復習予定のない正解を解き直す" }));
    await screen.findByRole("radio", { name: /^選択肢 ア/ });
    expect(requests).toEqual([[], [q.id]]);
  });

  it("restores the unscheduled queue from the application return URL", async () => {
    createHistoryStore().record({ ...old, correct: true });
    const requests: string[][] = [];
    vi.mocked(fetch).mockImplementation(async (url, init) => {
      if (String(url) !== "/api/review/due") return new Response(null, { status: 204 });
      const { historyIds } = JSON.parse(String(init?.body));
      requests.push(historyIds);
      if (requests.length === 2) return Response.json({ error: "daily_limit" }, { status: 429 });
      return Response.json({ questions: historyIds.length ? [q] : [], seenCount: historyIds.length });
    });
    const view = render(<DueReview initialExam="ip" returnTo="/ip" allowFeedback={false} />);
    fireEvent.click(await screen.findByRole("button", { name: "復習予定のない正解を解き直す" }));
    const plan = await screen.findByRole("link", { name: "月額プランで続きを解く" });
    const resume = new URL(plan.getAttribute("href")!, location.origin).searchParams.get("returnTo")!;
    const params = Object.fromEntries(new URL(resume, location.origin).searchParams);
    expect(params).toEqual({ exam: "ip", mode: "unscheduled", returnTo: "/ip" });
    view.unmount();
    render(await ReviewPage({ searchParams: Promise.resolve(params) }));
    await screen.findByRole("radio", { name: /^選択肢 ア/ });
    expect(requests).toEqual([[], [q.id], [q.id]]);
  });

  it.each([false, true])("splits 5,001 IDs before exam filtering and merges unique questions (unscheduled=%s)", async unscheduled => {
    const ids = Array.from({ length: 5001 }, (_, i) => "ip-review-" + i);
    // Synced activity can outgrow the 2,000 locally retained history rows.
    localStorage.setItem(LS_KEYS.learningActivity, JSON.stringify({
      kind: "study-activity-v1", id: "activity", updatedAt: new Date().toISOString(),
      actions: ids.map(id => ({ id, questionId: id, exam: "ip", kind: "answer", at: old.at, correct: unscheduled })),
    }));
    const batches: { historyIds: string[]; reviewStore: Record<string, unknown>; exam: string; view: string }[] = [];
    const first = { ...q, id: ids[0] }, last = { ...q, id: ids[5000] };
    vi.mocked(fetch).mockImplementation(async (url, init) => {
      if (String(url) !== "/api/review/due") return new Response(null, { status: 204 });
      const body = JSON.parse(String(init?.body));
      if (!body.historyIds.length) return Response.json({ questions: [], seenCount: 0 });
      batches.push(body);
      return Response.json({ questions: batches.length === 1 ? [first] : [first, last], seenCount: body.historyIds.length });
    });
    render(<DueReview initialExam="ip" />);
    if (unscheduled) {
      await screen.findByText("復習キューはまだ空です");
      fireEvent.click(screen.getByRole("button", { name: "復習予定のない正解を解き直す" }));
    }
    expect(await screen.findByRole("progressbar", { name: "クイズ進捗" })).toHaveAttribute("aria-valuemax", "2");
    expect(batches.map(b => b.historyIds.length)).toEqual([5000, 1]);
    expect(batches.flatMap(b => b.historyIds)).toEqual(ids);
    for (const batch of batches) {
      expect(batch).toMatchObject({ exam: "ip", view: "queue" });
      expect(Object.keys(batch.reviewStore)).toEqual(unscheduled ? [] : batch.historyIds);
    }
  });

  it("discards partial results on a batch error and shows the earliest scoped date after retry", async () => {
    const schedule = Object.fromEntries(Array.from({ length: 5001 }, (_, i) =>
      ["ip-" + i, { nextReviewAt: i === 5000 ? "2099-01-01" : "2099-01-02" }]));
    localStorage.setItem(LS_KEYS.reviewSchedule, JSON.stringify(schedule));
    let count = 0;
    vi.mocked(fetch).mockImplementation(async url => {
      if (String(url) !== "/api/review/due") return new Response(null, { status: 204 });
      count++;
      if (count === 2) return new Response(null, { status: 503 });
      return Response.json({ questions: [], seenCount: count === 3 ? 1 : 0, nextReviewDate: count === 4 ? "2099-01-01" : "2099-01-02" });
    });
    render(<DueReview initialExam="ip" />);
    expect(await screen.findByRole("alert")).toHaveTextContent("復習問題を読み込めませんでした");
    expect(screen.queryByText("2099-01-02")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "再読み込み" }));
    expect(await screen.findByText("2099-01-01")).toBeVisible();
    expect(screen.getByText("今日の復習は完了です")).toBeVisible();
    expect(count).toBe(4);
  });

  it("uses a free review slot only as each question is displayed", async () => {
    const second = { ...q, id: "ip-review-second" };
    const grants: string[] = [];
    vi.mocked(fetch).mockImplementation(async (url, init) => {
      if (String(url) === "/api/review/due") {
        expect(JSON.parse(String(init?.body)).view).toBe("queue");
        return Response.json({ questions: [q, second].map(({ id, exam }) => ({ id, exam })), seenCount: 2 });
      }
      if (String(url) === "/api/billing/question") {
        const { id } = JSON.parse(String(init?.body));
        grants.push(id);
        return Response.json({ question: id === q.id ? q : second,
          access: { kind: "guest", remaining: 10 - grants.length, freeDaily: 10, resetAt: "2026-10-11T15:00:00Z", retryAfter: null } });
      }
      return new Response(null, { status: 204 });
    });
    render(<DueReview initialExam="ip" />);
    fireEvent.click(await screen.findByRole("radio", { name: /^選択肢 ア/ }));
    expect(grants).toEqual([q.id]);
    const graded = readLegacyAppointments();
    expect(graded[q.id].lastReviewedAt).toBe(createHistoryStore().getAllEntries()[0].at);
    fireEvent.click(screen.getByRole("button", { name: /次の問題/ }));
    await screen.findByRole("radio", { name: /^選択肢 ア/ });
    expect(grants).toEqual([q.id, second.id]);
    expect(readLegacyAppointments()).toEqual(graded);
  });
  it("corrects the newest recorded grade without pressing next and updates the track", async () => {
    const history = createHistoryStore();
    history.record(old);
    const list = render(<ReviewClient examFromQuery="ip" items={items} />);
    await screen.findByRole("link", { name: "苦手1問をまとめて解く" });
    expect(fetch).toHaveBeenCalledWith("/api/study-plan/catalog/ip", expect.anything());
    list.unmount();
    const practice = render(<QuizPlayer quiet question={q} exam="ip" mode="year" index={0} total={2} onNext={next} />);
    const key = Array.isArray(q.answer) ? q.answer[0] : q.answer;
    const correct = screen.getByRole("radio", { name: new RegExp("^選択肢 " + key) });
    fireEvent.click(correct);
    fireEvent.click(correct);
    expect(history.getAllEntries()).toMatchObject([old, { id: q.id, selected: key, correct: true }]);
    expect(next).not.toHaveBeenCalled();
    const plan = createPacePlan({ id: "p", exam: "ip", sessionId: null, startDate: "2026-11-17", examDate: null }, [q], "2026-11-17T00:00:00Z");
    expect(calculatePace(plan, [q], paceAttempts(), "2026-11-17").mastered).toBe(1);
    practice.unmount();
    render(<ReviewClient examFromQuery="ip" items={items} />);
    expect(await screen.findByText("苦手リストは空です")).toBeVisible();
  });

  it("ignores old due dates and keeps a manual mark after a correct answer", async () => {
    const history = createHistoryStore();
    history.record(old);
    history.record({ ...old, correct: true, at: Date.now() });
    history.toggleStar(q.id);
    const legacy = JSON.stringify({ [q.id]: { nextReviewAt: "2099-01-01" } });
    localStorage.setItem(LS_KEYS.reviewSchedule, legacy);
    render(<ReviewClient examFromQuery="ip" items={items} />);
    await screen.findByText("苦手の印");
    expect(screen.queryByText("前回不正解")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "苦手の印を外す" }));
    expect(await screen.findByText("苦手リストは空です")).toBeVisible();
    expect(localStorage.getItem(LS_KEYS.reviewSchedule)).toBe(legacy);
    expect(history.getAllEntries()).toHaveLength(2);
  });

  it("shows both reasons in one row and keeps the row after the mark is removed", async () => {
    const history = createHistoryStore();
    history.record(old);
    history.toggleStar(q.id);
    localStorage.setItem(LS_KEYS.reviewSchedule, "invalid-json");
    render(<ReviewClient examFromQuery="ip" items={items} />);
    const row = await screen.findByRole("listitem");
    expect(within(row).getByText("前回不正解")).toBeVisible();
    expect(within(row).getByText("苦手の印")).toBeVisible();
    fireEvent.click(within(row).getByRole("button", { name: "苦手の印を外す" }));
    expect(screen.getAllByRole("listitem")).toHaveLength(1);
    expect(within(row).queryByText("苦手の印")).not.toBeInTheDocument();
    expect(localStorage.getItem(LS_KEYS.reviewSchedule)).toBe("invalid-json");
  });

  it("keeps a tag-only bookmark out of the list and marks local to this device", async () => {
    toggleBookmark(q);
    const first = render(<ReviewClient examFromQuery="ip" items={items} />);
    await screen.findByText("苦手リストは空です");
    act(() => { createHistoryStore().toggleStar(q.id); });
    expect(await screen.findByText("苦手の印")).toBeVisible();
    first.unmount();
    localStorage.removeItem(LS_KEYS.history);
    render(<ReviewClient examFromQuery="ip" items={items} />);
    expect(await screen.findByText("苦手リストは空です")).toBeVisible();
  });

  it("shows a retry for failed requests and a real empty list after success", async () => {
    vi.mocked(fetch).mockResolvedValueOnce(new Response(null, { status: 503 }));
    render(<ReviewClient examFromQuery="ip" items={items} />);
    expect(await screen.findByRole("alert")).toHaveTextContent("問題を読み込めませんでした");
    expect(screen.queryByText("苦手リストは空です")).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "再読み込み" }));
    expect(await screen.findByText("苦手リストは空です")).toBeVisible();
  });

  it("offers qualification selection without fetching an arbitrary exam", () => {
    render(<ReviewClient items={items} />);
    expect(screen.getByRole("combobox", { name: "資格" })).toHaveValue("");
    expect(fetch).not.toHaveBeenCalled();
  });

  it("does not change the latest recorded grade with history switched off", async () => {
    const history = createHistoryStore();
    history.record(old);
    localStorage.setItem(LS_KEYS.settings, JSON.stringify({ recordHistory: false }));
    const view = render(<QuizPlayer quiet question={q} exam="ip" mode="year" index={0} total={2} onNext={next} />);
    const key = Array.isArray(q.answer) ? q.answer[0] : q.answer;
    await act(async () => fireEvent.click(screen.getByRole("radio", { name: new RegExp("^選択肢 " + key) })));
    expect(history.getAllEntries()).toEqual([old]);
    view.unmount();
    render(<ReviewClient examFromQuery="ip" items={items} />);
    expect(await screen.findByText("前回不正解")).toBeVisible();
  });
});
