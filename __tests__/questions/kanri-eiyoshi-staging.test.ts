import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import round36Am from "@/data/qualification-staging/kanri-eiyoshi/round36-am.json";
import round36Pm from "@/data/qualification-staging/kanri-eiyoshi/round36-pm.json";
import round37Am from "@/data/qualification-staging/kanri-eiyoshi/round37-am.json";
import round37Pm from "@/data/qualification-staging/kanri-eiyoshi/round37-pm.json";
import round38Am from "@/data/qualification-staging/kanri-eiyoshi/round38-am.json";
import round38Pm from "@/data/qualification-staging/kanri-eiyoshi/round38-pm.json";
import round39Am from "@/data/qualification-staging/kanri-eiyoshi/round39-am.json";
import round39Pm from "@/data/qualification-staging/kanri-eiyoshi/round39-pm.json";
import round40Am from "@/data/qualification-staging/kanri-eiyoshi/round40-am.json";
import round40Pm from "@/data/qualification-staging/kanri-eiyoshi/round40-pm.json";
import officialAnswers from "@/data/qualification-staging/kanri-eiyoshi/official-answers.json";
import manifest from "@/data/qualification-staging/kanri-eiyoshi/manifest.json";
import sourceAudit from "@/data/qualification-staging/kanri-eiyoshi/source-audit.json";
import { KANRI_EIYOSHI_QUESTIONS } from "@/data/questions/kanri-eiyoshi";
import { getQualificationByExamCode } from "@/lib/qualifications/catalog";

// Independently transcribed from the official 第40回 正答表 (問1→問200).
const EXPECTED_40 =
  "44355344555211234155254553344212152414524332254253233552215152532241153334525122155132542455244312452431333433554225351245213424541323341522332254511155541313442353342123222142322312244432443431311144";
const EXPECTED_39 =
  "55554242354434253123521524532335531554353444533444532444451233133313522353512431422114555213355211324443334232242444154242532555433345243451234353533244332515425343333442443333342244233443432323412314";
const EXPECTED_38 =
  "55345324441333541525211244134122413534334232455353242313253325435342521222324323334442433353524255344144324224354442324555414553324533121223515212122232541223134253524144244132342243222334434343133324";
const EXPECTED_37 =
  "51353412423511232123221354455345244235323332521331542434245432555324441145152245254532445423253354253444214233544355242552243242431451433545251224324453342542423141321214344311424443434523523244324424";
const EXPECTED_36 =
  "413412X2545432322235355555452313152554414341453254455433541252125544343441354532232241143332544542452144333441221322442441545433223541414422544222451454352523224322434452134422122441131323314122423424";
const KEYS = ["ア", "イ", "ウ", "エ", "オ"] as const;
const DIR = "data/qualification-staging/kanri-eiyoshi";

interface Row {
  id: string; year: number; examDate: string; qNumber: number; session: string; question: string; choices: Record<string, string>;
  answer: string | null; officialAnswerNumber: number | null; explanation: string; choiceExplanations: Record<string, string>;
  publicAllowed: boolean; hasImage: boolean; imageUrls?: string[]; sharedContext?: string; sourceTextSha256: string;
  caseLabel?: string; requiredSelections: number; sourcePages: number[];
}

describe.each([
  { round: "36", year: 2022, examDate: "2022-02-27", am: round36Am, pm: round36Pm, expected: EXPECTED_36,
    figures: [4, 50, 138, 171, 172, 180, 181, 182, 188, 189, 190, 191, 192, 193, 195, 197, 198] },
  { round: "37", year: 2023, examDate: "2023-02-26", am: round37Am, pm: round37Pm, expected: EXPECTED_37,
    figures: [4, 48, 67, 82, 88, 138, 139, 147, 152, 160, 161, 163, 174, 175, 176, 187, 188, 189, 190, 192, 198, 199, 200] },
  { round: "38", year: 2024, examDate: "2024-03-03", am: round38Am, pm: round38Pm, expected: EXPECTED_38,
    figures: [3, 5, 48, 57, 67, 85, 92, 100, 138, 148, 166, 167, 174, 175, 178, 179, 180, 182, 187, 192, 194, 195, 196, 197, 198, 199, 200] },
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
    expect(rows.map(q => q.officialAnswerNumber ?? "X").join("")).toBe(expected);
    expect(officialAnswers[round].map(answer => answer ?? "X").join("")).toBe(expected);
    for (const q of rows) {
      if (q.officialAnswerNumber === null) {
        expect(q.answer).toBeNull();
        continue;
      }
      expect(q.answer).toBe(KEYS[q.officialAnswerNumber - 1]);
      expect(q.choices[KEYS[q.officialAnswerNumber - 1]]).toBeTruthy();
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
      for (const v of Object.values(q.choices)) expect(v).not.toMatch(/^表　|表　(?!―　).{10,}$/);
    }
    for (const n of figures) {
      expect(rows[n - 1].hasImage, `q${n}`).toBe(true);
    }
  });

  it("retains each shared case in the live questions", () => {
    const live = KANRI_EIYOSHI_QUESTIONS.filter(question => question.year === year);
    expect(live).toHaveLength(round === "36" ? 199 : 200);
    for (const row of rows.slice(170)) {
      expect(row.caseLabel).toContain(`「${row.qNumber}」`);
      expect(row.sharedContext?.length).toBeGreaterThan(30);
      const projected = live.find(question => question.id === row.id);
      expect(projected?.question).toBe([row.caseLabel, row.sharedContext, row.question].join("\n\n"));
    }
  });
});

