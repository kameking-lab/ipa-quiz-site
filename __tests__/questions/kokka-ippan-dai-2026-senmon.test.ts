import { describe, expect, it } from "vitest";
import { loadAdditionalPapers } from "@/data/questions/additional-papers";

const papers = loadAdditionalPapers("kokka-ippan-dai") ?? [];

// 人事院の正答番号表を問1から10問ずつ記載。
const keys = [
  {
    session: "senmon-butsuri",
    // https://www.jinji.go.jp/content/000018481.pdf#page=47
    answers: "4152213423 3432444422 3531125252 3214315424 5444342124",
    omitted: [],
  },
  {
    session: "senmon-doboku",
    // https://www.jinji.go.jp/content/000018479.pdf#page=34
    answers: "4152153232 3145215254 2231514415 3521532434",
    omitted: [],
  },
  {
    session: "senmon",
    // https://www.jinji.go.jp/content/000018472.pdf#page=90
    answers: "4435132415 1142334553 4223531145 3243233115 3455551241 3524421351 1254233521 2114435313",
    // 冊子に解答に必要な英文が掲載されていない問題。
    omitted: [55, 71, 72, 73, 74, 76, 77, 78, 79, 80],
  },
];

describe("2026年度 一般職（大卒程度）専門試験", () => {
  it.each(keys)("$session の公開問題と正答が一致する", ({ session, answers, omitted }) => {
    const expected = [...answers.replaceAll(" ", "")]
      .map((digit, index) => [index + 1, "アイウエオ"[Number(digit) - 1]] as const)
      .filter(([number]) => !omitted.includes(number));
    const actual = papers
      .filter((q) => q.year === 2026 && q.session === session)
      .sort((a, b) => a.qNumber - b.qNumber)
      .map((q) => [q.qNumber, q.answer]);
    expect(actual).toEqual(expected);
  });
});
