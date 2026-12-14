// @vitest-environment node
import { gunzipSync } from "node:zlib";
import { describe, expect, it, vi } from "vitest";
import { GET } from "@/app/assets/quiz/pools/[revision]/[pool]/route";
import { quizPoolRevision } from "@/lib/questions/quiz-pool-build";
import type { Question } from "@/lib/questions/types";

vi.mock("@/lib/questions/get-questions", () => ({
  getQuestionsForExam: async (exam: string) => questions.filter(q => q.exam === exam),
  getAllQuestionsLazy: async () => questions,
}));

const base = {
  exam: "ap", year: 2024, season: "spring", session: "am",
  difficulty: 3, hasImage: false, license: "IPA-public",
  sourcePdfUrl: "https://example.invalid/PRIVATE_SOURCE.pdf",
  question: "PRIVATE_STEM", explanation: "PRIVATE_EXPLANATION",
} as const;

const choice: Question = {
  ...base, id: "choice", qNumber: 7, category: "分類甲", topicTags: ["タグ甲", "タグ乙"],
  type: "multiple-choice", choices: { ア: "PRIVATE_FIRST", イ: "PRIVATE_SECOND" },
  answer: "イ", choiceExplanations: { ア: "PRIVATE_REASON_A", イ: "PRIVATE_REASON_B" },
};

const questions: Question[] = [
  choice,
  {
    ...base, id: "number", qNumber: 8, category: "分類乙", topicTags: ["計算"],
    type: "numeric", isCalculation: true, answer: "87361942",
    numericAnswer: { format: "integer", unit: "PRIVATE_UNIT" },
  },
  { ...choice, id: "older", year: 2023, season: "autumn", qNumber: 9, topicTags: [] },
  { ...choice, id: "fourth", qNumber: 10, isCalculation: true },
  {
    ...base, id: "written", session: "pm", qNumber: 7, category: "分類丙", topicTags: ["記述"],
    type: "descriptive", answer: "PRIVATE_ANSWER", modelAnswer: "PRIVATE_MODEL",
  },
  { ...choice, id: "pending", qNumber: 11, season: "autumn", category: "分類丁", needsReview: true },
  { ...choice, id: "PRIVATE_ID", year: 2022, publicAllowed: false },
  { ...choice, id: "another-exam", exam: "ip" },
];

// 配信側の型や投影処理から独立した期待値。位置と要素数も含めて応答全体を比較する。
// ID、年、期、区分、問番号、分類、タグ、計算フラグ、復習対象フラグ
const choiceRow = ["choice", 2024, "spring", "am", 7, "分類甲", ["タグ甲", "タグ乙"], 0, 1];
const numericRow = ["number", 2024, "spring", "am", 8, "分類乙", ["計算"], 1, 1];
const olderRow = ["older", 2023, "autumn", "am", 9, "分類甲", [], 0, 1];
const fourthRow = ["fourth", 2024, "spring", "am", 10, "分類甲", ["タグ甲", "タグ乙"], 1, 1];
const writtenRow = ["written", 2024, "spring", "pm", 7, "分類丙", ["記述"], 0, 0];
const sittings = [
  [2024, "spring", "am"], [2023, "autumn", "am"], [2024, "spring", "pm"], [2024, "autumn", "am"],
];

const cases = [
  {
    pool: "ap",
    expected: {
      rows: [choiceRow, numericRow, olderRow, fourthRow, writtenRow],
      sittings, otherCategories: [["pending", "分類丁"]], apTopicRowIndexes: [0, 1, 2, 3],
    },
  },
  {
    pool: "ap.year-2024",
    expected: {
      rows: [choiceRow, numericRow, fourthRow, writtenRow],
      sittings: [[2024, "spring", "am"], [2024, "spring", "pm"], [2024, "autumn", "am"]],
      otherCategories: [], apTopicRowIndexes: [0, 1, 2],
    },
  },
  {
    pool: "ap.trial",
    expected: { rows: [choiceRow, numericRow, olderRow, writtenRow], sittings, otherCategories: [], apTopicRowIndexes: [0, 1, 2] },
  },
  {
    pool: "ap.calculation",
    expected: { rows: [numericRow, fourthRow], sittings, otherCategories: [], apTopicRowIndexes: [0, 1] },
  },
  {
    pool: "search-ids",
    expected: ["another-exam", "choice", "fourth", "number", "older", "written"],
  },
];

describe.each(cases)("演習目次 GET $pool", ({ pool, expected }) => {
  it.each(["json", "gzip"])("%s に選問用の項目だけを含める", async format => {
    const revision = quizPoolRevision();
    const filename = format === "gzip" ? pool + ".gz" : pool;
    const request = new Request(`https://example.invalid/assets/quiz/pools/${revision}/${filename}`);
    const response = await GET(request, { params: Promise.resolve({ revision, pool: filename }) });
    expect(response.status).toBe(200);
    expect(response.headers.get("content-type")?.split(";")[0]).toBe(`application/${format}`);
    const body = format === "gzip"
      ? gunzipSync(new Uint8Array(await response.arrayBuffer())).toString("utf8")
      : await response.text();
    expect(body).not.toMatch(/PRIVATE_|87361942/);
    expect(JSON.parse(body)).toStrictEqual(expected);
  });
});
