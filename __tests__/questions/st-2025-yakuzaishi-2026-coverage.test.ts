import { describe, expect, it } from "vitest";
import { ST_QUESTIONS } from "@/data/questions/st";
import { YAKUZAISHI_QUESTIONS } from "@/data/questions/yakuzaishi";
import { isCompleteSelectionCorrect } from "@/lib/questions/answers";
import type { Question } from "@/lib/questions/types";

function expectRange(questions: Question[], first: number, last: number) {
  expect(questions.map(q => q.qNumber).sort((a, b) => a - b)).toEqual(
    Array.from({ length: last - first + 1 }, (_, i) => first + i),
  );
}

describe("令和7年度春期 ITストラテジスト試験", () => {
  const spring = ST_QUESTIONS.filter(q => q.year === 2025 && q.season === "spring");

  it.each([
    ["am1", 30], ["am2", 25], ["pm1", 3], ["pm2", 2],
  ] as const)("%s の大問を欠番・重複なく収録する", (session, count) => {
    expectRange(spring.filter(q => q.session === session), 1, count);
  });
});

describe("第111回薬剤師国家試験 薬学実践問題", () => {
  const practical = YAKUZAISHI_QUESTIONS.filter(
    q => q.year === 2026 && q.season === "annual" && q.session === "practical",
  );

  it("2日目の3冊を通して問196〜345を一度ずつ収録する", () => {
    expectRange(practical, 196, 345);
    expect(practical.filter(q => q.officialScoring?.kind === "excluded").map(q => q.qNumber))
      .toEqual([199]);
  });

  // 厚生労働省 正答表 p.2 https://www.mhlw.go.jp/content/001677933.pdf
  it("問287は選択肢1・2・3のうち任意の2つで正解とする", () => {
    const q = practical.find(q => q.qNumber === 287)!;
    const correct = (keys: string[]) => isCompleteSelectionCorrect(
      q.answer, keys, q.requiredSelections, q.acceptedAnswerCombinations,
    );
    expect(correct(["ア", "イ"])).toBe(true);
    expect(correct(["ア", "ウ"])).toBe(true);
    expect(correct(["イ", "ウ"])).toBe(true);
    expect(correct(["ア", "エ"])).toBe(false);
    expect(correct(["ア", "イ", "ウ"])).toBe(false);
  });
});
