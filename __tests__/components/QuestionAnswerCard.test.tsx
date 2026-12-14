import { describe, it, expect, beforeEach, vi } from "vitest";
import { render, screen, fireEvent, cleanup, within } from "@testing-library/react";

import * as analytics from "@/lib/posthog";
import { QuestionAnswerCard } from "@/components/quiz/QuestionAnswerCard";
import { createHistoryStore } from "@/lib/storage/history";
import { readLastQuestion } from "@/lib/storage/last-question";
import { DENKEN3_QUESTIONS } from "@/data/questions/denken3";
import { QUESTIONS as KIKAI_HOZEN_DENKI1_QUESTIONS } from "@/data/questions/kikai-hozen-denki1";
import type { ChoiceKey } from "@/lib/questions/types";

const baseProps = {
  questionId: "ip-2024s-am-q1",
  choices: { ア: "選択肢アの本文", イ: "選択肢イの本文", ウ: "選択肢ウの本文", エ: "選択肢エの本文" },
  answerKey: "イ" as const,
  answerText: "選択肢イの本文",
  exam: "ip" as const,
  year: 2024,
  season: "spring" as const,
  session: "am" as const,
  qNumber: 1,
};

const feedback = () => within(screen.getByRole("group", { name: "採点結果" }));

beforeEach(() => {
  cleanup();
  // The component writes via window.localStorage; clear that exact store and
  // reset the history through its own API so no state leaks between tests.
  window.localStorage.clear();
  createHistoryStore().reset();
});

