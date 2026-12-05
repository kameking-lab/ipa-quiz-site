import { describe, expect, it } from "vitest";
import { ALL_QUESTIONS } from "@/data/questions";
import { isIpaSourceHost, questionSourceLinks } from "@/lib/questions/source-link";
import { questionDisplayNumber } from "@/lib/questions/display";
import { isIpaTop } from "@/lib/seo/ipa-top";
import { questionSourceEdition } from "@/lib/questions/source-label";
import { QUESTION_SEASONS } from "@/lib/questions/types";
import { examTopTitle, getAvailableExams, getQuestionsByExamStrict } from "@/lib/seo/exam-meta";
import { buildQuestionJsonLd, questionBreadcrumbItems } from "@/lib/seo/question-jsonld";
import { questionHeading, questionSnippet, questionTitle } from "@/lib/seo/question-meta";
import { questionPagePath } from "@/lib/seo/question-url";
import { seasonLabel } from "@/lib/utils";

const byPath = new Map(ALL_QUESTIONS.map(question => [questionPagePath(question), question]));

describe("public page labels", () => {
  it("uses Japanese exam names in sitemap qualification titles and question headings and breadcrumbs", () => {
    const broken = getAvailableExams().filter(exam => {
      const question = getQuestionsByExamStrict(exam)[0];
      const rawCode = exam.toUpperCase();
      return [examTopTitle(exam), questionHeading(question), questionBreadcrumbItems(question)[1].name]
        .some(label => label.split(/\s+/).includes(rawCode));
    });
    expect(broken).toEqual([]);
  });

  it("labels every registered edition and distinguishes the Tokyo and Kansai papers", () => {
    const seasons = new Set([...QUESTION_SEASONS, ...ALL_QUESTIONS.map(question => question.season)]);
    expect([...seasons].filter(season => seasonLabel(season) === season)).toEqual([]);
    const annual = getQuestionsByExamStrict("tohan").find(q => q.year === 2026 && q.season === "annual")!;
    const kansai = getQuestionsByExamStrict("tohan").find(q => q.year === 2026 && q.season === "kansai")!;
    expect(questionSourceEdition(annual)).toContain("東京");
    expect(questionSourceEdition(kansai)).toContain("関西");
  });

  it("reserves the IPA source label for links to IPA", () => {
    const mismatches = new Set<string>();
    for (const question of ALL_QUESTIONS) {
      const links = questionSourceLinks(question);
      for (const link of [links.question, links.answer]) {
        if (!link) continue;
        const host = new URL(link.href).hostname;
        if ((link.label.includes("IPA") && !isIpaSourceHost(host)) || (isIpaSourceHost(host) && !isIpaTop(question.exam))) {
          mismatches.add(`${question.exam}: ${host}`);
        }
      }
    }
    expect([...mismatches]).toEqual([]);
    const tokyo = byPath.get("/q/tohan/2023-tokyo/gakka/q106")!;
    expect(questionSourceLinks(tokyo).question?.label).toContain("東京都保健医療局");
  });

  it.each([
    ["/q/unko-kanrisha-ryokaku/2024-cbt/gakka/q1", "問1", "問問1"],
    ["/q/tohan-hokkaido-tohoku/2026-annual/gakka/q58", "午前 問58", "問午前"],
    ["/q/zensho-calc/2022-second/gakka-I/q9", "普通計算 A構成比 4", "普通計算 A A"],
    ["/q/zensho-calc/2025-annual/gakka/q16", "除算（6）", "問除算"],
    ["/q/kanken-3/2024-late/gakka/q4", "（一）4", "問（一）"],
  ])("preserves the printed label for %s", (path, printed, broken) => {
    const question = byPath.get(path)!;
    expect(questionHeading(question)).toContain(printed);
    expect(questionBreadcrumbItems(question)[3].name).toBe(printed);
    expect(questionTitle(question)).not.toContain(broken);
  });

  it("keeps the printed skills-test label and displays the format on the public page", () => {
    const question = byPath.get("/q/kenchiku-daiku1/2024-late/gakka/q14")!;
    expect(questionDisplayNumber(question)).toBe("A群 14");
    expect(questionHeading(question)).toContain("○×問題 問14");
    expect(questionBreadcrumbItems(question)[3].name).toBe("○×問題 問14");
    expect(questionTitle(question)).toContain("○×問題 問14");
  });

  it.each([
    "/q/ip/2016-spring/am/q53",
    "/q/db/2017-spring/am2/q24",
  ])("leaves image-only placeholders out of search results for %s", path => {
    const question = byPath.get(path)!;
    const title = questionTitle(question);
    const graph = buildQuestionJsonLd({ question, pageUrlAbs: `https://www.kakomon-ai.jp${path}`, title });
    expect(title).toContain("（図表問題）");
    expect(questionSnippet(question)).toContain("原本画像");
    expect(JSON.stringify(graph)).not.toMatch(/"@type":"Question"|原本の[アイウエ]/);
  });

  it("uses the transcribed 2024 passenger question text in search metadata", () => {
    const path = "/q/unko-kanrisha-ryokaku/2024-cbt/gakka/q1";
    const question = byPath.get(path)!;
    const title = questionTitle(question);
    const graph = buildQuestionJsonLd({ question, pageUrlAbs: `https://www.kakomon-ai.jp${path}`, title });
    expect(title).toContain("一般旅客自動車運送事業者");
    expect(questionSnippet(question)).toContain("正しいものを２つ選びなさい");
    expect(JSON.stringify(graph)).toContain('"@type":"Question"');
  });
});
