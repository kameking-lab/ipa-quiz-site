import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import round39Am from "@/data/qualification-staging/kanri-eiyoshi/round39-am.json";
import round39Pm from "@/data/qualification-staging/kanri-eiyoshi/round39-pm.json";
import round40Am from "@/data/qualification-staging/kanri-eiyoshi/round40-am.json";
import round40Pm from "@/data/qualification-staging/kanri-eiyoshi/round40-pm.json";
import officialAnswers from "@/data/qualification-staging/kanri-eiyoshi/official-answers.json";
import manifest from "@/data/qualification-staging/kanri-eiyoshi/manifest.json";
import sourceAudit from "@/data/qualification-staging/kanri-eiyoshi/source-audit.json";
import { KANRI_EIYOSHI_QUESTIONS } from "@/data/questions/kanri-eiyoshi";

// Independently transcribed from the official 第40回 正答表 (問1→問200).
const EXPECTED_40 =
  "44355344555211234155254553344212152414524332254253233552215152532241153334525122155132542455244312452431333433554225351245213424541323341522332254511155541313442353342123222142322312244432443431311144";
const EXPECTED_39 =
  "55554242354434253123521524532335531554353444533444532444451233133313522353512431422114555213355211324443334232242444154242532555433345243451234353533244332515425343333442443333342244233443432323412314";
const KEYS = ["ア", "イ", "ウ", "エ", "オ"] as const;
const DIR = "data/qualification-staging/kanri-eiyoshi";

interface Row {
  id: string; year: number; examDate: string; qNumber: number; session: string; question: string; choices: Record<string, string>;
  answer: string; officialAnswerNumber: number; explanation: string; choiceExplanations: Record<string, string>;
  publicAllowed: boolean; hasImage: boolean; imageUrls?: string[]; sharedContext?: string; sourceTextSha256: string;
  caseLabel?: string; requiredSelections: number; sourcePages: number[];
}

describe.each([
  { round: "39", year: 2025, examDate: "2025-03-02", am: round39Am, pm: round39Pm, expected: EXPECTED_39,
    figures: [4, 5, 47, 66, 67, 93, 121, 139, 148, 159, 161, 166, 167, 171, 172, 174, 175, 176, 177, 182, 188, 191, 192, 196, 199, 200] },
  { round: "40", year: 2026, examDate: "2026-03-01", am: round40Am, pm: round40Pm, expected: EXPECTED_40,
    figures: [3, 5, 18, 58, 66, 67, 138, 142, 158, 162, 171, 190] },
] as const)("kanri-eiyoshi staging (第$round 回)", ({ round, year, examDate, am, pm, expected, figures }) => {
  const rows = [...am, ...pm] as Row[];
  const auditedQuestions = new Map(sourceAudit.questions.map(question => [question.id, question]));

  it("keeps all 200 questions in order (午前1-97, 午後98-200)", () => {
    expect(am).toHaveLength(97);
    expect(pm).toHaveLength(103);
    expect(rows.map(q => q.qNumber)).toEqual(Array.from({ length: 200 }, (_, i) => i + 1));
    expect(new Set(rows.map(q => q.id)).size).toBe(200);
    for (const q of rows) {
      const n = Object.keys(q.choices).length;
      expect(q.id).toBe(`kanri-eiyoshi-${year}-r${round}-q${q.qNumber}`);
      expect(q.year).toBe(year);
      expect(q.examDate).toBe(examDate);
      expect([4, 5]).toContain(n);
      expect(Object.keys(q.choices)).toEqual(KEYS.slice(0, n));
      expect(q.session).toBe(q.qNumber <= 97 ? "am" : "pm");
    }
  });

  it("matches every official answer", () => {
    expect(rows.map(q => q.officialAnswerNumber).join("")).toBe(expected);
    expect(officialAnswers[round].join("")).toBe(expected);
    for (const q of rows) {
      expect(q.answer).toBe(KEYS[q.officialAnswerNumber - 1]);
      expect(q.choices[q.answer]).toBeTruthy();
      expect(q.requiredSelections).toBe(1);
    }
  });

  it("explains every choice, pins source text and keeps figure pages", () => {
    for (const q of rows) {
      expect(q.publicAllowed).toBe(false);
      expect(q.explanation).toContain("公式正答");
      expect(Object.keys(q.choiceExplanations)).toEqual(Object.keys(q.choices));
      for (const k of Object.keys(q.choices)) expect(q.choiceExplanations[k]?.trim().length).toBeGreaterThan(5);
      const text = [q.sharedContext ?? "", q.question, ...Object.values(q.choices)].join("\n");
      expect(createHash("sha256").update(text).digest("hex")).toBe(q.sourceTextSha256);
      expect(q.hasImage).toBe(Boolean(q.imageUrls?.length));
      expect(auditedQuestions.get(q.id)).toEqual({
        id: q.id, sourcePages: q.sourcePages, sourceTextSha256: q.sourceTextSha256,
        officialAnswerNumber: q.officialAnswerNumber, images: q.imageUrls ?? [],
      });
      for (const url of q.imageUrls ?? []) {
        const filename = url.split("/").pop();
        const publicPath = `public/images/questions/kanri-eiyoshi/${filename}`;
        expect(existsSync(`${DIR}/${url}`)).toBe(true);
        expect(readFileSync(publicPath).equals(readFileSync(`${DIR}/${url}`)), filename).toBe(true);
      }
      // Table/figure text layers must not leak into the last choice.
      for (const v of Object.values(q.choices)) expect(v).not.toMatch(/^表　|表　.{10,}$/);
    }
    for (const n of figures) {
      expect(rows[n - 1].hasImage, `q${n}`).toBe(true);
    }
  });

  it("retains each shared case in the live questions", () => {
    const live = KANRI_EIYOSHI_QUESTIONS.filter(question => question.year === year);
    expect(live).toHaveLength(200);
    for (const row of rows.slice(170)) {
      expect(row.caseLabel).toContain(`「${row.qNumber}」`);
      expect(row.sharedContext?.length).toBeGreaterThan(30);
      const projected = live.find(question => question.id === row.id);
      expect(projected?.question).toBe([row.caseLabel, row.sharedContext, row.question].join("\n\n"));
    }
  });
});

