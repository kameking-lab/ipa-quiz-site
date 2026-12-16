import { existsSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { KEIRYOSHI_CANDIDATES, KEIRYOSHI_SOURCE_QUESTIONS, KEIRYOSHI_SUBJECTS, getKeiryoshiCandidates } from "@/data/questions/keiryoshi";
import official from "@/docs/evidence/keiryoshi-76/official-answers.json";
import sourcePack from "@/data/exam-library/source-packs/keiryoshi-76.json";
import official75 from "@/docs/evidence/keiryoshi-75/official-answers.json";
import sourcePack75 from "@/data/exam-library/source-packs/keiryoshi-75.json";
import { EXAM_CONFIGS } from "@/lib/exam-config";
import { isAcceptedAnswer, isCompleteSelectionCorrect, requiredSelectionCount } from "@/lib/questions/answers";
import { choiceDisplayLabel, formatQuestionAnswerForDisplay } from "@/lib/questions/display";
import { filterQuestions } from "@/lib/questions/filter";
import { getQuestionsForExam, getRegisteredExamCodes } from "@/lib/questions/get-questions";
import { getQuestionById, getQuestionsByExam } from "@/lib/questions/load";
import { getQualificationByExamCode, isExamPublished } from "@/lib/qualifications/catalog";
import { examSearchMetadata } from "@/lib/seo/exam-search-metadata";
import { questionPagePath } from "@/lib/seo/question-url";
import { questionSourceEdition } from "@/lib/questions/source-label";
import { buildQuestionJsonLd } from "@/lib/seo/question-jsonld";

const keys = ["ア", "イ", "ウ", "エ", "オ"] as const;
const exams = ["keiryoshi", "keiryoshi-nodo", "keiryoshi-soon"] as const;
const source76 = KEIRYOSHI_SOURCE_QUESTIONS.filter(q => q.year === 2025);
const candidates76 = KEIRYOSHI_CANDIDATES.filter(q => q.year === 2025);
const source75 = KEIRYOSHI_SOURCE_QUESTIONS.filter(q => q.year === 2024);

describe("第76回計量士・未公開ステージング", () => {
  it("200原問を公式の科目対応で各資格100問に割り当て、共通科目の訂正を共有する", () => {
    expect(source76).toHaveLength(200);
    expect(candidates76).toHaveLength(300);
    expect(new Set(candidates76.map(q => q.id)).size).toBe(300);
    expect(new Set(candidates76.map(questionPagePath)).size).toBe(300);
    expect(sourcePack.publicationStatus).toBe("staging");
    for (const exam of exams) {
      const questions = getKeiryoshiCandidates(exam).filter(q => q.year === 2025);
      expect(questions).toHaveLength(100);
      expect(new Set(questions.map(q => q.subject))).toEqual(new Set(KEIRYOSHI_SUBJECTS[exam]));
      for (const session of EXAM_CONFIGS[exam].sessions) {
        expect(questions.filter(q => q.session === session.session).map(q => q.qNumber)).toEqual(
          Array.from({ length: session.expectedQuestions }, (_, i) => i + 1),
        );
      }
      expect(questions.find(q => q.subject === "法規" && q.qNumber === 21)?.answer).toBe("イ");
    }
  });

  it("全原問の正答を訂正版PDF由来の別台帳と照合し、全5肢の本文・解説と出典を持つ", () => {
    const answers: Record<string, Record<string, string>> = official.answers;
    for (const q of source76) {
      expect(q.officialAnswerNumber, `${q.subject} ${q.qNumber}`).toBe(answers[q.subject!]?.[q.qNumber]);
      expect(q.answer).toEqual(q.officialAnswerNumber === "全員正解" ? [...keys] : keys[Number(q.officialAnswerNumber) - 1]);
      expect(Object.keys(q.choices ?? {})).toEqual([...keys]);
      expect(Object.keys(q.choiceExplanations ?? {})).toEqual([...keys]);
      for (const key of keys) {
        expect(q.choices?.[key]?.trim().length).toBeGreaterThan(0);
        expect(q.choiceExplanations?.[key]?.trim().length).toBeGreaterThan(5);
      }
      expect(q.question.length).toBeGreaterThan(10);
      expect(JSON.stringify(q)).not.toContain("�");
      expect(q.sourceAnswerUrl).toBe(official.url);
      expect(q.sourcePdfUrl).toMatch(/^https:\/\/www\.meti\.go\.jp\//);
      expect(q.sourceAttribution).toContain("独自作成");
      expect(q.hasImage).toBe(Boolean(q.imageUrls?.length));
      for (const url of q.imageUrls ?? []) expect(existsSync(path.join(process.cwd(), "public", url))).toBe(true);
      if (q.subject === "法規") {
        expect(q.lawReferenceDate).toBe("2025-12-14");
        expect(q.explanation).toContain("令和7年12月（出題時点）の法令");
      }
    }
  });

  it("環濃問3はどの1肢でも正解と採点し、5肢同時選択を要求しない", () => {
    const q = getKeiryoshiCandidates("keiryoshi-nodo").find(q => q.subject === "環濃" && q.qNumber === 3)!;
    expect(requiredSelectionCount(q)).toBe(1);
    expect(formatQuestionAnswerForDisplay(q, q.answer)).toBe("全員正解");
    for (const key of keys) {
      expect(isAcceptedAnswer(q.answer, key)).toBe(true);
      expect(isCompleteSelectionCorrect(q.answer, [key], requiredSelectionCount(q))).toBe(true);
      expect(formatQuestionAnswerForDisplay(q, key)).toBe(String(keys.indexOf(key) + 1));
    }
    expect(isAcceptedAnswer(q.answer, undefined)).toBe(false);
    expect(isCompleteSelectionCorrect(q.answer, [], requiredSelectionCount(q))).toBe(false);
    expect(isCompleteSelectionCorrect(q.answer, ["ア", "イ"], requiredSelectionCount(q))).toBe(false);
    expect(formatQuestionAnswerForDisplay({ ...q, answer: ["ア", "ウ"] }, ["ア", "ウ"])).toBe("1・3");
    expect(formatQuestionAnswerForDisplay({ ...q, requiredSelections: 5 }, [...keys])).toBe("1・2・3・4・5");
  });

  it("計量士の通常の一覧・同期/非同期ローダー・ID指定に原問が登録されている", async () => {
    for (const exam of exams) {
      expect(getQualificationByExamCode(exam)?.status).toBe("live");
      expect(isExamPublished(exam)).toBe(true);
      expect(getRegisteredExamCodes()).toContain(exam);
      expect(getQuestionsByExam(exam).length).toBeGreaterThan(0);
      expect((await getQuestionsForExam(exam)).length).toBeGreaterThan(0);
    }
    for (const q of KEIRYOSHI_CANDIDATES) expect(getQuestionById(q.id)).toBeDefined();
  });

  it("公式の番号・回次・経済産業省の著者/利用条件を表示する", () => {
    for (const exam of exams) {
      const q = getKeiryoshiCandidates(exam).find(q => q.year === 2025)!;
      expect(keys.map(key => choiceDisplayLabel(exam, key))).toEqual(["1", "2", "3", "4", "5"]);
      expect(questionSourceEdition(q)).toBe("第76回（令和7年12月実施）");
      const graph = buildQuestionJsonLd({ question: q, pageUrlAbs: `https://example.org${questionPagePath(q)}`, title: exam, lastUpdatedISO: "2026-11-03" });
      expect(JSON.stringify(graph)).toContain("経済産業省");
      expect(JSON.stringify(graph)).toContain("https://www.meti.go.jp/main/rules.html");
    }
  });
});

describe("第75回計量士・原典照合と出題", () => {
  it("全200原問・1000肢解説を公式正答・2024年の出典と対応させる", () => {
    expect(sourcePack75.publicationStatus).toBe("staging");
    expect(sourcePack75.ingestedSourceQuestionCount).toBe(200);
    expect(source75).toHaveLength(200);
    const answers: Record<string, Record<string, string>> = official75.answers;
    for (const q of source75) {
      expect(q.examDate).toBe("2024-12-15");
      expect(questionSourceEdition(q)).toBe("第75回（令和6年12月実施）");
      expect(q.officialAnswerNumber).toBe(answers[q.subject!]?.[q.qNumber]);
      expect(q.answer).toBe(keys[Number(q.officialAnswerNumber) - 1]);
      expect(q.sourceAnswerUrl).toBe(official75.url);
      expect(q.sourcePdfUrl).toBe(sourcePack75.papers.find(p => p.subject === q.subject)?.pdfUrl);
      expect(Object.keys(q.choices ?? {})).toEqual([...keys]);
      expect(Object.keys(q.choiceExplanations ?? {})).toEqual([...keys]);
      for (const key of keys) {
        expect(q.choices?.[key]?.trim().length).toBeGreaterThan(0);
        expect(q.choiceExplanations?.[key]?.trim().length).toBeGreaterThan(5);
      }
      expect(q.question.length).toBeGreaterThan(10);
      expect(JSON.stringify(q)).not.toContain("�");
      expect(q.hasImage).toBe(Boolean(q.imageUrls?.length));
      for (const url of q.imageUrls ?? []) expect(existsSync(path.join(process.cwd(), "public", url))).toBe(true);
      if (q.lawReferenceDate || q.subject === "法規") {
        expect(q.lawReferenceDate).toBe("2024-12-15");
        expect(q.explanation).toContain("令和6年12月（出題時点）の法令");
      }
    }
  });

  it("要確認の3原問を除いた第75回の問題が同期・遅延ローダーから演習に出る", async () => {
    expect(source75.filter(q => q.needsReview).map(q => `${q.subject}問${q.qNumber}`).sort()).toEqual([
      "一基問10",
      "法規問24",
      "法規問6",
    ]);
    const counts = { keiryoshi: 97, "keiryoshi-nodo": 98, "keiryoshi-soon": 98 };
    for (const exam of exams) {
      const candidates = getKeiryoshiCandidates(exam);
      const expectedIds = candidates.filter(q => q.year === 2024 && !q.needsReview).map(q => q.id).sort();
      const filter = { mode: "year", exam, year: 2024 } as const;
      expect(expectedIds).toHaveLength(counts[exam]);
      expect(filterQuestions(getQuestionsByExam(exam), filter).map(q => q.id).sort()).toEqual(expectedIds);
      expect(filterQuestions(await getQuestionsForExam(exam), filter).map(q => q.id).sort()).toEqual(expectedIds);
    }
  });

  it("資格一覧と試験ページの案内に第75回・第76回の演習可能数と保留数を表示する", () => {
    for (const exam of exams) {
      const questions = getQuestionsByExam(exam);
      const count75 = filterQuestions(questions, { mode: "year", exam, year: 2024 }).length;
      const count76 = filterQuestions(questions, { mode: "year", exam, year: 2025 }).length;
      const summary = getQualificationByExamCode(exam)?.reuseSummary;
      for (const description of [summary, examSearchMetadata(exam, count75 + count76).description]) {
        expect(description).toContain(`第76回（令和7年実施）${count76}問`);
        expect(description).toContain(`第75回（令和6年実施）${count75}問`);
        expect(description).toContain(`第75回の${100 - count75}問は確認中`);
      }
    }
  });

  it("第75・76回は各資格で各回100問あり、過年度を含む全候補のIDとURLが衝突しない", () => {
    const latest = KEIRYOSHI_CANDIDATES.filter(q => q.year === 2024 || q.year === 2025);
    expect(source75.length + source76.length).toBe(400);
    expect(latest).toHaveLength(600);
    expect(new Set(KEIRYOSHI_CANDIDATES.map(q => q.id)).size).toBe(KEIRYOSHI_CANDIDATES.length);
    expect(new Set(KEIRYOSHI_CANDIDATES.map(questionPagePath)).size).toBe(KEIRYOSHI_CANDIDATES.length);
    for (const exam of exams) {
      const candidates = latest.filter(q => q.exam === exam);
      expect(candidates).toHaveLength(200);
      for (const year of [2024, 2025]) {
        const questions = candidates.filter(q => q.year === year);
        expect(questions).toHaveLength(100);
        expect(new Set(questions.map(q => q.subject))).toEqual(new Set(KEIRYOSHI_SUBJECTS[exam]));
        for (const session of EXAM_CONFIGS[exam].sessions) {
          expect(questions.filter(q => q.session === session.session).map(q => q.qNumber)).toEqual(
            Array.from({ length: session.expectedQuestions }, (_, i) => i + 1),
          );
        }
      }
      for (const q of candidates.filter(q => q.year === 2024 && ["法規", "管理"].includes(q.subject!))) {
        const source = source75.find(s => s.subject === q.subject && s.qNumber === q.qNumber)!;
        expect(q.choices).toBe(source.choices);
        expect(q.choiceExplanations).toBe(source.choiceExplanations);
      }
    }
  });
});

describe("第72〜74回計量士・過年度補充", () => {
  it.each(exams)("%s の年度別演習に照合済みの問題を配信する", async exam => {
    expect(EXAM_CONFIGS[exam].yearRange).toEqual({ start: 2021, end: 2025 });
    const sync = getQuestionsByExam(exam);
    const lazy = await getQuestionsForExam(exam);
    for (const [year, count] of [[2021, 24], [2022, exam === "keiryoshi-soon" ? 73 : 25], [2023, 25]]) {
      const filter = { mode: "year", exam, year } as const;
      const published = filterQuestions(sync, filter);
      expect(published).toHaveLength(count);
      expect(filterQuestions(lazy, filter).map(q => q.id)).toEqual(published.map(q => q.id));
      for (const q of published) {
        expect(q.sourcePdfUrl).toMatch(/\/00_download\/.*\.pdf#page=\d+$/);
        expect(q.sourceAnswerUrl).toMatch(/\/information\/license\/.*\.pdf$/);
        expect(questionSourceEdition(q)).toBe(`第${year - 1949}回（令和${year - 2018}年12月実施）`);
        expect(q.answer).toBe(keys[Number(q.officialAnswerNumber) - 1]);
        expect(Object.keys(q.choiceExplanations ?? {})).toEqual([...keys]);
      }
    }
  });
});
