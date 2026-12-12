import { render, screen, within } from "@testing-library/react";
import { createElement } from "react";
import { describe, expect, it } from "vitest";
import { QuestionCard } from "@/components/quiz/QuestionCard";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { getQuestionsForExam } from "@/lib/questions/get-questions";
import { evaluateOfficialScore } from "@/lib/questions/official-scoring";
import { findQuestionByRoute } from "@/lib/seo/question-url";

describe("historical physician and Hokkaido cook exams", () => {
  it("resolves both physician E editions without reusing the ID for saved 2025 answers", async () => {
    const questions = await getQuestionsForExam("ishi");
    const earlier = findQuestionByRoute(questions, {
      exam: "ishi", yearSeason: "2024-annual", section: "mondai-e", qnum: "q1",
    });
    const later = findQuestionByRoute(questions, {
      exam: "ishi", yearSeason: "2025-annual", section: "mondai-e", qnum: "q1",
    });

    expect(earlier).toMatchObject({ id: "ishi-2024-annual-mondai-e-118-q1", answer: "オ" });
    expect(later).toMatchObject({ id: "ishi-2024-annual-mondai-e-q1", answer: "エ" });
  });

  it("renders the shared COVID-19 case once and limits option ⑤ to the employment history", async () => {
    const questions = await getQuestionsForExam("ishi");
    const question = findQuestionByRoute(questions, {
      exam: "ishi", yearSeason: "2023-annual", section: "mondai-e", qnum: "q45",
    });
    if (!question) throw new Error("第117回医師国家試験のE45が未収録です");

    render(createElement(QuestionCard, { question }));

    expect(screen.getByText(/56 歳の女性。乾性咳嗽と呼吸困難/)).toBeInTheDocument();
    const history = screen.getByText(/生活歴.*21 歳の息子/);
    expect(within(history).getByRole("strong")).toHaveTextContent(/^無職$/);
    expect(history).toHaveTextContent("朝食と夕食をともにしていた");
  });

  it("records Hokkaido 2022 question 24 as credit for all without a correct choice", async () => {
    const questions = (await getQuestionsForExam("chori-hokkaido")).filter(q => q.year === 2022);
    expect(questions).toHaveLength(60);
    const question = questions.find(q => q.qNumber === 24);
    if (!question) throw new Error("北海道の2022年度問24が未収録です");

    expect(isPracticeReadyQuestion(question)).toBe(false);
    for (const selected of [undefined, ...Object.keys(question.choices ?? {})]) {
      expect(evaluateOfficialScore(question, selected)).toMatchObject({ awarded: true, correctChoice: false });
    }
  });
});
