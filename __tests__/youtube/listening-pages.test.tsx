import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import LibraryExamPage from "@/app/e-learning/exams/[id]/page";
import QualificationHubPage from "@/app/e-learning/exams/qualifications/[slug]/page";
import * as contentPolicy from "@/lib/billing/content-policy";
import { listExamListeningVideos, listLibraryPaperListeningVideos } from "@/lib/youtube/catalog";
import { ContentPage } from "@/mobile/server/ContentPage";
import { jsonLdTypes, pages } from "./pages";

vi.mock("@/data/youtube/videos.json", () => ({ default: [] }));
vi.mock("@/data/youtube/listening-videos.json", () => {
  const video = {
    youtubeId: "TestVideo05", examCode: "ap", year: 2025, periodCode: "autumn", sessionCode: "all",
    title: "応用情報 2025年度 秋期 聞き流し", channelHandle: "@test", publishedAt: "2026-12-01T10:00:00+09:00",
  };
  return { default: { featured: {}, published: [
    video,
    { ...video, youtubeId: "TestVideo06", year: 2024, title: "応用情報 2024年度 秋期 聞き流し" },
    { ...video, youtubeId: "TestVideo07", examCode: "sg", title: "別の資格の聞き流し" },
    {
      ...video, youtubeId: "TestVideo08", examCode: "sagyo-kankyo-sokuteishi", libraryPaperId: "emkohyo-EM20261808",
      year: 2026, periodCode: "august", sessionCode: "gakka", title: "作業環境測定士 金属類 2026年8月 聞き流し",
    },
  ] } };
});

it("looks up a library video for its qualification and exact paper only", () => {
  const videos = listExamListeningVideos("sagyo-kankyo-sokuteishi");
  expect(videos.map(({ youtubeId }) => youtubeId)).toEqual(["TestVideo08"]);
  expect(listLibraryPaperListeningVideos("emkohyo-EM20261808")).toEqual(videos);
  expect(listLibraryPaperListeningVideos("emkohyo-EM20261807")).toEqual([]);
});

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
});

it.each([
  { subject: "労働衛生一般", year: "2026", visible: false },
  { subject: "金属類", year: "2025", visible: false },
  { subject: "金属類", year: "2026", visible: true },
])("only shows the selected library video and JSON-LD for $subject $year", async ({ subject, year, visible }) => {
  const { container } = render(await QualificationHubPage({
    params: Promise.resolve({ slug: "sagyo-kankyo-sokuteishi" }),
    searchParams: Promise.resolve({ subject, year }),
  }));
  expect(screen.queryAllByRole("region", { name: "動画解説" })).toHaveLength(visible ? 1 : 0);
  expect(jsonLdTypes(container).filter((type) => type === "VideoObject")).toHaveLength(visible ? 1 : 0);
  expect(container.innerHTML.includes("TestVideo08")).toBe(visible);
});

it.each([
  { id: "emkohyo-EM20261808", visible: true, strict: false },
  { id: "emkohyo-EM20251808", visible: false, strict: false },
  { id: "emkohyo-EM20261808", visible: true, strict: true },
  { id: "emkohyo-EM20251808", visible: false, strict: true },
])("only shows the library video and JSON-LD on its exact edition $id (strict=$strict)", async ({ id, visible, strict }) => {
  vi.spyOn(contentPolicy, "strictContentGateEnabled").mockReturnValue(strict);
  const page = await LibraryExamPage({
    params: Promise.resolve({ id }),
    searchParams: Promise.resolve({ view: "summary" }),
  });
  if (strict) expect(page.type).toBe(ContentPage);
  const { container } = render(strict ? await ContentPage(page.props) : page);
  expect(screen.queryAllByRole("region", { name: "動画解説" })).toHaveLength(visible ? 1 : 0);
  expect(jsonLdTypes(container).filter((type) => type === "VideoObject")).toHaveLength(visible ? 1 : 0);
});

it.each([
  ["year", ["応用情報 2025年度 秋期 聞き流し"]],
  ["qualification", ["応用情報 2025年度 秋期 聞き流し", "応用情報 2024年度 秋期 聞き流し"]],
] as const)("shows matching listening videos with a fixed lazy poster on the %s page", async (route, titles) => {
  const { container } = render(await pages[route]());
  const section = screen.getByRole("region", { name: "動画解説" });
  expect(within(section).getAllByRole("listitem").map((item) => item.querySelector("p")?.textContent)).toEqual(titles);
  expect(jsonLdTypes(container).filter((type) => type === "VideoObject")).toHaveLength(titles.length);
  expect(section.querySelector("iframe")).toBeNull();
  const play = within(section).getByRole("button", { name: `${titles[0]}を再生` });
  const poster = play.querySelector("img");
  expect(poster).toHaveAttribute("src", "https://i.ytimg.com/vi/TestVideo05/mqdefault.jpg");
  expect(poster).toHaveAttribute("loading", "lazy");
  expect(poster).toHaveAttribute("width", "320");
  expect(poster).toHaveAttribute("height", "180");
  fireEvent.click(play);
  expect(section.querySelectorAll("iframe")).toHaveLength(1);
  expect(within(section).getByTitle(titles[0])).toHaveAttribute(
    "src", "https://www.youtube-nocookie.com/embed/TestVideo05?autoplay=1&playsinline=1",
  );
});
