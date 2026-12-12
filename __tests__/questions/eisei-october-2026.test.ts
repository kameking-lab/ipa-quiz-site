import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { EISEI1_QUESTIONS } from "@/data/questions/eisei1";
import { EISEI2_QUESTIONS } from "@/data/questions/eisei2";
import source1 from "@/data/questions/eisei1/2026-october-source.json";
import source2 from "@/data/questions/eisei2/2026-october-source.json";
import { getQuestionsForExam } from "@/lib/questions/get-questions";
import { filterQuestions, isPracticeReadyQuestion } from "@/lib/questions/filter";
import { questionSourceEdition } from "@/lib/questions/source-label";
import { questionPagePath, parseQuestionRoute } from "@/lib/seo/question-url";
import { EXAM_DESCRIPTIONS, examMetaDescription, getQuestionsByExamStrict, groupByYearSeason } from "@/lib/seo/exam-meta";
import { EXAM_CONFIGS } from "@/lib/exam-config";
import YearModePage from "@/app/modes/year/page";

// The landing-page descriptions are independently maintained.
const KEYS = ["ア", "イ", "ウ", "エ", "オ"] as const;
// Transcribed from the circled official answers in PDF pp.19–23 / pp.12–16.
const PHYSIOLOGY_ANSWERS = [3, 4, 3, 1, 2, 4, 3, 5, 5, 2];
// 第二種の問1〜20は公式PDF pp.2〜11 の丸印。
const SECOND_CLASS_ANSWERS = [1, 1, 5, 4, 3, 4, 2, 4, 1, 2, 4, 2, 2, 3, 4, 4, 5, 5, 1, 5, ...PHYSIOLOGY_ANSWERS];
const FIRST_CLASS_ANSWERS = [
  3, 1, 3, 2, 5, 4, 4, 4, 1, 5,
  5, 1, 1, 3, 3, 4, 4, 5, 2, 2,
  1, 5, 4, 3, 2, 1, 2, 3, 4, 4, 5, 5, 1, 5,
  ...PHYSIOLOGY_ANSWERS,
];

describe("衛生管理者2026年10月公表版", () => {
  for (const [exam, all, source, first, total, answers] of [
    ["eisei1", EISEI1_QUESTIONS, source1, 1, 176, FIRST_CLASS_ANSWERS],
    ["eisei2", EISEI2_QUESTIONS, source2, 1, 90, SECOND_CLASS_ANSWERS],
  ] as const) {
    it(`${exam}: 収録範囲と旧版の法令適用時点を併記する`, () => {
      // https://www.exam.or.jp/lckohyo/ （2026-11-10確認）
      for (const description of [EXAM_DESCRIPTIONS[exam], examMetaDescription(exam, total)]) {
        if (exam === "eisei1") {
          expect(description).toContain("2025年4月・10月、2026年4月・10月公表版");
          expect(description).toContain("法令問題は各公表版の出題当時の法令に基づきます。");
        } else {
          expect(description).toContain("2026年10月公表版");
          expect(description).toContain("2025年10月・2026年4月公表版の法令問題は2026年1月以降施行の法令には対応していません。");
        }
      }
    });

    it(`${exam}: 原本・公式正答・全肢解説を保つ`, () => {
      const paper = all.filter(q => q.season === "october");
      expect(all).toHaveLength(total);
      expect(paper).toHaveLength(answers.length);
      expect(paper.map(q => q.qNumber)).toEqual(Array.from({ length: answers.length }, (_, i) => first + i));
      for (const [i, q] of paper.entries()) {
        expect(q.question).toBe(source.questions[i].prompt);
        expect(q.choices).toEqual(source.questions[i].choices);
        expect(q.answer).toBe(KEYS[answers[i] - 1]);
        expect(q.officialAnswerNumber).toBe(String(answers[i]));
        expect(q.sourcePdfUrl).toBe(source.sourcePdfUrl);
        expect(q.sourceAnswerUrl).toBe(source.sourceAnswerUrl);
        expect(Object.keys(q.choiceExplanations ?? {})).toEqual(KEYS);
        for (const value of Object.values(q.choiceExplanations ?? {})) expect(value.length).toBeGreaterThan(20);
        expect(q.explanationCoverage).toBe("full");
        if (exam === "eisei1") expect(q.questionNotice).toBeUndefined();
        else expect(q.questionNotice).toContain("2026年1月～6月実施分");
        expect(q.hasImage).toBe(false);
        expect(isPracticeReadyQuestion(q)).toBe(true);
        expect(questionSourceEdition(q)).toBe("2026年10月公表問題");
        expect(JSON.stringify([q.question, q.choices])).not.toMatch(/[○�]/);
      }
      expect(paper.at(-3)?.question).toContain("Ａ・Ｂ・Ｃの順");
      expect(paper.at(-3)?.choices?.オ).toBe("抗原 ／ 体液性 ／ 免疫グロブリン");
      expect(paper.at(-2)?.choices?.オ).toBe("増加 ／ 減少 ／ 副腎髄質 ／ 副腎皮質 ／ 増加");
      if (exam === "eisei2") {
        expect(paper[10].choices?.エ).toContain("1,000,000");
        expect(paper[14].choices?.オ).toContain("疾病休業件数／在籍労働者の延べ実労働時間数");
      }
    });

    it(`${exam}: 同期・遅延配信と年度フィルタが4月版から分離する`, async () => {
      const sync = getQuestionsByExamStrict(exam);
      const lazy = await getQuestionsForExam(exam);
      expect(lazy.map(q => q.id).sort()).toEqual(sync.map(q => q.id).sort());
      const october = filterQuestions(sync, { mode: "year", exam, year: 2026, season: "october", inOrder: true });
      expect(october).toHaveLength(answers.length);
      expect(filterQuestions(sync, { mode: "year", exam, year: 2026, season: "published" })).toHaveLength(exam === "eisei1" ? 44 : 30);
      expect(EXAM_CONFIGS[exam].seasons).toContain("october");
      expect(groupByYearSeason(sync).slice(0, 3).map(g => g.label)).toEqual([
        "2026年10月公表問題", "2026年4月公表問題", "2025年10月公表問題",
      ]);
      expect(new Set(sync.map(questionPagePath)).size).toBe(sync.length);
      expect(questionPagePath(october[0])).toBe(`/q/${exam}/2026-october/gakka/q${first}`);
      expect(parseQuestionRoute({ exam, yearSeason: "2026-october", section: "gakka", qnum: `q${first}` })).not.toBeNull();
    });

    it(`${exam}: 年度別学習画面でも公表月と収録問数を表示する`, async () => {
      const html = renderToStaticMarkup(await YearModePage({ searchParams: Promise.resolve({ exam }) }));
      const doc = new DOMParser().parseFromString(html, "text/html");
      const october = Array.from(doc.querySelectorAll("a")).find(a => a.href.includes("season=october"));
      expect(october?.textContent).toContain("2026年10月公表問題");
      expect(october?.textContent).toContain(`収録 ${answers.length} 問`);
      expect(october?.textContent).not.toContain("10月試験");
      expect(doc.body.textContent).toContain("2026年4月公表問題");
      if (exam === "eisei1") {
        const april = Array.from(doc.querySelectorAll("a")).find(a => a.href.includes("season=april"));
        expect(april?.textContent).toContain("2025年4月公表問題");
        expect(april?.textContent).toContain("収録 44 問");
      }
    });
  }
});
