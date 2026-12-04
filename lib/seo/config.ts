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
export const SITE_DESCRIPTION = "IT・医療・福祉・不動産など、資格の公開過去問を実施回や分野から選べます。公式出典・正答と学習用解説を確認しながら、1日10問まで無料で演習できます。";
