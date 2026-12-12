import { describe, it, expect } from "vitest";
import type { Question, ExamCode, Session } from "@/lib/questions/types";
import {
  getCrossExamRelatedQuestions,
  getEditionContinuation,
  getSameExamOtherYears,
  getSameExamRelatedQuestions,
  getSessionNeighbors,
} from "@/lib/questions/related";

// getCrossExamRelatedQuestions drives the「他試験区分の関連問題」rail on every
// /q/* page (the largest crawl surface). Two contracts matter for SEO link
// equity and for not shipping broken links:
//  1. topicTag mode ranks by shared-tag count, not ALL_QUESTIONS array order.
//  2. With tags unset corpus-wide it falls back to the AP/FE/IP/SG common-skill
//     category groups so the rail still emits cross-exam links — and it must
//     never link to needsReview (404) or placeholder targets.
// These tests fail if either contract regresses.

function q(partial: {
  id: string;
  exam: ExamCode;
  category?: string;
  topicTags?: string[];
  session?: Session;
  year?: number;
  qNumber?: number;
  needsReview?: boolean;
  explanation?: string;
}): Question {
  return {
    id: partial.id,
    exam: partial.exam,
    session: partial.session ?? "am",
    year: partial.year ?? 2024,
    season: "autumn",
    qNumber: partial.qNumber ?? 1,
    type: "multiple-choice",
    category: partial.category ?? "基礎理論",
    topicTags: partial.topicTags ?? [],
    difficulty: 3,
    question: "問題文",
    answer: "ア",
    explanation: partial.explanation ?? "きちんとした解説です。",
    hasImage: false,
    needsReview: partial.needsReview,
    sourcePdfUrl: "https://example.com/x.pdf",
    license: "IPA-public",
  };
}

describe("getCrossExamRelatedQuestions — topic mode", () => {
  const current = q({ id: "ap-self", exam: "ap", topicTags: ["A", "B", "C"] });

  it("ranks by shared-tag count, not array position (relevance-leak guard)", () => {
    const pool = [
      q({ id: "fe-weak", exam: "fe", topicTags: ["A"] }),
      q({ id: "fe-mid", exam: "fe", topicTags: ["A", "B"] }),
      q({ id: "sc-strong", exam: "sc", topicTags: ["A", "B", "C"] }),
    ];
    const { questions, mode } = getCrossExamRelatedQuestions(current, pool, 5);
    expect(mode).toBe("topic");
    expect(questions.map((r) => r.id)).toEqual(["sc-strong", "fe-mid", "fe-weak"]);
  });

  it("excludes self, same-exam, and non-linkable (needsReview/placeholder) targets", () => {
    const pool = [
      q({ id: "ap-self", exam: "ap", topicTags: ["A"] }), // self
      q({ id: "ap-sib", exam: "ap", topicTags: ["A"] }), // same exam
      q({ id: "fe-review", exam: "fe", topicTags: ["A"], needsReview: true }),
      q({ id: "fe-ph", exam: "fe", topicTags: ["A"], explanation: "正解はアです。" }),
      q({ id: "fe-ok", exam: "fe", topicTags: ["A"] }),
    ];
    const { questions } = getCrossExamRelatedQuestions(current, pool, 5);
    expect(questions.map((r) => r.id)).toEqual(["fe-ok"]);
  });
});

