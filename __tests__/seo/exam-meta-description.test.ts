import { describe, it, expect } from "vitest";

import {
  EXAM_DESCRIPTIONS,
  getAvailableExams,
  examMetaDescription,
  countByExam,
  getQuestionsByExamStrict,
} from "@/lib/seo/exam-meta";
import { ALL_EXAM_CODES } from "@/lib/exam-config";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { QUESTIONS_BY_EXAM } from "@/data/questions";

/**
 * Characterization tests for the four exam-meta exports that
 * exam-meta-grouping.test.ts leaves uncovered (partial-coverage gap):
 * EXAM_DESCRIPTIONS / getAvailableExams / examMetaDescription / countByExam.
 * These drive the per-exam hub <meta description> and the published exam list,
 * so the load-bearing contracts are: full exam coverage, counts that reconcile
 * to the strict (indexable) basis, and mode-specific copy.
 */

describe("EXAM_DESCRIPTIONS", () => {
  it("covers every exam code with a non-empty description", () => {
    for (const exam of ALL_EXAM_CODES) {
      const desc = EXAM_DESCRIPTIONS[exam];
      expect(desc, `missing description for ${exam}`).toBeTruthy();
      expect((desc ?? "").length).toBeGreaterThan(10);
    }
  });
});

describe("fe description does not claim separate-day subject A/B booking", () => {
  it("never claims 科目A・B別受験 (contradicts the official same-day, max-10-min-break rule)", () => {
    // Source: https://www.ipa.go.jp/shiken/about/gmcbt8000000cy3n-att/pamphlet_IP-FE.pdf
    // 「科目A試験と科目B試験は同日で実施します。なお、科目A試験終了後、科目B試験を
    // 開始するまでの間に、最長で10分の休憩を取ることができます。」
    // 2026-09-13: the previous copy said "科目A・B別受験が可能", which reads as
    // subjects A and B being independently bookable/separate-day - false.
    expect(EXAM_DESCRIPTIONS.fe).not.toContain("科目A・B別受験");
    expect(EXAM_DESCRIPTIONS.fe).not.toMatch(/科目A.{0,4}B.{0,4}別.{0,6}受験/);
  });
});

describe("getAvailableExams", () => {
  it("returns only exams that actually have questions", () => {
    const available = getAvailableExams();
    expect(available.length).toBeGreaterThan(0);
    for (const exam of available) {
      expect((QUESTIONS_BY_EXAM[exam]?.length ?? 0)).toBeGreaterThan(0);
    }
  });

  it("excludes exams whose pool is empty", () => {
    const available = new Set(getAvailableExams());
    for (const exam of ALL_EXAM_CODES) {
      const hasQuestions = (QUESTIONS_BY_EXAM[exam]?.length ?? 0) > 0;
      expect(available.has(exam)).toBe(hasQuestions);
    }
  });

  it("includes ap (always populated in the corpus)", () => {
    expect(getAvailableExams()).toContain("ap");
  });
});

describe("countByExam", () => {
  it("equals the strict (indexable) pool length", () => {
    for (const exam of ALL_EXAM_CODES) {
      expect(countByExam(exam)).toBe(getQuestionsByExamStrict(exam).length);
    }
  });

  it("subtracts only questions that are ineligible for practice from the raw count", () => {
    for (const exam of ALL_EXAM_CODES) {
      const raw = QUESTIONS_BY_EXAM[exam] ?? [];
      const excluded = raw.filter(question => !isPracticeReadyQuestion(question));
      expect(raw.length - countByExam(exam), exam).toBe(excluded.length);
    }
  });

  it("is positive for ap", () => {
    expect(countByExam("ap")).toBeGreaterThan(0);
  });
});

describe("examMetaDescription", () => {
  it("year mode describes the year-first framing, count and published content", () => {
    const desc = examMetaDescription("ap", 1234, "year");
    expect(desc).toContain("年度別");
    expect(desc).toContain("1,234"); // toLocaleString("ja-JP") の桁区切り
    expect(desc).toContain("問題・出典・学習用解説");
    expect(desc).not.toContain("完全無料");
    expect(desc).toContain("応用情報技術者試験");
  });

  it("topic mode advertises the topic-first framing", () => {
    const desc = examMetaDescription("ap", 1234, "topic");
    expect(desc).toContain("分野別");
    expect(desc).toContain("1,234");
    expect(desc).toContain("問題・出典・学習用解説");
    expect(desc).not.toContain("完全無料");
  });

  it("default mode uses the diverse per-exam copy and embeds the formatted count", () => {
    const year = examMetaDescription("ap", 1234, "year");
    const fallback = examMetaDescription("ap", 1234);
    expect(fallback).toContain(getQuestionsByExamStrict("ap").length.toLocaleString("ja-JP"));
    expect(fallback.length).toBeGreaterThan(0);
    // diverse copy is distinct from the year/topic templated copy.
    expect(fallback).not.toBe(year);
  });

  it("produces a description for every exam in all three modes without throwing", () => {
    for (const exam of ALL_EXAM_CODES) {
      for (const mode of [undefined, "year", "topic"] as const) {
        const desc = examMetaDescription(exam, 100, mode);
        expect(desc.length).toBeGreaterThan(0);
      }
    }
  });
});
