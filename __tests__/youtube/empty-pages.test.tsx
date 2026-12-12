import { cleanup, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { jsonLdTypes, pages } from "./pages";

vi.mock("@/data/youtube/videos.json", () => ({ default: [] }));
vi.mock("@/data/youtube/listening-videos.json", () => ({ default: { featured: {}, published: [] } }));

beforeEach(() => {
  vi.stubEnv("WEB_STRICT_CONTENT_GATE", "");
  vi.spyOn(navigator, "userAgent", "get").mockReturnValue("Googlebot");
});
afterEach(() => {
  cleanup();
  vi.unstubAllEnvs();
  vi.restoreAllMocks();
});

it.each(["question", "year", "qualification"] as const)("adds no video UI or data to the %s page with an empty catalog", async (route) => {
  const { container } = render(await pages[route]());
  expect(screen.queryByRole("heading", { name: /動画解説/ })).toBeNull();
  expect(screen.queryByRole("link", { name: "YouTubeで見る" })).toBeNull();
  expect(jsonLdTypes(container)).not.toContain("VideoObject");
  expect(container.querySelector('iframe[src*="youtube"]')).toBeNull();
});
