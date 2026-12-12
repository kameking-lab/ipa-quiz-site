import { describe, expect, it } from "vitest";
import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { KISHO_CANDIDATES, KISHO_QUESTIONS } from "@/data/questions/kisho";
import { correctRound66Question } from "@/data/questions/kisho/round-66-corrections";
import { KishoCandidateSchema } from "@/data/questions/kisho/schema";
import { KISHO_PRIVATE_QUESTIONS, KISHO_SOURCE_MANIFEST, gradeKishoAcademic } from "@/lib/kisho-private";
import type { RawQuestion } from "@/lib/kisho-private/types";
import { KISHO_STUDY_QUESTIONS } from "@/lib/kisho-study";

// Pinned official answers from the already independently accepted source packet.
const fixedAnswers = {
  "65-ippan": "334421544223155",
  "65-senmon": "342112355225444",
  "66-ippan": "534422425315432",
  "66-senmon": "522213341524514"
};

describe("kisho latest two official rounds", () => {
  it("validates all 78 originals, all 300 choice explanations, and distinct session numbering", () => {
    expect(KISHO_CANDIDATES).toHaveLength(78);
    for (const q of KISHO_CANDIDATES) expect(KishoCandidateSchema.safeParse(q).success, q.id).toBe(true);
    expect(new Set(KISHO_CANDIDATES.map(q => q.id)).size).toBe(78);
    for (const [round, expected] of [[65, 40], [66, 38]]) {
      expect(KISHO_CANDIDATES.filter(q => q.id.startsWith(`kisho-${round}-`))).toHaveLength(expected);
      for (const session of ["ippan", "senmon"]) {
        const qs = KISHO_CANDIDATES.filter(q => q.id.startsWith(`kisho-${round}-${session}-`));
        expect(qs.map(q => q.qNumber)).toEqual(Array.from({length: 15}, (_, i) => i + 1));
        expect(qs.map(q => q.officialAnswerNumber).join("")).toBe(fixedAnswers[`${round}-${session}` as keyof typeof fixedAnswers]);
      }
    }
  });
  it("retains 237 practical fields and hashes all 130 bound images", () => {
    expect(KISHO_SOURCE_MANIFEST.answerFields).toHaveLength(237);
    expect(KISHO_SOURCE_MANIFEST.assets).toHaveLength(130);
    for (const asset of KISHO_SOURCE_MANIFEST.assets) {
      const bytes = readFileSync(`private-assets/kisho-65-66/${asset.assetId}`);
      expect(createHash("sha256").update(bytes).digest("hex"), asset.assetId).toBe(asset.sha256);
    }
    expect(KISHO_SOURCE_MANIFEST.answerFields.filter(f => f.officialAnswerImageAssetId)).toHaveLength(12);
  });
  it("grades all academic choices and leaves practical answers for field review", () => {
    for (const q of KISHO_PRIVATE_QUESTIONS) {
      expect(q.publicationAllowed).toBe(false);
      if (q.raw.type === "descriptive") expect(gradeKishoAcademic(q, q.raw.answer)).toBeNull();
      else for (const key of Object.keys(q.raw.choices!)) {
        expect(gradeKishoAcademic(q, key)).toBe(key === q.raw.answer);
      }
    }
  });
  it("applies the accepted Q04 overlay and rejects incomplete explanations", () => {
    const q = KISHO_CANDIDATES.find(q => q.id === "kisho-65-senmon-q04")!;
    const raw = JSON.parse(readFileSync("data/qualification-staging/kisho-65-66-private/raw-combined.json", "utf8")).questions.find((q: {id: string}) => q.id === "kisho-65-senmon-q04");
    expect(q.explanation).not.toBe(raw.explanation);
    expect(KishoCandidateSchema.safeParse({...q, choiceExplanations: {ア: "理由"}}).success).toBe(false);
  });
  it("retains the round 66 choice wording and marked phrases in both learning routes", () => {
    const quiz = new Map(KISHO_QUESTIONS.map(question => [question.id, question]));
    const study = new Map(KISHO_STUDY_QUESTIONS.map(({ raw }) => [raw.id, raw]));
    for (const questions of [quiz, study]) {
      expect(questions.get("kisho-66-ippan-q07")?.choices?.エ).toBe("(a)無し／(b)無し／(c)有り／(d)有り");
      expect(questions.get("kisho-66-ippan-q07")?.choiceExplanations?.オ).toContain("南北風成分が東に向かって増加し、温度移流に東西差が生じる");
      expect(questions.get("kisho-66-ippan-q09")?.choices?.エ).toBe("(a)誤／(b)正／(c)誤／(d)誤");
      expect(questions.get("kisho-66-ippan-q11")?.question).toContain("世界全体の【年平均地上気温の変化は、海上より陸上の方が大きい】。");
      for (const [id, count] of [
        ["ippan-q10", 4], ["ippan-q11", 3], ["senmon-q01", 3],
        ["senmon-q02", 3], ["senmon-q06", 3], ["senmon-q11", 4],
      ] as const) {
        expect(questions.get(`kisho-66-${id}`)?.question.match(/【\S[^】]*】/gu)).toHaveLength(count);
      }
      const modelQuestion = questions.get("kisho-66-senmon-q04")!;
      expect(modelQuestion.answer).toBe("イ");
      expect(modelQuestion.explanation).toMatch(/\(a\)は正。.*\(b\)は正。.*\(c\)は誤。/u);
      for (const choice of ["イ", "ウ", "オ"] as const) {
        expect(modelQuestion.choiceExplanations?.[choice]).toContain("最大78時間先（約3日先）");
      }
    }
  });
  it("keeps round 66 academic corrections stable after regenerating the study data", () => {
    const round = KISHO_STUDY_QUESTIONS.filter(({ raw }) => raw.id.startsWith("kisho-66-") && raw.type === "multiple-choice");
    expect(round).toHaveLength(30);
    for (const { raw } of round) {
      const quiz = KISHO_QUESTIONS.find(question => question.id === raw.id)!;
      const generatedQuestion: RawQuestion = JSON.parse(JSON.stringify(quiz));
      expect(correctRound66Question(generatedQuestion), raw.id).toEqual(generatedQuestion);
      expect(raw.question, raw.id).toBe(generatedQuestion.question);
    }
  });
  it("uses figure crops for round 66 academic questions that reference figures", () => {
    const round = KISHO_QUESTIONS.filter(question => question.id.startsWith("kisho-66-"));
    const illustrated = round.filter(question => question.hasImage);
    expect(illustrated.map(question => question.id)).toEqual([
      "kisho-66-ippan-q03", "kisho-66-ippan-q06", "kisho-66-ippan-q07",
      "kisho-66-senmon-q07", "kisho-66-senmon-q08", "kisho-66-senmon-q15",
    ]);
    const crops = illustrated.flatMap(question => question.imageUrls ?? []);
    expect(crops).toHaveLength(8);
    for (const crop of crops) {
      expect(crop).toMatch(/^\/images\/kisho\/r66\/figures\//u);
      expect(readFileSync(`public${crop}`).subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
    }
    expect(round.filter(question => !question.hasImage).every(question => !question.imageUrls)).toBe(true);
  });
});
