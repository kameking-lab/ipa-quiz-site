import { afterEach, describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import Denken3Page from "@/app/denken3/page";
import Denken2Page from "@/app/denken2/page";
import Denken1Page from "@/app/denken1/page";
import YearPage, { generateStaticParams, generateMetadata } from "@/app/[exam]/[yearSeason]/page";
import { DENKEN2_QUESTIONS } from "@/data/questions/denken2";
import { getQuestionsByExamStrict, groupByYearSeason } from "@/lib/seo/exam-meta";

const search = vi.hoisted(() => ({ value: new URLSearchParams() }));
vi.mock("next/navigation", async importOriginal => ({
  ...await importOriginal<typeof import("next/navigation")>(),
  useSearchParams: () => search.value,
}));
afterEach(() => { search.value = new URLSearchParams(); });

function documentFor(html: string) {
  return new DOMParser().parseFromString(html, "text/html");
}

describe("dedicated electrical-exam hubs link to existing year archives", () => {
  it("renders the third-class landing with no request parameters", () => {
    expect(renderToStaticMarkup(Denken3Page())).toContain("2026年度 上期の科目を選ぶ");
  });

  it.each(["denken3", "denken2", "denken1"] as const)("%s links exactly its practice-ready years, with a return link", async (exam) => {
    const page = exam === "denken3" ? Denken3Page() : exam === "denken2" ? Denken2Page() : Denken1Page();
    const doc = documentFor(renderToStaticMarkup(page));
    const years = groupByYearSeason(getQuestionsByExamStrict(exam));
    const links = [...doc.querySelectorAll(`[aria-labelledby="${exam}-year-archives"] a`)]
      .map(a => a.getAttribute("href"));
    const archives = years.map(y => `/${exam}/${y.key}`);
    expect(links).toEqual(exam === "denken3"
      ? ["/denken3?year=2026&season=first#denken3-subjects", ...archives]
      : archives);
    expect(new Set(links).size).toBe(links.length);
    const staticParams = (await generateStaticParams()).filter((params) => params.exam === exam);
    expect(staticParams).toEqual(years
      .filter((year) => year.year === years[0]?.year)
      .map((year) => ({ exam, yearSeason: year.key })));
    for (const year of years) {
      const params = { exam, yearSeason: year.key };
      const metadata = await generateMetadata({ params: Promise.resolve(params) });
      expect(metadata.alternates?.canonical).toBe(`/${exam}/${year.key}`);
      const yearDoc = documentFor(renderToStaticMarkup(await YearPage({ params: Promise.resolve(params) })));
      expect(yearDoc.querySelector(`a[href="/${exam}"]`)).not.toBeNull();
    }
  });

  it.each([
    ["2025", "first"], ["2025", "second"], ["2024", "first"], ["2024", "second"],
  ] as const)("keeps the selected third-class %s/%s subject quizzes and filter return target", (year, season) => {
    search.value = new URLSearchParams({ year, season });
    const doc = documentFor(renderToStaticMarkup(Denken3Page()));
    const quizzes = [...doc.querySelectorAll('a[href^="/quiz?"]')];
    expect(quizzes).toHaveLength(4);
    expect(doc.querySelector(`a[href="/denken3?year=${year}&season=${season}"][aria-current="page"]`)).not.toBeNull();
    for (const quiz of quizzes) {
      const query = new URL(quiz.getAttribute("href")!, "https://www.kakomon-ai.jp").searchParams;
      expect(query.get("exam")).toBe("denken3");
      expect(query.get("year")).toBe(year);
      expect(query.get("season")).toBe(season);
      expect(query.get("returnTo")).toBe(`/denken3?year=${year}&season=${season}`);
    }
  });

  it.each(["denken2", "denken1"] as const)("keeps %s empty-slot units and subject quizzes for the 2026 sitting", (exam) => {
    const doc = documentFor(renderToStaticMarkup(exam === "denken2" ? Denken2Page() : Denken1Page()));
    const hubQuestions = exam === "denken2" ? DENKEN2_QUESTIONS : getQuestionsByExamStrict(exam);
    const primary = hubQuestions.filter(q => q.year === 2026 && q.season === "primary");
    if (exam === "denken2") {
      expect(doc.body.textContent).toContain(`14原問・${primary.length}空欄`);
      expect(doc.body.textContent).toContain("計30原問");
      expect(doc.querySelectorAll('a[href^="/denken2/2026-primary/"][href$="/theory"], a[href^="/denken2/2026-primary/"][href$="/machine"]')).toHaveLength(2);
      expect(doc.querySelectorAll('a[href^="/denken2/2025-primary/"][href$="/theory"], a[href^="/denken2/2025-primary/"][href$="/machine"]')).toHaveLength(2);
      expect(doc.querySelectorAll('a[href^="/denken2/2025-primary/"][href$="/power"], a[href^="/denken2/2025-primary/"][href$="/law"]')).toHaveLength(2);
    } else {
      expect(doc.body.textContent).toContain(`全${primary.length}空欄`);
    }
    const quizzes = [...doc.querySelectorAll('a[href^="/quiz?"]')];
    expect(quizzes).toHaveLength(new Set(primary.map(q => q.session)).size);
    for (const quiz of quizzes) {
      const query = new URL(quiz.getAttribute("href")!, "https://www.kakomon-ai.jp").searchParams;
      expect(query.get("exam")).toBe(exam);
      expect(query.get("year")).toBe("2026");
      expect(query.get("season")).toBe("primary");
      expect(query.get("returnTo")).toBe(`/${exam}`);
    }
  });
});
