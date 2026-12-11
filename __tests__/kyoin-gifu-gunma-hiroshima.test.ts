import { describe, expect, it } from "vitest";
import gifu from "@/data/questions/kyoin-gifu/release-papers.json";
import gunma from "@/data/questions/kyoin-gunma/release-papers.json";
import hiroshima from "@/data/questions/kyoin-hiroshima/release-papers.json";
import type { Question } from "@/lib/questions/types";
import { questionPagePath } from "@/lib/seo/question-url";

describe("教員採用試験の教科専門", () => {
  it("岐阜の中高共通問題と校種別の問題を解答欄に対応させる", () => {
    const middle = gifu.filter(q => q.session === "senmon-chu-sugaku");
    const high = gifu.filter(q => q.session === "senmon-ko-sugaku");
    expect(middle.map(q => q.qNumber)).toEqual(Array.from({ length: 30 }, (_, i) => i + 11));
    expect(middle.find(q => q.qNumber === 23)).toMatchObject({ answer: ["ウ", "エ"], requiredSelections: 2 });
    expect(middle.filter(q => q.type === "numeric").map(q => q.answer).join("")).toBe("6767623138621");
    expect(middle.slice(-3).map(q => q.answer)).toEqual(["ウ", "オ", "エ"]);
    expect(high.map(q => [q.qNumber, q.answer])).toEqual([[38, "ウ"], [39, "ア"], [40, "エ"]]);
  });

  it("群馬の一般教養・教職の訂正版と全員正答の扱いを保持する", () => {
    const common = gunma.filter(q => q.year === 2025 && q.session === "kyotsu");
    expect(common).toHaveLength(37);
    expect(common.every(q => q.sourcePdfUrl.endsWith("/720092.pdf"))).toBe(true);
    expect(common.find(q => q.qNumber === 14)).toMatchObject({
      officialScoring: { kind: "credit-for-all" },
      sourceAnswerUrl: "https://www.pref.gunma.jp/site/houdou/713945.html",
    });
  });

  it("広島の中学校数学で複数選択の正答を保持する", () => {
    const math = hiroshima.filter(q => q.year === 2026 && q.session === "senmon-chu-sugaku");
    expect(math).toHaveLength(26);
    expect(math.find(q => "officialQuestionLabel" in q && q.officialQuestionLabel === "大問9 2"))
      .toMatchObject({ answer: ["ア", "ウ"], requiredSelections: 2 });
  });

  it("同年度に複数科目がある場合も設問のURLが重複しない", () => {
    for (const data of [gifu, gunma, hiroshima]) {
      const paths = (data as unknown as Question[]).map(questionPagePath);
      expect(new Set(paths).size).toBe(paths.length);
    }
  });
});
