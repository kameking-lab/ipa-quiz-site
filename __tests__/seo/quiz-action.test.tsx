import { fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { QuizAction } from "@/components/navigation/QuizAction";

const push = vi.hoisted(() => vi.fn());
vi.mock("next/navigation", () => ({ useRouter: () => ({ push }) }));
it("preserves the complete session URL and starts it only on activation", () => {
  const href = "/quiz?mode=random&exam=ip&question=ip-q1";
  render(<QuizAction href={href} className="practice">この子と始める</QuizAction>);
  expect(screen.queryByRole("link")).toBeNull();
  expect(push).not.toHaveBeenCalled();
  fireEvent.click(screen.getByRole("button", { name: "この子と始める" }));
  expect(push).toHaveBeenCalledWith(href);
});
