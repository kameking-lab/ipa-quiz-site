import { describe, it, expect, beforeEach, vi } from "vitest";
import { act, render, fireEvent, cleanup, screen, waitFor, within } from "@testing-library/react";

// QuizPlayer uses next/navigation's useRouter; stub it so it renders in jsdom.
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn(), back: vi.fn() }),
}));
vi.mock("@/components/motivation/FireworksBurst", () => ({ FireworksBurst: () => <div data-testid="quiz-burst" /> }));

import { KeyboardShortcutsHelp } from "@/components/KeyboardShortcutsHelp";
import { QuizPlayer } from "@/components/quiz/QuizPlayer";
import { createHistoryStore } from "@/lib/storage/history";
import { LS_KEYS } from "@/lib/storage/keys";
import { QUESTIONS as KIKAI_HOZEN_DENKI1_QUESTIONS } from "@/data/questions/kikai-hozen-denki1";
import type { Question } from "@/lib/questions/types";

const question: Question = {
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
};

beforeEach(() => {
  cleanup();
  window.localStorage.clear();
  createHistoryStore().reset();
});

// The global keydown handler must not hijack browser/OS shortcuts. "r" toggles
// the star, so Ctrl/Cmd+R (reload) must NOT touch the star, while plain "r" does.
describe("QuizPlayer — keyboard does not hijack browser shortcuts", () => {
  it("shows the official circle answer for a mixed-format mechanical-maintenance paper", () => {
    const mixedQuestion = KIKAI_HOZEN_DENKI1_QUESTIONS.find(q => q.officialAnswerNumber === "○" && Object.keys(q.choices ?? {}).length === 2)!;
    render(<QuizPlayer question={mixedQuestion} index={0} total={50} mode="random" onNext={() => {}} />);
    fireEvent.keyDown(window, { key: "2" });
    expect(screen.getByText(/不正解です。正解は ○ です/)).toBeTruthy();
  });
  it("accepts the second official key and records a correct answer", () => {
    render(<QuizPlayer question={{ ...question, answer: ["ア", "イ"] }} index={0} total={10} mode="random" onNext={() => {}} />);
    fireEvent.keyDown(window, { key: "2" });
    expect(createHistoryStore().getAllEntries()[0]?.correct).toBe(true);
  });

  it("supports the tenth choice with the 0 shortcut", () => {
    render(<QuizPlayer question={{ ...question, answer: "コ", choices: { ...question.choices!, オ: "五", カ: "六", キ: "七", ク: "八", ケ: "九", コ: "十" } }} index={0} total={10} mode="random" onNext={() => {}} />);
    fireEvent.keyDown(window, { key: "0" });
    expect(createHistoryStore().getAllEntries()[0]?.correct).toBe(true);
  });
  it("Ctrl+R does not toggle the star (reload stays intact)", () => {
    render(<QuizPlayer question={question} index={0} total={10} mode="random" onNext={() => {}} />);
    // A single Ctrl+R must leave the star untouched (without the guard it would
    // toggle it on — two events would cancel out and hide the bug, so use one).
    fireEvent.keyDown(window, { key: "r", ctrlKey: true });
    expect(createHistoryStore().isStarred(question.id)).toBe(false);
  });

  it("Cmd+R does not toggle the star (mac reload stays intact)", () => {
    render(<QuizPlayer question={question} index={0} total={10} mode="random" onNext={() => {}} />);
    fireEvent.keyDown(window, { key: "r", metaKey: true });
    expect(createHistoryStore().isStarred(question.id)).toBe(false);
  });

  it("plain 'r' leaves saved stars unchanged", () => {
    render(<QuizPlayer question={question} index={0} total={10} mode="random" onNext={() => {}} />);
    fireEvent.keyDown(window, { key: "r" });
    expect(createHistoryStore().isStarred(question.id)).toBe(false);
  });

  it("Ctrl+1 does not select a choice (browser tab-switch stays intact)", () => {
    render(<QuizPlayer question={question} index={0} total={10} mode="random" onNext={() => {}} />);
    fireEvent.keyDown(window, { key: "1", ctrlKey: true });
    expect(createHistoryStore().getAllEntries()).toHaveLength(0);
  });
});

