import { createHash } from "node:crypto";
import { Children, isValidElement, type ComponentProps } from "react";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import ExamPage from "@/app/e-learning/exams/[id]/page";
import { ExamQuestionPlayer } from "@/components/exam-library/exam-question-player";
import { EXAM_CATALOG } from "@/lib/exam-library-catalog";
import { parseExamChoiceExplanation } from "@/lib/exam-library-choice-explanations";
import { examSourcePdfUrl, type ExamQuestion } from "@/lib/exam-library-model";
import { loadExamPaper } from "@/lib/exam-library-papers";
import { SURVEY_ASSISTANT_REFERENCE_ID } from "@/lib/exam-library/survey-assistant-reference-policy";

vi.mock("@/lib/billing/content-policy", () => ({ strictContentGateEnabled: () => false }));
vi.mock("@/lib/exam-library-papers", () => ({ loadExamPaper: vi.fn() }));
vi.mock("@/mobile/server/ContentPage", () => ({ ContentPage: vi.fn() }));
vi.mock("@/lib/billing/conversion-client", () => ({ sendConversion: vi.fn() }));

const entry = EXAM_CATALOG[0];
const text = "図に示した値に一致する選択肢を一つ選びなさい。";
const sourceHash = createHash("sha256").update(text).digest("hex");
const numbers = [1, 2, 3, 4, 5];
const overlay = {
  sourceHash,
  correctChoice: 3,
  summary: "図の目盛りを左端から数えると、印は三つ目の目盛りにあります。",
  choices: numbers.map(number => ({
    number,
    verdict: number === 3 ? "correct" : "incorrect",
    reason: `選択肢${number}は左端から${number}つ目の目盛りを示します。印の位置は左端から三つ目なので、${number === 3 ? "一致します" : "一致しません"}。`,
  })),
  sources: [{ title: "テスト資料", url: "https://www.example.go.jp/test.pdf" }],
};

function question(number: number, fields: Partial<ExamQuestion> = {}): ExamQuestion {
  return {
    id: `lckohyo-TEST-q${number}`, number, text, images: ["/test.webp"], sourcePages: [8],
    choiceCount: 5, correctChoice: 3, answerAuthority: "official", ...fields,
  };
}

function paper() {
  const choiceExplanation = parseExamChoiceExplanation(overlay, question(2), sourceHash);
  if (!choiceExplanation) throw new Error("合成した選択肢別解説の解析に失敗");
  const rejected = parseExamChoiceExplanation(overlay, question(3), "0".repeat(64));
  expect(rejected).toBeNull();
  return [
    question(1, { explanation: "通常解説のみ" }),
    question(2, {
      explanation: "画面に出ない旧原稿", choiceExplanation, sourceQuestionNumber: 12,
      presentation: {
        sourceHash, prompt: text,
        choices: numbers.map(number => ({ number, text: `${number}つ目` })),
        figures: [{ src: "/scale.webp", alt: "目盛りの図", width: 240, height: 90 }],
      },
    }),
    question(3, { explanation: "解析失敗時の解説", ...(rejected ? { choiceExplanation: rejected } : {}) }),
    question(4, { referenceOnly: true, explanation: "参照専用の解説", choiceExplanation }),
    question(5, { answerAuthority: "descriptive", choiceCount: 0, correctChoice: null, explanation: "記述の模範解答" }),
    question(6),
    question(7, { choiceExplanation }),
  ];
}

type PlayerProps = ComponentProps<typeof ExamQuestionPlayer>;

async function playerProps(questions: readonly ExamQuestion[], query: { question?: string; view?: string } = {}) {
  vi.mocked(loadExamPaper).mockReturnValue(questions);
  const page = await ExamPage({ params: Promise.resolve({ id: entry.id }), searchParams: Promise.resolve(query) });
  for (const child of Children.toArray(page.props.children)) {
    if (isValidElement<PlayerProps>(child) && child.type === ExamQuestionPlayer) return child.props;
  }
  throw new Error("通常表示に ExamQuestionPlayer がありません");
}

afterEach(() => {
  cleanup();
  localStorage.clear();
  sessionStorage.clear();
});

