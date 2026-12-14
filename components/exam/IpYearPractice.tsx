import type { Question } from "@/lib/questions/types";
import { answerInputIssue } from "@/lib/questions/answer-input";
import { getQuestionsByExamStrict, groupByCategory, groupByYearSeason } from "@/lib/seo/exam-meta";
import { editionDescriptionLabel, entryEditionLabel } from "@/lib/seo/entry-edition";
import { IpPracticePicker } from "./IpPracticePicker";

export function getIpPracticeQuestions() {
  return getQuestionsByExamStrict("ip").filter(q => !answerInputIssue(q));
}

export function ipEditionLabel(items: Question[]) {
  return editionDescriptionLabel(entryEditionLabel(items));
}

/** Only send counts to the picker. A topic redirect does not remove a quiz category. */
export function IpYearPractice({ pool: questions = getIpPracticeQuestions() }: { pool?: Question[] }) {
  const editions = groupByYearSeason(questions).map(({ key, year, season, count }) => {
    const items = questions.filter(q => q.year === year && q.season === season);
    return {
      key, label: ipEditionLabel(items), count,
      categories: groupByCategory(items),
    };
  });

  return (
    <IpPracticePicker editions={editions} categories={groupByCategory(questions)} />
  );
}
