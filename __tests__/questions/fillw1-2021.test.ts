import { describe, expect, it } from "vitest";
import { loadAdditionalPapers } from "@/data/questions/additional-papers";
import { ZENSHO_ECO_78_QUESTIONS } from "@/data/questions/zensho-eco-78";
import { ZENSHO_MARKETING_QUESTIONS } from "@/data/questions/zensho-marketing";
import { getChoiceKeys, isAcceptedAnswer } from "@/lib/questions/answers";
import { formatQuestionAnswerForDisplay, questionChoiceLabels } from "@/lib/questions/display";
import { displayQuestionExplanation } from "@/lib/questions/explanation-display";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { getQuestionsForExam } from "@/lib/questions/get-questions";
import { isNumericAnswerCorrect } from "@/lib/questions/numeric";
import type { ExamCode } from "@/lib/questions/types";
import { searchQuestions } from "@/lib/search/question-index";
import { getQuestionsByExamStrict } from "@/lib/seo/exam-meta";
import { questionRedirects } from "@/lib/seo/question-canonical";
import { questionPagePath } from "@/lib/seo/question-url";
import { renderExamsSitemapXml } from "@/lib/seo/sitemap-xml";
import { auditQuestionAnswer } from "@/scripts/audit-question-answer";

describe("2021年度の追加過去問", () => {
  it.each([
    ["kounin-geography", 12],
    ["kounin-physics", 35],
    ["kounin-science", 78],
    ["zensho-eco-79", 254],
    ["zensho-eco-80", 55],
    ["zensho-eco-81", 254],
    ["zensho-financial-statement-analysis", 65],
  ] satisfies [ExamCode, number][])("%s の照合済み問題を演習に出せる", (exam, expected) => {
    const questions = loadAdditionalPapers(exam)?.filter((question) => question.year === 2021) ?? [];

    expect(questions).toHaveLength(expected);
    expect(new Set(questions.map((question) => question.id)).size).toBe(expected);
    for (const question of questions) {
      expect(isPracticeReadyQuestion(question), question.id).toBe(true);
      expect(auditQuestionAnswer(question), question.id).toEqual([]);
      expect(question.sourceAnswerUrl, question.id).toMatch(/^https:\/\//);
      if (question.type === "multiple-choice") {
        expect(Object.keys(question.choiceExplanations ?? {}), question.id)
          .toEqual(Object.keys(question.choices ?? {}));
      }
      if (question.type === "descriptive") {
        expect(question.officialAnswerExample, question.id).toBe(true);
      }
    }
  });

  it("第36回マーケティングの新しい区分から既存の択一問題URLへ転送する", () => {
    const existing = ZENSHO_MARKETING_QUESTIONS.filter((question) => question.year === 2021);
    const added = ZENSHO_ECO_78_QUESTIONS.filter((question) => question.year === 2021);
    const redirects = questionRedirects([...added, ...existing]);

    expect(added).toHaveLength(50);
    expect(existing).toHaveLength(50);
    expect(Object.keys(redirects)).toHaveLength(41);
    for (const [index, question] of added.entries()) {
      const original = existing[index];
      expect(question.answer).toEqual(original.answer);
      expect(isPracticeReadyQuestion(question), question.id).toBe(true);
      if (question.type === "multiple-choice") {
        expect(redirects[questionPagePath(question)]).toBe(questionPagePath(original));
        expect(redirects[questionPagePath(original)]).toBeUndefined();
      } else {
        expect(question.officialAnswerExample, question.id).toBe(true);
      }
    }
  });

  it("高卒認定8冊で原本の数字を表示し、選択肢キーで採点する", () => {
    const booklets = new Set<string>();
    const exams = ["kounin-geography", "kounin-physics", "kounin-science"] as const;
    for (const exam of exams) {
      for (const question of loadAdditionalPapers(exam)?.filter((row) => row.year === 2021) ?? []) {
        booklets.add(question.sourcePdfUrl.split("#")[0]);
        const labels = Object.values(questionChoiceLabels(question));
        expect(labels, question.id).toEqual([...("①②③④⑤⑥⑦⑧".slice(0, labels.length))]);
        expect(formatQuestionAnswerForDisplay(question, question.answer), question.id)
          .toBe("①②③④⑤⑥⑦⑧"[Number(question.officialAnswerNumber) - 1]);
        expect(isAcceptedAnswer(question.answer, String(question.answer)), question.id).toBe(true);
      }
    }
    expect(booklets.size).toBe(8);
    const germination = loadAdditionalPapers("kounin-science")!.find((question) =>
      question.year === 2021 && question.question.includes("湿らせた脱脂綿"),
    )!;
    expect(germination.question).toContain("ア：暗所のまま");
    expect(questionChoiceLabels(germination)).toEqual({ ア: "①", イ: "②", ウ: "③", エ: "④" });
    expect(displayQuestionExplanation(germination, germination.explanation)).toContain("ウとエ");
  });

  it("財務諸表分析の記入式と選択式を採点する", () => {
    const questions = loadAdditionalPapers("zensho-financial-statement-analysis")!
      .filter((question) => question.year === 2021);
    const numeric = questions.filter((question) => question.type === "numeric");
    expect(numeric).toHaveLength(36);
    for (const question of numeric) {
      expect(isNumericAnswerCorrect(question, String(question.answer)), question.id).toBe(true);
      expect(isNumericAnswerCorrect(question, `${question.answer}1`), question.id).toBe(false);
    }
    const loss = numeric.find((question) => question.qNumber === 27)!;
    expect(isNumericAnswerCorrect(loss, "△１２．０")).toBe(true);
    expect(isNumericAnswerCorrect(loss, "12.0")).toBe(false);
    const choices = questions.filter((question) => question.type === "multiple-choice");
    expect(choices).toHaveLength(28);
    for (const question of choices) {
      for (const key of getChoiceKeys(question.choices)) {
        expect(isAcceptedAnswer(question.answer, key), question.id).toBe(key === question.answer);
      }
    }
  });

  it.each(["zensho-eco-79", "zensho-eco-81"] as const)("%s に第36回の旧科目を収録する", (exam) => {
    const questions = loadAdditionalPapers(exam)!.filter((question) => question.year === 2021);
    const counts = new Map<string, number>();
    for (const question of questions) {
      expect(question.subject, question.id).toBeTruthy();
      counts.set(question.subject!, (counts.get(question.subject!) ?? 0) + 1);
    }
    expect(Object.fromEntries(counts)).toEqual({
      "ビジネス基礎": 49,
      "マーケティング": 50,
      "経済活動と法": 55,
      "ビジネス経済A": 50,
      "ビジネス経済B": 50,
    });
    expect(questions.find((question) => question.answer === "必要的")?.modelAnswer).toContain("絶対的");
  });

  it("年度ページのサイトマップ、演習、検索に追加した回が出る", async () => {
    const sitemap = renderExamsSitemapXml();
    const additions = [
      ["kounin-geography", 12],
      ["kounin-physics", 35],
      ["kounin-science", 78],
      ["zensho-eco-78", 50],
      ["zensho-eco-79", 254],
      ["zensho-eco-80", 55],
      ["zensho-eco-81", 254],
      ["zensho-financial-statement-analysis", 65],
    ] satisfies [ExamCode, number][];
    for (const [exam, expected] of additions) {
      const seo = getQuestionsByExamStrict(exam).filter((question) => question.year === 2021);
      const practice = (await getQuestionsForExam(exam)).filter((question) => question.year === 2021);
      expect(seo, exam).toHaveLength(expected);
      expect(practice.map((question) => question.id), exam).toEqual(seo.map((question) => question.id));
      for (const season of new Set(seo.map((question) => question.season))) {
        const edition = seo.filter((question) => question.season === season);
        const ids: string[] = [];
        for (let offset = 0; offset < edition.length; offset += 60) {
          const search = await searchQuestions({ exam, year: 2021, season, limit: 60, offset });
          expect(search.total, exam).toBe(edition.length);
          ids.push(...search.hits.map((hit) => hit.id));
        }
        expect(ids.sort(), exam).toEqual(edition.map((question) => question.id).sort());
        expect(sitemap).toContain(`/${exam}/2021-${season}</loc>`);
      }
    }
  });
});
