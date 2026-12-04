export interface ShareOgParams {
  type: "streak" | "session" | "badge";
  title?: string;
  streak?: number;
  accuracy?: number;
  count?: number;
  badge?: string;
}

import { socialImageUrl } from "@/lib/seo/og-image";

export function buildOgImageUrl(params: ShareOgParams): string {
  const query = new URLSearchParams({ type: params.type });
  if (params.title) query.set("title", params.title);
  if (params.streak !== undefined) query.set("streak", String(params.streak));
  if (params.accuracy !== undefined) query.set("accuracy", String(params.accuracy));
  if (params.count !== undefined) query.set("count", String(params.count));
  if (params.badge) query.set("badge", params.badge);
  return socialImageUrl(query);
}

export function buildLineShareUrl(text: string, url: string): string {
  return `https://line.me/R/msg/text/?${encodeURIComponent(`${text}\n${url}`)}`;
}

export function buildSessionText(p: { count: number; accuracy: number }): string {
  return `📚 過去問AI セッション完了！${p.count}問・正答率${p.accuracy}% #IPA過去問 #IPA_Quiz`;
}

export function buildStreakText(p: { streak: number; count: number }): string {
  return `🔥 過去問AI ${p.streak}日連続学習中！累計${p.count}問解きました #IPA過去問 #IPA_Quiz`;
}

export function buildBadgeText(p: { name: string; days: number }): string {
  return `🏆 過去問AI「${p.name}」バッジ獲得！${p.days}日継続達成 #IPA過去問 #IPA_Quiz`;
}
