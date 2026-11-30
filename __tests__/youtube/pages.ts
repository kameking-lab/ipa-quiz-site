import ExamTop from "@/app/[exam]/page";
import ExamYear from "@/app/[exam]/[yearSeason]/page";
import QuestionPage from "@/app/q/[exam]/[yearSeason]/[section]/[qnum]/page";
import { vi } from "vitest";

vi.mock("@/data/questions", async () => {
  const { AP_QUESTIONS_2025_AUTUMN: questions } = await import("@/data/questions/ap/by-year/2025-autumn");
  return { ALL_QUESTIONS: questions, QUESTIONS_BY_EXAM: { ap: questions } };
});
vi.mock("next/dynamic", () => ({ default: () => () => null }));

const edition = { exam: "ap", yearSeason: "2025-autumn" };

export const pages = {
  question: () => QuestionPage({ params: Promise.resolve({ ...edition, section: "am", qnum: "q2" }) }),
  year: () => ExamYear({ params: Promise.resolve(edition) }),
  qualification: () => ExamTop({ params: Promise.resolve({ exam: edition.exam }) }),
};

export function jsonLdTypes(container: HTMLElement) {
  return [...container.querySelectorAll('script[type="application/ld+json"]')].flatMap((script) => {
    const data = JSON.parse(script.textContent ?? "");
    return (data["@graph"] ?? [data]).map((node: { "@type": string }) => node["@type"]);
  });
}
