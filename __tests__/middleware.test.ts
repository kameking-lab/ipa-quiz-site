import { afterEach, beforeEach, describe, expect, it } from "vitest";
import * as nextStaticInfo from "next/dist/build/analysis/get-page-static-info";
import type { ProxyMatcher } from "next/dist/build/analysis/get-page-static-info";
import { constructRequest } from "next/dist/experimental/testing/server/utils";
import { getMiddlewareRouteMatcher } from "next/dist/shared/lib/router/utils/middleware-route-matcher";
import { removeTrailingSlash } from "next/dist/shared/lib/router/utils/remove-trailing-slash";
import { unstable_doesMiddlewareMatch, unstable_getResponseFromNextConfig } from "next/experimental/testing/server";
import { NextRequest, NextResponse } from "next/server";
import { middleware, config, GONE_PATHS } from "@/middleware";
import nextConfig from "@/next.config";

/**
 * Admin Basic-Auth middleware — branch coverage that distinguishes the two
 * non-success outcomes the empirical review confused (phase 14 / 致命傷②):
 *
 *   401  → admin auth IS configured; the request just lacks/has-wrong creds.
 *   503  → admin auth is NOT configured (ADMIN_BASIC_USER/PASS unset or blank).
 *
 * The pre-existing E2E accepted [401, 503] interchangeably, so it could not
 * tell "auth working" from "auth broken". These deterministic unit tests pin
 * the branch boundary so a regression to 503 (env dropped) fails loudly.
 */

const REAL_USER = "admin";
const REAL_PASS = "s3cret-パス"; // includes non-ASCII to exercise UTF-8 decode

describe("middleware routing", () => {
  it.each([
    "/api/home/weather", "/api/search/questions", "/api/billing/status",
    "/questions/ip/figure.png", "/blog/review", "/modes/year",
  ])("skips ordinary API, asset and page requests to %s", url => {
    expect(unstable_doesMiddlewareMatch({ config, url })).toBe(false);
  });

  it.each([
    "/_next/image", "/admin", "/api/admin", "/api/admin/usage", "/e-learning/exams",
    "/q/ap", "/Q/ap/2023-spring", "/q/ap/2023-spring/am/q1",
    "/kaigo/第37回", "/ap/R5/春期", "/ap/%25E4%25BB%25A4%25E5%2592%258C5",
    "/topics/example", "/TOPICS/example/", "/fe/topic/example", "/ap/2023-spring/",
  ])("keeps admin protection, redirects and archive handling for %s", url => {
    expect(unstable_doesMiddlewareMatch({ config, url })).toBe(true);
  });
});

function req(headers: Record<string, string> = {}): NextRequest {
  return new NextRequest("https://www.kakomon-ai.jp/admin", { headers });
}

function basic(user: string, pass: string): string {
  return "Basic " + Buffer.from(`${user}:${pass}`, "utf-8").toString("base64");
}

const siteOrigin = "https://www.kakomon-ai.jp";
// Next 16.4.5 exposes this matcher compiler at runtime but omits it from its declarations.
const { getMiddlewareMatchers } = nextStaticInfo as typeof nextStaticInfo & {
  getMiddlewareMatchers(matchers: string[], config: typeof nextConfig): ProxyMatcher[];
};
const currentMatch = getMiddlewareRouteMatcher(getMiddlewareMatchers(config.matcher, nextConfig));
// The middleware handler is identical to main. Keep main's matcher here as the baseline.
const mainMatch = getMiddlewareRouteMatcher(getMiddlewareMatchers([
  "/admin",
  "/admin/:path*",
  "/api/admin",
  "/api/admin/:path*",
  "/e-learning/exams",
  "/:exam/:edition",
  "/:exam/:year/:season",
  "/:root([qQ])/:exam/:edition/:section",
  "/:ap([aA][pP])/:root([qQ])/:edition/:question",
  "/:ap([aA][pP])/:edition/:section/:question",
  "/:root([qQ])/:exam/:edition/:section/:question",
  "/:root([qQ])/:exam/:year/:season/:section/:question",
  ...GONE_PATHS,
], nextConfig));

