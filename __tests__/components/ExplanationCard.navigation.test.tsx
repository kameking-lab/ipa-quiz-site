import { describe, it, expect, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { ExplanationCard } from "@/components/quiz/ExplanationCard";
import type { Question } from "@/lib/questions/types";

const question: Question = {
  id: "st-2025-spring-am2-q1", exam: "st", session: "am2", year: 2025,
  season: "spring", qNumber: 1, type: "multiple-choice", category: "情報戦略",
  topicTags: [], difficulty: 3, question: "問題文", choices: { ア: "A", イ: "B", ウ: "C", エ: "D" },
  answer: "イ", explanation: "正解はイです。プロモーションに対応するのはコミュニケーションです。",
  choiceExplanations: {
    ア: "誤りです。アは選択した誤答に固有の理由です。正答のイとは対象とする概念が異なります。",
    イ: "正しいです。イは問題が問う概念に対応し、公式正答とも一致します。",
    ウ: "誤りです。ウは別の概念を説明しており、問題が問う対象には当たりません。",
    エ: "誤りです。エは前提条件が異なるため、この設問の答えにはなりません。",
  },
  hasImage: false, sourcePdfUrl: "https://www.ipa.go.jp/shiken/", license: "IPA-public",
};
const props = { question, selected: "イ", isCorrect: true, onNext: vi.fn() };

describe("ExplanationCard learning continuity", () => {
  it("shows a shared fallback source only once", () => {
    render(<ExplanationCard {...props} />);
    const source = screen.getByRole("group", { name: "出典" });
    expect(within(source).getAllByRole("link")).toHaveLength(1);
    expect(within(source).getByRole("link", { name: "IPA公式の過去問一覧" })).toHaveAttribute("href", question.sourcePdfUrl);
  });
  it("places the next action before the supplementary source links", () => {
    render(<ExplanationCard {...props} question={{ ...question, sourceAnswerUrl: "https://example.com/answer.pdf" }} />);
    const answer = document.querySelector('[href="https://example.com/answer.pdf"]');
    expect(answer).toHaveTextContent("公式正答PDF");
    expect(answer?.closest("details")?.open).toBe(false);
    const source = screen.getByRole("link", { name: "IPA公式の過去問一覧" });
    const next = screen.getByRole("button", { name: "次の問題へ" });
    expect(next.compareDocumentPosition(source)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  });
  it("shows each dental key in a multiple-selection response as its printed label", () => {
    render(<ExplanationCard {...props} question={{ ...question, exam: "shika-ishi", answer: ["イ", "ウ"] }} selected="イ・ウ" isCorrect={false} />);
    expect(screen.getByText(/^正解: b・c/)).toBeInTheDocument();
    expect(screen.getByText("あなた: b・c")).toBeInTheDocument();
  });
  it.each([
    ["tohan", "ウ", "(3)"],
    ["denken3", "ウ", "(3)"],
    ["kaigo", "ウ", "3"],
    ["st", "イ", "イ"],
  ] as const)("shows the printed answer once with the substantive explanation for %s", (exam, answer, label) => {
    const explanation = `結論: 正解は${answer}です。プロモーションに対応するのはコミュニケーションです。`;
    render(<ExplanationCard {...props} selected="" question={{ ...question, exam, answer, explanation, choiceExplanations: undefined }} />);
    expect(screen.getByText(`正解: ${label}`, { exact: true })).toBeInTheDocument();
    expect(screen.getByText("プロモーションに対応するのはコミュニケーションです。")).toBeVisible();
    expect(screen.queryByText(/結論: 正解は/)).not.toBeInTheDocument();
  });
  it("shows a substantive explanation even when it starts with the correct answer", () => {
    render(<ExplanationCard {...props} />);
    expect(screen.getByText("プロモーションに対応するのはコミュニケーションです。")).toBeVisible();
    expect(screen.queryByText(/解説は準備中/)).not.toBeInTheDocument();
  });
  it("shows the reason, all four choices in order, and the remaining explanation", () => {
    render(<ExplanationCard {...props} isCorrect={false} selected="ウ" question={{
      ...question, explanation: question.explanation + "この対応は試験で問われます。\n\nさらに詳しい説明です。",
      explanationSections: [{ label: "用語", text: "補足の説明です。" }],
    }} />);
    const result = screen.getByRole("region", { name: "不正解の解説", exact: true });
    const choices = within(result).getByRole("region", { name: "選択肢ごとの解説" });
    expect(Array.from(choices.querySelectorAll("dt"), term => term.textContent)).toEqual(["ア", "イ", "ウ", "エ"]);
    expect(choices.querySelector('[data-selected-choice="true"]')).toHaveTextContent("あなたが選んだ誤答の理由");
    expect(within(choices).getByRole("heading", { name: "あなたが選んだ「ウ」が違う理由", exact: true })).toBeVisible();
    const reason = screen.getByText("正解: イ — イは問題が問う概念に対応し、公式正答とも一致します。");
    expect(reason.compareDocumentPosition(choices)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    const body = screen.getByText("プロモーションに対応するのはコミュニケーションです。この対応は試験で問われます。");
    expect(choices.compareDocumentPosition(body))
      .toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    expect(screen.getByText("さらに詳しい説明です。")).toBeVisible();
    expect(body.closest("details")).toBeNull();
    const supplement = screen.getByText("補足の説明です。");
    expect(supplement.compareDocumentPosition(screen.getByRole("button", { name: "次の問題へ" })))
      .toBe(Node.DOCUMENT_POSITION_FOLLOWING);
  });
});
