import { createHash } from "node:crypto";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { PaywallQr } from "@/components/billing/PaywallQr";
import { PracticeDailyLimit } from "@/components/quiz/PracticeTransition";
import { AuthorizedContent } from "@/mobile/shared/AuthorizedContent";
import { APP_STORE } from "@/lib/app-store";
import { paywallDevice, paywallQrHref } from "@/lib/billing/paywall-handoff";
import { PRACTICE_PAYWALL_VERSION } from "@/lib/billing/paywall";

const capture = vi.hoisted(() => vi.fn());
const track = vi.hoisted(() => vi.fn());
vi.mock("@/lib/analytics/events", () => ({ trackEvent: track }));
vi.mock("@/lib/posthog", () => ({ posthogCapture: capture }));
const origin = "https://www.kakomon-ai.jp";
const edge = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/143.0 Safari/537.36 Edg/143.0";
const iphone = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) Version/18.0 Mobile/15E148 Safari/604.1";
const path = "/q/ap/2023-spring/am/q11";

beforeEach(() => {
  capture.mockClear();
  track.mockClear();
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({ open: false, eligible: false, sessions: [] })));
});
afterEach(() => {
  cleanup(); vi.useRealTimers(); vi.unstubAllGlobals(); vi.restoreAllMocks();
  document.documentElement.classList.remove("native-app");
});

it("shares the public question on the current deployment with only QR attribution", () => {
  const preview = "https://preview.example";
  const url = new URL(paywallQrHref(preview, path + "?returnTo=private&utm_source=old", "ap"));
  expect(url.origin + url.pathname).toBe(preview + path);
  expect(Object.fromEntries(url.searchParams)).toEqual({ utm_source: "paywall", utm_medium: "qr", utm_campaign: PRACTICE_PAYWALL_VERSION });
  const paper = new URL(paywallQrHref(origin, "/e-learning/exams/sample?question=q11&mock=private"));
  expect(paper.pathname).toBe("/e-learning/exams/sample");
  expect(paper.searchParams.get("question")).toBe("q11");
  expect(paper.searchParams.has("mock")).toBe(false);
  const quiz = new URL(paywallQrHref(origin, "/quiz?mode=year&exam=fe&session=am&question=q11&plan=private", "fe"));
  expect(quiz.pathname).toBe("/quiz");
  expect(quiz.searchParams.get("question")).toBe("q11");
  expect(quiz.searchParams.get("session")).toBe("am");
  expect(quiz.searchParams.has("plan")).toBe(false);
});
it.each(["/quiz?mode=year&question=q11&source=search&ids=private", "/quiz?mode=review&question=q11",
  "/api/billing/question", "//other.example/q/fe", "/p/..//other.example/q/fe",
  "/q/fe/" + "x".repeat(700)])("uses the qualification when the question cannot be shared (%#)", path => {
  const url = new URL(paywallQrHref(origin, path, "fe"));
  expect(url.origin + url.pathname).toBe(origin + "/fe");
  expect(url.searchParams.size).toBe(3);
});

it("renders the reference QR symbol including its four-module quiet zone", () => {
  // Independently generated in byte mode with ReportLab (version 6, correction L, mask 3).
  render(<PaywallQr href={paywallQrHref(origin, path, "ap")} />);
  const svg = screen.getByRole("img", { name: /QRコード/ });
  expect(svg).toHaveAttribute("viewBox", "-4 -4 49 49");
  const pixels = Array<string>(41 * 41).fill("0");
  const modules = svg.querySelector("path")!.getAttribute("d")!;
  for (const [, x, y] of modules.matchAll(/M(\d+) (\d+)h1v1h-1z/g)) pixels[Number(y) * 41 + Number(x)] = "1";
  expect(createHash("sha256").update(pixels.join("")).digest("hex")).toBe("06659d26740e56755557ca8733bddd6fc56b3b68bab7b9851430e2897a053fc8");
});

it("opens the QR on Edge and records the wall and its secondary actions", async () => {
  vi.spyOn(navigator, "userAgent", "get").mockReturnValue(edge);
  render(<PracticeDailyLimit resumeHref={path} exam="ap" />);
  const toggle = await screen.findByRole("button", { name: "スマホで続ける" });
  fireEvent.click(toggle);
  expect(await screen.findByRole("img", { name: /QRコード/ })).toBeVisible();
  expect(toggle).toHaveAttribute("aria-expanded", "true");
  fireEvent.click(toggle);
  expect(screen.queryByRole("img", { name: /QRコード/ })).toBeNull();
  expect(capture.mock.calls.filter(([name]) => name === "practice_limit_viewed")).toHaveLength(1);
  expect(capture).toHaveBeenCalledWith("practice_limit_viewed", expect.objectContaining({ paywall_version: PRACTICE_PAYWALL_VERSION }));
  for (const step of ["view", "show_qr", "hide_qr"]) expect(track).toHaveBeenCalledWith({ name: "practice_paywall", step, paywall_version: PRACTICE_PAYWALL_VERSION });
  expect(screen.queryByRole("link", { name: "アプリで続ける" })).toBeNull();
});

