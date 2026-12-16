import { describe, it, expect, vi } from "vitest";

/**
 * GET /api/search/questions の HTTP 契約。検索フォーム/フィルタの唯一の
 * バックエンド ingress だが、これまでルートテストが無く zod バリデーション
 * (400) と Cache-Control ポリシーが未カバーだった。route は server-only な
 * question-index を import するため、vitest alias 解禁で初めて実行可能になった。
 *
 * Cache-Control: random ソートは並びが毎回変わるため no-store、それ以外は
 * ブラウザーは1分、CDNは1時間キャッシュ可。崩れると検索が
 * 古い/壊れたページに固定 or 無駄に毎回再計算される。
 */
vi.mock("server-only", () => ({}));

import { GET } from "@/app/api/search/questions/route";
import type { SearchResponse } from "@/lib/search/question-index";

function get(qs: string): Request {
  return new Request(`http://test/api/search/questions${qs}`);
}

describe("GET /api/search/questions — バリデーション (400)", () => {
  it("不正な sort 値は 400", async () => {
    const res = await GET(get("?sort=bogus"));
    expect(res.status).toBe(400);
    const body = await res.json();
    expect(body.error).toBe("invalid query");
  });

  it("limit が上限 60 超は 400", async () => {
    expect((await GET(get("?limit=999"))).status).toBe(400);
  });

  it("未知の exam コードは 400", async () => {
    expect((await GET(get("?exam=zz"))).status).toBe(400);
  });

  it("数値化できない year は 400", async () => {
    expect((await GET(get("?year=abc"))).status).toBe(400);
  });
});

describe("GET /api/search/questions — 正常系 (200) とレスポンス形状", () => {
  it("5,000件目より後へのページ移動も受け付ける", async () => {
    const res = await GET(get("?exam=ap&offset=5040&limit=60"));
    expect(res.status).toBe(200);
    expect(await res.json()).toMatchObject({ offset: 5040 });
  });

  it("英検5級の2025年度第3回を検索できる", async () => {
    const res = await GET(get("?exam=eiken5&year=2025&season=round3&limit=1"));
    expect(res.status).toBe(200);
    const body: SearchResponse = await res.json();
    expect(body.total).toBeGreaterThan(0);
    expect(body.hits[0]).toMatchObject({ exam: "eiken5", year: 2025, season: "round3" });
  });

  it("第一種衛生管理者の4月公表分の件数を3年分集計する", async () => {
    const unfiltered = await GET(get("?exam=eisei1&limit=1"));
    const all: SearchResponse = await unfiltered.json();
    expect(all.facets.season.april).toBe(132);

    const res = await GET(get("?exam=eisei1&season=april&limit=1"));
    expect(res.status).toBe(200);
    const body: SearchResponse = await res.json();
    expect(body.total).toBe(132);
    expect(body.facets.season.april).toBe(132);
    expect(body.facets.year).toEqual({ 2024: 44, 2025: 44, 2026: 44 });
  });

  it.each([[2024, "published"], [2025, "april"], [2026, "published"]])(
    "第一種衛生管理者の%d年4月公表分44問を検索できる",
    async (year, storedSeason) => {
      const res = await GET(get(`?exam=eisei1&year=${year}&season=april&limit=44`));
      expect(res.status).toBe(200);
      const body: SearchResponse = await res.json();
      expect(body.total).toBe(44);
      expect(body.hits).toHaveLength(44);
      expect(body.hits.map(q => q.qNumber)).toEqual(Array.from({ length: 44 }, (_, i) => i + 1));
      for (const hit of body.hits) {
        expect(hit.season).toBe(storedSeason);
        expect(hit.sourceEdition).toBe(`${year}年4月公表問題`);
      }
    },
  );

  it("第一種衛生管理者の既存の公表問題検索では2025年10月公表分を返す", async () => {
    const res = await GET(get("?exam=eisei1&year=2025&season=published&limit=44"));
    expect(res.status).toBe(200);
    const body: SearchResponse = await res.json();
    expect(body.total).toBe(44);
    expect(body.facets.season.april).toBeUndefined();
    expect(body.hits[0].sourceEdition).toBe("2025年10月公表問題");
  });

  it.each([
    ["jken-system", "jken-basic"], ["jken-system", "jken-programming"],
    ["jken-system", "jken-design"], ["kankoji1", "mondai-a"],
    ["keiryoshi", "measurement-basic"], ["energy-kanri", "senmon"],
  ])("%s accepts the published session %s", async (exam, session) => {
    const res = await GET(get(`?exam=${exam}&session=${session}&limit=60`));
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.total).toBeGreaterThan(0);
    expect(body.hits.every((q: { exam: string; session: string }) => q.exam === exam && q.session === session)).toBe(true);
  });
  it.each([
    ["biyoshi", 547], ["tsushin2", 194],
    ["kikenbutsu-otsu1", 36], ["kikenbutsu-otsu2", 35], ["kikenbutsu-otsu6", 35],
  ])("%s searches the accepted pool and excludes recorded holds", async (exam, total) => {
    const res = await GET(get(`?exam=${exam}&limit=60`));
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.total).toBe(total);
    expect(body.hits.every((q: { exam: string }) => q.exam === exam)).toBe(true);
    expect(body.hits.some((q: { id: string }) => q.id === "tsushin2-2025-late-gakka-q21")).toBe(false);
  });
  it("有効なクエリは 200 で SearchResponse 形状を返す", async () => {
    const res = await GET(get("?exam=ap"));
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(typeof body.total).toBe("number");
    expect(Array.isArray(body.hits)).toBe(true);
    expect(body.facets).toBeTruthy();
    expect(body.limit).toBeGreaterThan(0);
    expect(body.offset).toBe(0);
  });

  it("パラメータ無しでも 200（全項目 optional）", async () => {
    const res = await GET(get(""));
    expect(res.status).toBe(200);
    const body = await res.json();
    expect(body.total).toBeGreaterThan(0);
  });

  it("calculationOnly=true は文字列強制で受理され 200", async () => {
    const res = await GET(get("?exam=ap&calculationOnly=true"));
    expect(res.status).toBe(200);
  });

  it("画面URLの calc=1 は calculationOnly=true と同じ結果を返す", async () => {
    const [compact, long] = await Promise.all([
      GET(get("?exam=ap&calc=1&limit=60")),
      GET(get("?exam=ap&calculationOnly=true&limit=60")),
    ]);
    expect(compact.status).toBe(200);
    expect(await compact.json()).toEqual(await long.json());
  });
});

describe("GET /api/search/questions — Cache-Control ポリシー", () => {
  it("非 random ソートはエッジキャッシュ可ヘッダ", async () => {
    const res = await GET(get("?exam=ap&sort=relevance"));
    expect(res.headers.get("Cache-Control")).toBe(
      "public, max-age=60, s-maxage=3600, stale-while-revalidate=300",
    );
  });

  it("既定（ソート未指定）もエッジキャッシュ可", async () => {
    const res = await GET(get("?exam=ap"));
    expect(res.headers.get("Cache-Control")).toBe(
      "public, max-age=60, s-maxage=3600, stale-while-revalidate=300",
    );
  });

  it("random ソートは no-store（毎回並びが変わるため）", async () => {
    const res = await GET(get("?exam=ap&sort=random"));
    expect(res.headers.get("Cache-Control")).toBe("no-store");
  });
});