describe("QuestionAnswerCard — solve in place", () => {
  it("tracks adding and removing the weak mark below the choices", () => {
    const capture = vi.spyOn(analytics, "posthogCapture").mockImplementation(() => {});
    try {
      render(<QuestionAnswerCard {...baseProps} />);
      for (const [label, action] of [["付ける", "added"], ["外す", "removed"]]) {
        fireEvent.click(screen.getByRole("button", { name: `苦手の印を${label}` }));
        expect(capture).toHaveBeenLastCalledWith("question_weak_mark_changed", {
          exam: "ip", questionId: baseProps.questionId, placement: "question_after_choices_v1", action,
        });
      }
    } finally { capture.mockRestore(); }
  });

  it("shows the official circle answer for a mixed-format mechanical-maintenance paper", () => {
    const q = KIKAI_HOZEN_DENKI1_QUESTIONS.find(q => q.officialAnswerNumber === "○" && Object.keys(q.choices ?? {}).length === 2)!;
    render(<QuestionAnswerCard {...baseProps} question={q} questionId={q.id} choices={q.choices!} answerKey={q.answer as ChoiceKey} exam={q.exam} year={q.year} season={q.season} session={q.session} qNumber={q.qNumber} />);
    fireEvent.click(screen.getByRole("radio", { name: /^選択肢 ×:/ }));
    expect(feedback().getByText("不正解 — 正解は ○")).toBeVisible();
  });
  it("answers a public five-choice Denken3 question with official labels and keyboard 5", () => {
    const q = DENKEN3_QUESTIONS[0]!;
    render(
      <QuestionAnswerCard
        questionId={q.id}
        choices={q.choices!}
        answerKey={q.answer as ChoiceKey | ChoiceKey[]}
        answerText={q.choices?.オ}
        exam={q.exam}
        year={q.year}
        season={q.season}
        session={q.session}
        qNumber={q.qNumber}
        part={q.part}
      />,
    );
    expect(screen.getAllByRole("radio")).toHaveLength(5);
    expect(screen.getByRole("radio", { name: /選択肢 \(5\)/ })).toBeTruthy();
    fireEvent.keyDown(window, { key: "5" });
    expect(feedback().getByText("正解！")).toBeVisible();
    expect(createHistoryStore().getAllEntries()[0]).toMatchObject({ id: q.id, selected: "オ", correct: true });
  });
  it("renders a table in the revealed answer without raw Markdown", () => {
    const table = "| 店 |\n| --- |\n| B |";
    const { container } = render(<QuestionAnswerCard {...baseProps} answerText={table} />);
    fireEvent.click(screen.getByRole("radio", { name: /選択肢 イ/ }));
    expect(container.querySelector("table td")?.textContent).toBe("B");
    expect(container.textContent).not.toContain("| --- |");
  });
  it("renders ten choices and supports the zero shortcut for コ", () => {
    render(<QuestionAnswerCard {...baseProps} answerKey="コ" choices={{...baseProps.choices, オ:"選択肢オ",カ:"選択肢カ",キ:"選択肢キ",ク:"選択肢ク",ケ:"選択肢ケ",コ:"選択肢コ"}} />);
    expect(screen.getAllByRole("radio")).toHaveLength(10);
    fireEvent.keyDown(window, {key:"0"});
    expect(feedback().getByText("正解！")).toBeVisible();
    expect(createHistoryStore().getAllEntries()[0]).toMatchObject({ selected:"コ", correct:true });
  });
  it("accepts the second official answer and records a correct attempt", () => {
    render(<QuestionAnswerCard {...baseProps} answerKey={["ア", "ウ"]} />);
    fireEvent.click(screen.getByRole("radio", { name: /選択肢 ウ/ }));
    expect(feedback().getByText("正解！")).toBeVisible();
    expect(createHistoryStore().getAllEntries()[0]).toMatchObject({ selected: "ウ", correct: true });
  });
  it("renders every choice text (so the content is crawlable / readable)", () => {
    render(<QuestionAnswerCard {...baseProps} />);
    const radios = screen.getAllByRole("radio");
    expect(radios).toHaveLength(4);
    expect(screen.getByText("選択肢アの本文")).toBeTruthy();
    expect(screen.getByText("選択肢エの本文")).toBeTruthy();
  });

  it("grades a correct answer, reveals 正解, and records it to history", () => {
    render(<QuestionAnswerCard {...baseProps} />);
    fireEvent.click(screen.getByRole("radio", { name: /選択肢 イ/ }));

    // result banner
    expect(feedback().getByText("正解！")).toBeVisible();

    // recorded once, correct, no new LS key (uses the shared history store)
    const entries = createHistoryStore().getAllEntries();
    expect(entries).toHaveLength(1);
    expect(entries[0]).toMatchObject({ id: baseProps.questionId, selected: "イ", correct: true });

    // last-question continuity is written
    expect(readLastQuestion()?.qNumber).toBe(1);
  });

  it("grades a wrong answer, reveals the correct key, and records correct:false", () => {
    render(<QuestionAnswerCard {...baseProps} />);
    fireEvent.click(screen.getByRole("radio", { name: /選択肢 ア/ }));

    expect(feedback().getByText("不正解 — 正解は イ")).toBeVisible();
    const entries = createHistoryStore().getAllEntries();
    expect(entries).toHaveLength(1);
    expect(entries[0]).toMatchObject({ selected: "ア", correct: false });
  });

  it("reveals the answer beside the explanation without recording an attempt", () => {
    render(<QuestionAnswerCard {...baseProps} explanation={<p>学習用の解説</p>} />);
    expect(screen.getByText("学習用の解説")).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "採点せずに答えだけ見る" }));
    expect(screen.getByText("正解は イ")).toBeVisible();
    expect(screen.queryByText(/不正解/)).toBeNull();
    expect(createHistoryStore().getAllEntries()).toHaveLength(0);
    expect(readLastQuestion()).toBeNull();
  });

  it("discards a partial multiple selection when revealing without grading", () => {
    render(<QuestionAnswerCard {...baseProps} answerKey={["イ", "ウ"]} requiredSelections={2} />);
    fireEvent.keyDown(window, { key: "2" });
    fireEvent.click(screen.getByRole("button", { name: "採点せずに答えだけ見る" }));
    expect(screen.getByRole("status")).toHaveTextContent(/^正解は/);
    expect(createHistoryStore().getAllEntries()).toHaveLength(0);
  });

  it("disables further selection once revealed (answer is irreversible)", () => {
    render(<QuestionAnswerCard {...baseProps} />);
    fireEvent.click(screen.getByRole("radio", { name: /選択肢 イ/ }));
    // a second click on another choice must not change the recorded outcome
    fireEvent.click(screen.getByRole("radio", { name: /選択肢 ア/ }));
    const entries = createHistoryStore().getAllEntries();
    expect(entries).toHaveLength(1);
    expect(entries[0].selected).toBe("イ");
  });

  it("respects recordHistory=false (no history written)", () => {
    localStorage.setItem("ipa-quiz:settings:v1", JSON.stringify({ recordHistory: false }));
    render(<QuestionAnswerCard {...baseProps} />);
    fireEvent.click(screen.getByRole("radio", { name: /選択肢 イ/ }));
    expect(createHistoryStore().getAllEntries()).toHaveLength(0);
    // banner still shows (UX works regardless of the history setting)
    expect(feedback().getByText("正解！")).toBeVisible();
  });
});

