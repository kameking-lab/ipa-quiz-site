import type { Question } from "@/lib/questions/types";
import { hasUnrenderableContent, isImageOnlyQuestion } from "@/lib/questions/content-quality";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { ST_FIGURE_CORRECTIONS } from "./corrections/st-figures-20260924";
import { SC_ST_TRANSCRIPTIONS } from "./corrections/sc-st-transcriptions-20261119";
import missingFigureIds from "./missing-figure-ids.json";
import sharedFigureSources from "./shared-ipa-figure-sources.json";

import archiveFigures from "./corrections/ipa-archive-figures.json";

// Original booklet crops and their one-based PDF page. The answer and editorial text stay with the record.
const archiveById: Readonly<Record<string, { file: string; page: number; context?: string[] }>> = archiveFigures;

const missingFigures = new Set<string>(missingFigureIds);
const figureSources: Readonly<Record<string, string>> = sharedFigureSources;

function withSharedIpaFigure(question: Question): Question {
  const sourceId = figureSources[question.id];
  if (!sourceId || question.session !== "am1" || question.license !== "IPA-public" ||
      question.publicAllowed === false || question.needsReview || isImageOnlyQuestion(question) ||
      !hasUnrenderableContent(question)) return question;
  const source = { ...ST_FIGURE_CORRECTIONS[sourceId], ...SC_ST_TRANSCRIPTIONS[sourceId] };
  if (!source.imageUrls?.length) return question;
  const restored = { ...question, hasImage: true, imageUrls: source.imageUrls, sharedFigureSourceId: sourceId };
  return isPracticeReadyQuestion(restored) ? restored : question;
}

function explanationRank(question: Question) {
  if (question.explanationCoverage === "full") return 2;
  return question.choiceExplanations ? 1 : 0;
}

export function publishedQuestions(questions: Question[]): Question[] {
  const byId = new Map<string, Question>();
  for (const question of questions) {
    if (missingFigures.has(question.id)) continue;
    const previous = byId.get(question.id);
    if (!previous) {
      byId.set(question.id, question);
      continue;
    }
    const agrees = JSON.stringify(previous.answer) === JSON.stringify(question.answer);
    const rank = explanationRank(question) - explanationRank(previous);
    if (agrees && (rank > 0 || (rank === 0 && question.explanation.length > previous.explanation.length))) {
      byId.set(question.id, question);
    }
  }
  const unique = byId.size === questions.length ? questions : [...byId.values()];
  const illustrated = unique.some(q => archiveById[q.id]) ? unique.map(q => {
    const crop = archiveById[q.id];
    return crop && !q.needsReview && q.publicAllowed !== false && hasUnrenderableContent(q)
      ? { ...q, hasImage: true, imageUrls: [...(crop.context ?? []), crop.file].map(file => `/questions/ipa-archive/${file}`) }
      : q;
  }) : unique;
  return illustrated.some(q => figureSources[q.id]) ? illustrated.map(withSharedIpaFigure) : illustrated;
}

/** Join parallel source editions while keeping established question URLs stable. */
export function appendReplenishedQuestions(base: Question[], groups: readonly (readonly unknown[])[]): Question[] {
  const slot = (q: Question) => [q.exam, q.year, q.season, q.session, q.qNumber, q.part ?? ""].join("/");
  const occupied = new Set(base.map(slot));
  const ids = new Set(base.map(q => q.id));
  const appended = [...base];
  for (const group of groups) {
    for (const q of group as Question[]) {
      if (q.publicAllowed === false || q.needsReview || ids.has(q.id) || occupied.has(slot(q))) continue;
      ids.add(q.id);
      occupied.add(slot(q));
      appended.push(q);
    }
  }
  return appended;
}
