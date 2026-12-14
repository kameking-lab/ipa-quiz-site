import { repeatDestination } from "@/lib/seo/question-paper";
import { canonicalTopicEncoding, ipaArchiveDestination } from "@/lib/seo/ipa-archive";
import { NextRequest, NextResponse } from "next/server";
import { topicRedirectForPath } from "@/lib/seo/topic-destinations";
import { legacyExamPath } from "@/lib/seo/legacy-exam-path";
import { referralRedirectHref } from "@/lib/analytics/referral-query";
import { EXAM_CATALOG, EXAM_LIBRARY_PATH } from "@/lib/exam-library-catalog";
import {
  EXAM_GROUP_IDS,
  type ExamGroupId,
} from "@/lib/exam-library-model";
import {
  qualificationHubForSelection,
  qualificationHubPath,
} from "@/lib/exam-qualification-hubs";

const REALM = "Kakomon AI Admin";

// 恒久的に削除され「後継ページが存在しない」ルート群。301 で寄せる先が無いので
// 410 Gone を返し、クローラに「もう辿らなくてよい」と明示してクロール資産を回復する。
// （後継があるものは next.config.ts の redirects() 側で 301 する。）
// 全て git 履歴上 削除済みの page.tsx で、現在は実体が無く 404 になっている。
// マッチャは config.matcher 側に同じパスを列挙する必要がある（gone-paths-in-matcher
// の回帰テストで両者の同期をガードしている）。
export const GONE_PATHS: readonly string[] = [
  "/characters/normal.svg", // Retired human-character assets (Chihuahua is separate).
  "/characters/sweet.svg",
  "/characters/spicy.svg",
  "/commerce", // 旧 特定商取引法表記（全機能無料化で不要）
  "/pricing", // 旧 料金表
  "/premium", // 旧 プレミアム LP
  "/premium/essay",
  "/premium/heatmap",
  "/premium/simulator",
  "/enterprise/pilot", // 旧 法人向け
  "/enterprise/pricing",
  "/enterprise/sso",
  "/contact/enterprise",
  "/contact/enterprise/thanks",
  "/security", // 旧 B2B セキュリティ(SOC2/SAML) LP
  "/case-studies", // 旧 法人導入事例
  "/sitemap/essays.xml",
  "/sitemap/success-stories.xml",
  "/podcast",
  "/launch", // 旧 ローンチ告知
  "/diagnosis", // 旧 試験区分診断（後継なし）
  "/account/pass-simulator", // 旧 合格シミュレータ
  "/feedback/public",
  "/community/questions",
  "/community/stories",
  "/legal/dpa",
  "/legal/msa",
  "/legal/sla",
  // 旧 開発・社内レビュー用スキャフォールド（非公開・後継なし）。git 履歴上 削除済みで
  // 現在は 404。後継が無いので 301 先も無く、二度と復活しない開発痕跡なので 410 を返し
  // クローラに「もう辿らなくてよい」と明示する（404 はリトライされうるが 410 は恒久削除）。
  "/exec-review",
  "/feature-review",
  "/final-review",
  "/final-review-v3",
  "/scoring-test",
  "/strategy-discussion",
  "/strategy-discussion-v2",
  "/test/posthog",
  "/test/sentry",
  "/tmp/round7-review",
];

const GONE_SET = new Set<string>(GONE_PATHS);

function gone(): NextResponse {
  return new NextResponse(
    "410 Gone — このページは恒久的に削除されました。",
    {
      status: 410,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    },
  );
}

function unauthorized(): NextResponse {
  return new NextResponse("Unauthorized", {
    status: 401,
    headers: { "WWW-Authenticate": `Basic realm="${REALM}"` },
  });
}

function examLibraryRedirect(req: NextRequest): NextResponse {
  const group = req.nextUrl.searchParams.get("group");
  const subject = req.nextUrl.searchParams.get("subject") ?? undefined;
  if (!group && !subject) return NextResponse.next();

  const destination = req.nextUrl.clone();
  destination.search = "";
  if (!group || !(EXAM_GROUP_IDS as readonly string[]).includes(group)) {
    destination.pathname = EXAM_LIBRARY_PATH;
    return NextResponse.redirect(destination, 308);
  }

  const groupId = group as ExamGroupId;
  if (
    subject &&
    !EXAM_CATALOG.some((entry) => entry.group === groupId && entry.subject === subject)
  ) {
    destination.pathname = EXAM_LIBRARY_PATH;
    return NextResponse.redirect(destination, 308);
  }

  const hub = qualificationHubForSelection(groupId, subject, EXAM_CATALOG);
  if (!hub) return NextResponse.next();
  destination.pathname = qualificationHubPath(hub.slug);
  destination.search = new URL(referralRedirectHref(destination.pathname,
    Object.fromEntries(req.nextUrl.searchParams)), req.url).search;
  return NextResponse.redirect(destination, 308);
}

function timingSafeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let result = 0;
  for (let i = 0; i < a.length; i += 1) {
    result |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return result === 0;
}

// Vercel 環境変数に貼り付けた際の末尾改行/空白を吸収する。
// atob は「バイナリ文字列」を返すため、UTF-8 を含むパスワードは TextDecoder で正しく復号する。
function decodeBasicCredentials(header: string): { user: string; pass: string } | null {
  const b64 = header.slice(6).trim();
  let bytes: Uint8Array;
  try {
    const bin = atob(b64);
    bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  } catch {
    return null;
  }
  const decoded = new TextDecoder("utf-8").decode(bytes);
  const sepIdx = decoded.indexOf(":");
  if (sepIdx < 0) return null;
  return { user: decoded.slice(0, sepIdx), pass: decoded.slice(sepIdx + 1) };
}