function runMatchedMiddleware(path: string, headers?: Record<string, string>, match = currentMatch) {
  const url = new URL(path, siteOrigin);
  const request = constructRequest({ url: url.href, headers: { ...headers } });
  const query = Object.fromEntries(url.searchParams);
  const matchesPath = (pathname: string) => {
    if (match(pathname, request, query)) return true;
    try {
      return match(decodeURIComponent(pathname), request, query);
    } catch {
      return false;
    }
  };
  // After the router matches the request, Next's server repeats the match
  // without the trailing slash before passing the original URL to middleware.
  if (matchesPath(url.pathname) && matchesPath(removeTrailingSlash(url.pathname))) {
    return middleware(new NextRequest(url, { headers }));
  }
}

function routingResult(response = NextResponse.next()) {
  return {
    status: response.status,
    location: response.headers.get("location"),
    rewrite: response.headers.get("x-middleware-rewrite"),
    next: response.headers.get("x-middleware-next"),
    auth: response.headers.get("www-authenticate"),
  };
}

function compareWithMain(path: string, headers?: Record<string, string>) {
  const response = runMatchedMiddleware(path, headers);
  expect(routingResult(response)).toEqual(routingResult(runMatchedMiddleware(path, headers, mainMatch)));
  return response;
}

describe("middleware routing parity with main", () => {
  it.each(["/q/st/2009-autumn/am2/q23", ...GONE_PATHS])("serves 410 for %s", path => {
    expect(compareWithMain(path)?.status).toBe(410);
  });

  it.each([
    ["/q/au/2022-autumn/am1/q18", "/q/sc/2022-autumn/am1/q18"],
    ["/q/ap/2009-spring/am/q21", "/q/sc/2009-spring/am1/q7"],
    ["/ap/q/2025-spring-am/q1", "/q/ap/2025-spring/am/q1"],
    ["/ap/2025-spring/am/q1", "/q/ap/2025-spring/am/q1"],
    ["/q/ap/2025-spring/am", "/ap/2025-spring"],
    ["/q/ip/2014-autumn/am/q", "/ip/2014-autumn"],
    ["/q/IP", "/ip"],
    ["/Q/ap/2023-spring", "/ap/2023-spring"],
    ["/Q/AU/2022/FALL/午前Ⅰ/問018/", "/q/sc/2022-autumn/am1/q18"],
    ["/ap/R5/春期", "/ap/2023-spring"],
    ["/ap/Ｒ５春期", "/ap/2023-spring"],
    [`/ip/topic/${encodeURIComponent(encodeURIComponent("テクノロジ"))}`, `/ip/topic/${encodeURIComponent("テクノロジ")}`],
    ["/topics/グラスピングテスト?ref=a", "/ahaki-anma?ref=a"],
    ["/ahaki-anma/topic/あん摩マッサージ指圧師", "/ahaki-anma"],
    ["/TOPICS/グラスピングテスト/", "/ahaki-anma"],
  ])("redirects %s to %s with 301", (path, destination) => {
    const response = compareWithMain(path);
    expect(response?.status).toBe(301);
    expect(response?.headers.get("location")).toBe(new URL(destination, siteOrigin).href);
  });

  it.each([
    ["?group=no", "/e-learning/exams"],
    ["?subject=潜水士", "/e-learning/exams"],
    ["?group=emkohyo&subject=存在しない", "/e-learning/exams"],
    ["?group=lckohyo&subject=第一種衛生管理者&utm_source=a", `/e-learning/exams/qualifications/dai-1-shu-eisei-kanrisha?utm_source=a&subject=${encodeURIComponent("第一種衛生管理者")}`],
  ])("redirects the exam library selection %s with 308", (query, destination) => {
    const response = compareWithMain(`/e-learning/exams${query}`);
    expect(response?.status).toBe(308);
    expect(response?.headers.get("location")).toBe(new URL(destination, siteOrigin).href);
  });

  it.each([
    "/e-learning/exams", "/e-learning/exams?group=lckohyo&subject=潜水士",
    "/q/ip/2025-cbt/am/q1", "/q/ip/2025-cbt/am/q99999",
  ])("passes %s to the page to resolve its own response", path => {
    expect(compareWithMain(path)?.headers.get("x-middleware-next")).toBe("1");
  });

  it.each([
    "/kaigo/第37回", "/kaigo/３７回", "/kaigo/H元", "/kaigo/平成30", "/kaigo/令和5",
    "/ap/%25E4%25BB%25A4%25E5%2592%258C5", "/kikenbutsu-otsu4/2025/published",
    "/q/kaigo/2025/published/am/q1",
  ])("rewrites the legacy path %s to the legacy API", path => {
    const destination = new URL(`/api/legacy-exam${path}`, siteOrigin);
    expect(compareWithMain(path)?.headers.get("x-middleware-rewrite")).toBe(destination.href);
  });

  it.each([
    ["/topics/example/", "/topics/example"],
    ["/fe/topic/example/", "/fe/topic/example"],
    ["/modes/year/", "/modes/year"],
    ["/blog/review/", "/blog/review"],
    ["/api/search/questions/", "/api/search/questions"],
    ["/_next/image/?url=%2Fimages%2Fhome%2Fstudy-room-white.webp&w=640&q=75", "/_next/image?url=%2Fimages%2Fhome%2Fstudy-room-white.webp&w=640&q=75"],
    ["/_next/static/chunk.js/", "/_next/static/chunk.js"],
    ["/_next/internal.rsc/", "/_next/internal.rsc"],
    ["/_next/static.segments/route/tree.segment.rsc/", "/_next/static.segments/route/tree.segment.rsc"],
    ["/_next/static/chunk.segments/route/tree.segment.rsc/", "/_next/static/chunk.segments/route/tree.segment.rsc"],
    ["/_next/data/build/modes/year.json/", "/_next/data/build/modes/year.json"],
    ["/_next/data/build/modes/year/default-exam.json/", "/_next/data/build/modes/year/default-exam.json"],
    ["/_NEXT/static/chunk.js/", "/_NEXT/static/chunk.js"],
    ["/_next-prefix/asset/", "/_next-prefix/asset"],
  ])("normalizes the trailing slash on %s with 308", async (path, destination) => {
    const url = new URL(path, siteOrigin);
    // The production router excludes the entire /_next prefix from config redirects.
    const configResponse = /^\/_next/i.test(url.pathname)
      ? undefined
      : await unstable_getResponseFromNextConfig({ url: url.href, nextConfig });
    const response = configResponse?.headers.has("location") ? configResponse : compareWithMain(path);
    expect(response?.status).toBe(308);
    expect(response?.headers.get("location")).toBe(new URL(destination, siteOrigin).href);
  });

  it.each([
    "/modes/year", "/blog/review", "/api/home/weather", "/api/search/questions",
    "/api/billing/status", "/questions/ip/figure.png",
  ])("lets the downstream handler serve %s without running middleware", path => {
    expect(compareWithMain(path)).toBeUndefined();
  });

  it.each([
    "/_next/image", "/_next/static/chunk.js", "/_next/static.segments/route/tree.segment.rsc",
  ])("passes the internal request %s through to Next.js", path => {
    expect(compareWithMain(path)?.headers.get("x-middleware-next")).toBe("1");
  });

  it.each([
    "/_next/static/assets/chunk.js/",
    "/_next/data/build/_next/data/build/modes/year.json/",
  ])("keeps %s outside the middleware matcher", path => {
    expect(compareWithMain(path)).toBeUndefined();
  });

  it.each(["/admin", "/admin/errors", "/api/admin", "/api/admin/usage"])("keeps all admin auth outcomes for %s", path => {
    delete process.env.ADMIN_BASIC_USER;
    delete process.env.ADMIN_BASIC_PASS;
    expect(compareWithMain(path)?.status).toBe(503);

    process.env.ADMIN_BASIC_USER = REAL_USER;
    process.env.ADMIN_BASIC_PASS = REAL_PASS;
    for (const headers of [undefined, { authorization: "Bearer abc" }, { authorization: "Basic @@" },
      { authorization: basic(REAL_USER, "wrong") }]) {
      const response = compareWithMain(path, headers);
      expect(response?.status).toBe(401);
      expect(response?.headers.get("www-authenticate")).toBe('Basic realm="Kakomon AI Admin"');
    }
    expect(compareWithMain(path, { authorization: basic(REAL_USER, REAL_PASS) })?.headers.get("x-middleware-next")).toBe("1");
  });
});

