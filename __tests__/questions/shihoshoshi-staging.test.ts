import { describe, expect, it } from "vitest";
import { SHIHOSHOSHI_QUESTIONS as corpus } from "@/data/questions/shihoshoshi";
import excluded from "@/data/questions/shihoshoshi/excluded.json";
import holds from "@/data/questions/shihoshoshi/editorial/holds.json";
import legalSources from "@/data/questions/shihoshoshi/editorial/legal-sources.json";
import sources2024pm from "@/data/qualification-staging/shihoshoshi/2024-pm-sources.json";
import editorial2024pm from "@/data/qualification-staging/shihoshoshi/2024-pm-editorial.json";
import { ALL_QUIZ_EXAM_CODES, ALL_EXAM_CODES, EXAM_CONFIGS } from "@/lib/exam-config";
import { QUESTIONS_BY_EXAM } from "@/data/questions";
import { getQuestionsForExam } from "@/lib/questions/get-questions";
import { getQualificationByExamCode, isExamPublished } from "@/lib/qualifications/catalog";
import { choiceDisplayLabel } from "@/lib/questions/display";
import { existsSync, readFileSync } from "node:fs";
import { parseQuestionBlocks } from "@/components/quiz/QuestionBody";
import { questionContentDates } from "@/lib/seo/question-content-date";

const SHIHOSHOSHI_QUESTIONS = corpus.filter(q => q.year === 2025 || q.year === 2026);

