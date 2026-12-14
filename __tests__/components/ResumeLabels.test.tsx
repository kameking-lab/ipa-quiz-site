import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { ContinueFromLast } from "@/components/ContinueFromLast";
import { HomeResume } from "@/components/home/landing/HomeResume";
import { LS_KEYS } from "@/lib/storage/keys";
import { writeLastQuestion, type LastQuestionState } from "@/lib/storage/last-question";

const last = {
  exam: "denken3", year: 2024, season: "first", session: "riron", qNumber: 15, part: "a", answeredAt: 1,
} satisfies LastQuestionState;

beforeEach(() => {
  vi.stubGlobal("fetch", vi.fn<typeof fetch>().mockResolvedValue(new Response(null, { status: 404 })));
});

afterEach(() => {
  cleanup();
  localStorage.clear();
  sessionStorage.clear();
  vi.unstubAllGlobals();
});

describe("last question link names", () => {
  it("names the saved question, qualification and search links in HomeResume", async () => {
    writeLastQuestion(last);
    const href = "/quiz?mode=year&exam=denken3&year=2024&season=first&session=riron&question=denken3-2024-first-riron-q15a";
    vi.mocked(fetch).mockResolvedValueOnce(Response.json({
      exam: "denken3", name: "第三種電気主任技術者", href, caption: "2024年度上期 理論 · 問15 (a)",
      total: 18, validIds: [], reviewHref: "/quiz?mode=review&scope=exam&reviewKind=wrong&exam=denken3", yearHref: "/denken3",
    }));
    render(<>
      <HomeResume domains={[]} />
      <input type="search" id="qualification-search" aria-label="資格名・略称で検索" />
    </>);

    const question = await screen.findByRole("link", { name: "前回の問題を開く" });
    expect(question).toBeVisible();
    expect(question).toHaveAttribute("href", href);
    expect(screen.getByText("2024年度上期 理論 · 問15 (a) · この回の収録 18問")).toBeVisible();
    expect(screen.getByRole("link", { name: "この資格を開く" })).toHaveAttribute("href", "/denken3");
    expect(fetch).toHaveBeenCalledWith("/api/home/resume?exam=denken3&year=2024&season=first&session=riron&qNumber=15&part=a", expect.anything());

    const search = screen.getByRole("link", { name: "資格を探す" });
    expect(search).toBeVisible();
    expect(search).toHaveAttribute("href", "#choose-qualification");
    fireEvent.click(search);
    expect(screen.getByRole("searchbox", { name: "資格名・略称で検索" })).toHaveFocus();
  });

  it("names the library question and keeps the results link separate", async () => {
    writeLastQuestion(last);
    sessionStorage.setItem(`${LS_KEYS.examLibrarySessionPrefix}eisei-paper`, JSON.stringify({ summary: {
      examId: "eisei-paper", examTitle: "公表問題", lastQuestionId: "eisei-paper-q2", updatedAt: "2026-11-19T12:00:00+09:00",
      answered: 1, total: 2, correct: 0, incorrect: 1, unscored: 0, scorable: 1,
    } }));
    const href = "/e-learning/exams/eisei-paper?question=eisei-paper-q2";
    vi.mocked(fetch).mockResolvedValueOnce(Response.json({
      exam: "eisei-paper", name: "衛生管理者", href, caption: "公表問題 · 問2", total: 2, validIds: [],
      reviewHref: "/e-learning/exams/eisei-paper?view=results", yearHref: "/e-learning/exams/qualifications/eisei",
    }));
    render(<HomeResume domains={[]} />);

    const question = await screen.findByRole("link", { name: "前回の問題を開く" });
    expect(question).toBeVisible();
    expect(question).toHaveAttribute("href", href);
    expect(screen.getByText("公表問題 · 問2 · この回の収録 2問")).toBeVisible();
    expect(screen.getByRole("link", { name: "この資格を開く" })).toHaveAttribute("href", "/e-learning/exams/qualifications/eisei");
    expect(screen.getByRole("link", { name: "間違えた 1問を復習" })).toHaveAttribute("href", "/e-learning/exams/eisei-paper?view=results");
    expect(fetch).toHaveBeenCalledWith("/api/home/resume?paper=eisei-paper&question=eisei-paper-q2", expect.anything());
  });

  it("uses the visible title and part number in the ContinueFromLast link name", () => {
    writeLastQuestion(last);
    render(<ContinueFromLast />);

    const question = screen.getByRole("link", { name: /^前回の問題を開く 問15\(a\) 第三種電気主任技術者/ });
    expect(question).toBeVisible();
    expect(screen.getByText("前回の問題を開く 問15(a)")).toBeVisible();
    expect(question).toHaveAttribute("href", "/q/denken3/2024-first/riron/q15a");
  });

  it("opens the saved AP slot even when the question has a different canonical exam", () => {
    writeLastQuestion({ exam: "ap", year: 2025, season: "autumn", session: "am", qNumber: 4, answeredAt: 1 });
    render(<ContinueFromLast />);
    expect(screen.getByRole("link", { name: /前回の問題を開く 問4/ }))
      .toHaveAttribute("href", "/q/ap/2025-autumn/am/q4?paper=1");
  });

  it("hides both resume cards when there is no saved history", () => {
    render(<><HomeResume domains={[]} /><ContinueFromLast /></>);

    expect(screen.queryByRole("link")).not.toBeInTheDocument();
    expect(fetch).not.toHaveBeenCalled();
  });
});