it("updates a visible exam countdown across midnight in Japan and hides it after the exam", async () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2027-01-30T23:59:59+09:00"));
  render(<PracticeDailyLimit resumeHref="/kaigo" exam="kaigo" />);
  expect(await screen.findByText("試験日まであと1日")).toBeVisible();
  vi.setSystemTime(new Date("2027-01-31T00:00:00+09:00"));
  fireEvent(window, new Event("pageshow"));
  expect(screen.getByText("試験は今日です")).toBeVisible();
  vi.setSystemTime(new Date("2027-02-01T00:00:00+09:00"));
  fireEvent(window, new Event("focus"));
  expect(screen.queryByText(/試験日まであと|試験は今日です/)).toBeNull();
});

it("links iPhone Safari to the configured App Store listing and records the tap", async () => {
  vi.spyOn(navigator, "userAgent", "get").mockReturnValue(iphone);
  render(<PracticeDailyLimit resumeHref={path} />);
  const app = await screen.findByRole("link", { name: "アプリで続ける" });
  expect(app).toHaveAttribute("href", APP_STORE.url);
  app.addEventListener("click", event => event.preventDefault());
  fireEvent.click(app);
  expect(track).toHaveBeenCalledWith({ name: "practice_paywall", step: "app_store", paywall_version: PRACTICE_PAYWALL_VERSION });
  expect(screen.queryByRole("button", { name: "スマホで続ける" })).toBeNull();
});

it("keeps the App Store terms and hides both handoffs inside the app", async () => {
  document.documentElement.classList.add("native-app");
  vi.spyOn(navigator, "userAgent", "get").mockReturnValue(iphone);
  render(<PracticeDailyLimit resumeHref={path} />);
  expect(await screen.findByRole("heading", { name: "今日の無料10問はここまで" })).toBeVisible();
  expect(screen.getByText(/解約はApp Storeのサブスクリプションから/)).toBeVisible();
  expect(screen.queryByText(/7日間無料|アプリで続ける|スマホで続ける/)).toBeNull();
});

it.each([[iphone.replace("Safari/604.1", ""), 1], [iphone + " Line/14", 1],
  ["Mozilla/5.0 (Macintosh; Intel Mac OS X) Safari/604.1", 5], ["Mozilla/5.0 (Linux; Android) Mobile Safari/537.36", 1]] as const)(
  "hides handoffs on embedded browsers and tablets (%#)", (userAgent, maxTouchPoints) => {
    expect(paywallDevice({ userAgent, maxTouchPoints }, false)).toBeNull();
  },
);


it("hides the unusable strict bonus and carries the restore link attribution to billing", async () => {
  const fetcher = vi.fn(async (url: string) => url === "/api/billing/question"
    ? Response.json({ error: "daily_limit" }, { status: 429 }) : Response.json({ eligible: true, sessions: [] }));
  vi.stubGlobal("fetch", fetcher);
  const path = "/st/past-papers/notes/st-2009a-am2-q23";
  window.history.replaceState({}, "", path);
  render(<AuthorizedContent material allowFeedback={false} items={[{ id: "note.st-2009a-am2-q23", title: "問23", exam: "st" }]} />);
  const membership = await screen.findByRole("link", { name: "有料会員・購入復元" });
  const url = new URL(membership.getAttribute("href")!, location.origin);
  expect(url.pathname).toBe("/billing");
  expect(Object.fromEntries(url.searchParams)).toEqual({ returnTo: path, from: "limit", paywall_version: PRACTICE_PAYWALL_VERSION });
  membership.addEventListener("click", event => event.preventDefault());
  fireEvent.click(membership);
  expect(track).toHaveBeenCalledWith({ name: "practice_paywall", step: "membership", paywall_version: PRACTICE_PAYWALL_VERSION });
  expect(screen.queryByText(/意見を送ってあと/)).toBeNull();
  expect(fetcher.mock.calls.some(([url]) => url === "/api/feedback-unlock")).toBe(false);
});

it("uses the authorized material grant once and rechecks it when native membership changes", async () => {
  vi.stubGlobal("Capacitor", { isNativePlatform: () => true });
  const item = { id: "essay-test", title: "論文教材", exam: "ap" };
  const material = { ...item, kind: "essay", question: { title: item.title, context: "教材本文", subPrompts: [] } };
  let limited = false;
  const fetcher = vi.fn(async (url: string) => {
    if (url !== "/api/billing/question") return Response.json({ sessions: [] });
    return limited ? Response.json({ error: "daily_limit" }, { status: 429 }) : Response.json({ question: material });
  });
  vi.stubGlobal("fetch", fetcher);
  render(<AuthorizedContent material items={[item]} allowFeedback={false} />);
  expect(await screen.findByText("教材本文")).toBeVisible();
  const checks = () => fetcher.mock.calls.filter(([url]) => url === "/api/billing/question");
  expect(checks()).toHaveLength(1);
  limited = true;
  fireEvent(window, new Event("mobile:entitlement-changed"));
  expect(await screen.findByRole("heading", { name: "今日の無料10問はここまで" })).toBeVisible();
  expect(checks()).toHaveLength(2);
  expect(screen.queryByText("教材本文")).toBeNull();
  await act(async () => { fireEvent.click(screen.getByRole("button", { name: "再確認" })); });
  expect(checks()).toHaveLength(3);
  expect(capture.mock.calls.filter(([name]) => name === "practice_limit_viewed")).toHaveLength(1);
});
