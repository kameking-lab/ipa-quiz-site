import { examPath } from "@/lib/exam-library-model";
import { loadExamPaper } from "@/lib/exam-library-papers";
import { findQualificationHub, qualificationHubPath } from "@/lib/exam-qualification-hubs";
import { getQualificationHubEntries } from "@/lib/exam-qualification-hub-data";
import { getAvailableExams, getQuestionsByExamStrict } from "@/lib/seo/exam-meta";
import { metalsPaper, type ExamVideoEdition, type ExamVideoRoutes } from "./published-youtube";

export function youtubeSiteRoutes(): ExamVideoRoutes {
  // The exam and edition pages use this same published question pool.
  const routes = new Map<string, { qualification: string; editions: Map<string, ExamVideoEdition> }>(
    getAvailableExams().map((exam) => {
      const questionsByRound = Map.groupBy(getQuestionsByExamStrict(exam), ({ year, season }) => `${year}-${season}`);
      const editions = new Map(Array.from(questionsByRound, ([round, questions]) => [round, {
        path: `/${exam}/${round}`, round, sessions: new Set(questions.map(({ session }) => session)),
      }]));
      return [exam, { qualification: `/${exam}`, editions }];
    }),
  );
  const hub = findQualificationHub(metalsPaper.examCode);
  if (hub) {
    const entries = getQualificationHubEntries(hub);
    const editions = new Map<string, ExamVideoEdition>();
    const paper = entries.find(({ id }) => id === metalsPaper.libraryPaperId);
    if (paper?.subject === metalsPaper.subject && paper.date === metalsPaper.date && loadExamPaper(paper.id)) {
      // This library paper is one written test with no further session split.
      editions.set(paper.id, {
        path: examPath(paper.id),
        round: `${metalsPaper.year}-${metalsPaper.periodCode}`,
        sessions: new Set([metalsPaper.sessionCode]),
      });
    }
    if (editions.size > 0 || entries.some(({ id }) => loadExamPaper(id))) {
      routes.set(hub.slug, { qualification: qualificationHubPath(hub.slug), editions });
    }
  }
  return routes;
}