export function middleware(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const archive = ipaArchiveDestination(path);
  if (archive === 410 || GONE_SET.has(path)) return gone();

  // Resolve alternate encodings and merged topics together to avoid a second redirect.
  const encoded = canonicalTopicEncoding(path);
  const clean = path.replace(/\/$/, "");
  const destination = repeatDestination(archive ?? clean, req.nextUrl.searchParams) ?? archive ?? topicRedirectForPath(encoded ?? clean) ?? encoded;
  if (destination) {
    const target = new URL(req.url);
    target.pathname = destination;
    return NextResponse.redirect(target, 301);
  }

  if (path === EXAM_LIBRARY_PATH) return examLibraryRedirect(req);

  if (!/^\/(?:api\/)?admin(?:\/|$)/.test(path)) {
    if (!legacyExamPath(path)) {
      if (path.endsWith("/") && path !== "/") {
        const url = new URL(req.url);
        url.pathname = path.slice(0, -1);
        return NextResponse.redirect(url, 308);
      }
      return NextResponse.next();
    }
    const target = req.nextUrl.clone();
    target.pathname = "/api/legacy-exam" + path;
    return NextResponse.rewrite(target);
  }

  const user = process.env.ADMIN_BASIC_USER?.trim();
  const pass = process.env.ADMIN_BASIC_PASS?.trim();

  if (!user || !pass) {
    return new NextResponse(
      "Admin auth is not configured. Set ADMIN_BASIC_USER and ADMIN_BASIC_PASS env vars in Vercel (Project → Settings → Environment Variables).",
      { status: 503 },
    );
  }

  const auth = req.headers.get("authorization");
  if (!auth || !auth.toLowerCase().startsWith("basic ")) return unauthorized();

  const creds = decodeBasicCredentials(auth);
  if (!creds) return unauthorized();

  if (timingSafeEqual(creds.user, user) && timingSafeEqual(creds.pass, pass)) {
    return NextResponse.next();
  }
  return unauthorized();
}

// Match the bare paths explicitly in addition to the wildcards so a request to
// exactly `/admin` (or `/api/admin`) is always gated — a bare `/admin` that
// slipped past the matcher would render the admin index unauthenticated.
// The handler is fully synchronous (env read + constant-time compare): it
// returns 401/503 immediately and never redirects, so /admin cannot "hang"
// server-side. The browser's native Basic-auth credential dialog (triggered by
// the 401 WWW-Authenticate header) is the intended human login UX; an automated
// /headless navigation that cannot answer that dialog will appear to stall —
// that is the dialog, not a server hang (empirical review A-4 / F-1).
// matcher は静的解析されるため literal で列挙する。admin パスに加えて GONE_PATHS の
// 各パスを正確に同じ文字列で並べる（gone-paths-in-matcher テストが両者の同期をガード）。
export const config = {
  matcher: [
    "/admin",
    "/admin/:path*",
    "/api/admin",
    "/api/admin/:path*",
    "/e-learning/exams",
    // legacyExamPath accepts years, eras and numbered sittings (Japanese and
    // full-width forms can arrive percent-encoded). Keep ordinary API and
    // asset paths out of the routing function.
    "/:exam/:edition((?:[0-9%]|[rRhH][0-9%元]|第|令和|平成)[^/]*)",
    "/:exam/:year((?:[0-9%]|[rRhH][0-9%元]|第|令和|平成)[^/]*)/:season",
    // Next skips config redirects for the /_next prefix and reruns the
    // middleware matcher after removing the trailing slash. Keep main's
    // two- and three-segment coverage here, including Next's transport suffixes.
    "/:nextRoot(_[nN][eE][xX][tT][^/]*)/:second/:third?",
    // Anchor the explicit data prefix so Next's optional prefix cannot stack with it.
    "/:nextRoot((?<=^/)_next)/data/:buildId/:page/:leaf/:extra?",
    "/:topics([tT][oO][pP][iI][cC][sS])/:slug",
    "/:exam/:topic([tT][oO][pP][iI][cC])/:slug",
    "/:root([qQ])/:exam",
    "/:root([qQ])/:exam/:edition",
    "/:root([qQ])/:exam/:edition/:section",
    "/:ap([aA][pP])/:root([qQ])/:edition/:question",
    "/:ap([aA][pP])/:edition/:section/:question",
    "/:root([qQ])/:exam/:edition/:section/:question",
    "/:root([qQ])/:exam/:year/:season/:section/:question",
    "/sitemap/essays.xml",
    "/sitemap/success-stories.xml",
    // --- GONE_PATHS（410 Gone・後継なし削除ページ）---
    "/characters/normal.svg",
    "/characters/sweet.svg",
    "/characters/spicy.svg",
    "/commerce",
    "/pricing",
    "/premium",
    "/premium/essay",
    "/premium/heatmap",
    "/premium/simulator",
    "/enterprise/pilot",
    "/enterprise/pricing",
    "/enterprise/sso",
    "/contact/enterprise",
    "/contact/enterprise/thanks",
    "/security",
    "/case-studies",
    "/podcast",
    "/launch",
    "/diagnosis",
    "/account/pass-simulator",
    "/feedback/public",
    "/community/questions",
    "/community/stories",
    "/legal/dpa",
    "/legal/msa",
    "/legal/sla",
    // 旧 開発・社内レビュー用スキャフォールド（削除済み・410）
    "/exec-review",
    "/feature-review",
    "/final-review",
    "/final-review-v3",
    "/scoring-test",
    "/strategy-discussion",
    "/strategy-discussion-v2",
    "/test/posthog",
    "/test/sentry",
    "/tmp/round7-review",
  ],
};
