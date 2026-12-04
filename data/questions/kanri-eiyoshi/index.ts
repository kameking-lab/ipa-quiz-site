import type { Question } from "@/lib/questions/types";
import round37Am from "@/data/qualification-staging/kanri-eiyoshi/round37-am.json";
import round37Pm from "@/data/qualification-staging/kanri-eiyoshi/round37-pm.json";
import round38Am from "@/data/qualification-staging/kanri-eiyoshi/round38-am.json";
import round38Pm from "@/data/qualification-staging/kanri-eiyoshi/round38-pm.json";
import round39Am from "@/data/qualification-staging/kanri-eiyoshi/round39-am.json";
import round39Pm from "@/data/qualification-staging/kanri-eiyoshi/round39-pm.json";
import round40Am from "@/data/qualification-staging/kanri-eiyoshi/round40-am.json";
import round40Pm from "@/data/qualification-staging/kanri-eiyoshi/round40-pm.json";
import { projectStagedQuestions } from "../batch4/project-staged";

const rows = [...round40Am, ...round40Pm, ...round39Am, ...round39Pm, ...round38Am, ...round38Pm, ...round37Am, ...round37Pm];

export const KANRI_EIYOSHI_QUESTIONS: Question[] = projectStagedQuestions(
  rows.map((row) => "sharedContext" in row && row.sharedContext
    ? { ...row, question: [row.caseLabel, row.sharedContext, row.question].join("\n\n") }
    : row),
  "/images/questions/kanri-eiyoshi",
);
