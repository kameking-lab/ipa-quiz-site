import type { Metadata } from "next";
import { strictContentGateEnabled } from "@/lib/billing/content-policy";
import { KISHO_STUDY_QUESTIONS } from "@/lib/kisho-study";
import { withCanonicalSocialMetadata } from "./page-metadata";

// 第65・66回の実技18問を検索対象にする。各設問の原文に基づく題材を使う。
const searchTopics: ReadonlyMap<string, string> = new Map([
  ["kisho-65-pm1-q01", "台風の雲域と上空の気温分布"],
  ["kisho-65-pm1-q02", "停滞前線の傾きと対流雲域の鉛直流"],
  ["kisho-65-pm1-q03", "北陸のフェーン現象と空気塊の断熱変化"],
  ["kisho-65-pm1-q04", "台風の進路予想と温帯低気圧への変化"],
  ["kisho-65-pm1-q05", "地上実況図を使った992・988hPaの等圧線作図"],
  ["kisho-65-pm1-q06", "潮岬の時系列観測から読む台風の眼と通過経路"],
  ["kisho-65-pm1-q07", "台風による鳥取県の大雨と気象災害"],
  ["kisho-65-pm2-q01", "地上天気図の海上警報と低気圧に伴う前線"],
  ["kisho-65-pm2-q02", "帯状の上昇流域と千島近海の低気圧の予想"],
  ["kisho-65-pm2-q03", "水戸の降水と前線面付近の温度移流"],
  ["kisho-66-pm1-q01", "北海道の低気圧に伴う地上前線の作図と状態曲線"],
  ["kisho-66-pm1-q02", "トラフの進行と日本海寒帯気団収束帯（JPCZ）の予想"],
  ["kisho-66-pm1-q03", "福井の高層風から読むJPCZの通過"],
  ["kisho-66-pm1-q04", "−2℃の等温線とシアーラインの作図"],
  ["kisho-66-pm1-q05", "高田と十日町の時系列観測とシアーラインの移動"],
  ["kisho-66-pm2-q01", "台風の衛星画像と福岡の状態曲線"],
  ["kisho-66-pm2-q02", "停滞前線の予想と山陰沖・四国の降水"],
  ["kisho-66-pm2-q03", "浜松付近の線状の降水帯とシアーライン"],
]);

type StudyQuestion = (typeof KISHO_STUDY_QUESTIONS)[number];

function kishoStudyPath(id: string): string {
  return `/kisho/study/${id}`;
}

function searchTopic({ raw }: StudyQuestion): string | undefined {
  if (raw.type === "descriptive" && (raw.session === "pm1" || raw.session === "pm2")) {
    return searchTopics.get(raw.id);
  }
}

export function kishoPracticalSearchMetadata(item: StudyQuestion): Metadata | undefined {
  const topic = searchTopic(item);
  if (!topic) return;

  const { raw, source } = item;
  const subject = raw.session === "pm1" ? "実技1" : "実技2";
  const question = `気象予報士 第${source.round}回 ${subject} 問${raw.qNumber}`;
  return withCanonicalSocialMetadata({
    title: `${question}｜${topic}`,
    description: `${question}の過去問。${topic}を扱う設問を解き、公式解答例と見比べて自己採点できます。`,
    alternates: { canonical: kishoStudyPath(raw.id) },
  });
}

export function kishoPracticalSitemapPaths(): string[] {
  if (strictContentGateEnabled()) return [];
  return KISHO_STUDY_QUESTIONS
    .filter(searchTopic)
    .map(({ raw }) => kishoStudyPath(raw.id));
}
