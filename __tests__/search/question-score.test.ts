import { describe, expect, it, vi } from "vitest";
import type { Question } from "@/lib/questions/types";
import { searchQuestions } from "@/lib/search/question-index";

vi.mock("@/lib/questions/get-questions", () => ({
  getAllQuestionsLazy: async () => questions,
}));

const base = {
  exam: "ap",
  year: 2025,
  season: "spring",
  session: "am",
  type: "multiple-choice",
  difficulty: 2,
  category: "基礎",
  choices: { ア: "1", イ: "2", ウ: "3", エ: "4" },
  answer: "ア",
  explanation: "最初の項目を選ぶ。",
  hasImage: false,
  sourcePdfUrl: "https://example.invalid/test.pdf",
  license: "IPA-public",
} as const;

const questions: Question[] = [
  {
    ...base, id: "q1", qNumber: 1,
    question: "aaaaa C++C++\nSQLと検索検索",
    explanation: "sql は言語の名前。",
    topicTags: ["真偽法"],
  },
  {
    ...base, id: "q2", qNumber: 2,
    question: "AaAa とデータベース",
    category: "検索",
    topicTags: ["aaaaa", "SqL", "C++", "四肢択一法"],
  },
  {
    ...base, id: "q3", qNumber: 3,
    question: "前".repeat(40) + "検索" + "後".repeat(150),
    explanation: "C++ は言語の名前。",
    topicTags: ["検索検索", "多肢択一法"],
  },
  {
    ...base, id: "q4", qNumber: 4,
    question: "○×問題",
    topicTags: ["真偽法"],
  },
];

const first = "aaaaa C++C++ SQLと検索検索";
const second = "AaAa とデータベース";
const third = "前".repeat(40) + "検索" + "後".repeat(118);
const centered = "…" + "前".repeat(30) + "検索" + "後".repeat(128) + "…";

describe("searchQuestions — 一致数と検索結果", () => {
  // 変更前の検索結果を順位順に [ID, 得点, 抜粋] で固定する。
  const all = [["q1", 1, first], ["q2", 1, second], ["q3", 1, third], ["q4", 1, "○×問題"]];
  it.each([
    { q: "aa", expected: [["q2", 8, second], ["q1", 2, first]] },
    { q: "aaa", expected: [["q2", 4, second], ["q1", 1, first]] },
    { q: "C++", expected: [["q2", 3, second], ["q1", 2, first], ["q3", 1, third]] },
    { q: "検索", expected: [["q3", 7, centered], ["q2", 3, second], ["q1", 2, first]] },
    { q: "sQl", expected: [["q2", 3, second], ["q1", 2, first]] },
    { q: "SQL  sql", expected: [["q2", 6, second], ["q1", 4, first]] },
    { q: "SQL 検索", expected: [["q2", 6, second], ["q1", 4, first]] },
    { q: "SQL 未一致", expected: [] },
    { q: "○×", expected: [["q1", 3, first], ["q4", 1, "○×問題"]] },
    { q: "◯×問題", expected: [["q1", 3, first], ["q4", 3, "○×問題"]] },
    { q: "4択", expected: [["q2", 3, second]] },
    { q: "択一問題", expected: [["q3", 3, third]] },
    { q: "", expected: all },
    { q: "  \t　\n", expected: all },
  ])("「$q」の件数・順位・得点・抜粋が一致する", async ({ q, expected }) => {
    const { total, hits } = await searchQuestions({ q });
    expect(total).toBe(expected.length);
    expect(hits.map(({ id, score, snippet }) => [id, score, snippet])).toEqual(expected);
  });
});
