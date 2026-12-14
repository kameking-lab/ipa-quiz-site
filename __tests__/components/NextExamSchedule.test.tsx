import { act, render, screen } from "@testing-library/react";
import { hydrateRoot } from "react-dom/client";
import { renderToString } from "react-dom/server";
import { afterEach, expect, it, vi } from "vitest";
import { NextExamSchedule } from "@/components/exam/NextExamSchedule";
import { trackEvent } from "@/lib/analytics/events";
import { hasCompletedExam } from "@/lib/study-plan/next-qualification";
import { parseRegistration } from "@/lib/study-plan/schedule";

vi.mock("next/navigation", () => ({
  useSearchParams: () => null,
  useRouter: () => ({ push: vi.fn() }),
}));
vi.mock("@/lib/analytics/events", () => ({ trackEvent: vi.fn() }));

afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

it("shows the announced future phases and deadline from the schedule API", async () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2026-11-22T09:00:00+09:00"));
  const sessions = parseRegistration({ id: "sa", sessions: [
    { id: "previous", label: "前回", scheduleStatus: "official", examDate: "2026-10-17", examDateEnd: "2026-11-23",
      sourceUrl: "https://www.ipa.go.jp/shiken/" },
    { id: "next", label: "次回", scheduleStatus: "official", examDate: "2027-02-20", applicationDeadline: "2027-02-27",
      sourceUrl: "https://www.ipa.go.jp/shiken/",
      examPhaseWindows: [
        { label: "科目A", start: "2027-02-20", end: "2027-03-02" },
        { label: "科目B", start: "2027-03-16", end: "2027-03-28" },
      ] },
  ] }, "sa");
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({ exam: "sa", source: "tsugino", sessions })));
  const { container } = render(<NextExamSchedule exam="sa" />);
  expect(await screen.findByText("科目A")).toBeVisible();
  expect(screen.getByText("科目B")).toBeVisible();
  const dates = [...container.querySelectorAll("time")].map(time => time.dateTime);
  expect(dates).toEqual(["2027-02-20", "2027-03-02", "2027-03-16", "2027-03-28", "2027-02-27"]);
  expect(screen.queryByText(/試験まであと/)).not.toBeInTheDocument();
  expect(screen.queryByRole("button", { name: "この日で学習計画を作る" })).not.toBeInTheDocument();
  expect(screen.getByRole("link", { name: "申込方法は次の資格で確認" })).toHaveAttribute("href",
    "https://tsugino-shikaku.jp/shikaku/sa?utm_source=kakomon&utm_campaign=exam_schedule");
});

it("shows the Japanese date and refreshes a single-day exam countdown at the Japan date boundary", () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2026-12-04T23:59:59+09:00"));
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({ exam: "kaigo", source: "tsugino", sessions: [] })));
  render(<NextExamSchedule exam="kaigo" />);
  expect(screen.getByText("2027年1月31日（日）")).toBeVisible();
  expect(screen.getByText("試験まであと58日")).toBeVisible();

  function returnToPage(now: string) {
    vi.setSystemTime(new Date(now));
    act(() => { window.dispatchEvent(new Event("pageshow")); });
  }
  returnToPage("2026-12-05T00:00:00+09:00");
  expect(screen.getByText("試験まであと57日")).toBeVisible();
  returnToPage("2027-01-31T00:00:00+09:00");
  expect(screen.getByText("試験は今日です")).toBeVisible();
  returnToPage("2027-02-01T00:00:00+09:00");
  expect(screen.queryByText("試験は今日です")).not.toBeInTheDocument();
  expect(screen.queryByText(/試験まであと/)).not.toBeInTheDocument();
});

it("formats a same-month application window and omits the countdown for a multi-day exam", () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2026-12-04T09:00:00+09:00"));
  const { container } = render(<NextExamSchedule exam="ishi" />);
  expect(container.textContent).toContain("2026年11月2日〜30日");
  expect(container.textContent).toContain("2027年2月6日〜7日");
  expect(screen.queryByText(/試験まであと/)).not.toBeInTheDocument();
});

it("shows both officially announced denko2 dates without picking a day for the learner", () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2026-12-04T09:00:00+09:00"));
  const { container } = render(<NextExamSchedule exam="denko2" />);
  expect(container.textContent).toContain("2026年12月12日（土）または13日（日）");
  expect(screen.queryByText(/試験まであと/)).not.toBeInTheDocument();
  expect(screen.queryByRole("button", { name: "この日で学習計画を作る" })).not.toBeInTheDocument();
});

