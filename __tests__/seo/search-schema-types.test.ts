import { describe, expect, it } from "vitest";
import { ALL_QUESTIONS } from "@/data/questions";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { questionBreadcrumbItems } from "@/lib/seo/question-jsonld";
import { questionSearchGraph } from "@/lib/seo/search-breadcrumbs";
import { questionPagePath } from "@/lib/seo/question-url";
import { SITE_BASE_URL } from "@/lib/seo/config";
import ExamPage from "@/app/[exam]/page";
import { entryExamName } from "@/lib/seo/exam-entry-copy";
import RecommendedBooksIndexPage from "@/app/recommended-books/page";
import BookPage, { generateStaticParams as bookParams } from "@/app/recommended-books/[exam]/page";
import { JsonLd } from "@/components/seo/JsonLd";
import { Children, isValidElement, type ReactNode } from "react";

function schemas(node: ReactNode): unknown[] {
  if (!isValidElement<{ data?: unknown; children?: ReactNode }>(node)) return [];
  if (node.type === JsonLd) return [node.props.data];
  return Children.toArray(node.props.children).flatMap(schemas);
}

describe("search structured data", () => {
  it.each([
    { exam: "ap", parent: "IPA", path: "/ipa" },
    { exam: "takken", parent: "その他資格", path: "/qualifications" },
  ] as const)("includes $parent in the breadcrumb for $exam", async ({ exam, parent, path }) => {
    const [data] = schemas(await ExamPage({ params: Promise.resolve({ exam }) }));
    const listItem = (position: number, name: string, href: string) => ({
      "@type": "ListItem", position, name, item: SITE_BASE_URL + href,
    });
    expect(data).toMatchObject({
      "@graph": [{
        "@type": "BreadcrumbList",
        itemListElement: [
          listItem(1, "ホーム", "/"),
          listItem(2, parent, path),
          listItem(3, entryExamName(exam), `/${exam}`),
        ],
      }],
    });
  });

  it("emits a named, ordered breadcrumb trail for every published question", () => {
    const failures: string[] = [];
    for (const q of ALL_QUESTIONS) {
      if (!isPracticeReadyQuestion(q)) continue;
      const path = questionPagePath(q);
      const url = SITE_BASE_URL + path;
      const graph = questionSearchGraph(questionBreadcrumbItems(q), url, false)["@graph"];
      const trail = graph[0];
      if (graph.length !== 1 || !("itemListElement" in trail) || !trail.itemListElement ||
          trail.itemListElement.length < 2 || trail.itemListElement.at(-1)?.item !== url ||
          trail.itemListElement.some((item, i) => !item.name || item.position !== i + 1 || !item.item.startsWith("https://"))) failures.push(path);
    }
    expect(failures).toEqual([]);
  });

  it("describes the visible quota boundary without serializing an answer", () => {
    const graph = questionSearchGraph([{ name: "ホーム", href: "/" }, { name: "問題", href: "/q/example" }], SITE_BASE_URL + "/q/example", true);
    expect(graph["@graph"].map(n => n["@type"])).toEqual(["BreadcrumbList", "WebPage"]);
    expect(graph["@graph"][1]).toMatchObject({ isAccessibleForFree: false,
      hasPart: { "@type": "WebPageElement", cssSelector: ".paywalled-question" } });
  });

  it("renders breadcrumbs without Product, Offer or ratings for every book catalogue", async () => {
    expect(schemas(RecommendedBooksIndexPage())).toMatchObject([{ "@graph": [{ "@type": "BreadcrumbList" }] }]);
    for (const params of await bookParams()) {
      const [data] = schemas(await BookPage({ params: Promise.resolve(params) }));
      expect(data).toMatchObject({ "@graph": [{ "@type": "BreadcrumbList" }] });
      expect(JSON.stringify(data)).not.toMatch(/"(Product|Offer|Review|AggregateRating)"/);
    }
  });
});
