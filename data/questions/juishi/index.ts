import manuscript from "@/data/qualification-staging/juishi/2025.json";

import type { ChoiceKey, Question, Session } from "@/lib/questions/types";


const CHOICES = [["1", "ア"], ["2", "イ"], ["3", "ウ"], ["4", "エ"], ["5", "オ"]] as const;

const CHOICE_KEYS: readonly ChoiceKey[] = CHOICES.map(([, key]) => key);

const SESSIONS: Record<string, Session> = { hissu: "required", a: "mondai-a", b: "mondai-b" };

export const JUISHI_QUESTIONS = manuscript.map((row): Question => {
  const accepted = row.acceptedAnswerNumbers.map((number) => CHOICE_KEYS[number - 1]);
  return {
    id: row.id,
    exam: "juishi",
    session: SESSIONS[row.section],
    year: row.year,
    season: "annual",
    examDate: row.examDate,
    qNumber: row.qNumber,
    type: "multiple-choice",
    category: row.category,
    topicTags: [],
    difficulty: 3,
    question: row.question,
    choices: Object.fromEntries(CHOICES.map(([number, key]) => [key, row.choices[number]])),
    answer: accepted.length === 1 ? accepted[0] : accepted,
    officialAnswerNumber: row.officialAnswerNumber,
    explanation: row.explanation,
    choiceExplanations: Object.fromEntries(CHOICES.map(([number, key]) => [key, row.choiceExplanations[number]])),
    explanationSections: Object.entries(row.statementExplanations).map(([label, value]) => ({ label, text: value })),
    hasImage: false,
    sourcePdfUrl: row.sourcePdfUrl,
    sourceAnswerUrl: row.sourceAnswerUrl,
    sourceAttribution: row.sourceAttribution,
    license: "MAFF-attributed",
    lastUpdated: row.lastUpdated,
  };
});