it("includes both sittings without exclusions or duplicate IDs", () => {
  expect(manifest.sittings.map(sitting => sitting.round)).toEqual([40, 39]);
  expect(manifest.excludedSittings).toEqual([]);
  expect(manifest.expectedQuestions).toBe(400);
  expect(KANRI_EIYOSHI_QUESTIONS).toHaveLength(400);
  expect(new Set(KANRI_EIYOSHI_QUESTIONS.map(question => question.id)).size).toBe(400);
});

it("preserves 第39回 wrapped combination cells and the last choice by a shared table", () => {
  expect(round39Am[48].choices.エ).toBe("キトサンの血中コレステロール低下作用　―　胆汁酸の再吸収抑制");
  expect(round39Pm[180 - 97].choices.エ).toBe("たんぱく質（g/日）：70　カリウム（mg/日）：2,000");
  expect(round39Pm.at(-1)?.choices.エ).toContain("重要性に関するポスターを掲示する。");
});

it("preserves 第39回 square-metre units in stems, choices and shared cases", () => {
  const rows = [...round39Am, ...round39Pm] as Row[];
  const texts = rows.map(row => [row.question, row.sharedContext, ...Object.values(row.choices)].join("\n"));
  expect(texts.filter(text => /(?:kg\/|1\.73 )m²/.test(text))).toHaveLength(26);
  expect(texts.filter(text => /(?:kg\/|1\.73 )m2/.test(text))).toEqual([]);
});

it("presents the preceding case information needed to answer 第39回 q189 and q192 independently", () => {
  const instruction = round39Pm[188 - 98].choices.ウ;
  const question189 = KANRI_EIYOSHI_QUESTIONS.find(question => question.id === "kanri-eiyoshi-2025-r39-q189");
  expect(question189?.question).toContain(`【問188の栄養食事指導】「${instruction}」`);

  const question192 = KANRI_EIYOSHI_QUESTIONS.find(question => question.id === "kanri-eiyoshi-2025-r39-q192");
  expect(question192?.question).toContain("保健所から、有症者の便と３月３日夕食のちらし寿司の保存食から、ノロウイルスが検出されたと報告があった。");
  expect(question192?.imageUrls).toEqual(["/images/questions/kanri-eiyoshi/39-pm-p52.webp"]);
});
