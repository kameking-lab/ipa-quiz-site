// @vitest-environment node
import { createHash } from "node:crypto";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { gzipSync } from "node:zlib";
import { serialize } from "node:v8";
import { afterEach, describe, expect, it, vi } from "vitest";
import { readPublicImageSizes } from "@/lib/questions/read-public-image-sizes";
import { openQuestionCorpus, QUESTION_CORPUS_DIR, type QuestionCorpusManifest } from "@/lib/questions/corpus-files";
import { questionPagePath } from "@/lib/seo/question-url";
import { QUESTION_PAGE_INDEX_FILE, type QuestionPageIndex } from "@/lib/questions/question-page-index";
import type { ExamCode, Question } from "@/lib/questions/types";

const roots: string[] = [];
afterEach(() => {
  vi.doUnmock("@/lib/questions/corpus-files");
  vi.doUnmock("@/lib/questions/question-page-index");
  vi.resetModules();
  for (const root of roots.splice(0)) rmSync(root, { recursive: true, force: true });
});
function fixture() {
  mkdirSync(resolve(".cache"), { recursive: true });
  const root = mkdtempSync(resolve(".cache/question-corpus-test-"));
  roots.push(root);
  const dir = join(root, QUESTION_CORPUS_DIR);
  mkdirSync(dir, { recursive: true });
  const question = JSON.parse(readFileSync(resolve("data/questions/denken3/launch.json"), "utf8"))[0] as Question;
  function entry(rows: Question[], encoding = "json") {
    const bytes = encoding === "v8" ? serialize(rows) : Buffer.from(JSON.stringify(rows));
    const file = `${createHash("sha256").update(bytes).digest("hex")}.${encoding}.gz`;
    writeFileSync(join(dir, file), gzipSync(bytes));
    return { file, count: rows.length };
  }
  const first = entry([question]);
  const second = entry([{ ...question, id: "second" }, question]);
  const manifest: QuestionCorpusManifest = {
    version: 1,
    staticExams: { "haiden-seigyo3": first, denken3: second },
    lazyExams: { denken3: first, "haiden-seigyo3": second },
  };
  const save = () => writeFileSync(join(dir, "manifest.json"), JSON.stringify(manifest));
  save();
  return { root, dir, first, question, manifest, save, entry };
}

