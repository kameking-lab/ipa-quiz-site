import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, describe, expect, it, vi } from "vitest";
import YearModePage from "@/app/modes/year/page";
import { QUESTIONS_BY_EXAM } from "@/data/questions";
import type { Question } from "@/lib/questions/types";
import { getQuestionsByExamStrict } from "@/lib/seo/exam-meta";

const fixture = vi.hoisted(() => ({ questions: undefined as Question[] | undefined }));
vi.mock("@/data/questions", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/data/questions")>();
  return {
    ...actual,
    get ALL_QUESTIONS() { return fixture.questions ?? actual.ALL_QUESTIONS; },
  };
});

afterEach(() => { fixture.questions = undefined; });

async function renderYearMode(exam?: string) {
  const page = await YearModePage({ searchParams: Promise.resolve(exam === undefined ? {} : { exam }) });
  return new DOMParser().parseFromString(renderToStaticMarkup(page), "text/html");
}

function sittingLinks(doc: Document) {
  return [...doc.querySelectorAll('a[href^="/quiz?mode=year&"]')];
}

const question: Question = {
  id: "fixture-ap-am-1",
  exam: "ap",
  year: 2025,
  season: "autumn",
  session: "am",
  qNumber: 1,
  type: "multiple-choice",
  category: "基礎理論",
  topicTags: [],
  difficulty: 1,
  question: "2進数の10を10進数で表すとどれか。",
  choices: { ア: "2", イ: "10" },
  answer: "ア",
  explanation: "2の位は1、1の位は0なので、1×2＋0×1＝2になる。",
  hasImage: false,
  sourcePdfUrl: "https://example.invalid/paper.pdf",
  license: "IPA-public",
};

describe("応用情報の年度別出題の件数", () => {
  it.each([
    ["既定表示", undefined],
    ["明示指定", "ap"],
  ] as const)("%sで2025年秋期の午前とページ合計を表示する", async (_, exam) => {
    const isAutumn2025Morning = (q: Question) => q.year === 2025 && q.season === "autumn" && q.session === "am";
    expect(QUESTIONS_BY_EXAM.ap?.filter(isAutumn2025Morning)).toHaveLength(80);
    const morning = getQuestionsByExamStrict("ap").filter(q => q.session === "am");
    const autumn2025 = morning.filter(isAutumn2025Morning);
    expect(autumn2025).toHaveLength(77);

    const doc = await renderYearMode(exam);
    expect(doc.querySelector("h1")?.textContent).toBe("応用情報技術者 年度別出題");
    const links = sittingLinks(doc);
    const autumnLink = links.find(link => link.getAttribute("href") ===
      "/quiz?mode=year&exam=ap&year=2025&season=autumn&session=am&order=1");
    expect(autumnLink?.textContent).toContain(`収録 ${autumn2025.length} 問`);
    const periods = new Set(morning.map(q => `${q.year}-${q.season}`)).size;
    expect(links).toHaveLength(periods);
    expect(doc.querySelector("header")?.textContent).toContain(`${periods} 期分`);
    expect(doc.querySelector("header")?.textContent).toContain(`合計 ${morning.length.toLocaleString("ja-JP")} 問`);
  });

  it("午前の対象外問題や午後だけの回を各回・期数・合計から外す", async () => {
    fixture.questions = [
      question,
      { ...question, id: "fixture-ap-am-2", qNumber: 2 },
      { ...question, id: "fixture-ap-am-3", qNumber: 3, needsReview: true },
      { ...question, id: "fixture-ap-am-4", qNumber: 4, publicAllowed: false },
      { ...question, id: "fixture-ap-am-5", qNumber: 5, hasImage: true },
      { ...question, id: "fixture-ap-spring", season: "spring" },
      { ...question, id: "fixture-ap-2024-am", year: 2024, needsReview: true },
      { ...question, id: "fixture-ap-2023-pm", year: 2023, session: "pm" },
      { ...question, id: "fixture-ap-2022-am1", year: 2022, session: "am1" },
    ];

    const doc = await renderYearMode();
    const links = sittingLinks(doc);
    expect(links).toHaveLength(2);
    expect(links.find(link => link.getAttribute("href")?.includes("season=autumn"))?.textContent).toContain("収録 2 問");
    expect(links.find(link => link.getAttribute("href")?.includes("season=spring"))?.textContent).toContain("収録 1 問");
    expect(doc.querySelector("header")?.textContent).toContain("2 期分");
    expect(doc.querySelector("header")?.textContent).toContain("合計 3 問");
    const archiveLinks = [...doc.querySelectorAll('details a[href^="/ap/"]')].map(link => link.getAttribute("href"));
    expect(archiveLinks.sort()).toEqual(["/ap/2025-autumn", "/ap/2025-spring"]);
  });

  it("知財2級では従来どおり学科と実技を集計する", async () => {
    fixture.questions = [
      { ...question, id: "fixture-chizai2-gakka", exam: "chizai2", session: "gakka", needsReview: true },
      { ...question, id: "fixture-chizai2-practical", exam: "chizai2", session: "practical" },
      question,
    ];

    const doc = await renderYearMode("chizai2");
    const links = sittingLinks(doc);
    expect(links).toHaveLength(2);
    expect(links.find(link => link.getAttribute("href")?.includes("exam=chizai2&year=2025&season=autumn&session=gakka"))?.textContent).toContain("収録 1 問");
    expect(links.find(link => link.getAttribute("href")?.includes("exam=chizai2&year=2025&season=autumn&session=practical"))?.textContent).toContain("収録 1 問");
    expect(doc.querySelector("header")?.textContent).toContain("2 期分");
    expect(doc.querySelector("header")?.textContent).toContain("合計 2 問");
  });
});
