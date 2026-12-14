import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { POST } from "@/app/api/copilot/route";
import { ExplanationCard } from "@/components/quiz/ExplanationCard";
import { QuestionPageAnswerCard } from "@/components/quiz/QuestionAnswerCard";
import { StreamQuizPlayer } from "@/components/quiz/stream/StreamQuizPlayer";
import { DB_QUESTIONS_2019_AUTUMN_AM1 } from "@/data/questions/db/by-year/2019-autumn-am1";
import { FE_QUESTIONS_2024_CBT_KAMOKU_A } from "@/data/questions/fe/by-year/2024-cbt-kamoku-a";
import { QUICK_ACTIONS } from "@/lib/ai/prompts";
import * as provider from "@/lib/ai/provider";
import type { Question } from "@/lib/questions/types";

const question = FE_QUESTIONS_2024_CBT_KAMOKU_A.find(q => q.qNumber === 4)!;
const table = DB_QUESTIONS_2019_AUTUMN_AM1.find(q => q.qNumber === 24)!;
const label = "AIに違いを一言で聞く";
const answer = "修理に900時間かかる場合、故障までの時間が3,000時間のままなら約77％、3,600時間に延びると80％です。";
const generate = vi.fn<provider.LLMProvider["streamChat"]>();
const grounded = vi.fn();
const send = vi.fn(async (url: string, init?: RequestInit) => {
  if (url !== "/api/copilot") return Response.json({});
  return POST(new Request("https://example.test/api/copilot", init));
});
vi.mock("next/navigation", () => ({
  useRouter: () => ({ push: vi.fn(), replace: vi.fn(), prefetch: vi.fn(), back: vi.fn() }),
}));
vi.mock("@/lib/copilot/source", () => ({
  getCopilotSource: () => ({ getQuestion: (id: string) => [question, table].find(q => q.id === id) }),
}));
vi.mock("@/lib/copilot/rag-pipeline", () => ({
  runCopilotRAGPipeline: ({ question }: { question: Question }) => ({
    ragResult: { passages: [{ doc: { id: "q:" + question.id } }], topScore: 30, rerankerUsed: "none" },
    hasGrounding: grounded(), ragDirective: null, ragContextBlock: "",
    citationFooter: "\n---\n**参照資料（引用番号に対応）**\n- [1] [問題](/q/fe)",
  }),
}));
vi.mock("@/lib/ai/access-server", () => ({ resolveAiAccess: () => ({ kind: "legacy" }) }));
vi.mock("@/lib/ai/normal-use-server", () => ({ checkAiNormalUse: () => ({ ok: true }) }));
vi.mock("@/lib/monitoring/sentry", () => ({ captureException: vi.fn() }));

beforeEach(() => {
  vi.stubEnv("GEMINI_API_KEY", "");
  vi.spyOn(provider, "getProvider").mockResolvedValue({ name: "mock", streamChat: generate });
  vi.stubGlobal("fetch", send);
  grounded.mockReturnValue(true);
  generate.mockImplementation(async function* (params) {
    yield '{"status":"compared","sentence":"';
    yield answer + '[1]"}';
    params.onComplete?.({ finishReason: "STOP", truncated: false });
  });
});

afterEach(() => {
  vi.restoreAllMocks();
  vi.clearAllMocks();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

function result(q: Question = question, selected = "ウ", isCorrect = false) {
  return <ExplanationCard question={q} isCorrect={isCorrect} selected={selected} onNext={vi.fn()} />;
}

it("個別ページでは誤答後にだけ表示し、押したときだけ掲載データで一文を求める", async () => {
  render(<QuestionPageAnswerCard question={question} explanation={<p>{question.explanation}</p>} explanationSupplement={null} source={null} destinations={{ nextHref: "/fe/2024-cbt" }} />);
  expect(screen.queryByText(label)).toBeNull();
  fireEvent.click(screen.getByRole("radio", { name: /選択肢 ウ/ }));
  const button = screen.getByRole("button", { name: label });
  expect(send.mock.calls.filter(([url]) => url === "/api/copilot")).toHaveLength(0);
  fireEvent.click(button);
  expect(button).toBeDisabled();
  fireEvent.click(button);
  expect(await screen.findByText(answer)).toBeVisible();
  expect(screen.getByText(question.explanation)).toBeVisible();
  expect(screen.queryByText(/参照資料|\[1\]/)).toBeNull();
  expect(generate).toHaveBeenCalledOnce();
  const { system, messages, responseMimeType } = generate.mock.calls[0][0];
  expect(responseMimeType).toBe("application/json");
  for (const text of [question.question, question.explanation, "ア: 69", "イ: 73", "ウ: 77", "エ: 80", "## 正解\nエ", "選択: ウ / 不正解"]) {
    expect(system).toContain(text);
  }
  expect(messages).toHaveLength(1);
  expect(messages[0].content).toContain(QUICK_ACTIONS["why-wrong"].prompt(question));
  expect(messages[0].content).toMatch(/一文.*決めつけず.*根拠不足/);
});

it("標準のgetProvider経由でモックの比較結果を表示する", async () => {
  vi.mocked(provider.getProvider).mockRestore();
  render(result());
  fireEvent.click(screen.getByText(label));
  expect(await screen.findByText(/（モック）選んだ答えと正解の違い/)).toBeVisible();
  expect(screen.queryByText(/compared|\[1\]/)).toBeNull();
  expect(generate).not.toHaveBeenCalled();
});

it.each(["ウ", "エ"])("ストリーム学習で%sを選ぶと誤答時のみ表示し、自動送信しない", key => {
  render(<StreamQuizPlayer questions={[question]} />);
  expect(screen.queryByText(label)).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: new RegExp("^" + key) }));
  expect(screen.getByRole("region", { name: "ストリームの解説" })).toBeVisible();
  if (key === "ウ") expect(screen.getByRole("button", { name: label })).toBeEnabled();
  else expect(screen.queryByText(label)).toBeNull();
  expect(send.mock.calls.filter(([url]) => url === "/api/copilot")).toHaveLength(0);
});

