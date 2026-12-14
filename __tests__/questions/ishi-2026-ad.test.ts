import { describe, expect, it } from "vitest";
import { ISHI_QUESTIONS } from "@/data/questions/ishi";

// 厚生労働省 第120回医師国家試験 正答値表（各行15問）
// https://www.mhlw.go.jp/general/sikaku/successlist/2026/siken01/dl/seitou.pdf
const papers = {
  "mondai-a": [
    "A D C E E E E E B B D A CE BE D",
    "B D D C D B B E E A B D E B A",
    "D D E C C C B A A D C C D E D",
    "A A A B A A D C D B D B D C B",
    "A C A B E C A AC AB AC AB AE CD 040 315",
  ],
  "mondai-d": [
    "B C E D D E E C D B B E A DE AC",
    "C E D E D C E E B A A C E E C",
    "C D C E C D B B A D E B E E C",
    "E E B C D B A C D C B B B B D",
    "A C E D D C B A CE AD AD DE CE ABC 28",
  ],
};

describe("第120回医師国家試験", () => {
  for (const [session, rows] of Object.entries(papers)) {
    it(`${session} の全75問を公式正答で採点できる`, () => {
      const questions = ISHI_QUESTIONS.filter(q => q.year === 2026 && q.session === session)
        .sort((a, b) => a.qNumber - b.qNumber);
      expect(questions).toHaveLength(75);
      const answers = rows.join(" ").split(" ");
      questions.forEach((q, index) => {
        const code = answers[index];
        expect(q.qNumber).toBe(index + 1);
        expect(q.officialAnswerNumber, q.id).toBe(code);
        if (/^\d+$/.test(code)) {
          expect(q.type).toBe("numeric");
          // A74 の解答欄には小数点が印刷されている。
          expect(q.answer, q.id).toBe(code === "040" ? "0.40" : code);
        } else {
          const keys = [...code].map(letter => "アイウエオ"["ABCDE".indexOf(letter)]);
          expect(q.answer, q.id).toEqual(keys.length === 1 ? keys[0] : keys);
        }
      });
    });
  }
});
