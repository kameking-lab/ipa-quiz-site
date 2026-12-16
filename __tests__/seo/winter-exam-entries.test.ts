import { describe, expect, it } from "vitest";
import { generateMetadata as hubMetadata } from "@/app/e-learning/exams/qualifications/[slug]/page";
import { getPoolIds } from "@/lib/questions/pool-server";
import { allowsAnnualQuiz } from "@/lib/questions/annual-quiz";
import { parseQuizPoolQuery } from "@/lib/questions/quiz-pool-index";
import { getQuestionsByExamStrict } from "@/lib/seo/exam-meta";
import { entryEditionCoverage, entryEditionLabel, orderedEntrySessions } from "@/lib/seo/entry-edition";
import { editionPracticeLinks, topicPracticeSessions } from "@/lib/seo/edition-practice";
import { officialExamSchedules } from "@/lib/study-plan/official-exam-schedules";
import { registrationTiming } from "@/lib/study-plan/countdown";
import { searchQuestions } from "@/lib/search/question-index";
import type { ExamCode, Season } from "@/lib/questions/types";

const edition = (exam: ExamCode, year: number, season: Season) =>
  getQuestionsByExamStrict(exam).filter(q => q.year === year && q.season === season);

describe("冬の資格の年度別入口", () => {
  it("第一種衛生管理者は公表回ごとに44問を年度クイズに含める", async () => {
    for (const [year, season] of [[2026, "october"], [2025, "april"]] as const) {
      const paper = edition("eisei1", year, season);
      const ids = await getPoolIds({ exam: "eisei1", year, season, session: "gakka", mode: "year", inOrder: true });
      expect(ids).toHaveLength(44);
      expect(ids).toEqual(paper.map(q => q.id));
    }
    const params = Promise.resolve({ slug: "dai-1-shu-eisei-kanrisha" });
    expect((await hubMetadata({ params })).title).toContain("308問");
    expect((await hubMetadata({ params, searchParams: Promise.resolve({ year: "2026" }) })).title).toContain("88問");
    expect((await hubMetadata({ params, searchParams: Promise.resolve({ year: "2025" }) })).title).toContain("88問");
  });

  it("介護福祉士のパート、FP1級の応用編、危険物乙4の通し演習を既存の入口につなぐ", () => {
    const care = edition("kaigo", 2025, "annual");
    expect(entryEditionLabel(care)).toBe("第38回（2026年実施）");
    expect(editionPracticeLinks(care, "/kaigo").map(({ label, count }) => [label, count])).toEqual([
      ["Aパート", 60], ["Bパート", 45], ["Cパート", 20],
    ]);
    expect(editionPracticeLinks(edition("fp1", 2026, "september"), "/fp1").at(-1)?.href).toBe("/fp1/applied/202609");
    expect(topicPracticeSessions("fp1", getQuestionsByExamStrict("fp1")).every(item => item.session !== "practical")).toBe(true);
    const hazard = edition("kikenbutsu-otsu4", 2026, "published");
    expect(editionPracticeLinks(hazard, "/kikenbutsu-otsu4").map(link => link.count)).toEqual([35, 15, 10, 10]);
    expect(entryEditionLabel(edition("kikenbutsu-otsu4", 2025, "published"))).toBe("2025年11月公開の出題例");
  });

  it("実技一覧のリンク、科目順、電験の既存クイズ範囲を保つ", () => {
    const fire = edition("shobo-setsubishi-otsu6", 2026, "published");
    expect(editionPracticeLinks(fire, "/shobo-setsubishi-otsu6").at(-1)?.href).toBe("/shobo-setsubishi-otsu6/2026-published#session-practical");
    expect(orderedEntrySessions("yakuzaishi", ["practical", "required", "theory"])).toEqual(["required", "theory", "practical"]);
    expect(allowsAnnualQuiz("denken3", "2025", "second", "riron")).toBe(true);
    expect(allowsAnnualQuiz("denken3", "2023", "first", "riron")).toBe(true);
    expect(allowsAnnualQuiz("denken3", "2021", "annual", "houki")).toBe(true);
    expect(allowsAnnualQuiz("denken2", "2025", "primary", "riron")).toBe(true);
  });

  it.each([
    { exam: "denken2", year: 2025, season: "primary", units: 150 },
    { exam: "denken3", year: 2021, season: "annual", units: 80 },
    { exam: "denken3", year: 2022, season: "first", units: 80 },
    { exam: "denken3", year: 2022, season: "second", units: 80 },
    { exam: "denken3", year: 2023, season: "first", units: 80 },
    { exam: "denken3", year: 2023, season: "second", units: 80 },
  ] as const)("$exam $year-$season を年度別演習と検索に収録する", async ({ exam, year, season, units }) => {
    const paper = edition(exam, year, season);
    const sessions = [...new Set(paper.map(q => q.session))];
    expect(sessions).toHaveLength(4);
    const ids = (await Promise.all(sessions.map(session => {
      const params = new URLSearchParams({ exam, year: String(year), season, session, mode: "year" });
      const quiz = parseQuizPoolQuery(params);
      expect(quiz.redirectHref).toBeUndefined();
      return getPoolIds(quiz.filter);
    }))).flat();
    expect(new Set(ids).size).toBe(units);
    expect((await searchQuestions({ exam, year, season })).total).toBe(units);
  });

  it("医師第119・120回は全400問を冊子別にも通しでも解ける", async () => {
    for (const year of [2025, 2026]) {
      const physician = edition("ishi", year, "annual");
      expect(physician).toHaveLength(400);
      expect(entryEditionCoverage(physician)).toBeUndefined();
      const filter = { exam: "ishi", year, season: "annual", mode: "year", inOrder: true } as const;
      const ids = await getPoolIds(filter);
      expect(ids).toHaveLength(400);
      const byId = new Map(physician.map(question => [question.id, question]));
      expect([...new Set(ids.map(id => byId.get(id)?.session))])
        .toEqual(["mondai-a", "mondai-b", "mondai-c", "mondai-d", "mondai-e", "mondai-f"]);
      for (const [session, count] of [["mondai-a", 75], ["mondai-b", 50], ["mondai-f", 75]] as const) {
        const paperIds = await getPoolIds({ ...filter, session });
        expect(paperIds.map(id => byId.get(id)?.qNumber))
          .toEqual(Array.from({ length: count }, (_, index) => index + 1));
      }
    }
  });

  it("柔道整復師の必修50問と午前の一般78問は公式の問番号で分かれる", async () => {
    const links = editionPracticeLinks(edition("judo-seifukushi", 2025, "annual"), "/judo-seifukushi");
    expect(links.map(link => link.count)).toEqual([50, 78, 122]);
    for (const [topicTag, count] of [["必修問題", 50], ["一般問題", 78]] as const) {
      const ids = await getPoolIds({ exam: "judo-seifukushi", year: 2025, season: "annual", session: "am", mode: "year", topicTag });
      expect(ids).toHaveLength(count);
    }
  });

  it("公表された申込期間の最終日と試験方式を区別する", () => {
    const nutrition = officialExamSchedules["kanri-eiyoshi"]!;
    expect(registrationTiming(nutrition.application?.start, nutrition.application?.end, "2026-12-04").countdown)
      .toMatchObject({ days: 0, kind: "deadline" });
    expect(officialExamSchedules.denken3?.exams.map(window => window.label)).toEqual(["CBT", "筆記"]);
    expect(officialExamSchedules.denken3?.reservation).toEqual({ start: "2026-12-07", end: "2027-01-07" });
  });
});
