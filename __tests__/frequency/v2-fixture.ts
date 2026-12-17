import type { FrequencyDataV2 } from "@/lib/frequency/data";
import type { Question } from "@/lib/questions/types";

export const REVISION = "a".repeat(64);
export const QUESTION_ID = "kenchikushi1-2025-annual-gakka-ii-q1";
export const CHOICES = { ア: "記述その一", イ: "記述その二", ウ: "記述その三", エ: "記述その四" } as const;

export function fixtureData(years = 5, levels: FrequencyDataV2["k"] = 5): FrequencyDataV2 {
  const sittings = Array.from({ length: years }, (_, index) => [2027 - years + index, `${2027 - years + index}年度`] as [number, string]);
  const last = years - 1;
  const rounds = sittings.map((_, index) => index);
  return {
    v: 2, revision: REVISION, levelLabel: "この資格の中での出やすさ", order: [QUESTION_ID], y: 2026, d5: years, dAll: years, s: sittings,
    h: [["gakka", rounds]], g: [[last]], tg: [rounds], names: ["道路幅員による容積率の制限"],
    u: [[last - 1, last], [last]],
    f: [[[last - 1, 0], [last, 0]], [[last - 2, 1], [last - 1, 1], [last, 0]], [[last - 1, null], [last, 1]]],
    k: levels, cuts: levels ? Array.from({ length: levels - 1 }, (_, index) => 300 - 50 * index) : [],
    q: { [QUESTION_ID]: { si: last, h: 0, g: 0, tg: 0, p: 218, l: levels || null,
      b: [["ア", 0, 0, 0], ["イ", 1, 1, 0], ["ウ", null, 2, 1]],
      display: {
        evidence: { line: "肢イは2025年度 問3 肢アと正誤が反転" },
        choices: {
          ア: { line: "同じ記述が2回　×2回" },
          イ: { line: "同じ判断が3回・正誤の反転あり　○2回・×1回" },
          ウ: { line: "同じ記述が2回" },
        },
      } } },
  };
}

export const fixtureQuestion: Question = {
  id: QUESTION_ID, exam: "kenchikushi1", session: "gakka-II", year: 2025, season: "annual", qNumber: 1,
  type: "multiple-choice", category: "法規", topicTags: [], difficulty: 2,
  question: "不適切な記述を一つ選びなさい。", choices: CHOICES, answer: "イ",
  explanation: "条件が与えられた法規について記述を比較する。", hasImage: false,
  sourcePdfUrl: "https://example.invalid/fixture.pdf", license: "owner-managed",
};
