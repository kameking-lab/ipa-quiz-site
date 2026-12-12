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

  it("岐阜の教科専門は公式の解答番号に合わせ、非公開資料が必要な番号を除く", () => {
    for (const [session, expected] of [
      ["senmon-chu-gijutsu", "5434123213425332-142"],
      ["senmon-chu-ongaku", "35-1522412---3---544"],
      ["senmon-chu-kokugo", "------1----------342"],
      ["senmon-yogo", "34315-1-24---1433-4-"],
      ["senmon-eiyo", "34123352133222-52--5"],
      ["senmon-chu-bijutsu", "-12-4---536-42-53512"],
      ["senmon-ko-kogyo-denki", "4432123321"],
      ["senmon-ko-kogyo-kenchiku", "3314251313"],
      ["senmon-ko-kogyo-kagaku", "2534134-31"],
      ["senmon-ko-kogyo-design", "3345342535"],
      ["senmon-chu-eigo", "543--------------234"],
      ["senmon-ko-shodo", "-----------252--6---"],
      ["senmon-chu-shakai", "2--6-------4--5--634"],
      ["senmon-ko-chiri", "-6------"],
      ["senmon-ko-butsuri", "31645224"],
      ["senmon-ko-kagaku", "-5755261"],
      ["senmon-ko-seibutsu", "1-523--6"],
      ["senmon-ko-katei", "624"],
      ["senmon-ko-ongaku", "4--"],
      ["senmon-ko-bijutsu", "232"],
    ] as const) {
      const keys = gifu.filter(q => q.session === session).map(q => [q.qNumber, q.answer]);
      const official = Array.from(expected, (digit, index) =>
        [31 - expected.length + index, "アイウエオカキク"[Number(digit) - 1]]
      ).filter(([, answer]) => answer !== undefined);
      expect(keys).toEqual(official);
    }
  });

  it("岐阜の工業では共通問題と機械系の公開番号を区別する", () => {
    const keys = (session: string) => gifu.filter(q => q.session === session).map(q => [q.qNumber, q.answer]);
    expect(keys("senmon-ko-kogyo")).toEqual([[15, "ア"], [16, "エ"], [17, "エ"], [18, "ウ"], [19, "エ"], [20, "オ"]]);
    expect(keys("senmon-ko-kogyo-kikai")).toEqual([[22, "エ"], [24, "エ"], [25, "イ"], [27, "ウ"], [28, "エ"], [29, "オ"]]);
  });

  it("岐阜の高校商業は解答番号21の複数正答を保持する", () => {
    const commerce = gifu.filter(q => q.session === "senmon-ko-shogyo");
    expect(commerce.map(q => q.officialAnswerNumber)).toEqual([
      2, 1, 3, 4, 5, 2, 4, 3, 1, 2, "②⑥", 4, 5, 2, 1, 3, 5, 1, 3, 3,
    ]);
    expect(commerce.find(q => q.qNumber === 21)).toMatchObject({ answer: ["イ", "カ"], requiredSelections: 2 });
  });

  it("群馬の中高数学・高校福祉・高校情報・特別支援・養護は既存の小問を含めて解答例に対応させる", () => {
    for (const [file, count] of [["683282", 23], ["683297", 22], ["683304", 34], ["683305", 35], ["683312", 24], ["683313", 19]] as const) {
      const questions = gunma.filter(q => q.year === 2025 && q.sourcePdfUrl.includes(`/${file}.pdf`));
      expect(questions).toHaveLength(count);
      expect(new Set(questions.map(q => q.id)).size).toBe(count);
    }
  });

  it("広島の家庭は食品群の分類に応じて同じ材料表の解答を区別する", () => {
    for (const [session, answer] of [
      ["senmon-chu-katei", "小麦粉（薄力粉）、砂糖。"],
      ["senmon-ko-katei", "小麦粉（薄力粉）、砂糖、バター。"],
    ] as const) {
      const items = hiroshima.filter(q => q.session === session &&
        "officialQuestionLabel" in q && q.officialQuestionLabel === "大問2 2（5）");
      expect(items.map(q => q.answer)).toEqual([answer]);
    }
  });

  it("同年度に複数科目がある場合も設問のURLが重複しない", () => {
    for (const data of [gifu, gunma, hiroshima]) {
      const paths = (data as unknown as Question[]).map(questionPagePath);
      expect(new Set(paths).size).toBe(paths.length);
    }
  });
});
