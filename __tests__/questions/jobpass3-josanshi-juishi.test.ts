import { expect, it } from "vitest";
import { JOBPASS3_QUESTIONS } from "@/data/questions/jobpass3";
import { JOSANSHI_QUESTIONS } from "@/data/questions/josanshi";
import review from "@/data/qualification-staging/juishi/2021-2023-academic-review.json";
import { JUISHI_QUESTIONS } from "@/data/questions/juishi";
import { choiceDisplayLabel } from "@/lib/questions/display";
import type { Question } from "@/lib/questions/types";

// One entry per printed question. A dash keeps an omitted slot from shifting later answers.
function checkPaper(questions: Question[], key: string) {
  const expected = key.trim().split(/\s+/).flatMap((entry, index) => {
    if (entry === "-") return [];
    const answer = entry.replace(/[1-5]/g, digit => "アイウエオ"[Number(digit) - 1]);
    return [[index + 1, answer]];
  });
  const actual = questions.sort((a, b) => a.qNumber - b.qNumber).map(q => [
    q.qNumber, Array.isArray(q.answer) ? q.answer.join("") : q.answer,
  ]);
  expect(actual).toEqual(expected);
}

it("ジョブパス3級 令和7年度後期は記事本文が非掲載の問題5を除く", () => {
  // https://bken.sgec.or.jp/img/jobpass-problem/r_07second-ans.pdf
  const paper = JOBPASS3_QUESTIONS.filter(q => q.year === 2025 && q.season === "late" && q.session === "gakka");
  checkPaper(paper, `
    イ ア ウ イ ウ   イ イ ア ウ イ   ア ウ ア イ イ   ウ イ ア イ イ
    - - - - -   ア イ ウ ア ウ   ア イ ウ イ ウ
  `);
});

it("第106回助産師は正答値表の空欄 A042 を除き午前・午後を収録する", () => {
  // https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp230524-04seitou.pdf
  const paper = JOSANSHI_QUESTIONS.filter(q => q.year === 2022);
  checkPaper(paper.filter(q => q.session === "am"), `
    1 3 2 4 1 4 1 4 2 4   2 3 3 4 4 1 4 1 2 2   1 3 3 4 2 2 4 5 2 2
    4 5 5 34 23 34 15 45 13 25   4 - 2 4 1 3 2 3 3 1   3 3 4 1 3
  `);
  checkPaper(paper.filter(q => q.session === "pm"), `
    4 1 1 3 4 2 1 4 3 3   4 4 2 3 4 3 1 4 3 2   5 3 2 5 4 45 12 24 45 15
    15 24 35 24 14 3 4 4 5 3   15 4 3 4 2 4 5 3 2 3   1 5 2 4 3
  `);
});

it("第77回獣医師の学説Aは採点除外の問37を除き、問63の両正答を保持する", () => {
  // https://www.maff.go.jp/j/syouan/tikusui/zyui/shiken/attach/pdf/shiken-146.pdf
  const paper = JUISHI_QUESTIONS.filter(q => q.year === 2025 && q.session === "mondai-a");
  checkPaper(paper, `
    5 1 4 1 2 3 2 1 5 3   5 4 2 4 5 4 4 3 1 2   3 2 3 3 4 2 1 1 2 2   2 4 4 3 2 3 - 5 4 2
    4 2 1 5 5 2 4 3 4 2   5 3 4 5 2 1 5 2 4 1   2 3 34 5 1 4 3 1 3 4   3 2 1 3 2 1 1 4 5 5
  `);
});

it.each([
  [2021, "1 3 2 1 1 2 4 5 2 3   4 1 2 5 5 4 1 4 2 4   5 4 3 1 1 2 5 3 3 14   2 2 1 5 4 2 1 3 4 1   4 2 3 2 3 4 2 3 2 1"],
  [2022, "1 4 2 2 5 2 1 3 3 3   5 2 3 5 3 5 3 1 3 1   5 24 2 2 3 3 1 1 4 3   5 4 1 4 1 2 1 4 3 1   1 5 4 2 2 2 24 5 5 4"],
  [2023, "1 3 5 4 1 5 2 5 5 4   3 1 2 1 4 2 3 5 2 2   1 1 1 3 2 4 3 4 4 3   4 3 2 3 4 5 1 3 5 25   3 2 1 5 2 1 2 5 5 4"],
] as const)("%s年度の獣医師必須50問は公式正答値を保持する", (year, answers) => {
  const paper = JUISHI_QUESTIONS.filter(q => q.year === year && q.session === "required");
  checkPaper(paper, answers);
  expect(paper.filter(q => Array.isArray(q.answer)).every(q => q.requiredSelections === 1)).toBe(true);
});

