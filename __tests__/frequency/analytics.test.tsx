import { StrictMode } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import type { PostHog } from "posthog-js";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { QuizSession } from "@/app/quiz/QuizSession";
import { FrequencyRankingView } from "@/components/frequency/FrequencyRankingView";
import { frequencyCheckoutSource } from "@/lib/analytics/frequency";
import { LS_KEYS } from "@/lib/storage/keys";
import { writeFrequentPosition } from "@/lib/frequency/resume";
import { setPostHogClient } from "@/lib/posthog";

const track = vi.hoisted(() => vi.fn());
const capture = vi.fn().mockReturnValue({});
vi.mock("@vercel/analytics", () => ({ track }));

beforeEach(() => {
  window.history.replaceState(null, "", "/");
  localStorage.clear();
  sessionStorage.clear();
  track.mockClear();
  capture.mockClear();
  setPostHogClient({ capture } as unknown as PostHog);
});
afterEach(() => {
  setPostHogClient(null);
  cleanup();
  vi.unstubAllGlobals();
});

it("ランキングを表示したときに両方の計測先へ資格コードを付けて1回送る", () => {
  render(<StrictMode><FrequencyRankingView exam="ap" /></StrictMode>);
  expect(track.mock.calls).toEqual([["frequency_ranking_viewed", { exam: "ap" }]]);
  expect(capture.mock.calls).toEqual([["frequency_ranking_viewed", { exam: "ap" }]]);
});

it("頻出順演習の開始を両方に1回送り、次の問題は移動時に共通の演習ゲートで開く", async () => {
  const ids = ["ap-2025a-am-q2", "ap-2025a-am-q1"];
  const access = { kind: "guest", freeDaily: 10, remaining: 1, resetAt: "2026-12-16T15:00:00Z", retryAfter: null };
  const fetcher = vi.fn<typeof fetch>(async (_url, init) => {
    const { id } = JSON.parse(String(init?.body));
    return Response.json({ question: { id, exam: "ap", session: "am", question: id }, access });
  });
  vi.stubGlobal("fetch", fetcher);
  window.history.replaceState(null, "", "/quiz?mode=frequent&exam=ap");
  render(<QuizSession poolIds={ids} mode="frequent" backHref="/ap/frequent" billingGateEnabled
    Player={({ question, onNext }) => <><p>{question?.question}</p><button onClick={onNext}>次の問題</button></>} />);

  await screen.findByText(ids[0]);
  expect(fetcher).toHaveBeenCalledExactlyOnceWith("/api/billing/question", expect.objectContaining({
    method: "POST", body: JSON.stringify({ id: ids[0], shuffle: false }),
  }));
  fireEvent.click(screen.getByRole("button", { name: "次の問題" }));
  await screen.findByText(ids[1]);
  expect(fetcher).toHaveBeenNthCalledWith(2, "/api/billing/question", expect.objectContaining({
    method: "POST", body: JSON.stringify({ id: ids[1], shuffle: false }),
  }));
  expect(track.mock.calls).toEqual([["frequent_mode_started", { exam: "ap" }]]);
  expect(capture.mock.calls).toEqual([["frequent_mode_started", { exam: "ap" }]]);
});

it("公開中の資格の頻出順だけ流入元を付ける", () => {
  expect(frequencyCheckoutSource("/quiz?mode=frequent&exam=ap&question=ap-2025a-am-q1")).toBe("frequent");
  expect(frequencyCheckoutSource("/quiz?mode=frequent&exam=kenchikushi2")).toBeUndefined();
  expect(frequencyCheckoutSource("/quiz?mode=year&exam=ap&question=ap-2025a-am-q1")).toBeUndefined();
  expect(frequencyCheckoutSource("/quiz?mode=frequent&exam=fe&question=fe-q1")).toBeUndefined();
  expect(frequencyCheckoutSource("//other.invalid/quiz?mode=frequent&exam=ap&question=sample")).toBeUndefined();
});

it("資格と版の再開位置を選び、ランダム順を再利用しない", async () => {
  const ids = ["ap-2025a-am-q3", "ap-2025a-am-q2", "ap-2025a-am-q1"];
  const access = { kind: "pass", freeDaily: 10, remaining: null, resetAt: "2026-12-16T15:00:00Z", retryAfter: null };
  const fetcher = vi.fn<typeof fetch>(async (_url, init) => {
    const { id } = JSON.parse(String(init?.body));
    return Response.json({ question: { id, exam: "ap", session: "am", question: id }, access });
  });
  vi.stubGlobal("fetch", fetcher);
  const href = "/quiz?mode=frequent&exam=ap";
  window.history.replaceState(null, "", href);
  sessionStorage.setItem(LS_KEYS.activeQuizPool + href, JSON.stringify([...ids].reverse()));
  writeFrequentPosition("ap", "previous", ids[2]);
  writeFrequentPosition("ap", "current", ids[1]);
  render(<QuizSession poolIds={ids} mode="frequent" exam="ap" frequencyRevision="current" backHref="/ap"
    Player={({ question, onNext }) => <><p>{question?.question}</p><button onClick={onNext}>次の問題</button></>} />);
  await screen.findByText(ids[1]);
  expect(fetcher).toHaveBeenCalledTimes(1);
  fireEvent.click(screen.getByRole("button", { name: "次の問題" }));
  await screen.findByText(ids[2]);
  expect(fetcher).toHaveBeenCalledTimes(2);
});
