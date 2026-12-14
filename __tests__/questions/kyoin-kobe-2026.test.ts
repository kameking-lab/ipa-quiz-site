import { expect, it } from "vitest";
import papers from "@/data/questions/kyoin-kobe/release-papers.json";
import { choiceDisplayLabel, formatQuestionAnswerForDisplay } from "@/lib/questions/display";
import { configuredPracticeSessionLabel } from "@/lib/questions/practice-session";
import type { Question } from "@/lib/questions/types";
import { buildQuestionJsonLd } from "@/lib/seo/question-jsonld";
import { questionPagePath } from "@/lib/seo/question-url";

it("神戸市特別支援の全45解答欄を照合し、⓪を最後の選択肢に対応させる", () => {
  expect(configuredPracticeSessionLabel("senmon-tokushi", "kyoin-kobe")).toBe("専門教科（特別支援学校）");
  const rows = papers.filter((q) => q.year === 2026 && q.session === "senmon-tokushi");
  const key = "15533941" + "560153136985" + "52153" + "8672414" + "4072351738420";
  expect(rows.map((q) => q.officialAnswerNumber).join("")).toBe(key);
  rows.forEach((q, i) => {
    expect(q.qNumber).toBe(i + 1);
    expect(q.answer).toBe("アイウエオカキクケコ"[(Number(key[i]) || 10) - 1]);
    expect(Object.keys(q.choices ?? {})).toContain(q.answer);
    expect(Object.keys(q.choiceExplanations ?? {})).toEqual(Object.keys(q.choices ?? {}));
  });
});

const answerKeys = {
  "senmon-youchien": "1 4 1 5 3 4 9 5 7 0 1 6 2 3 8 126 1568 124 1 4 4 1 2 2 3 1 4 1 4 3 1 5 4 2 1 2 5 3 34689 4 2 1 3 2 1 3 4 3 4 2 2 1 2 1 2 2 1 1 4 1 1 2 4 1 1 0 3 9 2",
};
for (const [session, key] of Object.entries(answerKeys)) {
  it(`神戸市の${session}で公式解答と選択肢の対応を確認する`, () => {
    const rows = papers.filter((q) => q.year === 2026 && q.session === session);
    const answers = key.split(" ");
    expect(rows).toHaveLength(answers.length);
    expect(new Set(rows.map((q) => q.officialQuestionLabel)).size).toBe(rows.length);
    rows.forEach((q, i) => {
      expect(q.qNumber).toBe(i + 1);
      expect(String(q.officialAnswerNumber).replaceAll("・", "")).toBe(answers[i]);
      const expected = Array.from(answers[i], (n) => "アイウエオカキクケコ"[(Number(n) || 10) - 1]);
      expect([q.answer].flat()).toEqual(expected);
      expect(Object.keys(q.choices ?? {})).toEqual(expect.arrayContaining(expected));
      expect(Object.keys(q.choiceExplanations ?? {})).toEqual(Object.keys(q.choices ?? {}));
    });
  });
}

it.each([
  ["senmon-tokushi", "11"],
  ["senmon-tokushi", "34"],
  ["senmon-tokushi", "45"],
  ["senmon-youchien", "10"],
  ["senmon-youchien", "92"],
])("神戸市の%sの解答番号%sは選択肢と正答を0で表示する", (session, label) => {
  const question = (papers as Question[]).find(q => q.year === 2026 && q.session === session && q.officialQuestionLabel === label)!;
  expect(question.officialAnswerNumber).toBe(0);
  expect(question.answer).toBe("コ");
  expect(choiceDisplayLabel(question, "ケ")).toBe("9");
  expect(choiceDisplayLabel(question, "コ")).toBe("0");
  expect(formatQuestionAnswerForDisplay(question, question.answer)).toBe("0");

  const graph = buildQuestionJsonLd({
    question, pageUrlAbs: `https://www.kakomon-ai.jp${questionPagePath(question)}`, title: question.question,
  })["@graph"];
  expect(graph[0]).toMatchObject({ hasPart: { acceptedAnswer: { text: `0: ${question.choices?.コ}` } } });
});
