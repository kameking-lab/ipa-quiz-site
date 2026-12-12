import "server-only";
import { requiresAnnualQuiz } from "@/lib/questions/annual-quiz";
import type { Question } from "@/lib/questions/types";
import { groupByCategory, groupByYearSeason } from "./exam-meta";
import { entryEditionLabel } from "./entry-edition";
import { questionPagePath } from "./question-url";
import { mergedTopic } from "./topic-destinations";

/** Use the exam hub's getQuestionsByExamStrict result for every denominator and link. */
export function examTrends(questions: Question[]) {
  const total = questions.length;
  const share = (count: number) => ({
    count,
    percent: total ? Math.round(1000 * count / total) / 10 : 0,
  });
  const editions = groupByYearSeason(questions).map(group => {
    const items = questions.filter(q => q.year === group.year && q.season === group.season);
    return { ...group, label: entryEditionLabel(items), items };
  });

  const tags = new Map<string, number>();
  const examples = new Map<string, Question>();
  const annual = new Map<number, Map<string, number>>();
  for (const q of questions) {
    if (!examples.has(q.category)) examples.set(q.category, q);
    for (const tag of new Set(q.topicTags)) {
      tags.set(tag, (tags.get(tag) ?? 0) + 1);
    }
    const counts = annual.get(q.year) ?? new Map<string, number>();
    counts.set(q.category, (counts.get(q.category) ?? 0) + 1);
    annual.set(q.year, counts);
  }

  const categories = groupByCategory(questions).map(({ category, count }) => {
    const example = examples.get(category)!;
    const exam = example.exam;
    const slug = encodeURIComponent(category);
    // Consolidated topic URLs can redirect straight back to the exam hub.
    const destination = mergedTopic(exam, category);
    let href = `/${exam}/topic/${slug}`;
    if (destination) {
      href = destination !== `/${exam}` ? destination
        : requiresAnnualQuiz(exam) ? `/${exam}/${example.year}-${example.season}`
        : `/quiz?mode=topic&exam=${exam}&category=${slug}`;
    }
    return { category, ...share(count), href, question: questionPagePath(example) };
  });

  // Storage years can differ from sitting dates. Identify each group by its public labels.
  const years = [...annual.keys()].sort((a, b) => b - a).map(year => ({
    label: editions.filter(e => e.year === year).map(e => e.label).join("・"),
    counts: annual.get(year)!,
  }));
  const changes = years.slice(1).map((previous, i) => {
    const current = years[i];
    const differences = categories.map(({ category }) => ({
      category,
      delta: (current.counts.get(category) ?? 0) - (previous.counts.get(category) ?? 0),
    })).filter(row => row.delta !== 0).sort((a, b) => b.delta - a.delta);
    return { from: previous.label, to: current.label, differences };
  });

  return {
    total, categories, changes,
    editions,
    tags: [...tags].map(([tag, count]) => ({ tag, ...share(count) })).sort((a, b) => b.count - a.count),
    images: share(questions.filter(q => q.hasImage).length),
    calculations: questions.some(q => q.isCalculation !== undefined)
      ? share(questions.filter(q => q.isCalculation).length) : null,
  };
}
