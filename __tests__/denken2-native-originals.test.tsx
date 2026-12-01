import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { renderToStaticMarkup } from "react-dom/server";
import sharp from "sharp";
import { describe, expect, it } from "vitest";
import { NativeReader } from "@/components/denken2/NativeReader";
import { DENKEN2_QUESTIONS } from "@/data/questions/denken2";
import {
  NATIVE_EDITIONS, NATIVE_QUESTIONS, getNativeQuestion, nativeQuestionPaths,
} from "@/lib/denken2/native";
import { renderExamsSitemapXml } from "@/lib/seo/sitemap-xml";
import { filterQuestions } from "@/lib/questions/filter";
import { getChoiceKeys, requiredSelectionCount } from "@/lib/questions/answers";

describe("Denken2 native original boundary", () => {
  it("keeps all 30 originals in the 2026 subject quizzes and preserves the native corpus", () => {
    const primary = DENKEN2_QUESTIONS.filter(q => q.year === 2026 && q.season === "primary");
    expect(primary).toHaveLength(150);
    expect(new Set(primary.map(q => `${q.session}:${q.qNumber}`)).size).toBe(30);
    expect(NATIVE_EDITIONS.map(item => item.year)).toEqual([2026, 2025]);
    expect(NATIVE_QUESTIONS).toHaveLength(156);
    expect(NATIVE_EDITIONS.map(item => item.questions.reduce(
      (sum, q) => sum + (q.year === 2026 && q.subject === "machine" && q.number === 7 ? 10 : 5), 0,
    ))).toEqual([85, 80]);
    expect(new Set(NATIVE_QUESTIONS.map(q => q.id)).size).toBe(156);
    expect(NATIVE_QUESTIONS.reduce((sum, q) => sum + (q.year === 2026 && q.subject === "machine" && q.number === 7 ? 10 : 5), 0)).toBe(785);
    expect(NATIVE_QUESTIONS.filter(q => q.year === 2025 && q.subject === "power")).toHaveLength(7);
    expect(NATIVE_QUESTIONS.filter(q => q.year === 2025 && q.subject === "law").map(q => q.number)).toEqual([1, 2, 4, 7]);
    for (const number of [3, 5, 6]) expect(getNativeQuestion(2025, "law", number)).toBeUndefined();
    expect(getNativeQuestion(2025, "power", 7)?.questionText).toContain("文中の□に");
  });

  it("serves all 16 theory and machine originals in standard practice with their official keys", () => {
    const iroha = ["イ", "ロ", "ハ", "ニ", "ホ", "ヘ", "ト", "チ", "リ", "ヌ", "ル", "ヲ", "ワ", "カ", "ヨ"];
    for (const [session, subject] of [["riron", "theory"], ["kikai", "machine"]] as const) {
      const quiz = filterQuestions(DENKEN2_QUESTIONS, { mode: "year", exam: "denken2", year: 2026, season: "primary", session, inOrder: true });
      expect(quiz).toHaveLength(40);
      for (const q of quiz) {
        const original = getNativeQuestion(2026, subject, q.qNumber)!;
        const slot = original.slots[Number(q.part) - 1];
        expect(q.sourcePdfUrl).toBe(original.sourcePdfUrl);
        const keys = getChoiceKeys(q.choices);
        expect(Object.keys(q.choiceExplanations ?? {})).toEqual(keys);
        expect(q.hasImage).toBe(subject === "theory" || q.qNumber === 4);
        for (const url of q.imageUrls ?? []) expect(readFileSync(join(process.cwd(), "public", url.slice(1))).length).toBeGreaterThan(0);
        if ("officialDefinition" in slot) {
          expect(requiredSelectionCount(q)).toBe(2);
          expect((q.answer as (typeof keys)[number][]).map(key => q.choices?.[key])).toEqual([
            expect.stringContaining(`B(${slot.officialDefinition})`),
            expect.stringContaining(`C(${slot.officialUnit})`),
          ]);
        } else {
          expect(q.answer).toBe(keys[iroha.indexOf(slot.officialAnswer)]);
        }
      }
    }
  });

  it("preserves machine 2026 Q7 as one original with A/B/C tables and ten answer inputs", () => {
    const q = getNativeQuestion(2026, "machine", 7)!;
    expect(Object.keys(q.choiceGroups)).toHaveLength(3);
    expect(Object.keys(q.choiceGroups)).toEqual(["A（測光量）", "B（定義）", "C（単位）"]);
    const doc = new DOMParser().parseFromString(renderToStaticMarkup(<NativeReader question={q} />), "text/html");
    expect(doc.querySelectorAll('[aria-label="原本の表と解答群"] table')).toHaveLength(3);
    expect(doc.querySelectorAll('select')).toHaveLength(10);
    expect(doc.querySelectorAll('select[aria-label$="・定義"]')).toHaveLength(5);
    expect(doc.querySelectorAll('select[aria-label$="・単位"]')).toHaveLength(5);
    expect(doc.body.textContent).not.toContain("公式正答：");
    expect(doc.querySelectorAll('[aria-label="公式問題原本画像"] img').length).toBeGreaterThan(0);
  });

  it("uses five independent five-choice banks for machine 2025 Q8", () => {
    const q = getNativeQuestion(2025, "machine", 8)!;
    expect(Object.keys(q.choiceGroups)).toEqual(["1", "2", "3", "4", "5"]);
    const doc = new DOMParser().parseFromString(renderToStaticMarkup(<NativeReader question={q} />), "text/html");
    expect(doc.querySelectorAll('[aria-label="原本の表と解答群"] table')).toHaveLength(5);
    expect(doc.querySelectorAll("select")).toHaveLength(5);
    expect([...doc.querySelectorAll("select")].every(select => select.options.length === 6)).toBe(true);
  });

  it("has every source image byte-identical, decodable, and linked from native question routes", async () => {
    const pages = new Map(NATIVE_QUESTIONS.flatMap(q => q.sourcePages.map(page => [page.url, page] as const)));
    expect(pages.size).toBe(257);
    for (const page of pages.values()) {
      const data = readFileSync(join(process.cwd(), "public", page.url.slice(1)));
      expect(createHash("sha256").update(data).digest("hex")).toBe(page.sha256);
      const image = await sharp(data).metadata();
      expect(["jpeg", "png"]).toContain(image.format);
      expect(image.width).toBeGreaterThan(300);
      expect(image.height).toBeGreaterThan(300);
    }
    const routes = nativeQuestionPaths();
    expect(routes).toHaveLength(156);
    const sitemap = renderExamsSitemapXml();
    for (const route of routes) expect(sitemap).toContain(route);
  });
});
