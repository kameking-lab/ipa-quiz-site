import { describe, expect, it } from "vitest";
import { CAREMANAGER_QUESTIONS } from "@/data/questions/caremanager";
import staging from "@/data/qualification-staging/caremanager/2026.json";
import sources from "@/data/qualification-staging/caremanager/manifest.json";
import official from "@/data/qualification-staging/caremanager/official-answers.json";
import audit from "@/data/qualification-staging/caremanager/source-audit.json";
import { EXAM_CONFIGS } from "@/lib/exam-config";
import { getChoiceKeys, isCompleteSelectionCorrect } from "@/lib/questions/answers";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";

describe("ケアマネ第29回", () => {
  const questions = CAREMANAGER_QUESTIONS.filter((question) => question.year === 2026);

  it("年度内の問番号と3分野の範囲を保つ", () => {
    expect(EXAM_CONFIGS.caremanager.yearRange.end).toBe(2026);
    expect(questions.map(({ qNumber }) => qNumber)).toEqual(Array.from({ length: 60 }, (_, index) => index + 1));
    expect(questions.map(({ category }) => category)).toEqual([
      ...Array(25).fill("介護支援分野"),
      ...Array(20).fill("保健医療サービスの知識等"),
      ...Array(15).fill("福祉サービスの知識等"),
    ]);
  });

  it("全60問の一次資料URLと回別の取得記録を保持する", () => {
    expect(staging).toHaveLength(60);
    for (const { id, primarySources } of staging) {
      expect(primarySources.length, id).toBeGreaterThan(0);
      expect(new Set(primarySources).size, id).toBe(primarySources.length);
      for (const url of primarySources) {
        expect(new URL(url).protocol, id).toBe("https:");
      }
    }
    expect(audit.retrievedAt).toBe("2026-11-06T22:38:43+09:00");
    expect(audit.round29.sha256VerifiedAt).toBe("2026-12-04");
  });

  it("全問を公式の組合せで採点し、出典と全肢解説を保持する", () => {
    const answerTable: Record<string, number[]> = official["2026"].answers;
    expect(Object.keys(answerTable)).toHaveLength(60);
    const questionUrl = sources.files.find(({ year, kind }) => year === 2026 && kind === "question")?.url;
    expect(questionUrl).toBeTruthy();

    for (const question of questions) {
      const { id, qNumber } = question;
      const numbers = answerTable[qNumber];
      const keys = getChoiceKeys(question.choices);
      const selection = numbers.map((number) => keys[number - 1]);
      expect(id).toBe(`caremanager-2026-annual-gakka-q${qNumber}`);
      expect(question, id).toMatchObject({
        officialAnswerNumber: numbers.join(","),
        requiredSelections: numbers.length,
        answer: selection,
        sourcePdfUrl: questionUrl,
        sourceAnswerUrl: official["2026"].answerUrls[0],
        hasImage: false,
      });
      expect(question.question, id).toMatch(new RegExp(`${numbers.length}つ選べ。$`));
      expect(keys, id).toHaveLength(5);
      expect(Object.keys(question.choiceExplanations ?? {}), id).toEqual(keys);
      expect(isPracticeReadyQuestion(question), id).toBe(true);
      expect(isCompleteSelectionCorrect(question.answer, selection, question.requiredSelections), id).toBe(true);
      expect(isCompleteSelectionCorrect(question.answer, selection.slice(1), question.requiredSelections), id).toBe(false);
    }
  });
});
