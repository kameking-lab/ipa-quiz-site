// @vitest-environment jsdom
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { DescriptiveAnswerCard } from "@/components/quiz/DescriptiveAnswerCard";
import type { Question } from "@/lib/questions/types";
import { CHOSASHI_QUESTIONS } from "@/data/questions/chosashi";

const question: Question = {
  id: "chosashi-2025-am-q11", exam: "chosashi", session: "am", year: 2025, season: "autumn", qNumber: 11,
  type: "descriptive", category: "測量記述", topicTags: [], difficulty: 5,
  question: "座標と図面を記載しなさい。", answer: "独自解答例",
  modelAnswer: "公式問題に基づく独自解答例（法務省の公式解答ではありません）\n\n独自の計算過程\n\n![地積の作図例](/images/questions/chosashi/example.svg)",
  scoringCriteria: "座標・辺長・方位を自己確認する。", explanation: "座標法による独自解説。",
  hasImage: false, sourcePdfUrl: "https://www.moj.go.jp/content/001450010.pdf",
  officialReferenceUrls: ["https://www.moj.go.jp/content/001452470.pdf"], license: "MOJ-attributed",
};

describe("記述の独自解答例", () => {
  it("公式解答と混同せず、解答例・作図・自己確認の観点を表示する", () => {
    render(<DescriptiveAnswerCard question={question} defaultOpen />);
    expect(screen.getAllByText(/法務省の公式解答ではありません/)).toHaveLength(1);
    expect(screen.getByText(/自動採点を行いません/)).toBeTruthy();
    expect(screen.getByAltText("地積の作図例").getAttribute("src")).toBe("/images/questions/chosashi/example.svg");
    expect(screen.getByText("座標・辺長・方位を自己確認する。")).toBeTruthy();
  });

  it("公式出題趣旨を正答表として表示しない", () => {
    render(<DescriptiveAnswerCard question={question} />);
    const link = screen.getByRole("link", { name: "公式出題の趣旨（公式解答ではありません）" });
    expect(link.getAttribute("href")).toBe(question.officialReferenceUrls?.[0]);
    expect(screen.queryByRole("link", { name: /公式正答/ })).toBeNull();
  });

  it("renders answer figure dimensions and names the existing zoom link after its visible text", () => {
    const url = "/example.webp";
    render(<DescriptiveAnswerCard question={{
      ...question, answerImageUrls: [url], answerImageAltTexts: ["解答例の図面"],
    }} imageSizes={{ [url]: { width: 480, height: 320 } }} defaultOpen />);
    const image = screen.getByRole("img", { name: "解答例の図面" });
    expect(image).toHaveAttribute("width", "480");
    expect(image).toHaveAttribute("height", "320");
    const zoom = screen.getByRole("link", { name: "図表を拡大して表示（解答例の図面、新しいタブ）" });
    expect(zoom).toHaveAttribute("href", url);
    expect(zoom).toHaveAttribute("target", "_blank");
  });

  it("次へ進む操作を呼び出し、解答表示だけでは履歴を記録しない", () => {
    const onNext = vi.fn();
    const storage = vi.spyOn(Storage.prototype, "setItem");
    render(<DescriptiveAnswerCard question={question} onNext={onNext} />);
    fireEvent.click(screen.getByRole("button", { name: "次の問題へ" }));
    expect(onNext).toHaveBeenCalledOnce();
    expect(storage).not.toHaveBeenCalled();
    storage.mockRestore();
  });

  it("実際の記述6原稿で独自図面7点を本文内に表示する", () => {
    for (const actual of CHOSASHI_QUESTIONS.filter(q => q.type === "descriptive")) {
      const view = render(<DescriptiveAnswerCard question={actual} defaultOpen />);
      const images = view.container.querySelectorAll('img[src$=".svg"]');
      expect(images.length, actual.id).toBe(actual.id === "chosashi-2024-pm-q22" ? 2 : 1);
      view.unmount();
    }
  });
});
