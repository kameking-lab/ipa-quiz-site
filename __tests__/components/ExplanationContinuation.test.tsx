import { fireEvent, render, screen, within } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { ExplanationAccess, ExplanationContinuation, FixedQuestionNextLink } from "@/components/quiz/ExplanationContinuation";
import type { PracticeAccess } from "@/lib/billing/practice-contract";
import { posthogCapture } from "@/lib/posthog";

vi.mock("@/lib/posthog", () => ({ posthogCapture: vi.fn() }));

const access: PracticeAccess = {
  kind: "guest", remaining: 0, freeDaily: 10, retryAfter: null, resetAt: "2026-12-12T00:00:00+09:00",
};
const destinations = {
  nextHref: "/q/ap/2025-spring/am/q2", nextQuestionId: "ap-example-q2", topic: { href: "/quiz?mode=topic&question=ap-example-q3", questionId: "ap-example-q3" },
};
const continuation = <ExplanationContinuation questionId="ap-example-q1" exam="ap" answered destinations={destinations} />;

it("shows a zero balance for free users and hides the balance for paid members", () => {
  const { rerender } = render(<ExplanationAccess.Provider value={null}>{continuation}</ExplanationAccess.Provider>);
  const nav = screen.getByRole("navigation", { name: "解説のあとに学ぶ" });
  const quotaRow = within(nav).getByRole("paragraph");
  expect(quotaRow).toHaveClass("min-h-5");
  expect(quotaRow).toBeEmptyDOMElement();
  rerender(<ExplanationAccess.Provider value={access}>{continuation}</ExplanationAccess.Provider>);
  expect(screen.getByText("今日あと0問無料")).toBeVisible();
  rerender(<ExplanationAccess.Provider value={{ ...access, kind: "trial", remaining: 3 }}>{continuation}</ExplanationAccess.Provider>);
  expect(screen.getByText("今日あと3問無料")).toBeVisible();
  rerender(<ExplanationAccess.Provider value={{ ...access, kind: "pass", remaining: null }}>{continuation}</ExplanationAccess.Provider>);
  expect(quotaRow).toBeEmptyDOMElement();
});

it("tracks both destinations with the question and answer state", () => {
  render(continuation);
  const next = screen.getByRole("link", { name: "次の問題へ" });
  const topic = screen.getByRole("link", { name: "この分野を続けて解く" });
  expect(next).toHaveAttribute("href", destinations.nextHref);
  expect(topic).toHaveAttribute("href", destinations.topic.href);
  for (const link of [next, topic]) {
    link.addEventListener("click", event => event.preventDefault());
    fireEvent.click(link);
  }
  const event = { exam: "ap", questionId: "ap-example-q1", answered: true, variant: "explanation_footer" };
  expect(posthogCapture).toHaveBeenCalledWith("explanation_continuation_clicked", {
    ...event, action: "next_question", destination: destinations.nextHref, nextQuestionId: destinations.nextQuestionId,
  });
  expect(posthogCapture).toHaveBeenCalledWith("explanation_continuation_clicked", {
    ...event, action: "continue_topic", destination: destinations.topic.href, nextQuestionId: destinations.topic.questionId,
  });
});

it("links back to the paper at the last question", () => {
  render(<ExplanationContinuation questionId="ap-example-q80" exam="ap" answered destinations={{ nextHref: "/ap/2025-spring" }} />);
  expect(screen.getByRole("link", { name: "年度の問題一覧へ戻る" })).toHaveAttribute("href", "/ap/2025-spring");
});


it("records fixed-navigation clicks with the current answer state", () => {
  const link = <FixedQuestionNextLink className="" exam="ap" questionId="ap-example-q1"
    nextHref={destinations.nextHref} nextQuestionId={destinations.nextQuestionId}>次の問題へ</FixedQuestionNextLink>;
  const { rerender } = render(<main>{link}</main>);
  const next = screen.getByRole("link", { name: "次の問題へ" });
  next.addEventListener("click", event => event.preventDefault());
  fireEvent.click(next);
  const props = { exam: "ap", questionId: "ap-example-q1", variant: "fixed_navigation", action: "next_question",
    destination: destinations.nextHref, nextQuestionId: destinations.nextQuestionId };
  expect(posthogCapture).toHaveBeenLastCalledWith("explanation_continuation_clicked", { ...props, answered: false });
  rerender(<main><div data-question-answered="true" />{link}</main>);
  fireEvent.click(screen.getByRole("link", { name: "次の問題へ" }), { ctrlKey: true });
  expect(posthogCapture).toHaveBeenLastCalledWith("explanation_continuation_clicked", { ...props, answered: true });
});
