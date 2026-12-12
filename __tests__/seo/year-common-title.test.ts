import { describe, expect, it } from "vitest";
import ExamYearSeasonPage, { generateMetadata } from "@/app/[exam]/[yearSeason]/page";
import { getAvailableExams, getQuestionsByExamStrict, groupByYearSeason } from "@/lib/seo/exam-meta";
import { isIpaTop } from "@/lib/seo/ipa-top";

describe("common morning-I year pages", () => {
  it("distinguishes each exam context without claiming specialist questions", async () => {
    const commonRoutes = getAvailableExams().filter(isIpaTop).flatMap(exam => {
      const questions = getQuestionsByExamStrict(exam);
      const specialistYears = new Set(questions.filter(q => q.session !== "am1").map(q => `${q.year}-${q.season}`));
      return groupByYearSeason(questions)
        .filter(({ key }) => !specialistYears.has(key))
        .map(({ key }) => ({ exam, yearSeason: key }));
    });
    expect(commonRoutes.length).toBeGreaterThan(30);
    const titles: string[] = [];
    for (const route of commonRoutes) {
      const metadata = await generateMetadata({ params: Promise.resolve(route) });
      const title = String(metadata.title);
      titles.push(title);
      expect(title).toContain("向け 高度試験共通 午前I");
      expect(title).not.toContain("午前II");
      expect(metadata.openGraph?.title).toBe(title);
      expect(metadata.twitter?.title).toBe(title);
      expect(metadata.alternates?.canonical).toBe(`/${route.exam}/${route.yearSeason}`);
      expect(metadata.robots).toBeUndefined();
    }
    expect(new Set(titles).size).toBe(titles.length);
  });

  it("keeps architecture questions in their own exam when the session code is am1", async () => {
    const metadata = await generateMetadata({ params: Promise.resolve({ exam: "kenchiku-setsubishi", yearSeason: "2024-annual" }) });
    expect(metadata.title).toContain("建築設備士");
    expect(metadata.title).not.toContain("高度試験共通");
  });

  it("keeps specialist-year identity and existing invalid-route exclusion", async () => {
    const metadata = await generateMetadata({ params: Promise.resolve({ exam: "sc", yearSeason: "2025-spring" }) });
    expect(String(metadata.title)).toContain("情報処理安全確保支援士");
    expect(String(metadata.title)).not.toContain("向け");
    expect(metadata.alternates?.canonical).toBe("/sc/2025-spring");
    const invalid = await generateMetadata({ params: Promise.resolve({ exam: "sc", yearSeason: "invalid" }) });
    expect(invalid.robots).toEqual({ index: false });
  });

  it("distinguishes the Tokyo and Kansai registration exams in the title and description", async () => {
    const [tokyo, kansai] = await Promise.all(["2026-annual", "2026-kansai"].map(yearSeason =>
      generateMetadata({ params: Promise.resolve({ exam: "tohan", yearSeason }) }),
    ));
    expect(tokyo.title).toContain("東京");
    expect(tokyo.description).toContain("東京");
    expect(kansai.title).toContain("関西");
    expect(kansai.description).toContain("関西");
  });
});

it("serves a 404 for a well-formed but unpublished exam year", async () => {
  const props = { params: Promise.resolve({ exam: "ishi", yearSeason: "2024-annual" }) };
  await expect(ExamYearSeasonPage(props)).rejects.toThrow("NEXT_HTTP_ERROR_FALLBACK;404");
  const metadata = await generateMetadata(props);
  expect(metadata.robots).toEqual({ index: false });
  expect(metadata.alternates?.canonical).toBeUndefined();
});

describe("edition labels in search results", () => {
  it.each([
    ["ap", "2025-autumn", "応用情報技術者（AP） 令和7年度 秋期", "2025年度"],
    ["ap", "2019-spring", "平成31年度 春期", "2019年度"],
    ["ap", "2019-autumn", "令和元年度 秋期", "2019年度"],
    ["kankoji2", "2026-late", "令和8年度 後期", "2026年度"],
    ["eiken1", "2026-round2", "2026年度 第2回", "2026年度"],
    ["topik1", "2025-annual", "第102回", "2025年"],
    ["gengo-chokakushi", "2024-annual", "第26回", "2024年"],
  ])("%s/%s identifies the actual sitting", async (exam, yearSeason, edition, year) => {
    const meta = await generateMetadata({ params: Promise.resolve({ exam, yearSeason }) });
    expect(meta.title).toContain(edition);
    expect(meta.title).toContain("過去問・解説");
    expect(meta.description).toContain(year);
    expect(meta.alternates?.canonical).toBe(`/${exam}/${yearSeason}`);
  });
});

it("distinguishes question sets by their published editions", async () => {
  const titles = await Promise.all(["2025-published", "2026-published"].map(async yearSeason =>
    (await generateMetadata({ params: Promise.resolve({ exam: "kikenbutsu-otsu4", yearSeason }) })).title));
  expect(new Set(titles).size).toBe(2);
  expect(titles[0]).toContain("2025年11月公開の出題例 過去問1問");
  expect(titles[1]).toContain("2026年6月公表版 過去問35問");
});
