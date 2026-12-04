import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { EISEI1_QUESTIONS } from "@/data/questions/eisei1";
import { EISEI2_QUESTIONS } from "@/data/questions/eisei2";
import source1 from "@/data/questions/eisei1/2026-october-source.json";
import source2 from "@/data/questions/eisei2/2026-october-source.json";
import sourceApril2024 from "@/data/exam-library/papers/lckohyo-LC20241115.json";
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
const SECOND_CLASS_OCTOBER_2024_ANSWERS = [
  3, 4, 5, 2, 4, 4, 5, 1, 1, 4,
  4, 1, 3, 5, 1, 1, 2, 3, 1, 2,
  4, 3, 3, 3, 5, 4, 1, 5, 5, 4,
];

describe("衛生管理者2026年10月公表版", () => {
  for (const [exam, all, source, first, total, answers] of [
    ["eisei1", EISEI1_QUESTIONS, source1, 1, 176, FIRST_CLASS_ANSWERS],
    ["eisei2", EISEI2_QUESTIONS, source2, 1, 210, SECOND_CLASS_ANSWERS],
  ] as const) {
    it(`${exam}: 収録範囲と旧版の法令適用時点を併記する`, () => {
      // https://www.exam.or.jp/lckohyo/ （2026-11-10確認）
      for (const description of [EXAM_DESCRIPTIONS[exam], examMetaDescription(exam, total)]) {
        expect(description).toContain("2026年10月公表版");
        expect(description).toContain(exam === "eisei1"
          ? "2025年4月・10月と2026年4月公表版の法令問題は2026年1月以降施行の法令には対応していません。"
          : "2026年4月以前の公表版は2026年1月以降施行の法令には対応していません。");
      }
    });

    it(`${exam}: 原本・公式正答・全肢解説を保つ`, () => {
      const paper = all.filter(q => q.year === 2026 && q.season === "october");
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
      if (exam === "eisei1") {
        const april = filterQuestions(sync, { mode: "year", exam, year: 2025, season: "april", inOrder: true });
        expect(april).toHaveLength(EXAM_CONFIGS.eisei1.sessions[0].expectedQuestions);
        expect(EXAM_CONFIGS[exam].seasons).toContain("april");
        expect(questionPagePath(april[0])).toBe("/q/eisei1/2025-april/gakka/q1");
        expect(parseQuestionRoute({ exam, yearSeason: "2025-april", section: "gakka", qnum: "q1" })?.season).toBe("april");
      }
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
        const april = Array.from(doc.querySelectorAll("a")).find(link => link.href.includes("season=april"));
        expect(april?.textContent).toContain("2025年4月公表問題");
        expect(april?.textContent).toContain("収録 44 問");
      }
    });
  }

  it("第一種のSEO説明は直近4回の小計と全体の収録数を区別する", () => {
    const total = getQuestionsByExamStrict("eisei1").length;
    expect(total).toBe(308);
    const description = examMetaDescription("eisei1", total);
    expect(description).toContain("全体で308問収録");
    expect(description).toContain("直近4回");
    expect(description).toContain("各44問、計176問");
  });
});

