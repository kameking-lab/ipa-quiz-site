import { describe, expect, it } from "vitest";
import gifu from "@/data/questions/kyoin-gifu/release-papers.json";
import gunma from "@/data/questions/kyoin-gunma/release-papers.json";
import hiroshima from "@/data/questions/kyoin-hiroshima/release-papers.json";
import { parseQuestionBlocks } from "@/components/quiz/QuestionBody";
import type { Question } from "@/lib/questions/types";
import { questionHeading } from "@/lib/seo/question-meta";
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

  it("岐阜の数学21・22で解答前に正規分布表を参照できる", () => {
    const questions = gifu.filter(q => q.session === "senmon-chu-sugaku" && [21, 22].includes(q.qNumber));
    expect(questions.map(q => q.answer)).toEqual(["ウ", "イ"]);
    for (const q of questions) {
      const table = parseQuestionBlocks(q.question).find(block => block.kind === "table");
      expect(table?.rows).toEqual(expect.arrayContaining([
        ["0.5", "0.1915", "1.5", "0.4332"],
        ["0.6", "0.2257", "1.6", "0.4452"],
        ["0.7", "0.2580", "1.7", "0.4554"],
      ]));
    }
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

  it("岐阜の中学校理科は図が非公開の解答欄を飛ばし、公式番号を保持する", () => {
    const science = gifu.filter(q => q.session === "senmon-chu-rika");
    expect(science.map(q => q.qNumber)).toEqual([11, 12, 13, 14, 15, 16, 18, 20, 21, 22, 23, 24, 25, 26, 28, 29, 30]);
    expect(science.map(q => "アイウエオカキク".indexOf(String(q.answer)) + 1).join("")).toBe("52352463523113162");
  });

  it("広島の栄養の全大問を収録し、献立例は採点基準の別紙を参照する", () => {
    const nutrition = hiroshima.filter(q => q.session === "senmon-eiyo");
    expect(nutrition).toHaveLength(20);
    expect(nutrition.find(q => "officialQuestionLabel" in q && q.officialQuestionLabel === "大問4 1"))
      .toMatchObject({ sourceAnswerUrl: expect.stringMatching(/676716\.pdf#page=4$/) });
  });

  it("同年度に複数科目がある場合も設問のURLが重複しない", () => {
    for (const data of [gifu, gunma, hiroshima]) {
      const paths = (data as unknown as Question[]).map(questionPagePath);
      expect(new Set(paths).size).toBe(paths.length);
    }
  });

  it.each([
    [261, "小学校 大問1(1)"],
    [182, "高等学校　物理 大問1(1)"],
  ])("群馬の教科専門 q%i の見出しには冊子の校種・科目を表示する", (qNumber, printed) => {
    const question = (gunma as Question[]).find(q => q.year === 2025 && q.session === "senmon" && q.qNumber === qNumber)!;
    expect(questionHeading(question)).toContain(`教科専門 ${printed}`);
  });
});