const ORIG_USER = process.env.ADMIN_BASIC_USER;
const ORIG_PASS = process.env.ADMIN_BASIC_PASS;

afterEach(() => {
  if (ORIG_USER === undefined) delete process.env.ADMIN_BASIC_USER;
  else process.env.ADMIN_BASIC_USER = ORIG_USER;
  if (ORIG_PASS === undefined) delete process.env.ADMIN_BASIC_PASS;
  else process.env.ADMIN_BASIC_PASS = ORIG_PASS;
});

describe("admin middleware — unconfigured (fail-closed → 503)", () => {
  it("returns 503 when both env vars are unset", () => {
    delete process.env.ADMIN_BASIC_USER;
    delete process.env.ADMIN_BASIC_PASS;
    const res = middleware(req());
    expect(res.status).toBe(503);
  });

  it("returns 503 when only the password is set", () => {
    delete process.env.ADMIN_BASIC_USER;
    process.env.ADMIN_BASIC_PASS = REAL_PASS;
    expect(middleware(req()).status).toBe(503);
  });

  it("returns 503 when an env var is blank/whitespace-only (Case B)", () => {
    process.env.ADMIN_BASIC_USER = REAL_USER;
    process.env.ADMIN_BASIC_PASS = "   "; // trims to empty → treated as unset
    expect(middleware(req()).status).toBe(503);
  });
});

