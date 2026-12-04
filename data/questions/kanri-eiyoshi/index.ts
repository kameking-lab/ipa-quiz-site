import type { Question } from "@/lib/questions/types";
import manifest from "@/data/qualification-staging/kanri-eiyoshi/manifest.json";
import round36Am from "@/data/qualification-staging/kanri-eiyoshi/round36-am.json";
import round36Pm from "@/data/qualification-staging/kanri-eiyoshi/round36-pm.json";
import round37Am from "@/data/qualification-staging/kanri-eiyoshi/round37-am.json";
import round37Pm from "@/data/qualification-staging/kanri-eiyoshi/round37-pm.json";
import round38Am from "@/data/qualification-staging/kanri-eiyoshi/round38-am.json";
import round38Pm from "@/data/qualification-staging/kanri-eiyoshi/round38-pm.json";
import round39Am from "@/data/qualification-staging/kanri-eiyoshi/round39-am.json";
import round39Pm from "@/data/qualification-staging/kanri-eiyoshi/round39-pm.json";
import round40Am from "@/data/qualification-staging/kanri-eiyoshi/round40-am.json";
import round40Pm from "@/data/qualification-staging/kanri-eiyoshi/round40-pm.json";
import { projectStagedQuestions } from "../batch4/project-staged";

const rows = [...round40Am, ...round40Pm, ...round39Am, ...round39Pm, ...round38Am, ...round38Pm, ...round37Am, ...round37Pm, ...round36Am, ...round36Pm];

const archiveBySource = new Map(Object.entries(manifest.publicSourceArchives));

export const KANRI_EIYOSHI_QUESTIONS: Question[] = projectStagedQuestions(
  rows.filter((row) => !("scoring" in row && row.scoring === "all-correct"))
    .map((row) => "sharedContext" in row && row.sharedContext
      ? { ...row, question: [row.caseLabel, row.sharedContext, row.question].join("\n\n") }
      : row),
  "/images/questions/kanri-eiyoshi",
).map((question) => {
  const sourceArchiveUrl = archiveBySource.get(question.sourcePdfUrl ?? "");
  const sourceAnswerArchiveUrl = archiveBySource.get(question.sourceAnswerUrl ?? "");
  const explanation = question.explanation.replace(/(公式正答：([1-5]))（([アイウエオ])）(?=。\s*$)/u,
    (original, numberedAnswer: string, number: string, key: string) =>
      question.answer === key && Number(number) === "アイウエオ".indexOf(key) + 1 ? numberedAnswer : original,
  );
  return {
    ...question,
    explanation,
    ...(sourceArchiveUrl && { sourceArchiveUrl }),
    ...(sourceAnswerArchiveUrl && { sourceAnswerArchiveUrl }),
  };
});
