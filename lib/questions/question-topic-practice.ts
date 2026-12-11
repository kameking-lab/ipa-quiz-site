import { questionPagePath } from "@/lib/seo/question-url";
import { allowsAnnualQuiz, requiresAnnualQuiz } from "./annual-quiz";
import { answerInputIssue } from "./answer-input";
import { canonicalExamCode } from "./exam-aliases";
import { isPracticeReadyQuestion } from "./filter";
import type { QuizPoolRow } from "./quiz-pool-index";
import type { Question } from "./types";

export interface TopicContinuation {
  href: string;
  questionId?: string;
  annualIndex?: true;
}

type TopicCandidate = Pick<Question, "id" | "year" | "season" | "session" | "category">;

export function questionPracticeIndex(question: Question): TopicContinuation {
  const exam = canonicalExamCode(question.exam);
  if (requiresAnnualQuiz(exam)) return { href: `/modes/year?${new URLSearchParams({ exam })}`, annualIndex: true };
  return { href: `/modes/topic?${new URLSearchParams({ exam, session: question.session })}` };
}

function chooseTopicContinuation(question: Question, candidates: Iterable<TopicCandidate>): TopicContinuation {
  const exam = canonicalExamCode(question.exam);
  const annual = requiresAnnualQuiz(exam);
  // Preserve the pool's order within each session, including across sittings.
  const ordered = Array.from(candidates).filter(candidate => candidate.category === question.category &&
    (!annual || allowsAnnualQuiz(exam, String(candidate.year), candidate.season, candidate.session)))
    .sort((a, b) => a.session.localeCompare(b.session));
  const current = ordered.findIndex(candidate => candidate.id === question.id);
  const target = current === -1
    ? ordered.find(candidate => candidate.session === question.session) ?? ordered[0]
    : ordered[current + 1] ?? ordered[0];
  if (!target || target.id === question.id) return questionPracticeIndex(question);

  const query = new URLSearchParams({
    mode: annual ? "year" : "topic",
    exam,
    category: question.category,
    session: target.session,
    returnTo: questionPagePath(question),
    exclude: question.id,
    question: target.id,
  });
  if (annual) {
    query.set("year", String(target.year));
    query.set("season", target.season);
  }
  return { href: `/quiz?${query}`, questionId: target.id };
}

export function questionTopicContinuation(question: Question, examPool: readonly Question[]): TopicContinuation {
  function* eligibleQuestions() {
    for (const candidate of examPool) {
      if (candidate.category === question.category &&
          !answerInputIssue(candidate) && isPracticeReadyQuestion(candidate)) yield candidate;
    }
  }
  return chooseTopicContinuation(question, eligibleQuestions());
}

export function indexedTopicContinuation(question: Question, rows: readonly QuizPoolRow[]): TopicContinuation {
  function* indexedQuestions() {
    for (const [id, year, season, session, , category] of rows) yield { id, year, season, session, category };
  }
  return chooseTopicContinuation(question, indexedQuestions());
}