describe("第二種衛生管理者2023年10月公表版", () => {
  it("学科30問を公表回で分離し、出典ページと全肢解説を持つ", () => {
    const paper = filterQuestions(getQuestionsByExamStrict("eisei2"), {
      mode: "year", exam: "eisei2", year: 2023, season: "october", inOrder: true,
    });
    expect(paper.map(q => q.qNumber)).toEqual(Array.from({ length: 30 }, (_, index) => index + 1));
    expect(paper.map(q => q.category)).toEqual([
      ...Array(10).fill("関係法令（有害業務以外）"), ...Array(10).fill("労働衛生（有害業務以外）"), ...Array(10).fill("労働生理"),
    ]);
    const pdf = "https://www.exam.or.jp/lc_r052/LC20232115.pdf";
    for (const [index, question] of paper.entries()) {
      expect(question.sourcePdfUrl).toBe(`${pdf}#page=${Math.floor(index / 2) + 2}`);
      expect(question.sourceAnswerUrl).toBe(pdf);
      expect(questionSourceEdition(question)).toBe("2023年10月公表問題");
      expect(question.answer).toBe(KEYS[Number(question.officialAnswerNumber) - 1]);
      expect(Object.keys(question.choiceExplanations ?? {})).toEqual(KEYS);
      expect(isPracticeReadyQuestion(question)).toBe(true);
    }
    expect(paper[7].question).toContain("Ａ ／ Ｂ");
    expect(paper[11].question).toContain("室内二酸化炭素基準濃度(％)－外気の二酸化炭素濃度(％)）× 100");
    expect(paper[29].choices?.オ).toBe("副腎皮質刺激ホルモン ／ 下垂体 ／ 副腎皮質の活性化");
    expect(questionPagePath(paper[0])).toBe("/q/eisei2/2023-october/gakka/q1");
    expect(parseQuestionRoute({ exam: "eisei2", yearSeason: "2023-october", section: "gakka", qnum: "q1" })?.year).toBe(2023);
  });

  it("年度別学習画面とSEO説明に2023年10月公表版を表示する", async () => {
    const html = renderToStaticMarkup(await YearModePage({ searchParams: Promise.resolve({ exam: "eisei2" }) }));
    const doc = new DOMParser().parseFromString(html, "text/html");
    const edition = Array.from(doc.querySelectorAll("a")).find(link => link.textContent?.includes("2023年10月公表問題"));
    expect(edition?.href).toContain("season=october");
    expect(edition?.textContent).toContain("収録 30 問");
    for (const description of [EXAM_DESCRIPTIONS.eisei2, examMetaDescription("eisei2", getQuestionsByExamStrict("eisei2").length)]) {
      expect(description).toContain("2023年10月");
      expect(description).toContain("計210問");
    }
  });
});

describe("第二種衛生管理者2024年4月公表版", () => {
  it("学科30問の出典・全肢解説・科目を保持する", () => {
    const paper = filterQuestions(getQuestionsByExamStrict("eisei2"), {
      mode: "year", exam: "eisei2", year: 2024, season: "april", inOrder: true,
    });
    expect(paper.map(q => q.qNumber)).toEqual(Array.from({ length: 30 }, (_, index) => index + 1));
    expect(paper.map(q => q.category)).toEqual([
      ...Array(10).fill("関係法令（有害業務以外）"), ...Array(10).fill("労働衛生（有害業務以外）"), ...Array(10).fill("労働生理"),
    ]);
    const pdf = "https://www.exam.or.jp/wp-content/uploads/2024/08/LC20241115.pdf";
    expect(paper).toHaveLength(sourceApril2024.length);
    for (const [index, question] of paper.entries()) {
      const original = sourceApril2024[index];
      const [page] = original.sourcePages;
      expect(question.sourcePdfUrl).toBe(`${pdf}#page=${page}`);
      expect(question.sourceAnswerUrl).toBe(pdf);
      expect(question.sourceArchiveUrl).toBe(`https://web.archive.org/web/20250119094409id_/${pdf}#page=${page}`);
      expect(question.sourceAnswerArchiveUrl).toBe(question.sourceArchiveUrl);
      expect(questionSourceEdition(question)).toBe("2024年4月公表問題");
      expect(question.answer).toBe(KEYS[original.correctChoice - 1]);
      expect(question.officialAnswerNumber).toBe(String(original.correctChoice));
      expect(Object.keys(question.choiceExplanations ?? {})).toEqual(KEYS);
      expect(isPracticeReadyQuestion(question)).toBe(true);
    }
    expect(paper[9].answer).toBe("オ");
    expect(paper[9].choices?.オ).toBe("14日");
    expect(paper[9].explanation).toContain("30時間未満ではないため比例付与ではなく通常付与");
    expect(paper[15].question).toContain("| 疾病無し | 200 | 775 |");
    expect(paper[15].answer).toBe("イ");
    expect(paper[15].choices?.イ).toBe("20.5 ／ 20.0");
    expect(paper.filter(q => q.hasImage).map(q => q.qNumber)).toEqual([16]);
    expect(paper[15].imageUrls).toEqual(["/questions/eisei2/2024-april-q16-table.webp"]);
    expect(paper[26].choices?.オ).toBe("副腎皮質刺激ホルモン ／ 下垂体 ／ 副腎皮質の活性化");
    expect(questionPagePath(paper[0])).toBe("/q/eisei2/2024-april/gakka/q1");
    expect(parseQuestionRoute({ exam: "eisei2", yearSeason: "2024-april", section: "gakka", qnum: "q1" })?.season).toBe("april");
  });

  it("年度別学習画面とSEO説明に2024年4月公表版を表示する", async () => {
    const html = renderToStaticMarkup(await YearModePage({ searchParams: Promise.resolve({ exam: "eisei2" }) }));
    const doc = new DOMParser().parseFromString(html, "text/html");
    const edition = Array.from(doc.querySelectorAll("a")).find(link => link.textContent?.includes("2024年4月公表問題"));
    expect(edition?.href).toContain("season=april");
    expect(edition?.textContent).toContain("収録 30 問");
    for (const description of [EXAM_DESCRIPTIONS.eisei2, examMetaDescription("eisei2", getQuestionsByExamStrict("eisei2").length)]) {
      expect(description).toContain("2024年4月");
      expect(description).toContain("計210問");
    }
  });
});

