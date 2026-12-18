import type { ExamCode, Question, Session } from "@/lib/questions/types";
import { answerInputIssue } from "@/lib/questions/answer-input";
import { practiceSessionCoverageLabel } from "@/lib/questions/practice-session";
import { editionEntries, entrySessionOrder } from "./edition-entry-data";
import { entryTopicSessionLabel, orderedEntrySessions } from "./entry-edition";
import { isIpaTop } from "./ipa-top";
import { mergedTopic } from "./topic-destinations";

export interface EditionPracticeLink {
  href: string;
  label: string;
  count?: number;
}

export const EDITION_QUESTION_LIST_ID = "question-list";

function quizLink(items: readonly Question[], label: string, returnTo: string, filters?: Record<string, string>): EditionPracticeLink[] {
  const playable = items.filter(q => !answerInputIssue(q));
  const q = playable[0];
  if (!q) return [];
  const query = new URLSearchParams({
    mode: "year", exam: q.exam, year: String(q.year), season: q.season, session: q.session, order: "1", returnTo, ...filters,
  });
  return [{ href: `/quiz?${query}`, label, count: playable.length }];
}

export function editionSessionAnchor(session: Session): string {
  return `session-${session}`;
}

export function editionPracticeLinks(pool: readonly Question[], returnTo: string): EditionPracticeLink[] {
  const { exam, year, season } = pool[0];
  const key = `${year}-${season}`;
  if (exam === "kaigo") return ["Aパート", "Bパート", "Cパート"].flatMap(topic =>
    quizLink(pool.filter(q => q.topicTags.includes(topic)), topic, returnTo, { topic }));
  if (exam === "fp1") {
    const applied = editionEntries.fp1?.[key]?.applied;
    return applied ? [
      ...quizLink(pool.filter(q => q.session === "gakka"), "基礎編", returnTo),
      { href: `/fp1/applied/${applied.key}`, label: "応用編", count: applied.count },
    ] : [];
  }
  if (exam === "kikenbutsu-otsu4" && key === "2026-published") {
    return [
      ...quizLink(pool, "通し演習", returnTo),
      ...["危険物に関する法令", "基礎的な物理学・化学", "危険物の性質・火災予防・消火"].flatMap(category =>
        quizLink(pool.filter(q => q.category === category), category, returnTo, { category })),
    ];
  }
  if (exam === "judo-seifukushi") {
    const morning = pool.filter(q => q.session === "am");
    const required = "必修問題";
    const general = "一般問題";
    return [
      ...quizLink(morning.filter(q => q.topicTags.includes(required)), "必修", returnTo, { topic: required }),
      ...quizLink(morning.filter(q => q.topicTags.includes(general)), "一般（午前）", returnTo, { topic: general }),
      ...quizLink(pool.filter(q => q.session === "pm"), "一般（午後）", returnTo),
    ];
  }
  if (!entrySessionOrder[exam] && !exam.startsWith("shobo-setsubishi-")) return [];
  const sessions = orderedEntrySessions(exam, pool.map(q => q.session)).flatMap(session => {
    const items = pool.filter(q => q.session === session);
    const historical = isIpaTop(exam) && ["am", "am1", "am2", "pm", "pm1", "pm2"].includes(session);
    const label = (historical ? "旧" : "") + practiceSessionCoverageLabel(items);
    if (items.every(q => q.type === "descriptive" || q.type === "essay") ||
      (exam.startsWith("shobo-setsubishi-") && items.some(q => q.type === "descriptive"))) {
      return [{ href: `/${exam}/${key}#${editionSessionAnchor(session)}`, label, count: items.length }];
    }
    return quizLink(items, label, returnTo);
  });
  // 統合済み（301）の分野ページにはリンクしない。
  const required = exam === "kangoshi" && pool.some(q => q.category === "必修問題") && !mergedTopic(exam, "必修問題")
    ? [{ href: `/${exam}/topic/${encodeURIComponent("必修問題")}`, label: "必修問題" }]
    : [];
  return [...required, ...sessions];
}

export function topicPracticeSessions(exam: ExamCode, pool: readonly Question[]) {
  return orderedEntrySessions(exam, pool.filter(q => q.type === "multiple-choice" && !answerInputIssue(q) &&
    (exam !== "fp1" || q.session !== "practical")).map(q => q.session))
    .map(session => ({ session, label: entryTopicSessionLabel(exam, session) }));
}
