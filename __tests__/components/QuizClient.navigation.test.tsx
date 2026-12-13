import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { QuizClient } from "@/app/quiz/QuizClient";
import { QuizPlayer } from "@/components/quiz/QuizPlayer";
import type { Question, QuizMode } from "@/lib/questions/types";
import { createHistoryStore } from "@/lib/storage/history";
import { getLearningActions } from "@/lib/study-plan/pace-storage";
import { nurseNumericQuestion } from "@/__tests__/fixtures/nurse-numeric-question";
import { PracticeRequestError } from "@/lib/billing/guest-client";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
const { grant } = vi.hoisted(() => ({ grant: vi.fn() }));
vi.mock("@/lib/billing/guest-client", async original => ({ ...await original<object>(), fetchPracticeQuestion: grant }));
const questions: Question[] = [1, 2, 3].map(n => ({
  id: `ap-2025h-am-q${n}`, exam: "ap", session: "am", year: 2025, season: "spring", qNumber: n,
  difficulty: 2, type: "multiple-choice", category: "ネットワーク", topicTags: [], hasImage: false,
  question: `問題本文${n}`, choices: { ア: "選択肢A", イ: "選択肢B" }, answer: "ア",
  explanation: `解説本文${n}`, sourcePdfUrl: "https://www.ipa.go.jp/shiken/", license: "IPA-public",
}));
const ids = questions.map(q => q.id);
const access = { kind: "guest", remaining: 7, freeDaily: 10, resetAt: "2026-12-01T15:00:00Z", retryAfter: null };
const skip = () => fireEvent.click(screen.getByRole("button", { name: "次の問題" }));
const next = () => fireEvent.click(within(screen.getByLabelText("解答結果")).getByRole("button", { name: "次の問題へ" }));
const previous = () => fireEvent.click(screen.getByRole("button", { name: "前の問題" }));
const answer = () => fireEvent.click(screen.getAllByRole("radio")[0]);
const shown = async (n: number) => {
  await screen.findByText(`問題本文${n}`);
  await waitFor(() => expect(screen.getAllByRole("radio")[0]).not.toBeDisabled());
};
beforeEach(() => {
  localStorage.clear(); sessionStorage.clear();
  window.history.replaceState(null, "", "/quiz?mode=year&exam=ap");
  grant.mockReset().mockImplementation(async (id: string) => ({ question: questions.find(q => q.id === id), access }));
  vi.stubGlobal("fetch", vi.fn(async (url: string) => {
    if (url.startsWith("/api/questions/next?")) return Response.json(questions.find(q => q.id === new URL(url, location.origin).searchParams.get("id")));
    return Response.json({});
  }));
  vi.spyOn(Math, "random").mockReturnValue(0.999999);
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  Object.defineProperty(HTMLElement.prototype, "scrollIntoView", { configurable: true, value: vi.fn() });
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });

describe("question navigation with the real player", () => {
  it.each(["year", "topic", "review", "random", "unanswered", "weakness"] as QuizMode[])("retains the answer and grant in %s mode", async mode => {
    if (mode === "review") {
      for (const id of ids) {
        createHistoryStore().record({ id, correct: false, selected: "イ", at: 1 });
        createHistoryStore().toggleStar(id);
      }
    }
    render(<QuizClient billingGateEnabled poolIds={ids} mode={mode} initialQuestionId={ids[0]} backHref="/ap" />);
    await shown(1);
    expect(screen.getByRole("button", { name: "前の問題" })).toBeDisabled();
    answer();
    expect(screen.queryByRole("button", { name: "次の問題" })).toBeNull();
    const entries = createHistoryStore().getAllEntries();
    const actions = getLearningActions().filter(a => a.kind === "answer");
    next();
    await screen.findByRole("radiogroup");
    await waitFor(() => expect(grant).toHaveBeenCalledTimes(2));
    previous();
    await screen.findByRole("region", { name: "正解の解説" });
    expect(screen.getAllByRole("radio")[0]).toHaveAttribute("aria-checked", "true");
    expect(screen.getAllByRole("radio")[0]).toBeDisabled();
    expect(location.search).toContain(`question=${ids[0]}`);
    fireEvent.keyDown(document.body, { key: "2" });
    next();
    await screen.findByRole("radiogroup");
    expect(grant).toHaveBeenCalledTimes(2);
    expect(createHistoryStore().getAllEntries()).toEqual(entries);
    expect(getLearningActions().filter(a => a.kind === "answer")).toEqual(actions);
  });

  it.each([false, true])("skips without recording, restores unanswered questions, and shows blanks at completion (gate %s)", async billingGateEnabled => {
    render(<QuizClient poolIds={ids} mode="year" backHref="/ap" billingGateEnabled={billingGateEnabled} />);
    await shown(1); skip(); await shown(2); previous(); await shown(1);
    expect(screen.queryByRole("region", { name: "正解の解説" })).toBeNull();
    expect(createHistoryStore().getAllEntries()).toEqual([]);
    skip(); await shown(2); answer(); next(); await shown(3);
    expect(screen.queryByRole("button", { name: "次の問題" })).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "結果を見る" }));
    expect(screen.getByText("未回答 2問")).toBeInTheDocument();
    expect(createHistoryStore().getAllEntries()).toHaveLength(1);
    if (billingGateEnabled) expect(grant).toHaveBeenCalledTimes(3);
    else expect(vi.mocked(fetch).mock.calls.filter(([url]) => String(url).startsWith("/api/questions/next?"))).toHaveLength(3);
  });

  it("keeps plan/weak batches in their fixed order and completes the batch once", async () => {
    const props = { poolIds: ids, mode: "year" as const, backHref: "/plan", fixedBatch: true, billingGateEnabled: true };
    render(<QuizClient {...props} />);
    await shown(1); answer(); next(); await shown(2); previous();
    await screen.findByRole("region", { name: "正解の解説" });
    next(); await shown(2); skip(); await shown(3);
    fireEvent.click(screen.getByRole("button", { name: "結果を見る" }));
    expect(screen.getByText("未回答 2問")).toBeInTheDocument();
    expect(getLearningActions().filter(a => a.kind === "answer")).toHaveLength(1);
    expect(grant.mock.calls.map(call => call[0])).toEqual(ids);
  });

  it("resumes from the URL and can navigate earlier in the same queue", async () => {
    window.history.replaceState(null, "", `/quiz?mode=year&exam=ap&question=${ids[1]}`);
    const props = { poolIds: ids, mode: "year" as const, backHref: "/ap", billingGateEnabled: true };
    const first = render(<QuizClient {...props} />);
    await shown(2); previous(); await shown(1); skip(); await shown(2);
    first.unmount();
    render(<QuizClient {...props} />);
    await shown(2);
    expect(location.search).toContain(`question=${ids[1]}`);
  });

  it("returns from the daily limit to the cached answer without granting again or losing statistics", async () => {
    grant.mockImplementation(async (id: string) => {
      if (id !== ids[0]) throw new PracticeRequestError("daily_limit", { ...access, kind: "guest", remaining: 0 });
      return { question: questions[0], access };
    });
    render(<QuizClient billingGateEnabled poolIds={ids} mode="year" backHref="/ap" />);
    await shown(1); answer(); next();
    await screen.findByRole("region", { name: "今日の無料10問はここまで" });
    previous();
    await screen.findByRole("region", { name: "正解の解説" });
    expect(grant).toHaveBeenCalledTimes(2);
    expect(screen.getByLabelText(/回答済み 1（/)).toBeInTheDocument();
    expect(createHistoryStore().getAllEntries()).toHaveLength(1);
  });

  it("reports a reviewed answer once even after revisiting it", () => {
    const onReviewed = vi.fn();
    const props = { total: 3, mode: "review", onNext: vi.fn(), onPrevious: vi.fn(), onReviewed };
    const view = render(<QuizPlayer {...props} index={1} question={questions[1]} />);
    answer();
    const at = createHistoryStore().getAllEntries()[0].at;
    expect(onReviewed).toHaveBeenCalledExactlyOnceWith(ids[1], true, at);
    previous();
    view.rerender(<QuizPlayer {...props} index={0} question={questions[0]} />);
    skip();
    view.rerender(<QuizPlayer {...props} index={1} question={questions[1]} />);
    previous();
    expect(onReviewed).toHaveBeenCalledExactlyOnceWith(ids[1], true, at);
  });

  it("restores the submitted numeric value and explanation", () => {
    const props = { total: 2, mode: "year", onNext: vi.fn(), onPrevious: vi.fn() };
    const view = render(<QuizPlayer {...props} index={0} question={nurseNumericQuestion} />);
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "42" } });
    fireEvent.click(screen.getByRole("button", { name: "採点する" }));
    next(); view.rerender(<QuizPlayer {...props} index={1} question={questions[1]} />);
    previous(); view.rerender(<QuizPlayer {...props} index={0} question={nurseNumericQuestion} />);
    expect(screen.getByRole("textbox")).toHaveValue("42");
    expect(screen.getByRole("textbox")).toBeDisabled();
    expect(within(screen.getByRole("region", { name: "正解の解説" })).getByText(/あなた: 42/)).toBeInTheDocument();
  });
});