it("includes five rounds with only the documented all-correct question excluded from live practice", () => {
  expect(manifest.sittings.map(sitting => sitting.round)).toEqual([40, 39, 38, 37, 36]);
  expect(manifest.excludedSittings).toEqual([]);
  expect(manifest.expectedQuestions).toBe(1000);
  expect(KANRI_EIYOSHI_QUESTIONS).toHaveLength(manifest.expectedLiveQuestions);
  expect(new Set(KANRI_EIYOSHI_QUESTIONS.map(question => question.id)).size).toBe(999);
  const notice = manifest.sourceFiles.find(source => source.round === 36 && source.kind === "notice");
  expect(round36Am[6]).toMatchObject({ qNumber: 7, answer: null, officialAnswerNumber: null, scoring: "all-correct", scoringNoticeUrl: notice?.url });
  expect(sourceAudit.round36.scoringExceptions).toEqual([expect.objectContaining({ qNumber: 7, officialAnswerText: "解なし", excludedFromLive: true })]);
  expect(KANRI_EIYOSHI_QUESTIONS.some(question => question.id === round36Am[6].id)).toBe(false);
});

it.each([
  { round: 36, rows: [...round36Am, ...round36Pm] },
  { round: 37, rows: [...round37Am, ...round37Pm] },
  { round: 38, rows: [...round38Am, ...round38Pm] },
])("keeps 第$round 回 provenance on both staging and live questions", ({ round, rows }) => {
  const sources = manifest.sourceFiles.filter(source => source.round === round);
  expect(sources.map(source => source.kind)).toEqual(["questions-am", "questions-pm", "notice", "answers"]);
  expect(getQualificationByExamCode("kanri-eiyoshi")).toMatchObject({ status: "live" });
  for (const row of rows) {
    const pdfUrl = sources.find(source => source.kind === `questions-${row.session}`)?.url;
    const answerUrl = sources.find(source => source.kind === "answers")?.url;
    expect(row).toMatchObject({
      publicationStatus: "staging", publicAllowed: false, license: "MHLW-attributed",
      subject: `第${round}回 ${row.session === "am" ? "午前" : "午後"}`, sourcePdfUrl: pdfUrl, sourceAnswerUrl: answerUrl,
    });
    const projected = KANRI_EIYOSHI_QUESTIONS.find(question => question.id === row.id);
    if (round === 36 && row.qNumber === 7) continue;
    expect(projected).toMatchObject({ sourcePdfUrl: pdfUrl, sourceAnswerUrl: answerUrl });
    expect(projected).not.toHaveProperty("publicationStatus");
  }
});

it("preserves 第36回 formula images, printed units and prior-question context", () => {
  expect(round36Am[49]).toMatchObject({ hasImage: true, imageUrls: ["assets/36-am-p18.webp"] });
  expect(round36Am[58].choices.イ).toContain("γ─アミノ酪酸");
  expect(round36Pm[126 - 97].question).toContain("m²");
  expect(round36Pm[130 - 97].choices.ウ).toBe("ビタミン D 4 μg");
  expect(round36Pm[180 - 97]).toMatchObject({ sharedContext: expect.stringContaining("【問180の優先する改善項目】水分"), imageUrls: ["assets/36-pm-p37.webp"] });
  expect(round36Pm[189 - 97]).toMatchObject({ sharedContext: expect.stringContaining("98％"), imageUrls: ["assets/36-pm-p43.webp"] });
});

