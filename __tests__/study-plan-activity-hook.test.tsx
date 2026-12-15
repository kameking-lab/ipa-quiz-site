import { act, cleanup, fireEvent, render, renderHook, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { StrictMode, useLayoutEffect, useRef, useState } from "react";
import type { Question } from "@/lib/questions/types";
import { useQuestionActivity } from "@/lib/study-plan/use-question-activity";
import { getLearningActions } from "@/lib/study-plan/pace-storage";
import { dailyLearningPoints } from "@/lib/study-plan/activity";
import { LS_KEYS } from "@/lib/storage/keys";

const question = { id: "ap-2026-test", exam: "ap", type: "multiple-choice" } as Question;
function Harness() {
  const [revealed, reveal] = useState(false);
  const { recordAnswer, recordExplanation, endRef } = useQuestionActivity(question, revealed);
  return <><button onClick={() => { recordAnswer(true); reveal(true); }}>解答</button>
    {revealed && <span ref={endRef} />}
    <button onClick={recordExplanation}>次へ</button></>;
}
let now: number;
let observerCallback: IntersectionObserverCallback;
beforeEach(() => {
  localStorage.clear(); now = 0;
  vi.spyOn(performance, "now").mockImplementation(() => now);
  vi.spyOn(document, "hasFocus").mockReturnValue(true);
  vi.stubGlobal("IntersectionObserver", class {
    constructor(callback: IntersectionObserverCallback) { observerCallback = callback; }
    observe() {} disconnect() {}
  });
  Object.defineProperty(document, "visibilityState", { configurable: true, value: "visible" });
});
afterEach(() => { cleanup(); vi.restoreAllMocks(); vi.unstubAllGlobals(); });
describe("existing quiz instrumentation", () => {
  it("records an answer before the activity effect and keeps it when the effect starts", () => {
    function ImmediateAnswer({ id }: { id: string }) {
      const { recordAnswer } = useQuestionActivity({ ...question, id }, false, true);
      useLayoutEffect(() => {
        recordAnswer(true);
      }, [recordAnswer]);
      return <button onClick={() => recordAnswer(false)}>answer again</button>;
    }
    const view = render(<StrictMode><ImmediateAnswer id={question.id} /></StrictMode>);
    view.rerender(<StrictMode><ImmediateAnswer id="another-question" /></StrictMode>);
    fireEvent.click(screen.getByText("answer again"));
    expect(getLearningActions()).toHaveLength(2);
    expect(getLearningActions()).toEqual(expect.arrayContaining([
      expect.objectContaining({ questionId: question.id, correct: true, activeMs: 0 }),
      expect.objectContaining({ questionId: "another-question", correct: true, activeMs: 0 }),
    ]));
  });

  it("records one answer when a learner can respond before passive effects run", () => {
    function ImmediateAnswer({ id }: { id: string }) {
      const { recordAnswer } = useQuestionActivity({ ...question, id }, false);
      const button = useRef<HTMLButtonElement>(null);
      useLayoutEffect(() => {
        button.current?.click();
        button.current?.click();
      }, [id]);
      return <button ref={button} onClick={() => recordAnswer(true)}>解答</button>;
    }
    const view = render(<ImmediateAnswer id={question.id} />);
    view.rerender(<ImmediateAnswer id="next-question" />);
    expect(getLearningActions()).toMatchObject([
      { questionId: question.id, kind: "answer", correct: true },
      { questionId: "next-question", kind: "answer", correct: true },
    ]);
  });

  it("retains the attempt across navigation and excludes time on another question", () => {
    const hook = renderHook(({ id }) => useQuestionActivity({ ...question, id }, false, true), { initialProps: { id: question.id } });
    now = 3000;
    hook.rerender({ id: "another-question" });
    now = 100000;
    hook.rerender({ id: question.id });
    now += 2000;
    act(() => hook.result.current.recordAnswer(true));
    expect(getLearningActions()).toMatchObject([{ questionId: question.id, activeMs: 5000 }]);
    hook.rerender({ id: "another-question" });
    hook.rerender({ id: question.id });
    act(() => hook.result.current.recordAnswer(true));
    expect(getLearningActions()).toHaveLength(1);
  });
  it("resumes explanation reading on return and records it only once", () => {
    function Returning({ id, revealed }: { id: string; revealed: boolean }) {
      const { recordAnswer, recordExplanation, endRef } = useQuestionActivity({ ...question, id }, revealed, true);
      return <><button onClick={() => recordAnswer(true)}>answer</button><span ref={endRef} /><button onClick={recordExplanation}>leave</button></>;
    }
    const view = render(<Returning id={question.id} revealed={false} />);
    now = 6000; fireEvent.click(screen.getByText("answer"));
    view.rerender(<Returning id={question.id} revealed />);
    now += 2000;
    view.rerender(<Returning id="another-question" revealed={false} />);
    now += 100000;
    view.rerender(<Returning id={question.id} revealed />);
    act(() => observerCallback([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver));
    fireEvent.click(screen.getByText("leave"));
    expect(getLearningActions().filter(a => a.kind === "explanation-read")).toHaveLength(0);
    now += 3000; fireEvent.click(screen.getByText("leave"));
    view.rerender(<Returning id="another-question" revealed={false} />);
    view.rerender(<Returning id={question.id} revealed />);
    act(() => observerCallback([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver));
    now += 6000; fireEvent.click(screen.getByText("leave"));
    expect(getLearningActions().filter(a => a.kind === "explanation-read")).toHaveLength(1);
  });
  it("does not award idle minutes and records an answer exactly once", () => {
    render(<Harness />); now = 3_600_000;
    expect(getLearningActions()).toEqual([]);
    fireEvent.click(screen.getByText("解答")); fireEvent.click(screen.getByText("解答"));
    expect(getLearningActions()).toHaveLength(1);
    expect(dailyLearningPoints(getLearningActions())[0].minutes).toBe(3);
  });
  it("excludes hidden time and sub-five-second answers", () => {
    render(<Harness />); now = 1000;
    Object.defineProperty(document, "visibilityState", { configurable: true, value: "hidden" });
    fireEvent(document, new Event("visibilitychange")); now = 3_600_000;
    Object.defineProperty(document, "visibilityState", { configurable: true, value: "visible" });
    fireEvent(document, new Event("visibilitychange")); now += 3999;
    fireEvent.click(screen.getByText("解答"));
    expect(dailyLearningPoints(getLearningActions())).toEqual([]);
  });
  it("requires reading the visible end plus interaction; observer/idle alone is zero", () => {
    render(<Harness />); now = 6000; fireEvent.click(screen.getByText("解答"));
    act(() => observerCallback([{ isIntersecting: true } as IntersectionObserverEntry], {} as IntersectionObserver));
    now += 60000;
    expect(getLearningActions()).toHaveLength(1);
    fireEvent.click(screen.getByText("次へ")); fireEvent.scroll(window);
    expect(dailyLearningPoints(getLearningActions())[0].minutes).toBe(4);
  });
  it("respects the existing record-history preference", () => {
    localStorage.setItem(LS_KEYS.settings, JSON.stringify({ recordHistory: false }));
    render(<Harness />); now = 10000; fireEvent.click(screen.getByText("解答"));
    expect(getLearningActions()).toEqual([]);
  });
  it("excludes time in another focused window even if the tab stays visible", () => {
    render(<Harness />); now = 1000;
    vi.mocked(document.hasFocus).mockReturnValue(false); fireEvent.blur(window);
    now = 600000;
    vi.mocked(document.hasFocus).mockReturnValue(true); fireEvent.focus(window); now += 3000;
    fireEvent.click(screen.getByText("解答"));
    expect(dailyLearningPoints(getLearningActions())).toEqual([]);
  });
});
