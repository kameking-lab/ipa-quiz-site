import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import ExamTopPage, { generateMetadata } from "@/app/[exam]/page";
import QualificationsPage from "@/app/qualifications/page";
import { QUESTIONS_BY_EXAM } from "@/data/questions";
import { getHomeDirectory } from "@/lib/home/home-directory";
import { EXAM_DESCRIPTIONS, examMetaDescription, getQuestionsByExamStrict } from "@/lib/seo/exam-meta";

async function renderExam(exam: string) {
  const page = await ExamTopPage({ params: Promise.resolve({ exam }) });
  return new DOMParser().parseFromString(renderToStaticMarkup(page), "text/html");
}

function yearLinks(doc: Document) {
  return Array.from(doc.querySelectorAll("#years a"), (link) => ({
    href: link.getAttribute("href"),
    count: Number(link.textContent?.match(/(\d+)問$/u)?.[1]),
  }));
}

function coverageNote(doc: Document) {
  return Array.from(doc.querySelectorAll("p"))
    .find((paragraph) => paragraph.textContent?.includes("日本貸金業協会が公表"))?.textContent;
}

describe("貸金業務取扱主任者の収録案内", () => {
  it("matches the published year list in the hub, metadata and home directory", async () => {
    const doc = await renderExam("kashikin");
    const years = yearLinks(doc);
    const count = getQuestionsByExamStrict("kashikin").length;
    expect(years).toEqual(Array.from({ length: 11 }, (_, index) => ({
      href: `/kashikin/${2026 - index}-annual`,
      count: 50,
    })));
    expect(count).toBe(550);
    expect(years.reduce((sum, year) => sum + year.count, 0)).toBe(count);
    const note = coverageNote(doc);
    expect(note).toContain(`${years.length}回分・計${count}問`);
    expect(note).toContain("各回の出題基準日時点");
    expect(note).toContain("過去問AIの独自作成");
    expect(note).not.toMatch(/第20回（令和7年度）・第19回|各回50問/u);

    const meta = await generateMetadata({ params: Promise.resolve({ exam: "kashikin" }) });
    expect(meta.description).toContain(`${years.length}年度分・${count}問`);
    const description = examMetaDescription("kashikin", count);
    expect(description).toContain(`${years.length}回分・計${count}問`);
    expect(description).toContain("日本貸金業協会の公式正答");
    expect(description).toContain("独自解説");
    expect(description).toContain("各回の出題基準日時点");
    expect(description).not.toContain("第18〜20回");

    const items = getHomeDirectory().flatMap((domain) => [...domain.featured, ...domain.compact]);
    expect(items.find((item) => item.key === "kashikin")).toMatchObject({
      sub: "年度別の公式問題と解説",
      questionCount: count,
      periodLabel: `${years.length}期分`,
    });
    expect(EXAM_DESCRIPTIONS.kashikin).toContain("公式問題を年度別に掲載");
    expect(EXAM_DESCRIPTIONS.kashikin).not.toMatch(/\d/u);

    expect(items.find((item) => item.key === "takken")?.sub).toBe("宅地建物取引士資格試験");
    const other = await renderExam("takken");
    expect(yearLinks(other).length).toBeGreaterThan(0);
    expect(coverageNote(other)).toBeUndefined();
  });

  it("shows the published total and a count-independent summary in the qualifications directory", () => {
    const doc = new DOMParser().parseFromString(renderToStaticMarkup(QualificationsPage()), "text/html");
    const card = Array.from(doc.querySelectorAll("#qualification-coverage article"))
      .find((article) => article.querySelector("h2")?.textContent === "貸金業務取扱主任者");
    expect(card?.textContent).toContain(`収録 ${getQuestionsByExamStrict("kashikin").length}問`);
    const summary = card?.querySelector("p")?.textContent;
    expect(summary).toContain("日本貸金業協会の公式問題・正答を年度別に掲載");
    expect(summary).toContain("各回の出題基準日時点");
    expect(summary).toContain("過去問AIの独自作成");
    expect(summary).not.toMatch(/[0-9０-９]/u);
    const source = card?.querySelector('a[href="https://www.j-fsa.or.jp/chief/qualifying_exam/exam_example/"]');
    expect(source?.textContent).toContain("公式問題・正答");
  });

  it("updates both counts when questions are held for review", async () => {
    const original = QUESTIONS_BY_EXAM.kashikin;
    try {
      QUESTIONS_BY_EXAM.kashikin = original?.map((question) =>
        question.year === 2018 || (question.year === 2026 && question.qNumber === 1)
          ? { ...question, needsReview: true }
          : question,
      );
      const reduced = await renderExam("kashikin");
      expect(yearLinks(reduced)).toHaveLength(10);
      expect(yearLinks(reduced)[0]).toEqual({ href: "/kashikin/2026-annual", count: 49 });
      expect(reduced.querySelector('[data-auto-ad-keep-clear="exam-hero"]')?.textContent).toContain("2016〜2026年度のうち10年度分を収録");
      expect(coverageNote(reduced)).toContain("10回分・計499問");
      const meta = await generateMetadata({ params: Promise.resolve({ exam: "kashikin" }) });
      expect(meta.description).toContain("10年度分・499問");
      expect(examMetaDescription("kashikin", getQuestionsByExamStrict("kashikin").length))
        .toContain("10回分・計499問");
    } finally {
      QUESTIONS_BY_EXAM.kashikin = original;
    }
  });
});