describe("admin middleware — configured", () => {
  beforeEach(() => {
    process.env.ADMIN_BASIC_USER = REAL_USER;
    process.env.ADMIN_BASIC_PASS = REAL_PASS;
  });

  it("returns 401 (NOT 503) with a Basic challenge when no credentials are sent", () => {
    const res = middleware(req());
    expect(res.status).toBe(401);
    expect(res.headers.get("www-authenticate")).toBe('Basic realm="Kakomon AI Admin"');
  });

  it("returns 401 for a non-Basic Authorization scheme", () => {
    expect(middleware(req({ authorization: "Bearer abc" })).status).toBe(401);
  });

  it("returns 401 for malformed base64 credentials", () => {
    expect(middleware(req({ authorization: "Basic @@not-base64@@" })).status).toBe(401);
  });

  it("returns 401 for wrong credentials", () => {
    expect(middleware(req({ authorization: basic("admin", "wrong") })).status).toBe(401);
  });

  it("passes through (NextResponse.next) for correct credentials", () => {
    const res = middleware(req({ authorization: basic(REAL_USER, REAL_PASS) }));
    // NextResponse.next() is a 200-status pass-through carrying the
    // x-middleware-next marker; crucially it is neither 401 nor 503.
    expect(res.status).toBe(200);
    expect(res.headers.get("x-middleware-next")).toBe("1");
  });

  it("tolerates a trailing newline on the env value (Vercel paste artifact)", () => {
    process.env.ADMIN_BASIC_USER = `${REAL_USER}\n`;
    process.env.ADMIN_BASIC_PASS = `${REAL_PASS}\n`;
    const res = middleware(req({ authorization: basic(REAL_USER, REAL_PASS) }));
    expect(res.status).toBe(200);
  });
});

