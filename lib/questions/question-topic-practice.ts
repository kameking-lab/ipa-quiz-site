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
}

type TopicCandidate = Pick<Question, "id" | "year" | "season" | "session" | "category">;

export function questionTopicIndex(question: Question): TopicContinuation {
  return { href: `/modes/topic?${new URLSearchParams({ exam: canonicalExamCode(question.exam), session: question.session })}` };
}

function chooseTopicContinuation(question: Question, candidates: Iterable<TopicCandidate>): TopicContinuation {
  const exam = canonicalExamCode(question.exam);
  const annual = requiresAnnualQuiz(exam);
  let target: TopicCandidate | undefined;
  for (const candidate of candidates) {
    if (candidate.id === question.id || candidate.category !== question.category ||
        (annual && !allowsAnnualQuiz(exam, String(candidate.year), candidate.season, candidate.session))) continue;
    if (candidate.session === question.session) {
      target = candidate;
      break;
    }
    target ??= candidate;
  }
  if (!target) return questionTopicIndex(question);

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
      if (candidate.id !== question.id && candidate.category === question.category &&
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
