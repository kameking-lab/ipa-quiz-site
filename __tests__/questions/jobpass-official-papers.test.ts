import { describe, expect, it } from "vitest";
import { getQuestionsForExam } from "@/lib/questions/get-questions";

const source = "https://bken.sgec.or.jp/img/jobpass-problem/";

// 問題5（通し番号21〜25）は、3回とも公式冊子に読解用の新聞記事が掲載されていない。
const papers = [
  { paper: "06first", before: "イウイエウイアアエウイアエイイウイエアア", after: "イイアアウイアウアウ" },
  { paper: "06second", before: "ウイアウエイアアウイアウイウエウアエイア", after: "ウウイアエイイウイア" },
  { paper: "07first", before: "アイイアウイウウアエイアウウエイアウアエ", after: "アエイウウウウエエイ" },
];

describe("ジョブパス2級の公式問題と正答", () => {
  it.each(papers)("r_$paper-2.pdf の問題1〜4・6〜7を収録する", async ({ paper, before, after }) => {
    const questions = (await getQuestionsForExam("jobpass"))
      .filter(q => q.sourcePdfUrl?.split("#")[0] === `${source}r_${paper}-2.pdf`)
      .sort((a, b) => a.qNumber - b.qNumber);

    expect(questions.map(q => [q.qNumber, q.answer])).toEqual([
      ...Array.from(before, (answer, i) => [i + 1, answer]),
      ...Array.from(after, (answer, i) => [i + 26, answer]),
    ]);
    for (const q of questions) {
      expect(q.sourceAnswerUrl?.split("#")[0]).toBe(`${source}r_${paper}-ans.pdf`);
      expect(q.choices).toHaveProperty(q.answer as string);
    }
  });
});