describe("getCrossExamRelatedQuestions — category-group fallback (tags unset)", () => {
  // AP「経営戦略」 maps to the ストラテジ group; FE/IP use 「ストラテジ」.
  const current = q({ id: "ap-self", exam: "ap", category: "経営戦略" });

  it("links one representative per shared-curriculum exam, newest first", () => {
    const pool = [
      q({ id: "fe-old", exam: "fe", category: "ストラテジ", year: 2022 }),
      q({ id: "fe-new", exam: "fe", category: "ストラテジ", year: 2024 }),
      q({ id: "ip-x", exam: "ip", category: "ストラテジ", year: 2023 }),
      q({ id: "sc-off", exam: "sc", category: "経営戦略", year: 2024 }), // not in group
    ];
    const { questions, mode } = getCrossExamRelatedQuestions(current, pool, 5);
    expect(mode).toBe("category");
    // one per exam (newest fe rep), sc excluded (not a common-curriculum exam)
    expect(questions.map((r) => r.id)).toEqual(["fe-new", "ip-x"]);
  });

  it("never links needsReview/placeholder targets in fallback mode", () => {
    const pool = [
      q({ id: "fe-review", exam: "fe", category: "ストラテジ", needsReview: true }),
      q({ id: "fe-ph", exam: "fe", category: "ストラテジ", explanation: "正解はイです。" }),
      q({ id: "ip-ok", exam: "ip", category: "ストラテジ" }),
    ];
    const { questions } = getCrossExamRelatedQuestions(current, pool, 5);
    expect(questions.map((r) => r.id)).toEqual(["ip-ok"]);
  });

  it("returns empty for non-common-curriculum exams (e.g. high-level)", () => {
    const highLevel = q({ id: "nw-self", exam: "nw", category: "ネットワーク" });
    const pool = [q({ id: "ap-x", exam: "ap", category: "ネットワーク" })];
    const { questions } = getCrossExamRelatedQuestions(highLevel, pool, 5);
    expect(questions).toEqual([]);
  });

  it("only matches morning knowledge questions, not afternoon", () => {
    const pmCurrent = q({ id: "ap-pm", exam: "ap", category: "経営戦略", session: "pm" });
    const pool = [q({ id: "fe-x", exam: "fe", category: "ストラテジ" })];
    expect(getCrossExamRelatedQuestions(pmCurrent, pool, 5).questions).toEqual([]);
  });
});

// The same-exam rails (「関連する問題」「他年度の…問題」) historically did NOT
// filter targets, so they shipped 106 dead 404 links (needsReview) + ~14k
// noindex (placeholder) links corpus-wide. These guard that both rails now link
// to linkable targets only — and that excluded slots refill with real questions.
describe("getSameExamRelatedQuestions", () => {
  const current = q({ id: "ap-self", exam: "ap", category: "基礎理論" });

  it("ranks distinct subject matches ahead of recency and breaks ties independently of input order", () => {
    const self = { ...current, topicTags: ["暗号", "署名", "第1回"] };
    const pool = [
      q({ id: "edition", exam: "ap", topicTags: ["第1回"] }),
      q({ id: "b", exam: "ap", topicTags: ["署名", "署名"] }),
      q({ id: "a", exam: "ap", topicTags: ["暗号"] }),
      q({ id: "both", exam: "ap", topicTags: ["暗号", "署名"], year: 2020 }),
    ];
    for (const candidates of [pool, [...pool].reverse()]) {
      expect(getSameExamRelatedQuestions(self, candidates, 3).map(x => x.id)).toEqual(["both", "a", "b"]);
    }
  });

  it("keeps a path around the category even for older questions without tags", () => {
    const pool = Array.from({ length: 8 }, (_, i) => q({ id: String(i), exam: "ap", year: 2020 + i }));
    for (const [i, item] of pool.entries()) {
      const links = getSameExamRelatedQuestions(item, pool, 5);
      expect(new Set(links).size).toBe(5);
      expect(links).toContain(pool[(i + 1) % pool.length]);
    }
  });

  it("excludes self, other categories, and non-linkable targets; refills the slot", () => {
    const pool = [
      q({ id: "ap-self", exam: "ap", category: "基礎理論" }), // self
      q({ id: "ap-review", exam: "ap", category: "基礎理論", needsReview: true }), // 404
      q({ id: "ap-ph", exam: "ap", category: "基礎理論", explanation: "正解はアです。" }), // noindex
      q({ id: "ap-other", exam: "ap", category: "ネットワーク" }), // different category
      q({ id: "ap-ok1", exam: "ap", category: "基礎理論" }),
      q({ id: "ap-ok2", exam: "ap", category: "基礎理論" }),
    ];
    expect(getSameExamRelatedQuestions(current, pool, 5).map((r) => r.id)).toEqual([
      "ap-ok1",
      "ap-ok2",
    ]);
  });
});

