import { expect, it } from "vitest";
import { CHINTAI_QUESTIONS } from "@/data/questions/batch1/chintai";
import papers from "@/data/questions/batch1/chintai.json";
import { evaluateOfficialScore } from "@/lib/questions/official-scoring";
import type { Question } from "@/lib/questions/types";

it("preserves the 2025 official numbering and keeps all-credit Q9 out of practice", () => {
  const paper = (papers as Question[]).filter(q => q.year === 2025);
  const numbers = Array.from({ length: 50 }, (_, i) => i + 1);
  expect(paper.map(q => q.qNumber)).toEqual(numbers);
  expect(paper.map(q => q.id)).toEqual(numbers.map(n => `chintai-2025-q${n}`));

  const ninth = paper[8];
  expect(ninth.officialScoring?.kind).toBe("credit-for-all");
  for (const choice of ["ア", "イ", "ウ", "エ"]) {
    expect(evaluateOfficialScore(ninth, choice)).toMatchObject({ awarded: true, correctChoice: false });
  }
  const practice = CHINTAI_QUESTIONS.filter(q => q.year === 2025);
  expect(practice.map(q => q.qNumber)).toEqual(numbers.filter(n => n !== 9));
});
