import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { Features, transform } from "lightningcss";
import { renderToString } from "react-dom/server";
import { compile } from "tailwindcss";
import { afterEach, expect, it, vi } from "vitest";
import { DeferredLayoutWidgets } from "@/components/DeferredLayoutWidgets";
import { QuestionPageAnswerCard } from "@/components/quiz/QuestionAnswerCard";
import { AP_QUESTIONS_2023_SPRING } from "@/data/questions/ap/by-year/2023-spring";

const widgets = vi.hoisted(() => ({
  shortcuts: vi.fn(() => () => null),
  sync: vi.fn(() => () => null),
}));
vi.mock("@/components/KeyboardShortcutsHelp", () => ({
  get KeyboardShortcutsHelp() { return widgets.shortcuts(); },
}));
vi.mock("@/components/sync/CloudSyncAutoSync", () => ({
  get CloudSyncAutoSync() { return widgets.sync(); },
}));
vi.mock("@/components/motivation/BadgeTracker", () => ({ BadgeTracker: () => null }));
vi.mock("@/lib/streak/StreakTracker", () => ({ StreakTracker: () => null }));
vi.mock("@/components/pet/PetCloudSync", () => ({ PetCloudSync: () => null }));
vi.mock("@/components/ui/Toaster", () => ({ Toaster: () => null }));

afterEach(() => {
  cleanup();
  document.documentElement.removeAttribute("data-offline-document");
  localStorage.clear();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
  vi.clearAllMocks();
});

it("reveals the saved status and link with the worker marker before hydration", async () => {
  const container = document.createElement("div");
  container.innerHTML = renderToString(<DeferredLayoutWidgets />);
  const status = container.querySelector('[role="status"]')!;
  const link = status.querySelector("a");
  expect(status).toHaveTextContent("オフライン中");
  expect(link).toHaveAttribute("href", "/offline");

  // Flatten Tailwind's nested selectors for jsdom, using the actual SSR classes.
  const compiler = await compile("@tailwind utilities;");
  const css = compiler.build([...status.classList, "flex"]);
  const style = document.createElement("style");
  style.textContent = transform({
    filename: "status.css", code: Buffer.from(css), include: Features.Nesting,
  }).code.toString();
  document.head.append(style);
  document.body.append(container);
  try {
    expect(status).not.toBeVisible();
    expect(link).not.toBeVisible();
    document.documentElement.setAttribute("data-offline-document", "");
    expect(status).toBeVisible();
    expect(link).toBeVisible();

    vi.spyOn(navigator, "onLine", "get").mockReturnValue(false);
    render(<DeferredLayoutWidgets />, { container, hydrate: true });
    expect(screen.getByRole("status")).toBe(status);
    expect(status).toBeVisible();
    fireEvent(window, new Event("online"));
    expect(screen.queryByText("オフライン中")).toBeNull();
  } finally {
    style.remove();
    container.remove();
  }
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

it.each(AP_QUESTIONS_2023_SPRING.slice(0, 2))(
  "grades $id after hydration and retries only the evicted widget on reconnect",
  async question => {
    vi.spyOn(navigator, "onLine", "get").mockReturnValue(false);
    vi.spyOn(globalThis, "fetch").mockRejectedValue(new Error("offline"));
    widgets.sync.mockImplementationOnce(() => { throw new Error("offline: deferred chunk evicted"); });
    const synced = vi.fn(() => null);
    widgets.sync.mockReturnValueOnce(synced);
    const page = <>
      <DeferredLayoutWidgets />
      <QuestionPageAnswerCard question={question} explanation={<section id="explanation">{question.explanation}</section>} explanationSupplement={null} source={null} destinations={{ nextHref: "/ap/2023-spring" }} />
    </>;
    const container = document.createElement("div");
    container.innerHTML = renderToString(page);
    document.body.append(container);
    expect(screen.getByRole("radiogroup")).toHaveAttribute("data-shortcuts-ready", "false");
    render(page, { container, hydrate: true });
    await waitFor(() => expect(widgets.sync).toHaveBeenCalledOnce());
    expect(synced).not.toHaveBeenCalled();
    expect(screen.getByRole("link", { name: "演習可能な問題を見る" })).toHaveAttribute("href", "/offline");
    expect(screen.getByRole("radiogroup")).toHaveAttribute("data-shortcuts-ready", "true");
    fireEvent.click(screen.getAllByRole("radio")[0]);
    const result = screen.getByRole("group", { name: "採点結果" });
    expect(result).toHaveAttribute("data-outcome", "correct");
    expect(screen.getByText(question.explanation!)).toBeVisible();

    fireEvent(window, new Event("online"));
    await waitFor(() => expect(synced).toHaveBeenCalled());
    expect(widgets.sync).toHaveBeenCalledTimes(2);
    expect(widgets.shortcuts).toHaveBeenCalledOnce();
    expect(result).toBeVisible();
  },
);
