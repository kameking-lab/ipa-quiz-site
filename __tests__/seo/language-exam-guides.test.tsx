import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import ExamTopPage, { generateMetadata } from "@/app/[exam]/page";
import { DescriptiveAnswerCard } from "@/components/quiz/DescriptiveAnswerCard";
import { quizPoolMatches } from "@/lib/questions/pool-filters";
import { parseQuizPoolQuery } from "@/lib/questions/quiz-pool-index";
import { getQuestionsByExamStrict, groupByCategory, groupByYearSeason } from "@/lib/seo/exam-meta";
import { mergedTopic } from "@/lib/seo/topic-destinations";

const exams = [
  ["kanken-3", "漢検3級", "同音・同訓異字15問"],
  ["jlpt-n3", "N3", "文法3大問（23問）"],
  ["jlpt", "N1〜N4", "読解21問"],
  ["kanken-j2", "漢検準2級", "四字熟語15問"],
  ["kanken-4", "漢検4級", "漢字識別2問"],
] as const;

describe("日本語の試験ガイド", () => {
  it("N3の2012年版は全大問で演習中に公式解答と独自解説を確認できる", () => {
    const questions = getQuestionsByExamStrict("jlpt-n3");
    expect(questions).toHaveLength(12);
    for (const question of questions) {
      const html = renderToStaticMarkup(<DescriptiveAnswerCard question={question} defaultOpen />);
      const details = new DOMParser().parseFromString(html, "text/html").querySelector("details[open]");
      expect(details?.querySelector("summary")?.textContent).toContain("公式解答と解説");
      expect(details?.textContent).toContain(question.modelAnswer);
      expect(details?.textContent).toContain(question.explanation);
    }
  });

  it.each(exams)("%s の収録範囲と分野別の復習先が一致する", async (exam, label, distribution) => {
    const params = Promise.resolve({ exam });
    const questions = getQuestionsByExamStrict(exam);
    const unit = exam.startsWith("jlpt") ? "大問" : "問";
    const metadata = await generateMetadata({ params });
    expect(metadata.alternates?.canonical).toBe(`/${exam}`);
    expect(metadata.openGraph?.title).toContain(label);
    expect(metadata.description).toContain(`${questions.length}${unit}`);
    const html = renderToStaticMarkup(await ExamTopPage({ params }));
    const doc = new DOMParser().parseFromString(html, "text/html");
    const guide = doc.querySelector("#topics");
    expect(guide?.textContent).toContain(distribution);
    expect(guide?.querySelectorAll("ol li")).toHaveLength(3);
    expect(guide?.querySelector("a")?.hostname).toBe(exam.startsWith("jlpt") ? "info.jees-jlpt.jp" : "www.kanken.or.jp");
    if (exam === "jlpt") {
      expect(guide?.querySelectorAll("nav a")).toHaveLength(4);
      expect(guide?.querySelector("nav a:nth-child(2)")?.getAttribute("href")).toBe("/jlpt/2018-published#session-mondai-b");
    }
    for (const { key } of groupByYearSeason(questions)) {
      expect(doc.querySelector(`#years a[href="/${exam}/${key}"]`)).not.toBeNull();
    }
    const links = Array.from(doc.querySelectorAll<HTMLAnchorElement>("#topics ul a"));
    const categories = groupByCategory(questions);
    if (exam === "jlpt") {
      expect(links).toHaveLength(3);
      const vocabulary = links.find(link => link.textContent === "文字・語彙24大問");
      expect(vocabulary?.pathname).toBe("/quiz");
      const query = parseQuizPoolQuery(new URLSearchParams(vocabulary?.search));
      expect(query.redirectHref).toBeUndefined();
      expect(query.filter).toMatchObject({ mode: "topic", exam, session: undefined });
      const pool = questions.filter(quizPoolMatches(query.filter));
      expect(pool).toHaveLength(24);
      expect(pool.filter(q => q.session === "mondai-c")).toHaveLength(5);
    } else {
      expect(links).toHaveLength(categories.length);
    }
    for (const { category, count } of categories) {
      if (exam === "jlpt" && category.includes("文字・語彙")) continue;
      const link = links.find(item => item.textContent === `${category}${count}${unit}`);
      if (!link) throw new Error(`Missing ${exam} / ${category}`);
      if (mergedTopic(exam, category)) {
        expect(link.pathname).toBe("/quiz");
        const query = parseQuizPoolQuery(new URLSearchParams(link.search));
        expect(query.redirectHref).toBeUndefined();
        expect(query.filter).toMatchObject({ mode: "topic", exam, category, session: undefined });
      } else {
        expect(link.pathname).toBe(`/${exam}/topic/${encodeURIComponent(category)}`);
      }
    }
  });
});
