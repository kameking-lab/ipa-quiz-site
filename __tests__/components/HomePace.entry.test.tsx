import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { HomePace } from "@/components/home/pace/HomePace";
import type { HomeDirectoryDomain } from "@/lib/home/home-directory";
import { LS_KEYS } from "@/lib/storage/keys";
import { createPacePlan } from "@/lib/study-plan/pace";
import { listPacePlans, savePacePlan } from "@/lib/study-plan/pace-storage";
import { createHistoryStore } from "@/lib/storage/history";
import { PlanCreateSheet } from "@/components/home/pace/PlanCreateSheet";

const router = vi.hoisted(() => ({ replace: vi.fn(), push: vi.fn() }));
vi.mock("next/navigation", () => ({ useRouter: () => router, useSearchParams: () => new URLSearchParams(location.search) }));

const domains: HomeDirectoryDomain[] = [{
  id: "it", title: "IT", lead: "", allHref: "/ipa", allLabel: "すべて", compact: [], totalQuestions: 2, qualificationCount: 2,
  featured: [
    { key: "ip", name: "ITパスポート", href: "/ip", questionCount: 1, periodLabel: "1回分" },
    { key: "fe", name: "基本情報技術者", href: "/fe", questionCount: 1, periodLabel: "1回分" },
    { key: "eisei", name: "衛生管理者", href: "/e-learning/exams/qualifications/eisei", questionCount: 1, periodLabel: "1回分", historyPrefixes: ["eisei-paper-"] },
  ],
}];
const catalog = [{ id: "ip-2024h-am-q1", exam: "ip", year: 2024, season: "spring" as const, session: "am" as const, qNumber: 1 }];
const questionHref = "/quiz?mode=year&exam=ip&year=2024&season=spring&session=am&question=ip-2024h-am-q1";
const plan = () => createPacePlan({ id: "past-pace", exam: "ip", sessionId: null, examDate: "2024-05-31", startDate: "2024-05-01" }, catalog, "2024-05-01T00:00:00+09:00");

beforeEach(() => {
  vi.stubGlobal("fetch", vi.fn(async (url: string) => Response.json(url.includes("schedule") ? { sessions: [] }
    : url.includes("catalog") ? { questions: catalog } : url.includes("resume") ? { exam: "ip", name: "ITパスポート", href: questionHref, caption: "問1" }
      : { entitled: false })));
});
afterEach(() => { cleanup(); localStorage.clear(); sessionStorage.clear(); vi.unstubAllGlobals(); });