describe("司法書士 令和6年度 午後の部・択一式", () => {
  const questions = corpus.filter(q => q.year === 2024 && q.session === "pm");
  const directory = "data/qualification-staging/shihoshoshi";
  const expectedNumbers = Array.from({ length: 35 }, (_, index) => index + 1);
  const normalize = (text: string) => text.normalize("NFKC").replace(/\s/g, "");

  it("公開レジストリで全35問を演習でき、既存の採点除外・保留は変わらない", async () => {
    expect(questions.map(q => q.qNumber)).toEqual(expectedNumbers);
    const is2024pm = (q: { year: number; session: string }) => q.year === 2024 && q.session === "pm";
    for (const pool of [QUESTIONS_BY_EXAM.shihoshoshi, await getQuestionsForExam("shihoshoshi")]) {
      expect(pool?.filter(is2024pm)).toEqual(questions);
    }
    const dates = questionContentDates(questions);
    expect(excluded.some(is2024pm)).toBe(false);
    for (const q of questions) {
      expect(q.id).toBe(`shihoshoshi-2024-pm-q${q.qNumber}`);
      expect(q.needsReview).toBeUndefined();
      expect(q.explanationCoverage).toBe("full");
      expect(Object.keys(q.choiceExplanations ?? {})).toEqual(["ア", "イ", "ウ", "エ", "オ"]);
      expect(q.sourcePdfUrl).toBe(sources2024pm.documents[0].url);
      expect(q.sourceAnswerUrl).toBe(sources2024pm.documents[1].url);
      expect(q.examDate).toBe("2024-07-07");
      expect(q.explanation).toContain("令和6年度試験の出題時点");
      expect(dates.get(q.id)?.added).toBe(sources2024pm.checkedOn);
    }
  });

  it("正答表の午後欄だけを読み、全35問の正答番号と表示を照合する", () => {
    const text = readFileSync(`${directory}/2024-answers.txt`, "utf8").normalize("NFKC");
    const rows = [...text.matchAll(/^\s*第(\d+)問\s+[1-5]\s+第(\d+)問\s+([1-5])\s*$/gm)];
    expect(rows.map(row => Number(row[2]))).toEqual(expectedNumbers);
    expect(Object.fromEntries(rows.map(row => [row[2], Number(row[3])]))).toEqual(sources2024pm.officialAnswers);
    for (const [, morningNumber, afternoonNumber, answer] of rows) {
      expect(morningNumber).toBe(afternoonNumber);
      const q = questions[Number(afternoonNumber) - 1];
      expect(q.officialAnswerNumber, q.id).toBe(answer);
      expect(choiceDisplayLabel("shihoshoshi", q.answer as "ア"), q.id).toBe(answer);
    }
  });

  it("冊子の本文・選択肢と一致し、共通前提・別ページの参考・表を落とさない", () => {
    const pages = readFileSync(`${directory}/2024-pm.txt`, "utf8").split("\f");
    const pageNumbers = sources2024pm.transcription.pdfPages as Record<string, number[]>;
    const premise = sources2024pm.transcription.sharedPremise;
    expect(pages).toHaveLength(37);
    expect(normalize(pages[28])).toContain(`第28問から第35問までの試験問題については、${premise}`);
    for (const q of questions) {
      const source = pageNumbers[q.qNumber].map(page => pages[page - 1].replace(/^.*AQ\s*―\s*B.*$/gm, "")).join("\n");
      const heading = new RegExp(`^第${q.qNumber}問[ \\t]+`, "m");
      const body = normalize(source.normalize("NFKC").split(heading)[1]);
      const choices = Object.values(q.choices ?? {}).map((choice, index) => `${index + 1}${normalize(choice)}`).join("");
      const transcript = normalize(q.originalContent?.body ?? "");
      expect(transcript + choices, q.id).toBe(body);
      expect(q.originalContent?.choices, q.id).toEqual(q.choices);
      if (q.qNumber >= 28) expect(q.question.startsWith(`${premise}\n\n`), q.id).toBe(true);
      const question = normalize(q.question).slice(q.qNumber >= 28 ? premise.length : 0);
      if (q.qNumber === 24) {
        const tables = parseQuestionBlocks(q.question).filter(block => block.kind === "table");
        const sale = "Ｂが、Ｃに対して、順位番号２番で仮登記がされた所有権を売却した。";
        const reservation = "Ｂ及びＣが、順位番号２番で仮登記がされた所有権の売買の予約をした。";
        expect(tables, q.id).toEqual([
          {
            kind: "table",
            header: ["順位番号", "登記の目的", "受付年月日・受付番号", "権利者その他の事項"],
            rows: [
              ["１", "所有権移転", "令和６年４月１日 第4000号", "原因 令和６年４月１日贈与 所有者 Ａ"],
              ["2", "所有権移転仮登記", "令和６年５月１日 第5000号", "原因 令和６年５月１日売買 権利者 Ｂ"],
              ["", "余白", "余白", "余白"],
            ],
          },
          {
            kind: "table",
            header: ["", "第１欄", "第２欄"],
            rows: [
              ["ア", sale, "登記は、本登記によってされる。"],
              ["イ", reservation, "登記は、付記登記によってされる。"],
              ["ウ", sale, "添付情報として、Ｂの登記識別情報の提供を要する。"],
              ["エ", reservation, "添付情報として、Ｃの住所を証する情報の提供を要しない。"],
              ["オ", sale, "登録免許税の額は、不動産の価額に1000分の10を乗じた額である。"],
            ],
          },
        ]);
        expect([...question.replace(/[|\-]/g, "")].sort()).toEqual([...transcript].sort());
      } else {
        expect(question, q.id).toBe(transcript);
      }
    }
    const imageQuestions = questions.filter(q => q.hasImage);
    expect(imageQuestions.map(q => q.qNumber)).toEqual([24]);
    expect(imageQuestions[0].imageUrls).toHaveLength(1);
    expect(existsSync(`public${imageQuestions[0].imageUrls?.[0]}`)).toBe(true);
  });

  it("公式正答が選ぶ記述と原稿・表示の正誤を照合し、各理由を組合せ選択肢にも反映する", () => {
    const drafts: Record<string, (string | string[])[]> = editorial2024pm;
    const officialAnswers: Record<string, number> = sources2024pm.officialAnswers;
    const labels = ["ア", "イ", "ウ", "エ", "オ"] as const;
    for (const q of questions) {
      const [summary, reasons, currentLawNote] = drafts[q.qNumber];
      if (typeof summary !== "string" || !Array.isArray(reasons)) throw new Error(`Invalid editorial entry: ${q.id}`);
      const target = normalize(q.question).match(/(正しい|誤っている|主登記によってする)ものの組合せ/)?.[1];
      const officialChoice = labels[officialAnswers[q.qNumber] - 1];
      const selected = q.choices?.[officialChoice];
      if (!target || !selected) throw new Error(`Missing prompt or official combination: ${q.id}`);
      expect(q.explanation, q.id).toContain(summary);
      if (currentLawNote !== undefined) {
        expect(currentLawNote, q.id).toMatch(/^現在の制度：/);
        expect(q.explanation.split("\n\n").at(-1), q.id).toBe(currentLawNote);
      }
      expect(reasons).toHaveLength(5);
      for (const [index, label] of labels.entries()) {
        const isCorrect = selected.includes(label) !== (target === "誤っている");
        const judgment = isCorrect ? "正しい。" : "誤り。";
        const reason = reasons[index];
        const prefix = `記述${label}：`;
        const detail = q.explanation.split("\n\n").find(paragraph => paragraph.startsWith(prefix));
        expect(reason, `${q.id} ${label}`).toMatch(new RegExp(`^${judgment}.{20,}$`));
        expect(detail, `${q.id} ${label}`).toEqual(expect.stringMatching(`^${prefix}${judgment}`));
        expect(detail, `${q.id} ${label}`).toBe(`${prefix}${reason}`);
      }
      for (const [choice, combination] of Object.entries(q.choices ?? {})) {
        const expected = [...combination].map(label => `記述${label}：${reasons[labels.findIndex(key => key === label)]}`).join("\n\n");
        expect(q.choiceExplanations?.[choice as "ア"], q.id).toBe(expected);
      }
    }
  });
});

