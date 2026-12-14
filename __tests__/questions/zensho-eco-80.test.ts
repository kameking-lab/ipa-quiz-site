import { expect, it } from "vitest";
import { ZENSHO_ECO80_QUESTIONS } from "@/data/questions/zensho-eco-80";
import sources from "@/data/questions/zensho-eco-80/2025-sources.json";

it("第40回ビジネス法規は記述式を含む全50問が模範解答の順に並ぶ", () => {
  const questions = ZENSHO_ECO80_QUESTIONS.filter((q) => q.year === 2025);
  expect(questions.map((q) => q.qNumber)).toEqual(Array.from({ length: 50 }, (_, i) => i + 1));
  expect(questions.map((q) => q.answer)).toEqual(Object.values(sources.officialAnswerRows).flat());
  expect(questions.filter((q) => q.type === "descriptive").map((q) => q.qNumber))
    .toEqual([6, 7, 15, 18, 28, 30, 44, 48]);
});
