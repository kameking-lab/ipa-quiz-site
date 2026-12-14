import { describe, expect, it } from "vitest";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { getQuestionsForExam } from "@/lib/questions/get-questions";

const fpEditions = [
  { year: 2024, number: 10, page: 11 },
  { year: 2025, number: 10, page: 9 },
  { year: 2026, number: 20, page: 19 },
];

describe("公式過去問の過年度収録", () => {
  it.each(fpEditions)("FP1級実技 $year 年の論述を配信する", async ({ year, number, page }) => {
    const questions = await getQuestionsForExam("fp1");
    const question = questions.find(({ id }) => id === `fp1-${year}-september-practical-q${number}`);
    const source = `https://www.jafp.or.jp/exam/mohan/files/j1_${year}09`;
    expect(question).toMatchObject({
      session: "practical",
      type: "descriptive",
      lawReferenceDate: `${year}-04-01`,
      sourcePdfUrl: `${source}_q.pdf#page=${page}`,
      sourceAnswerUrl: `${source}_a.pdf`,
    });
    expect(question?.modelAnswer).toBeTruthy();
    expect(question?.explanation).toBeTruthy();
  });

  it("管理業務主任者2019年度問1を公式正答と法令基準日付きで配信する", async () => {
    const questions = await getQuestionsForExam("kanri");
    const archived = questions.filter(({ year }) => year === 2019);
    expect(archived.map(({ qNumber }) => qNumber)).toContain(1);
    const question = archived.find(({ qNumber }) => qNumber === 1);
    expect(question).toMatchObject({
      answer: "イ",
      officialAnswerNumber: 2,
      lawReferenceDate: "2019-04-01",
    });
    expect(archived.every(isPracticeReadyQuestion)).toBe(true);
  });
});
