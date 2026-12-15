import { existsSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { CHUSHO_KIGYO_SHINDANSHI_QUESTIONS } from "@/data/questions/chusho-kigyo-shindanshi";
import { getQuestionsForExam } from "@/lib/questions/get-questions";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { parseQuestionBlocks } from "@/lib/questions/question-blocks";
import { findQuestionByRoute, questionPagePath } from "@/lib/seo/question-url";

const exam = "chusho-kigyo-shindanshi";
const papers = [
  {
    session: "keizai",
    subjectCode: "A",
    answers: "オ エ ウ エ エ エ イ ウ イ ア エオ オ オ エ オ オイ オ エ エ アオ オ エ",
    withheld: [3, 15],
    tableQuestions: [19, 22],
  },
  {
    session: "keiei-houmu",
    subjectCode: "E",
    answers: "イ ア イ ア イ エ イエ イ イ イ ウ ア イ エ エ ア エ イ エ ウ ウ イ イ ウ",
    withheld: [],
    tableQuestions: [3],
  },
] as const;

describe.each(papers)("令和6年度 中小企業診断士 $session", (paper) => {
  const inPaper = (q: (typeof CHUSHO_KIGYO_SHINDANSHI_QUESTIONS)[number]) =>
    q.year === 2024 && q.session === paper.session;
  const questions = CHUSHO_KIGYO_SHINDANSHI_QUESTIONS.filter(inPaper);

  it("公式の正答表と大問・枝問の番号が一致する", async () => {
    const expected = paper.answers.split(" ").flatMap((answers, index) =>
      [...answers].map((answer, indexInQuestion) => ({
        qNumber: index + 1,
        part: answers.length > 1 ? String(indexInQuestion + 1) : undefined,
        answer: [answer],
      })),
    );
    expect(questions).toHaveLength(25);
    expect(questions.map(({ qNumber, part, answer }) => ({ qNumber, part, answer }))).toEqual(expected);
    expect((await getQuestionsForExam(exam)).filter(inPaper)).toEqual(questions);
  });

  it("図表・解説がそろう設問を演習に出し、図の保留分を除外する", () => {
    const withheld: readonly number[] = paper.withheld;
    expect(questions.filter((q) => !isPracticeReadyQuestion(q)).map((q) => q.qNumber)).toEqual(withheld);
    for (const q of questions) {
      const officialRoot = "https://www.jf-cmca.jp/attach/test";
      expect(q.sourcePdfUrl, q.id).toBe(`${officialRoot}/shikenmondai/1ji2024/${paper.subjectCode}1JI2024.pdf`);
      expect(q.sourceAnswerUrl, q.id).toBe(`${officialRoot}/r06/1ji_seikai/2024${paper.subjectCode.toLowerCase()}.pdf`);
      expect(q.explanationCoverage, q.id).toBe("full");
      expect(Object.keys(q.choiceExplanations ?? {}), q.id).toEqual(Object.keys(q.choices ?? {}));
      if (withheld.includes(q.qNumber)) {
        expect(q.needsReview, q.id).toBe(true);
        expect(q.publicAllowed, q.id).toBe(false);
        continue;
      }
      const [, , routeExam, yearSeason, section, qnum] = questionPagePath(q).split("/");
      expect(findQuestionByRoute(questions, { exam: routeExam, yearSeason, section, qnum }), q.id).toBe(q);
      if (q.hasImage) {
        expect(q.imageUrls, q.id).toHaveLength(1);
        expect(q.imageAltTexts, q.id).toHaveLength(1);
        expect(existsSync(join(process.cwd(), "public", q.imageUrls![0]!)), q.id).toBe(true);
      }
    }
    for (const qNumber of paper.tableQuestions) {
      const question = questions.find((q) => q.qNumber === qNumber);
      expect(parseQuestionBlocks(question!.question).some((block) => block.kind === "table")).toBe(true);
    }
  });
});
