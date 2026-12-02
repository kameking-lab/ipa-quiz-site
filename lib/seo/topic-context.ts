import type { Question } from "@/lib/questions/types";
import { mergedTopic } from "./topic-destinations";
import { topicEvidence } from "./topic-evidence";
import { topicTagToSlug } from "./topic-names";

export function topicContext(pool: Question[], name: string, currentPath: string) {
  const { mentions, related } = topicEvidence(pool, name);
  return {
    mentions,
    related: related.map(label => {
      // Only link to a collection for this exact term. A merged label can
      // still describe related material without sending readers back here.
      const q = pool.find(q => q.topicTags.some(tag => tag.trim() === label));
      const slug = topicTagToSlug(label);
      if (q && !mergedTopic("topics", slug)) {
        const href = `/topics/${encodeURIComponent(slug)}`;
        if (href !== currentPath) return { label, href };
      }
      const category = pool.find(q => q.category === label && !mergedTopic(q.exam, label));
      const href = category && `/${category.exam}/topic/${encodeURIComponent(label)}`;
      return { label, href: href !== currentPath ? href : undefined };
    }),
  };
}
