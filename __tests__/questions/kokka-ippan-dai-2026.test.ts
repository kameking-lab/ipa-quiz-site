import { expect, it } from "vitest";
import { loadAdditionalPapers } from "@/data/questions/additional-papers";

const papers = loadAdditionalPapers("kokka-ippan-dai") ?? [];

// 人事院の正答番号表。農学問30は問題の模式図が非公開のため収録対象外。
it.each([
  // https://www.jinji.go.jp/content/000018483.pdf#page=27
  ["senmon-nogaku", "5121455454" + "4353152241" + "145211233-" + "3254231345"],
  // https://www.jinji.go.jp/content/000018484.pdf#page=38
  ["senmon-noson", "3213214434" + "3414312511" + "3424221235" + "3455255143"],
])("2026年度 %s の公開問題と正答がそろっている", (session, key) => {
  const questions = papers
    .filter(q => q.year === 2026 && q.session === session)
    .sort((a, b) => a.qNumber - b.qNumber);

  const expected = Array.from(key).flatMap((digit, index) =>
    digit === "-" ? [] : [{
      qNumber: index + 1,
      officialAnswerNumber: Number(digit),
      answer: "アイウエオ"[Number(digit) - 1],
    }],
  );
  expect(questions.map(({ qNumber, officialAnswerNumber, answer }) =>
    ({ qNumber, officialAnswerNumber: Number(officialAnswerNumber), answer }),
  )).toEqual(expected);
});
