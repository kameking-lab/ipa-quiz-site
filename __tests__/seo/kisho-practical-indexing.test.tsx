import { fireEvent, render } from "@testing-library/react";
import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import KishoPage, { metadata as hubMetadata } from "@/app/kisho/page";
import { KishoStudyReader } from "@/components/kisho/KishoStudyReader";
import { generateMetadata, generateStaticParams } from "@/app/kisho/study/[id]/page";
import { GET as examsSitemap } from "@/app/sitemap/exams.xml/route";
import { KISHO_STUDY_QUESTIONS } from "@/lib/kisho-study";
import { KISHO_STUDY_DRAFT_KEY } from "@/lib/kisho-study-drafts";
import * as analytics from "@/lib/posthog";
import { SITE_BASE_URL } from "@/lib/seo/config";

vi.mock("@/components/exam/NextExamSchedule", () => ({ NextExamSchedule: () => null }));

const practical = KISHO_STUDY_QUESTIONS.filter(({ raw, source }) =>
  (source.round === 65 || source.round === 66) && raw.type === "descriptive",
);
const paths = practical.map(({ raw }) => `/kisho/study/${raw.id}`);

async function advertisedStudyPaths() {
  const xml = await (await examsSitemap()).text();
  return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)]
    .map(([, url]) => url.replace(SITE_BASE_URL, ""))
    .filter(path => path.startsWith("/kisho/study/"));
}

describe("気象予報士 第65・66回実技の検索対象", () => {
  beforeEach(() => vi.stubEnv("WEB_STRICT_CONTENT_GATE", "false"));
  afterEach(() => vi.unstubAllEnvs());

  it("実技18問の実在するURLを試験サイトマップに一度ずつ掲載する", async () => {
    expect(paths).toHaveLength(18);
    expect(new Set(paths).size).toBe(18);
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
    expect(titles.size).toBe(19);
    expect(descriptions.size).toBe(19);
  });

  it("資格トップの回別・科目別一覧で全18問に直接リンクする", () => {
    const doc = new DOMParser().parseFromString(renderToStaticMarkup(<KishoPage />), "text/html");
    for (const { raw, source } of practical) {
      const section = doc.getElementById(`round-${source.round}-${raw.session}`);
      const link = section?.querySelector(`a[href="/kisho/study/${raw.id}"]`);
      expect(link?.textContent).toBe(`問${raw.qNumber}`);
    }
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

  it("厳格コンテンツゲートではサイトマップと実技専用メタデータを出さない", async () => {
    vi.stubEnv("WEB_STRICT_CONTENT_GATE", "true");
    expect(await advertisedStudyPaths()).toEqual([]);
    expect(await generateMetadata({ params: Promise.resolve({ id: "kisho-65-pm1-q05" }) })).toEqual({});
  });
});
