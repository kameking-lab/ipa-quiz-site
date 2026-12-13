import { questionSitemapChunks } from "@/lib/seo/question-sitemap-chunks";
import { assert, describe, expect, it } from "vitest";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join } from "node:path";
import { ALL_QUESTIONS, QUESTIONS_BY_EXAM } from "@/data/questions";
import { ALL_QUIZ_EXAM_CODES, EXAM_CONFIGS } from "@/lib/exam-config";
import { getQualificationByExamCode, isExamPublished } from "@/lib/qualifications/catalog";
import { getQuestionsForExam, getRegisteredExamCodes } from "@/lib/questions/get-questions";
import { isPracticeReadyQuestion, shuffleChoices } from "@/lib/questions/filter";
import { isCompleteSelectionCorrect } from "@/lib/questions/answers";
import { choiceDisplayLabel } from "@/lib/questions/display";
import { questionSourceEdition } from "@/lib/questions/source-label";
import { getHomeDirectory } from "@/lib/home/home-directory";
import QualificationsPage from "@/app/qualifications/page";
import QualificationGroupPage from "@/app/qualifications/[slug]/page";
import { qualificationGroupMember, qualificationGroupPath } from "@/lib/qualifications/groups";
import { generateStaticParams, generateMetadata } from "@/app/[exam]/page";
import { generateMetadata as questionMetadata } from "@/app/q/[exam]/[yearSeason]/[section]/[qnum]/page";
import { SITE_BASE_URL } from "@/lib/seo/config";
import { getAvailableExams, getQuestionsByExamStrict, groupByYearSeason } from "@/lib/seo/exam-meta";
import { questionPagePath, findQuestionByRoute } from "@/lib/seo/question-url";
import { renderExamsSitemapXml, renderQuestionsSitemapChunkXml } from "@/lib/seo/sitemap-xml";
import { searchQuestions } from "@/lib/search/question-index";
import { defaultPracticeSession, practiceSessionLabel } from "@/lib/questions/practice-session";
import type { ExamCode, Question } from "@/lib/questions/types";

const exams: ExamCode[] = ["unko-kanrisha-ryokaku", "shobo-setsubishi-kou1", "kikenbutsu-kou", "kikenbutsu-hei", "shobo-setsubishi-kou4", "shobo-setsubishi-otsu6", "kikenbutsu-otsu4", "unko-kanrisha-kamotsu"];
const officialAnswerEvidence = join(process.cwd(), "data/replenishment-ledgers/annual-supplements-20261122");

function sameNumberRepeats(from: ExamCode, to: ExamCode, sitting: string, numbers: number[]) {
  return numbers.map(n => [`/q/${from}/${sitting}/gakka/q${n}`, `/q/${to}/${sitting}/gakka/q${n}`] as const);
}

// 本文・選択肢・正答が一致する別資格の出題。判定ロジックや生成済みの転送表から期待値を作らない。
const expectedRepeats = new Map<string, string>([
  ...sameNumberRepeats("unko-kanrisha-ryokaku", "unko-kanrisha-kamotsu", "2020-round2", [9, 10, 13, 14]),
  ...sameNumberRepeats("shobo-setsubishi-kou4", "shobo-setsubishi-kou1", "2026-published", [1, 2, 3, 4, 5, 6, 17, 18, 19, 20]),
  ...sameNumberRepeats("shobo-setsubishi-otsu6", "shobo-setsubishi-otsu4", "2026-published", [1, 2, 3, 4, 5, 6, 7]),
  ...sameNumberRepeats("kikenbutsu-otsu4", "kikenbutsu-otsu3", "2026-published", Array.from({ length: 25 }, (_, i) => i + 1)),
  ["/q/kikenbutsu-otsu4/2026-published/gakka/q34", "/q/kikenbutsu-kou/2026-published/gakka/q41"],
]);

function routeParams(path: string) {
  const [, , exam, yearSeason, section, qnum] = path.split("/");
  return { exam, yearSeason, section, qnum };
}

