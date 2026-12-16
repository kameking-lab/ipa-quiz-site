import { cleanup, fireEvent, render, screen, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { SearchClient } from "@/components/search/SearchClient";

const nav = vi.hoisted(() => ({ params: new URLSearchParams(), replace: vi.fn() }));
vi.mock("next/navigation", () => ({
  useRouter: () => ({ replace: nav.replace }),
  useSearchParams: () => nav.params,
}));

beforeEach(() => {
  cleanup();
  localStorage.clear();
  nav.params = new URLSearchParams("exam=ip&recent=1");
  nav.replace.mockReset();
  vi.stubGlobal("fetch", vi.fn().mockResolvedValue({
    ok: true,
    json: async () => ({ total: 0, hits: [], facets: { exam: {}, year: {}, season: {}, category: {}, difficulty: {} }, limit: 50, offset: 0 }),
  }));
});

afterEach(() => {
  cleanup();
  vi.unstubAllGlobals();
});

describe("問題文の検索", () => {
  it("検索結果の実施回から第3回を選べる", async () => {
    nav.params = new URLSearchParams("exam=eiken5&year=2025");
    vi.mocked(fetch).mockImplementation(async () => Response.json({
      total: 30, hits: [], facets: { exam: { eiken5: 30 }, year: { 2025: 30 }, season: { round3: 30 }, category: {}, difficulty: {} }, limit: 50, offset: 0,
    }));
    render(<SearchClient />);
    const option = await screen.findByRole("option", { name: "第III回 (30)" });
    fireEvent.change(option.closest("select")!, { target: { value: "round3" } });
    expect(nav.replace).toHaveBeenLastCalledWith("/search?exam=eiken5&year=2025&season=round3", { scroll: false });
  });

  it("既存URLの資格・並び順を検索に反映する", async () => {
    nav.params = new URLSearchParams("exam=ip&recent=1&sort=year_desc");
    render(<SearchClient />);
    await waitFor(() => expect(fetch).toHaveBeenCalledWith(expect.stringContaining("exam=ip&sort=year_desc"), expect.anything()));
    await screen.findByText(/該当する問題は見つかりませんでした/);
    expect(screen.queryByLabelText("並び順")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "すべての条件をクリア" }));
    expect(nav.replace).toHaveBeenLastCalledWith("/search", { scroll: false });
  });

  it("再出題の検索結果は表示された試験の問番号を開く", async () => {
    nav.params = new URLSearchParams("exam=ap");
    const hit = { id: "ap-2025a-am-q4", exam: "ap", year: 2025, season: "autumn", session: "am",
      qNumber: 4, snippet: "検索した問題", category: "基礎理論", difficulty: 2, topicTags: [] };
    vi.mocked(fetch).mockResolvedValue(Response.json({
      total: 1, hits: [hit], facets: { exam: {}, year: {}, season: {}, category: {}, difficulty: {} }, limit: 50, offset: 0,
    }));
    render(<SearchClient />);
    expect((await screen.findByText("検索した問題")).closest("a")).toHaveAttribute("href", "/q/ap/2025-autumn/am/q4?paper=1");
  });

  it("実技の検索結果は専用の問題ページを開く", async () => {
    nav.params = new URLSearchParams("exam=kisho");
    const href = "/kisho/study/kisho-60-pm1-q01";
    const hit = { id: "kisho-60-pm1-q01", exam: "kisho", year: 2023, season: "first", session: "pm1",
      qNumber: 1, snippet: "実技の検索結果", category: "実技1", topicTags: [], sourceEdition: "第60回 実技1", href };
    vi.mocked(fetch).mockResolvedValue(Response.json({
      total: 1, hits: [hit], facets: { exam: {}, year: {}, season: {}, category: {}, difficulty: {} }, limit: 50, offset: 0,
    }));
    render(<SearchClient />);
    const link = (await screen.findByText("実技の検索結果")).closest("a");
    expect(link).toHaveAttribute("href", href);
    expect(link).toHaveTextContent("第60回 実技1 問1");
  });

  it("最初の60件より後の公開問題を検索結果から開き、条件変更時は先頭に戻る", async () => {
    nav.params = new URLSearchParams("exam=kisho&year=2025");
    const href = "/kisho/study/kisho-64-pm2-q01";
    const hit = { id: "kisho-64-pm2-q01", exam: "kisho", year: 2025, season: "first", session: "pm2",
      qNumber: 1, snippet: "次のページの実技問題", category: "実技2", topicTags: [], href };
    vi.mocked(fetch).mockImplementation(async input => {
      const params = new URL(String(input), "https://kakomon-ai.jp").searchParams;
      const offset = Number(params.get("offset"));
      return Response.json({ total: 61, hits: offset ? [hit] : [], limit: 60, offset,
        facets: { exam: {}, year: { 2025: 61 }, season: { first: 61 }, category: {}, difficulty: {} } });
    });
    const view = render(<SearchClient />);
    fireEvent.click(await screen.findByRole("button", { name: "次の結果" }));
    expect(nav.replace).toHaveBeenLastCalledWith("/search?exam=kisho&year=2025&offset=60", { scroll: false });

    nav.params = new URLSearchParams("exam=kisho&year=2025&offset=60");
    view.rerender(<SearchClient />);
    expect((await screen.findByText("次のページの実技問題")).closest("a")).toHaveAttribute("href", href);
    fireEvent.click(screen.getByRole("button", { name: "前の結果" }));
    expect(nav.replace).toHaveBeenLastCalledWith("/search?exam=kisho&year=2025", { scroll: false });
    const option = screen.getByRole("option", { name: "上期 (61)" });
    fireEvent.change(option.closest("select")!, { target: { value: "first" } });
    expect(nav.replace).toHaveBeenLastCalledWith("/search?exam=kisho&year=2025&season=first", { scroll: false });
  });

  it("条件のないときは問題一覧を取得せず、必要な操作だけを出す", () => {
    nav.params = new URLSearchParams();
    render(<SearchClient />);
    expect(fetch).not.toHaveBeenCalled();
    expect(screen.queryByRole("button", { name: /保存済み/ })).toBeNull();
    expect(screen.getByRole("searchbox", { name: "キーワード" })).not.toHaveAttribute("aria-autocomplete");
  });
});
