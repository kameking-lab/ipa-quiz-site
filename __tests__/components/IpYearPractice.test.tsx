import { afterEach, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { IpYearQuestionList } from "@/app/[exam]/[yearSeason]/IpYearQuestionList";
import YearPage, { generateMetadata } from "@/app/[exam]/[yearSeason]/page";
import YearModePage from "@/app/modes/year/page";
import TopicModePage from "@/app/modes/topic/page";
import { IpYearPractice } from "@/components/exam/IpYearPractice";
import { ipQuizHref } from "@/components/exam/IpPracticePicker";
import { getQuestionsByExamStrict, groupByYearSeason } from "@/lib/seo/exam-meta";
import { narrowQuizPool, projectQuizPool } from "@/lib/questions/quiz-pool-build";
import { parseQuizPoolQuery, quizPoolVariant, QUIZ_POOL_YEARS, selectQuizPool } from "@/lib/questions/quiz-pool-index";
import { deriveSessionPool } from "@/lib/questions/session-pool";
import { createHistoryStore } from "@/lib/storage/history";

vi.mock("next/navigation", async (importOriginal) => ({
  ...await importOriginal<typeof import("next/navigation")>(),
  usePathname: () => window.location.pathname,
  useSearchParams: () => new URLSearchParams(window.location.search),
}));

const questions = getQuestionsByExamStrict("ip");
const index = projectQuizPool(questions);
const networkIds = [61, 70, 71, 79, 84, 87, 92, 96].map(n => `ip-2024cbt-am-q${n}`);
const params = Promise.resolve({ exam: "ip", yearSeason: "2024-cbt" });

function pool(href: string) {
  const query = new URL(href, window.location.origin).searchParams;
  const selection = parseQuizPoolQuery(query);
  const variant = quizPoolVariant(query, selection.exam, QUIZ_POOL_YEARS);
  return selectQuizPool(selection, new Map([["ip", narrowQuizPool(index, variant)]])).poolIds;
}

function reviewPool(href: string) {
  const { filter, wrongOnly } = parseQuizPoolQuery(new URL(href, window.location.origin).searchParams);
  expect(filter.mode).toBe("review");
  expect(wrongOnly).toBe(true);
  return deriveSessionPool(pool(href), filter.mode, undefined, wrongOnly);
}

afterEach(() => {
  cleanup();
  window.history.replaceState(null, "", "/");
  window.localStorage.clear();
});

it("年度別の一覧と選択欄で公開・解答可能な問題数と改元前後の表記をそろえる", async () => {
  render(await YearModePage({ searchParams: Promise.resolve({ exam: "ip" }) }));
  expect(screen.getByText("合計 2,881 問")).toBeVisible();
  const year = screen.getByRole("combobox", { name: "年度" });
  for (const label of ["平成31年度（2019年度） 春期", "令和元年度（2019年度） 秋期"]) {
    expect(within(year).getByRole("option", { name: label })).toBeInTheDocument();
    expect(screen.getByRole("link", { name: new RegExp(label) })).toBeVisible();
  }
  const paper = screen.getByRole("link", { name: /2015年度.*秋期/ });
  expect(paper).toHaveTextContent("収録 95 問");
  fireEvent.change(year, { target: { value: "2015-autumn" } });
  const start = screen.getByRole("link", { name: "95問を解く" });
  expect(pool(start.getAttribute("href")!)).toEqual(pool(paper.getAttribute("href")!));
});

it("分野別の一覧と選択欄に同じ出題対象の件数を表示する", async () => {
  window.history.replaceState(null, "", "/modes/topic?exam=ip");
  render(await TopicModePage({ searchParams: Promise.resolve({ exam: "ip" }) }));
  expect(screen.getByText("合計 2,881 問")).toBeVisible();
  expect(screen.getByRole("option", { name: /ストラテジ.*995問/ })).toBeInTheDocument();
  const topic = screen.getByRole("link", { name: /ストラテジ.*995問/ });
  expect(pool(topic.getAttribute("href")!)).toHaveLength(995);
});

it("年度と分野のどちらからでも選べ、該当しない組み合わせには誘導しない", () => {
  render(<IpYearPractice />);
  const year = screen.getByRole("combobox", { name: "年度" });
  const category = screen.getByRole("combobox", { name: "分野" });
  expect(screen.getByRole("button", { name: "問題を解く" })).toBeDisabled();
  fireEvent.change(category, { target: { value: "ネットワーク" } });
  expect(within(year).queryByRole("option", { name: /2025年度/ })).toBeNull();
  fireEvent.change(year, { target: { value: "2024-cbt" } });
  expect(pool(screen.getByRole("link", { name: "8問を解く" }).getAttribute("href")!)).toEqual(networkIds);

  fireEvent.change(category, { target: { value: "" } });
  expect(pool(screen.getByRole("link", { name: "100問を解く" }).getAttribute("href")!)).toHaveLength(100);
  fireEvent.change(year, { target: { value: "2025-cbt" } });
  expect(within(category).queryByRole("option", { name: /ネットワーク/ })).toBeNull();
  fireEvent.change(category, { target: { value: "テクノロジ" } });
  const ids = pool(screen.getByRole("link", { name: "45問を解く" }).getAttribute("href")!);
  expect(ids).toHaveLength(45);
  expect(ids.every(id => id.startsWith("ip-2025cbt-"))).toBe(true);
});

it("2024年度一覧の表示、個別開始、復習、戻り先を同じ分野に絞り、全問にも戻れる", async () => {
  window.history.replaceState(null, "", "/ip/2024-cbt");
  const history = createHistoryStore();
  const at = Date.now() - 1000;
  history.record({ id: networkIds[1], selected: "ア", correct: false, at });
  history.record({ id: "ip-2024cbt-am-q1", selected: "エ", correct: true, at });
  history.record({ id: "ip-2023cbt-am-q1", selected: "ア", correct: false, at });
  history.toggleStar(networkIds[0]);
  const page = await YearPage({ params });
  const view = render(page);
  expect(screen.getAllByRole("link", { name: /^問\d+を解く$/ })).toHaveLength(100);
  fireEvent.change(screen.getByRole("combobox", { name: "分野" }), { target: { value: "ネットワーク" } });
  expect(screen.getByText("1 / 8 解答済み")).toBeVisible();
  const start = screen.getByRole("link", { name: "8問を解く" }).getAttribute("href")!;
  expect(pool(start)).toEqual(networkIds);
  const links = screen.getAllByRole("link", { name: /^問\d+を解く$/ });
  expect(links.map(link => {
    const href = link.getAttribute("href")!;
    expect(pool(href)).toEqual(networkIds);
    return new URL(href, window.location.origin).searchParams.get("question");
  })).toEqual(networkIds);
  const review = screen.getByRole("link", { name: "間違えた問題を復習" }).getAttribute("href")!;
  expect(pool(review)).toEqual(networkIds);
  expect(reviewPool(review)).toEqual([networkIds[1]]);

  const back = parseQuizPoolQuery(new URL(start, window.location.origin).searchParams).backHref;
  expect(back).toBe(window.location.pathname + window.location.hash);
  view.unmount();
  render(page);
  expect(screen.getByRole("combobox", { name: "分野" })).toHaveValue("ネットワーク");
  fireEvent.change(screen.getByRole("combobox", { name: "分野" }), { target: { value: "" } });
  expect(window.location.hash).toBe("");
  expect(screen.getAllByRole("link", { name: /^問\d+を解く$/ })).toHaveLength(100);
  expect(screen.getByRole("link", { name: "100問を解く" }).getAttribute("href")).not.toContain("category");
  const yearReview = screen.getByRole("link", { name: "間違えた問題を復習" }).getAttribute("href")!;
  expect(pool(yearReview)).toHaveLength(100);
  expect(reviewPool(yearReview)).toEqual([networkIds[1]]);
  expect((await generateMetadata({ params })).alternates?.canonical).toBe("/ip/2024-cbt");
});

it("全試験回で年度のみなら全問を残し、分野指定時は同じ回の該当IDだけを問番号順で出題する", () => {
  for (const { key, year, season } of groupByYearSeason(questions)) {
    const paper = questions.filter(q => q.year === year && q.season === season).sort((a, b) => a.qNumber - b.qNumber);
    expect(pool(ipQuizHref(key, ""))).toEqual(paper.map(q => q.id));
    for (const category of new Set(paper.map(q => q.category).filter(Boolean))) {
      expect(pool(ipQuizHref(key, category))).toEqual(paper.filter(q => q.category === category).map(q => q.id));
    }
  }
});

it("分類が空の問題は年度一覧に残し、存在しない分野の指定で一覧を空にしない", () => {
  window.history.replaceState(null, "", "/ip/2024-cbt#category=unknown");
  const items = ["", "ネットワーク"].map((category, i) => ({
    category, id: `q${i + 1}`, qNumber: i + 1, isCalculation: false, isPlaceholder: false,
    href: `/quiz?mode=year&exam=ip&year=2024&season=cbt&question=q${i + 1}`, questionPreview: "問題",
  }));
  render(<IpYearQuestionList edition="2024-cbt" qualification="ITパスポート"
    groups={[{ session: "am", items }]} categories={items.map(({ category }) => ({ category, count: 1 }))} />);
  const select = screen.getByRole("combobox", { name: "分野" });
  expect(select).toHaveValue("");
  expect(screen.getByRole("link", { name: "2問を解く" })).toBeVisible();
  expect(within(select).getAllByRole("option")).toHaveLength(2);
  expect(screen.getByRole("link", { name: "問1を解く" })).toHaveAttribute("href", items[0].href);
  fireEvent.change(select, { target: { value: "ネットワーク" } });
  expect(screen.queryByRole("link", { name: "問1を解く" })).toBeNull();
  expect(screen.getByRole("link", { name: "1問を解く" })).toBeVisible();
  fireEvent.change(select, { target: { value: "" } });
  expect(screen.getByRole("link", { name: "問1を解く" })).toBeVisible();
  expect(screen.getByRole("link", { name: "2問を解く" })).toBeVisible();
});
