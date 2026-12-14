import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
import { StreamQuizPlayer } from "@/components/quiz/stream/StreamQuizPlayer";
import { AuthorizedContent } from "@/mobile/shared/AuthorizedContent";
import courts from "@/data/questions/saibansho-ippan-dai/additional-papers.json";
import * as analytics from "@/lib/posthog";
import { QuizPlayer } from "@/components/quiz/QuizPlayer";
import { createHistoryStore } from "@/lib/storage/history";
import khkData from "@/data/questions/khk-reito-1/latest-two.json";
import pcData from "@/data/questions/zenkou-pc/2024-first.json";
import keisanData from "@/data/questions/zenkou-keisan-gijutsu/round-86.json";
import type { Question } from "@/lib/questions/types";

const question: Question = {
  id: "chosashi-2025-am-q11", exam: "chosashi", session: "am", year: 2025,
  season: "autumn", qNumber: 11, type: "descriptive", category: "測量記述",
  topicTags: [], difficulty: 5, question: "座標と図面を記載しなさい。",
  answer: "独自解答例", modelAnswer: "計算過程", explanation: "座標法。",
  hasImage: false, sourcePdfUrl: "https://www.moj.go.jp/content/001450010.pdf",
  license: "MOJ-attributed",
};
beforeEach(() => { cleanup(); window.localStorage.clear(); createHistoryStore().reset(); });
afterEach(() => { vi.restoreAllMocks(); vi.unstubAllGlobals(); });

it("パソコン利用技術検定の実技で公式解答の入力形式と独自解説を表示する", () => {
  const practical = (pcData as Question[]).find(q => q.session === "pc-practical-1" && q.qNumber === 1)!;
  render(<QuizPlayer question={practical} index={0} total={1} mode="random" onNext={() => {}} />);
  fireEvent.click(screen.getByText("公式解答と解説を確認する"));
  expect(screen.getByText(">id, gakuseki")).toBeTruthy();
  expect(screen.getByRole("heading", { name: "独自解説" })).toBeTruthy();
  expect(screen.getByText(practical.explanation)).toBeTruthy();
});

it("公式解答の改行を保ち、独自解説と分けて表示する", () => {
  const officialQuestion = keisanData[0] as Question;
  render(
    <QuizPlayer question={officialQuestion} index={0} total={1} mode="random" onNext={() => {}} />,
  );
  const details = screen.getByText("公式解答と解説を確認する").closest("details")!;
  details.open = true;
  fireEvent(details, new Event("toggle"));
  expect(details.querySelector("p")?.textContent).toBe(officialQuestion.modelAnswer);
  expect(screen.getByRole("heading", { name: "独自解説" })).toBeTruthy();
  expect(screen.getByText(officialQuestion.explanation)).toBeTruthy();
});

describe.each([question, (khkData as Question[]).find(q => q.type === "descriptive")!])("$exam の記述演習", (question) => {
describe("記述問題の操作", () => {
  it("解答例の開閉時にEnter/Spaceが次問へ進んだり成績を記録したりしない", () => {
    const onNext = vi.fn();
    const { container } = render(<QuizPlayer question={question} index={0} total={2} mode="random" onNext={onNext} />);
    if (question.exam === "khk-reito-1") {
      expect(screen.getByRole("link", { name: /公式問題PDF/ }).getAttribute("href")).toBe(question.sourcePdfUrl);
      expect(screen.queryByRole("link", { name: /公式解答例PDF/ })).toBeNull();
      expect(screen.queryByText(/法務省/)).toBeNull();
    }
    const details = container.querySelector("details")!;
    details.open = true;
    fireEvent(details, new Event("toggle"));
    const summary = details.querySelector("summary")!;
    summary.focus();
    fireEvent.keyDown(summary, { key: "Enter" });
    fireEvent.keyDown(summary, { key: " " });
    fireEvent.keyDown(window, { key: "1" });
    expect(onNext).not.toHaveBeenCalled();
    expect(createHistoryStore().getAllEntries()).toHaveLength(0);
  });
  it("次問ボタンが親の遷移処理へ委譲し、記述の正誤を記録しない", () => {
    const onNext = vi.fn();
    render(<QuizPlayer question={question} index={0} total={2} mode="random" onNext={onNext} />);
    fireEvent.click(screen.getByRole("button", { name: "次の問題へ" }));
    expect(onNext).toHaveBeenCalledOnce();
    // Focus through loading and arrival is owned and verified by QuizClient.test.tsx.
    expect(createHistoryStore().getAllEntries()).toHaveLength(0);
  });
});

it("ストリームでも独自解答例を表示し、次へ進んでも記述の正誤を記録しない", () => {
  vi.useFakeTimers();
  try {
    const { container } = render(<StreamQuizPlayer questions={[question, { ...question, id: "next-descriptive", question: "次の記述問題" }]} />);
    expect(screen.getByText(question.exam === "chosashi" ? /法務省の公式解答ではありません/ : "公式解答例と照合した独自解説")).toBeTruthy();
    const summary = container.querySelector("summary")!;
    summary.focus();
    fireEvent.keyDown(summary, { key: "Enter" });
    expect(screen.queryByText("次の記述問題")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "次の問題へ" }));
    act(() => vi.advanceTimersByTime(300));
    expect(screen.getByText("次の記述問題")).toBeTruthy();
    expect(document.activeElement?.getAttribute("tabindex")).toBe("-1");
    expect(createHistoryStore().getAllEntries()).toHaveLength(0);
  } finally { cleanup(); vi.useRealTimers(); }
});

