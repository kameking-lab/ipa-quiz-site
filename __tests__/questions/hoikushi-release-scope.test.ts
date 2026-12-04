import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { HOIKUSHI_QUESTIONS, HOIKUSHI_2026_EARLY_QUESTIONS, HOIKUSHI_2026_LATE_QUESTIONS } from "@/data/questions/hoikushi";
import { questionChoiceLabels } from "@/lib/questions/display";
import { getQualificationByExamCode } from "@/lib/qualifications/catalog";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { isReferenceOnlyQuestionId } from "@/lib/questions/assessment";

describe("保育士の案内と公開年度の一致", () => {
  it("演習可能な公開問題は令和5年度前期〜令和8年度後期の8回・1,104問・9科目である", () => {
    const ready = HOIKUSHI_QUESTIONS.filter(isPracticeReadyQuestion);
    expect([...new Set(ready.map((q) => `${q.year}-${q.season}`))].sort()).toEqual(["2023-early", "2023-late", "2024-early", "2024-late", "2025-early", "2025-late", "2026-early", "2026-late"]);
    expect(ready).toHaveLength(1104);
    expect(new Set(ready.map((q) => q.session)).size).toBe(9);
    for (const question of ready) {
      const basisYear = question.season === "early" ? question.year - 1 : question.year;
      expect(question.lawReferenceDate).toBe(`${basisYear}-04-01`);
    }
  });
  it("令和8年度後期は公式の全員正解を正答番号なしで掲載する", () => {
    expect(HOIKUSHI_2026_LATE_QUESTIONS).toHaveLength(157);
    expect(HOIKUSHI_2026_LATE_QUESTIONS.filter(q => isReferenceOnlyQuestionId(q.id))).toHaveLength(2);
    expect(HOIKUSHI_2026_LATE_QUESTIONS.filter(q => q.officialScoring?.kind === "credit-for-all").map(q => ({
      id: q.id, answer: q.answer, officialAnswerNumber: q.officialAnswerNumber,
    }))).toEqual([
      { id: "hoikushi-2026-late-shakai-fukushi-q16", answer: [], officialAnswerNumber: null },
      { id: "hoikushi-2026-late-kodomo-hoken-q18", answer: [], officialAnswerNumber: null },
    ]);
  });
  it("令和8年度前期の社会福祉では、選択肢を本文の末尾に重ねずに番号で表示する", () => {
    const corrected = HOIKUSHI_2026_EARLY_QUESTIONS.filter(q =>
      q.session === "shakai-fukushi" && [4, 5, 7, 8, 11, 19].includes(q.qNumber),
    );
    expect(corrected).toHaveLength(6);
    for (const question of corrected) {
      expect(question.question).not.toMatch(/\n[ 　]*[5５][.． 　]/u);
      expect(Object.values(questionChoiceLabels(question))).toEqual(["1", "2", "3", "4", "5"]);
    }
  });
  it("公開紹介は収録範囲どおりで、転載許諾を先取りしない", () => {
    const entry = getQualificationByExamCode("hoikushi");
    expect(entry?.officialReuseTermsUrl).toBe("https://www.hoyokyo.or.jp/terms/");
    expect(entry?.reuseSummary).toContain("8回分・1,106問");
    expect(entry?.reuseSummary).not.toMatch(/許諾|転載|利用条件|利用規約|無断使用|選択科目/u);
    const seo = readFileSync(path.join(process.cwd(), "lib/seo/exam-meta.ts"), "utf8");
    const description = seo.split("\n").find((value) => value.trimStart().startsWith("hoikushi:"));
    expect(description).toContain("令和5年度前期〜令和8年度後期の8回分・1,106問収録");
    const home = readFileSync(path.join(process.cwd(), "lib/home/home-directory.ts"), "utf8");
    const line = home.split("\n").find((value) => value.includes('code: "hoikushi"'));
    expect(line).toContain("令和5〜8年度の筆記8回分1,106問");
  });
});
