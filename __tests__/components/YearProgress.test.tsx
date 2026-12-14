import { act, render, screen } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import { ExamBrowseTabs } from "@/components/exam/ExamBrowseTabs";
import { createHistoryStore } from "@/lib/storage/history";
import { LS_KEYS } from "@/lib/storage/keys";

afterEach(() => localStorage.removeItem(LS_KEYS.history));

it("年度と科目を照合し、解き直しを重複計上せず履歴のある年度だけ表示する", () => {
  const history = createHistoryStore();
  const record = (id: string) => history.record({ id, correct: false, selected: "イ", at: Date.now() });
  render(<ExamBrowseTabs exam="fe" categories={[]} years={[
    { key: "2026-cbt", label: "令和8年度", count: 3, progressGroups: {
      "fe-2026cbt-kamoku-a-": ["q1", "q2"], "fe-2026cbt-kamoku-b-": ["q1"],
    } },
    { key: "2025-cbt", label: "令和7年度", count: 1, progressGroups: { "fe-2025cbt-kamoku-a-": ["q1"] } },
  ]} />);
  expect(screen.queryByRole("progressbar")).toBeNull();
  act(() => {
    record("fe-2026cbt-kamoku-a-q1");
    record("fe-2026cbt-kamoku-a-q1");
    record("fe-2026cbt-kamoku-b-q1");
    record("fe-2026cbt-kamoku-b-q2");
    record("ip-2026cbt-am-q1");
  });
  expect(screen.getAllByRole("progressbar")).toHaveLength(1);
  const bar = screen.getByRole("progressbar", { name: "令和8年度" });
  expect(bar).toHaveAttribute("value", "2");
  expect(bar).toHaveAttribute("max", "3");
});
