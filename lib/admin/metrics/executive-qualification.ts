import { activityQualification } from "@/lib/analytics/activity-contract";
import { journeyQualification } from "@/lib/billing/journey-contract";
import { safeQuizReturn, SIGNUP_QUALIFICATION_PARAM } from "@/lib/billing/quiz-return";
import { EXAM_CATALOG, EXAM_LIBRARY_PATH, findExamEntry } from "@/lib/exam-library-catalog";
import { catalogQualificationKey, findQualificationHub } from "@/lib/exam-qualification-hubs";
import { recordExam } from "@/lib/me/records";

const catalogKeys = new Set(EXAM_CATALOG.map(catalogQualificationKey));

export function executiveQualification(value: unknown): string {
  if (typeof value !== "string") return "unknown";
  if (catalogKeys.has(value)) return value;
  return findQualificationHub(value)?.practiceExam ?? journeyQualification(value);
}

export function qualificationFromReturn(value: string | null, exam: string | null): string {
  const href = safeQuizReturn(value);
  if (!href) return executiveQualification(exam);
  const url = new URL(href, "https://quiz.invalid");
  const explicit = executiveQualification(url.searchParams.get(SIGNUP_QUALIFICATION_PARAM));
  if (explicit !== "unknown") return explicit;

  const path = url.pathname.replace(/\/$/, "");
  const paper = /^\/e-learning\/exams\/([^/]+)$/.exec(path)?.[1]
    ?? (/^\/quiz(?:\/|$)/.test(path) ? url.searchParams.get("paper") : null);
  const entry = paper && findExamEntry(paper);
  if (entry) return catalogQualificationKey(entry);
  if (path === EXAM_LIBRARY_PATH) {
    const group = url.searchParams.get("group");
    const subject = url.searchParams.get("subject");
    const qualifications = new Set(EXAM_CATALOG.filter(row => row.group === group && (!subject || row.subject === subject)).map(catalogQualificationKey));
    if (qualifications.size === 1) return [...qualifications][0];
  }

  if (/^\/quiz(?:\/|$)/.test(path) || path === "/search") {
    const question = url.searchParams.get("question");
    if (question && /^[a-z0-9_-]{1,160}$/i.test(question)) {
      const paperId = /^(.*)-q\d+$/.exec(question)?.[1];
      const questionEntry = paperId && findExamEntry(paperId);
      if (questionEntry) return catalogQualificationKey(questionEntry);
      const questionExam = executiveQualification(recordExam(question));
      if (questionExam !== "unknown") return questionExam;
    }
  }
  const qualification = ["/challenge", "/me"].includes(path) ? url.searchParams.get("exam")
    : activityQualification(path, url.search);
  const resolved = executiveQualification(qualification);
  return resolved === "unknown" ? executiveQualification(exam) : resolved;
}
