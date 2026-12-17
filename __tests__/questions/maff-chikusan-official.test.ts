import { describe, expect, it } from "vitest";
import { getHomeDirectory } from "@/lib/home/home-directory";
import { getSitemapQuestions } from "@/lib/seo/sitemap-pagination";
import { MAFF_CHIKUSAN_QUESTIONS } from "@/data/questions/maff-chikusan";
import annual2022 from "@/data/questions/maff-chikusan/2022-annual.json";
import annual2023 from "@/data/questions/maff-chikusan/2023-annual.json";
import annual2024 from "@/data/questions/maff-chikusan/2024-annual.json";
import annual2025 from "@/data/questions/maff-chikusan/2025-annual.json";
import annual2026 from "@/data/questions/maff-chikusan/2026-annual.json";
import { EXAM_CONFIGS } from "@/lib/exam-config";
import { choiceDisplayLabel } from "@/lib/questions/display";
import { checkExplanationConsistency } from "@/lib/questions/explanation-consistency";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { getQuestionsForExam, getRegisteredExamCodes } from "@/lib/questions/get-questions";
import { configuredPracticeSessionLabel } from "@/lib/questions/practice-session";
import { getQualificationByExamCode, isExamPublished } from "@/lib/qualifications/catalog";
import { searchQualifications } from "@/lib/qualifications/search";
import { examFullName, examTopDescription } from "@/lib/seo/exam-meta";
import { examLabel } from "@/lib/utils";
import { QUESTIONS_BY_EXAM } from "@/data/questions";

const sourceRoot = "https://www.maff.go.jp/j/joinus/recruit/2tikusan/attach/pdf/";
const choiceKeys = ["ア", "イ", "ウ", "エ", "オ"] as const;
type OfficialQuestion = (typeof annual2025)[number] | (typeof annual2026)[number];

interface OfficialEdition {
  year: number;
  questions: (Omit<OfficialQuestion, "needsReview" | "publicAllowed"> & {
    needsReview?: boolean;
    publicAllowed?: boolean;
  })[];
  problemPdf: string;
  answerPdf: string;
  pending: number[];
  officialAnswers: number[];
}

const editions: OfficialEdition[] = [
  {
    year: 2022,
    questions: annual2022,
    problemPdf: "zooexam-5.pdf",
    answerPdf: "zooexam-7.pdf",
    pending: [],
    officialAnswers: [
      2, 5, 3, 2, 1, 2, 3, 4, 5, 1, 1, 3, 5, 2, 2, 1, 4, 3, 5, 1, 4, 3, 4, 5, 1,
      5, 3, 2, 1, 2, 5, 2, 4, 3, 4, 5, 1, 5, 2, 5, 1, 3, 5, 5, 2, 4, 2, 1, 4, 4,
    ],
  },
  {
    year: 2023,
    questions: annual2023,
    problemPdf: "zooexam-2.pdf",
    answerPdf: "zooexam-4.pdf",
    pending: [],
    officialAnswers: [
      1, 5, 5, 2, 1, 4, 1, 3, 5, 1, 1, 4, 3, 2, 5, 1, 3, 5, 1, 4, 2, 2, 4, 2, 3,
      2, 4, 3, 5, 4, 3, 2, 1, 1, 3, 2, 4, 1, 5, 4, 3, 5, 2, 2, 1, 4, 2, 5, 1, 2,
    ],
  },
  {
    year: 2024,
    questions: annual2024,
    problemPdf: "zooexam-20.pdf",
    answerPdf: "zooexam-21.pdf",
    pending: [],
    officialAnswers: [
      3, 4, 1, 4, 5, 4, 4, 3, 4, 5, 3, 1, 1, 4, 3, 3, 2, 5, 3, 4, 2, 3, 5, 2, 1,
      2, 4, 3, 1, 5, 2, 1, 4, 1, 4, 2, 3, 2, 3, 2, 3, 3, 5, 5, 3, 3, 4, 4, 4, 4,
    ],
  },
  {
    year: 2025,
    questions: annual2025,
    problemPdf: "zooexam-23.pdf",
    answerPdf: "zooexam-25.pdf",
    pending: [5, 49],
    officialAnswers: [
      5, 5, 2, 5, 5, 2, 1, 2, 2, 2, 4, 3, 1, 1, 3, 5, 5, 5, 4, 4, 5, 2, 3, 2, 3,
      2, 2, 1, 3, 2, 1, 4, 5, 4, 4, 2, 3, 3, 2, 3, 3, 3, 4, 4, 3, 1, 3, 2, 5, 4,
    ],
  },
  {
    year: 2026,
    questions: annual2026,
    problemPdf: "zooexam-26.pdf",
    answerPdf: "zooexam-28.pdf",
    pending: [22, 36],
    officialAnswers: [
      2, 3, 2, 5, 3, 1, 4, 4, 2, 3, 3, 4, 2, 3, 1, 1, 3, 5, 4, 2, 4, 1, 5, 5, 2,
      3, 4, 2, 1, 5, 3, 4, 4, 1, 4, 2, 2, 1, 2, 5, 3, 2, 2, 3, 4, 5, 4, 1, 4, 2,
    ],
  },
];