describe("公表試験の通常ページからプレイヤーへの受け渡し", () => {
  it("原紙を変更せず、表示されない旧欄だけをシリアライズ対象から外す", async () => {
    const original = paper();
    const before = structuredClone(original);
    const props = await playerProps(original, { question: original[1].id, view: "results" });
    expect(props).toMatchObject({
      initialQuestionId: original[1].id, initialView: "summary", examId: entry.id,
      pdfUrl: examSourcePdfUrl(entry), indexUrl: entry.indexUrl,
    });
    expect(original).toStrictEqual(before);
    expect(props.questions[1]).not.toBe(original[1]);
    expect(props.questions[1]).not.toHaveProperty("explanation");
    const expected = structuredClone(before);
    delete expected[1].explanation;
    expect(props.questions).toStrictEqual(expected);
    const serialized = JSON.stringify(props);
    expect(serialized).not.toContain("画面に出ない旧原稿");
    expect(JSON.parse(serialized).questions).toEqual(expected);
  });

  it("IDで参照専用になる問題や表示形式を確認できない解説はそのまま渡す", async () => {
    const both = paper()[1];
    const choice = both.choiceExplanation!;
    const missingSources = { ...choice };
    Reflect.deleteProperty(missingSources, "sources");
    const input = [
      { ...both, id: SURVEY_ASSISTANT_REFERENCE_ID },
      question(8, { explanation: "出典配列なし", choiceExplanation: missingSources }),
      question(9, { explanation: "理由不足", choiceExplanation: { ...choice, choices: choice.choices.slice(1) } }),
      question(10, { explanation: "正答不一致", choiceExplanation: choice, correctChoice: 1 }),
    ];
    const before = structuredClone(input);
    expect((await playerProps(input)).questions).toStrictEqual(before);
  });

  it("直リンクの描画、解説、採点結果、再開と見直しが原紙と一致する", async () => {
    const original = paper();
    const props = await playerProps(original, { question: original[1].id });
    function exercise(questions: readonly ExamQuestion[]) {
      localStorage.clear();
      sessionStorage.clear();
      const view = render(<ExamQuestionPlayer {...props} questions={questions} />);
      const initial = screen.getByRole("region", { name: /^問2/ }).textContent;
      const currentAnswer = () => ({
        choices: screen.getByRole("radiogroup").textContent,
        grade: screen.getByText(/あなたの回答 （1） ／ 公式正答 （3）/).textContent,
        reasons: screen.getByRole("region", { name: "選択肢ごとの解説" }).textContent,
        pdf: screen.getByRole("link", { name: /問12を確認/ }).getAttribute("href"),
      });
      expect(screen.getByRole("img", { name: "目盛りの図" })).toHaveAttribute("src", "/scale.webp");
      fireEvent.click(screen.getByRole("radio", { name: /^選択肢 1:/ }));
      expect(screen.getByRole("heading", { name: "不正解" })).toBeInTheDocument();
      expect(screen.getByText(overlay.summary)).toBeInTheDocument();
      for (const item of overlay.choices) expect(screen.getByText(item.reason)).toBeInTheDocument();
      expect(screen.getByRole("link", { name: /テスト資料/ })).toHaveAttribute("href", overlay.sources[0].url);
      expect(screen.queryByText("画面に出ない旧原稿")).toBeNull();
      const feedback = currentAnswer();
      expect(feedback.pdf).toContain("#page=8");
      view.unmount();
      const resumed = render(<ExamQuestionPlayer {...props} questions={questions} initialQuestionId={undefined} />);
      expect(screen.getByText(overlay.summary)).toBeInTheDocument();
      fireEvent.click(screen.getByRole("button", { name: "結果を見る" }));
      const results = screen.getByRole("region", { name: "結果と見直し" }).textContent;
      expect(results).toContain("公式正答で採点した1問のうち0問が正解");
      fireEvent.click(screen.getByRole("button", { name: "問2を開く" }));
      const review = currentAnswer();
      expect(review).toEqual(feedback);
      resumed.unmount();
      return { initial, feedback, results, review };
    }
    expect(exercise(props.questions)).toEqual(exercise(original));
  });

  it("旧解説、代替表示、参照専用、記述、解説なしの表示を保つ", async () => {
    const props = await playerProps(paper());
    render(<ExamQuestionPlayer {...props} />);
    const answer = () => fireEvent.click(screen.getByRole("radio", { name: /^選択肢 3:/ }));
    const next = () => fireEvent.click(screen.getByRole("button", { name: "次の問題へ" }));
    answer();
    expect(screen.getByText("通常解説のみ")).toBeInTheDocument();
    next();
    fireEvent.click(screen.getByRole("button", { name: "スキップして次へ" }));
    answer();
    expect(screen.getByText("解析失敗時の解説")).toBeInTheDocument();
    next();
    expect(screen.getByText("参照専用の解説")).toBeInTheDocument();
    next();
    fireEvent.click(screen.getByRole("button", { name: "模範解答を見る" }));
    expect(screen.getByText("記述の模範解答")).toBeInTheDocument();
    next();
    answer();
    expect(screen.getByText(/この問題の解説は準備中です/)).toBeInTheDocument();
  });
});
