import { describe, expect, it } from "vitest";

import { generateMetadata } from "@/app/q/[exam]/[yearSeason]/[section]/[qnum]/page";
import { ALL_QUESTIONS } from "@/data/questions";
import sharedFigureSources from "@/data/questions/shared-ipa-figure-sources.json";
import { getQuestionsForExam } from "@/lib/questions/get-questions";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import type { Question } from "@/lib/questions/types";
import {
  getQuestionCanonicalRepresentative,
  isQuestionCanonicalRepresentative,
} from "@/lib/seo/question-canonical";
import { findQuestionByRoute, questionPagePath } from "@/lib/seo/question-url";
import {
  getIndexableQuestions,
  getSitemapQuestions,
} from "@/lib/seo/sitemap-pagination";

function q(overrides: Partial<Question>): Question {
  return {
    id: "sc-2024a-am1-q1",
    exam: "sc",
    session: "am1",
    year: 2024,
    season: "autumn",
    qNumber: 1,
    type: "multiple-choice",
    category: "基礎理論",
    topicTags: [],
    difficulty: 3,
    question: "共通問題はどれか。",
    choices: { ア: "A", イ: "B", ウ: "C", エ: "D" },
    answer: "ア",
    explanation: "十分な解説です。",
    hasImage: false,
    sourcePdfUrl: "https://example.com/am1.pdf",
    license: "IPA-public",
    ...overrides,
  };
}