describe("prebuilt question corpus", () => {
  it("measures only allowlisted qualification assets for the page index", async () => {
    const base = "/api/qualification-assets/khk-kagaku/";
    const wide = base + "2024-AX-shared-1.png";
    expect(await readPublicImageSizes([wide, base + "missing.png", base + "../image-assets.json"])).toEqual({
      [wide]: { width: 1093, height: 313 },
    });
  });
  it("restores the binary format without losing optional undefined properties", () => {
    const f = fixture();
    const rows = [{ ...f.question, explanationSections: undefined }];
    f.manifest.lazyExams.denken3 = f.entry(rows, "v8");
    f.save();
    expect(openQuestionCorpus(f.root).lazyExam("denken3")).toStrictEqual(rows);
  });
  it("retains separate static/lazy pools and loads only requested files once", () => {
    const f = fixture();
    const corpus = openQuestionCorpus(f.root);
    const rows = corpus.staticExam("haiden-seigyo3");
    expect(rows).toEqual([f.question]);
    rmSync(join(f.dir, f.first.file));
    expect(corpus.lazyExam("denken3")).toBe(rows);
    expect(corpus.lazyCount("denken3")).toBe(1);
    expect(corpus.staticExam("denken3").map(q => q.id)).toEqual(["second", f.question.id]);
    expect(corpus.lazyExam("ip")).toEqual([]);
  });

  it("preserves registry aliases, lazy ordering, counts and defensive list copies", async () => {
    const f = fixture();
    vi.doMock("@/lib/questions/corpus-files", () => ({ getQuestionCorpus: () => openQuestionCorpus(f.root) }));
    const registry = await import("@/lib/questions/runtime-registry");
    const loaders = await import("@/lib/questions/runtime-loaders");
    expect(Object.keys(registry.QUESTIONS_BY_EXAM)).toEqual(["haiden-seigyo3", "denken3"]);
    expect(registry.QUESTIONS_BY_EXAM["haidenban-kumitate3"]).toEqual(registry.QUESTIONS_BY_EXAM["haiden-seigyo3"]);
    expect(registry.ALL_QUESTIONS.map(q => q.id)).toEqual([f.question.id, "second", f.question.id]);
    expect(loaders.getRegisteredExamCodes()).toEqual(["denken3", "haiden-seigyo3"]);
    expect((await loaders.getQuestionsForExam("haidenban-kumitate3")).map(q => q.id)).toEqual(["second", f.question.id]);
    expect(await loaders.getQuestionCountsByExam()).toEqual({ denken3: 1, "haiden-seigyo3": 2 });
    const all = await loaders.getAllQuestionsLazy();
    all.reverse();
    expect((await loaders.getAllQuestionsLazy()).map(q => q.id)).toEqual([f.question.id, "second", f.question.id]);
  });

  it("opens the static corpus once and shares objects with lazy exam pools", () => {
    const f = fixture();
    f.manifest.staticCorpus = f.entry([f.question, { ...f.question, id: "second" }, f.question]);
    f.save();
    const corpus = openQuestionCorpus(f.root);
    const lazy = corpus.lazyExam("denken3");
    rmSync(join(f.dir, f.first.file));
    expect(corpus.staticExam("haiden-seigyo3")).toBe(lazy);
    expect(corpus.staticExam("denken3").map(q => q.id)).toEqual(["second", f.question.id]);
    expect(corpus.lazyExam("haiden-seigyo3")).toBe(corpus.staticExam("denken3"));
  });

  it("serves question-page pools, canonical URLs and ordered cross-exam links without the full snapshot", async () => {
    const f = fixture();
    const { session, type, year, category } = f.question;
    const topicTags = ["electrical circuits"];
    const current = { ...f.question, topicTags, imageUrls: ["/figure.webp"] };
    const first = { ...current, id: "first", exam: "haiden-seigyo3" as const };
    const second = { ...first, id: "second" };
    const canonical = { ...first, id: "canonical" };
    f.manifest.staticExams = { denken3: f.entry([current]), "haiden-seigyo3": f.entry([first, second, canonical]) };
    f.manifest.staticCorpus = { file: "static-corpus.v8.gz", count: 3 };
    writeFileSync(join(f.dir, f.manifest.staticCorpus.file), "unreadable snapshot");
    f.save();
    const index: QuestionPageIndex = {
      imageSizes: { "/figure.webp": { width: 640, height: 800 }, "/other.webp": { width: 100, height: 100 } },
      canonicalPaths: new Map([[current.id, "/q/canonical"]]),
      canonicalIds: new Map([[current.id, "canonical"]]),
      candidates: [2, 1, 0].map(offset => ({
        id: [first, second, canonical][offset].id, exam: "haiden-seigyo3", offset, session, type, year, category, topicTags,
      })),
    };
    writeFileSync(join(f.root, QUESTION_PAGE_INDEX_FILE), gzipSync(serialize(index)));
    const corpus = openQuestionCorpus(f.root);
    vi.doMock("@/lib/questions/corpus-files", () => ({ getQuestionCorpus: () => corpus }));
    vi.doMock("@/lib/questions/question-page-index", async importOriginal => {
      const original = await importOriginal<typeof import("@/lib/questions/question-page-index")>();
      return { ...original, readQuestionPageIndex: () => original.readQuestionPageIndex(f.root) };
    });
    const pages = await import("@/lib/questions/runtime-question-page-data");
    expect(pages.questionPageExamPool("denken3")).toEqual([current]);
    expect(pages.questionPageExamPool("__proto__" as ExamCode)).toEqual([]);
    expect(pages.questionPageImageSizes(current)).toEqual({ "/figure.webp": { width: 640, height: 800 } });
    const enriched = { ...current, figureDimensions: { "/figure.webp": { width: 800, height: 400 } } };
    expect(pages.questionPageImageSizes(enriched)).toEqual(enriched.figureDimensions);
    expect(pages.questionPageCanonicalPath(current)).toBe("/q/canonical");
    expect(pages.questionPageCrossExam(current, 2)).toEqual({ questions: [second, first], mode: "topic" });
  });

  it("resolves an electrical original from the production exam pool", async () => {
    const f = fixture();
    const quiz = JSON.parse(readFileSync(resolve("data/questions/denken3/launch.json"), "utf8")) as Question[];
    const question = quiz.find(q => q.id === "denken3-2025-lower-machinery-q01")!;
    f.manifest.staticExams.denken3 = f.entry([question]);
    f.save();
    const corpus = openQuestionCorpus(f.root);
    vi.doMock("@/lib/questions/corpus-files", () => ({ getQuestionCorpus: () => corpus }));
    vi.doMock("@/lib/questions/question-page-index", async importOriginal => {
      const original = await importOriginal<typeof import("@/lib/questions/question-page-index")>();
      return { ...original, readQuestionPageIndex: () => original.readQuestionPageIndex(f.root) };
    });
    const pages = await import("@/lib/questions/runtime-question-page-data");
    const [loaded] = pages.questionPageExamPool("denken3");
    expect(pages.questionPageCanonicalPath(loaded)).toBe("/denken3/2025-lower/machine/q1");
  });

  it("keeps canonical and related links when the question-page index is missing", async () => {
    const f = fixture();
    const question = { ...f.question, topicTags: ["electrical circuits"] };
    const duplicate = { ...question, id: "duplicate", exam: "haiden-seigyo3" as const };
    const related = { ...duplicate, id: "related", qNumber: 2, question: "誘電体の静電容量を求めよ。" };
    f.manifest.staticExams = { denken3: f.entry([question]), "haiden-seigyo3": f.entry([duplicate, related]) };
    f.save();
    const corpus = openQuestionCorpus(f.root);
    vi.doMock("@/lib/questions/corpus-files", () => ({ getQuestionCorpus: () => corpus }));
    vi.doMock("@/lib/questions/question-page-index", async importOriginal => {
      const original = await importOriginal<typeof import("@/lib/questions/question-page-index")>();
      return { ...original, readQuestionPageIndex: () => original.readQuestionPageIndex(f.root) };
    });
    const pages = await import("@/lib/questions/runtime-question-page-data");
    expect(pages.questionPageCanonicalPath(question)).toBe(questionPagePath(question));
    expect(pages.questionPageCanonicalPath(duplicate)).toBe(questionPagePath(question));
    expect(pages.questionPageCrossExam(question, 2)).toEqual({ questions: [related], mode: "topic" });
    expect(pages.questionPageCrossExam(duplicate, 2).questions).toEqual([]);
  });

  it("rejects invalid versions, paths, and question counts", () => {
    const f = fixture();
    f.manifest.staticExams.denken3!.file = "../outside.json.gz";
    f.save();
    expect(() => openQuestionCorpus(f.root).staticExam("denken3")).toThrow("filename");
    f.manifest.staticExams.denken3 = { ...f.first, count: 20 };
    f.save();
    expect(() => openQuestionCorpus(f.root).staticExam("denken3")).toThrow("count mismatch");
    writeFileSync(join(f.dir, "manifest.json"), '{"version":0}');
    expect(() => openQuestionCorpus(f.root)).toThrow("Invalid question corpus");
  });
});
