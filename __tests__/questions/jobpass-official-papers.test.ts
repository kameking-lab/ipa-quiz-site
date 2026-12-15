import { describe, expect, it } from "vitest";
import { getQuestionsForExam } from "@/lib/questions/get-questions";

const source = "https://bken.sgec.or.jp/img/jobpass-problem/";

// 7回とも公式解答表には35問分あり、公式問題PDFでは問題5（通し番号21〜25）の記事が省略されている。
const papers = [
  { paper: "04first", before: "イエアイウウエアアウエアウアウウウアイエ", after: "ウウアウアアイイアイ" },
  { paper: "04second", before: "アエアウウアウイアエアイウウアアウイウア", after: "ウアエイアウウアイア" },
  { paper: "05first", before: "ウイアイイウエウアイエイエイアアエウアウ", after: "イエアイウウアウアイ" },
  { paper: "05second", before: "アウイウアイウエウアアイイアアウアイウイ", after: "ウイアアウアウエウイ" },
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

  it("2025年度前期の派遣候補者一覧と日程表は問題6（2）だけに表示する", async () => {
    const table = "/questions/jobpass/2025-first/context-18-55.webp";
    const questions = await getQuestionsForExam("jobpass");

    expect(questions.filter(q => q.imageUrls?.includes(table)).map(q => q.id)).toEqual([
      "jobpass-2025-early-gakka-q27",
    ]);
  });
});
