import { createHash } from "node:crypto";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { CHUSHO_SECONDARY_CASES, CHUSHO_SECONDARY_QUESTIONS, CHUSHO_SECONDARY_ORIGINAL_COUNT, CHUSHO_SECONDARY_SOLUTION_COUNT, chushoSitemapPaths, getChushoQuestion, INDEPENDENT_EXAMPLE_NOTICE } from "@/lib/chusho-secondary/data";
import { getHomeDirectory } from "@/lib/home/home-directory";
import { renderExamsSitemapXml } from "@/lib/seo/sitemap-xml";
import Page, { metadata } from "@/app/chusho-secondary/page";
import QualificationsPage, { metadata as qualificationsMetadata } from "@/app/qualifications/page";

describe("SME consultant secondary source and example contract", () => {
  it("covers three complete years with 100-point cases and no repeated original", () => {
    expect(CHUSHO_SECONDARY_CASES.map(p => `${p.year}:${p.case}:${p.questions.length}`)).toEqual([
      "2025:case1:4", "2025:case2:4", "2025:case3:4", "2025:case4:4",
      "2024:case1:4", "2024:case2:4", "2024:case3:5", "2024:case4:4",
      "2023:case1:4", "2023:case2:4", "2023:case3:5", "2023:case4:4",
    ]);
    expect(CHUSHO_SECONDARY_ORIGINAL_COUNT).toBe(50);
    expect(CHUSHO_SECONDARY_SOLUTION_COUNT).toBe(88);
    for (const p of CHUSHO_SECONDARY_CASES) expect(p.questions.reduce((sum,q) => sum+q.points,0)).toBe(100);
    expect(new Set(CHUSHO_SECONDARY_QUESTIONS.map(q => q.id)).size).toBe(50);
    expect(getChushoQuestion(2026,"case1",1)).toBeUndefined();
    expect(getChushoQuestion(2025,"case3",5)).toBeUndefined();
  });
  it("preserves source hashes and rendered diagram/table pages", () => {
    let pages = 0;
    for (const p of CHUSHO_SECONDARY_CASES) {
      expect(p.sourcePdfUrl).toMatch(/jf-cmca.jp/);
      expect(p.sourceIntentUrl).toMatch(/2ji_shushi/);
      expect(p.context.length).toBeGreaterThan(1000);
      for (const page of p.sourcePages) {
        const bytes = readFileSync(join(process.cwd(), "public", page.url));
        expect(createHash("sha256").update(bytes).digest("hex")).toBe(page.sha256);
        pages += 1;
      }
    }
    expect(pages).toBe(62);
  });
  it("keeps every answer within its stated limit and only editorial provenance", () => {
    for (const q of CHUSHO_SECONDARY_QUESTIONS) {
      expect(q.solutionProvenance).toBe("independent-editorial-example");
      expect(q.questionText).toMatch(/第[１-５]問/);
      expect(q.intentSummary.length).toBeGreaterThan(10);
      for (const s of q.solutions) {
        if (s.maxChars) expect(Array.from(s.example).length).toBeLessThanOrEqual(s.maxChars);
        expect(s.reasoning.length).toBeGreaterThanOrEqual(40);
        expect(s.checkpoints.length).toBeGreaterThanOrEqual(2);
      }
    }
    expect(INDEPENDENT_EXAMPLE_NOTICE).toContain("公式の模範解答や採点基準ではありません");
  });
  it("indexes all 63 paths and gives the native exam a working homepage link", () => {
    const paths=chushoSitemapPaths();
    expect(paths).toHaveLength(63);
    expect(new Set(paths).size).toBe(63);
    const sitemap=renderExamsSitemapXml();
    for (const path of paths) expect(sitemap).toContain(path);
    expect(getHomeDirectory().flatMap(d=>[...d.featured,...d.compact]).find(p=>p.key==="chusho-secondary")).toMatchObject({href:"/chusho-secondary",questionCount:50});
    const html=renderToStaticMarkup(<Page />);
    expect(html).toContain("独自解答例");
    expect(html).toContain("公式の模範解答や採点基準ではありません");
  });
  it("links all published cases from the qualification hub, including the four 2023 cases", () => {
    const doc = new DOMParser().parseFromString(renderToStaticMarkup(<Page />), "text/html");
    const links = (year: number) => [...doc.querySelectorAll(`section[aria-labelledby="year-${year}"] a`)]
      .map(link => link.getAttribute("href"));
    expect(links(2023)).toEqual([1, 2, 3, 4].map(number => `/chusho-secondary/2023/case${number}`));
    expect([2023, 2024, 2025].flatMap(links)).toHaveLength(12);
    expect(doc.querySelector("h1 + p")?.textContent).toBe("2023〜2025年度の3年度分を収録");
    expect(metadata.description).toContain("全12事例・50原問");
  });
  it("distinguishes editorial secondary examples from official answer material in the qualification directory", () => {
    const html = renderToStaticMarkup(<QualificationsPage />);
    const document = new DOMParser().parseFromString(html, "text/html");
    const coverage = document.querySelector("#qualification-coverage");
    const articles = Array.from(coverage?.querySelectorAll("article") ?? []);
    const secondary = articles.find(article => article.querySelector("h2")?.textContent === "中小企業診断士二次");
    expect(secondary).toBeDefined();
    const sourceLink = secondary?.querySelector('a[target="_blank"]');
    expect(sourceLink?.getAttribute("href")).toBe("https://www.jf-cmca.jp/contents/010_c_/shikenmondai.html");
    expect(sourceLink?.textContent).toBe("公式問題");
    expect(document.body.textContent).toContain("中小企業診断士二次の解答例は当サイトの独自作成");
    expect(qualificationsMetadata.description).toContain("独自解答例");
    const multipleChoice = articles.find(article => article.querySelector("h2")?.textContent === "FP3級");
    expect(multipleChoice?.querySelector('a[target="_blank"]')?.textContent).toBe("公式問題・正答");
  });
  it("retains explicit year-end cash flow and separates sunk cost decisions", () => {
    const q25=getChushoQuestion(2025,"case4",3)!;
    expect(q25.solutions[2]!.example).toContain("13,868,220");
    const q24=getChushoQuestion(2024,"case4",3)!;
    expect(q24.solutions[2]!.reasoning).toContain("埋没");
    expect(q24.solutions[2]!.example).toContain("ある");
    expect(q24.solutions[2]!.example).not.toContain("マイナス");
  });
});
