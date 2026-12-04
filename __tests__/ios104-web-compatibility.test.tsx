import { cleanup, render, screen } from "@testing-library/react";
import { Capacitor } from "@capacitor/core";
import { Browser } from "@capacitor/browser";
import { afterEach, expect, it, vi } from "vitest";
import { StudyListeningEntry } from "@/components/exam/StudyListeningEntry";
import { FreePracticeReminder } from "@/components/quiz/FreePracticeReminder";
import { ExamListeningLink } from "@/components/youtube/ExamListeningLink";
import { handleNativeExternalLink } from "@/mobile/src/external-link";

vi.mock("@capacitor/browser", () => ({ Browser: { open: vi.fn().mockResolvedValue(undefined) } }));

const siteOrigin = "https://www.kakomon-ai.jp";

afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

it.each([
  ["ordinary browser", "web"],
  ["iOS 1.0.3", "ios"],
] as const)("keeps YouTube visible without requesting iOS 1.0.4 features in %s", (_client, platform) => {
  vi.spyOn(Capacitor, "getPlatform").mockReturnValue(platform);
  vi.spyOn(Capacitor, "isPluginAvailable").mockImplementation(name => platform === "ios" && name === "KakomonBannerAds");
  const fetch = vi.fn();
  vi.stubGlobal("fetch", fetch);

  const { container } = render(<>
    <StudyListeningEntry exam="fp2" />
    <ExamListeningLink exam="fp2" />
    <FreePracticeReminder />
  </>);

  const card = screen.getByRole("link", { name: /YouTubeで見る/ });
  expect(card).toHaveAttribute("href", "https://www.youtube.com/watch?v=cpmhIpmO5gY");
  expect(card).toHaveAttribute("target", "_blank");
  expect(container.children).toHaveLength(1);
  expect(fetch).not.toHaveBeenCalled();
});

it("opens the published video in the native browser without navigating the qualification page", () => {
  render(<ExamListeningLink exam="fp2" />);
  const card = screen.getByRole("link", { name: /YouTubeで見る/ });
  const videoUrl = new URL(card.getAttribute("href")!);
  const click = new MouseEvent("click", { cancelable: true });
  const onError = vi.fn();

  handleNativeExternalLink(click, videoUrl, siteOrigin, onError);

  expect(click.defaultPrevented).toBe(true);
  expect(Browser.open).toHaveBeenCalledExactlyOnceWith({ url: videoUrl.href });
  expect(onError).not.toHaveBeenCalled();
  expect(card).toBeInTheDocument();
});
