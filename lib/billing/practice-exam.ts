import { ALL_QUIZ_EXAM_CODES } from "@/lib/exam-config";
import { recordExam } from "@/lib/me/records";
import { canonicalExamCode } from "@/lib/questions/exam-aliases";
import type { ExamCode } from "@/lib/questions/types";

const published = new Set<string>(ALL_QUIZ_EXAM_CODES);

/** A mixed quiz may cross qualifications. Historical IDs retain their old prefixes. */
export function practiceExam(questionId?: string | null, fallback?: string | null): ExamCode | undefined {
  for (const code of [questionId && recordExam(questionId), fallback]) {
    if (!code) continue;
    const exam = canonicalExamCode(code as ExamCode);
    if (published.has(exam)) return exam;
  }
}
