import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, fireEvent, createEvent, cleanup, screen } from "@testing-library/react";

// QuizPlayer uses next/navigation's useRouter; stub it so it renders in jsdom.
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn(), back: vi.fn() }),
}));

import { QuizPlayer } from "@/components/quiz/QuizPlayer";
import { createHistoryStore } from "@/lib/storage/history";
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

describe("QuizPlayer — horizontal scrolling in the question", () => {
  function renderQuestion(extra: Partial<Pick<Question, "explanation" | "questionNotice">> = {}) {
    const onNext = vi.fn();
    const onPrevious = vi.fn();
    const text = "問題本文\n項目 | 値\n--- | ---\n名前 | **セル内**\n\n~~~\nprint(value)\n~~~";
    render(
      <QuizPlayer question={{ ...question, question: text, ...extra }} mode="year" index={1} total={3}
        onNext={onNext} onPrevious={onPrevious} />,
    );
    return { onNext, onPrevious, paragraph: screen.getByText("問題本文") };
  }

  const right = { clientX: 240, clientY: 100 };
  const left = { clientX: 60, clientY: 100 };

  function swipe(target: HTMLElement, from: typeof right, to: typeof right) {
    expect(fireEvent.touchStart(target, { touches: [from] })).toBe(true);
    expect(fireEvent.touchMove(target, { touches: [to] })).toBe(true);
    return fireEvent.touchEnd(target, { touches: [], changedTouches: [to] });
  }

  function mockOverflow(frame: HTMLElement, clientWidth = () => 280) {
    Object.defineProperties(frame, {
      clientWidth: { get: clientWidth },
      scrollWidth: { value: 560 },
    });
  }

  it.each([
    ["セル内", "table"],
    ["print(value)", "code"],
  ])("checks overflow at each touch starting on %s", (text, content) => {
    const { onNext, onPrevious } = renderQuestion();
    const child = screen.getByText(text);
    const frame = child.closest(content)!.parentElement!;
    expect(frame).toHaveAttribute("data-question-scroll-x");
    // jsdom has no layout. Resize the same frame without a React render.
    let width = 280;
    mockOverflow(frame, () => width);

    for (const edge of [0, 280]) {
      frame.scrollLeft = edge;
      // Uncancelled events leave native scrolling available in both directions.
      expect(swipe(child, right, left)).toBe(true);
      expect(swipe(child, left, right)).toBe(true);
    }
    expect(onNext).not.toHaveBeenCalled();
    expect(onPrevious).not.toHaveBeenCalled();

    width = 560;
    swipe(child, right, left);
    swipe(child, left, right);
    expect(onNext).toHaveBeenCalledTimes(1);
    expect(onPrevious).toHaveBeenCalledTimes(1);
  });

  it.each([
    ["table", "セル内", "解説のセル"],
    ["code", "print(value)", "print(result)"],
  ])("after answering, only the question's overflowing %s blocks navigation", (content, bodyText, explanationText) => {
    const { onNext, onPrevious } = renderQuestion({
      explanation: "項目 | 値\n--- | ---\n結果 | **解説のセル**\n\n~~~\nprint(result)\n~~~",
    });
    fireEvent.keyDown(window, { key: "2" });
    const body = screen.getByText(bodyText);
    const explanation = screen.getByText(explanationText);
    expect(explanation).toBeVisible();
    for (const child of [body, explanation]) {
      mockOverflow(child.closest(content)!.parentElement!);
    }

    expect(swipe(body, right, left)).toBe(true);
    expect(swipe(body, left, right)).toBe(true);
    expect(onNext).not.toHaveBeenCalled();
    expect(onPrevious).not.toHaveBeenCalled();

    swipe(explanation, right, left);
    swipe(explanation, left, right);
    expect(onNext).toHaveBeenCalledTimes(1);
    expect(onPrevious).toHaveBeenCalledTimes(1);
  });

  it("keeps swipes on a wide code block in a notice outside the question text", () => {
    const { onNext, onPrevious } = renderQuestion({ questionNotice: "~~~\nnotice()\n~~~" });
    const code = screen.getByText("notice()");
    mockOverflow(code.closest("pre")!);
    swipe(code, right, left);
    swipe(code, left, right);
    expect(onNext).toHaveBeenCalledTimes(1);
    expect(onPrevious).toHaveBeenCalledTimes(1);
  });

  it("leaves a pinch starting inside an overflowing frame to the browser", () => {
    const { onNext, onPrevious } = renderQuestion();
    const code = screen.getByText("print(value)");
    mockOverflow(code.closest("pre")!);
    expect(fireEvent.touchStart(code, { touches: [right] })).toBe(true);
    expect(fireEvent.touchStart(code, { touches: [right, left] })).toBe(true);
    const moved = { ...right, clientX: 160 };
    expect(fireEvent.touchMove(code, { touches: [moved, left] })).toBe(true);
    expect(fireEvent.touchEnd(code, { touches: [moved], changedTouches: [left] })).toBe(true);
    expect(fireEvent.touchEnd(code, { touches: [], changedTouches: [moved] })).toBe(true);
    expect(onNext).not.toHaveBeenCalled();
    expect(onPrevious).not.toHaveBeenCalled();
  });

  it("keeps both swipe directions on ordinary text even if it overflows", () => {
    const { paragraph, onNext, onPrevious } = renderQuestion();
    mockOverflow(paragraph);
    swipe(paragraph, right, left);
    swipe(paragraph, left, right);
    expect(onNext).toHaveBeenCalledTimes(1);
    expect(onPrevious).toHaveBeenCalledTimes(1);
  });

  it.each(["cancel", "vertical", "pinch"])("discards a pending swipe after %s", (gesture) => {
    const { paragraph, onNext, onPrevious } = renderQuestion();
    fireEvent.touchStart(paragraph, { touches: [right] });
    if (gesture === "cancel") {
      fireEvent.touchCancel(paragraph);
    } else if (gesture === "vertical") {
      fireEvent.touchMove(paragraph, { touches: [{ ...right, clientY: 160 }] });
    } else {
      const touches = [right, left];
      expect(fireEvent.touchStart(paragraph, { touches })).toBe(true);
      expect(fireEvent.touchMove(paragraph, { touches })).toBe(true);
    }
    expect(fireEvent.touchEnd(paragraph, { touches: [], changedTouches: [left] })).toBe(true);
    expect(onNext).not.toHaveBeenCalled();
    expect(onPrevious).not.toHaveBeenCalled();
  });
});

