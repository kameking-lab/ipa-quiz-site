import "server-only";

import { frequencyQuestion, type FrequencyDataV2 } from "./data";

export const MIN_FREQUENCY_RANKING_TOPICS = 10;

export interface FrequencyRankingRow {
  id: string;
  href: string;
  topic: string;
  count: number;
  years: number;
  score: number;
  rank: number;
}

export function rankFrequencyTopics(data: FrequencyDataV2, ordered: readonly {
  id: string; topicId: number; score: number; href: string;
}[]) {
  if (data.d5 < 3 || data.k < 3) return [];
  const seen = new Set<number>();
  const seenRepeats = new Set<number>();
  const rows: FrequencyRankingRow[] = [];
  for (const { id, topicId, score, href } of ordered) {
    if (seen.has(topicId)) continue;
    const question = frequencyQuestion(data, id);
    if (!question || seenRepeats.has(question.g)) continue;
    const recent = (si: number) => data.s[si][0] > data.y - 5 && data.s[si][0] <= data.y;
    const topicSittings = [...new Set(data.tg[topicId])].filter(recent);
    const years = new Set(data.h[question.h][1].filter(recent).map(si => data.s[si][0])).size;
    if (topicSittings.length < 2 || !question.display?.evidence?.line.trim()) continue;
    seen.add(topicId);
    // A topic ID preserves each question’s direct confirmed matches. Exact
    // repeats can therefore have different topic IDs and share one representative.
    seenRepeats.add(question.g);
    const previous = rows.at(-1);
    rows.push({
      id, href, topic: data.names[topicId], count: topicSittings.length, years,
      score,
      rank: previous?.score === score ? previous.rank : rows.length + 1,
    });
  }
  return rows.length >= MIN_FREQUENCY_RANKING_TOPICS ? rows.slice(0, 30) : [];
}
