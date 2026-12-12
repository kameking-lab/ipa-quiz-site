import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { EXAM_CATALOG, findExamEntry } from "@/lib/exam-library-catalog";
import { loadExamPaper } from "@/lib/exam-library-papers";
import maintenancePresentation from "@/data/exam-library/presentation/lckohyo-LC20262106.json";
import verification from "@/data/exam-library/source-packs/boiler-2026-october/verification.json";
import official from "@/data/exam-library/source-packs/boiler-2026-october/official-transcription.json";

const base = join(process.cwd(), "data/exam-library");
const read = (file: string) => JSON.parse(readFileSync(join(base, file), "utf8"));
const specs = [
  ["boiler1", "LC20262102", 40],
  ["boiler2", "LC20262103", 40],
  ["boiler-maintenance", "LC20262106", 30],
] as const;
const normalize = (text: string) => text.normalize("NFKC")
  .replace(/SOx/gu, "SOX")
  .replace(/\[([ABC])\]/gu, "$1")
  .replace(/\s|[○〇◯□]/gu, "");
const reviewedLayouts = new Set([
  "LC20262102-6", "LC20262102-10", "LC20262102-20",
  "LC20262106-22", "LC20262106-25",
]);

describe("reviewed October 2026 boiler manuscripts", () => {
  for (const [qualification, code, count] of specs) {
    it(`${qualification}: loads every existing manuscript with its independent official key and all five choices`, () => {
      const id = `lckohyo-${code}`;
      const entry = findExamEntry(id)!;
      const pin = verification.find((item) => item.paperId === id)!;
      const questions = loadExamPaper(id)!;
      const drafts = read(`source-packs/boiler-2026-october/${qualification}.json`);
      const source = official[code];
      expect(entry.date).toBe("2026-10");
      expect(entry.dateKind).toBe("publication");
      expect(entry.pdfUrl).toBe(pin.pdfUrl);
      expect(EXAM_CATALOG.filter((item) => item.pdfUrl === entry.pdfUrl)).toHaveLength(1);
      expect(questions).toHaveLength(count);
      expect(drafts).toHaveLength(count);
      expect(pin.officialKeys).toEqual(source.map((item) => item.answer));
      expect(questions.map((q) => q.correctChoice)).toEqual(pin.officialKeys);
      expect(questions.map((q) => q.sourcePages)).toEqual(pin.sourcePages);
      expect(questions.map((q) => q.sourcePages)).toEqual(source.map((item) => item.pages));
      expect(questions.map((q) => q.number)).toEqual(Array.from({ length: count }, (_, i) => i + 1));
      for (const [index, q] of questions.entries()) {
        const draft = drafts[index];
        expect(draft.sourcePdfUrl).toBe(entry.pdfUrl);
        expect(draft.season).toBe("autumn");
        expect(draft.answer).toBe("アイウエオ"[q.correctChoice! - 1]);
        expect(q.answerAuthority).toBe("official");
        expect(q.sourceQuestionNumber).toBe(index + 1);
        expect(q.presentation?.sourceHash).toBe(createHash("sha256").update(q.text).digest("hex"));
        const draftPrompt = code === "LC20262106" && q.number === 25
          ? draft.question.replace(/(\nＡ\nＢ\nＣ)\1$/u, "$1")
          : draft.question;
        expect(normalize(q.presentation!.prompt)).toBe(normalize(draftPrompt));
        expect(q.presentation!.choices.map((choice) => normalize(choice.text)))
          .toEqual(Array.from("アイウエオ", (key) => normalize(draft.choices[key])));
        expect(q.explanation!.length).toBeGreaterThanOrEqual(120);
        expect(q.explanation).not.toMatch(/解説は独自作成|法令は出題時点|準備中/);
        for (const image of [...q.images, ...q.presentation!.figures.map((figure) => figure.src)]) {
          const bytes = readFileSync(join(process.cwd(), "public", image));
          expect(bytes.toString("ascii", 0, 4)).toBe("RIFF");
          expect(bytes.toString("ascii", 8, 12)).toBe("WEBP");
        }
        expect(q.images).toHaveLength(q.sourcePages!.length);
        for (const [pageIndex, image] of q.images.entries()) {
          expect(image).toContain(`-p${q.sourcePages![pageIndex]}-`);
        }
        if (!reviewedLayouts.has(`${code}-${q.number}`)) {
          const draftText = draft.question + Array.from("アイウエオ", (key, i) => `（${i + 1}）${draft.choices[key]}`).join("");
          expect(normalize(source[index]!.text.replace(/^問\s*[0-9０-９]+\s*/u, "")))
            .toBe(normalize(draftText));
        }
      }
    });
  }

  it("keeps the fraction choices and required diagrams, and excludes the exemption notice from Q20", () => {
    const boiler = loadExamPaper("lckohyo-LC20262102")!;
    expect(boiler[5]!.presentation!.choices.map((choice) => choice.text))
      .toEqual(["dL/dt", "πdL", "π(dt)L", "πdt²/4", "πd²/4"]);
    expect(boiler[5]!.correctChoice).toBe(4);
    expect(boiler[5]!.presentation!.figures).toHaveLength(1);
    expect(boiler[9]!.presentation!.figures).toHaveLength(1);
    const maintenance = loadExamPaper("lckohyo-LC20262106")!;
    expect(maintenance[19]!.text).not.toContain("免除者");
    expect(maintenance[19]!.presentation!.choices[4]!.text).not.toContain("免除者");
    expect(maintenance[21]!.presentation!.figures).toHaveLength(1);
    const boiler2 = loadExamPaper("lckohyo-LC20262103")!;
    expect(boiler2.every((q) => q.presentation!.figures.length === 0)).toBe(true);
    expect(boiler2[28]!.presentation!.prompt).toContain("kW/m³");
    for (const index of [0, 25, 28, 34, 38]) {
      expect(boiler2[index]!.presentation!.prompt).toMatch(/［Ａ］.*［Ｂ］.*［Ｃ］/su);
    }
    for (const id of ["lckohyo-LC20260402-1", "lckohyo-LC20260403", "lckohyo-LC20260406"]) {
      expect(existsSync(join(base, "papers", `${id}.json`))).toBe(true);
      expect(EXAM_CATALOG.filter((entry) => entry.id === id)).toHaveLength(1);
    }
  });

  it("keeps chemical subscripts and area exponents in the question text and explanations", () => {
    const boiler2 = loadExamPaper("lckohyo-LC20262103")!;
    for (const [questionNumber, option, symbols] of [
      [23, 2, /CO₂の排出量.*SOₓは排出/u],
      [32, 1, /３m²/u],
      [33, 5, /40m²/u],
      [38, 1, /100m²/u],
    ] as const) {
      const question = boiler2[questionNumber - 1]!;
      expect(question.text).toMatch(symbols);
      expect(question.presentation!.choices[option - 1]!.text).toMatch(symbols);
      if (option === question.correctChoice) expect(question.explanation).toMatch(symbols);
    }
    expect(boiler2[32]!.presentation!.choices.slice(1).map((choice) => choice.text))
      .toEqual([
        "伝熱面積が25m²の鋳鉄製蒸気ボイラー", "伝熱面積が30m²の炉筒煙管ボイラー",
        "伝熱面積が30m²の煙管ボイラー", "伝熱面積が40m²の廃熱ボイラー",
      ]);
  });

  it("keeps each combination in PDF column order and records the label-inclusive crop", () => {
    const maintenance = loadExamPaper("lckohyo-LC20262106")!;
    for (const [questionNumber, heading, choices] of [
      [22, "Ａ　Ｂ", ["ガセットステー　管板", "ガセットステー　炉筒", "管ステー　炉筒", "管ステー　蒸気ドラム", "フランジ　管板"]],
      [23, "鋼種の規格の名称　鋼種の記号", [
        "ボイラ及び圧力容器用炭素鋼及びモリブデン鋼鋼板　SB", "溶接構造用圧延鋼材　SM", "高圧配管用炭素鋼鋼管　STS",
        "圧力配管用炭素鋼鋼管　STPT", "ボイラ・熱交換器用合金鋼鋼管　STBA",
      ]],
      [25, "Ａ　Ｂ　Ｃ", ["誘引通風　平衡通風　押込通風", "誘引通風　押込通風　平衡通風", "押込通風　平衡通風　誘引通風", "押込通風　誘引通風　平衡通風", "平衡通風　押込通風　誘引通風"]],
    ] as const) {
      const question = maintenance[questionNumber - 1]!;
      expect(question.presentation!.prompt.split("\n").at(-1)).toBe(heading);
      expect(question.presentation!.choices.map((choice) => choice.text)).toEqual(choices);
      expect(question.text.split("\n").slice(-6)).toEqual([heading, ...choices.map((choice, i) => `（${"１２３４５"[i]}）${choice}`)]);
      expect(question.explanation).toContain(`「${choices[question.correctChoice! - 1]}」`);
    }
    expect(maintenancePresentation["lckohyo-LC20262106-q25"].figures).toMatchObject([
      { page: 15, bbox: [121.33, 121.33, 386.67, 410], width: 398, height: 433 },
    ]);
  });
});
