import { act, cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { QuizSession } from "@/app/quiz/QuizSession";

const practice = vi.hoisted(() => vi.fn());
vi.mock("@/mobile/shared/contracts", () => ({nativeClient: () => true}));
vi.mock("@/lib/billing/guest-client", () => ({fetchPracticeQuestion: practice, PracticeRequestError: class extends Error {}}));
vi.mock("@/lib/motivation/session", () => ({startSession: vi.fn()}));
vi.mock("@/components/account/AccountNavigation", () => ({useAccountStatus: () => "authenticated"}));

function showQuiz() {
  render(<QuizSession poolIds={["q1", "q2"]} mode="year" backHref="/" fixedBatch
    Player={({question, onNext, onPrevious}) => <>
      <p>{question?.question}</p>
      <button onClick={onNext}>next</button>
      <button onClick={onPrevious}>previous</button>
    </>} />);
}
function grant(id: string, owner: string) {
  return {question:{id, question:owner + "-" + id}, access:{kind:"pass"}};
}

beforeEach(() => {
  window.history.replaceState({}, "", "/quiz");
  practice.mockReset().mockImplementation(async (id: string) => grant(id,"A"));
});
afterEach(cleanup);

it.each(["mobile:entitlement-changed","mobile:offline-rights-changed"])("drops displayed and previous grants on %s", async event => {
  showQuiz();
  await screen.findByText("A-q1");
  fireEvent.click(screen.getByText("next"));
  await screen.findByText("A-q2");
  let finish!: (value: unknown) => void;
  practice.mockImplementationOnce(() => new Promise(resolve => {finish = resolve;}))
    .mockImplementation(async (id: string) => grant(id,"B"));
  act(() => { window.dispatchEvent(new Event(event)); });
  expect(screen.queryByText("A-q2")).toBeNull();
  await act(async () => finish(grant("q2","B")));
  await screen.findByText("B-q2");
  fireEvent.click(screen.getByText("previous"));
  expect(screen.queryByText("A-q1")).toBeNull();
  await screen.findByText("B-q1");
  expect(practice.mock.calls.map(([id]) => id)).toEqual(["q1","q2","q2","q1"]);
});

it("cancels late reads during exchange, retries on failure and stays closed at logout", async () => {
  let finish!: (value: unknown) => void;
  practice.mockImplementationOnce(() => new Promise(resolve => {finish = resolve;}));
  showQuiz();
  const signal = practice.mock.calls[0][2] as AbortSignal;
  act(() => {
    window.dispatchEvent(new Event("mobile:session-changing"));
    window.dispatchEvent(new Event("mobile:offline-rights-changed"));
  });
  expect(signal.aborted).toBe(true);
  await act(async () => finish(grant("q1","old")));
  expect(screen.queryByText("old-q1")).toBeNull();
  expect(practice).toHaveBeenCalledOnce();
  act(() => { window.dispatchEvent(new Event("mobile:session-unchanged")); });
  await screen.findByText("A-q1");
  act(() => {
    window.dispatchEvent(new Event("mobile:signing-out"));
    window.dispatchEvent(new Event("mobile:offline-rights-changed"));
    window.dispatchEvent(new Event("mobile:session-unchanged"));
  });
  expect(screen.queryByText("A-q1")).toBeNull();
  expect(practice).toHaveBeenCalledTimes(2);
});