describe("第二種衛生管理者2024年10月公表版", () => {
  it("学科30問を4月版と分離して配信し、出典・正答・全肢解説を保持する", async () => {
    const options = { mode: "year", exam: "eisei2", year: 2024, season: "october", inOrder: true } as const;
    const all = getQuestionsByExamStrict("eisei2");
    const paper = filterQuestions(all, options);
    expect(filterQuestions(await getQuestionsForExam("eisei2"), options)).toEqual(paper);
    expect(paper).toHaveLength(SECOND_CLASS_OCTOBER_2024_ANSWERS.length);
    expect(paper.map(q => q.qNumber)).toEqual(Array.from({ length: 30 }, (_, index) => index + 1));
    expect(paper.map(q => q.category)).toEqual([
      ...Array(10).fill("関係法令（有害業務以外）"), ...Array(10).fill("労働衛生（有害業務以外）"), ...Array(10).fill("労働生理"),
    ]);
    const pdf = "https://www.exam.or.jp/wp-content/uploads/2024/12/LC20242115.pdf";
    const pages = [2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 10, 10, 11, 11, 12, 12, 13, 13, 14, 14, 15, 15, 16, 16, 17];
    expect(all.filter(q => q.sourcePdfUrl.split("#")[0] === pdf)).toHaveLength(30);
    expect(new Set(all.map(q => q.id)).size).toBe(all.length);
    for (const [index, question] of paper.entries()) {
      expect(question.id).toBe(`eisei2-2024-october-gakka-q${index + 1}`);
      expect(question.sourcePdfUrl).toBe(`${pdf}#page=${pages[index]}`);
      expect(question.sourceAnswerUrl).toBe(pdf);
      expect(question.sourceArchiveUrl).toBe(`https://web.archive.org/web/20250119104642id_/${question.sourcePdfUrl}`);
      expect(question.sourceAnswerArchiveUrl).toBe(question.sourceArchiveUrl);
      expect(questionSourceEdition(question)).toBe("2024年10月公表問題");
      const officialAnswer = SECOND_CLASS_OCTOBER_2024_ANSWERS[index];
      expect(question.answer).toBe(KEYS[officialAnswer - 1]);
      expect(question.officialAnswerNumber).toBe(String(officialAnswer));
      expect(Object.keys(question.choiceExplanations ?? {})).toEqual(KEYS);
      expect(question.hasImage).toBe(false);
      expect(isPracticeReadyQuestion(question)).toBe(true);
    }
    expect(paper[9].question).toContain("４年６か月");
    expect(paper[9].choices?.エ).toBe("16日");
    expect(paper[9].answer).toBe("エ");
    expect(paper[10].choices?.エ).toBe("24人");
    expect(paper[10].answer).toBe("エ");
    expect(paper[10].isCalculation).toBe(true);
    expect(questionPagePath(paper[0])).toBe("/q/eisei2/2024-october/gakka/q1");
    expect(parseQuestionRoute({ exam: "eisei2", yearSeason: "2024-october", section: "gakka", qnum: "q1" })?.season).toBe("october");
  });

  it("年度別学習画面とSEO説明に2024年10月公表版を表示する", async () => {
    const html = renderToStaticMarkup(await YearModePage({ searchParams: Promise.resolve({ exam: "eisei2" }) }));
    const doc = new DOMParser().parseFromString(html, "text/html");
    const edition = Array.from(doc.querySelectorAll("a")).find(link => link.textContent?.includes("2024年10月公表問題"));
    expect(edition?.href).toContain("season=october");
    expect(edition?.textContent).toContain("収録 30 問");
    for (const description of [EXAM_DESCRIPTIONS.eisei2, examMetaDescription("eisei2", getQuestionsByExamStrict("eisei2").length)]) {
      expect(description).toContain("2024年10月");
      expect(description).toContain("計210問");
    }
  });
});

