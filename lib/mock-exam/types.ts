import type { PracticeAccess } from "@/lib/billing/practice-contract";
import type { ChoiceKey, ExamCode } from "@/lib/questions/types";

/**
 * Minimal question shape sent to the mock-exam client.
 * Excludes explanation/sourcePdfUrl/etc. so the payload stays small —
 * the runner only needs these fields to render and grade.
 */
export interface SlimMockQuestion {
  id: string;
  question: string;
  choices: Partial<Record<ChoiceKey, string>>;
  answer: ChoiceKey | ChoiceKey[] | string;
  category: string;
  /** Canonical server projection. Absent in old saved sessions: hold pet
   * rewards rather than inventing qualification/content eligibility. */
  petContext?: { qualificationId: ExamCode; eligible: boolean; contentVersion: string };
}

export interface MockExamFetchResponse {
  access?: PracticeAccess;
  exam: string;
  total: number;
  questions: SlimMockQuestion[];
}
