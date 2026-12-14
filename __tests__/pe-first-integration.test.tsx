import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it } from "vitest";
import manifest from "@/reports/LQ3-20261104/adoption-manifest.json";
import continuationManifest from "@/reports/LQ3B-20261104/adoption-manifest.json";
import lq3dManifest from "@/reports/LQ3D-20261104/adoption-manifest.json";
import { PE_FIRST_CATALOG } from "@/lib/exam-library/pe-first-catalog";
import { loadPeFirstPaper } from "@/lib/exam-library/pe-first";
import { findExamEntry } from "@/lib/exam-library-catalog";
import { loadExamPaper, listAvailableExamIds } from "@/lib/exam-library-papers";
import { EXAM_GROUPS, gradeExamAnswer, isScorableQuestion } from "@/lib/exam-library-model";
import { ExamCatalogBrowser } from "@/components/exam-library/exam-catalog-browser";
import { ExamQuestionPlayer } from "@/components/exam-library/exam-question-player";
import { createExamProgress, parseExamProgress, summarizeExamProgress, saveExamProgress, examProgressKey } from "@/lib/exam-library-progress";
import { listExamLearningSummaries } from "@/lib/exam-library-session";

beforeEach(() => { localStorage.clear(); sessionStorage.clear(); });
afterEach(cleanup);