describe("morning-I canonical representative", () => {
  it("shares the SC canonical for both transcriptions of the 2018 autumn page-fault heading", () => {
    const slot = { yearSeason: "2018-autumn", section: "am1", qnum: "q6" };
    const sm = findQuestionByRoute(ALL_QUESTIONS, { ...slot, exam: "sm" })!;
    const sc = findQuestionByRoute(ALL_QUESTIONS, { ...slot, exam: "sc" })!;
    expect(sc.question).toContain("\n[ページフォールト発生時の処理時間〕\n");
    expect(sc.question.replace("[ページフォールト発生時の処理時間〕", "〔ページフォールト発生時の処理時間〕"))
      .toBe(sm.question);
    expect(questionPagePath(getQuestionCanonicalRepresentative(ALL_QUESTIONS, sm))).toBe(
      "/q/sc/2018-autumn/am1/q6",
    );
  });

  it("restores figures only for matching common morning-I questions and keeps the canonical source", async () => {
    const byId = new Map(ALL_QUESTIONS.map(question => [question.id, question]));
    const sitemapIds = new Set(getSitemapQuestions().map(q => q.id));
    for (const [id, sourceId] of Object.entries(sharedFigureSources)) {
      const question = byId.get(id)!;
      const source = byId.get(sourceId)!;
      expect(question, id).toMatchObject({
        year: source.year, season: source.season, session: "am1", qNumber: source.qNumber,
        question: source.question, choices: source.choices, answer: source.answer,
        imageUrls: source.imageUrls, sharedFigureSourceId: sourceId,
      });
      expect(isPracticeReadyQuestion(question), id).toBe(true);
      const representative = getQuestionCanonicalRepresentative(ALL_QUESTIONS, question);
      expect(representative.sharedFigureSourceId, id).toBeUndefined();
      expect(sitemapIds.has(representative.id), id).toBe(true);
      expect(sitemapIds.has(question.id), id).toBe(false);
    }
    const lazy = await getQuestionsForExam("nw");
    expect(lazy.find(q => q.id === "nw-2009a-am1-q8")?.sharedFigureSourceId).toBe("sc-2009a-am1-q8");
    const restored = findQuestionByRoute(ALL_QUESTIONS, { exam: "ip", yearSeason: "2014-autumn", section: "am", qnum: "q92" })!;
    expect(isPracticeReadyQuestion(restored)).toBe(true);
    expect(restored.imageUrls).toEqual(["/questions/ipa-archive/2014h26a_ip-q92.webp"]);
  });

  it("treats absent and empty image lists as equivalent but preserves real image differences", () => {
    const sc = q({ imageUrls: [] });
    const pm = q({ id: "pm-no-images", exam: "pm" });
    const imageA = q({ id: "pm-image-a", exam: "pm", hasImage: true, imageUrls: ["/a.png"] });
    const imageB = q({ id: "pm-image-b", exam: "pm", hasImage: true, imageUrls: ["/b.png"] });
    const pool = [pm, imageA, imageB, sc];
    expect(getQuestionCanonicalRepresentative(pool, pm)).toBe(sc);
    expect(getQuestionCanonicalRepresentative(pool, imageA)).toBe(imageA);
    expect(getQuestionCanonicalRepresentative(pool, imageB)).toBe(imageB);
  });

  it.each([
    ["nw", "2017-spring", "q1"],
    ["sa", "2024-spring", "q29"],
    ["au", "2025-autumn", "q14"],
    ["pm", "2025-autumn", "q27"],
  ])("canonicalizes the shared question %s/%s/%s to SC and omits the alias from sitemaps", async (exam, yearSeason, qnum) => {
    const params = { exam, yearSeason, section: "am1", qnum };
    const alias = findQuestionByRoute(ALL_QUESTIONS, params)!;
    const representative = getQuestionCanonicalRepresentative(ALL_QUESTIONS, alias);
    expect(representative.exam).toBe("sc");
    expect(representative.question).toBe(alias.question);
    expect(representative.answer).toEqual(alias.answer);
    const metadata = await generateMetadata({ params: Promise.resolve(params) });
    expect(metadata.alternates?.canonical).toBe(`/q/sc/${yearSeason}/am1/${qnum}`);
    expect(metadata.openGraph?.url).toBe(metadata.alternates?.canonical);
    const sitemapIds = new Set(getSitemapQuestions().map(q => q.id));
    expect(sitemapIds.has(alias.id)).toBe(false);
    expect(sitemapIds.has(representative.id)).toBe(true);
  });

  it("consolidates only identical source-question subgroups at the same coordinate", () => {
    const sc = q({});
    const pm = q({ id: "pm-2024a-am1-q1", exam: "pm", category: "経営戦略", explanation: "PM向けの解説です。" });
    const au = q({ id: "au-2024a-am1-q1", exam: "au", answer: "イ" });
    const older = q({ id: "nw-2023a-am1-q1", exam: "nw", year: 2023 });
    const pool = [au, older, pm, sc];

    expect(getQuestionCanonicalRepresentative(pool, pm)).toBe(sc);
    expect(getQuestionCanonicalRepresentative(pool, sc)).toBe(sc);
    expect(getQuestionCanonicalRepresentative(pool, au)).toBe(au);
    expect(getQuestionCanonicalRepresentative(pool, older)).toBe(older);
  });

  it("keeps the 2018 autumn page-fault question canonical after correcting the NW heading", () => {
    const slot = { yearSeason: "2018-autumn", section: "am1", qnum: "q6" };
    const nw = findQuestionByRoute(ALL_QUESTIONS, { ...slot, exam: "nw" })!;
    expect(nw.question).toContain("\n〔ページフォールト発生時の処理時間〕\n");
    expect(questionPagePath(getQuestionCanonicalRepresentative(ALL_QUESTIONS, nw))).toBe(
      "/q/sc/2018-autumn/am1/q6",
    );
  });

  it("does not consolidate identical morning-II questions", () => {
    const sc = q({ session: "am2" });
    const pm = q({ id: "pm-2024a-am2-q1", exam: "pm", session: "am2" });
    const pool = [sc, pm];

    expect(getQuestionCanonicalRepresentative(pool, pm)).toBe(pm);
    expect(getQuestionCanonicalRepresentative(pool, sc)).toBe(sc);
  });

  it("chooses a playable representative deterministically, independent of pool order", () => {
    const unavailableSc = q({ explanation: "正解はアです。" });
    const pm = q({ id: "pm-2024a-am1-q1", exam: "pm" });

    expect(getQuestionCanonicalRepresentative([unavailableSc, pm], unavailableSc)).toBe(pm);
    expect(getQuestionCanonicalRepresentative([pm, unavailableSc], unavailableSc)).toBe(pm);
  });

  it("keeps the requested exam route resolvable while canonicalizing its metadata", () => {
    const sc = q({});
    const pm = q({ id: "pm-2024a-am1-q1", exam: "pm", category: "経営戦略", explanation: "PM向けの解説です。" });
    const pool = [pm, sc];
    const requested = findQuestionByRoute(pool, {
      exam: "pm",
      yearSeason: "2024-autumn",
      section: "am1",
      qnum: "q1",
    });

    expect(requested).toBe(pm);
    expect(requested?.category).toBe("経営戦略");
    expect(questionPagePath(getQuestionCanonicalRepresentative(pool, requested!))).toBe(
      "/q/sc/2024-autumn/am1/q1",
    );
    expect(isQuestionCanonicalRepresentative(pool, pm)).toBe(false);
    expect(isQuestionCanonicalRepresentative(pool, sc)).toBe(true);
  });

  it("lists every representative and no exact-duplicate alias in the sitemap pool", () => {
    const sitemapQuestions = getSitemapQuestions();
    const sitemapIds = new Set(sitemapQuestions.map((question) => question.id));
    const aliases = getIndexableQuestions().filter(
      (question) => !isQuestionCanonicalRepresentative(ALL_QUESTIONS, question),
    );

    expect(aliases.length).toBeGreaterThan(0);
    expect(aliases.filter((question) => sitemapIds.has(question.id))).toEqual([]);
    for (const alias of aliases) {
      expect(
        sitemapIds.has(getQuestionCanonicalRepresentative(ALL_QUESTIONS, alias).id),
      ).toBe(true);
    }
    for (const question of sitemapQuestions) {
      expect(isQuestionCanonicalRepresentative(ALL_QUESTIONS, question)).toBe(true);
    }
  });

  it("emits the representative canonical while retaining the requested exam's metadata", async () => {
    // These two pages have the same official source question but deliberately
    // different editorial categories in the corpus.
    const metadata = await generateMetadata({
      params: Promise.resolve({
        exam: "nw",
        yearSeason: "2009-autumn",
        section: "am1",
        qnum: "q2",
      }),
    });

    expect(metadata.alternates?.canonical).toBe("/q/sc/2009-autumn/am1/q2");
    expect(metadata.openGraph?.url).toBe("/q/sc/2009-autumn/am1/q2");
    expect(metadata.description).toContain("・ネットワーク");
    expect(metadata.description).not.toContain("・基礎理論");
  });
});
