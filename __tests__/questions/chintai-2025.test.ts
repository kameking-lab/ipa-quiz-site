import { expect, it } from "vitest";
import { CHINTAI_QUESTIONS } from "@/data/questions/batch1/chintai";
import papers from "@/data/questions/batch1/chintai.json";
import { evaluateOfficialScore } from "@/lib/questions/official-scoring";
import type { Question } from "@/lib/questions/types";
import { findQuestionByRoute, questionPagePath } from "@/lib/seo/question-url";

it("preserves the 2025 official numbering and keeps all-credit Q9 out of practice", () => {
  const paper = (papers as Question[]).filter(q => q.year === 2025);
  const numbers = Array.from({ length: 50 }, (_, i) => i + 1);
  expect(paper.map(q => q.officialQuestionLabel)).toEqual(numbers.map(String));
  expect(paper.map(q => q.id)).toEqual(numbers.map(n => `chintai-2025-q${n}`));

  const ninth = paper[8];
  expect(questionPagePath(ninth)).toBe("/q/chintai/2025-annual/gakka/q50");
  expect(ninth.officialScoring?.kind).toBe("credit-for-all");
  for (const choice of ["ア", "イ", "ウ", "エ"]) {
    expect(evaluateOfficialScore(ninth, choice)).toMatchObject({ awarded: true, correctChoice: false });
  }
  const practice = CHINTAI_QUESTIONS.filter(q => q.year === 2025);
  expect(practice.map(q => q.officialQuestionLabel)).toEqual(numbers.filter(n => n !== 9).map(String));
});

it("keeps all 49 pre-existing routes tied to the same 2025 questions", () => {
  const paper = CHINTAI_QUESTIONS.filter(q => q.year === 2025);
  const paths = paper.map(questionPagePath);
  expect(new Set(paths).size).toBe(49);

  for (let n = 1; n <= 49; n++) {
    const q = findQuestionByRoute(paper, {
      exam: "chintai", yearSeason: "2025-annual", section: "gakka", qnum: `q${n}`,
    });
    const official = n < 9 ? n : n + 1;
    expect(q).toMatchObject({ id: `chintai-2025-q${official}`, officialQuestionLabel: String(official) });
  }
});
