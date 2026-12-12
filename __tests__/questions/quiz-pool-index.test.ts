import { describe, expect, it } from "vitest";
import { narrowQuizPool, projectQuizPool } from "@/lib/questions/quiz-pool-build";
import { parseQuizPoolQuery, QUIZ_POOL_YEARS, quizPoolSources, quizPoolVariant, SEARCH_POOL, selectQuizPool, type QuizPoolIndex } from "@/lib/questions/quiz-pool-index";
import { getPoolIds } from "@/lib/questions/pool-server";
import { getQuestionsForExam } from "@/lib/questions/get-questions";
import { countApTopicGroups, resolveApTopicGroup } from "@/lib/questions/category-pool";
import { filterQuestions } from "@/lib/questions/filter";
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
      apTopicRowIndexes: [0],
    });
    expect(JSON.stringify(index)).not.toMatch(/STEM|CHOICE|EXPLANATION|private-id/);
  });

  it.each([
    [".year-2023", ["descriptive", first.id, "fourth"], [1, 2]],
    [".calculation", ["descriptive", first.id, "fourth"], [1, 2]],
    [".trial", ["older", "descriptive", first.id], [0, 2]],
  ] as const)("keeps AP topic row positions aligned in %s", (variant, ids, eligiblePositions) => {
    const index = projectQuizPool([
      { ...first, id: "older", year: 2022, isCalculation: false },
      { ...first, id: "descriptive", type: "descriptive", answer: "回答例", choices: undefined },
      first,
      { ...first, id: "fourth" },
    ]);
    const narrowed = narrowQuizPool(index, variant);
    expect(narrowed.rows.map(([id]) => id)).toEqual(ids);
    expect(narrowed.apTopicRowIndexes).toEqual(eligiblePositions);
  });

  it("uses the displayed AP topic count and excludes afternoon and cross-exam category collisions", () => {
    const questions: Question[] = [
      { ...first, id: "ap-am", category: "システム構成要素" },
      { ...first, id: "fe-am", exam: "fe", category: "コンピュータシステム" },
      { ...first, id: "ip-kamoku-a", exam: "ip", session: "kamoku-a", category: "テクノロジ" },
      { ...first, id: "ap-pm", session: "pm", type: "descriptive", category: "ソフトウェア", answer: "回答例", choices: undefined },
      { ...first, id: "fe-pm", exam: "fe", session: "pm", category: "コンピュータシステム" },
      { ...first, id: "ap-am-descriptive", type: "descriptive", category: "ソフトウェア", answer: "回答例", choices: undefined },
      { ...first, id: "fe-am-ap-category", exam: "fe", category: "ソフトウェア" },
      { ...first, id: "sg-am", exam: "sg", session: "kamoku-a", category: "システム構成要素" },
      { ...first, id: "ap-review-only", category: "システム構成要素", needsReview: true },
    ];
    const label = "コンピュータシステム";
    const group = resolveApTopicGroup(label)!;
    const query = parseQuizPoolQuery(new URLSearchParams({
      mode: "topic", examGroup: group.examGroup.join(","), categoryGroup: group.categories.join(","),
    }));
    const indexes = new Map(group.examGroup.map((exam) => {
      const index = projectQuizPool(questions.filter((question) => question.exam === exam));
      return [exam, JSON.parse(JSON.stringify(index)) as QuizPoolIndex];
    }));
    expect(indexes.get("ap")?.rows.map(([id]) => id)).toContain("ap-pm");
    expect(indexes.get("ap")?.rows.map(([id]) => id)).toContain("ap-am-descriptive");

    const expected = ["ap-am", "fe-am", "ip-kamoku-a"];
    expect(countApTopicGroups(questions)).toMatchObject([{ label, count: expected.length, byExam: { ap: 1, fe: 1, ip: 1 } }]);
    expect(selectQuizPool(query, indexes).poolIds).toEqual(expected);
    expect(filterQuestions(questions, query.filter).map(({ id }) => id)).toEqual(expected);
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
