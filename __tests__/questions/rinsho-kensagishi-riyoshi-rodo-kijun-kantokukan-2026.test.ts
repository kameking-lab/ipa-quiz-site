import { expect, it } from "vitest";
import { getQuestionsForExam } from "@/lib/questions/get-questions";

const range = (start: number, end: number) =>
  Array.from({ length: end - start + 1 }, (_, i) => start + i);

// 公開時の絞り込みと追加問題の読込みを経た後の出題範囲を確認する。
it.each([
  // 第72回午後問28は採点対象外。
  ["rinsho-kensagishi", "annual", "pm", range(1, 100).filter(n => n !== 28)],
  ["riyoshi", "first", "gakka", range(1, 55)],
  // 基礎能力の問1〜10は公式冊子に本文が掲載されていない。
  ["rodo-kijun-kantokukan", "annual", "kiso", range(11, 30)],
  ["rodo-kijun-kantokukan", "annual", "special-a", range(1, 48)],
  ["rodo-kijun-kantokukan", "annual", "special-b", range(1, 46)],
] as const)("%s 2026 %s %s の公開・採点対象の問題番号が重複なくそろう", async (exam, season, session, expected) => {
  const questions = await getQuestionsForExam(exam);
  const numbers = questions
    .filter(q => q.year === 2026 && q.season === season && q.session === session)
    .map(q => q.qNumber)
    .sort((a, b) => a - b);
  expect(numbers).toEqual(expected);
});