it("本文に転記済みの表と選択肢別解説を比較に含める", async () => {
  const comparison = "27は重みを掛けた実績点の合計で、達成率は満点の75点に対する割合なので36％です。";
  generate.mockImplementationOnce(async function* (params) {
    yield JSON.stringify({ status: "compared", sentence: comparison + "[1]" });
    params.onComplete?.({ finishReason: "STOP", truncated: false });
  });
  render(result(table, "ア"));
  fireEvent.click(screen.getByText(label));
  expect(await screen.findByText(comparison)).toBeVisible();
  const { system } = generate.mock.calls[0][0];
  expect(system).toContain(table.question);
  expect(system).toContain(table.choiceExplanations!.ア);
  expect(system).toContain(table.choiceExplanations!.イ);
});

it("正解・答えだけの表示・午後・五択・複数選択・解説未整備では送信ボタンを出さない", () => {
  const view = render(result(question, "エ", true));
  expect(screen.queryByText(label)).toBeNull();
  for (const patch of [
    { session: "pm" }, { session: "kamoku-b" }, { choices: { ...question.choices, オ: "90" } },
    { imageUrls: ["/figure.png"] }, { choiceImageUrls: { ウ: "/choice.png" } },
    { requiredSelections: 2 }, { needsReview: true }, { explanation: "正解はエです。" }, { hasImage: true },
  ] satisfies Partial<Question>[]) {
    view.rerender(result({ ...question, ...patch }));
    expect(screen.queryByText(label)).toBeNull();
  }
  view.rerender(<QuestionPageAnswerCard question={question} explanation={null} explanationSupplement={null} source={null} destinations={{ nextHref: "/fe/2024-cbt" }} />);
  fireEvent.click(screen.getByRole("button", { name: /答えだけ見る/ }));
  expect(screen.queryByText(label)).toBeNull();
});

it("クイズで選択肢を並べ替えた場合も、原本に戻して本人の選択と正解を照合する", async () => {
  render(result({ ...question, choices: { ア: "77", イ: "80", ウ: "69", エ: "73" }, answer: "イ" }, "ア"));
  fireEvent.click(screen.getByText(label));
  expect(await screen.findByText(answer)).toBeVisible();
  const { system } = generate.mock.calls[0][0];
  expect(system).toContain("ウ: 77");
  expect(system).toContain("エ: 80");
  expect(system).toContain("選択: ウ / 不正解");
  expect(system).toContain("## 正解\nエ");
});

it.each(["上限", "通信失敗", "出典なし", "掲載データ不一致", "根拠不足", "引用なし", "途中終了", "生成失敗"])("%sでは元の解説と次へ進む操作を保つ", async reason => {
  if (reason === "上限") send.mockResolvedValueOnce(Response.json({ error: "ai_daily_quota_exhausted" }, { status: 429 }));
  if (reason === "通信失敗") send.mockRejectedValueOnce(new TypeError("offline"));
  if (reason === "出典なし") grounded.mockReturnValue(false);
  generate.mockImplementation(async function* (params) {
    yield reason === "根拠不足" ? '{"status":"insufficient"}'
      : JSON.stringify({ status: "compared", sentence: reason === "引用なし" ? answer : answer + "[1]" });
    if (reason === "生成失敗") throw new Error("provider error");
    const truncated = reason === "途中終了";
    params.onComplete?.({ finishReason: truncated ? "MAX_TOKENS" : "STOP", truncated });
  });
  render(result(reason === "掲載データ不一致" ? { ...question, choices: { ...question.choices, ウ: "別の数値" } } : question));
  fireEvent.click(screen.getByText(label));
  await waitFor(() => expect(screen.queryByText("比較中…")).toBeNull());
  expect(screen.getByText(question.explanation)).toBeVisible();
  expect(screen.getByRole("button", { name: "次の問題へ" })).toBeEnabled();
  expect(screen.queryByText(/修理に900時間|根拠不足|エラー|途中終了|出典未確認|insufficient|^AI$/)).toBeNull();
  expect(generate).toHaveBeenCalledTimes(["根拠不足", "引用なし", "途中終了", "生成失敗"].includes(reason) ? 1 : 0);
});

it("次の問題に移ったら通信を中止し、遅れた応答を表示しない", async () => {
  const pending = Promise.withResolvers<Response>();
  send.mockReturnValueOnce(pending.promise);
  const view = render(result());
  fireEvent.click(screen.getByText(label));
  const signal = send.mock.calls[0][1]?.signal;
  view.rerender(result({ ...question, id: "next" }));
  expect(signal?.aborted).toBe(true);
  await act(async () => pending.resolve(new Response(answer)));
  expect(screen.queryByText(answer)).toBeNull();
  expect(screen.getByText(label)).toBeEnabled();
});