describe("LQ3 existing manuscript adoption", () => {
  it("makes all connected departments reachable from the actual qualification selector", () => {
    const items = PE_FIRST_CATALOG.map(entry => ({...entry,href:`/e-learning/exams/${entry.id}`,dateText:entry.date,questionCount:35,scoredCount:entry.scoredCount!}));
    render(<ExamCatalogBrowser groups={EXAM_GROUPS} items={items} initialGroup="pe-first" initialSubject={null} />);
    const group = screen.getByRole("region", {name:"技術士第一次試験"});
    expect(within(group).getAllByRole("link")).toHaveLength(new Set(PE_FIRST_CATALOG.map(entry => entry.subject)).size);
    expect(within(group).getByRole("link", {name:/技術士第一次・化学/})).toHaveAttribute("href", expect.stringContaining("group=pe-first"));
  });
  it("preserves all 17 accepted sets and adds only complete continuation papers", () => {
    const continuationCount = continuationManifest.length + lq3dManifest.length;
    const reviewedIds = new Set([...manifest, ...continuationManifest, ...lq3dManifest].map(pin => pin.paperId));
    expect(reviewedIds.size).toBe(17 + continuationCount);
    const reviewed = PE_FIRST_CATALOG.filter(entry => reviewedIds.has(entry.id));
    expect(reviewed).toHaveLength(reviewedIds.size);
    expect(reviewed.reduce((sum, entry) => sum + entry.questionCount!, 0)).toBe(595 + 35 * continuationCount);
    expect(reviewed.reduce((sum, entry) => sum + entry.scoredCount!, 0)).toBe(595 + 35 * continuationCount);
    for (const entry of PE_FIRST_CATALOG) {
      expect(findExamEntry(entry.id)).toEqual(entry);
      expect(listAvailableExamIds()).toContain(entry.id);
      expect(loadExamPaper(entry.id)).toBe(loadPeFirstPaper(entry.id));
      expect(loadExamPaper(entry.id)).toHaveLength(entry.questionCount!);
      expect(loadExamPaper(entry.id)!.filter(isScorableQuestion)).toHaveLength(entry.scoredCount!);
    }
    expect(loadPeFirstPaper("../../package")).toBeNull();
    expect(loadPeFirstPaper("pe-first-nonexistent-2025")).toBeNull();
  });

  it("keeps each accepted image byte-identical and all 2,975 choice reasons accessible", () => {
    let count = 0;
    for (const pin of manifest) {
      const paper = loadPeFirstPaper(pin.paperId)!;
      expect(paper).toHaveLength(35);
      expect(paper.map(q => q.number)).toEqual(Array.from({length:35}, (_,i) => i+1));
      for (const [url, sha] of Object.entries(pin.assets)) {
        expect(createHash("sha256").update(readFileSync(join(process.cwd(), "public", url))).digest("hex"), url).toBe(sha);
      }
      for (const question of paper) {
        const reasons = question.referenceOnly ? question.referenceReasons : question.choiceExplanation?.choices;
        expect(reasons, question.id).toHaveLength(5);
        expect(reasons!.every(reason => reason.reason.trim().length > 0)).toBe(true);
        count += reasons!.length;
        expect(question.originalPdf).toMatch(/^https:\/\/www\.engineer\.or\.jp\//);
        expect(question.answerPdf).toMatch(/#page=\d+$/);
        const editorialNote = question.id === "gijutsushi1-oyo-2025-annual-senmon-q12"
          ? "\n\n（注）冊子の「芳香族炭化水素」は「芳香族化合物」と読み替えてください。"
          : "";
        expect(question.presentation?.prompt).toBe(question.text + editorialNote);
        if (!question.referenceOnly) {
          expect(question.presentation?.choices).toHaveLength(5);
          expect(gradeExamAnswer(question, question.correctChoice)).toBe("correct");
          expect(gradeExamAnswer(question, question.correctChoice! % 5 + 1)).toBe("incorrect");
        }
      }
    }
    expect(count).toBe(2975);
  });

  it("shows an original-image question, grades it, exposes every reason, and restores its saved answer", () => {
    const entry = PE_FIRST_CATALOG.find(item => item.id === "pe-first-chemical-2025")!;
    const questions = loadPeFirstPaper(entry.id)!;
    const q = questions[0];
    const props = {examId:entry.id, examTitle:entry.subject, pdfUrl:entry.pdfUrl, indexUrl:entry.indexUrl, questions};
    const view = render(<ExamQuestionPlayer {...props} />);
    expect(screen.getByAltText(q.presentation!.figures[0].alt)).toHaveAttribute("src", q.images[0]);
    fireEvent.click(screen.getByRole("radio", {name:new RegExp(`^選択肢 ${q.correctChoice}:`)}));
    expect(screen.getByRole("heading", {name:"正解"})).toBeInTheDocument();
    expect(screen.getByRole("list", {name:"一次資料"})).toBeInTheDocument();
    expect(screen.queryByText("確認した政府一次資料")).not.toBeInTheDocument();
    for (const reason of q.choiceExplanation!.choices) expect(screen.getByText(reason.reason)).toBeInTheDocument();
    fireEvent.click(screen.getByRole("checkbox", {name:"この端末に保存する"}));
    view.unmount();
    render(<ExamQuestionPlayer {...props} />);
    expect(screen.getByRole("heading", {name:"正解"})).toBeInTheDocument();
  });

  // 令和7年度 技術士第一次試験 Ⅲ専門科目 正答表（問1〜35の順）
  // https://www.engineer.or.jp/c_topics/004/attached/attach_4106_4.pdf
  it.each([
    ["pe-first-environment-2025", "31514335523141325332454235442532122"], // p.21
    ["pe-first-information-2025", "32545114313521443522343131214431344"], // p.18
    ["pe-first-marine-2025", "34245141315123143545223455315534154"], // p.4
  ])("grades all 35 questions in %s against the official key", (examId, key) => {
    const questions = loadExamPaper(examId)!;
    expect(questions).toHaveLength(35);
    questions.forEach((question, index) => {
      expect(question.number).toBe(index + 1);
      expect(gradeExamAnswer(question, Number(key[index])), question.id).toBe("correct");
    });
  });

  it("grades information Q25 from the official key and keeps its source figures", () => {
    const bio = loadPeFirstPaper("pe-first-biotechnology-2025")![0];
    expect(bio.presentation?.prompt).toContain("DNA");
    expect(bio.presentation?.figures).toEqual([]);
    const examId = "pe-first-information-2025";
    const questions = loadPeFirstPaper(examId)!;
    const q = questions[24];
    expect(q.id).toBe("gijutsushi1-information-2025-annual-senmon-q25");
    expect(q.presentation?.figures).toHaveLength(1);
    expect(gradeExamAnswer(q, 3)).toBe("correct");
    expect(gradeExamAnswer(q, 2)).toBe("incorrect");
    const answers = { [q.id]: { choice: 3, submitted: true, memo: "" } };
    const summary = { ...summarizeExamProgress(questions, answers), examTitle: "情報工学" };
    const progress = { ...createExamProgress(examId, answers, q.id), summary };
    expect(saveExamProgress(localStorage, progress)).toBe(true);
    expect(parseExamProgress(JSON.stringify(progress), examId, questions)?.answers[q.id]?.choice).toBe(3);
    expect(JSON.parse(localStorage.getItem(examProgressKey(examId))!).summary).toMatchObject({ total: 35, scorable: 35, answered: 1, correct: 1 });
    expect(listExamLearningSummaries()[0]).toMatchObject({ total: 35, scorable: 35, answered: 1, correct: 1 });
    localStorage.clear();
    render(<ExamQuestionPlayer examId={examId} examTitle="情報工学" pdfUrl={q.originalPdf!} indexUrl={PE_FIRST_CATALOG[0].indexUrl} questions={questions} initialQuestionId={q.id} />);
    expect(screen.getAllByRole("radio")).toHaveLength(5);
    fireEvent.click(screen.getAllByRole("radio")[2]);
    expect(screen.getByRole("heading", { name: "正解" })).toBeInTheDocument();
  });
});