it("recommends the next qualifications from the day after the final phase in Japan", () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2027-03-15T23:59:59+09:00"));
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({ exam: "ap", source: "tsugino", sessions: [] })));
  render(<NextExamSchedule exam="ap" />);
  const heading = "試験おつかれさまでした。次はこの資格";
  expect(screen.queryByRole("heading", { name: heading })).not.toBeInTheDocument();

  vi.setSystemTime(new Date("2027-03-16T00:00:00+09:00"));
  act(() => { window.dispatchEvent(new Event("pageshow")); });
  expect(screen.getByRole("heading", { name: heading })).toBeVisible();
  for (const exam of ["sc", "nw", "db"]) {
    expect(screen.getAllByRole("link").some(link => link.getAttribute("href") === `/${exam}`)).toBe(true);
  }

  vi.setSystemTime(new Date("2027-04-16T00:00:00+09:00"));
  act(() => { window.dispatchEvent(new Event("pageshow")); });
  expect(screen.getByRole("heading", { name: heading })).toBeVisible();
});

it("renders the previous AP round on the server and preserves the recommendation through hydration", async () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2026-12-11T09:00:00+09:00"));
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({ exam: "ap", source: "tsugino", sessions: [] })));
  const container = document.createElement("div");
  document.body.append(container);
  const app = <NextExamSchedule exam="ap" withCbtGuide />;
  container.innerHTML = renderToString(app);
  const guide = container.querySelector("details")!;
  expect(guide.open).toBe(false);
  expect(guide).toHaveTextContent("次の試験 令和8年度後期");
  const recommendation = screen.getByRole("heading", { name: "試験おつかれさまでした。次はこの資格" });
  expect(recommendation).toBeVisible();
  expect(guide).not.toContainElement(recommendation);
  const onRecoverableError = vi.fn();
  let root: ReturnType<typeof hydrateRoot> | undefined;
  try {
    await act(async () => { root = hydrateRoot(container, app, { onRecoverableError }); });
    expect(onRecoverableError).not.toHaveBeenCalled();
    expect(screen.getByRole("heading", { name: recommendation.textContent! })).toBe(recommendation);
  } finally {
    act(() => root?.unmount());
    container.remove();
  }
});

it("keeps the June pipework round when the API returns only December and prefers corrected dates for a matching round", () => {
  const id = "kankoji-sekou-2kyu";
  const sourceUrl = "https://www.jctc.jp/exam/kankouji-2/";
  const future = { id: "2026-second", label: "令和8年度後期", fiscalYear: "2026", scheduleStatus: "official",
    examDate: "2026-12-06", sourceUrl };
  const corrected = { id: "2026-first", label: "令和8年度前期", fiscalYear: "2026", scheduleStatus: "official",
    examDate: "2026-06-14", sourceUrl };
  const sessions = parseRegistration({ id, sessions: [future] }, id);
  expect(hasCompletedExam("kankoji2", "2026-06-08", undefined, sessions)).toBe(true);
  expect(hasCompletedExam("kankoji2", "2026-12-06", undefined, sessions)).toBe(false);
  const revised = parseRegistration({ id, sessions: [corrected, future] }, id);
  expect(hasCompletedExam("kankoji2", "2026-06-08", undefined, revised)).toBe(false);
  expect(hasCompletedExam("kankoji2", "2026-06-15", undefined, revised)).toBe(true);
});

it("uses a completed official schedule for the pipework exam and measures its recommendation", async () => {
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(new Date("2026-12-11T09:00:00+09:00"));
  const sessions = parseRegistration({ id: "kankoji-sekou-2kyu", sessions: [
    { id: "current", label: "後期", scheduleStatus: "official", examDate: "2026-12-06",
      sourceUrl: "https://www.jctc.jp/exam/kankouji-2/" },
  ] }, "kankoji-sekou-2kyu");
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({ exam: "kankoji2", source: "tsugino", sessions })));
  render(<NextExamSchedule exam="kankoji2" />);
  await screen.findByRole("heading", { name: "試験おつかれさまでした。次はこの資格" });
  const link = screen.getByRole("link", { name: /1級管工事/ });
  expect(link).toHaveAttribute("href", "/kankoji1");
  link.addEventListener("click", event => event.preventDefault());
  link.click();
  expect(trackEvent).toHaveBeenCalledWith({
    name: "post_exam_qualification_click", exam: "kankoji2", nextExam: "kankoji1", placement: "exam_top",
  });
});
