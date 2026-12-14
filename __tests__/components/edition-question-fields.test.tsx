import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it, vi } from "vitest";
import ExamYearSeasonPage from "@/app/[exam]/[yearSeason]/page";
import { QuestionListWithFilter } from "@/app/[exam]/[yearSeason]/QuestionListWithFilter";
import type { Question } from "@/lib/questions/types";
import { SITE_BASE_URL } from "@/lib/seo/config";

vi.mock("@/lib/seo/exam-meta", () => ({
  getAvailableExams: () => ["ap"],
  getQuestionsByExamStrict: (exam: string) => questions.filter(q => q.exam === exam),
}));
vi.mock("@/lib/youtube/catalog", () => ({ listEditionVideos: () => [], listEditionListeningVideos: () => [] }));
vi.mock("@/app/[exam]/[yearSeason]/QuestionListWithFilter", { spy: true });

const boundary = "境".repeat(139) + "末";
const preview = "長".repeat(139) + "端";
const base = {
  exam: "ap", year: 2024, season: "spring", difficulty: 2,
  topicTags: ["PRIVATE_TAG"], hasImage: false, license: "IPA-public",
  sourcePdfUrl: "https://example.invalid/paper.pdf",
  explanation: "PRIVATE_EXPLANATION",
  explanationSections: [{ label: "PRIVATE_LABEL", text: "PRIVATE_SECTION" }],
} satisfies Partial<Question>;

const questions: Question[] = [
  {
    ...base, id: "written", session: "pm", qNumber: 3, category: "分類丙",
    type: "descriptive", question: boundary, answer: "PRIVATE_ANSWER", modelAnswer: "PRIVATE_MODEL",
  },
  {
    ...base, id: "number", session: "am", qNumber: 12, category: "分類乙",
    type: "numeric", question: preview + "PRIVATE_TAIL", isCalculation: true,
    answer: "87361942", numericAnswer: { format: "integer", unit: "PRIVATE_UNIT" },
  },
  {
    ...base, id: "choice", session: "am", qNumber: 3, category: "分類甲", officialQuestionLabel: "第3問",
    type: "multiple-choice", question: "短い問題文。", answer: "ヌ",
    choices: { ア: "PRIVATE_FIRST", ヌ: "PRIVATE_SECOND" },
    choiceExplanations: { ア: "PRIVATE_REASON_A", ヌ: "PRIVATE_REASON_B" },
  },
  {
    ...base, id: "pending", session: "pm", qNumber: 4, category: "分類丁",
    type: "descriptive", question: boundary + "㊙", answer: "PRIVATE_PENDING", explanation: "",
    explanationSections: undefined,
  },
];

const choiceHref = "/quiz?mode=year&exam=ap&year=2024&season=spring&session=am&question=choice&order=1&returnTo=%2Fap%2F2024-spring";
const numericHref = "/quiz?mode=year&exam=ap&year=2024&season=spring&session=am&question=number&order=1&returnTo=%2Fap%2F2024-spring";
// この2問の通常URLは高度試験共通の代表問題へ転送される。年度一覧ではAPの出題位置を保つ。
const choiceExplanation = "/q/ap/2024-spring/am/q3?paper=1";
const numericExplanation = "/q/ap/2024-spring/am/q12?paper=1";
const writtenExplanation = "/q/ap/2024-spring/pm/q3";
const pendingHref = "/q/ap/2024-spring/pm/q4";
// 選択式の正答と141文字目も、一覧に現れない文字で識別する。
const privateValues = /PRIVATE_|87361942|ヌ|㊙/;

async function renderEdition() {
  const list = vi.mocked(QuestionListWithFilter);
  list.mockClear();
  const page = await ExamYearSeasonPage({ params: Promise.resolve({ exam: "ap", yearSeason: "2024-spring" }) });
  const html = renderToStaticMarkup(page);
  // HTML に描画されない値も含めて、クライアントコンポーネントに渡った props を検査する。
  expect(list).toHaveBeenCalledTimes(1);
  return { props: list.mock.calls[0][0], html };
}

describe("試験回一覧の配信項目", () => {
  it("区分ごとに一覧用の項目だけを渡し、140文字を超える本文だけを省略する", async () => {
    const { props } = await renderEdition();
    expect(JSON.stringify(props)).not.toMatch(privateValues);
    expect(props).toStrictEqual({
      exam: "ap",
      showSectionNavigation: false,
      groups: [
        {
          id: "session-am", session: "am", label: "午前",
          items: [
            {
              id: "choice", qNumber: 3, questionLabel: "第3問", category: "分類甲",
              isCalculation: false, isPlaceholder: false, questionPreview: "短い問題文。",
              href: choiceHref, explanationHref: choiceExplanation,
            },
            {
              id: "number", qNumber: 12, questionLabel: undefined, category: "分類乙",
              isCalculation: true, isPlaceholder: false, questionPreview: preview + "…",
              href: numericHref, explanationHref: numericExplanation,
            },
          ],
        },
        {
          id: "session-pm", session: "pm", label: "午後",
          items: [
            {
              id: "written", qNumber: 3, questionLabel: undefined, category: "分類丙",
              isCalculation: false, isPlaceholder: false, questionPreview: boundary,
              href: writtenExplanation, explanationHref: writtenExplanation,
            },
            {
              id: "pending", qNumber: 4, questionLabel: undefined, category: "分類丁",
              isCalculation: false, isPlaceholder: true, questionPreview: boundary + "…",
              href: pendingHref, explanationHref: undefined,
            },
          ],
        },
      ],
    });
  });

  it("一覧の構造化データと各問の演習・解説リンクを保つ", async () => {
    const { html } = await renderEdition();
    expect(html).not.toMatch(privateValues);
    const doc = new DOMParser().parseFromString(html, "text/html");
    const scripts = doc.querySelectorAll('script[type="application/ld+json"]');
    const url = `${SITE_BASE_URL}/ap/2024-spring`;
    expect(Array.from(scripts, script => JSON.parse(script.textContent!))).toStrictEqual([{
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "CollectionPage", name: "令和6年度 春期 応用情報技術者（AP） 過去問一覧", url, inLanguage: "ja" },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "ホーム", item: SITE_BASE_URL },
            { "@type": "ListItem", position: 2, name: "応用情報技術者（AP）", item: `${SITE_BASE_URL}/ap` },
            { "@type": "ListItem", position: 3, name: "令和6年度 春期", item: url },
          ],
        },
      ],
    }]);
    const hrefs = (selector: string) => Array.from(doc.querySelectorAll(selector), a => a.getAttribute("href"));
    expect(hrefs('a[aria-label$="を解く"]')).toStrictEqual([choiceHref, numericHref, writtenExplanation, pendingHref]);
    expect(hrefs("details a")).toStrictEqual([choiceExplanation, numericExplanation, writtenExplanation]);
  });
});
