import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { KAIGO_2022_QUESTIONS, KAIGO_QUESTIONS } from "@/data/questions/kaigo";
import source from "@/data/questions/kaigo/2022-annual.json";
import { requiredSelectionCount } from "@/lib/questions/answers";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { findQuestionByRoute, questionPagePath } from "@/lib/seo/question-url";

const answers = "4 3 2 3 4 3 5 5 2 1 4 4 1 2 4 4 1 1 4 1 3 1 4 3 2 5 5 2 2 5 4 5 1 2 5 3 2 5 2 1 2 3 4 4 1 3 3 5 1 3 4 5 3 1 2 5 3 5 3 1 2 4 5 3 5 2 4 1 4 1 5 2 3 1 2 1 3 4 5 5 1 4 5 2 5 3 5 1 3 4 1 4 2 3 4 4 3 5 3 4 1 2 5 2 1 5 5 4 2 1 3 4 3 4 2 3 2 5 1 3 5 2 2 1 1".split(" ");

describe("第35回介護福祉士・公式照合", () => {
  it("公式正答表と一致する125問を含む5回分を新しい年度順に収録する", () => {
    expect(KAIGO_QUESTIONS).toHaveLength(625);
    expect([...new Set(KAIGO_QUESTIONS.map((question) => question.year))]).toEqual([2025, 2024, 2023, 2022, 2021]);
    expect(KAIGO_2022_QUESTIONS).toHaveLength(125);
    expect(answers).toHaveLength(125);
    expect(source.answerSha256).toBe("a3461d69bcbd978096d663b97d2edf5fe617227786a3cb9e82bdcec07ed6e7de");
    expect(source.sourceVerification.unresolvedIssues).toEqual([]);
    for (const [index, question] of KAIGO_2022_QUESTIONS.entries()) {
      expect(question.qNumber).toBe(index + 1);
      expect(question.examDate).toBe("2023-01-29");
      expect(question.officialAnswerNumber, question.id).toBe(answers[index]);
      expect(requiredSelectionCount(question), question.id).toBe(1);
      expect(isPracticeReadyQuestion(question), question.id).toBe(true);
      expect(question.explanation.length, question.id).toBeGreaterThanOrEqual(50);
      expect(Object.values(question.choices ?? {}), question.id).toHaveLength(5);
      const explanations = Object.values(question.choiceExplanations ?? {});
      expect(explanations, question.id).toHaveLength(5);
      expect(explanations.every((text) => text.length >= 25), question.id).toBe(true);
      expect(question.sourceAnswerUrl).toBe("https://www.sssc.or.jp/kaigo/past_exam/pdf/no35/k_kijun_seitou.pdf");
      const [, , exam, yearSeason, section, qnum] = questionPagePath(question).split("/");
      expect(findQuestionByRoute(KAIGO_QUESTIONS, { exam: exam!, yearSeason: yearSeason!, section: section!, qnum: qnum! })?.id).toBe(question.id);
    }
    expect(KAIGO_2022_QUESTIONS[9]?.explanation).toContain("出題時点（令和5年1月）");
  });

  it("公式図版4件のハッシュと各設問の共通事例を保持する", () => {
    expect(source.questions.filter((question) => question.questionImages).map((question) => question.number)).toEqual([31, 70, 91, 114]);
    for (const question of source.questions) {
      for (const figure of question.questionImages ?? []) {
        const bytes = readFileSync(path.join(process.cwd(), "public", figure.publicPath));
        expect(createHash("sha256").update(bytes).digest("hex")).toBe(figure.sha256);
        expect(question.figureSource?.pdfPage).toBe(question.pdfPage);
      }
    }
    for (const [first, last] of [[109, 110], [111, 112], [114, 116], [117, 119], [120, 122], [123, 125]] as const) {
      const group = source.questions.slice(first - 1, last);
      const [sharedCase] = group[0]!.question.split("〔事　例〕\n").slice(1);
      expect(sharedCase?.length).toBeGreaterThan(100);
      const opening = sharedCase!.split("\n")[0]!;
      for (const question of group) {
        expect(question.question).toContain(`〔事　例〕\n${opening}`);
      }
    }
  });
});
