import { renderToStaticMarkup } from "react-dom/server";
import { expect, it, vi } from "vitest";
import YearModePage from "@/app/modes/year/page";
import { ALL_QUESTIONS } from "@/data/questions";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { projectQuizPool } from "@/lib/questions/quiz-pool-build";
import { parseQuizPoolQuery, selectQuizPool } from "@/lib/questions/quiz-pool-index";

vi.mock("@/data/questions", async () => {
  const { default: okinawa } = await import("@/data/questions/kyoin-okinawa/release-papers.json");
  const { default: chosashi } = await import("@/data/questions/chosashi/additional-papers.json");
  return { ALL_QUESTIONS: [...okinawa, ...chosashi], QUESTIONS_BY_EXAM: { "kyoin-okinawa": okinawa, chosashi } };
});
vi.mock("@/components/exam/IpYearPractice", () => ({ IpYearPractice: () => null }));

it.each([
  { exam: "kyoin-okinawa", season: "annual", years: [2022, 2023, 2024] },
  { exam: "chosashi", season: "autumn", years: [2021] },
] as const)("offers playable $exam afternoon sittings in the year list", async ({ exam, season, years }) => {
  const ready = ALL_QUESTIONS.filter(q => q.exam === exam && isPracticeReadyQuestion(q));
  const index = new Map([[exam, projectQuizPool(ready)]]);
  const markup = renderToStaticMarkup(await YearModePage({ searchParams: Promise.resolve({ exam }) }));
  const document = new DOMParser().parseFromString(markup, "text/html");

  for (const year of years) {
    const href = `/quiz?mode=year&exam=${exam}&year=${year}&season=${season}&session=pm&order=1`;
    expect(document.querySelector(`a[href="${href}"]`)).not.toBeNull();
    const query = parseQuizPoolQuery(new URL(href, "https://kakomon-ai.jp").searchParams);
    const { poolIds } = selectQuizPool(query, index);
    expect(poolIds).toEqual(ready.filter(q => q.year === year && q.session === "pm").map(q => q.id));
  }
});