/**
 * /admin/exam-usage (資格別 e ラーニング利用状況ダッシュボード) は他の /admin/* と
 * 同じ Basic-Auth 保護下にあることを明示的に固定する。matcher は /admin/:path* の
 * ワイルドカードで既にカバーしているが、新ページ追加時に個別のリグレッションが
 * 起きていないことをピンで確認する。
 */
describe("admin middleware — /admin/exam-usage is Basic-Auth protected", () => {
  function examUsageReq(headers: Record<string, string> = {}): NextRequest {
    return new NextRequest("https://www.kakomon-ai.jp/admin/exam-usage", { headers });
  }

  it("returns 503 when admin auth is unconfigured", () => {
    delete process.env.ADMIN_BASIC_USER;
    delete process.env.ADMIN_BASIC_PASS;
    expect(middleware(examUsageReq()).status).toBe(503);
  });

  it("returns 401 without credentials, and 200 with the correct ones, when configured", () => {
    process.env.ADMIN_BASIC_USER = REAL_USER;
    process.env.ADMIN_BASIC_PASS = REAL_PASS;
    expect(middleware(examUsageReq()).status).toBe(401);
    expect(middleware(examUsageReq({ authorization: basic(REAL_USER, REAL_PASS) })).status).toBe(200);
  });
});

it.each(["/admin/billing-signups", "/admin/billing-signups/change"])("protects the exam signup switch at %s", path => {
  process.env.ADMIN_BASIC_USER = REAL_USER;
  process.env.ADMIN_BASIC_PASS = REAL_PASS;
  const url = `https://www.kakomon-ai.jp${path}`;
  expect(middleware(new NextRequest(url)).status).toBe(401);
  expect(middleware(new NextRequest(url, { headers: { authorization: basic(REAL_USER, REAL_PASS) } })).status).toBe(200);
});

/**
 * 410 Gone — 後継ページの無い削除済みルートはクローラに「もう辿らなくてよい」と
 * 明示するため 410 を返す。301（後継あり）は next.config.ts の redirects() 側。
 * ここでガードするのは「削除ページが本当に 410 を返す」「admin 認証を壊さない」
 * 「matcher と GONE_PATHS が同期している（片方追加し忘れると 410 にならない/admin
 * 認証へ漏れる）」の 3 点。
 */
describe("gone middleware — 410 for retired routes (no successor)", () => {
  function goneReq(path: string, headers: Record<string, string> = {}): NextRequest {
    return new NextRequest(`https://www.kakomon-ai.jp${path}`, { headers });
  }

  it("returns 410 for every GONE_PATHS entry, regardless of admin env config", () => {
    // admin env を意図的に外しても 410（admin 認証より前で分岐する）。
    delete process.env.ADMIN_BASIC_USER;
    delete process.env.ADMIN_BASIC_PASS;
    for (const path of GONE_PATHS) {
      const res = middleware(goneReq(path));
      expect(res.status, `${path} should be 410 Gone`).toBe(410);
    }
  });

  it("does NOT 410 a live path that merely shares a prefix with a gone path", () => {
    // /premium は gone だが /premium-foo や /community は exact 一致しない。
    process.env.ADMIN_BASIC_USER = REAL_USER;
    process.env.ADMIN_BASIC_PASS = REAL_PASS;
    // exact 一致しないパスはそもそも matcher に載らない＝middleware を通らないが、
    // 仮に通っても 410 にしてはならない（admin パスではないので next 相当）。
    expect(middleware(goneReq("/premium-foo")).status).not.toBe(410);
    expect(middleware(goneReq("/community")).status).not.toBe(410);
  });

  it("admin auth still works alongside the gone branch", () => {
    process.env.ADMIN_BASIC_USER = REAL_USER;
    process.env.ADMIN_BASIC_PASS = REAL_PASS;
    expect(middleware(req()).status).toBe(401);
    expect(middleware(req({ authorization: basic(REAL_USER, REAL_PASS) })).status).toBe(200);
  });

  it("config.matcher contains every GONE_PATHS entry (sync guard)", () => {
    const matcher = config.matcher as string[];
    for (const path of GONE_PATHS) {
      expect(matcher, `${path} missing from config.matcher`).toContain(path);
    }
  });

  it("no GONE_PATHS entry collides with the admin matcher", () => {
    for (const path of GONE_PATHS) {
      expect(path.startsWith("/admin"), `${path} must not shadow admin`).toBe(false);
      expect(path.startsWith("/api/admin")).toBe(false);
    }
  });
});