it("preserves 第37回 printed units and wrapped columns", () => {
  expect(round37Am[9].choices.イ).toContain("35 kg/m²");
  expect(round37Am[21].choices.ア).toContain("7.0 ± 0.05");
  expect(round37Am[27].choices.ア).toContain("γ─GT");
  expect(round37Am[38].question.match(/\/μL/g)).toHaveLength(3);
  expect(round37Am[45].choices.オ).toContain("β─ラクトグロブリン");
  expect(round37Am[75].choices.ア).toBe("ビタミン B₁　―　アミノ基転移反応");
  expect(round37Pm[152 - 98].choices.エ).toContain("地元野菜の無料配布会を行う。");
  expect(round37Pm[160 - 98].choices.オ).toMatch(/廃止する。$/);
});

it("projects the 第37回 table and prior answers into follow-up questions", () => {
  const live = KANRI_EIYOSHI_QUESTIONS.filter(question => question.year === 2023);
  expect(live.find(question => question.qNumber === 176)).toMatchObject({
    question: expect.stringContaining("【問175の優先すべき改善項目】"),
    imageUrls: ["/images/questions/kanri-eiyoshi/37-pm-p38.webp"],
  });
  expect(live.find(question => question.qNumber === 188)?.question).toContain("【問187の購入機器】スチームコンベクションオーブン");
  expect(live.find(question => question.qNumber === 194)?.question).toContain("【問193の味噌汁が濃くなる要因】保温時間");
  expect(live.find(question => question.qNumber === 199)?.imageUrls).toEqual([
    "/images/questions/kanri-eiyoshi/37-pm-p53.webp", "/images/questions/kanri-eiyoshi/37-pm-p54.webp",
  ]);
});

it("preserves 第38回 wrapped cells, symbols and the boundary between choices and figures", () => {
  expect(round38Am[24].choices.オ).toContain("α─アミラーゼ");
  expect(round38Am[56].choices.オ).toBe("a：48　b：11　c：0");
  expect(round38Am[65].choices.オ).toContain("κ─カラギーナン");
  expect(round38Am[65].choiceExplanations.オ).toContain("κ（カッパ）");
  expect(round38Pm[117 - 98].choices.ウ).toBe("項目：体重（kg）　入院日：55　4日目：52");
  expect(round38Pm[138 - 98].choices.イ).toBe("a：脂質　b：動物性たんぱく質　c：エネルギー　d：炭水化物");
  expect(round38Pm[167 - 98].choices.オ).toBe("⒠");
  const texts = ([...round38Am, ...round38Pm] as Row[])
    .map(row => [row.question, row.sharedContext, ...Object.values(row.choices)].join("\n"));
  expect(texts.some(text => text.includes("68 mL/分/1.73 m²"))).toBe(true);
  expect(texts.filter(text => /\bm2\b/.test(text))).toEqual([]);
});

it("preserves the printed 第38回 ammonia units in the live case and follow-up", () => {
  const caseQuestions = KANRI_EIYOSHI_QUESTIONS.filter(question =>
    question.year === 2024 && question.qNumber >= 188 && question.qNumber <= 190);
  expect(caseQuestions).toHaveLength(3);
  for (const question of caseQuestions) {
    expect(question.question).toContain("アンモニア 65 μg/dL（基準値 30～80 μg/dL）");
    expect(question.question).not.toContain("ng/dL");
  }
  expect(caseQuestions.find(question => question.qNumber === 190)?.question).toContain("アンモニア 106 μg/dL");
});

it("makes 第38回 follow-up questions usable without the preceding screen", () => {
  const live = KANRI_EIYOSHI_QUESTIONS.filter(question => question.year === 2024);
  const question180 = live.find(question => question.qNumber === 180);
  expect(question180?.question).toContain("【問179の優先すべき改善項目】たんぱく質量");
  expect(question180?.imageUrls).toEqual(["/images/questions/kanri-eiyoshi/38-pm-p41.webp"]);
  expect(live.find(question => question.qNumber === 189)?.question).toContain("Child-Pugh 分類の C");
  expect(live.find(question => question.qNumber === 195)?.imageUrls).toEqual(["/images/questions/kanri-eiyoshi/38-pm-p52.webp"]);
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

it("keeps 第40回 figure references specific to the question and retains printed notation", () => {
  expect(round40Am[0].question).toContain("【Ａ】");
  expect(round40Am[80].question).toContain("C₁₈H₃₆O₂");
  const figures = [...round40Am, ...round40Pm].filter(q => q.hasImage);
  expect(figures).toHaveLength(29);
  for (const q of figures) expect(q.imageUrls).toHaveLength(1);
  for (const [number, page] of [[171, 37], [172, 38], [173, 40], [193, 54], [194, 54], [195, 54]]) {
    expect(round40Pm[number - 98].imageUrls).toEqual([`assets/40-pm-p${page}.webp`]);
  }
  expect(round40Pm[192 - 98].sharedContext).toContain("納品された牛肉の品質を確認する。");
});
