import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import ExamTopPage from "@/app/[exam]/page";
import { ExamTrends } from "@/components/exam/ExamTrends";
import { getAvailableExams, getQuestionsByExamStrict, groupByCategory, groupByYearSeason } from "@/lib/seo/exam-meta";
import { examTrends } from "@/lib/seo/exam-trends";
import { questionPagePath } from "@/lib/seo/question-url";
import { mergedTopic } from "@/lib/seo/topic-destinations";

describe("資格トップの出題傾向", () => {
  it.each(["ip", "fe", "ap", "literas"] as const)("%s の公開問題だけで表とリンクを作る", async exam => {
    const questions = getQuestionsByExamStrict(exam);
    const html = renderToStaticMarkup(await ExamTopPage({ params: Promise.resolve({ exam }) }));
    const section = new DOMParser().parseFromString(html, "text/html")
      .querySelector('section[aria-labelledby="exam-trends"]')!;
    expect(section.textContent).toContain("出題傾向（収録データの集計）");
    expect(section.textContent).toContain(`公開演習問題${questions.length}問`);
    expect(section.textContent).toContain("公式の出題範囲");
    expect(section.textContent).toContain(`画像付きの問題は${questions.filter(q => q.hasImage).length}問`);
    const editions = [...section.querySelectorAll("ul li")];
    expect(editions.map(li => li.lastElementChild?.textContent)).toEqual(
      groupByYearSeason(questions).map(e => `${e.count}問`));
    const rows = [...section.querySelectorAll("tbody tr")];
    const categories = groupByCategory(questions);
    expect(rows).toHaveLength(categories.length);
    const top = categories[0].count;
    expect(section.textContent).toContain(`${top}問（${Math.round(1000 * top / questions.length) / 10}%）`);
    categories.forEach(({ category, count }, i) => {
      const links = rows[i].querySelectorAll("a");
      const slug = encodeURIComponent(category);
      const destination = mergedTopic(exam, category);
      expect(links[0].getAttribute("href")).toBe(destination === `/${exam}`
        ? `/quiz?mode=topic&exam=${exam}&category=${slug}` : destination ?? `/${exam}/topic/${slug}`);
      expect(questions.some(q => q.category === category && questionPagePath(q) === links[1].getAttribute("href"))).toBe(true);
      expect(rows[i].querySelector("td")?.textContent).toContain(`${count}問`);
    });
    if (exam === "literas") {
      expect(section.textContent).toContain("実施年度不明");
      expect(section.textContent).not.toContain("年度ごとの分野別増減");
    }
  });

  it("公開問題が0件なら集計を表示しない", () => {
    expect(renderToStaticMarkup(<ExamTrends exam="ip" trends={examTrends([])} />)).toBe("");
  });

  it("タグを1問1回で数え、未収録年を補わず、消えた分野も比較する", () => {
    const base = getQuestionsByExamStrict("ip")[0];
    const trends = examTrends([
      { ...base, year: 2022, category: "A", topicTags: ["X", "X", "Y"], isCalculation: true },
      { ...base, year: 2024, category: "B", topicTags: ["Y"], isCalculation: undefined },
    ]);
    expect(trends.tags).toEqual([{ tag: "Y", count: 2, percent: 100 }, { tag: "X", count: 1, percent: 50 }]);
    expect(trends.calculations).toEqual({ count: 1, percent: 50 });
    expect(trends.changes).toHaveLength(1);
    expect(trends.changes[0].differences).toEqual([{ category: "B", delta: 1 }, { category: "A", delta: -1 }]);
    expect(renderToStaticMarkup(<ExamTrends exam="ip" trends={trends} />)).toContain("各1問（50%）で同率最多");
  });

  it("全資格の回別・分野別の合計が公開問題数と一致する", () => {
    for (const exam of getAvailableExams()) {
      const pool = getQuestionsByExamStrict(exam);
      const trends = examTrends(pool);
      expect(trends.categories.some(row => row.href === `/${exam}`), exam).toBe(false);
      for (const rows of [trends.editions, trends.categories]) {
        expect(rows.reduce((sum, row) => sum + row.count, 0), exam).toBe(pool.length);
      }
    }
  });
});
