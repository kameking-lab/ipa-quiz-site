import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { QuizClient } from "@/app/quiz/QuizClient";
import { AP_QUESTIONS_2025_SPRING } from "@/data/questions/ap/by-year/2025-spring";
import { posthogCapture } from "@/lib/posthog";

vi.mock("next/navigation", () => ({ useRouter: () => ({ push: vi.fn() }) }));
vi.mock("@/lib/posthog", () => ({ posthogCapture: vi.fn() }));

const [first, second] = AP_QUESTIONS_2025_SPRING;
const poolIds = [first.id, second.id];
const topic = { href: `/quiz?mode=topic&question=${second.id}`, questionId: second.id };
const access = { kind: "guest", remaining: 1, freeDaily: 10, resetAt: "2026-12-12T00:00:00+09:00", retryAfter: null };

beforeEach(() => {
  window.history.replaceState(null, "", "/quiz?mode=year&exam=ap");
  sessionStorage.clear();
  localStorage.clear();
  vi.clearAllMocks();
});
afterEach(() => { cleanup(); vi.unstubAllGlobals(); });

it.each(["explanation_footer", "keyboard", "daily_limit"] as const)(
  "separates the %s operation from reaching a granted next question", async interaction => {
    const calls: string[] = [];
    vi.stubGlobal("fetch", vi.fn(async (url: string, init?: RequestInit) => {
      if (url !== "/api/billing/question") return Response.json({});
      const { id } = JSON.parse(String(init?.body));
      calls.push(id);
      if (id === first.id) return Response.json({ question: first, access });
      if (interaction === "daily_limit") return Response.json({ error: "daily_limit", access: { ...access, remaining: 0 } }, { status: 429 });
      return Response.json({ question: second, access: { ...access, remaining: 0 } });
    }));

    render(<QuizClient billingGateEnabled poolIds={poolIds} mode="year" backHref="/ap" resolveTopic={async () => topic} />);
    fireEvent.click((await screen.findAllByRole("radio"))[0]);
    const continuation = screen.getByRole("navigation", { name: "解説のあとに学ぶ" });
    expect(within(continuation).getByText("今日あと1問無料")).toBeVisible();
    expect(await within(continuation).findByRole("link", { name: "この分野を続けて解く" })).toHaveAttribute("href", topic.href);

    const variant = interaction === "explanation_footer" ? interaction : "keyboard";
    if (variant === "keyboard") fireEvent.keyDown(document.body, { key: "ArrowRight" });
    else fireEvent.click(within(continuation).getByRole("button", { name: "次の問題へ" }));

    const click = { action: "next_question", answered: true, variant, questionId: first.id,
      nextQuestionId: second.id, destination: `/quiz?mode=year&exam=ap&question=${second.id}`, exam: "ap" };
    expect(posthogCapture).toHaveBeenCalledWith("explanation_continuation_clicked", click);
    if (interaction === "daily_limit") {
      expect(await screen.findByRole("heading", { name: "初めての毎月更新なら7日間無料" })).toBeVisible();
      expect(posthogCapture).not.toHaveBeenCalledWith("explanation_continuation_reached", expect.anything());
    } else {
      await waitFor(() => expect(posthogCapture).toHaveBeenCalledWith("explanation_continuation_reached", click));
      expect(await screen.findByText(/範囲で単調に増加する連続関数/)).toBeVisible();
    }
    expect(location.pathname).toBe("/quiz");
    expect(new URL(location.href).searchParams.get("question")).toBe(second.id);
    expect(calls).toEqual(poolIds);
  },
);
