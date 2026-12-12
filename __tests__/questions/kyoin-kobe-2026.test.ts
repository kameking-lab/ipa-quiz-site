import { expect, it } from "vitest";
import papers from "@/data/questions/kyoin-kobe/release-papers.json";
import { configuredPracticeSessionLabel } from "@/lib/questions/practice-session";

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

it("神戸市中高数学はマーク不要の24番を除き全桁が正答表と一致する", () => {
  const rows = papers.filter((q) => q.year === 2026 && q.session === "senmon-chuko-sugaku");
  const key = "41237241916112842123116" + "13350905700123001685502"
    + "892302224327713380423124172416132356"
    + "3518665181612010067112" + "351213166563651979" + "2212131641192";
  expect(rows.map((q) => q.officialAnswerNumber).join("")).toBe(key);
  const labels = rows.flatMap((q) => {
    const [first, last = first] = String(q.officialQuestionLabel).split("～").map(Number);
    return Array.from({ length: last - first + 1 }, (_, i) => first + i);
  });
  expect(labels).toEqual(Array.from({ length: 136 }, (_, i) => i + 1).filter((n) => n !== 24));
});

const answerKeys = {
  "senmon-youchien": "1 4 1 5 3 4 9 5 7 0 1 6 2 3 8 126 1568 124 1 4 4 1 2 2 3 1 4 1 4 3 1 5 4 2 1 2 5 3 34689 4 2 1 3 2 1 3 4 3 4 2 2 1 2 1 2 2 1 1 4 1 1 2 4 1 1 0 3 9 2",
  "senmon-chuko-kokugo": "4 1 2 5 3 4 2 2 1 2 5 4 2 4 5 4 5 2 5 5 4 3 5 3 4 1 3 4 1 2 3 4 1 2 5 3 2 3",
  "senmon-chuko-shakai": "3 5 4 1 2 4 3 6 4 1 5 5 5 2 3 4 5 3 1 3 3 4 2 6 4 2 5 3 2 2 1 2 4 3 5 3 1 3 5 5 1",
  "senmon-chuko-sugaku": "4 1 2 3 7 2 4 - - - - - - - - 2 - - - - - - - - - - - - - - - -",
  "senmon-chuko-rika": "4 1 2 4 1 2 - - - - 4 - 4 - - - 4 - - - - 2 - - - - 4 2 4 4 2 2 5 1 3 - 2 2 4 4 6 3 4 2 1 6 3 1 - - 1 5 - - 4 3",
  "senmon-chuko-ongaku": "4 1 2 5 3 3 5 2 1 5 4 3 3 5 4 2 5 3 5 1 4 2 3 1 2 2 3 5 2 5 2 4 4 3 3 5 2 4 4 3 5 1 3 4 1 3 4 3 2 3 4 4 4 4 4 2 1 4 1 3 5 3 3",
  "senmon-chuko-bijutsu": "3 5 4 3 2 4 4 4 3 2 1 3 4 5 1 5 5 4 5 234 3 4 2 3 1 2 4 5 4 3 1 1 1 3 2 3 5 4 2 3 1 4 1 1 2 5 3 1 4 4 3 1 4 5 1",
  "senmon-chuko-hotai": "4 1 2 1 4 3 2 1 5 2 3 2 4 4 1 5 4 2 2 5 4 2 5 5 3 3 4 4 3 5 3 5 1 4 5 1 2 4 3 3 1 3 4 5 3 2 4 2 5 3 4 2 5",
  "senmon-chu-gijutsu": "4 1 2 1 1 1 5 3 1 2 4 5 4 3 2 3 1 5 3 3 2 4 5 1 2 5 3 4 2 4 1 1 2 2 4 5 1",
  "senmon-chuko-katei": "4 1 2 5 1 5 1 6 2 3 3 4 2 5 4 1 5 3 1 2 2 4 4 3 1 5 4 4 5 1 3 4 4 2 5 5 3 4 2 1 2 6 2",
  "senmon-chuko-eigo": "4 1 2 3 3 5 2 1 3 4 1 4 - - - - - 2 4 4 2 2 4 2",
  "senmon-yougo": "4 3 5 4 1 4 3 2 5 4 5 2 4 5 2 4 5 5 1 2 5 3 1 4 1 4 3 2 3 2 2 3 1 3 3 3 3 3",
  "senmon-eiyou": "5 3 5 7 8 5 6 4 1 3 5 7 8 6 5 8 5 3 125 6 5 7 4 3 2 8 3 7 3 4 1 2 4 5 5 2 3 9 5 6 5 6 4 7 6 4 5 4 2 4",
  "senmon-koko-kogyo": "2 5 - - 4 - 3 1 2 4 5 5 5 3 1 2 - - - 4 2 3 3 2 4 5 1 3 1 3 4 - - 4",
  "senmon-koko-shogyo": "2 4 1 - 2 4 - 3 3 - 3 - 2 1 1 2 5 4 2 5 4 3 1 4 - - - - - - 5 - - - 4 3 5 1 2 4 2 4 5 5 4 3 1 2 2",
};
for (const [session, key] of Object.entries(answerKeys)) {
  it(`神戸市の${session}で公式解答と選択肢の対応を確認する`, () => {
    const rows = papers.filter((q) => q.year === 2026 && q.session === session);
    const answers = key.split(" ");
    expect(rows).toHaveLength(answers.length);
    expect(new Set(rows.map((q) => q.officialQuestionLabel)).size).toBe(rows.length);
    rows.forEach((q, i) => {
      expect(q.qNumber).toBe(i + 1);
      if (answers[i] === "-") {
        expect(q.type).toBe("descriptive");
        expect(q.answer).toBeTruthy();
        return;
      }
      expect(String(q.officialAnswerNumber).replaceAll("・", "")).toBe(answers[i]);
      const expected = Array.from(answers[i], (n) => "アイウエオカキクケコ"[(Number(n) || 10) - 1]);
      expect([q.answer].flat()).toEqual(expected);
      expect(Object.keys(q.choices ?? {})).toEqual(expect.arrayContaining(expected));
      expect(Object.keys(q.choiceExplanations ?? {})).toEqual(Object.keys(q.choices ?? {}));
    });
  });
}
