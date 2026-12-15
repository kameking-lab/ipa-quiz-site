import { existsSync } from "node:fs";
import { NextRequest } from "next/server";
import { describe, expect, it } from "vitest";
import { QUESTIONS_BY_EXAM } from "@/data/questions";
import duplicates from "@/docs/question-sources/ipa-archive-duplicates.json";
import figures from "@/data/questions/corrections/ipa-archive-figures.json";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { IPA_TOP_CODES } from "@/lib/seo/ipa-top";
import { ipaArchiveDestination } from "@/lib/seo/ipa-archive";
import { questionPagePath } from "@/lib/seo/question-url";
import { getQuestionCanonicalRepresentative } from "@/lib/seo/question-canonical";
import { middleware } from "@/middleware";

const pool = IPA_TOP_CODES.flatMap(exam => QUESTIONS_BY_EXAM[exam] ?? []);
const byPath = new Map(pool.map(q => [questionPagePath(q), q]));
const byId = new Map(pool.map(q => [q.id, q]));

describe("IPA question archive", () => {
  it.each([
    ["db-2025a-am1", 30],
    ["db-2025a-am2", 25],
    ["db-2025a-pm1", 3],
    ["db-2025a-pm2", 2],
    ["fe-2026cbt-kamoku-a", 20],
    ["fe-2026cbt-kamoku-b", 6],
  ] as const)("keeps the published range of %s playable", (prefix, count) => {
    const questions = pool.filter(q => q.id.startsWith(prefix + "-q"));
    expect(questions.map(q => q.qNumber).sort((a, b) => a - b))
      .toEqual(Array.from({ length: count }, (_, i) => i + 1));
    for (const q of questions) {
      expect(isPracticeReadyQuestion(q), q.id).toBe(true);
      expect(ipaArchiveDestination(questionPagePath(q)), q.id).toBeUndefined();
    }
  });

  it("keeps every playable paper slot and resolves retired questions in one step", () => {
    const failures = [];
    for (const [path, q] of byPath) {
      const destination = ipaArchiveDestination(path);
      if (isPracticeReadyQuestion(q)) {
        if (destination !== undefined) failures.push(path);
      } else if (destination !== 410) {
        const target = destination && byPath.get(destination);
        const duplicateId = (duplicates as Record<string, string>)[q.id];
        const duplicate = byId.get(duplicateId);
        const samePaperSlot = target && target.qNumber === q.qNumber &&
          target.sourcePdfUrl.split("#", 1)[0] === q.sourcePdfUrl.split("#", 1)[0];
        const same = target && (samePaperSlot ||
          duplicate && getQuestionCanonicalRepresentative(pool, duplicate).id === target.id);
        if (!target || !isPracticeReadyQuestion(target) || !same ||
            questionPagePath(getQuestionCanonicalRepresentative(pool, target)) !== destination) failures.push(path);
      }
    }
    expect(failures).toEqual([]);
  });

  it("checks reviewed cross-edition duplicates against their text, choices and answer", () => {
    const normalize = (s: string) => s.normalize("NFKC").replace(/、/g, ",").replace(/\s+/g, "");
    for (const [id, targetId] of Object.entries(duplicates)) {
      const q = byId.get(id)!;
      const target = byId.get(targetId)!;
      expect(normalize(q.question), id).toEqual(normalize(target.question));
      const choices = (values: typeof q.choices) =>
        Object.fromEntries(Object.entries(values ?? {}).map(([k, v]) => [k, normalize(v)]));
      expect(choices(q.choices), id).toEqual(choices(target.choices));
      expect(q.answer, id).toEqual(target.answer);
      expect(isPracticeReadyQuestion(target), targetId).toBe(true);
    }
  });

  it.each([7, 10])("keeps PM 2018 autumn morning I Q%i playable with an SC canonical", number => {
    const pmPath = `/q/pm/2018-autumn/am1/q${number}`;
    const scPath = `/q/sc/2018-autumn/am1/q${number}`;
    const pm = byPath.get(pmPath)!;
    const sc = byPath.get(scPath)!;

    expect(isPracticeReadyQuestion(pm)).toBe(true);
    expect(pm.question).toBe(sc.question);
    expect(pm.choices).toEqual(sc.choices);
    expect(pm.imageUrls).toEqual(sc.imageUrls);
    expect(ipaArchiveDestination(pmPath)).toBeUndefined();
    expect(questionPagePath(getQuestionCanonicalRepresentative(pool, pm))).toBe(scPath);
    expect(ipaArchiveDestination(pmPath + "/")).toBe(scPath);
  });

  it("publishes each recovered question with its local original figure", () => {
    for (const [id, crop] of Object.entries<{ file: string; page: number; context?: string[] }>(figures)) {
      const q = byId.get(id)!;
      const files = [...(crop.context ?? []), crop.file];
      const urls = files.map(file => "/questions/ipa-archive/" + file);
      expect(isPracticeReadyQuestion(q), id).toBe(true);
      expect(q.imageUrls, id).toEqual(urls);
      for (const url of urls) expect(existsSync("public" + url), id).toBe(true);
      expect(crop.page, id).toBeGreaterThan(0);
    }
  });

  it.each([
    ["/q/au/2022-autumn/am1/q18", "/q/sc/2022-autumn/am1/q18"],
    ["/Q/AU/2022/FALL/午前Ⅰ/問018/", "/q/sc/2022-autumn/am1/q18"],
    ["/q/sc/2016-spring/am1/q2", "/q/nw/2016-spring/am1/q2"],
    ["/q/sa/2017-spring/am1/q16", "/q/nw/2017-spring/am1/q16"],
    ["/q/sm/2019-spring/am1/q10", "/q/nw/2019-spring/am1/q10"],
    ["/q/db/2016-autumn/am1/q7", "/q/au/2016-autumn/am1/q7"],
    ["/q/es/2016-autumn/am1/q7", "/q/au/2016-autumn/am1/q7"],
    ["/q/pm/2016-autumn/am1/q7", "/q/au/2016-autumn/am1/q7"],
    ["/q/sc/2016-autumn/am1/q7", "/q/au/2016-autumn/am1/q7"],
    ["/ap/q/2025-spring-am/q1", "/q/ap/2025-spring/am/q1"],
    ["/ap/2025-spring/am/q1", "/q/ap/2025-spring/am/q1"],
    ["/q/ap/2025-spring/am", "/ap/2025-spring"],
    ["/q/ip/2014-autumn/am/q", "/ip/2014-autumn"],
    ["/Q/IP/2014/FALL/午前/", "/ip/2014-autumn"],
    ["/q/IP", "/ip"],
    ["/q/ip/2014-autumn/am/q92/", "/q/ip/2014-autumn/am/q92"],
    ["/ip/topic/" + encodeURIComponent(encodeURIComponent("テクノロジ")), "/ip/topic/" + encodeURIComponent("テクノロジ")],
  ])("301s %s to its final destination and preserves the query", (from, to) => {
    const response = middleware(new NextRequest(new URL(from + "?ref=archive", "https://example.org")));
    expect(response.status).toBe(301);
    expect(response.headers.get("location")).toBe("https://example.org" + to + "?ref=archive");
  });

  it("distinguishes an attested removal from malformed and invented URLs", () => {
    expect(ipaArchiveDestination("/q/st/2009-autumn/am2/q23")).toBe(410);
    for (const path of ["/q/ap/2025-spring/am/q9999", "/q/ip/%ZZ/am/q92"]) {
      expect(ipaArchiveDestination(path)).toBeUndefined();
    }
  });
});