describe("safety qualification legacy redirects", () => {
  function examReq(query = ""): NextRequest {
    return new NextRequest(`https://www.kakomon-ai.jp/e-learning/exams${query}`);
  }

  it("redirects a first-class qualification filter before React starts streaming", () => {
    const res = middleware(
      examReq("?group=lckohyo&subject=%E7%AC%AC%E4%B8%80%E7%A8%AE%E8%A1%9B%E7%94%9F%E7%AE%A1%E7%90%86%E8%80%85"),
    );
    expect(res.status).toBe(308);
    expect(res.headers.get("location")).toBe(
      "https://www.kakomon-ai.jp/e-learning/exams/qualifications/dai-1-shu-eisei-kanrisha?subject=%E7%AC%AC%E4%B8%80%E7%A8%AE%E8%A1%9B%E7%94%9F%E7%AE%A1%E7%90%86%E8%80%85",
    );
  });

  it("redirects invalid groups to the clean library URL", () => {
    const res = middleware(examReq("?group=unknown&subject=unknown"));
    expect(res.status).toBe(308);
    expect(res.headers.get("location")).toBe("https://www.kakomon-ai.jp/e-learning/exams");
  });

  it("does not guess measurement or consultant hubs for unknown subjects", () => {
    for (const query of [
      "?group=emkohyo&subject=%E5%AD%98%E5%9C%A8%E3%81%97%E3%81%AA%E3%81%84%E7%A7%91%E7%9B%AE",
      "?group=cskohyo&subject=%E5%AD%98%E5%9C%A8%E3%81%97%E3%81%AA%E3%81%84%E7%A7%91%E7%9B%AE",
    ]) {
      const res = middleware(examReq(query));
      expect(res.status).toBe(308);
      expect(res.headers.get("location")).toBe("https://www.kakomon-ai.jp/e-learning/exams");
    }
  });

  it("passes through clean and non-hub library views without admin auth", () => {
    for (const query of ["", "?group=lckohyo&subject=%E6%BD%9C%E6%B0%B4%E5%A3%AB"]) {
      const res = middleware(examReq(query));
      expect(res.status).toBe(200);
      expect(res.headers.get("x-middleware-next")).toBe("1");
    }
  });

  it("includes the exam library in the matcher", () => {
    expect(config.matcher).toContain("/e-learning/exams");
  });
});
describe("question archive legacy redirects", () => {
  const archiveReq = (path: string) => new NextRequest("https://www.kakomon-ai.jp" + path);
  it.each([2023, 2024, 2025].flatMap(year => [1, 2, 3, 4].map(caseNo => `/chusho-secondary/${year}/case${caseNo}`)))(
    "passes the existing case page %s through", path => {
      expect(middleware(archiveReq(path)).headers.get("x-middleware-next")).toBe("1");
    },
  );

  it.each([
    "/denken1/2025-primary/theory", "/denken2/2025-primary/machine",
    "/denken3/2021-annual/theory", "/thinking/2025/spring", "/sc/2025/case1",
  ])("does not rewrite %s", path => {
    expect(middleware(archiveReq(path)).headers.get("x-middleware-rewrite")).toBeNull();
  });

  it.each(["/kaigo/第37回", "/kikenbutsu-otsu4/2025/published"])(
    "still rewrites %s", path => {
      expect(new URL(middleware(archiveReq(path)).headers.get("x-middleware-rewrite")!).pathname)
        .toBe("/api/legacy-exam" + new URL(path, "https://www.kakomon-ai.jp").pathname);
    },
  );
});