describe("eight prepared qualifications are published", () => {
  const counts: Record<string, number> = {
    "kikenbutsu-otsu4": 35, "kikenbutsu-kou": 45, "kikenbutsu-hei": 25,
    "shobo-setsubishi-kou1": 26, "shobo-setsubishi-kou4": 15, "shobo-setsubishi-otsu6": 16,
    "unko-kanrisha-kamotsu": 86, "unko-kanrisha-ryokaku": 92,
  };
  const examSitemap = renderExamsSitemapXml();
  const questionUrls = new Set(questionSitemapChunks().flatMap(({ id }) =>
    Array.from(renderQuestionsSitemapChunkXml(id).matchAll(/<loc>([^<]+)<\/loc>/g), match => match[1]),
  ));

  it("omits only the 47 repeated question URLs from the eight qualifications' sitemap entries", () => {
    const paths = exams.flatMap(exam => getQuestionsByExamStrict(exam).map(questionPagePath));
    const omitted = paths.filter(path => !questionUrls.has(SITE_BASE_URL + path));
    expect(omitted).toHaveLength(47);
    expect(omitted.sort()).toEqual([...expectedRepeats.keys()].sort());
  });

  it("links to all eight qualifications from the directory and includes each hub in static generation", async () => {
    const doc = new DOMParser().parseFromString(renderToStaticMarkup(createElement(QualificationsPage)), "text/html");
    const params = await generateStaticParams();
    const directory = getHomeDirectory().flatMap(domain => [...domain.featured, ...domain.compact]);
    for (const exam of exams) {
      expect(params).toContainEqual({ exam });
      const publicCount = getQuestionsByExamStrict(exam).length;
      expect(directory.find(item => item.key === exam)).toMatchObject({ href: `/${exam}`, questionCount: publicCount });
      const qualification = getQualificationByExamCode(exam)!;
      const group = qualificationGroupMember(exam)?.group;
      if (group) {
        expect(doc.querySelector(`a[href="${qualificationGroupPath(group.slug)}"]`)).not.toBeNull();
        const groupPage = await QualificationGroupPage({ params: Promise.resolve({ slug: group.slug }) });
        const groupDoc = new DOMParser().parseFromString(renderToStaticMarkup(groupPage), "text/html");
        expect(groupDoc.querySelector(`a[href="/${exam}"]`)).not.toBeNull();
      } else {
        const card = [...doc.querySelectorAll("article")].find(article => article.querySelector("h2")?.textContent === qualification.shortName);
        expect(card?.textContent).toContain(`収録 ${publicCount}問`);
        expect(card?.querySelector(`a[href="${qualification.officialQuestionsUrl}"]`)).not.toBeNull();
      }
      const metadata = await generateMetadata({ params: Promise.resolve({ exam }) });
      expect(metadata.alternates?.canonical).toBe(`/${exam}`);
      expect(metadata.robots).toBeUndefined();
    }
  });

  for (const exam of exams) {
    const dir = join(process.cwd(), "data/questions", exam);
    const isTransport = exam === "unko-kanrisha-ryokaku" || exam === "unko-kanrisha-kamotsu";
    const files = readdirSync(dir).filter(name =>
      (/^(published-|20\d\d)/.test(name) && name.endsWith(".json")) ||
      (isTransport && name === "additional-papers.json"),
    );
    const isInitialFile = (name: string) => (
      (!isTransport || (name !== "2022.json" && name !== "additional-papers.json"))
      && (exam !== "kikenbutsu-otsu4" || name === "published-202606.json")
      && (!isTransport || name !== "2025.json")
    );
    // The published additional-papers file contains the revised 2022 rows.
    const questions: Question[] = files
      .filter(name => !isTransport || name !== "2022.json")
      .flatMap(name => JSON.parse(readFileSync(join(dir, name), "utf8")));
    const original: Question[] = files.filter(isInitialFile)
      .flatMap(name => JSON.parse(readFileSync(join(dir, name), "utf8")));
    const byId = (items: Question[]) => [...items].sort((a, b) => a.id.localeCompare(b.id));

    it(`${exam}: exposes the same complete corpus to lists, pages, search and practice`, async () => {
      expect(getQualificationByExamCode(exam)?.status).toBe("live");
      expect(isExamPublished(exam)).toBe(true);
      expect(original).toHaveLength(counts[exam]);
      if (isTransport) expect(questions).toHaveLength(exam === "unko-kanrisha-ryokaku" ? 273 : 263);
      const current = getQuestionsByExamStrict(exam);
      const originalIds = new Set(original.map(q => q.id));
      expect(byId(current.filter(q => originalIds.has(q.id)))).toEqual(byId(original));
      expect(byId(QUESTIONS_BY_EXAM[exam] ?? [])).toEqual(byId(questions));
      expect(byId(await getQuestionsForExam(exam))).toEqual(byId(questions));
      expect(byId(current)).toEqual(byId(questions));
      expect(getRegisteredExamCodes()).toContain(exam);
      expect(ALL_QUIZ_EXAM_CODES).toContain(exam);
      expect(getAvailableExams()).toContain(exam);
      expect(examSitemap).toContain(`/${exam}</loc>`);
      for (const group of groupByYearSeason(questions)) {
        expect(examSitemap).toContain(`/${exam}/${group.key}</loc>`);
      }
      const hits = [];
      for (let offset = 0; offset < questions.length; offset += 60) {
        const result = await searchQuestions({ exam, offset, limit: 60 });
        expect(result.total).toBe(questions.length);
        hits.push(...result.hits);
      }
      expect(hits.map(hit => hit.id).sort()).toEqual(questions.map(q => q.id).sort());
      for (const q of questions) {
        const path = questionPagePath(q);
        const params = routeParams(path);
        expect(findQuestionByRoute(questions, params)?.id).toBe(q.id);

        // 同一問題でも各資格の出題枠は残し、サイトマップには正規URLだけを載せる。
        const canonical = expectedRepeats.get(path) ?? path;
        const metadata = await questionMetadata({ params: Promise.resolve(params) });
        expect(metadata.alternates?.canonical, q.id).toBe(canonical);
        expect(questionUrls.has(SITE_BASE_URL + canonical), `${q.id} → ${canonical}`).toBe(true);
        if (canonical !== path) {
          const representative = findQuestionByRoute(ALL_QUESTIONS, routeParams(canonical));
          assert.isDefined(representative, canonical);
          expect(isPracticeReadyQuestion(representative), canonical).toBe(true);
          for (const key of [
            "type", "question", "choices", "answer", "requiredSelections", "acceptedAnswerCombinations",
            "hasImage", "imageUrls", "choiceImageUrls", "answerImageUrls", "originalContent",
            "questionNotice", "sourcePresentation", "lawReferenceDate",
          ] as const) {
            expect(representative[key], `${q.id} → ${canonical} (${key})`).toEqual(q[key]);
          }
        }
      }
    });

    it(`${exam}: preserves sources, images, all-choice explanations and printed numbering`, () => {
      expect(new Set(questions.map(q => q.id)).size).toBe(questions.length);
      for (const q of questions) {
        expect(q.publicAllowed).toBe(true);
        expect(isPracticeReadyQuestion(q), q.id).toBe(true);
        expect(q.exam).toBe(exam);
        expect(q.sourceAnswerUrl).toMatch(/^https:\/\//);
        expect(q.sourcePdfUrl).toMatch(/^https:\/\//);
        if (isTransport && q.year <= 2021) {
          expect(q.sourceAttribution).toBe("出典：公益財団法人運行管理者試験センター。");
        } else {
          expect(q.sourceAttribution).toContain("独自作成");
        }
        if (q.season === "published") expect(questionSourceEdition(q)).toContain(q.year === 2025 ? "2025年11月公開の出題例" : "2026年6月公表版");
        expect(EXAM_CONFIGS[q.exam].seasons).toContain(q.season);
        expect(EXAM_CONFIGS[q.exam].sessions.find(s => s.session === q.session)?.categories).toContain(q.category);
        expect(defaultPracticeSession(q.exam)).toBe("gakka");
        expect(practiceSessionLabel(q.session, q.exam)).not.toContain("薬学");
        for (const url of [...(q.imageUrls ?? []), ...(q.answerImageUrls ?? [])]) {
          expect(existsSync(join(process.cwd(), "public", url)), url).toBe(true);
          expect(existsSync(join(process.cwd(), "private-assets/k11", url))).toBe(false);
        }
        if (q.type === "descriptive") continue;
        const keys = Object.keys(q.choices!);
        expect(Object.keys(q.choiceExplanations!).sort()).toEqual(keys.sort());
        for (const reason of Object.values(q.choiceExplanations!)) expect(reason!.length).toBeGreaterThan(12);
        for (const key of Array.isArray(q.answer) ? q.answer : [q.answer]) expect(keys).toContain(key);
        if (Array.isArray(q.answer)) {
          if (q.id === "kikenbutsu-otsu4-2025-published-q24") {
            expect(q.officialAnswerNumber).toBe("3,5");
            expect(q.requiredSelections).toBe(1);
            for (const key of q.answer) expect(isCompleteSelectionCorrect(q.answer, [key], q.requiredSelections)).toBe(true);
            expect(isCompleteSelectionCorrect(q.answer, q.answer, q.requiredSelections)).toBe(false);
          } else {
            expect(q.requiredSelections).toBe(q.answer.length);
          }
        }
        expect(choiceDisplayLabel(exam, "ア")).toBe("1");
        expect(shuffleChoices(q)).toBe(q);
      }
    });
  }

  it("丙種 keeps the 25 official answers and publication identity", () => {
    const questions: Question[] = JSON.parse(readFileSync(join(process.cwd(), "data/questions/kikenbutsu-hei/published-202606.json"), "utf8"));
    expect(questions.map(q => Number(q.officialAnswerNumber))).toEqual([2,4,4,2,3,3,1,3,4,2,4,3,3,1,1,2,4,3,3,1,4,4,4,3,2]);
    expect(questions.map(q => q.qNumber)).toEqual(Array.from({ length: 25 }, (_, i) => i + 1));
    for (const q of questions) {
      expect(q.sourceExamYear).toBeNull();
      expect(q.season).toBe("published");
      expect(q.publicationVersion).toBe("2026-06");
    }
  });

  it("甲種 keeps all 45 visually verified official answers and source pages", () => {
    const questions: Question[] = JSON.parse(readFileSync(join(process.cwd(), "data/questions/kikenbutsu-kou/published-202606.json"), "utf8"));
    expect(questions.map(q => Number(q.officialAnswerNumber))).toEqual([1,1,2,5,3,4,4,4,5,3,3,4,1,5,3,1,4,5,5,3,2,2,2,1,2,1,1,1,3,2,4,4,1,2,3,2,5,2,2,2,4,3,5,5,5]);
    for (const [i, q] of questions.entries()) {
      expect(q.qNumber).toBe(i + 1);
      expect(q.sourcePdfUrl).toContain(`#page=${Math.floor((i + 1) / 2) + 1}`);
      expect(q.sourceAnswerUrl).toContain("#page=24");
      expect(q.sourceExamYear).toBeNull();
      expect(q.publicationVersion).toBe("2026-06");
    }
  });

  it("甲1 preserves the class-specific written range and all practical answer slots", () => {
    const questions: Question[] = JSON.parse(readFileSync(join(process.cwd(), "data/questions/shobo-setsubishi-kou1/published-202606.json"), "utf8"));
    const written = questions.filter(q => q.session === "gakka");
    expect(written.map(q => q.qNumber)).toEqual([1,2,3,4,5,6,8,13,14,15,16,17,18,19,20,21,25,29,30]);
    expect(written.map(q => Number(q.officialAnswerNumber))).toEqual([4,4,4,3,3,2,4,4,3,2,3,2,2,2,2,1,1,1,3]);
    const heads = questions.filter(q => q.qNumber === 35);
    expect(heads.map(q => q.officialAnswerNumber)).toEqual(["ア", "イ", "ウ", "エ"]);
    expect(heads.map(q => q.part)).toEqual(["1", "2", "3", "4"]);
    const calculation = questions.filter(q => q.qNumber === 36);
    expect(calculation).toHaveLength(3);
    for (const q of calculation) {
      expect(q.type).toBe("descriptive");
      expect(q.modelAnswer!.length).toBeGreaterThan(10);
      expect(q.scoringCriteria!.length).toBeGreaterThan(15);
      expect(q.answerImageUrls).toHaveLength(1);
    }
  });

  it("乙4 keeps all 35 official answers and excerpt identity", () => {
    const questions: Question[] = JSON.parse(readFileSync(join(process.cwd(), "data/questions/kikenbutsu-otsu4/published-202606.json"), "utf8"));
    expect(questions.map(q => q.officialAnswerNumber)).toEqual(
      [4,1,4,1,4,3,2,2,5,4,2,2,2,3,2,1,1,4,5,5,4,1,2,5,3,5,3,1,4,5,5,1,4,4,1].map(String),
    );
    for (const q of questions) {
      expect(q.sourceExamYear).toBeNull();
      expect(q.season).toBe("published");
      expect(q.publicationVersion).toBe("2026-06");
      expect(q.questionNotice).toContain("個別の出題年度・回は非公表");
    }
  });

  it("貨物 preserves every answer slot and exact multiple-selection sets in both official tables", () => {
    const dir = join(process.cwd(), "data/questions/unko-kanrisha-kamotsu");
    const official: Record<string, (number | number[])[]> = JSON.parse(readFileSync(join(officialAnswerEvidence, "unko-kanrisha-kamotsu", "official-answers.json"), "utf8"));
    for (const year of ["2024", "2023"]) {
      if (!existsSync(join(dir, `${year}.json`))) continue;
      const questions: Question[] = JSON.parse(readFileSync(join(dir, `${year}.json`), "utf8"));
      expect(new Set(questions.map(q => q.qNumber)).size).toBe(30);
      for (let n = 1; n <= 30; n++) {
        const rows = questions.filter(q => q.qNumber === n);
        const expected = official[year][n - 1];
        if (rows[0].part) {
          expect(rows.map(q => Number(q.officialAnswerNumber))).toEqual(expected);
          expect(new Set(rows.map(q => q.part)).size).toBe(rows.length);
        } else {
          expect(rows).toHaveLength(1);
          expect(rows[0].officialAnswerNumber).toBe(String(expected));
        }
        for (const q of rows) {
          const keys = Array.isArray(q.answer) ? q.answer : [q.answer];
          expect(keys.map(key => "アイウエオカキク".indexOf(key) + 1).join(",")).toBe(q.officialAnswerNumber);
        }
      }
    }
  });

  it("貨物 2025 preserves all 30 official questions and 42 grading rows", async () => {
    const exam = "unko-kanrisha-kamotsu";
    const all = await getQuestionsForExam(exam);
    const questions = all.filter(question => question.year === 2025);
    const official = "24 2/2/1 24 12 34 12 24 12 24 1 2/2/1/2 4 4 34 2/1/1 2 1 14 14 2/1/2/1 24 24 23 24 24 123 14 23 2/1/2 3".split(" ");
    const normalized = (text: string) => text.normalize("NFKC").replace(/\s+/g, "");
    const previous = new Set(all.filter(question => question.year !== 2025).map(question => normalized(question.question)));
    expect(questions).toHaveLength(42);
    expect(new Set(questions.map(question => normalized(question.question))).size).toBe(42);
    for (const [index, group] of official.entries()) {
      const number = index + 1;
      const rows = questions.filter(question => question.qNumber === number);
      expect(rows.map(question => String(question.officialAnswerNumber).replaceAll(",", "")).join("/")).toBe(group);
      for (const question of rows) {
        const keys = Array.isArray(question.answer) ? question.answer : [question.answer];
        expect(keys.map(key => "アイウエオカ".indexOf(key) + 1).join(",")).toBe(question.officialAnswerNumber);
        expect(question.sourcePdfUrl).toMatch(new RegExp(`#page=${number}$`));
        expect(question.hasImage).toBe([22, 23, 29, 30].includes(number));
        expect(question.question).not.toContain("公式原問画像");
        expect(previous.has(normalized(question.question))).toBe(false);
      }
    }
  });

  it("旅客 2025 preserves all 30 official questions and 45 grading rows", async () => {
    const all = await getQuestionsForExam("unko-kanrisha-ryokaku");
    const questions = all.filter(question => question.year === 2025);
    const official = "12 2/1/2 134 124 4 13 12 24 24 4 1/2/2/1 3 4 1 2/1/1 3 24 13 12 2/1/2/1 24 24 3 34 12 23 12 1/2/2/1 1/1/1 5".split(" ");
    const normalized = (text: string) => text.normalize("NFKC").replace(/\s+/g, "");
    const previous = all.filter(question => question.year === 2024);
    const repeatedPrompts: number[] = [];
    expect(questions).toHaveLength(45);
    expect(new Set(questions.map(question => normalized(question.question))).size).toBe(45);
    for (const [index, group] of official.entries()) {
      const number = index + 1;
      const rows = questions.filter(question => question.qNumber === number);
      expect(rows.map(question => String(question.officialAnswerNumber).replaceAll(",", "")).join("/")).toBe(group);
      expect(rows.map(question => question.part)).toEqual(rows.length > 1 ? rows.map((_, index) => String(index + 1)) : [undefined]);
      for (const question of rows) {
        const keys = Array.isArray(question.answer) ? question.answer : [question.answer];
        expect(keys.map(key => "アイウエオカキク".indexOf(key) + 1).join(",")).toBe(question.officialAnswerNumber);
        expect(question.sourcePdfUrl).toMatch(new RegExp(`#page=${number}$`));
        expect(question.hasImage).toBe([22, 23, 29, 30].includes(number));
        expect(question.question).not.toContain("公式原問画像");
        const prior = previous.find(row => normalized(row.question) === normalized(question.question));
        if (prior) {
          repeatedPrompts.push(number);
          expect(prior.qNumber).toBe(number);
          expect(prior.choices).not.toEqual(question.choices);
          expect(prior.sourcePdfUrl).not.toBe(question.sourcePdfUrl);
        }
      }
    }
    expect(repeatedPrompts).toEqual([3, 4, 5, 8, 12, 13, 24, 25, 26, 27]);
    expect(Object.keys(questions.find(question => question.qNumber === 30)?.choices ?? {})).toHaveLength(8);
  });

  it("旅客 preserves every answer slot and exact multiple-selection sets in both official tables", () => {
    const dir = join(process.cwd(), "data/questions/unko-kanrisha-ryokaku");
    const official: Record<string, (number | number[])[]> = JSON.parse(readFileSync(join(officialAnswerEvidence, "unko-kanrisha-ryokaku", "official-answers.json"), "utf8"));
    for (const year of ["2024", "2023"]) {
      if (!existsSync(join(dir, `${year}.json`))) continue;
      const questions: Question[] = JSON.parse(readFileSync(join(dir, `${year}.json`), "utf8"));
      expect(new Set(questions.map(q => q.qNumber)).size).toBe(30);
      for (let n = 1; n <= 30; n++) {
        const rows = questions.filter(q => q.qNumber === n);
        const expected = official[year][n - 1];
        if (rows[0].part) {
          expect(rows.map(q => Number(q.officialAnswerNumber))).toEqual(expected);
          expect(new Set(rows.map(q => q.part)).size).toBe(rows.length);
        } else {
          expect(rows).toHaveLength(1);
          expect(rows[0].officialAnswerNumber).toBe(String(expected));
        }
        for (const q of rows) {
          const keys = Array.isArray(q.answer) ? q.answer : [q.answer];
          expect(keys.map(key => "アイウエオカキク".indexOf(key) + 1).join(",")).toBe(q.officialAnswerNumber);
        }
      }
    }
  });

  it("消防設備士 includes only the target class and common written questions, with practical answer images", () => {
    for (const [exam, numbers, answers, practicalCount] of [
      ["shobo-setsubishi-otsu6", [1,2,3,4,5,6,7,13,15,17,18,19,29,41], [3,1,2,4,1,4,2,2,2,3,2,4,3,3], 2],
      ["shobo-setsubishi-kou4", [1,2,3,4,5,6,11,17,18,19,20,28,32], [4,4,4,3,3,2,4,2,2,2,2,1,2], 2],
    ] as const) {
      const questions: Question[] = JSON.parse(readFileSync(join(process.cwd(), `data/questions/${exam}/published-202606.json`), "utf8"));
      const written = questions.filter(q => q.session === "gakka");
      expect(written.map(q => q.qNumber)).toEqual(numbers);
      expect(written.map(q => Number(q.officialAnswerNumber))).toEqual(answers);
      const practical = questions.filter(q => q.session === "practical");
      expect(practical).toHaveLength(practicalCount);
      for (const q of practical.filter(q => q.type === "descriptive")) {
        expect(q.modelAnswer!.length).toBeGreaterThan(5);
        expect(q.scoringCriteria!.length).toBeGreaterThan(15);
        expect(q.answerImageUrls?.length).toBeGreaterThan(0);
      }
      for (const q of questions) {
        expect(q.sourceExamYear).toBeNull();
        expect(q.publicationVersion).toBe("2026-06");
        expect(q.officialQuestionLabel).toBeTruthy();
      }
    }
  });
});
