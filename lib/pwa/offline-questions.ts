import { questionSourceEdition, questionSourceExam } from "@/lib/questions/source-label";
import type { Question } from "@/lib/questions/types";
import { questionPagePath } from "@/lib/seo/question-url";

export function offlineQuestionLink(question: Question) {
  return {
    id: question.id,
    exam: question.exam,
    href: questionPagePath(question),
    label: `${questionSourceExam(question)} ${questionSourceEdition(question)} 問${question.qNumber}`,
  };
}

export type OfflineQuestionLink = ReturnType<typeof offlineQuestionLink>;
