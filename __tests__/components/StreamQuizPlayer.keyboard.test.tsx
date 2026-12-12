import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, fireEvent, cleanup, act, screen, within } from "@testing-library/react";

// StreamQuizPlayer uses next/navigation's useRouter; stub it for jsdom.
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn(), back: vi.fn() }),
}));

import { StreamQuizPlayer } from "@/components/quiz/stream/StreamQuizPlayer";
import { createHistoryStore } from "@/lib/storage/history";
import type { Question } from "@/lib/questions/types";

const questions: Question[] = [
  {
    id: "ap-2024a-am-q1",
    exam: "ap",
    session: "am",
    year: 2024,
    season: "autumn",
    qNumber: 1,
    type: "multiple-choice",
    category: "テクノロジ",
    topicTags: [],
    difficulty: 3,
    question: "これはテスト問題です。",
    choices: { ア: "選択肢ア", イ: "選択肢イ", ウ: "選択肢ウ", エ: "選択肢エ" },
    answer: "イ",
    explanation: "正解はイです。",
    hasImage: false,
    sourcePdfUrl: "https://example.com/q.pdf",
    license: "IPA-public",
  },
];

it("keeps an unanswered ordering question on screen for Enter, Space and ArrowRight", () => {
  vi.useFakeTimers();
  try {
    const ordering: Question = { ...questions[0]!, id: "ordering-1", type: "ordering", answer: ["ア", "イ", "ウ", "エ"] };
    render(<StreamQuizPlayer questions={[ordering, { ...questions[0]!, id: "next-question", question: "NEXT_QUESTION" }]} />);
    const body = screen.getByText(ordering.question);
    for (const key of ["Enter", " ", "ArrowRight"]) {
      fireEvent.keyDown(body, { key });
      fireEvent.keyDown(window, { key });
    }
    const slot = screen.getAllByRole("combobox")[0]!;
    for (const key of ["Enter", " ", "ArrowRight", "ArrowDown"]) {
      expect(fireEvent.keyDown(slot, { key })).toBe(true);
    }
    act(() => vi.advanceTimersByTime(300));
    expect(screen.getByText(ordering.question)).toBeInTheDocument();
    expect(screen.queryByText("NEXT_QUESTION")).not.toBeInTheDocument();
    expect(createHistoryStore().getAllEntries()).toHaveLength(0);
  } finally {
    cleanup();
    vi.useRealTimers();
  }
});

beforeEach(() => {
  cleanup();
  window.localStorage.clear();
  createHistoryStore().reset();
});

it("shows a choice image when answering and reviewing a stream question", () => {
  vi.useFakeTimers();
  try {
    const imageUrl = "/images/questions/test/choice2.png";
    const withImage: Question = {
      ...questions[0]!,
      hasImage: true,
      choiceImageUrls: { イ: imageUrl },
    };
    const next = { ...questions[0]!, id: "next-choice-question", question: "次の設問" };
    render(<StreamQuizPlayer questions={[withImage, next]} />);

    const choice = screen.getByRole("button", { name: /選択肢イ/ });
    expect(within(choice).getByRole("img")).toHaveAttribute("src", imageUrl);
    fireEvent.click(choice);
    fireEvent.click(screen.getByRole("button", { name: "次の問題へ" }));
    act(() => vi.advanceTimersByTime(300));
    fireEvent.click(screen.getByRole("button", { name: "直前に解いた問題に戻る" }));

    const review = screen.getByRole("dialog", { name: "直前に解いた問題の復習" });
    expect(within(review).getByRole("img")).toHaveAttribute("src", imageUrl);
  } finally {
    cleanup();
    vi.useRealTimers();
  }
});

it.each([true, false])("grades stream numeric answers and records the actual result (%s)", correct => {
  const numeric: Question = { ...questions[0]!, id: "energy-numeric-stream", exam: "energy-kanri", type: "numeric", choices: undefined,
    answer: "12.3", numericAnswer: { format: "decimal", precision: 1, unit: "kW" } };
  render(<StreamQuizPlayer questions={[numeric]} />);
  fireEvent.change(screen.getByRole("textbox"), { target: { value: correct ? "12.3" : "0.1" } });
  fireEvent.click(screen.getByRole("button", { name: "採点する" }));
  expect(screen.getByText("正解: 12.3 kW")).toBeInTheDocument();
  expect(createHistoryStore().getAllEntries()).toMatchObject([{ id: numeric.id, selected: correct ? "12.3" : "0.1", correct }]);
  expect(screen.getByRole("button", { name: "次の問題へ" })).toBeInTheDocument();
});

// The stream player's number-key handler must not hijack Ctrl/Cmd+1–4
// (browser tab switching). Selections are recorded to history, so absence of a
// recorded entry proves the choice was not selected.
describe("StreamQuizPlayer — keyboard does not hijack browser shortcuts", () => {
  it("keeps the full explanation while reading and ignores rapid duplicate next actions", () => {
    vi.useFakeTimers();
    try {
      render(<StreamQuizPlayer questions={[...questions, { ...questions[0]!, id: "q2", question: "次の設問" }, { ...questions[0]!, id: "q3", question: "飛ばしてはいけない設問" }]} />);
      fireEvent.keyDown(window, { key: "2" });
      act(() => vi.advanceTimersByTime(10_000));
      expect(screen.getByText("これはテスト問題です。")).toBeInTheDocument();
      fireEvent.keyDown(window, { key: "ArrowDown" });
      fireEvent.keyDown(window, { key: " " });
      act(() => vi.advanceTimersByTime(500));
      expect(screen.getByText("これはテスト問題です。")).toBeInTheDocument();
      const next = screen.getByRole("button", { name: "次の問題へ" });
      fireEvent.click(next);
      fireEvent.click(next);
      act(() => vi.advanceTimersByTime(300));
      expect(screen.getByText("次の設問")).toBeInTheDocument();
      expect(screen.queryByText("飛ばしてはいけない設問")).not.toBeInTheDocument();
    } finally {
      cleanup();
      vi.useRealTimers();
    }
  });
  it("records either official answer as correct", () => {
    render(<StreamQuizPlayer questions={[{ ...questions[0]!, answer: ["ア", "イ"] }]} />);
    fireEvent.keyDown(window, { key: "2" });
    expect(createHistoryStore().getAllEntries()[0]?.correct).toBe(true);
  });

  it("can answer the tenth choice", () => {
    render(<StreamQuizPlayer questions={[{ ...questions[0]!, answer: "コ", choices: { ...questions[0]!.choices!, オ: "五", カ: "六", キ: "七", ク: "八", ケ: "九", コ: "十" } }]} />);
    fireEvent.keyDown(window, { key: "0" });
    expect(createHistoryStore().getAllEntries()[0]?.correct).toBe(true);
  });
  it("Ctrl+1 does not select a choice (tab-switch stays intact)", () => {
    render(<StreamQuizPlayer questions={questions} />);
    fireEvent.keyDown(window, { key: "1", ctrlKey: true });
    fireEvent.keyDown(window, { key: "2", metaKey: true });
    expect(createHistoryStore().getAllEntries()).toHaveLength(0);
  });

  it("plain number key still selects a choice (shortcut preserved)", () => {
    render(<StreamQuizPlayer questions={questions} />);
    fireEvent.keyDown(window, { key: "1" });
    expect(createHistoryStore().getAllEntries()).toHaveLength(1);
  });
});