it("記述だけを完了しても0点の成績を表示しない", () => {
  render(<QuizPlayer question={question} index={0} total={1} mode="random" onNext={() => {}} />);
  fireEvent.click(screen.getByRole("button", { name: "結果を見る" }));
  expect(screen.getByRole("heading", { name: "記述の確認を終えました" })).toBeTruthy();
  expect(createHistoryStore().getAllEntries()).toHaveLength(0);
});
it("ストリームの記述だけを完了しても択一の0/1成績へ変換しない", () => {
  vi.useFakeTimers();
  try {
    render(<StreamQuizPlayer questions={[question]} />);
    fireEvent.click(screen.getByRole("button", { name: "次の問題へ" }));
    act(() => vi.advanceTimersByTime(300));
    expect(screen.getByRole("heading", { name: "記述の確認を終えました" })).toBeTruthy();
    expect(screen.queryByText("Stream Summary")).toBeNull();
    expect(createHistoryStore().getAllEntries()).toHaveLength(0);
  } finally { cleanup(); vi.useRealTimers(); }
});

});

it("閲覧許可後に裁判所の出典と公式PDFを表示し、参考例を開いても正誤を記録しない", async () => {
  const [essay] = courts;
  const capture = vi.spyOn(analytics, "posthogCapture");
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue(Response.json({ question: essay })));
  render(<AuthorizedContent items={[{ id: essay.id, title: "第2次・小論文" }]} />);

  const source = await screen.findByRole("group", { name: "出典" });
  expect(source).toHaveTextContent("裁判所");
  expect(screen.getByRole("link", { name: "公式問題PDF" })).toHaveAttribute("href", essay.sourcePdfUrl);
  const summary = screen.getByText("学習用参考例を確認する");
  const details = summary.closest("details")!;
  expect(details.open).toBe(false);
  fireEvent.click(summary);
  expect(details.open).toBe(true);
  expect(details).toHaveTextContent(essay.modelAnswer.split("\n\n")[1]);
  await vi.waitFor(() => expect(capture).toHaveBeenCalledWith("written_example_opened", { exam: essay.exam, questionId: essay.id }));
  fireEvent.click(screen.getByRole("button", { name: "結果を見る" }));
  expect(screen.getByRole("heading", { name: "記述の確認を終えました" })).toBeVisible();
  expect(createHistoryStore().getAllEntries()).toHaveLength(0);
});

it("前の問題へ戻ると参考例を開いた状態に戻し、利用者が開いた操作だけを計測する", async () => {
  const essay = courts[0] as Question;
  const capture = vi.spyOn(analytics, "posthogCapture");
  const onNext = vi.fn();
  const onPrevious = vi.fn();
  const show = (q: Question, index: number) => (
    <QuizPlayer question={q} index={index} total={2} mode="random" onNext={onNext} onPrevious={onPrevious} />
  );
  const { rerender } = render(show(essay, 0));
  const summaryLabel = "学習用参考例を確認する";
  fireEvent.click(screen.getByText(summaryLabel));
  const event = ["written_example_opened", { exam: essay.exam, questionId: essay.id }];
  expect(capture.mock.calls.filter(([name]) => name === event[0])).toEqual([event]);
  const next = await screen.findByRole("button", { name: "次の問題へ" });
  fireEvent.click(next);
  expect(onNext).toHaveBeenCalledOnce();

  rerender(show(question, 1));
  fireEvent.click(screen.getByRole("button", { name: "前の問題" }));
  expect(onPrevious).toHaveBeenCalledOnce();
  rerender(show(essay, 0));
  const summary = screen.getByText(summaryLabel);
  const details = summary.closest("details")!;
  expect(details.open).toBe(true);
  fireEvent(details, new Event("toggle"));
  expect(capture.mock.calls.filter(([name]) => name === event[0])).toEqual([event]);
  fireEvent.click(summary);
  expect(details.open).toBe(false);
  expect(capture.mock.calls.filter(([name]) => name === event[0])).toEqual([event]);
  fireEvent.click(summary);
  expect(capture.mock.calls.filter(([name]) => name === event[0])).toEqual([event, event]);
});