describe("第二種衛生管理者2025年4月公表版", () => {
  it("学科30問を10月版と分離し、原本ページ・正答・全肢解説を保持する", async () => {
    const options = { mode: "year", exam: "eisei2", year: 2025, season: "april", inOrder: true } as const;
    const all = getQuestionsByExamStrict("eisei2");
    const paper = filterQuestions(all, options);
    const answers = [1, 5, 3, 1, 4, 1, 5, 2, 2, 4, 5, 1, 2, 5, 5, 5, 3, 4, 2, 1, 5, 1, 5, 4, 2, 4, 5, 2, 3, 2];
    expect(filterQuestions(await getQuestionsForExam("eisei2"), options)).toEqual(paper);
    expect(paper.map(q => q.qNumber)).toEqual(Array.from({ length: 30 }, (_, index) => index + 1));
    expect(paper.map(q => q.category)).toEqual([
      ...Array(10).fill("関係法令（有害業務以外）"), ...Array(10).fill("労働衛生（有害業務以外）"), ...Array(10).fill("労働生理"),
    ]);
    const pdf = "https://www.exam.or.jp/wp-content/uploads/2025/04/LC20251115.pdf";
    const octoberPdf = "https://www.exam.or.jp/wp-content/uploads/2025/10/LC20252115.pdf";
    expect(all.filter(q => q.sourcePdfUrl.split("#")[0] === pdf)).toEqual(paper);
    expect(all.filter(q => q.year === 2025 && q.season !== "april").map(q => q.sourcePdfUrl)).toEqual(Array(30).fill(octoberPdf));
    expect(new Set(all.map(q => q.id)).size).toBe(all.length);
    for (const [index, question] of paper.entries()) {
      expect(question.id).toBe(`eisei2-2025-april-gakka-q${index + 1}`);
      expect(question.sourcePdfUrl).toBe(`${pdf}#page=${Math.floor(index / 2) + 2}`);
      expect(question.sourceAnswerUrl).toBe(pdf);
      expect(questionSourceEdition(question)).toBe("2025年4月公表問題");
      expect(question.answer).toBe(KEYS[answers[index] - 1]);
      expect(question.officialAnswerNumber).toBe(String(answers[index]));
      expect(Object.keys(question.choiceExplanations ?? {})).toEqual(KEYS);
      expect(question.hasImage).toBe(false);
      expect(isPracticeReadyQuestion(question)).toBe(true);
    }
    expect(paper[9].choices?.エ).toContain("３年６か月間");
    expect(paper[9].explanation).toContain("週所定労働時間が30時間ちょうどなら比例付与ではなく通常付与");
    expect(paper[9].explanation).toContain("14労働日");
    expect(paper[18].choices?.イ).toBe("26");
    expect(paper[18].explanation).toContain("約26.12");
    expect(questionPagePath(paper[0])).toBe("/q/eisei2/2025-april/gakka/q1");
    expect(parseQuestionRoute({ exam: "eisei2", yearSeason: "2025-april", section: "gakka", qnum: "q1" })?.season).toBe("april");
  });

  it("年度別学習画面とSEO説明に2025年4月公表版を表示する", async () => {
    const html = renderToStaticMarkup(await YearModePage({ searchParams: Promise.resolve({ exam: "eisei2" }) }));
    const doc = new DOMParser().parseFromString(html, "text/html");
    const edition = Array.from(doc.querySelectorAll("a")).find(link => link.textContent?.includes("2025年4月公表問題"));
    expect(edition?.href).toContain("season=april");
    expect(edition?.textContent).toContain("収録 30 問");
    for (const description of [EXAM_DESCRIPTIONS.eisei2, examMetaDescription("eisei2", getQuestionsByExamStrict("eisei2").length)]) {
      expect(description).toContain("2025年4月");
      expect(description).toContain("計210問");
    }
  });
});
