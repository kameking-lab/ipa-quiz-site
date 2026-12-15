import { describe, expect, it } from "vitest";
import { loadAdditionalPapers } from "@/data/questions/additional-papers";
import { getQuestionsForExam } from "@/lib/questions/get-questions";
import { isPracticeReadyQuestion } from "@/lib/questions/practice-readiness";

const papers = [
  {
    id: "230910-js01",
    year: 2023,
    answers: ["イウイウウウウイ", "アオウイカカウウアエ", "オイイイウアエウ", "エカオイウイオキ", "アイカエオカキア"],
    reviewSlots: ["q3-2", "q3-6"],
  },
  {
    id: "220911-js01",
    year: 2022,
    answers: ["アオウクウキアオ", "オイウカオウエウ", "オカイカアイウ", "アウイカアキオ", "クオカウウウエエア"],
    reviewSlots: ["q2-1", "q2-2", "q2-3", "q3-1", "q3-2", "q3-3"],
  },
] as const;

describe("J検 basic skills, 2022 and 2023 first sittings", () => {
  it.each(papers)("records every official slot for $id and serves the reviewed slots", async ({ id, year, answers, reviewSlots }) => {
    let ordinal = 0;
    const expected = answers.flatMap((key, question) => [...key].map((answer, index) => {
      const slot = `q${question + 1}-${index + 1}`;
      return { id: `jken-system-${id}-${slot}`, qNumber: ++ordinal, answer };
    }));

    const isPaper = (q: { year: number; season: string; session: string }) =>
      q.year === year && q.season === "early" && q.session === "jken-basic";
    const paper = (loadAdditionalPapers("jken-system") ?? []).filter(isPaper);
    expect(paper.map(q => ({ id: q.id, qNumber: q.qNumber, answer: q.answer }))).toEqual(expected);
    const reviewIds = reviewSlots.map(slot => `jken-system-${id}-${slot}`);
    expect(paper.filter(q => q.needsReview).map(q => q.id)).toEqual(reviewIds);
    expect(paper.filter(q => q.publicAllowed === false).map(q => q.id)).toEqual(reviewIds);
    expect(paper.filter(q => !isPracticeReadyQuestion(q)).map(q => q.id)).toEqual(reviewIds);

    const loaded = await getQuestionsForExam("jken-system");
    expect(loaded.filter(isPaper).map(q => q.id)).toEqual(
      expected.filter(q => !reviewIds.includes(q.id)).map(q => q.id),
    );

    for (const q of paper) {
      if (!q.needsReview) expect(q.explanationCoverage).toBe("full");
      expect(Object.keys(q.choiceExplanations ?? {})).toEqual(Object.keys(q.choices ?? {}));
      expect(q.sourceAnswerUrl).toContain(`${id.slice(0, 6)}_kaitojs01.pdf`);
    }
  });
});
