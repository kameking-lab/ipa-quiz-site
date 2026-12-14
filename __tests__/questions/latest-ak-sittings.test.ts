import { describe, expect, it } from "vitest";
import { AMATEUR2_QUESTIONS } from "@/data/questions/amateur2";
import amateurNovember from "@/data/questions/amateur2/2026-november.json";
import kansaiPapers from "@/data/questions/dokugeki-kansai/release-papers.json";
import { KOKU_TOKU_QUESTIONS } from "@/data/questions/koku-toku";
import aviationLaw from "@/data/questions/koku-toku/2026-october-houki.json";
import aviationEngineering from "@/data/questions/koku-toku/2026-october-kogaku.json";
import { EXAM_CONFIGS } from "@/lib/exam-config";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { normalizeQuestionData } from "@/lib/questions/native-b";
import { auditQuestionAnswer } from "@/scripts/audit-question-answer";
import { checkQuestionQuality } from "@/scripts/lib/question-quality";

describe("2026年度の追加問題", () => {
  it("固定出典を確認するまで無線2試験の候補を公開用配列から外す", () => {
    const groups = [
      { raw: amateurNovember, pool: AMATEUR2_QUESTIONS, count: 28 },
      { raw: [...aviationLaw, ...aviationEngineering], pool: KOKU_TOKU_QUESTIONS, count: 21 },
    ];

    for (const { raw, pool, count } of groups) {
      expect(raw).toHaveLength(count);
      const ids = new Set(pool.map(question => question.id));
      for (const data of raw) {
        const question = normalizeQuestionData(data);
        expect(auditQuestionAnswer(question)).toEqual([]);
        expect(question.needsReview).toBe(true);
        expect(question.publicAllowed).toBe(false);
        expect(isPracticeReadyQuestion(question)).toBe(false);
        expect(ids.has(question.id)).toBe(false);
      }
    }
  });

  it("法規A-13の送信終了符号をイとし、公式採点の確認を保留する", () => {
    const data = amateurNovember.find(question => question.officialQuestionLabel === "A-13" && question.session === "houki");
    expect(data?.answer).toBe("イ");
    expect(data?.choices?.イ).toBe("AR／・－・－・");
    expect(data?.officialAnswerNumber).toBeUndefined();
    expect(data?.needsReview).toBe(true);
    expect(data?.publicAllowed).toBe(false);
  });

  it("関西広域連合の2種別で正答番号、全肢解説、年度別出典を保持する", () => {
    const answers = [
      5, 3, 5, 1, 2, 1, 2, 3, 4, 2,
      3, 4, 2, 5, 3, 4, 3, 3, 1, 4,
      5, 5, 2, 3, 2, 4, 3, 4, 1, 4,
      1, 3, 2, 2, 5, 3, 3, 4, 1, 1,
      4, 2, 1, 5, 5, 2, 4, 2, 3, 1,
    ];
    const config = EXAM_CONFIGS["dokugeki-kansai"];
    expect(config.yearRange.end).toBe(2026);
    const numbers = Array.from({ length: 50 }, (_, index) => index + 1);
    const added = kansaiPapers.filter(question => question.year === 2026).map(normalizeQuestionData);
    expect(added).toHaveLength(100);
    expect(new Set(added.map(question => question.id)).size).toBe(100);

    for (const [session, file] of [
      ["dokugeki-ippan", "01_R8dokugekishiken_ippan.pdf"],
      ["dokugeki-tokutei", "03_R8dokugekishiken_tokutei.pdf"],
    ] as const) {
      const paper = added.filter(question => question.session === session);
      expect(paper.map(question => question.qNumber)).toEqual(numbers);
      for (const question of paper) {
        expect(question.year).toBeGreaterThanOrEqual(config.yearRange.start);
        expect(question.year).toBeLessThanOrEqual(config.yearRange.end);
        const official = answers[question.qNumber - 1]!;
        expect(question.officialAnswerNumber).toBe(official);
        expect(question.answer).toBe("アイウエオ"[official - 1]);
        expect(question.sourcePdfUrl).toContain(file);
        expect(question.sourceAnswerUrl).toContain("R8dokugekishiken_seitourei.pdf");
        expect(checkQuestionQuality(question, () => false)).toEqual([]);
        expect(auditQuestionAnswer(question)).toEqual([]);
        expect(isPracticeReadyQuestion(question)).toBe(true);
      }
    }
  });
});