describe.each(editions)("農林水産省 畜産系技術職員採用試験 $year 年度", ({ year, questions, problemPdf, answerPdf, pending, officialAnswers }) => {
  it("keeps all official question numbers, answers, citations and choice explanations", () => {
    expect(questions.map((question) => question.qNumber)).toEqual(officialAnswers.map((_, i) => i + 1));
    expect(new Set(questions.map((question) => question.id)).size).toBe(officialAnswers.length);
    for (const question of questions) {
      const answerNumber = officialAnswers[question.qNumber - 1];
      expect(question.officialAnswerNumber).toBe(answerNumber);
      expect(question.answer).toBe(choiceKeys[answerNumber - 1]);
      expect(question.sourcePdfUrl.split("#")[0]).toBe(`${sourceRoot}${problemPdf}`);
      expect(question.sourceAnswerUrl).toBe(`${sourceRoot}${answerPdf}`);
      expect(question.sourceAttribution).toMatch(/農林水産省.*改題/);
      expect(Object.keys(question.choices)).toEqual(choiceKeys);
      for (const key of choiceKeys) expect(question.choiceExplanations[key].trim()).not.toBe("");
    }
  });

  it("makes only reviewed questions available for the published exam", () => {
    expect(questions).toHaveLength(50);
    expect(questions.every(q => q.exam === "maff-chikusan" && q.year === year)).toBe(true);
    expect(isExamPublished("maff-chikusan")).toBe(true);
    expect(EXAM_CONFIGS["maff-chikusan"].sessions[0].expectedQuestions).toBe(50);
    expect(questions.filter((question) => question.needsReview).map((question) => question.qNumber)).toEqual(pending);
    expect(questions.filter((question) => question.publicAllowed === false).map((question) => question.qNumber)).toEqual(pending);
    const published = MAFF_CHIKUSAN_QUESTIONS.filter((question) => question.year === year);
    expect(published.map((question) => question.qNumber)).toEqual(
      questions.filter((question) => !pending.includes(question.qNumber)).map((question) => question.qNumber),
    );
    expect(published.every(isPracticeReadyQuestion)).toBe(true);
    expect(published.flatMap(checkExplanationConsistency)).toEqual([]);
  });

  it("serves the reviewed questions for this year through the quiz loader", async () => {
    const delivered = (await getQuestionsForExam("maff-chikusan")).filter((question) => question.year === year);
    expect(delivered).toHaveLength(officialAnswers.length - pending.length);
    expect(delivered.map((question) => question.qNumber)).toEqual(
      officialAnswers.map((_, i) => i + 1).filter((number) => !pending.includes(number)),
    );
  });
});

it("registers the exam for discovery and describes its published questions", async () => {
  const exam = "maff-chikusan";
  expect(MAFF_CHIKUSAN_QUESTIONS).toHaveLength(246);
  expect(QUESTIONS_BY_EXAM[exam]).toEqual(MAFF_CHIKUSAN_QUESTIONS);
  expect(getQualificationByExamCode(exam)).toMatchObject({ slug: exam, status: "live" });
  expect(getRegisteredExamCodes()).toContain(exam);
  expect(examFullName(exam)).toBe(EXAM_CONFIGS[exam].nameFull);
  expect(examLabel(exam)).toBe(getQualificationByExamCode(exam)?.shortName);
  const entries = getHomeDirectory().flatMap(domain => [...domain.featured, ...domain.compact]);
  const searchEntry = entries.find(item => item.key === exam)!;
  expect(searchEntry).toMatchObject({ name: examLabel(exam), href: "/maff-chikusan", questionCount: 246 });
  expect(getSitemapQuestions().filter(q => q.exam === exam).map(q => q.id).sort())
    .toEqual(MAFF_CHIKUSAN_QUESTIONS.map(q => q.id).sort());
  expect(searchQualifications([searchEntry], "ちくさん")).toEqual([searchEntry]);
  expect(configuredPracticeSessionLabel("senmon", exam)).toBe("専門試験（多肢選択式）");
  expect(choiceKeys.map((key) => choiceDisplayLabel(exam, key))).toEqual(["1", "2", "3", "4", "5"]);
  const questions = await getQuestionsForExam(exam);
  expect(questions).toHaveLength(246);
  expect(examTopDescription(exam, questions.length)).toContain("専門試験（選択問題）から246問");
});
