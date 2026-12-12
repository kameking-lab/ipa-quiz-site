import { describe, expect, it } from "vitest";
import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { boilerAnswerPage, parseExamPaper } from "@/lib/exam-library-model";
import { parseExamPresentation } from "@/lib/exam-library-presentation";
import { loadExamPaper } from "@/lib/exam-library-papers";

const base = join(process.cwd(), "data", "exam-library");
const papers = readdirSync(join(base, "papers")).filter((name) => name.endsWith(".json"));
const read = (path: string): unknown => JSON.parse(readFileSync(path, "utf8"));

describe("safety text presentation", () => {
  it("has a complete source-matched transcription for every question and all five choices", () => {
    let count = 0;
    let choiceCount = 0;
    for (const name of papers) {
      const questions = parseExamPaper(read(join(base, "papers", name)), name.slice(0, -5));
      const overlay = read(join(base, "presentation", name));
      for (const question of questions) {
        const hash = createHash("sha256").update(question.text).digest("hex");
        const presentation = parseExamPresentation(overlay, question, hash);
        expect(presentation, question.id).not.toBeNull();
        expect(parseExamPresentation(overlay, question, "stale-source"), question.id).toBeNull();
        if (/^cskohyo-CS202[123]19\d{2}\.json$/.test(name)) {
          expect(presentation!.prompt, question.id).not.toMatch(
            /(?:^|\n)\s*[０-９0-9]+\s*[／/]\s*[０-９0-9]+(?=\s|表|$)/u,
          );
        }
        for (const figure of presentation!.figures) {
          expect(existsSync(join(process.cwd(), "public", figure.src)), figure.src).toBe(true);
          expect(question.images).not.toContain(figure.src);
        }
        count += 1;
        if (question.choiceCount === 5) choiceCount += 1;
      }
    }
    expect(count).toBe(3510);
    expect(choiceCount).toBe(3322);
  });

  it("preserves the source's three distinct axes and deliberate wrong chemical structure", () => {
    const vibration = read(join(base, "presentation", "emkohyo-EM20261801.json")) as Record<string, { choices: { text: string }[] }>;
    expect(vibration["emkohyo-EM20261801-q12"]!.choices[1]!.text).toContain("aₓ²＋aᵧ²＋a_z²");
    const chemistry = read(join(base, "presentation", "emkohyo-EM20251807.json")) as Record<string, { choices: { text: string }[] }>;
    expect(chemistry["emkohyo-EM20251807-q15"]!.choices[3]!.text).toContain("−O−C≡N");
  });

  it("preserves reviewed consultant formulas and units", () => {
    const safety = read(join(base, "presentation", "cskohyo-CS20211901.json")) as Record<
      string,
      { prompt: string; choices: { text: string }[] }
    >;
    expect(safety["cskohyo-CS20211901-q5"]!.choices[3]!.text).toBe("Ｒs＝Ｒ－２Ｒ²＋Ｒ³");

    const engineering = read(join(base, "presentation", "cskohyo-CS20231911.json")) as Record<
      string,
      { prompt: string; choices: { text: string }[] }
    >;
    expect(engineering["cskohyo-CS20231911-q3"]!.prompt).toContain(
      "空気の密度は1.20 kg/m³とし、計算は有効数字４桁で行い",
    );
    expect(engineering["cskohyo-CS20231911-q3"]!.prompt).not.toContain("1.20kg/m効数字");
  });

  it("preserves the official option columns and mathematical notation for the April 2026 licensing papers", () => {
    const timber = loadExamPaper("lckohyo-LC20260413-1")!;
    expect(timber[34]!.presentation!.choices.map((choice) => choice.text))
      .toEqual(["10kg 294Ｎ", "10kg 392Ｎ", "20kg 294Ｎ", "20kg 490Ｎ", "30kg 588Ｎ"]);
    expect(timber[34]!.presentation!.figures.map((figure) => figure.alt)).toEqual(["問35の図表"]);
    expect(timber[36]!.presentation!.figures.map((figure) => figure.alt)).toEqual(["問37の図表"]);
    expect(timber[34]!.text).not.toMatch(/(?:30|40|70)cm/u);
    expect(timber[18]!.explanation).toContain("大きな曲率半径");
    const pressure = loadExamPaper("lckohyo-LC20260416-1")!;
    expect(pressure[5]!.presentation!.choices[1]!.text).toBe("砂礫 粗砂 シルト");
    expect(pressure[7]!.presentation!.prompt).toContain("全体の所要空気量\nｑ１");
    const gamma = loadExamPaper("lckohyo-LC20260418-1")!;
    expect(gamma[9]!.text).toContain("\nσ＝√(n／(2T))\n");
    expect(gamma[9]!.presentation!.figures.map((figure) => figure.alt)).toEqual(["計数率の標準偏差の式 σ＝√(n／(2T))"]);
    expect(gamma[23]!.presentation!.choices[4]!.text).toContain("H＝(logₑ 2／logₑ 10)h");
    expect(gamma[27]!.explanation).toContain("大きな曲率半径");
    expect(gamma[35]!.text).toContain("ＬＤ50/60");
  });

  it("keeps same-row consultant figures in left-to-right reading order", () => {
    const expected: Record<string, Record<string, string[]>> = {
      "cskohyo-CS20211911": {
        q3: ["fig1", "fig2", "fig1", "fig2", "fig1"],
        q4: ["fig2", "fig1", "fig3", "fig4", "fig1", "fig2", "fig3", "fig1", "fig2"],
      },
      "cskohyo-CS20221905": { q2: ["fig2", "fig1", "fig3"] },
      "cskohyo-CS20231903": { q2: ["fig2", "fig1"] },
      "cskohyo-CS20231906": { q4: ["fig1", "fig2", "fig3", "fig4", "fig1", "fig3", "fig2", "fig4"] },
      "cskohyo-CS20231907": { q3: ["fig2", "fig1", "fig3", "fig4", "fig1", "fig2", "fig3"] },
      "cskohyo-CS20241901": { q5: ["fig3", "fig2", "fig1"] },
      "cskohyo-CS20241911": { q3: ["fig1", "fig2", "fig4", "fig3", "fig1", "fig1", "fig1", "fig2", "fig1"] },
      "cskohyo-CS20251906": { q1: ["fig3", "fig2", "fig1"] },
      "cskohyo-CS20251907": { q3: ["fig1", "fig2", "fig3", "fig2", "fig1", "fig3"] },
      "cskohyo-CS20251911": { q3: ["fig1", "fig1", "fig2", "fig2", "fig1", "fig3", "fig4", "fig1", "fig2"] },
    };

    for (const [paperId, questions] of Object.entries(expected)) {
      const overlay = read(join(base, "presentation", `${paperId}.json`)) as Record<
        string,
        { figures: { src: string }[] }
      >;
      for (const [question, suffixes] of Object.entries(questions)) {
        const actual = overlay[`${paperId}-${question}`]!.figures.map((figure) =>
          figure.src.match(/-(fig\d+)\.webp$/)?.[1],
        );
        expect(actual, `${paperId}-${question}`).toEqual(suffixes);
      }
    }
  });
  it("restores boiler single-choice questions using the answers printed in each official PDF", () => {
    const keys = {
      "lckohyo-LC20260401-2": [5, 3, 5, 3, 3, 4, 3, 2],
      "lckohyo-LC20251101": [1, 1, 4, 2, 5, 3, 1, 4],
      "lckohyo-LC20241101": [2, 2, 2, 4, 3, 4, 2, 3],
    };
    for (const [id, expected] of Object.entries(keys)) {
      const questions = parseExamPaper(read(join(base, "papers", `${id}.json`)), id);
      const singles = questions.filter((question) => question.choiceCount > 0);
      expect(singles.map((question) => question.number)).toEqual([4, 5, 10, 11, 16, 17, 22, 23]);
      expect(singles.map((question) => question.correctChoice)).toEqual(expected);
      expect(singles.every((question) => question.answerAuthority === "official")).toBe(true);
      expect(questions.filter((question) => question.answerAuthority === "descriptive")).toHaveLength(16);
      for (const question of questions) expect(boilerAnswerPage(id, question.number)).toBeGreaterThan(29);
      const overlay = read(join(base, "presentation", `${id}.json`)) as Record<string, { prompt: string }>;
      for (const number of [3, 9, 15]) {
        expect(overlay[`${id}-q${number}`]!.prompt).toMatch(/［　］.*答えよ。/);
      }
    }
  });

  it("ships every model-answer diagram with dimensions and readable alternative text", () => {
    const figures = read(join(base, "answer-figures.json")) as Record<string, { src: string; alt: string; width: number; height: number }[]>;
    for (const [questionId, items] of Object.entries(figures)) {
      expect(items.length, questionId).toBeGreaterThan(0);
      for (const figure of items) {
        expect(figure.src).toMatch(/^\/exam-library\/[A-Za-z0-9-]+\/answer-[A-Za-z0-9-]+\.(?:svg|webp)$/);
        expect(existsSync(join(process.cwd(), "public", figure.src))).toBe(true);
        expect(figure.alt.length).toBeGreaterThan(5);
        expect(figure.width).toBeGreaterThan(0);
        expect(figure.height).toBeGreaterThan(0);
      }
    }
  });

});
