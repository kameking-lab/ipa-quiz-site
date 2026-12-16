import { fireEvent, render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import KishoPage, { metadata as hubMetadata } from "@/app/kisho/page";
import QualificationsPage from "@/app/qualifications/page";
import YearModePage from "@/app/modes/year/page";
import { KishoStudyReader } from "@/components/kisho/KishoStudyReader";
import { generateMetadata, generateStaticParams } from "@/app/kisho/study/[id]/page";
import { GET as examsSitemap } from "@/app/sitemap/exams.xml/route";
import { GET as search } from "@/app/api/search/questions/route";
import { KISHO_STUDY_QUESTIONS } from "@/lib/kisho-study";
import { KISHO_STUDY_DRAFT_KEY } from "@/lib/kisho-study-drafts";
import * as analytics from "@/lib/posthog";
import { SITE_BASE_URL } from "@/lib/seo/config";
import { examMetaDescription, getQuestionsByExamStrict } from "@/lib/seo/exam-meta";
import { getHomeDirectory } from "@/lib/home/home-directory";
import { getSitemapQuestions } from "@/lib/seo/sitemap-pagination";
import { questionPagePath } from "@/lib/seo/question-url";

vi.mock("@/components/exam/NextExamSchedule", () => ({ NextExamSchedule: () => null }));

const practical = KISHO_STUDY_QUESTIONS.filter(({ raw }) => raw.type === "descriptive");
const paths = practical.map(({ raw }) => `/kisho/study/${raw.id}`);
const archivePractical = getQuestionsByExamStrict("kisho").filter(q => q.type === "descriptive");

async function advertisedStudyPaths() {
  const xml = await (await examsSitemap()).text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map(([, url]) => url.replace(SITE_BASE_URL, ""))
    .filter(path => path.startsWith("/kisho/study/"));
}

describe("気象予報士の公開実技の検索対象", () => {
  beforeEach(() => vi.stubEnv("WEB_STRICT_CONTENT_GATE", "false"));
  afterEach(() => vi.unstubAllEnvs());

  it("第60〜66回の実技58問を試験サイトマップに一度ずつ掲載する", async () => {
    expect(new Set(practical.map(({ source }) => source.round))).toEqual(new Set([60, 61, 62, 63, 64, 65, 66]));
    expect(paths).toHaveLength(58);
    expect(new Set(paths).size).toBe(paths.length);
    expect((await advertisedStudyPaths()).sort()).toEqual([...paths].sort());
    expect(generateStaticParams()).toEqual(expect.arrayContaining(practical.map(({ raw }) => ({ id: raw.id }))));
  });

  it("各設問の自己canonicalと固有のtitle・descriptionを返し、noindexを指定しない", async () => {
    const titles = new Set([hubMetadata.title]);
    const descriptions = new Set([hubMetadata.description]);
    for (const { raw, source } of practical) {
      const metadata = await generateMetadata({ params: Promise.resolve({ id: raw.id }) });
      const path = `/kisho/study/${raw.id}`;
      const label = `気象予報士 第${source.round}回 実技${raw.session === "pm1" ? 1 : 2} 問${raw.qNumber}`;
      expect(metadata.alternates?.canonical).toBe(path);
      expect(metadata.openGraph?.url).toBe(path);
      expect(metadata.title).toEqual(expect.stringContaining(label));
      expect(metadata.description).toEqual(expect.stringContaining(label));
      expect(metadata.description).toContain("公式解答例");
      if (typeof metadata.robots === "string") {
        expect(metadata.robots).not.toMatch(/\b(?:noindex|none)\b/i);
      } else {
        expect(metadata.robots?.index).not.toBe(false);
        expect(metadata.robots?.googleBot ?? {}).not.toMatchObject({ index: false });
      }
      titles.add(String(metadata.title));
      descriptions.add(String(metadata.description));
    }
    expect(titles.size).toBe(paths.length + 1);
    expect(descriptions.size).toBe(paths.length + 1);
  });

  it("資格トップの回別・科目別一覧で全58問に直接リンクする", () => {
    const doc = new DOMParser().parseFromString(renderToStaticMarkup(<KishoPage />), "text/html");
    expect(doc.querySelectorAll('nav[aria-label="実技の過去問"] a')).toHaveLength(9);
    expect(hubMetadata.description).toContain("実技73問");
    for (const { raw, source } of practical) {
      const section = doc.getElementById(`round-${source.round}-${raw.session}`);
      const link = section?.querySelector(`a[href="/kisho/study/${raw.id}"]`);
      expect(link?.textContent).toBe(`問${raw.qNumber}`);
    }
  });

  it.each(["pm1", "pm2"])("サイト内検索から全公開実技 %s の問題を開ける", async (session) => {
    const response = await search(new Request(`http://test/api/search/questions?exam=kisho&session=${session}&limit=60`));
    expect(response.status).toBe(200);
    const { hits } = await response.json();
    const expected = practical.filter(({ raw }) => raw.session === session)
      .map(({ raw }) => `/kisho/study/${raw.id}`).sort();
    expect(hits.flatMap((hit: { href?: string }) => hit.href ? [hit.href] : []).sort()).toEqual(expected);
    expect(hits.map((hit: { id: string }) => hit.id).sort()).toEqual([
      ...practical.filter(({ raw }) => raw.session === session).map(({ raw }) => raw.id),
      ...archivePractical.filter(q => q.session === session).map(q => q.id),
    ].sort());
  });

  it("資格トップで補充済みの回をすべて表示する", () => {
    const doc = new DOMParser().parseFromString(renderToStaticMarkup(<KishoPage />), "text/html");
    const links = [...doc.querySelectorAll('nav[aria-label="年度・回ごとの過去問"] a')];
    const expected = new Set(getQuestionsByExamStrict("kisho").map(q => `/kisho/${q.year}-${q.season}`));
    expect(links.map(link => link.getAttribute("href")).sort()).toEqual([...expected].sort());
    expect(doc.querySelector('nav[aria-label="年度・回ごとの過去問"] a[href="/kisho/2025-first"]')?.textContent)
      .toBe("第64回（2025年8月実施）");
    expect(doc.querySelector("h1 + p")?.textContent).toContain("年度分を収録");
    expect(hubMetadata.description).toContain("年度分収録");
  });

  it("資格一覧と年度別の入口にも全公開実技を反映する", async () => {
    const academicCount = getQuestionsByExamStrict("kisho").filter(q => q.type === "multiple-choice").length;
    const practicalCount = practical.length + archivePractical.length;
    const expected = `学科${academicCount}問・実技${practicalCount}問`;
    const card = getHomeDirectory().flatMap(domain => [...domain.featured, ...domain.compact]).find(item => item.key === "kisho");
    expect(card).toMatchObject({ href: "/kisho", questionCount: academicCount + practicalCount, extra: expected });
    const doc = new DOMParser().parseFromString(renderToStaticMarkup(<QualificationsPage />), "text/html");
    const qualification = [...doc.querySelectorAll("#qualification-coverage article")].find(item => item.querySelector("h2")?.textContent === "気象予報士");
    expect(qualification?.textContent).toContain(expected);
    expect(examMetaDescription("kisho", academicCount, "year")).toContain(expected.replace("・", "と"));
    const yearMode = await YearModePage({ searchParams: Promise.resolve({ exam: "kisho" }) });
    const yearDoc = new DOMParser().parseFromString(renderToStaticMarkup(yearMode), "text/html");
    const practicalLinks = [...yearDoc.querySelectorAll('a[href^="/kisho#round-"]')].map(link => link.getAttribute("href"));
    expect(practicalLinks.sort()).toEqual([...new Set(practical.map(({ source }) => `/kisho#round-${source.round}`))].sort());
    const archives = ["/kisho/2022-first#session-pm1", "/kisho/2022-second#session-pm1"];
    const hub = new DOMParser().parseFromString(renderToStaticMarkup(<KishoPage />), "text/html");
    for (const path of archives) {
      expect(hub.querySelector(`nav[aria-label="実技の過去問"] a[href="${path}"]`)).not.toBeNull();
      expect(yearDoc.querySelector(`a[href="${path}"]`)).not.toBeNull();
    }
    const sitemapQuestions = new Set(getSitemapQuestions().filter(q => q.exam === "kisho").map(questionPagePath));
    expect(archivePractical).toHaveLength(15);
    expect(archivePractical.map(questionPagePath).filter(path => !sitemapQuestions.has(path))).toEqual([]);
  });

  it("資格トップの実技リンクのクリックを既存イベントで計測する", () => {
    const capture = vi.spyOn(analytics, "posthogCapture").mockImplementation(() => {});
    try {
      const view = render(<KishoPage />);
      const path = "/kisho/study/kisho-65-pm1-q05";
      const link = view.container.querySelector<HTMLAnchorElement>(`a[href="${path}"]`)!;
      link.addEventListener("click", event => event.preventDefault());
      fireEvent.click(link);
      expect(capture).toHaveBeenCalledExactlyOnceWith("question_discovery_link_clicked", {
        variant: "qualification_top",
        destination: path,
      });
    } finally {
      capture.mockRestore();
    }
  });

  it("第65・66回の内訳と全収録の件数を表示し、設問リンクからの移動で下書きを保つ", () => {
    const capture = vi.spyOn(analytics, "posthogCapture").mockImplementation(() => {});
    localStorage.removeItem(KISHO_STUDY_DRAFT_KEY);
    const q5 = "kisho-65-pm1-q05";
    const q6 = "kisho-65-pm1-q06";
    try {
      const view = render(<KishoStudyReader initialQuestionId={q5} />);
      const answers = KISHO_STUDY_QUESTIONS.reduce((total, { fields }) => total + fields.length, 0);
      expect(view.getByText(new RegExp(`学科60問・実技18問。全収録は118原問、実技${answers}回答欄`))).toBeInTheDocument();
      fireEvent.change(view.getAllByRole("textbox")[0], { target: { value: "試答" } });
      fireEvent.click(view.getAllByRole("checkbox")[0]);
      const next = view.getByRole("link", { name: "次の問" });
      expect(next).toHaveAttribute("href", `/kisho/study/${q6}`);
      next.addEventListener("click", event => event.preventDefault());
      fireEvent.click(next);
      expect(capture).toHaveBeenCalledWith("question_discovery_link_clicked", {
        variant: "kisho_study", destination: `/kisho/study/${q6}`,
      });
      view.rerender(<KishoStudyReader key={q6} initialQuestionId={q6} />);
      expect(view.getByRole("region", { name: "選択中の原問" })).toHaveAttribute("data-question-id", q6);
      expect(view.getByRole("link", { name: "前の問" })).toHaveAttribute("href", `/kisho/study/${q5}`);
      view.rerender(<KishoStudyReader key={q5} initialQuestionId={q5} />);
      expect(view.getAllByRole("textbox")[0]).toHaveValue("試答");
      expect(view.getAllByRole("checkbox")[0]).toBeChecked();
    } finally {
      localStorage.removeItem(KISHO_STUDY_DRAFT_KEY);
      capture.mockRestore();
    }
  });

  it("厳格コンテンツゲートでは実技を索引に含めない", async () => {
    vi.stubEnv("WEB_STRICT_CONTENT_GATE", "true");
    expect(await advertisedStudyPaths()).toEqual([]);
    expect(await generateMetadata({ params: Promise.resolve({ id: "kisho-65-pm1-q05" }) })).toEqual({});
    const response = await search(new Request("http://test/api/search/questions?exam=kisho&year=2023&season=first&session=pm1"));
    expect(response.status).toBe(200);
    expect(await response.json()).toMatchObject({ total: 0, hits: [] });
  });
});
