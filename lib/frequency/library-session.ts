import type { ExamAnswerAuthority } from "@/lib/exam-library-model";

export interface LibraryFrequencyItem {
  id: string;
  number: number;
  choiceCount: number;
  answerAuthority: ExamAnswerAuthority;
  paperId: string;
  paperTitle: string;
  pdfUrl: string;
  indexUrl: string;
}

export const safetyFrequencyHub = "/e-learning/exams/qualifications/rodo-anzen-consultant";
