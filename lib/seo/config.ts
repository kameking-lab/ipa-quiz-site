const CANONICAL_FALLBACK = "https://www.kakomon-ai.jp";

function resolveBaseUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit && !/(^|\.)vercel\.app(\/|$)/i.test(explicit)) {
    return explicit.replace(/\/$/, "");
  }
  return CANONICAL_FALLBACK;
}

export const SITE_BASE_URL = resolveBaseUrl();

export const SITE_NAME = "過去問AI";
export const SITE_TAGLINE = "資格の過去問演習";
// 共通設定に問題データを読み込まず、資格数の下限と掲載例は home-metadata.test.ts で照合する。
export const SITE_DESCRIPTION = "過去問演習は1日10問まで無料。スマホで解いて、迷ったらその場でAIに質問。ITパスポート・基本情報技術者・宅建・看護師など、500以上の資格・試験区分の公開過去問を解説付きで収録。";
