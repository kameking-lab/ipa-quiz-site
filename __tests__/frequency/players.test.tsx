import { act, cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { AuthorizedContent } from "@/mobile/shared/AuthorizedContent";
import { FrequentLibrary } from "@/app/quiz/FrequentLibrary";
import { QuizFromUrl } from "@/app/quiz/QuizFromUrl";
import { QuizSession } from "@/app/quiz/QuizSession";
import { strictContentGateEnabled } from "@/lib/billing/content-policy";
import { QuestionPageAnswerCard } from "@/components/quiz/QuestionAnswerCard";
import { QuizPlayer } from "@/components/quiz/QuizPlayer";
import { FrequencyLevel } from "@/components/frequency/QuestionFrequency";
import { shuffleChoices } from "@/lib/questions/filter";
import { projectQuestionFrequency } from "@/lib/frequency/data";
import { readFrequentPosition, writeFrequentPosition } from "@/lib/frequency/resume";
import { fixtureData, fixtureQuestion, QUESTION_ID, REVISION } from "./v2-fixture";
import type { ExamQuestion } from "@/lib/exam-library-model";

const exam = "rodo-anzen-consultant";
const frequency = projectQuestionFrequency(fixtureData(), QUESTION_ID)!;
const question = { ...fixtureQuestion, frequency };
const mockNavigate = vi.hoisted(() => vi.fn());
vi.mock("next/navigation", () => ({ useRouter: () => ({ push: mockNavigate, replace: mockNavigate, prefetch: mockNavigate }),
  usePathname: () => "/quiz", useSearchParams: () => new URLSearchParams(location.search) }));
vi.mock("@/components/exam-library/exam-copilot", () => ({ ExamLibraryCopilot: () => null }));

beforeEach(() => {
  window.history.replaceState(null, "", "/quiz");
  localStorage.clear();
  sessionStorage.clear();
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  vi.unstubAllEnvs();
});

it.each([true, false])("通常資格の頻出順で厳格ゲートのときだけ追加枠を案内しない (strict=%s)", async strict => {
  vi.stubEnv("WEB_STRICT_CONTENT_GATE", String(strict));
  vi.stubEnv("FEEDBACK_UNLOCK_ENABLED", "true");
  window.history.replaceState(null, "", "/quiz?mode=frequent&exam=kenchikushi1");
  const access = { kind: "trial", freeDaily: 10, remaining: 0, resetAt: "2026-12-16T15:00:00Z", retryAfter: null };
  window.__quizPoolRequests = new Map([["/assets/quiz/pools/test/kenchikushi1.frequent", {
    value: [QUESTION_ID], promise: Promise.resolve([QUESTION_ID]),
  }]]);
  const fetcher = vi.fn<typeof fetch>(async input => {
    if (input === "/api/billing/question") return Response.json({ error: "daily_limit", access }, { status: 429 });
    if (input === "/api/feedback-unlock") return Response.json({ eligible: true, submitted: false, remaining: 0 });
    return Response.json({});
  });
  vi.stubGlobal("fetch", fetcher);
  try {
    render(<QuizFromUrl revision="test" billingGateEnabled frequencyModes={{ kenchikushi1: REVISION }}
      strictContentGate={strictContentGateEnabled()} />);
    await screen.findByRole("heading", { name: "今日の無料10問はここまで" });
    if (strict) {
      expect(screen.queryByRole("button", { name: /意見を送ってあと10問/ })).toBeNull();
      expect(fetcher.mock.calls.some(([input]) => input === "/api/feedback-unlock")).toBe(false);
    } else {
      expect(await screen.findByRole("button", { name: /意見を送ってあと10問/ })).toBeVisible();
    }
  } finally {
    delete window.__quizPoolRequests;
  }
});

it("通常の問題ページは正答を見る操作で根拠を出さず、解答を確定すると出す", () => {
  const mount = () => render(<>
    <FrequencyLevel frequency={question.frequency} />
    <QuestionPageAnswerCard question={question} explanation="解説" explanationSupplement={null}
      source={null} destinations={{ nextHref: "/kenchikushi1" }} />
  </>);
  const before = mount();
  expect(screen.getByRole("group", { name: "この資格の中での出やすさ 特によく出る" })).toBeVisible();
  expect(screen.queryByText(/正誤の反転あり/)).toBeNull();
  expect(screen.queryByRole("region", { name: "頻出度の根拠" })).toBeNull();
  fireEvent.click(screen.getByRole("button", { name: "採点せずに答えだけ見る" }));
  expect(screen.queryByRole("region", { name: "頻出度の根拠" })).toBeNull();
  before.unmount();
  mount();
  fireEvent.click(screen.getByRole("radio", { name: /記述その二/ }));
  expect(screen.getByRole("region", { name: "頻出度の根拠" })).toBeVisible();
  expect(screen.getAllByText(/○2回・×1回/u).length > 0).toBe(true);
});

it("QuizPlayer では解答前のDOMにヒントが存在せず、数字キーで確定すると表示する", () => {
  const view = render(<QuizPlayer question={question} index={0} total={2} mode="frequent" exam={question.exam}
    backHref="/kenchikushi1" onNext={() => {}} />);
  expect(screen.getByRole("group", { name: /この資格の中での出やすさ/ })).toBeVisible();
  expect(view.container).not.toHaveTextContent("正誤の反転あり");
  expect(view.container).not.toHaveTextContent(frequency.evidence!);
  fireEvent.keyDown(screen.getByRole("radio", { name: /記述その二/ }), { key: "2" });
  expect(screen.getByRole("region", { name: "頻出度の根拠" })).toBeVisible();
  expect(view.container).toHaveTextContent("正誤の反転あり");
});

it("並べ替え後の演習では元の肢と根拠が対応する", () => {
  vi.spyOn(Math, "random").mockReturnValue(0);
  const shuffled = shuffleChoices({ ...question, exam: "ap" });
  const key = Object.entries(shuffled.choices!).find(([, text]) => text === question.choices!.イ)![0];
  render(<QuizPlayer question={shuffled} index={0} total={2} mode="random" exam="ap" backHref="/ap" onNext={() => {}} />);
  expect(screen.queryByText(/正誤の反転あり/)).toBeNull();
  const choice = screen.getByRole("radio", { name: /記述その二/ });
  fireEvent.click(choice);
  expect(screen.getByRole("radio", { name: /記述その二/ }).parentElement).toHaveTextContent(/同じ判断が3回・正誤の反転あり\s+○2回・×1回/u);
  expect(screen.getByText(`肢${key}は2025年度 問3 肢アと正誤が反転`)).toBeVisible();
});

it("○×問題も原記述の頻出度は解答後に一度だけ出す。空なら段階だけ出す", () => {
  const line = "同じ記述が2回　○2回";
  const binary = { ...question, exam: "kikai-hozen3" as const, choices: { ア: "○", イ: "×" },
    frequency: { ...frequency, evidence: undefined, choices: { stem: { line } } } };
  const view = render(<QuizPlayer question={binary} index={0} total={2} mode="year" exam={binary.exam} backHref="/kikai-hozen3" onNext={() => {}} />);
  expect(screen.queryByText(/同じ記述が2回.*○2回/u)).toBeNull();
  fireEvent.click(screen.getAllByRole("radio")[0]);
  expect(screen.getAllByText(/同じ記述が2回.*○2回/u)).toHaveLength(1);
  view.unmount();
  render(<QuizPlayer question={{ ...binary, frequency: { ...binary.frequency, choices: {} } }} index={1} total={2}
    mode="year" exam={binary.exam} backHref="/kikai-hozen3" onNext={() => {}} />);
  fireEvent.click(screen.getAllByRole("radio")[0]);
  expect(screen.queryByRole("region", { name: "頻出度の根拠" })).toBeNull();
  expect(screen.getByRole("group", { name: /この資格の中での出やすさ/ })).toBeVisible();
});

it.each(["guest", "pass"] as const)("通常資格の頻出順は表示中の1問だけ開き、版別に再開する (%s)", async kind => {
  const exam = fixtureQuestion.exam;
  window.history.replaceState(null, "", `/quiz?mode=frequent&exam=${exam}`);
  const ids = [1, 2, 3].map(qNumber => QUESTION_ID.replace(/q1$/u, `q${qNumber}`));
  const variants = ids.map((id, i) => ({
    ...question, id, qNumber: i + 1, question: `頻出順の問題その${i + 1}`,
    frequency: { ...frequency, evidence: `頻出根拠その${i + 1}` },
  }));
  writeFrequentPosition(exam, "old", ids[2]);
  if (kind === "pass") writeFrequentPosition(exam, REVISION, ids[1]);
  const requests: { id: string; shuffle: boolean }[] = [];
  vi.stubGlobal("fetch", vi.fn<typeof fetch>(async (input, init) => {
    if (input !== "/api/billing/question") return Response.json({});
    const packet = JSON.parse(String(init?.body));
    requests.push(packet);
    const access = { kind, freeDaily: 10, remaining: kind === "guest" ? 0 : null, resetAt: "2026-12-16T15:00:00Z", retryAfter: null };
    if (kind === "guest" && requests.length > 1) return Response.json({ error: "daily_limit", access }, { status: 429 });
    return Response.json({ question: variants.find(q => q.id === packet.id), access });
  }));
  render(<QuizSession Player={QuizPlayer} exam={exam} mode="frequent" backHref={`/${exam}`}
    billingGateEnabled poolIds={ids} frequencyRevision={REVISION} />);
  const start = kind === "guest" ? 0 : 1;
  await screen.findByText(variants[start].question);
  expect(requests).toEqual([{ id: ids[start], shuffle: false }]);
  expect(screen.queryByText(variants[start].frequency.evidence)).toBeNull();
  fireEvent.click(screen.getByRole("radio", { name: /記述その二/ }));
  expect(screen.getByText(variants[start].frequency.evidence)).toBeVisible();
  fireEvent.click(screen.getAllByRole("button", { name: "次の問題へ" })[0]);
  if (kind === "guest") await screen.findByRole("heading", { name: "今日の無料10問はここまで" });
  else {
    await screen.findByText(variants[start + 1].question);
    expect(screen.queryByText(variants[start + 1].frequency.evidence)).toBeNull();
    expect(screen.queryByText(variants[start].frequency.evidence)).toBeNull();
    fireEvent.click(screen.getByRole("radio", { name: /記述その二/ }));
    expect(screen.getByText(variants[start + 1].frequency.evidence)).toBeVisible();
  }
  expect(requests).toEqual([{ id: ids[start], shuffle: false }, { id: ids[start + 1], shuffle: false }]);
  expect(readFrequentPosition(exam, REVISION)).toBe(ids[start + 1]);
});

const papers = ["cskohyo-CS20251901", "cskohyo-20261020-safety-law"];
const items = papers.map((paperId, i) => ({
  id: `${paperId}-q1`, paperId, paperTitle: `試験回 ${i + 1}`, number: 1, choiceCount: 3,
  answerAuthority: "official" as const, pdfUrl: "https://example.invalid/source", indexUrl: "/e-learning/exams",
}));
const rows: ExamQuestion[] = items.map((item, i) => ({
  id: item.id, text: `問題本文 ${i + 1}`, number: item.number, images: [], correctChoice: 2,
  choiceCount: item.choiceCount, answerAuthority: "official",
  frequency: { ...frequency, evidence: `根拠 ${i + 1}`, choices: { "2": frequency.choices["イ"] } },
}));

function libraryGrants(kind: "guest" | "pass", remaining: number) {
  const access = { kind, freeDaily: 10, remaining: kind === "pass" ? null : remaining, resetAt: "2026-12-16T15:00:00Z", retryAfter: null };
  const grants: [string, string | null, boolean][] = [];
  let continued: (() => void) | undefined;
  let hold = false;
  const fetcher = vi.fn<typeof fetch>(async (url, init) => {
    if (url !== "/api/billing/question") return Response.json({});
    const { id, shuffle } = JSON.parse(String(init?.body));
    grants.push([id, new Headers(init?.headers).get("X-Kakomon-Paper"), shuffle]);
    if (hold) await new Promise<void>(resolve => { continued = resolve; });
    if (kind === "guest" && grants.length > remaining) {
      return Response.json({ error: "daily_limit", access: { ...access, remaining: 0 } }, { status: 429 });
    }
    return Response.json({ question: rows.find(row => row.id === id), access: { ...access, remaining: kind === "guest" ? remaining - grants.length : null } });
  });
  vi.stubGlobal("fetch", fetcher);
  return { grants, hold: () => { hold = true; }, release: () => continued?.() };
}

it("安全コンサルタントは通常演習と同じ枠で残り1問を開き、次の試験回で上限を表示する", async () => {
  window.history.replaceState(null, "", `/quiz?mode=frequent&exam=${exam}`);
  const { grants } = libraryGrants("guest", 1);
  render(<FrequentLibrary items={items} revision={REVISION} allowFeedback />);
  await screen.findByText("問題本文 1");
  expect(grants).toEqual([[items[0].id, papers[0], false]]);
  expect(screen.queryByText("根拠 1")).toBeNull();
  fireEvent.click(screen.getByRole("radio", { name: /^選択肢 2:/ }));
  expect(screen.getByText("根拠 1")).toBeVisible();
  fireEvent.click(screen.getByRole("button", { name: "次の問題へ" }));
  await screen.findByRole("heading", { name: "今日の無料10問はここまで" });
  expect(grants).toEqual([[items[0].id, papers[0], false], [items[1].id, papers[1], false]]);
  expect(screen.queryByText("問題本文 2")).toBeNull();
  expect(screen.queryByText("根拠 1")).toBeNull();
  expect(readFrequentPosition(exam, REVISION)).toBe(items[1].id);
});

it("会員は試験回をまたげる。問題切替中と次の解答前は根拠を出さない", async () => {
  const request = libraryGrants("pass", 0);
  render(<FrequentLibrary items={items} revision={REVISION} allowFeedback />);
  await screen.findByText("問題本文 1");
  fireEvent.click(screen.getByRole("radio", { name: /^選択肢 2:/ }));
  request.hold();
  fireEvent.click(screen.getByRole("button", { name: "次の問題へ" }));
  expect(screen.queryByText("根拠 1")).toBeNull();
  await waitFor(() => expect(request.grants).toHaveLength(2));
  await act(async () => request.release());
  await screen.findByText("問題本文 2");
  expect(screen.queryByText("根拠 2")).toBeNull();
  fireEvent.click(screen.getByRole("radio", { name: /^選択肢 2:/ }));
  expect(screen.getByText("根拠 2")).toBeVisible();
});

it("試験ライブラリの再開位置を資格とデータ版で分ける", async () => {
  const { grants } = libraryGrants("pass", 0);
  writeFrequentPosition(exam, REVISION, items[1].id);
  writeFrequentPosition(exam, "old", items[0].id);
  render(<FrequentLibrary items={items} revision={REVISION} allowFeedback />);
  await screen.findByText("問題本文 2");
  expect(grants).toEqual([[items[1].id, papers[1], false]]);
});

it("共通の認可済みモバイル表示でも、問題取得後の解答確定から根拠を表示する", async () => {
  window.history.replaceState(null, "", `/e-learning/exams/${papers[0]}`);
  libraryGrants("pass", 0);
  const item = items[0];
  render(<AuthorizedContent paper={item.paperId} items={[{ id: item.id, title: "問1" }]}
    paperIndex={[{ ...item, scorable: true }]} />);
  expect(screen.queryByText("根拠 1")).toBeNull();
  await screen.findByRole("group", { name: /この資格の中での出やすさ/ });
  expect(screen.queryByText("根拠 1")).toBeNull();
  fireEvent.click(screen.getByRole("radio", { name: /^選択肢 2:/ }));
  expect(screen.getByText("根拠 1")).toBeVisible();
});