describe("司法書士公式2回分の未公開登録", () => {
  it("batch1公開後: keeps synchronous, lazy and public exam registries closed", async () => {
    expect(getQualificationByExamCode("shihoshoshi")?.status).toBe("live");
    expect(isExamPublished("shihoshoshi")).toBe(true);
    expect(QUESTIONS_BY_EXAM.shihoshoshi).toBeDefined();
    expect((await getQuestionsForExam("shihoshoshi")).length).toBeGreaterThan(0);
    expect(ALL_QUIZ_EXAM_CODES).toContain("shihoshoshi");
    expect(ALL_EXAM_CODES).not.toContain("shihoshoshi");
    expect(EXAM_CONFIGS.shihoshoshi.sessions.map(s => s.expectedQuestions)).toEqual([35, 35]);
  });

  it("reconciles each official answer row, including the unscorable question", () => {
    expect(SHIHOSHOSHI_QUESTIONS).toHaveLength(139);
    expect(new Set(SHIHOSHOSHI_QUESTIONS.map(q => q.id)).size).toBe(139);
    for (const year of [2025, 2026]) {
      const answerText = readFileSync(`data/questions/shihoshoshi/source-text/${year}-answers.txt`, "utf8");
      const rows = [...answerText.normalize("NFKC").matchAll(/第(\d+)問\s+([1-5-])\s+第(\d+)問\s+([1-5-])/g)];
      expect(rows).toHaveLength(35);
      for (const row of rows) for (const [session, number, answer] of [["am", row[1], row[2]], ["pm", row[3], row[4]]]) {
        const q = SHIHOSHOSHI_QUESTIONS.find(q => q.year === year && q.session === session && q.qNumber === Number(number));
        if (answer === "-") {
          expect(q).toBeUndefined();
          expect(excluded.some(q => q.year === year && q.session === session && q.qNumber === Number(number))).toBe(true);
        } else {
          expect(q?.officialAnswerNumber).toBe(answer);
          expect(choiceDisplayLabel("shihoshoshi", q!.answer as "ア")).toBe(answer);
        }
      }
    }
    expect(excluded).toHaveLength(1);
    expect(excluded[0]).toMatchObject({ year: 2025, session: "pm", qNumber: 33 });
  });

  it("retains selectable text, source attribution, historical law dates and the register table", () => {
    for (const q of SHIHOSHOSHI_QUESTIONS) {
      expect(q.question.length, q.id).toBeGreaterThan(300);
      expect(Object.keys(q.choices!)).toHaveLength(5);
      if (q.year === 2026) {
        expect(q.lawReferenceDate).toBe("2026-04-01");
        expect(q.explanation).toContain("出題時点の法令（2026年4月1日現在）");
      } else {
        expect(q.lawReferenceDate).toBeUndefined();
        expect(q.explanation).toContain("2025年度の公式冊子に基準日の記載なし");
        expect(q.explanation).toContain("法令資料の暫定検討日は2025年4月1日");
      }
      expect(q.sourcePdfUrl).toMatch(/^https:\/\/www\.moj\.go\.jp\/content\/\d+\.pdf$/);
      expect(q.sourceAnswerUrl).toMatch(/^https:\/\/www\.moj\.go\.jp\/content\/\d+\.pdf$/);
      expect(q.question).not.toMatch(/AQ\s*[―－]/);
    }
    const q = SHIHOSHOSHI_QUESTIONS.find(q => q.year === 2026 && q.session === "pm" && q.qNumber === 20)!;
    expect(q.hasImage).toBe(true);
    expect(q.question).toContain("根抵当権");
    expect(q.imageUrls).toHaveLength(1);
    const blank = SHIHOSHOSHI_QUESTIONS.find(q => q.year === 2026 && q.session === "am" && q.qNumber === 3)!;
    expect(blank.choices?.イ).toBe("ア 総議員\nエ 天皇");
  });

  it("distinguishes formal explanation coverage from explicitly unresolved statements", () => {
    const pending = holds as Record<string, Record<string, string>>;
    expect(Object.keys(pending)).toHaveLength(5);
    expect(Object.values(pending).flatMap(Object.keys)).toHaveLength(10);
    expect(SHIHOSHOSHI_QUESTIONS.filter(q => q.explanationCoverage === "full")).toHaveLength(134);
    expect(SHIHOSHOSHI_QUESTIONS.filter(q => q.needsReview)).toHaveLength(5);
    for (const q of SHIHOSHOSHI_QUESTIONS) {
      const unresolved = pending[q.id];
      expect(q.explanationCoverage, q.id).toBe(unresolved ? undefined : "full");
      expect(q.needsReview, q.id).toBe(unresolved ? true : undefined);
      expect(q.lastUpdated).toBe("2026-11-03");
      expect(q.officialReferenceUrls?.length, q.id).toBeGreaterThan(0);
      for (const reason of Object.values(unresolved ?? {})) {
        expect(q.explanation, q.id).toContain(reason);
        expect(reason).toMatch(/^保留。.+/);
      }
      expect(q.explanation, q.id).not.toMatch(/正答の組合せと一致|公式正答の組合せは/);
      expect(Object.keys(q.choiceExplanations!)).toEqual(["ア", "イ", "ウ", "エ", "オ"]);
      const reasons = Object.values(q.choiceExplanations!);
      expect(new Set(reasons).size, q.id).toBe(5);
      for (const reason of reasons) {
        expect(reason.length, q.id).toBeGreaterThan(20);
        expect(reason, q.id).not.toMatch(/正答の組合せと一致|一致しません/);
        if (!unresolved) expect(reason, q.id).not.toContain("保留。");
      }
    }
    const civil = SHIHOSHOSHI_QUESTIONS.find(q => q.id === "shihoshoshi-2025-am-q8")!;
    expect(civil.explanation).toContain("民法939条");
    expect(civil.explanation).toContain("相続放棄");
    const boundary = SHIHOSHOSHI_QUESTIONS.find(q => q.id === "shihoshoshi-2026-am-q9")!;
    expect(boundary.explanation).toContain("民法224条ただし書");
    expect(boundary.explanation).toContain("測量費");
  });

  it("records evidence for each released statement and keeps partially resolved questions held", () => {
    const review = legalSources.holdReleaseReview;
    expect(review.statementReviews).toHaveLength(17);
    expect(new Set(review.statementReviews.map(r => `${r.questionId}:${r.statement}`)).size).toBe(17);
    expect(review.statementReviews.filter(r => r.status === "released")).toHaveLength(7);
    const pending = holds as Record<string, Record<string, string>>;
    for (const item of review.statementReviews) {
      const q = SHIHOSHOSHI_QUESTIONS.find(q => q.id === item.questionId)!;
      expect(q.explanation, q.id).toContain(`記述${item.statement}：${item.reason}`);
      if (item.status === "held") {
        expect(pending[item.questionId]?.[item.statement]).toBe(item.reason);
      } else {
        expect(pending[item.questionId]?.[item.statement]).toBeUndefined();
        expect(item.references.length).toBeGreaterThan(0);
        for (const ref of item.references) {
          const doc = review.documents.find(d => d.id === ref.documentId)!;
          expect(doc.sha256).toMatch(/^[a-f0-9]{64}$/);
          expect(doc.checkedOn).toBe(review.checkedOn);
          expect(q.officialReferenceUrls).toContain(doc.url);
        }
      }
    }
    const partial = SHIHOSHOSHI_QUESTIONS.find(q => q.id === "shihoshoshi-2025-pm-q9")!;
    expect(partial.needsReview).toBe(true);
    expect(partial.explanationCoverage).toBeUndefined();
    expect(pending[partial.id]).not.toHaveProperty("ア");
    expect(pending[partial.id]).toHaveProperty("ウ");
  });
});
