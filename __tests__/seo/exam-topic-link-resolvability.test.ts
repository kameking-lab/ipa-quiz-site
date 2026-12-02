import { describe, expect, it } from "vitest";

import { mergedTopic } from "@/lib/seo/topic-destinations";
import { ALL_QUESTIONS } from "@/data/questions";
import {
  examTopicPageExists,
  getAvailableExams,
  getQuestionsByExamStrict,
  groupByCategory,
} from "@/lib/seo/exam-meta";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";

describe("examTopicPageExists gates /q topic links to resolvable pages", () => {
  it("returns false for a category that has no practice-ready question", () => {
    // IP「経営戦略」は raw corpus にはあるが、唯一の問題を直接表示できないため
    // strict pool には入らず、topic ページも生成されない。
    expect(examTopicPageExists("ip", "経営戦略")).toBe(false);
  });

  it("returns true for a category with multiple practice-ready questions", () => {
    const exam = getAvailableExams()[0];
    const cat = groupByCategory(getQuestionsByExamStrict(exam)).find(c => c.count > 1)?.category;
    expect(cat).toBeTruthy();
    expect(examTopicPageExists(exam, cat!)).toBe(true);
  });

  it("advertises exactly the indexable categories across every exam", () => {
    const staticPairs = new Set<string>();
    for (const exam of getAvailableExams()) {
      for (const c of groupByCategory(getQuestionsByExamStrict(exam))) {
        if (!mergedTopic(exam, c.category)) staticPairs.add(`${exam}::${c.category}`);
      }
    }

    const mismatch: string[] = [];
    const checkedPairs = new Set<string>();
    for (const q of ALL_QUESTIONS) {
      const pair = `${q.exam}::${q.category}`;
      if (checkedPairs.has(pair)) continue;
      checkedPairs.add(pair);
      const pageLinks = !mergedTopic(q.exam, q.category) && examTopicPageExists(q.exam, q.category);
      const hasStatic = staticPairs.has(pair);
      if (pageLinks !== hasStatic) {
        mismatch.push(`${pair} link=${pageLinks} static=${hasStatic}`);
      }
    }
    expect(mismatch).toEqual([]);
  });

  it("at least one rendered question is gated to plain text (the branch is real)", () => {
    // 「分野が見つからずプレーンテキスト化」する分岐が実データで発火している
    // ことを保証（=回帰固定の対象が消えていない）。
    const gated = ALL_QUESTIONS.filter(
      (q) => !isPracticeReadyQuestion(q) && !examTopicPageExists(q.exam, q.category),
    );
    expect(gated.length).toBeGreaterThan(0);
  });
});
