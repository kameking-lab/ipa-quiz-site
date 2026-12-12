import { isAcceptedAnswer, isCompleteSelectionCorrect, requiredSelectionCount } from "@/lib/questions/answers";
import type { Question } from "@/lib/questions/types";
import { configuredPracticeSessionLabel, parsePracticeSession } from "@/lib/questions/practice-session";
import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import papers from "@/data/questions/kyoin-nagano/release-papers.json";

describe("長野県教員採用選考 2026年実施", () => {
  const questions = papers.filter((q) => q.year === 2026);
  for (const [session, count] of Object.entries({
    kyotsu: 15,
    "kyotsu-koko": 10,
    senmon: 54,
    "senmon-shakai": 42,
    "senmon-sugaku": 32,
    "senmon-tokushi": 42,
    "senmon-katei": 41,
    "senmon-bijutsu": 34,
    "senmon-ongaku": 35,
    "senmon-kokugo": 11,
    "senmon-chu-gijutsu": 28,
    "senmon-hotai": 69,
    "senmon-eigo": 13,
    "senmon-eiyou": 55,
    "senmon-yougo": 68,
    "senmon-rika": 30,
    "senmon-koko-hotai": 36,
    "senmon-koko-ongaku": 42,
    "senmon-koko-bijutsu": 16,
    "senmon-koko-shodo": 20,
    "senmon-koko-eigo": 16,
    "senmon-koko-joho": 36,
    "senmon-koko-kokugo": 24,
    "senmon-koko-yougo": 93,
    "senmon-koko-katei": 96,
    "senmon-koko-nogyo": 65,
    "senmon-koko-shogyo": 48,
    "senmon-koko-kogyo": 49,
    "senmon-koko-sugaku": 25,
    "senmon-koko-rika": 84,
    "senmon-koko-komin": 77,
    "senmon-koko-chireki": 94,
  })) {
    it(`${session}の通し番号と公式小問番号の重複を防ぐ`, () => {
      const rows = questions.filter((q) => q.session === session);
      expect(rows.map((q) => q.qNumber)).toEqual(Array.from({ length: count }, (_, i) => i + 1));
      expect(new Set(rows.map((q) => q.officialQuestionLabel)).size).toBe(count);
      for (const q of rows) {
        expect(q.sourceAnswerUrl).toMatch(/^https:\/\/www\.pref\.nagano\.lg\.jp\//);
        if (q.type === "descriptive") expect(q.modelAnswer).toBe(q.answer);
        if (q.hasImage) {
          expect(q.imageUrls?.length).toBeGreaterThan(0);
          for (const url of q.imageUrls ?? []) expect(existsSync(`public${url}`)).toBe(true);
        }
      }
    });
  }

  it("小学校国語の記号と語句を公式解答順に対応させる", () => {
    const rows = questions.filter((q) => q.session === "senmon" && q.category === "国語");
    expect(rows.map((q) => q.officialAnswerNumber)).toEqual(["G", "B", "J", "A", "H"]);
    expect(rows.map((q) => Object.entries(q.choices ?? {}).find(([k]) => k === q.answer)?.[1]))
      .toEqual(["G 比較", "B 意図", "J 順序", "A 事例", "H 資料"]);
  });
});

it("特別支援学校の科目を選択でき、公式の解答欄順に並ぶ", () => {
  expect(parsePracticeSession("senmon-tokushi")).toBe("senmon-tokushi");
  expect(configuredPracticeSessionLabel("senmon-tokushi", "kyoin-nagano")).toBe("専門教科（特別支援学校）");
  const answers = papers.filter((q) => q.session === "senmon-tokushi").map((q) => q.officialAnswerNumber);
  expect(answers.join("")).toBe(
    "援助努める教育支援計画長期的特別支援学級生活言語拡大" +
    "○○××○カイオエ地域情報活用解決人生特色選定保持コミュニケーション" +
    "カクアオキイウアウキケアオ○×○×",
  );
});

it("高校地理歴史の選択3問9は訂正後の3肢のうち1肢で正解とする", () => {
  const rows = papers.filter((q) => q.year === 2026 && q.session === "senmon-koko-chireki");
  const single = rows.find((q) => q.officialQuestionLabel === "選択3問9") as Question;
  expect(requiredSelectionCount(single)).toBe(1);
  for (const key of ["ア", "イ", "エ"]) expect(isAcceptedAnswer(single.answer, key)).toBe(true);
  expect(isAcceptedAnswer(single.answer, "ウ")).toBe(false);
  const pair = rows.find((q) => q.officialQuestionLabel === "選択4問3") as Question;
  expect(requiredSelectionCount(pair)).toBe(2);
  expect(isCompleteSelectionCorrect(pair.answer, ["ア"], pair.requiredSelections)).toBe(false);
  expect(isCompleteSelectionCorrect(pair.answer, ["イ", "ア"], pair.requiredSelections)).toBe(true);
});
