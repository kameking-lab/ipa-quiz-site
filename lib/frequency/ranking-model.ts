import "server-only";

import { projectQuestionFrequency, type FrequencyDataV2 } from "./data";
import { frequencyEvidence } from "./display";

export const MIN_FREQUENCY_RANKING_TOPICS = 10;

export interface FrequencyRankingRow {
  id: string;
  href: string;
  topic: string;
  count: number;
  years: number;
  reason: string;
  score: number;
  rank: number;
}

export function rankFrequencyTopics(data: FrequencyDataV2, ordered: readonly {
  id: string; topicId: number; score: number; href: string;
}[]) {
  if (data.d5 < 3 || data.k < 3) return [];
  const seen = new Set<number>();
  const rows: FrequencyRankingRow[] = [];
  for (const { id, topicId, score, href } of ordered) {
    if (seen.has(topicId)) continue;
    const evidence = projectQuestionFrequency(data, id);
    if (!evidence || evidence.topicSittings.length < 2) continue;
    seen.add(topicId);
    const previous = rows.at(-1);
    rows.push({
      id, href, topic: evidence.topic, count: evidence.topicSittings.length, years: evidence.years,
      reason: evidence.sameSittings.length > 1 || (evidence.bestChoice?.judgments ?? 0) > 1
        ? frequencyEvidence(evidence) : `出題回　${evidence.topicSittings.join("、")}`,
      score,
      rank: previous?.score === score ? previous.rank : rows.length + 1,
    });
  }
  return rows.length >= MIN_FREQUENCY_RANKING_TOPICS ? rows.slice(0, 30) : [];
}

