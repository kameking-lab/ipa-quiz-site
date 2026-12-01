import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { MockExamRunner } from "@/app/mock-exam/MockExamRunner";
import { getMockConfig } from "@/lib/mock-exam/config";
import { getMockExamHistory } from "@/lib/mock-exam/storage";
import { getMockScores } from "@/lib/learning/mock-scores";
import { createHistoryStore } from "@/lib/storage/history";
import { getCards } from "@/lib/learning/spaced-repetition";
import { LS_KEYS } from "@/lib/storage/keys";
import type { SlimMockQuestion } from "@/lib/mock-exam/types";

vi.mock("@/lib/gamification/economy", () => ({ addXp: vi.fn(), addGold: vi.fn() }));
vi.mock("@/lib/gamification/achievements", () => ({ evaluateAchievementsAfterMock: vi.fn() }));
const questions: SlimMockQuestion[] = [
  { id: "ap-progress-q1", question: "DNSの用途は？", choices: { ア: "名前解決", イ: "送信" }, answer: "ア", category: "ネットワーク" },
  { id: "ap-progress-q2", question: "主キーの性質は？", choices: { ア: "一意", イ: "重複可" }, answer: "ア", category: "データベース" },
];
beforeEach(() => { localStorage.clear(); vi.useFakeTimers(); vi.setSystemTime(new Date("2026-11-04T14:00:00Z")); });
afterEach(() => { cleanup(); vi.useRealTimers(); vi.unstubAllGlobals(); });

describe("mock submission → progress, review and score history", () => {
  it("moves back and forward with answers intact, and grades only on submission", () => {
    vi.stubGlobal("confirm", () => true);
    render(<MockExamRunner questions={questions} config={getMockConfig("ap")} onFinish={vi.fn()} />);
    expect(screen.getByRole("button", { name: "前の問題" })).toBeDisabled();
    fireEvent.click(screen.getByRole("button", { name: "ア 名前解決" }));
    fireEvent.click(screen.getByRole("button", { name: "次の問題" }));
    fireEvent.click(screen.getByRole("button", { name: "前の問題" }));
    expect(screen.getByRole("button", { name: "ア 名前解決" })).toHaveAttribute("aria-pressed", "true");
    expect(createHistoryStore().getAllEntries()).toHaveLength(0);
    expect(getMockExamHistory()).toHaveLength(0);
    fireEvent.click(screen.getByRole("button", { name: "次の問題" }));
    fireEvent.click(screen.getByRole("button", { name: "提出する" }));
    expect(getMockExamHistory()[0]).toMatchObject({ answered: 1, correct: 1, totalQuestions: 2 });
    expect(createHistoryStore().getAllEntries()).toHaveLength(2);
  });
  it("submits on the original deadline even while answers keep changing", async () => {
    render(<MockExamRunner questions={questions} config={{ ...getMockConfig("ap"), minutes: 2 / 60 }} onFinish={vi.fn()} />);
    for (let i = 0; i < 4; i++) {
      await act(async () => { await vi.advanceTimersByTimeAsync(400); });
      fireEvent.click(screen.getByRole("button", { name: i % 2 ? "イ 送信" : "ア 名前解決" }));
    }
    await act(async () => { await vi.advanceTimersByTimeAsync(500); });
    expect(getMockExamHistory()).toHaveLength(1);
    expect(getMockExamHistory()[0]).toMatchObject({ answered: 1, correct: 0, timeUsedSec: 2 });
  });
  it("rejects an answer after expiry before the next timer tick", () => {
    render(<MockExamRunner questions={questions} config={{ ...getMockConfig("ap"), minutes: 1 / 60 }} onFinish={vi.fn()} />);
    vi.setSystemTime(new Date("2026-11-04T14:00:02Z"));
    fireEvent.click(screen.getByRole("button", { name: "ア 名前解決" }));
    expect(getMockExamHistory()[0]).toMatchObject({ answered: 0, correct: 0 });
  });
  it("auto-submits the latest answer once and records blanks as misses", async () => {
    render(<MockExamRunner questions={questions} config={{ ...getMockConfig("ap"), minutes: 1 / 60 }} onFinish={vi.fn()} />);
    fireEvent.click(screen.getByRole("button", { name: "ア 名前解決" }));
    await act(async () => { await vi.advanceTimersByTimeAsync(1100); });
    const result = getMockExamHistory()[0];
    expect(result).toMatchObject({ answered: 1, correct: 1, scorePct: 50, wrongQuestionIds: [questions[1].id] });
    expect(createHistoryStore().getAllEntries()).toEqual([
      expect.objectContaining({ id: questions[0].id, correct: true, selected: "ア" }),
      expect.objectContaining({ id: questions[1].id, correct: false, selected: "" }),
    ]);
    expect(getCards()).toEqual([]);
    expect(getMockScores()).toEqual([expect.objectContaining({ id: result.id, score: 1, total: 2 })]);
    expect(screen.getByRole("link", { name: "今回の間違い・未回答を復習" }).getAttribute("href")).toContain(`mock=${result.id}`);
    await act(async () => { await vi.advanceTimersByTimeAsync(3000); });
    expect(getMockExamHistory()).toHaveLength(1);
    expect(createHistoryStore().getAllEntries()).toHaveLength(2);
  });
  it("respects history-off while preserving existing history and saving the mock result", () => {
    const history = createHistoryStore();
    history.record({ id: "old-answer", selected: "ア", correct: true, at: 1 });
    const before = localStorage.getItem(LS_KEYS.history);
    localStorage.setItem(LS_KEYS.settings, JSON.stringify({ recordHistory: false }));
    vi.stubGlobal("confirm", () => true);
    render(<MockExamRunner questions={questions} config={getMockConfig("ap")} onFinish={vi.fn()} />);
    fireEvent.click(screen.getByRole("button", { name: "次の問題" }));
    fireEvent.click(screen.getByRole("button", { name: "提出する" }));
    expect(getMockExamHistory()).toHaveLength(1);
    expect(localStorage.getItem(LS_KEYS.history)).toBe(before);
  });
});
