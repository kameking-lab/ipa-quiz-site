import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ContentPage } from "@/mobile/server/ContentPage";
import { firstVideo, secondVideo } from "./fixtures";
import { jsonLdTypes, pages } from "./pages";

vi.mock("@/data/youtube/videos.json", async () => {
  const { firstVideo, secondVideo } = await import("./fixtures");
  return { default: [firstVideo, secondVideo] };
});
vi.mock("@/data/youtube/listening-videos.json", () => ({ default: { featured: {}, published: [] } }));

vi.mock("@/components/quiz/QuizPlayer", () => ({ QuizPlayer: () => <p>問題本文</p> }));

beforeEach(() => {
  vi.stubEnv("WEB_STRICT_CONTENT_GATE", "");
  vi.spyOn(navigator, "userAgent", "get").mockReturnValue("Googlebot");
});
afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

describe("YouTube videos on public pages", () => {
  it("shows the matching video with the explanation and creates a timed iframe on click", async () => {
    const { container } = render(await pages.question());
    const explanation = screen.getByRole("region", { name: "解説" });
    const heading = screen.getByRole("heading", { name: "この問題の動画解説（問2 から再生）" });
    expect(explanation.compareDocumentPosition(heading)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    expect(screen.getByRole("link", { name: "YouTubeで見る" })).toHaveAttribute(
      "href", "https://www.youtube.com/watch?v=TestVideo01&t=73s",
    );
    expect(jsonLdTypes(container)).toEqual(expect.arrayContaining(["BreadcrumbList", "VideoObject"]));
    expect(container.querySelector("iframe")).toBeNull();
    const play = screen.getByRole("button", { name: `${firstVideo.title}を再生` });
    expect(play.querySelector("img[src^='https://i.ytimg.com/']")).toHaveAttribute("loading", "lazy");
    fireEvent.click(play);
    expect(screen.getByTitle(firstVideo.title)).toHaveAttribute(
      "src", "https://www.youtube-nocookie.com/embed/TestVideo01?autoplay=1&playsinline=1&start=73",
    );
  });

  it("keeps the external timestamped link available and does not activate the iframe in Capacitor", async () => {
    vi.stubGlobal("Capacitor", { isNativePlatform: () => true });
    const { container } = render(await pages.question());
    const link = screen.getByRole("link", { name: "YouTubeで見る" });
    expect(link).toHaveAttribute("href", "https://www.youtube.com/watch?v=TestVideo01&t=73s");
    const play = screen.getByRole("button", { name: `${firstVideo.title}を再生` });
    expect(play.closest(".native-app-hidden")).toBeInTheDocument();
    fireEvent.click(play);
    expect(container.querySelector("iframe")).toBeNull();
  });

  it("reveals the video only after access is granted in the strict question reader", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => Response.json({ question: { id: "ap-2025a-am-q2", exam: "ap" } })));
    const path = "/q/ap/2025-autumn/am/q2";
    const { container } = render(await ContentPage({ path }));
    expect(screen.getByRole("status")).toHaveTextContent("利用枠を確認しています");
    expect(jsonLdTypes(container)).not.toContain("VideoObject");
    expect(await screen.findByRole("heading", { name: "この問題の動画解説（問2 から再生）" })).toBeInTheDocument();
    expect(jsonLdTypes(container)).toContain("VideoObject");
  });

  it.each([
    ["year", [firstVideo.title, secondVideo.title]],
    ["qualification", [secondVideo.title, firstVideo.title]],
  ] as const)("shows the video list in the correct order on the %s page", async (route, titles) => {
    const { container } = render(await pages[route]());
    const section = screen.getByRole("region", { name: "動画解説" });
    expect(within(section).getAllByRole("listitem").map((item) => item.querySelector("p")?.textContent)).toEqual(titles);
    expect(jsonLdTypes(container)).toEqual(expect.arrayContaining(["BreadcrumbList", "VideoObject"]));
    expect(jsonLdTypes(container).filter((type) => type === "VideoObject")).toHaveLength(2);
    expect(section.querySelector("iframe")).toBeNull();
  });
});
