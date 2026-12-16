import { it, expect } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import QuestionPage from "@/app/q/[exam]/[yearSeason]/[section]/[qnum]/page";
import ExamYearSeasonPage from "@/app/[exam]/[yearSeason]/page";

// 検索結果や保存済みリンクからの #explanation を引き続き受け付ける。
it("sticky header の下に解説アンカーを表示し、次問、原典、関連資料の順に案内する", async () => {
  const page = await QuestionPage({ params: Promise.resolve({ exam: "ap", yearSeason: "2025-autumn", section: "am", qnum: "q12" }) });
  const html = new DOMParser().parseFromString(renderToStaticMarkup(page), "text/html");
  const explanation = html.querySelector<HTMLElement>("#explanation")!;
  const source = html.querySelector("#question-source")!;
  const navigation = explanation.nextElementSibling;
  expect(navigation?.getAttribute("aria-label")).toBe("解説のあとに学ぶ");
  const next = [...navigation!.querySelectorAll("a")].find(link => link.textContent === "次の問題へ")!;
  expect(explanation.classList.contains("scroll-mt-20")).toBe(true);
  expect(explanation.style.scrollMarginTop).toBe("");
  expect(explanation.querySelector("summary")).toBeNull();
  expect(explanation.compareDocumentPosition(source) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  expect(source.querySelector(':scope > a[href*=".pdf"]')?.textContent).toContain("公式問題PDF");
  const sourceDetails = source.querySelector("details")!;
  expect(sourceDetails.open).toBe(false);
  expect(sourceDetails.querySelector('a[href*=".pdf"]')?.textContent).toContain("公式正答PDF");
  expect(next.compareDocumentPosition(source) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  expect(next.getAttribute("href")).toBe("/q/ap/2025-autumn/am/q13");
  const related = [...html.querySelectorAll("details")].find((element) => element.querySelector("summary")?.textContent === "関連資料（似た問題・分野・学習ガイド）")!;
  expect(source.compareDocumentPosition(related) & Node.DOCUMENT_POSITION_FOLLOWING).toBeTruthy();
  expect(related.open).toBe(false);
  expect(related.querySelector('a[href^="/q/"]')).not.toBeNull();
  expect(related.querySelector('a[href^="/blog/"]')).not.toBeNull();
});

it("年度一覧のHTMLに問指定の演習と閉じた独立解説URLを含める", async () => {
  const page = await ExamYearSeasonPage({ params: Promise.resolve({ exam: "ap", yearSeason: "2025-autumn" }) });
  const html = new DOMParser().parseFromString(renderToStaticMarkup(page), "text/html");
  // 問題行にも同じURLの解説リンクがあるため、折りたたみ内のリンクを検証する。
  const link = html.querySelector('details a[href="/q/ap/2025-autumn/am/q12"]')!;
  expect(link.closest("details")?.open).toBe(false);
  expect(link.closest("details")?.querySelector("summary")?.textContent).toBe("問題別の解説");
  expect(html.querySelectorAll('a[aria-label="問12を解く"]')).toHaveLength(1);
  expect(html.querySelector('a[aria-label="問12を解く"]')?.getAttribute("href")).toContain("question=");
});
