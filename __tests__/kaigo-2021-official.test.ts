import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { KAIGO_2021_QUESTIONS, KAIGO_QUESTIONS } from "@/data/questions/kaigo";
import source from "@/data/questions/kaigo/2021-annual.json";
import { requiredSelectionCount } from "@/lib/questions/answers";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { findQuestionByRoute, questionPagePath } from "@/lib/seo/question-url";

const answers = "4 1 5 2 2 2 4 3 4 5 3 4 1 2 5 1 3 1 5 4 3 1 5 2 4 2 1 5 4 4 5 3 2 3 1 5 1 4 4 2 2 3 1 4 2 3 2 4 3 1 3 5 1 5 5 2 4 5 3 2 1 4 5 5 3 2 3 4 1 3 5 2 2 1 4 4 3 4 1 5 2 2 4 3 1 2 1 1 2 4 4 5 2 5 3 1 1 1 3 5 1 1 2 3 5 5 5 3 4 3 4 3 2 5 3 2 4 1 4 3 3 5 2 5 1".split(" ");

describe("第34回介護福祉士・公式照合", () => {
  it("公式正答表と一致する125問を全肢解説付きで公開する", () => {
    expect(answers).toHaveLength(125);
    expect(KAIGO_2021_QUESTIONS).toHaveLength(125);
    expect(source.answerSha256).toBe("5a6177d4c72a4dbea2c254b6ba2ded094696e5033651c777cf6bb8313f538bd5");
    expect(source.sourceVerification.unresolvedIssues).toEqual([]);
    for (const [index, question] of KAIGO_2021_QUESTIONS.entries()) {
      expect(question.qNumber).toBe(index + 1);
      expect(question.examDate).toBe("2022-01-30");
      expect(question.officialAnswerNumber, question.id).toBe(answers[index]);
      expect(requiredSelectionCount(question)).toBe(1);
      expect(isPracticeReadyQuestion(question), question.id).toBe(true);
      expect(Object.keys(question.choices ?? {})).toEqual(["ア", "イ", "ウ", "エ", "オ"]);
      expect(Object.keys(question.choiceExplanations ?? {})).toEqual(Object.keys(question.choices ?? {}));
      expect(Object.values(question.choiceExplanations ?? {}).every((text) => text.trim().length > 0), question.id).toBe(true);
      expect(question.sourceAnswerUrl).toBe("https://www.sssc.or.jp/kaigo/past_exam/pdf/no34/k_kijun_seitou.pdf");
      const [, , exam, yearSeason, section, qnum] = questionPagePath(question).split("/");
      expect(findQuestionByRoute(KAIGO_QUESTIONS, { exam: exam!, yearSeason: yearSeason!, section: section!, qnum: qnum! })?.id).toBe(question.id);
    }
    expect(KAIGO_2021_QUESTIONS[9]?.explanation).toContain("出題時点（令和3年度・令和4年1月30日実施）");
    expect(KAIGO_2021_QUESTIONS[67]?.topicTags).toEqual(["介護過程", "午前パート"]);
    expect(KAIGO_2021_QUESTIONS[68]?.topicTags).toEqual(["発達と老化の理解", "午後パート"]);
  });

  it("問36の公式図版と18問の共通事例を保持する", () => {
    const figures = source.questions.filter((question) => question.questionImages);
    expect(figures.map((question) => question.number)).toEqual([36]);
    const figureQuestion = figures[0]!;
    expect(figureQuestion.figureSource).toEqual({ file: figureQuestion.pdfFile, pdfPage: 2, printedPage: 23 });
    const image = figureQuestion.questionImages![0]!;
    const bytes = readFileSync(path.join(process.cwd(), "public", image.publicPath));
    expect(createHash("sha256").update(bytes).digest("hex")).toBe(image.sha256);
    for (const [first, last] of [[29, 30], [31, 32], [67, 68], [114, 116], [117, 119], [120, 122], [123, 125]] as const) {
      const group = source.questions.slice(first - 1, last);
      const opening = group[0]!.question.match(/〔事　例〕\n[^\n]+/)?.[0];
      expect(opening?.length).toBeGreaterThan(50);
      for (const question of group) expect(question.question).toContain(opening!);
    }
  });
});
