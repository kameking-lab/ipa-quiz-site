import { renderToStaticMarkup } from "react-dom/server";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import StatsPage from "@/app/stats/page";
import { fetchFeatureBreakdown, fetchReferrerBreakdown } from "@/lib/stats/posthog";

vi.mock("@/lib/home/home-directory", () => ({ getHomeDirectory: () => [] }));
vi.mock("@/lib/stats/content-count", () => ({
  getContentCounts: () => ({ total: 0, morning: 0, afternoon: 0, essay: 0, publishedExams: 0, byExam: [] }),
}));
vi.mock("@/lib/stats/posthog", () => ({
  fetchFeatureBreakdown: vi.fn(),
  fetchReferrerBreakdown: vi.fn(),
}));

const SEARCH_TOTALS = "Google 検索での表示回数（直近 30 日間）";
const SEARCH_TREND = "Google 検索表示の推移";
const SEARCH_QUERIES = "検索キーワード TOP 10";

function mockSearchConsole(rowsByDimension: Record<string, object[]> = {}) {
  const fetchMock = vi.fn<typeof fetch>(async (url, init) => {
    if (url === "https://oauth2.googleapis.com/token") {
      return Response.json({ access_token: "test-token" });
    }
    if (typeof url !== "string" || !url.startsWith("https://searchconsole.googleapis.com/")) {
      throw new Error(`Unexpected fetch: ${url}`);
    }
    const { dimensions } = JSON.parse(String(init?.body)) as { dimensions: string[] };
    const rows = rowsByDimension[dimensions[0] ?? "totals"];
    return rows ? Response.json({ rows }) : new Response(null, { status: 503 });
  });
  vi.stubGlobal("fetch", fetchMock);
  return fetchMock;
}

async function renderStats() {
  const html = renderToStaticMarkup(await StatsPage());
  const page = new DOMParser().parseFromString(html, "text/html");
  return {
    header: page.querySelector("main > header")?.textContent,
    content: page.body.textContent,
  };
}

beforeEach(() => {
  vi.stubEnv("GSC_SITE_URL", "sc-domain:example.test");
  vi.stubEnv("GSC_OAUTH_CLIENT_ID", "test-id");
  vi.stubEnv("GSC_OAUTH_CLIENT_SECRET", "test-secret");
  vi.stubEnv("GSC_OAUTH_REFRESH_TOKEN", "test-refresh-token");
  vi.mocked(fetchFeatureBreakdown).mockResolvedValue([{ feature: "クイズ", pageviews: 10, pct: 100 }]);
  vi.mocked(fetchReferrerBreakdown).mockResolvedValue([{ source: "Search", pageviews: 10, pct: 100 }]);
});

afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe("公開統計ページの検索データ", () => {
  it("取得成功時は集計・推移・検索キーワードと両方の出典を表示する", async () => {
    mockSearchConsole({
      totals: [{ impressions: 1234, clicks: 56 }],
      date: [{ keys: ["2026-12-10"], impressions: 10, clicks: 1 }],
      query: [{ keys: ["資格 過去問"], impressions: 120, clicks: 10 }],
    });

    const { header, content } = await renderStats();

    expect(header).toContain(SEARCH_TOTALS);
    expect(header).toContain("1,234");
    expect(header).toContain("クリック数は 56 回。");
    expect(header).toContain("数値は Google Search Console と PostHog の実データです。");
    expect(content).toContain(SEARCH_TREND);
    expect(content).toContain(SEARCH_QUERIES);
    expect(content).toContain("資格 過去問");
    expect(content).toContain("数百回");
  });

  it.each(["取得失敗", "未設定"])("%s時は検索データ欄を表示しない", async (status) => {
    if (status === "未設定") vi.stubEnv("GSC_OAUTH_REFRESH_TOKEN", "");
    const fetchMock = mockSearchConsole();

    const { header, content } = await renderStats();

    const analyticsRequests = fetchMock.mock.calls.filter(([url]) =>
      String(url).startsWith("https://searchconsole.googleapis.com/"),
    );
    expect(analyticsRequests).toHaveLength(status === "取得失敗" ? 3 : 0);
    if (status === "未設定") expect(fetchMock).not.toHaveBeenCalled();
    expect(content).not.toContain(SEARCH_TOTALS);
    expect(content).not.toContain(SEARCH_TREND);
    expect(content).not.toContain(SEARCH_QUERIES);
    expect(content).not.toContain("検索データを取得できませんでした");
    expect(content).not.toContain("検索データは現在表示できません");
    expect(content).not.toContain("Google Search Console");
    expect(header).toContain("数値は PostHog の実データです。");
    expect(content).toContain("機能別アクセス比率");
    expect(content).toContain("流入元の構成");
    expect(content).toContain("収録問題数");
  });

  it("表示回数がゼロでも有効な集計として表示する", async () => {
    mockSearchConsole({ totals: [], date: [], query: [] });
    vi.mocked(fetchFeatureBreakdown).mockResolvedValue([]);
    vi.mocked(fetchReferrerBreakdown).mockResolvedValue(null);

    const { header, content } = await renderStats();

    expect(header).toContain(SEARCH_TOTALS);
    expect(header).toContain("0回 / 月");
    expect(header).toContain("クリック数は 0 回。");
    expect(header).toContain("数値は Google Search Console の実データです。");
    expect(content).not.toContain("PostHog");
  });

  it("集計を取得できなくても取得できた推移と出典を表示する", async () => {
    mockSearchConsole({ date: [{ keys: ["2026-12-10"], impressions: 10, clicks: 1 }] });
    vi.mocked(fetchFeatureBreakdown).mockResolvedValue(null);
    vi.mocked(fetchReferrerBreakdown).mockResolvedValue([]);

    const { header, content } = await renderStats();

    expect(header).not.toContain(SEARCH_TOTALS);
    expect(header).toContain("数値は Google Search Console の実データです。");
    expect(content).toContain(SEARCH_TREND);
    expect(content).not.toContain(SEARCH_QUERIES);
  });

  it("外部データの表示がない場合は冒頭の出典説明を省く", async () => {
    mockSearchConsole();
    vi.mocked(fetchFeatureBreakdown).mockResolvedValue(null);
    vi.mocked(fetchReferrerBreakdown).mockResolvedValue(null);

    const { header, content } = await renderStats();

    expect(header).not.toContain("の実データです。");
    expect(content).toContain("データソース: リポジトリ内コンテンツデータ。");
  });
});
