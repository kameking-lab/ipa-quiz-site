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
