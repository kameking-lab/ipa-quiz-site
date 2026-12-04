import { act, render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { NextExamSchedule } from "@/components/exam/NextExamSchedule";
import { parseRegistration } from "@/lib/study-plan/schedule";

vi.mock("next/navigation", () => ({
  useSearchParams: () => null,
  useRouter: () => ({ push: vi.fn() }),
}));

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
