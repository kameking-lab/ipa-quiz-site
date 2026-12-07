import { describe, expect, it } from "vitest";
import { narrowQuizPool, projectQuizPool } from "@/lib/questions/quiz-pool-build";
import { parseQuizPoolQuery, QUIZ_POOL_YEARS, quizPoolSources, quizPoolVariant, SEARCH_POOL, selectQuizPool, type QuizPoolIndex } from "@/lib/questions/quiz-pool-index";
import { getPoolIds } from "@/lib/questions/pool-server";
import { getQuestionsForExam } from "@/lib/questions/get-questions";
import type { Question } from "@/lib/questions/types";

const first: Question = {
  id: "ap-2023h-am-q1", exam: "ap", year: 2023, season: "spring", session: "am",
  qNumber: 1, category: "ネットワーク", topicTags: ["dns"], type: "multiple-choice", difficulty: 2,
  isCalculation: true, hasImage: false, question: "STEM", choices: { ア: "CHOICE", イ: "OTHER" },
  answer: "ア", explanation: "EXPLANATION", sourcePdfUrl: "https://www.ipa.go.jp/", license: "IPA-public",
};

describe("static quiz index", () => {
  it("serializes only selection fields and excludes non-public questions", () => {
    const index = projectQuizPool([first, { ...first, id: "private-id", publicAllowed: false }]);
    expect(index).toEqual({
      rows: [[first.id, 2023, "spring", "am", 1, "ネットワーク", ["dns"], 1, 1]],
      sittings: [[2023, "spring", "am"]],
      otherCategories: [],
    });
    expect(JSON.stringify(index)).not.toMatch(/STEM|CHOICE|EXPLANATION|private-id/);
  });

  it.each([
    "mode=random&limit=3",
    "mode=year&year=2023&season=spring&session=am&order=1",
    "mode=topic&exam=ip&category=ストラテジ&calc=1",
    "mode=review&scope=exam&reviewKind=wrong",
    "mode=unanswered&exam=ip&session=am&calc=1",
    "mode=weakness",
    "mode=random&examGroup=ip,ap,ip&categoryGroup=ネットワーク,セキュリティ",
  ])("matches the server pool for %s", async (search) => {
    const params = new URLSearchParams(search);
    const query = parseQuizPoolQuery(params);
    const variant = quizPoolVariant(params, query.exam, QUIZ_POOL_YEARS);
    const indexes = new Map([
      ["ap", narrowQuizPool(projectQuizPool(await getQuestionsForExam("ap")), variant)],
      ["ip", narrowQuizPool(projectQuizPool(await getQuestionsForExam("ip")), variant)],
    ]);
    const expected = await getPoolIds(query.filter);
    expect(expected.length).toBeGreaterThan(0);
    expect(selectQuizPool(query, indexes).poolIds).toEqual(query.limit ? expected.slice(0, query.limit) : expected);
  });

  it("keeps exact search/weakness order and fails closed for repeated or stale IDs", () => {
    const second = { ...first, id: "ap-2023h-am-q2" };
    const indexes = new Map<string, QuizPoolIndex | string[]>([
      ["ap", projectQuizPool([first, second])],
      [SEARCH_POOL, [first.id, second.id, "ip-2023h-am-q1"]],
    ]);
    const run = (search: string) => {
      const query = parseQuizPoolQuery(new URLSearchParams(search));
      return [quizPoolSources(query), selectQuizPool(query, indexes).poolIds];
    };
    expect(run(`source=search&ids=${second.id},stale,${first.id}`)).toEqual([[SEARCH_POOL], [second.id, first.id]]);
    expect(run(`source=search&ids=${first.id}&ids=${second.id}`)).toEqual([[], []]);
    expect(run(`source=weakness&ids=ip-2023h-am-q1,${second.id}`)).toEqual([["ap"], [second.id]]);
  });

  it("keeps the published annual restrictions and booklet ordering", () => {
    const query = (params: string) => parseQuizPoolQuery(new URLSearchParams(params));
    expect(query("exam=denken1&mode=random").redirectHref).toBe("/denken1");
    expect(query("exam=denken1&mode=year&year=2026&season=primary&session=riron").redirectHref).toBeUndefined();
    expect(query("exam=denken1&source=weakness&ids=denken1-1").redirectHref).toBeUndefined();

    const edition = query("exam=ishi&mode=year&scope=edition&year=2025&season=annual&order=1");
    const entries = projectQuizPool([
      { ...first, id: "ishi-b", exam: "ishi", season: "annual", year: 2025, session: "mondai-b" },
      { ...first, id: "ishi-a", exam: "ishi", season: "annual", year: 2025, session: "mondai-a", qNumber: 10 },
    ]);
    expect(selectQuizPool(edition, new Map([["ishi", entries]])).poolIds).toEqual(["ishi-a", "ishi-b"]);
  });
});
