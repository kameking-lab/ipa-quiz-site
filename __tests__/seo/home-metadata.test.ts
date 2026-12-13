import { describe, expect, it } from "vitest";

import { metadata } from "@/app/page";
import { PLAN_OFFER } from "@/lib/billing/plan-offer";
import { getHomeDirectory } from "@/lib/home/home-directory";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/seo/config";

/**
 * Home SERP-snippet quality (致命傷⑦).
 *
 * Google was overriding the homepage meta description and synthesising a snippet
 * from the rendered body, pulling the HeroAiDemo widget text
 * (「サンプル. AI 解説デモ. Q: 公開鍵暗号…」) into the SERP. The demo now carries
 * data-nosnippet (see HeroAiDemo) and this locks the description to a clean,
 * snippet-budget value that never contains the demo wording.
 */
describe("home metadata — SERP snippet quality", () => {
  const title = String(metadata.title ?? "");
  const desc = String(metadata.description ?? "");

  it("keeps the mobile title short and the brand visible exactly once", () => {
    expect(title.startsWith(`${SITE_NAME}｜`)).toBe(true);
    expect(title.split(SITE_NAME)).toHaveLength(2);
    expect(title.length).toBeLessThanOrEqual(30);
  });

  it("puts the daily practice limit and AI follow-up in the first 40 characters", () => {
    expect(desc.length).toBeGreaterThanOrEqual(80);
    expect(desc.length).toBeLessThanOrEqual(110);
    const lead = desc.slice(0, 40);
    expect(lead).toContain(`過去問演習は1日${PLAN_OFFER.freeDaily}問まで無料。`);
    expect(lead).toContain("その場でAIに質問");
    expect(lead).toContain("スマホ");
    expect(desc).toContain("解説");
  });

  it("never contains the demo-widget wording", () => {
    for (const bad of ["サンプル", "デモ", "AI 解説デモ", "公開鍵暗号", "Q:"]) {
      expect(desc.includes(bad), `description must not contain "${bad}"`).toBe(false);
    }
  });

  it("uses the shared description and keeps both social cards in sync", () => {
    expect(desc).toBe(SITE_DESCRIPTION);
    expect(metadata.openGraph).toMatchObject({ title, description: desc, url: "/" });
    expect(metadata.twitter).toMatchObject({ title, description: desc });
    expect(metadata.alternates?.canonical).toBe("/");
  });

  it("backs the advertised counts and examples with the published home directory", () => {
    const domains = getHomeDirectory();
    const questions = domains.reduce((sum, domain) => sum + domain.totalQuestions, 0);
    const qualifications = domains.reduce((sum, domain) => sum + domain.qualificationCount, 0);
    expect(title).toBe(`${SITE_NAME}｜資格の過去問${Math.floor(questions / 10_000)}万問以上を解説つきで無料で始める`);
    const advertised = desc.match(/([1-9]\d*)以上の資格・試験区分/);
    expect(advertised).not.toBeNull();
    expect(qualifications).toBeGreaterThanOrEqual(Number(advertised?.[1]));

    const items = domains.flatMap(domain => [...domain.featured, ...domain.compact]);
    for (const name of ["ITパスポート", "基本情報技術者", "宅建", "看護師"]) {
      expect(desc).toContain(name);
      expect(items.some(item => item.name === name && item.questionCount > 0), name).toBe(true);
    }
  });
});
