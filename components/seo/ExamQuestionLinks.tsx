import { QuestionDiscoveryLinks } from "@/components/analytics/QuestionDiscoveryLinks";
import Link from "@/components/navigation/SiteLink";
import { strictContentGateEnabled } from "@/lib/billing/content-policy";
import { questionNumberForLearner } from "@/lib/questions/display";
import { practiceCategoryLabel, questionPracticeSessionLabel, SPECIALIST_EXAMS } from "@/lib/questions/practice-session";
import type { ExamCode, Question } from "@/lib/questions/types";
import { collectionQuestionPath, editionQuestionPath, questionEditions } from "@/lib/seo/collection-questions";
import { getQuestionsByExamStrict } from "@/lib/seo/exam-meta";
import { mergedTopic } from "@/lib/seo/topic-destinations";

const MAX_EDITIONS = 6;
const MAX_QUESTIONS = 36;

// Cycle through the categories within each session, then through the sessions.
function* roundRobin(groups: Iterable<Iterable<Question>>): Generator<Question> {
  let pending = Array.from(groups, group => group[Symbol.iterator]());
  while (pending.length) {
    const remaining = [];
    for (const iterator of pending) {
      const result = iterator.next();
      if (!result.done) {
        yield result.value;
        remaining.push(iterator);
      }
    }
    pending = remaining;
  }
}

function sampleByCategory(items: Question[], limit: number, seen: Set<string>) {
  const sessions = Map.groupBy(items, q => q.session);
  const candidates = Array.from(sessions.values(), questions =>
    roundRobin(Map.groupBy(questions, q => q.category).values()),
  );
  const examples: Question[] = [];
  for (const question of items.length <= limit ? items : roundRobin(candidates)) {
    // Repeated questions from different sittings can share one destination.
    const path = collectionQuestionPath(question);
    if (seen.has(path)) continue;
    seen.add(path);
    examples.push(question);
    if (examples.length === limit) break;
  }
  return Map.groupBy(examples, q => q.category);
}

interface Props {
  exam: ExamCode;
  questions?: Question[];
  editionListAnchor?: string;
}

export function ExamQuestionLinks({ exam, questions, editionListAnchor }: Props) {
  if (strictContentGateEnabled()) return null;
  const pool = questions ?? getQuestionsByExamStrict(exam);
  if (!pool.length) return null;

  const editions = questionEditions(pool);
  const showAll = pool.length <= MAX_QUESTIONS;
  const visible = showAll ? editions : editions.slice(0, MAX_EDITIONS);
  const perEdition = showAll ? MAX_QUESTIONS : Math.floor(MAX_QUESTIONS / visible.length);
  const seen = new Set<string>();
  const samples = visible.map(edition => sampleByCategory(edition.items, perEdition, seen));

  return (
    <section aria-labelledby="exam-question-links" className="my-8 rounded-xl border border-border bg-card p-4">
      <h2 id="exam-question-links" className="mb-3 font-semibold">年度・分野別の問題と解説</h2>
      <QuestionDiscoveryLinks variant="qualification_top" className="space-y-4">
        {visible.map(({ key, label, items }, index) => {
          const fields = samples[index];
          const multipleSessions = new Set(items.map(q => q.session)).size > 1;
          const editionHref = `/${exam}/${key}`;
          return (
            <div key={key}>
              <h3 className="text-sm font-semibold">
                <Link prefetch={false} href={editionListAnchor ? `${editionHref}#${editionListAnchor}` : editionHref} className="underline underline-offset-4">
                  {label}の問題一覧
                </Link>
              </h3>
              <ul className="mt-2 space-y-1 text-sm">
                {Array.from(fields, ([category, group]) => {
                  const field = practiceCategoryLabel(category, exam);
                  const destination = mergedTopic(exam, category) ?? `/${exam}/topic/${encodeURIComponent(category)}`;
                  return (
                    <li key={category} className="flex flex-wrap items-baseline gap-x-3">
                      {destination === `/${exam}` || destination === editionHref ? <span>{field}</span> : (
                        <Link prefetch={false} href={destination} className="underline">{field}</Link>
                      )}
                      {group.map(q => (
                        <Link prefetch={false} key={q.id} href={editionQuestionPath(q)} className="inline-flex min-h-11 items-center text-primary underline underline-offset-4">
                          {q.session === "am1" && SPECIALIST_EXAMS.includes(exam)
                            ? "高度試験共通 午前I " : multipleSessions && questionPracticeSessionLabel(q) + " "}
                          {questionNumberForLearner(q)}
                        </Link>
                      ))}
                    </li>
                  );
                })}
              </ul>
            </div>
          );
        })}
      </QuestionDiscoveryLinks>
    </section>
  );
}
