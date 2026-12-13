import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { DeferredLayoutWidgets } from "@/components/DeferredLayoutWidgets";
import { QuestionPageAnswerCard } from "@/components/quiz/QuestionAnswerCard";
import { AP_QUESTIONS_2023_SPRING } from "@/data/questions/ap/by-year/2023-spring";

const missing = vi.hoisted(() => vi.fn());
vi.mock("@/components/KeyboardShortcutsHelp", () => {
  missing();
  throw new Error("offline: deferred chunk evicted");
});
vi.mock("@/components/motivation/BadgeTracker",()=>({BadgeTracker:()=>null}));
vi.mock("@/lib/streak/StreakTracker",()=>({StreakTracker:()=>null}));
vi.mock("@/components/pet/PetCloudSync",()=>({PetCloudSync:()=>null}));
vi.mock("@/components/sync/CloudSyncAutoSync",()=>({CloudSyncAutoSync:()=>null}));
vi.mock("@/components/ui/Toaster",()=>({Toaster:()=>null}));

afterEach(()=>{
  cleanup();
  localStorage.clear();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});
it("shows offline navigation before idle widgets start and removes it on reconnect", () => {
  vi.stubGlobal("requestIdleCallback", vi.fn(() => 1));
  vi.stubGlobal("cancelIdleCallback", vi.fn());
  vi.spyOn(navigator, "onLine", "get").mockReturnValue(false);
  render(<DeferredLayoutWidgets />);
  expect(screen.getByText("オフライン中")).toBeVisible();
  expect(screen.getByRole("link", { name: "演習可能な問題を見る" })).toHaveAttribute("href", "/offline");
  fireEvent(window, new Event("online"));
  expect(screen.queryByText("オフライン中")).toBeNull();
});

it("keeps local grading, explanation and offline navigation after an idle import fails", async()=>{
  vi.spyOn(navigator,"onLine","get").mockReturnValue(false);
  vi.spyOn(globalThis,"fetch").mockRejectedValue(new Error("offline"));
  const question = AP_QUESTIONS_2023_SPRING[0];
  render(<>
    <DeferredLayoutWidgets />
    <QuestionPageAnswerCard question={question} explanation={<section>{question.explanation}</section>} source={null} />
  </>);
  await waitFor(()=>expect(missing).toHaveBeenCalled());
  expect(screen.getByRole("link",{name:"演習可能な問題を見る"})).toHaveAttribute("href","/offline");
  fireEvent.click(screen.getAllByRole("radio")[0]);
  expect(screen.getByRole("group",{name:"採点結果"})).toHaveAttribute("data-outcome","correct");
  expect(screen.getByText(question.explanation!)).toBeVisible();
});
