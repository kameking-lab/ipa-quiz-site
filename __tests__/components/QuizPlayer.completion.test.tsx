import { beforeEach, describe, expect, it, vi } from "vitest";
import { fireEvent, render, screen } from "@testing-library/react";
const { push } = vi.hoisted(() => ({ push: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => ({ push, replace: vi.fn(), prefetch: vi.fn(), back: vi.fn() }) }));
import { QuizPlayer } from "@/components/quiz/QuizPlayer";
import type { Question } from "@/lib/questions/types";
const question: Question = { id: "ap-2024a-am-q1", exam: "ap", session: "am", year: 2024, season: "autumn", qNumber: 1, type: "multiple-choice", category: "テクノロジ", topicTags: [], difficulty: 3, question: "テスト問題", choices: { ア: "一", イ: "二", ウ: "三", エ: "四" }, answer: "イ", explanation: "二が正しい理由を説明します。", hasImage: false, sourcePdfUrl: "https://example.com/q.pdf", license: "IPA-public" };
beforeEach(() => {
  localStorage.clear();
  push.mockClear();
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  Object.defineProperty(HTMLElement.prototype, "scrollTo", { configurable: true, value: vi.fn() });
});
describe("QuizPlayer completion", () => {
  it("hides the score while loading and shows the unanswered or scored state once ready", () => {
    const props = { question, index: 0, total: 3, mode: "random", onNext: vi.fn() };
    const player = render(<QuizPlayer {...props} question={null} />);
    expect(screen.queryByText(/^過去問 \d/)).not.toBeInTheDocument();
    expect(screen.queryByText("未回答")).not.toBeInTheDocument();

    player.rerender(<QuizPlayer {...props} answerPending />);
    expect(screen.queryByText("未回答")).not.toBeInTheDocument();
    player.rerender(<QuizPlayer {...props} />);
    expect(screen.getByText("未回答")).toBeVisible();
    expect(screen.queryByText("過去問 0/0")).not.toBeInTheDocument();

    fireEvent.click(screen.getByRole("radio", { name: /^選択肢 ア:/ }));
    expect(screen.getByText("過去問 0/1")).toBeVisible();
  });

  it("finishes three questions on a results screen without navigating home", () => {
    const onNext = vi.fn();
    const player = render(<QuizPlayer question={question} index={0} total={3} mode="random" onNext={onNext} />);
    expect(screen.getByText("モード: ランダム")).toBeTruthy();
    for (let index = 0; index < 3; index += 1) {
      if (index > 0) player.rerender(<QuizPlayer question={{ ...question, id: `q${index}`, qNumber: index + 1 }} index={index} total={3} mode="random" onNext={onNext} />);
      fireEvent.click(screen.getByRole("radio", { name: /^選択肢 イ:/ }));
      const buttons = screen.getAllByRole("button", { name: index === 2 ? "結果を見る" : "次の問題へ" });
      expect(buttons).toHaveLength(1);
      fireEvent.click(buttons[0]);
    }
    expect(screen.getByRole("heading", { name: "クイズ完了！" })).toBeTruthy();
    expect(screen.getByText("3/3")).toBeTruthy();
    expect(onNext).toHaveBeenCalledTimes(2);
    expect(push).not.toHaveBeenCalled();
  });

  it("keeps the matching schedule in a closed detail", () => {
    render(<QuizPlayer question={question} index={0} total={1} mode="random" onNext={vi.fn()} />);
    fireEvent.click(screen.getByRole("radio", { name: /^選択肢 イ:/ }));
    fireEvent.click(screen.getByRole("button", { name: "結果を見る" }));

    expect(document.querySelector("details a")!.getAttribute("href"))
      .toBe("https://tsugino-shikaku.jp/shikaku/ap");

    expect(screen.queryByRole("button", { name: "最後の問題をAIに質問" })).toBeNull();
  });

  it("links caregiver exam results to the matching schedule", () => {
    render(<QuizPlayer question={{ ...question, id: "kaigo-2024-annual-gakka-q1", exam: "kaigo", session: "gakka", season: "annual" }} index={0} total={1} mode="random" onNext={vi.fn()} />);
    fireEvent.click(screen.getByRole("radio", { name: /^選択肢 2:/ }));
    fireEvent.click(screen.getByRole("button", { name: "結果を見る" }));

    expect(document.querySelector("details a")!.getAttribute("href"))
      .toBe("https://tsugino-shikaku.jp/shikaku/care-worker");
  });
});