// A left-swipe after revealing advances to the next question. The browser fires
// a synthetic click after touchend; if it is not suppressed, that click lands on
// the next question's (now-enabled) choice and selects an answer the user never
// intended. The handler must call preventDefault() on a real swipe — and must
// NOT consume plain taps (those still need to select a choice).
describe("QuizPlayer — swipe suppresses the synthetic click", () => {
  function revealAndGetMain() {
    const { container } = render(
      <QuizPlayer question={question} index={0} total={10} mode="random" onNext={onNext} />,
    );
    // Reveal the explanation (so the swipe-to-next handler becomes active).
    fireEvent.keyDown(window, { key: "1" });
    const main = container.querySelector("main")!;
    expect(main).toBeTruthy();
    return main;
  }

  let onNext: ReturnType<typeof vi.fn<() => void>>;
  beforeEach(() => {
    onNext = vi.fn();
  });

  it("left-swipe advances AND calls preventDefault (synthetic click killed)", () => {
    const main = revealAndGetMain();
    fireEvent.touchStart(main, { touches: [{ clientX: 240, clientY: 100 }] });
    const touchEnd = createEvent.touchEnd(main, {
      changedTouches: [{ clientX: 60, clientY: 108 }],
    });
    const preventDefault = vi.spyOn(touchEnd, "preventDefault");
    fireEvent(main, touchEnd);

    expect(onNext).toHaveBeenCalledTimes(1);
    expect(preventDefault).toHaveBeenCalled();
  });

  it("a plain tap (no horizontal travel) neither advances nor preventDefaults", () => {
    const main = revealAndGetMain();
    fireEvent.touchStart(main, { touches: [{ clientX: 200, clientY: 100 }] });
    const touchEnd = createEvent.touchEnd(main, {
      changedTouches: [{ clientX: 204, clientY: 101 }],
    });
    const preventDefault = vi.spyOn(touchEnd, "preventDefault");
    fireEvent(main, touchEnd);

    expect(onNext).not.toHaveBeenCalled();
    expect(preventDefault).not.toHaveBeenCalled();
  });

  it("moves both directions before answering and never swipes past the last question", () => {
    const previous = vi.fn();
    const props = { question, mode: "year", total: 3, onNext, onPrevious: previous };
    const view = render(<QuizPlayer {...props} index={1} />);
    const main = view.container.querySelector("main")!;
    fireEvent.touchStart(main, { touches: [{ clientX: 240, clientY: 100 }] });
    fireEvent.touchEnd(main, { touches: [], changedTouches: [{ clientX: 60, clientY: 108 }] });
    expect(onNext).toHaveBeenCalledTimes(1);
    fireEvent.touchStart(main, { touches: [{ clientX: 60, clientY: 100 }] });
    fireEvent.touchEnd(main, { touches: [], changedTouches: [{ clientX: 240, clientY: 108 }] });
    expect(previous).toHaveBeenCalledTimes(1);
    view.rerender(<QuizPlayer {...props} index={2} />);
    fireEvent.touchStart(main, { touches: [{ clientX: 240, clientY: 100 }] });
    fireEvent.touchEnd(main, { touches: [], changedTouches: [{ clientX: 60, clientY: 108 }] });
    expect(onNext).toHaveBeenCalledTimes(1);
  });

  it("ignores gestures from a choice and cancels after vertical scrolling", () => {
    const view = render(<QuizPlayer question={question} mode="year" index={0} total={3} onNext={onNext} onPrevious={vi.fn()} />);
    const radio = screen.getAllByRole("radio")[0];
    fireEvent.touchStart(radio, { touches: [{ clientX: 240, clientY: 100 }] });
    fireEvent.touchEnd(radio, { touches: [], changedTouches: [{ clientX: 60, clientY: 108 }] });
    const main = view.container.querySelector("main")!;
    fireEvent.touchStart(main, { touches: [{ clientX: 240, clientY: 100 }] });
    fireEvent.touchMove(main, { touches: [{ clientX: 200, clientY: 160 }] });
    fireEvent.touchEnd(main, { touches: [], changedTouches: [{ clientX: 60, clientY: 108 }] });
    expect(onNext).not.toHaveBeenCalled();
  });

  it("suppresses the follow-up click even with passive touch listeners", () => {
    render(<QuizPlayer question={question} mode="year" index={0} total={3} onNext={onNext} onPrevious={vi.fn()} />);
    const main = screen.getByRole("main", { name: "問題と解説" });
    fireEvent.touchStart(main, { touches: [{ clientX: 240, clientY: 100 }] });
    fireEvent.touchEnd(main, { touches: [], changedTouches: [{ clientX: 60, clientY: 108 }] });
    fireEvent.click(screen.getAllByRole("radio")[0]);
    expect(createHistoryStore().getAllEntries()).toHaveLength(0);
    expect(onNext).toHaveBeenCalledTimes(1);
  });
});
