import "server-only";
import { createHash } from "node:crypto";
import { isIP, SocketAddress } from "node:net";
import { NextRequest } from "next/server";
import { getToken } from "next-auth/jwt";
import { checkRateLimit, type RateLimitResult } from "@/lib/rate-limit/server";

// 接続元を確認できない場合も従来の共通枠に数える。
const UNKNOWN_IP = "0.0.0.0";

function clientIp(req: Request): string {
  // Vercel 配備時だけ、プラットフォームが設定した単一の IP を使う。
  if (
    process.env.VERCEL !== "1" ||
    (process.env.VERCEL_ENV !== "production" && process.env.VERCEL_ENV !== "preview")
  ) {
    return UNKNOWN_IP;
  }
  const address = req.headers.get("x-vercel-forwarded-for")?.trim();
  if (!address || address.includes("%")) return UNKNOWN_IP;
  switch (isIP(address)) {
    case 4:
      return address;
    case 6: {
      const canonical = new SocketAddress({ address, family: "ipv6" }).address;
      return canonical.replace(/^::ffff:(?=\d+\.)/, "");
    }
    default:
      return UNKNOWN_IP;
  }
}

async function verifiedUserId(req: Request): Promise<string | null> {
  const cookies = req.headers.get("cookie");
  const secret = process.env.AUTH_SECRET ?? process.env.NEXTAUTH_SECRET;
  if (!cookies || !secret) return null;
  try {
    const authUrl = process.env.AUTH_URL ?? process.env.NEXTAUTH_URL;
    const base = new URL(authUrl ?? req.url);
    const path = authUrl && base.pathname !== "/" ? base.pathname.replace(/\/$/, "") : "/api/auth";
    const secureCookie = base.protocol === "https:";
    const name = secureCookie ? "__Secure-authjs.session-token" : "authjs.session-token";
    // セッションとその分割片だけを渡す。公開 API の Bearer は検証対象外。
    const cookie = cookies.split(";").map(part => part.trim())
      .filter(part => part.startsWith(name) && /^(?:\.\d+)?=/.test(part.slice(name.length)))
      .join("; ");
    if (!cookie) return null;

    const request = new NextRequest(new URL(`${path}/session`, base.origin), { headers: { cookie } });
    // 不正な JWT を Auth.js のエラーログに渡さず、失効・退会判定は既存の
    // セッション処理に任せる。内部応答の Set-Cookie は公開 API には返さない。
    if (!await getToken({ req: request, secret, secureCookie })) return null;
    const { handlers } = await import("@/lib/auth");
    const response = await handlers.GET(request);
    if (!response.ok) return null;
    const id = (await response.json())?.user?.id;
    return typeof id === "string" && id.trim() ? id : null;
  } catch {
    // 認証依存先の障害時も匿名の制限を適用し、例外の内容は出力しない。
    return null;
  }
}

export async function checkApiRateLimit(
  req: Request,
): Promise<RateLimitResult & { keyId: string }> {
  const userId = await verifiedUserId(req);
  const keyId = userId
    ? `user:${createHash("sha256").update(userId).digest("hex")}`
    : `ip:${clientIp(req)}`;
  const result = await checkRateLimit({ ip: keyId });
  return { ...result, keyId };
}

export function buildRateLimitHeaders(result: RateLimitResult): Record<string, string> {
  return {
    "X-RateLimit-Limit": String(result.limit),
    "X-RateLimit-Remaining": String(result.remaining),
    "X-RateLimit-Reset": String(result.resetAt),
  };
}
