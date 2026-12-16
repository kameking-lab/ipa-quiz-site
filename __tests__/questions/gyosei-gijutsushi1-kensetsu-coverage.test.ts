import { describe, expect, it } from "vitest";
import { GIJUTSUSHI1_KENSETSU_QUESTIONS } from "@/data/questions/gijutsushi1-kensetsu";
import { GYOSEI_QUESTIONS } from "@/data/questions/gyosei";
import { choiceDisplayLabel } from "@/lib/questions/display";

describe("公式問題冊子と正答表に基づく出題範囲", () => {
  // https://www.gyosei-shiken.or.jp/pdf/r4_mondai.pdf
  // https://www.gyosei-shiken.or.jp/pdf/r5_mondai.pdf
  it.each([
    { year: 2022, omitted: [1, 58, 59, 60] },
    { year: 2023, omitted: [1, 6, 56, 58, 59, 60] },
  ])("行政書士 $year 年度の公開問題を各1問ずつ収録する", ({ year, omitted }) => {
    const expected = Array.from({ length: 60 }, (_, i) => i + 1).filter(n => !omitted.includes(n));
    const questions = GYOSEI_QUESTIONS.filter(q => q.year === year && q.session === "gakka");
    expect(questions.map(q => q.qNumber).sort((a, b) => a - b)).toEqual(expected);
  });

  // https://www.engineer.or.jp/c_topics/011/attached/attach_11517_2.pdf
  it("技術士第一次試験 2025 年度建設部門は正答のないⅢ－13を除く全問を収録する", () => {
    const expected = Array.from({ length: 35 }, (_, i) => i + 1).filter(n => n !== 13);
    const questions = GIJUTSUSHI1_KENSETSU_QUESTIONS.filter(q => q.year === 2025 && q.session === "senmon");
    expect(questions.map(q => q.qNumber).sort((a, b) => a - b)).toEqual(expected);
  });

  it.each([
    { year: 2022, answers: "44355413252351322553535431442211132" },
    { year: 2023, answers: "34521534243231432532153152135445241" },
  ])("技術士第一次試験 $year 年度建設部門は照合済みの問題を公開する", ({ year, answers }) => {
    const questions = GIJUTSUSHI1_KENSETSU_QUESTIONS.filter(q => q.year === year && q.session === "senmon");
    expect(questions.map(q => [q.qNumber, q.answer])).toEqual(
      [...answers].map((answer, i) => [i + 1, "アイウエオ"[Number(answer) - 1]]),
    );
  });

  it("技術士第一次試験 2022 年度の選択肢を原本に合わせる", () => {
    const questions = GIJUTSUSHI1_KENSETSU_QUESTIONS.filter(q => q.year === 2022);
    expect(choiceDisplayLabel(questions.find(q => q.qNumber === 5)!, "オ")).toBe("⑤");
    expect(questions.find(q => q.qNumber === 15)?.choices?.ウ).toContain("溢水，湛水");
  });
});
