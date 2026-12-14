import { isValidElement, type ReactNode } from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { expect, it } from "vitest";
import HtmlSitemapPage from "@/app/sitemap/page";
import YearPage from "@/app/[exam]/[yearSeason]/page";
import { getIndexableQuestions } from "@/lib/seo/sitemap-pagination";
import { matchingDenken3OriginalPath } from "@/lib/denken3/native";
import redirects from "@/lib/seo/question-redirects.generated.json";
import { questionPagePath } from "@/lib/seo/question-url";
import { orderQuestionChunks } from "@/lib/seo/question-sitemap-chunks";

function findArchive(node: ReactNode): ReactNode {
  if (Array.isArray(node)) return node.map(findArchive).find(Boolean);
  if (!isValidElement<{ children?: ReactNode }>(node)) return null;
  if (node.type === "details" && Array.isArray(node.props.children) &&
    node.props.children.some(child => isValidElement<{ children?: ReactNode }>(child) && child.type === "summary" && child.props.children === "問題別の解説")) return node;
  return findArchive(node.props.children);
}

const hrefs = (html: string) => new Set([...html.matchAll(/<a\b[^>]*? href="([^"]+)"/g)].map(match => match[1]));

it("links to every published question via the HTML sitemap and its year archive", async () => {
  const directory = hrefs(renderToStaticMarkup(<HtmlSitemapPage />));
  const years = new Map<string, string[]>();
  for (const q of getIndexableQuestions()) {
    const archive = `/${q.exam}/${q.year}-${q.season}`;
    const questions = years.get(archive) ?? [];
    const path = questionPagePath(q);
    questions.push(matchingDenken3OriginalPath(q, { requireSameId: true }) ?? (Object.hasOwn(redirects, path) ? path + "?paper=1" : path));
    years.set(archive, questions);
  }
  expect(years.size).toBeGreaterThan(100);
  const missing: string[] = [];
  for (const [archive, questions] of years) {
    if (!directory.has(archive)) missing.push(archive);
    const [, exam, yearSeason] = archive.split("/");
    const page = await YearPage({ params: Promise.resolve({ exam, yearSeason }) });
    const links = hrefs(renderToStaticMarkup(findArchive(page)));
    missing.push(...questions.filter(q => !links.has(q)));
  }
  expect(missing).toEqual([]);
});

it("orders chunks by missing pages, then content changes and impressions", () => {
  const chunk = (exam: string, latest: string) => ({ id: exam + "-1.xml", exam, latest, entries: [] });
  const chunks = [chunk("fe", "2026-10-01"), chunk("ip", "2026-10-01"), chunk("ap", "2026-11-10"), chunk("sc", "2026-09-01")];
  expect(orderQuestionChunks([chunk("ip", "2026-11-01"), chunk("kanken-2", "2026-10-01")], {})[0].exam).toBe("kanken-2");
  expect(orderQuestionChunks(chunks, { sc: { notIndexed: 1 }, ip: { impressions: 1 } }).map(c => c.exam)).toEqual(["sc", "ap", "ip", "fe"]);
});