it.each([
  [2021, "mondai-a", `
    4 1 4 1 3 4 4 2 5 4   5 5 5 1 2 2 4 1 5 3   4 1 3 2 3 5 3 2 2 2   2 3 2 4 3 1 2 5 1 4
    5 2 4 1 3 1 3 5 5 1   5 3 5 - - 1 4 2 1 1   4 5 2 1 3 4 1 4 3 4   1 4 3 1 1 1 5 3 12 5
  `],
  [2021, "mondai-b", `
    1 3 2 4 5 2 2 3 1 3   5 5 5 2 2 5 5 2 3 4   3 5 2 2 4 5 4 4 2 -   1 3 4 3 5 3 3 1 5 4
    3 4 4 1 3 3 5 4 5 4   1 4 4 5 1 5 5 5 1 4   4 5 4 5 1 2 3 4 4 5   4 5 3 1 3 - 4 1 5 2
  `],
  [2022, "mondai-a", `
    1 2 2 3 5 2 5 4 1 2   12 1 3 4 1 5 3 2 5 2   4 2 1 4 2 1 2 5 3 5   2 2 1 4 3 4 5 5 4 3
    1 2 3 1 5 - 4 5 - 3   2 35 1 4 5 2 3 2 4 3   4 3 2 1 3 2 2 3 3 1   5 4 5 3 2 4 5 1 4 3
  `],
  [2022, "mondai-b", `
    3 5 2 5 2 2 3 5 4 3   1 2 2 4 34 1 3 3 4 2   2 1 5 2 5 1 4 1 3 2   3 2 4 2 2 2 2 5 4 5
    3 1 4 2 1 4 2 1 3 4   5 1 3 45 4 1 1 4 4 3   3 1 3 5 5 1 5 1 2 4   35 1 3 3 5 5 4 5 15 3
  `],
] as const)("%s年度の獣医師 %s は照合済みの公式正答値を保持する", (year, session, answers) => {
  // 第73回 shiken-14.pdf、第74回 shiken-28.pdf の2ページ目。
  const paper = JUISHI_QUESTIONS.filter(q => q.year === year && q.session === session);
  checkPaper(paper, answers);
  expect(paper.filter(q => Array.isArray(q.answer)).every(q => q.requiredSelections === 1)).toBe(true);
  expect(choiceDisplayLabel(paper[0], "オ")).toBe("5");
});

it("第75回獣医師の学説A・Bは照合済みの設問を公式正答値のとおり収録する", () => {
  // https://www.maff.go.jp/j/syouan/tikusui/zyui/shiken/attach/pdf/shiken-41.pdf#page=2
  const paper = JUISHI_QUESTIONS.filter(q => q.year === 2023);
  checkPaper(paper.filter(q => q.session === "mondai-a"), `
    4 1 2 1 2 2 4 1 4 3   3 3 4 1 5 2 4 5 3 4   1 4 5 4 3 2 5 5 4 1   3 3 4 1 1 5 2 5 5 2
    2 - 1 1 3 5 3 1 4 3   12 4 5 5 2 1 2 2 1 5   4 3 4 5 3 3 2 4 5 5   1 4 2 4 2 5 1 1 2 3
  `);
  checkPaper(paper.filter(q => q.session === "mondai-b"), `
    3 2 5 4 4 3 2 3 5 3   5 4 2 1 1 5 4 4 1 3   2 5 45 1 5 2 1 3 5 2   5 5 2 1 2 2 3 2 3 2
    1 4 3 5 4 2 3 3 4 4   5 1 3 4 1 2 2 1 1 5   4 1 5 5 1 4 5 1 2 1   4 3 4 3 3 5 5 3 2 4
  `);
  expect(paper.filter(q => Array.isArray(q.answer)).every(q => q.requiredSelections === 1)).toBe(true);
});

it("第73〜75回の要確認7問を演習に表示しない", () => {
  expect(review).toMatchObject({ publicationStatus: "staging", publicAllowed: false });
  const published = new Set(JUISHI_QUESTIONS.map(q => q.id));
  expect(review.questions).toHaveLength(7);
  expect(review.questions.every(q => q.needsReview && !published.has(q.id))).toBe(true);
});

it("第76回獣医師は必須と学説A・Bを公式正答値のとおり収録する", () => {
  // https://www.maff.go.jp/j/syouan/tikusui/zyui/shiken/attach/pdf/shiken-131.pdf
  const paper = JUISHI_QUESTIONS.filter(q => q.year === 2024);
  expect(paper).toHaveLength(208);
  expect(choiceDisplayLabel(paper.find(q => q.id === "juishi-76-hissu-q2")!, "オ")).toBe("5");
  expect(paper.find(q => q.id === "juishi-76-hissu-q39")?.explanation).toMatch(/^公式正答は1または2。/);
  expect(paper.find(q => q.id === "juishi-76-a-q52")?.explanation).toMatch(/^公式正答は1または5。/);
  checkPaper(paper.filter(q => q.session === "required"), `
    1 5 4 3 5 4 1 4 1 4   3 2 3 4 3 4 2 5 3 1
    4 4 1 3 4 5 3 5 2 2   2 2 1 4 2 2 5 1 12 1
    5 2 1 2 3 3 2 2 1 2
  `);
  checkPaper(paper.filter(q => q.session === "mondai-a"), `
    5 3 2 1 3 5 2 3 5 -   3 4 4 2 5 5 3 4 4 2
    4 3 1 4 2 3 3 3 4 4   1 5 4 5 1 4 1 3 3 4
    3 4 2 2 1 5 1 3 2 3   1 15 1 1 5 1 5 2 4 4
    5 4 3 1 - 4 3 3 1 2   3 3 2 3 4 3 1 4 4 4
  `);
  checkPaper(paper.filter(q => q.session === "mondai-b"), `
    5 2 1 4 5 3 3 4 2 3   3 1 1 4 4 2 3 4 1 5
    4 3 5 1 5 4 1 3 5 3   1 3 4 4 4 5 2 3 4 3
    3 1 2 4 3 4 5 1 2 4   4 3 5 4 2 3 3 5 1 2
    1 4 2 2 2 3 1 4 2 4   5 2 3 3 4 5 2 3 1 2
  `);
});
