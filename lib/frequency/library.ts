import "server-only";

import { loadExamPaper } from "@/lib/exam-library-papers";
import { findExamEntry } from "@/lib/exam-library-catalog";
import { getQualificationHubEntries } from "@/lib/exam-qualification-hub-data";
import { findQualificationHub, qualificationHubForEntry } from "@/lib/exam-qualification-hubs";
import { examSourcePdfUrl, isScorableQuestion, type ExamQuestion } from "@/lib/exam-library-model";
import { isExamReferenceOnly } from "@/lib/exam-library/survey-assistant-reference-policy";
import { libraryQuestionSharePath } from "@/lib/sharing/links";
import { SAFETY_FREQUENCY_EXAM } from "./config";
import { frequencyQuestion, getPublishedFrequency, projectQuestionFrequency } from "./data";
import type { LibraryFrequencyItem } from "./library-session";

const SUBJECTS = ["産業安全一般", "産業安全関係法令"];

export function getLibraryQuestionFrequency(paperId: string, question: ExamQuestion) {
  const source = getPublishedFrequency(SAFETY_FREQUENCY_EXAM);
  if (source?.entry.source !== "exam-library" || !isScorableQuestion(question) || isExamReferenceOnly(question)) return;
  const paper = findExamEntry(paperId);
  if (!paper || qualificationHubForEntry(paper)?.slug !== SAFETY_FREQUENCY_EXAM || !SUBJECTS.includes(paper.subject)) return;
  return projectQuestionFrequency(source.data, question.id);
}

export function getLibraryFrequencyMode() {
  const source = getPublishedFrequency(SAFETY_FREQUENCY_EXAM);
  return source?.entry.source === "exam-library" && source.entry.frequentMode && source.data.d5 >= 3 &&
    Object.keys(source.data.q).length > 0 ? source : null;
}

export function getLibraryFrequency() {
  const source = getPublishedFrequency(SAFETY_FREQUENCY_EXAM);
  if (source?.entry.source !== "exam-library" || source.data.d5 < 3) return null;
  const hub = findQualificationHub(SAFETY_FREQUENCY_EXAM);
  if (!hub) return null;
  const matched = getQualificationHubEntries(hub).filter(paper => SUBJECTS.includes(paper.subject)).flatMap(paper => {
    const paperTitle = `${paper.subject} ${paper.label}`;
    return (loadExamPaper(paper.id) ?? []).flatMap(question => {
      const q = frequencyQuestion(source.data, question.id);
      if (!q || !isScorableQuestion(question) || isExamReferenceOnly(question)) return [];
      const row: LibraryFrequencyItem = {
        id: question.id, number: question.number, choiceCount: question.choiceCount, answerAuthority: question.answerAuthority,
        paperId: paper.id, paperTitle, pdfUrl: examSourcePdfUrl(paper), indexUrl: paper.indexUrl,
      };
      return [{
        ...row, topicId: q.tg, score: q.p, href: libraryQuestionSharePath(paper.id, question.id), item: row,
      }];
    });
  });
  const byId = new Map(matched.map(row => [row.id, row]));
  const rows = source.data.order.flatMap(id => {
    const row = byId.get(id);
    return row ? [row] : [];
  });
  return { ...source, rows };
}