describe("QuizPlayer — keyboard navigation after answering", () => {
  async function answerAndWaitForFocus(total = 2) {
    sessionStorage.clear();
    const onNext = vi.fn();
    const onFinish = vi.fn();
    render(<QuizPlayer question={question} index={0} total={total} mode="random" onNext={onNext} onFinish={onFinish} />);
    fireEvent.click(screen.getAllByRole("radio")[1]);
    const result = screen.getByLabelText("解答結果");
    await waitFor(() => expect(result).toHaveFocus());
    return { result, onNext, onFinish };
  }

  it.each(["Enter", "ArrowRight"])("advances once from the auto-focused result with %s", async (key) => {
    const { result, onNext, onFinish } = await answerAndWaitForFocus();
    const announcement = screen.getByText("正解です。解説が表示されました。");
    expect(announcement).toHaveAttribute("role", "status");
    expect(announcement).toHaveAttribute("aria-live", "polite");
    expect(fireEvent.keyDown(result, { key })).toBe(false);
    fireEvent.keyDown(result, { key, repeat: true });
    expect(onNext).toHaveBeenCalledTimes(1);
    expect(onFinish).not.toHaveBeenCalled();
    expect(createHistoryStore().getAllEntries()).toHaveLength(1);
  });

  it.each(["Enter", "ArrowRight"])("opens the final score once with %s", async (key) => {
    const { result, onNext, onFinish } = await answerAndWaitForFocus(1);
    fireEvent.keyDown(result, { key });
    expect(screen.getByRole("heading", { name: "1問中1問正解" })).toHaveFocus();
    fireEvent.keyDown(document.body, { key, repeat: true });
    expect(onFinish).toHaveBeenCalledTimes(1);
    expect(onNext).not.toHaveBeenCalled();
  });

  it.each(["Enter", "ArrowRight"])("ignores held, composing and modified %s", async (key) => {
    const { result, onNext } = await answerAndWaitForFocus();
    for (const options of [
      { repeat: true }, { isComposing: true }, { keyCode: 229 },
      { shiftKey: true }, { ctrlKey: true }, { altKey: true }, { metaKey: true },
    ]) {
      expect(fireEvent.keyDown(result, { key, ...options })).toBe(true);
    }
    expect(onNext).not.toHaveBeenCalled();
  });

  it("leaves Space alone on the result and preserves the page shortcut", async () => {
    const { result, onNext } = await answerAndWaitForFocus();
    expect(fireEvent.keyDown(result, { key: " " })).toBe(true);
    expect(onNext).not.toHaveBeenCalled();
    expect(fireEvent.keyDown(document.body, { key: " " })).toBe(false);
    expect(onNext).toHaveBeenCalledTimes(1);
  });

  it("leaves keys on result descendants to the focused element", async () => {
    const { result, onNext } = await answerAndWaitForFocus();
    const button = within(result).getByRole("button", { name: "次の問題へ" });
    const link = document.createElement("a");
    link.href = "#source";
    const input = document.createElement("input");
    const child = document.createElement("span");
    child.tabIndex = -1;
    result.append(link, input, child);
    for (const target of [button, link, input, child]) {
      target.focus();
      expect(target).toHaveFocus();
      for (const key of ["Enter", "ArrowRight", " "]) {
        expect(fireEvent.keyDown(target, { key })).toBe(true);
      }
    }
    expect(onNext).not.toHaveBeenCalled();
  });

  it.each([
    ["Enter", "before"], ["ArrowRight", "before"],
    ["Enter", "after"], ["ArrowRight", "after"],
  ])("resumes %s after one Escape when shared help loads %s the player", async (key, order) => {
    if (order === "before") render(<KeyboardShortcutsHelp />);
    const { result, onNext } = await answerAndWaitForFocus();
    if (order === "after") render(<KeyboardShortcutsHelp />);
    fireEvent.keyDown(result, { key: "?", shiftKey: true });
    expect(result).toHaveFocus();
    fireEvent.keyDown(result, { key });
    expect(onNext).not.toHaveBeenCalled();

    const dialog = screen.getByRole("dialog", { name: "キーボードショートカット一覧" });
    const close = within(dialog).getByRole("button", { name: "閉じる" });
    await waitFor(() => expect(close).toHaveFocus());
    expect(screen.getByRole("dialog")).toBe(dialog);
    fireEvent.keyDown(close, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    expect(result).toHaveFocus();
    fireEvent.keyDown(result, { key });
    expect(onNext).toHaveBeenCalledTimes(1);
  });

  it("pauses navigation while a dialog is open even if focus stays on the result", async () => {
    const { result, onNext } = await answerAndWaitForFocus();
    fireEvent.keyDown(result, { key: "?", shiftKey: true });
    expect(await screen.findByRole("dialog")).toBeInTheDocument();
    expect(result).toHaveFocus();
    fireEvent.keyDown(result, { key: "Enter" });
    fireEvent.keyDown(document.body, { key: "ArrowRight" });
    fireEvent.keyDown(result, { key: "Escape" });
    expect(screen.queryByRole("dialog")).toBeNull();
    const dialog = document.createElement("dialog");
    result.after(dialog);
    dialog.open = true;
    fireEvent.keyDown(result, { key: "ArrowRight" });
    expect(onNext).not.toHaveBeenCalled();
    dialog.open = false;
    fireEvent.keyDown(result, { key: "ArrowRight" });
    expect(onNext).toHaveBeenCalledTimes(1);
  });
});

it("does not advance after a revealed answer when a focused action receives Enter", () => {
  const onNext = vi.fn();
  const { getByText } = render(<QuizPlayer question={question} index={0} total={10} mode="random" onNext={onNext} />);
  fireEvent.keyDown(window, { key: "1" });
  const action = getByText("AIに質問");
  expect(createHistoryStore().getAllEntries()).toHaveLength(1);
  action.focus();
  expect(action).toHaveFocus();
  fireEvent.keyDown(action, { key: "Enter" });
  expect(onNext).not.toHaveBeenCalled();
});
it("preserves number shortcuts while an answer choice is focused", () => {
  const { getAllByRole } = render(<QuizPlayer question={question} index={0} total={10} mode="random" onNext={() => {}} />);
  const choice = getAllByRole("radio")[0]!;
  choice.focus();
  fireEvent.keyDown(choice, { key: "2" });
  expect(createHistoryStore().getAllEntries()[0]?.correct).toBe(true);
});

it.each([false, true])("uses the device's reduced-motion preference (%s) and ignores the retired settings", async (reduced) => {
  const query = "(prefers-reduced-motion: reduce)";
  const media = window.matchMedia(query);
  vi.mocked(window.matchMedia).mockReturnValue({ ...media, matches: reduced });
  localStorage.setItem(LS_KEYS.motivation, JSON.stringify({ soundEnabled: true, reduceMotion: !reduced }));
  const audioContext = vi.fn();
  vi.stubGlobal("AudioContext", audioContext);
  try {
    const questions = [0, 1, 2].map(index => ({ ...question, id: `ap-quiz-motion-${index}` }));
    const props = { total: 3, mode: "random", onNext: vi.fn() };
    const { rerender } = render(<QuizPlayer {...props} question={questions[0]} index={0} />);
    for (const [index, current] of questions.entries()) {
      rerender(<QuizPlayer {...props} question={current} index={index} />);
      fireEvent.keyDown(window, { key: "2" });
    }
    await act(async () => {});
    expect(window.matchMedia).toHaveBeenCalledWith(query);
    if (reduced) expect(screen.queryByTestId("quiz-burst")).toBeNull();
    else expect(await screen.findByTestId("quiz-burst")).toBeInTheDocument();
    expect(audioContext).not.toHaveBeenCalled();
  } finally {
    vi.unstubAllGlobals();
  }
});