describe("home plan entry", () => {
  it("refreshes an open preview after grading and at JST midnight without losing the saved appointment", async () => {
    vi.useFakeTimers({ toFake: ["Date"] });
    try {
      vi.setSystemTime(new Date("2026-11-17T23:59:00+09:00"));
      const questions = Array.from({ length: 6 }, (_, i) => ({ ...catalog[0], id: "ip-" + i }));
      const editing = { ...plan(), sessionId: "registered-session", registered: true, examDate: "2026-11-20",
        registration: { label: "受験回", start: null, deadline: null, resultDate: null, sourceUrl: null, estimated: false } };
      vi.mocked(fetch).mockImplementation(async url => String(url).includes("schedule") ? new Response(null, { status: 503 })
        : Response.json(String(url).includes("catalog") ? { questions } : { entitled: false }));
      render(<PlanCreateSheet embedded open editing={editing} initialExam="ip" items={domains[0].featured}
        onOpenChange={() => {}} onCreated={() => {}} />);
      expect(await screen.findByText("残り6問 ÷ 勉強日3日")).toBeVisible();
      act(() => { createHistoryStore().record({ id: questions[0].id, at: Date.now(), correct: true, selected: "ア" }); });
      expect(screen.getByText("残り5問 ÷ 勉強日3日")).toBeVisible();
      vi.setSystemTime(new Date("2026-11-18T00:00:00+09:00"));
      act(() => window.dispatchEvent(new Event("focus")));
      expect(await screen.findByText("残り5問 ÷ 勉強日2日")).toBeVisible();
      fireEvent.click(screen.getByRole("radio", { name: "平日だけ" }));
      fireEvent.click(screen.getByRole("button", { name: "変更を保存" }));
      expect(listPacePlans()[0]).toMatchObject({ id: editing.id, sessionId: editing.sessionId, registered: true,
        registration: editing.registration, studyWeekdays: [1, 2, 3, 4, 5] });
    } finally { vi.useRealTimers(); }
  });
  it("finds IT Passport by nickname and keeps its existing destination", async () => {
    render(<HomePace domains={domains} planExamKeys={["ip", "fe"]} />);
    const search = await screen.findByRole("searchbox", { name: "資格名・略称で検索" });
    fireEvent.change(search, { target: { value: "あいぱす" } });
    expect(screen.getByRole("link", { name: "ITパスポート" })).toHaveAttribute("href", "/ip");
  });

  it("uses the parent in home search and fetches a study schedule only after choosing a child", async () => {
    const regional = { ...domains[0], featured: [...domains[0].featured,
      { key: "chori-hokkaido", name: "調理師試験（北海道）", href: "/chori-hokkaido", questionCount: 60, periodLabel: "1期分" },
      { key: "chori-gunma", name: "調理師試験（群馬県）", href: "/chori-gunma", questionCount: 60, periodLabel: "1期分" },
    ] };
    render(<HomePace domains={[regional]} planExamKeys={["ip", "chori-hokkaido", "chori-gunma"]} />);
    const search = screen.getByRole("searchbox", { name: "資格名・略称で検索" });
    fireEvent.change(search, { target: { value: "調理師" } });
    expect(screen.getByRole("link", { name: "調理師試験（都道府県別 2）" })).toHaveAttribute("href", "/qualifications/chori");
    fireEvent.change(search, { target: { value: "北海道 調理師" } });
    expect(screen.getByRole("link", { name: "調理師試験（北海道）" })).toHaveAttribute("href", "/chori-hokkaido");
    fireEvent.click(screen.getByRole("button", { name: "学習計画を作る" }));
    fireEvent.change(screen.getByLabelText("受ける資格"), { target: { value: "group:chori" } });
    expect(screen.queryByLabelText("受験日")).not.toBeInTheDocument();
    const child = screen.getByLabelText("地域");
    expect(child).toHaveValue("");
    fireEvent.change(child, { target: { value: "chori-gunma" } });
    expect(await screen.findByLabelText("受験日")).toBeVisible();
    const calls = vi.mocked(fetch).mock.calls.map(([url]) => url);
    expect(calls).toContain("/api/exam-schedule/chori-gunma");
    expect(calls).not.toContain("/api/exam-schedule/group%3Achori");
    expect(calls).not.toContain("/api/exam-schedule/");
  });

  it.each([false, true])("opens creation from the home screen with prior study (%s)", async (returning) => {
    if (returning) localStorage.setItem(LS_KEYS.lastQuestion, JSON.stringify({ ...catalog[0], answeredAt: 1 }));
    render(<HomePace domains={domains} planExamKeys={["ip", "fe"]} />);
    if (returning) {
      const question = await screen.findByRole("link", { name: "前回の問題を開く" });
      expect(question).toBeVisible();
      expect(question).toHaveAttribute("href", questionHref);
      expect(screen.getByText("前回 問1")).toBeVisible();
      expect(screen.queryByRole("heading", { name: "最近解いた資格" })).not.toBeInTheDocument();
      expect(screen.queryByRole("heading", { name: "試験が近い資格" })).not.toBeInTheDocument();
    } else {
      expect(screen.queryByRole("link", { name: "前回の問題を開く" })).not.toBeInTheDocument();
      expect(screen.queryByRole("link", { name: "この資格を開く" })).not.toBeInTheDocument();
    }
    expect(screen.getByRole("searchbox", { name: "資格名・略称で検索" })).toHaveAttribute("placeholder", returning ? "ほかの資格をさがす" : "受ける資格は？");
    expect(screen.getByRole("img", { name: "チワワがスタートで待機中" })).toBeVisible();
    fireEvent.click(screen.getByRole("button", { name: "学習計画を作る" }));
    expect(screen.getByRole("dialog", { name: "学習計画を作る" })).toBeVisible();
    expect(await screen.findByLabelText("受験日")).toBeVisible();
  });

  it("discards a slow catalog after switching qualifications", async () => {
    let finishIp!: (response: Response) => void;
    vi.stubGlobal("fetch", vi.fn(async (url: string) => {
      if (url.endsWith("/catalog/ip")) return new Promise<Response>(resolve => { finishIp = resolve; });
      if (url.endsWith("/catalog/fe")) return Response.json({ questions: [{ ...catalog[0], exam: "fe", year: 2025 }] });
      if (url.includes("schedule")) return Response.json({ sessions: [] });
      return Response.json({ entitled: true });
    }));
    render(<HomePace domains={domains} planExamKeys={["ip", "fe"]} />);
    fireEvent.click(screen.getByRole("button", { name: "学習計画を作る" }));
    await waitFor(() => expect(finishIp).toBeTypeOf("function"));
    fireEvent.change(screen.getByRole("combobox", { name: "受ける資格" }), { target: { value: "fe" } });
    expect(await screen.findByRole("radio", { name: "全1年分（1問）" })).toBeChecked();
    await act(async () => finishIp(Response.json({ questions: [] })));
    expect(screen.getByRole("radio", { name: "全1年分（1問）" })).toBeChecked();
    expect(screen.queryByText("計画に使える問題がありません")).not.toBeInTheDocument();
  });

  it("includes an answered library paper under its qualification and omits the current one", async () => {
    localStorage.setItem(LS_KEYS.lastQuestion, JSON.stringify({ ...catalog[0], answeredAt: Date.parse("2026-11-20T09:00:00+09:00") }));
    sessionStorage.setItem(`${LS_KEYS.examLibrarySessionPrefix}eisei-paper`, JSON.stringify({ summary: {
      examId: "eisei-paper", examTitle: "公表問題", lastQuestionId: "eisei-paper-q1", updatedAt: "2026-11-19T12:00:00+09:00",
      answered: 1, total: 1, correct: 1, incorrect: 0, unscored: 0, scorable: 1,
    } }));
    render(<HomePace domains={domains} planExamKeys={["ip", "fe", "eisei"]} />);
    expect(await screen.findByRole("list", { name: "最近解いた資格" })).toBeVisible();
    expect(screen.getByRole("link", { name: /^衛生管理者/ })).toHaveAttribute("href", "/e-learning/exams/qualifications/eisei");
    expect(screen.getAllByRole("listitem")).toHaveLength(1);
  });

  it("opens the saved library question with its question number visible", async () => {
    sessionStorage.setItem(`${LS_KEYS.examLibrarySessionPrefix}eisei-paper`, JSON.stringify({ summary: {
      examId: "eisei-paper", examTitle: "公表問題", lastQuestionId: "eisei-paper-q2", updatedAt: "2026-11-19T12:00:00+09:00",
      answered: 1, total: 2, correct: 1, incorrect: 0, unscored: 0, scorable: 1,
    } }));
    const href = "/e-learning/exams/eisei-paper?question=eisei-paper-q2";
    vi.mocked(fetch).mockImplementation(async url => url === "/api/home/resume?paper=eisei-paper&question=eisei-paper-q2"
      ? Response.json({ exam: "eisei-paper", name: "衛生管理者", href, caption: "公表問題 · 問2" })
      : Response.json({ entitled: false }));

    render(<HomePace domains={domains} planExamKeys={["eisei"]} />);

    const question = await screen.findByRole("link", { name: "前回の問題を開く" });
    expect(question).toBeVisible();
    expect(question).toHaveAttribute("href", href);
    expect(screen.getByText("前回 公表問題 · 問2")).toBeVisible();
  });

  it("opens the qualification when history identifies only the qualification", () => {
    createHistoryStore().record({ id: catalog[0].id, at: Date.now(), correct: true, selected: "ア" });
    render(<HomePace domains={domains} planExamKeys={["ip", "fe"]} />);

    const qualification = screen.getByRole("link", { name: "この資格を開く" });
    expect(qualification).toBeVisible();
    expect(qualification).toHaveAttribute("href", "/ip");
    expect(screen.queryByRole("link", { name: "前回の問題を開く" })).not.toBeInTheDocument();
  });

  it("stays on the first-visit screen when saved coordinates do not resolve and there are no answers", async () => {
    localStorage.setItem(LS_KEYS.lastQuestion, JSON.stringify({ ...catalog[0], qNumber: 999, answeredAt: 1 }));
    vi.stubGlobal("fetch", vi.fn(async (url: string) => url.includes("/api/home/resume?")
      ? Response.json(null, { status: 404 }) : Response.json({ entitled: false })));
    render(<HomePace domains={domains} planExamKeys={["ip", "fe"]} />);
    await waitFor(() => expect(fetch).toHaveBeenCalledWith(expect.stringContaining("qNumber=999"), expect.anything()));
    await waitFor(() => expect(screen.getByPlaceholderText("受ける資格は？")).toBeEnabled());
    expect(screen.queryByRole("link", { name: "前回の問題を開く" })).not.toBeInTheDocument();
  });

  it.each([["合格", "passed"], ["不合格", "failed"], ["受けなかった", "absent"]] as const)("saves %s and offers the next step", async (label, result) => {
    savePacePlan(plan());
    const itDomain = { ...domains[0], featured: [...domains[0].featured,
      { key: "sg", name: "情報セキュリティマネジメント", href: "/sg", questionCount: 1, periodLabel: "1回分" },
    ] };
    render(<HomePace domains={[itDomain]} planExamKeys={["ip", "sg", "fe"]} />);
    for (const name of ["合格", "不合格", "受けなかった"]) expect(screen.getByRole("button", { name })).toBeVisible();
    expect(screen.getByRole("searchbox")).toBeVisible();
    expect(await screen.findByRole("button", { name: "チワワの進み具合" })).toBeVisible();
    expect(screen.getByRole("link", { name: "過去問AIで解く" })).toHaveAttribute("href", "/sg");
    fireEvent.click(screen.getByRole("button", { name: label }));
    expect(listPacePlans()[0].result).toBe(result);
    expect(screen.getByRole("searchbox")).toBeVisible();
    expect(await screen.findByRole("button", { name: "チワワの進み具合" })).toBeVisible();
    const practice = screen.getByRole("link", { name: "過去問AIで解く" });
    expect(practice).toHaveAttribute("href", "/sg");
    const recommendation = within(screen.getByRole("region", { name: "次に取る資格" }));
    expect(recommendation.getByText("情報セキュリティマネジメント")).toBeVisible();
    expect(recommendation.getByRole("link", { name: "試験日・申込を見る" })).toHaveAttribute("href", expect.stringContaining("/shikaku/sg?"));
    if (result === "passed") {
      expect(screen.getByRole("heading", { name: "試験おつかれさまでした。次はこの資格" })).toBeVisible();
      expect(practice).toHaveClass("study-primary");
    } else {
      fireEvent.click(screen.getByRole("button", { name: /計画を作り直す/ }));
      expect(await screen.findByLabelText("受験日")).toBeVisible();
    }
  });

  it("offers the next practice link when the first qualification has no past questions", () => {
    savePacePlan({ ...plan(), result: "passed" });
    const itDomain = { ...domains[0], featured: [...domains[0].featured,
      { key: "sg", name: "情報セキュリティマネジメント", href: "/sg", questionCount: 0, periodLabel: "" },
    ] };
    render(<HomePace domains={[itDomain]} planExamKeys={["ip", "fe"]} />);
    expect(screen.getByRole("link", { name: "過去問AIで解く" })).toHaveAttribute("href", "/fe");
  });
});
