import type { Question } from "@/lib/questions/types";
import { isSubjectName, topicTagToSlug } from "./topic-names";

export function rankedTerms(counts: Map<string, number>) {
  return [...counts].sort(([a, n], [b, m]) => m - n || a.localeCompare(b, "ja"));
}

export function subjectTerms(q: Question) {
  return new Set([q.category, ...q.topicTags].map(term => term.trim())
    .filter(term => term && term !== q.exam && isSubjectName(term)));
}

// Count a term only when it occurs in the public label or preview AND in
// the explanation of the same question. Never quote a gated answer.
export function topicEvidence(pool: Question[], name: string) {
  const counts = new Map<string, number>();
  const related = new Map<string, number>();
  const slug = topicTagToSlug(name);
  for (const q of pool) {
    const terms = subjectTerms(q);
    for (const term of terms) {
      if (topicTagToSlug(term) !== slug) related.set(term, (related.get(term) ?? 0) + 1);
    }
    for (const match of q.question.slice(0, 140).matchAll(/[ァ-ヴー]{3,}|[一-龯]{2,}|[A-Z]{2,}/gu)) {
      if (!/^(?:正解|正答|選択肢?|設問|問題|記述|以下|適切|不適切|解答|場合|方法|必要|選択肢中|資料|正誤|文章|選択|下線部|上記|次頁|説明)$/.test(match[0])) terms.add(match[0]);
    }
    for (const term of terms) {
      if (term.length < 2 || term.length > 32 || !q.explanation.includes(term)) continue;
      counts.set(term, (counts.get(term) ?? 0) + 1);
    }
  }
  return {
    mentions: rankedTerms(counts).filter(([, count]) => count >= 2).slice(0, 3)
      .map(([term, n]) => `${term}（${n}問）`).join("、"),
    related: rankedTerms(related).slice(0, 3).map(([term]) => term),
  };
}