describe("QuestionAnswerCard — explanation before supplementary guides", () => {
  it("keeps note cards out of the answer-to-explanation path after solving or revealing", () => {
    const { rerender } = render(<QuestionAnswerCard {...baseProps} />);
    fireEvent.click(screen.getByRole("radio", { name: /選択肢 ア/ }));
    expect(screen.queryByRole("link", { name: "解説を読む" })).toBeNull();
    expect(screen.queryByText(/noteの/)).not.toBeInTheDocument();
    expect(createHistoryStore().getAllEntries()).toHaveLength(1);
    rerender(<QuestionAnswerCard {...baseProps} exam="au" />);
    expect(screen.queryByRole("link", { name: /ガイドを読む/ })).not.toBeInTheDocument();
  });
});

// Number-key 1–4 selection must actually work — the ChoiceButton advertises it
// via aria-keyshortcuts/「数字キーN でも選択できます」 (致命傷⑩).
describe("QuestionAnswerCard — number-key selection", () => {
  it("number key 1 selects the first choice (ア)", () => {
    render(<QuestionAnswerCard {...baseProps} />);
    fireEvent.keyDown(window, { key: "1" });
    const entries = createHistoryStore().getAllEntries();
    expect(entries).toHaveLength(1);
    expect(entries[0].selected).toBe("ア");
  });

  it("number key 2 selects the second choice (イ) — the correct one here", () => {
    render(<QuestionAnswerCard {...baseProps} />);
    fireEvent.keyDown(window, { key: "2" });
    expect(feedback().getByText("正解！")).toBeVisible();
    expect(createHistoryStore().getAllEntries()[0].selected).toBe("イ");
  });

  it("ignores number keys while typing in an input field", () => {
    render(
      <>
        <input data-testid="field" />
        <QuestionAnswerCard {...baseProps} />
      </>,
    );
    fireEvent.keyDown(screen.getByTestId("field"), { key: "1" });
    expect(createHistoryStore().getAllEntries()).toHaveLength(0);
  });

  it("keeps keys in the AI sheet out of the answer history, including when modal focus is lost", () => {
    render(<>
      <section data-copilot-sheet="" role="region"><button>全画面で表示</button></section>
      <QuestionAnswerCard {...baseProps} />
    </>);
    const button = screen.getByRole("button", { name: "全画面で表示" });
    const sheet = screen.getByRole("region");
    fireEvent.keyDown(button, { key: "1" });
    sheet.setAttribute("role", "dialog");
    sheet.setAttribute("aria-modal", "true");
    fireEvent.keyDown(button, { key: "2" });
    fireEvent.keyDown(window, { key: "3" });
    expect(createHistoryStore().getAllEntries()).toHaveLength(0);
    sheet.hidden = true;
    fireEvent.keyDown(window, { key: "4" });
    expect(createHistoryStore().getAllEntries().map(entry => entry.selected)).toEqual(["エ"]);
  });

  it("ignores Ctrl/Cmd+number so browser tab-switch shortcuts are not hijacked", () => {
    render(<QuestionAnswerCard {...baseProps} />);
    // Ctrl+1 / Cmd+1 normally switch browser tabs — must not select a choice.
    fireEvent.keyDown(window, { key: "1", ctrlKey: true });
    fireEvent.keyDown(window, { key: "2", metaKey: true });
    expect(createHistoryStore().getAllEntries()).toHaveLength(0);
    // a plain number key still works (the feature is preserved)
    fireEvent.keyDown(window, { key: "1" });
    expect(createHistoryStore().getAllEntries()).toHaveLength(1);
  });

  it("does not re-select once revealed (number key is inert after answering)", () => {
    render(<QuestionAnswerCard {...baseProps} />);
    fireEvent.keyDown(window, { key: "1" }); // selects ア, reveals
    fireEvent.keyDown(window, { key: "2" }); // must be ignored
    const entries = createHistoryStore().getAllEntries();
    expect(entries).toHaveLength(1);
    expect(entries[0].selected).toBe("ア");
  });
});
