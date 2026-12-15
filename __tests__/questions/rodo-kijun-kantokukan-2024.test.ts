import { expect, it } from "vitest";
import shokuhinPapers from "@/data/questions/shokuhin-eisei-kanshiin/release-papers.json";
import { getQuestionsForExam } from "@/lib/questions/get-questions";
import { filterQuestions, isPracticeReadyQuestion } from "@/lib/questions/filter";
import { questionRedirects } from "@/lib/seo/question-canonical";
import redirects from "@/lib/seo/question-redirects.generated.json";
import { questionPagePath } from "@/lib/seo/question-url";

it("2024年度の基礎能力では共通冊子の30問を労働基準監督官として出題する", async () => {
  const questions = (await getQuestionsForExam("rodo-kijun-kantokukan"))
    .filter((question) => question.year === 2024 && question.session === "kiso");
  const shared = shokuhinPapers.filter((question) => question.year === 2024 && question.session === "kiso");

  expect(questions.map((question) => question.qNumber)).toEqual(Array.from({ length: 30 }, (_, i) => i + 1));
  expect(questions).toEqual(shared.map((question) => ({
    ...question,
    exam: "rodo-kijun-kantokukan",
    id: `rodo-kijun-kantokukan-2024-annual-kiso-q${question.qNumber}`,
  })));
  expect(questions.every(isPracticeReadyQuestion)).toBe(true);

  const published = (await getQuestionsForExam("shokuhin-eisei-kanshiin"))
    .filter((question) => question.year === 2024 && question.session === "kiso");
  const expectedRedirects = Object.fromEntries(questions.map((question) => [
    questionPagePath(question),
    `/q/shokuhin-eisei-kanshiin/2024-annual/kiso/q${question.qNumber}`,
  ]));
  expect(questionRedirects([...questions, ...published])).toEqual(expectedRedirects);
  expect(redirects).toMatchObject(expectedRedirects);
});

it("2024年度の専門Aでは図版付きの問37を含む48問を出題する", async () => {
  const questions = (await getQuestionsForExam("rodo-kijun-kantokukan"))
    .filter((question) => question.year === 2024 && question.session === "special-a");

  const expectedNumbers = Array.from({ length: 48 }, (_, i) => i + 1);
  expect(questions.map((question) => question.qNumber).sort((a, b) => a - b)).toEqual(expectedNumbers);
  expect(questions.every(isPracticeReadyQuestion)).toBe(true);
  expect(questions.find((question) => question.qNumber === 37)).toMatchObject({
    answer: "エ",
    hasImage: true,
    imageUrls: ["/questions/rodo-kijun-kantokukan/2024/special-a/q37.webp"],
  });
  const calculationQuestions = filterQuestions(questions, { mode: "year", calculationOnly: true });
  expect(calculationQuestions.map((question) => question.qNumber).sort((a, b) => a - b))
    .toEqual([29, 30, 31, 32, 33, 35, 36]);
});