describe("getSameExamOtherYears", () => {
  const current = q({ id: "ap-self", exam: "ap", category: "基礎理論", year: 2025 });

  it("one linkable representative per year, newest first, excluding current year", () => {
    const pool = [
      q({ id: "ap-self", exam: "ap", category: "基礎理論", year: 2025 }), // current year
      q({ id: "ap-2025b", exam: "ap", category: "基礎理論", year: 2025 }), // current year
      q({ id: "ap-2023", exam: "ap", category: "基礎理論", year: 2023 }),
      q({ id: "ap-2024-review", exam: "ap", category: "基礎理論", year: 2024, needsReview: true }),
      q({ id: "ap-2024-ok", exam: "ap", category: "基礎理論", year: 2024 }), // refills past the 404
    ];
    expect(getSameExamOtherYears(current, pool, 5).map((r) => r.id)).toEqual([
      "ap-2024-ok",
      "ap-2023",
    ]);
  });

  // The「他年度の同分野問題」rail must not duplicate a question already shown in
  // the same page's「関連する問題」rail. excludeIds skips it and the year refills
  // with a distinct question (no duplicate internal link on one page).
  it("skips excludeIds and refills that year with a distinct question", () => {
    const pool = [
      q({ id: "ap-self", exam: "ap", category: "基礎理論", year: 2025 }), // current year
      q({ id: "ap-2024-a", exam: "ap", category: "基礎理論", year: 2024 }), // shown in related
      q({ id: "ap-2024-b", exam: "ap", category: "基礎理論", year: 2024 }), // refill
      q({ id: "ap-2023", exam: "ap", category: "基礎理論", year: 2023 }),
    ];
    expect(
      getSameExamOtherYears(current, pool, 5, new Set(["ap-2024-a"])).map((r) => r.id),
    ).toEqual(["ap-2024-b", "ap-2023"]);
  });

  it("prefers shared subject tags within and across years, considering only canonical targets", () => {
    const tagged = { ...current, topicTags: ["木構造", "第32回"] };
    const candidate = (id: string, year: number, topicTags: string[], exam = tagged.exam) =>
      q({ id, exam, year, category: tagged.category, topicTags });
    const pool = [
      candidate("new", 2024, ["第32回"]),
      candidate("other-exam", 2024, ["木構造"], "fe"),
      candidate("old-unrelated", 2022, ["第32回"]),
      candidate("old-alias", 2022, ["木構造"]),
      candidate("old", 2022, ["木構造"]),
    ];
    expect(getSameExamOtherYears(tagged, pool, 5, undefined, item => item.id !== "old-alias").map(item => item.id))
      .toEqual(["old", "new"]);
  });
});

describe("getSessionNeighbors", () => {
  const pool = [
    q({ id: "ap-q1", exam: "ap", qNumber: 1 }),
    q({ id: "ap-q2", exam: "ap", qNumber: 2 }),
    q({ id: "ap-q3", exam: "ap", qNumber: 3, needsReview: true }), // 404 page
    q({ id: "ap-q4", exam: "ap", qNumber: 4 }),
    // different session — must not bleed into neighbors
    q({ id: "ap-am2-q1", exam: "ap", session: "am2", qNumber: 1 }),
  ];

  it("skips needsReview questions so prev/next never point at a 404", () => {
    const onQ2 = getSessionNeighbors(q({ id: "ap-q2", exam: "ap", qNumber: 2 }), pool);
    expect(onQ2.prev?.id).toBe("ap-q1");
    expect(onQ2.next?.id).toBe("ap-q4"); // q3 (needsReview) skipped

    const onQ4 = getSessionNeighbors(q({ id: "ap-q4", exam: "ap", qNumber: 4 }), pool);
    expect(onQ4.prev?.id).toBe("ap-q2"); // q3 skipped
    expect(onQ4.next).toBeNull();
  });

  it("stays within the same year/season/session", () => {
    const onAm2 = getSessionNeighbors(
      q({ id: "ap-am2-q1", exam: "ap", session: "am2", qNumber: 1 }),
      pool,
    );
    expect(onAm2.prev).toBeNull();
    expect(onAm2.next).toBeNull();
  });
});

it("connects the canonical sections of a sitting and wraps without leaving the year", () => {
  const first = q({ id: "first", exam: "ap", session: "am1" });
  const alias = { ...first, id: "alias", qNumber: 2 };
  const second = { ...first, id: "second", qNumber: 3 };
  const last = q({ id: "last", exam: "ap", session: "am2" });
  const pool = [second, first, alias, { ...last, year: 2020 }, { ...last, needsReview: true }, last];
  const next = (item: Question) => getEditionContinuation(item, pool, x => x.id !== alias.id);
  expect(next(first)).toBe(second);
  expect(next(second)).toBe(last);
  expect(next(last)).toBe(first);
  expect(getEditionContinuation(first, [first], () => true)).toBeUndefined();
});
