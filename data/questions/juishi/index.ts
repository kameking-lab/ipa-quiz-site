import round76 from "@/data/qualification-staging/juishi/2024.json";
import round77 from "@/data/qualification-staging/juishi/2025.json";
import type { ChoiceKey, Question, Session } from "@/lib/questions/types";
import selectedRequiredQuestions from "./2021-2023-required-selected.json";
import selectedRound73Academic from "./2021-academic-selected.json";
import selectedRound74Academic from "./2022-academic-selected.json";
import selectedAcademicQuestions from "./2023-academic-selected.json";

const CHOICES = [["1", "ア"], ["2", "イ"], ["3", "ウ"], ["4", "エ"], ["5", "オ"]] as const;

const CHOICE_KEYS: readonly ChoiceKey[] = CHOICES.map(([, key]) => key);

const SESSIONS: Record<string, Session> = { hissu: "required", a: "mondai-a", b: "mondai-b" };

const reviewedRound76 = round76.filter(({ needsReview, reviewNotes }) =>
  !needsReview && !reviewNotes.uncertain.length && !reviewNotes.concerns.length,
);

const reviewedRounds = [...round77, ...reviewedRound76].map((row): Question => {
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
    requiredSelections: row.round === 76 && accepted.length > 1 ? 1 : undefined,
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

export const JUISHI_QUESTIONS = [
  ...reviewedRounds,
  ...(selectedRequiredQuestions as Question[]),
  ...(selectedRound73Academic as Question[]),
  ...(selectedRound74Academic as Question[]),
  ...(selectedAcademicQuestions as Question[]),
];
