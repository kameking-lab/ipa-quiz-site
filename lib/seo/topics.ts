import { ALL_QUESTIONS } from "@/data/questions";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import type { Question } from "@/lib/questions/types";
import { mergedTopic } from "./topic-destinations";
import { decodeRouteSegment } from "./route-segment";
import { topicTagToSlug } from "./topic-names";

export { topicTagToSlug };

export function topicSlugToTag(slug: string): string {
  return decodeURIComponent(slug).replace(/-/g, " ").trim();
}

export interface TopicSummary {
  /** 表示用タグ名（オリジナル） */
  tag: string;
  /** URL に使う slug */
  slug: string;
  /** タグを持つ問題数 */
  count: number;
}

const bySlug = new Map<string, TopicSummary>();
let cachedAllTopics: TopicSummary[] | null = null;
const TOPIC_TO_QUESTIONS = new Map<string, Question[]>();

function buildIndex(): void {
  if (cachedAllTopics) return;
  for (const q of ALL_QUESTIONS) {
    if (!isPracticeReadyQuestion(q)) continue;
    const seen = new Set<string>();
    for (const name of q.topicTags.length ? q.topicTags : [q.category]) {
      const tag = name.trim();
      const slug = topicTagToSlug(tag);
      if (!slug || seen.has(slug) || mergedTopic("topics", slug)) continue;
      seen.add(slug);
      const list = TOPIC_TO_QUESTIONS.get(slug);
      if (list) list.push(q);
      else {
        TOPIC_TO_QUESTIONS.set(slug, [q]);
        bySlug.set(slug, { tag, slug, count: 0 });
      }
      bySlug.get(slug)!.count++;
    }
  }
  cachedAllTopics = [...bySlug.values()].sort((a, b) => b.count - a.count || a.tag.localeCompare(b.tag, "ja"));
}

export function getAllTopics(): TopicSummary[] {
  buildIndex();
  return cachedAllTopics!;
}

/** Featured subset for the topic directory. The sitemap lists every retained topic. */
export function getHubTopics(maxCount: number = 30, minQuestions: number = 4): TopicSummary[] {
  return getAllTopics()
    .filter((t) => t.count >= minQuestions)
    .slice(0, maxCount);
}

export function getQuestionsByTopic(tag: string): Question[] {
  buildIndex();
  // キャッシュ内部配列の参照をそのまま返すと、呼び出し側の .sort() などの
  // 破壊的操作が共有キャッシュを汚染する（長寿命サーバでリクエスト跨ぎの順序破壊）。
  // 浅いコピーを返してキャッシュを不変に保つ（要素 Question は共有のままで安全）。
  const list = TOPIC_TO_QUESTIONS.get(topicTagToSlug(tag));
  return list ? [...list] : [];
}

export function findTopicBySlug(slug: string): TopicSummary | undefined {
  buildIndex();
  return bySlug.get(slug);
}

export function findTopicByAnySlug(slug: string): TopicSummary | undefined {
  const exact = findTopicBySlug(topicTagToSlug(slug));
  if (exact) return exact;
  const decoded = decodeRouteSegment(slug);
  return decoded === undefined ? undefined : findTopicBySlug(topicTagToSlug(decoded));
}

export function topicLinkHref(tag: string): string {
  const slug = topicTagToSlug(tag);
  return mergedTopic("topics", slug) ?? (findTopicBySlug(slug)
    ? `/topics/${encodeURIComponent(slug)}`
    : `/search?q=${encodeURIComponent(tag)}`);
}
