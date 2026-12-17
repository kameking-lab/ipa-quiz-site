import { describe, expect, it } from "vitest";
import { ENERGY_KANRI_REGISTRATION as registration, scoreEnergyKanriItem } from "@/data/qualification-staging/energy-kanri";
import official from "@/data/qualification-staging/energy-kanri/official-answers.json";
import { QUESTIONS_BY_EXAM } from "@/data/questions";
import additionalPapers from "@/data/questions/energy-kanri/additional-papers.json";
import { normalizeNumericAnswer, numericQuestionIssue } from "@/lib/questions/numeric";
import { questionPagePath } from "@/lib/seo/question-url";

describe("エネルギー管理士の全件未公開登録と公式採点", () => {
  it("年度補充分の解答欄をそれぞれ個別に演習できる", () => {
    const published = QUESTIONS_BY_EXAM["energy-kanri"]!;
    const addedIds = new Set(additionalPapers.map(q => q.id));
    const added = published.filter(q => addedIds.has(q.id));
    expect(added).toHaveLength(addedIds.size);
    expect(new Set(added.map(questionPagePath)).size).toBe(addedIds.size);
  });

  it.each([
    ["energy-kanri-2022-1-q01-s04", "エネルギーの使用の合理化等に関する基本方針を『基本方針』"],
    ["energy-kanri-2023-1-q01-s03", "令和5年4月1日時点"],
    ["energy-kanri-2024-1-q01-s04", "令和6年4月1日時点"],
  ])("法規の単独出題に原問の共通指示を付ける (%s)", (id, definition) => {
    const question = QUESTIONS_BY_EXAM["energy-kanri"]!.find(q => q.id === id);
    const instructions = question?.originalContent?.sharedPassages?.[0];
    expect(instructions?.label).toBe("問題1 共通指示");
    expect(instructions?.text).toContain(definition);
    expect(instructions?.text).toMatch(/施行規則.*『?則/);
  });

  it("2024年度問題4の抵抗記号を回路図と一致させる", () => {
    const paper = QUESTIONS_BY_EXAM["energy-kanri"]!.filter(q => q.id.startsWith("energy-kanri-2024-5-q04-"));
    expect(paper).toHaveLength(10);
    const firstTwo = paper.filter(q => q.officialAnswerNumber === "1" || q.officialAnswerNumber === "2");
    for (const question of firstTwo) {
      expect(question.question).toContain("R_C");
      expect(question.question).toContain("R_L");
      expect(question.choices?.["ウ"]).toBe("R_C/(1＋jωCR_C)");
      expect(question.explanation).not.toMatch(/꜀|ₗ/);
    }
  });

  it("2024年度熱分野のカルノーサイクルの全解答欄を演習できる", () => {
    const paper = QUESTIONS_BY_EXAM["energy-kanri"]!.filter(q =>
      q.id.startsWith("energy-kanri-2024-2-q04-"));
    expect(paper).toHaveLength(18);
    expect(Object.fromEntries(paper.map(q => [q.officialAnswerNumber, q.answer]))).toEqual({
      1: "ア", 2: "ウ", 3: "ク", 4: "ク", 5: "エ", 6: "ウ", 7: "キ", 8: "キ", 9: "エ", 10: "ア", 11: "イ",
      A: "6.25", B: "7.50", C: "1.50", D: "1.50", E: "5.56", F: "1.94", G: "4.38",
    });
    const signedSlot = paper.find(q => q.officialAnswerNumber === "D")!;
    expect(signedSlot.numericAnswer).toMatchObject({ format: "decimal", precision: 2, fixedSign: "negative" });
    expect(numericQuestionIssue(signedSlot)).toBeUndefined();
    expect(normalizeNumericAnswer("1.50", signedSlot.numericAnswer)).toBe(signedSlot.answer);
    expect(paper.every(q => q.imageUrls?.includes("/images/energy-kanri/2024/course-2-q04-p2.png"))).toBe(true);
    expect(paper.every(q => !q.question.includes("高温側の等温線") && !q.question.includes("同じエントロピーを示す"))).toBe(true);
    for (const slot of ["6", "7"]) {
      expect(paper.find(q => q.officialAnswerNumber === slot)?.question).toContain("1サイクル中になされた仕事量を W とする");
    }
  });

  it("2024年度熱分野の蒸気原動所の全解答欄と図表を演習できる", () => {
    const paper = QUESTIONS_BY_EXAM["energy-kanri"]!.filter(q =>
      q.id.startsWith("energy-kanri-2024-2-q05-"));
    expect(paper).toHaveLength(10);
    expect(Object.fromEntries(paper.map(q => [q.officialAnswerNumber, q.answer]))).toEqual({
      1: "エ", 2: "ソ", 3: "キ", 4: "サ", 5: "ツ", 6: "イ", 7: "イ", 8: "エ", 9: "オ", 10: "エ",
    });
    expect(paper.find(q => q.officialAnswerNumber === "3")?.imageUrls).toContain("/images/energy-kanri/2024/course-2-q05-p9.png");
    expect(paper.find(q => q.officialAnswerNumber === "10")?.imageUrls).toContain("/images/energy-kanri/2024/course-2-q05-p8.png");
  });

  it("batch1公開後: 全62原問842公式欄を重複なく登録し、各欄の公式配点を保持する", () => {
    expect(registration.publicAllowed).toBe(false);
    expect(registration.status).toBe("ready-to-ingest");
    expect(Object.keys(QUESTIONS_BY_EXAM)).toContain(registration.slug);
    expect(registration.records).toHaveLength(838);
    expect(new Set(registration.records.map((r) => r.question.id)).size).toBe(838);
    const expected = official.flatMap((table) => table.questions.flatMap((q) => q.slots.map((slot) =>
      `${table.year}/${table.packet}/${q.questionNumber}/${slot.label}/${slot.points}`)));
    const actual = registration.records.flatMap((record) => {
      const q = record.question;
      const packet = q.sourcePdfUrl.match(/r0[78]_(\d)\.pdf#/)![1];
      return record.officialSlots.map((slot) => `${q.year}/${packet}/${q.qNumber}/${slot.label}/${slot.points}`);
    });
    expect(actual.sort()).toEqual(expected.sort());
    expect(new Set(actual).size).toBe(842);
    expect(registration.records.filter((r) => r.scoring === "all-correct")).toHaveLength(1);
  });

  it("唯一の正答がない欄は全選択肢・空欄を含め公式配点の全点を与える", () => {
    const record = registration.records.find((r) => r.scoring === "all-correct")!;
    expect(record.question.id).toBe("energy-kanri-2026-6-q08-s08");
    expect("answer" in record.question).toBe(false);
    const table = official.find((t) => t.year === 2026 && t.packet === 6)!;
    const slot = table.questions.find((q) => q.questionNumber === 8)!.slots.find((s) => s.label === "8")!;
    for (const response of [undefined, "", [], "ア", "イ", "ウ", "エ", "オ", ["ア", "オ"]]) {
      expect(scoreEnergyKanriItem(record, response)).toEqual({ correct: true, earnedPoints: slot.points, maxPoints: slot.points });
    }
  });

  it("通常欄の未回答・誤答は0点とし、個別許容正答と順序不問を区別する", () => {
    for (const record of registration.records.filter((r) => r.scoring === "answer")) {
      const q = record.question;
      const expected = record.officialSlots.reduce((sum, s) => sum + s.points, 0);
      const response = Array.isArray(q.answer) && !q.requiredSelections ? q.answer[0] : q.answer;
      expect(scoreEnergyKanriItem(record, response).earnedPoints, q.id).toBe(expected);
      expect(scoreEnergyKanriItem(record).earnedPoints, q.id).toBe(0);
      expect(scoreEnergyKanriItem(record, "invalid").earnedPoints, q.id).toBe(0);
      if (q.requiredSelections === 2 && Array.isArray(q.answer)) {
        expect(scoreEnergyKanriItem(record, [...q.answer].reverse()).correct).toBe(true);
        expect(scoreEnergyKanriItem(record, [q.answer[0]]).correct).toBe(false);
        expect(scoreEnergyKanriItem(record, [q.answer[0], q.answer[0]]).correct).toBe(false);
      } else if (Array.isArray(q.answer)) {
        for (const answer of q.answer) expect(scoreEnergyKanriItem(record, answer).correct).toBe(true);
        expect(scoreEnergyKanriItem(record, q.answer).correct).toBe(false);
      }
    }
  });
});
