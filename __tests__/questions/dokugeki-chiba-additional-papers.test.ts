// @vitest-environment node
import { expect, it } from "vitest";
import { loadAdditionalPapers } from "@/data/questions/additional-papers";
import { QUESTIONS } from "@/data/questions/dokugeki-chiba";
import { appendReplenishedQuestions, publishedQuestions } from "@/data/questions/published";

const papers = loadAdditionalPapers("dokugeki-chiba") ?? [];
const published = publishedQuestions(appendReplenishedQuestions(QUESTIONS, [papers]));

it("千葉県2024年度一般の全80問を保持し、問33を演習から除外する", () => {
  const numbers = Array.from({ length: 80 }, (_, i) => i + 1);
  const general = papers.filter(q => q.year === 2024 && q.session === "dokugeki-ippan");
  expect(general.map(q => q.qNumber)).toEqual(numbers);
  expect(general.find(q => q.qNumber === 33)).toMatchObject({ needsReview: true, publicAllowed: false });
  const live = published.filter(q => q.year === 2024 && q.session === "dokugeki-ippan");
  expect(live.map(q => q.qNumber)).toEqual(numbers.filter(n => n !== 33));
});

it.each(["nougyou", "tokutei"])("千葉県2022年度の%s問12は原文と条文の表記差を残して保留する", section => {
  const id = `dokugeki-chiba-2022-${section}-12`;
  const row = papers.find(q => q.id === id);
  expect(row).toMatchObject({
    answer: "ウ", officialAnswerNumber: 3, needsReview: true, publicAllowed: false,
  });
  expect(row?.question).toContain("品目及び数量");
  expect(row?.explanation).toContain("品目");
  expect(row?.explanation).toContain("品名");
  expect(published.some(q => q.id === id)).toBe(false);
});
