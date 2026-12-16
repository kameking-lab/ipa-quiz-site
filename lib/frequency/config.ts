// Enable once the full manifest and its audited data are ready.
export const FREQUENCY_PUBLIC = false;
export const SAFETY_FREQUENCY_EXAM = "rodo-anzen-consultant";

export function isFrequencyExamCode(exam: string) {
  return /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(exam) && exam !== "manifest";
}

export function frequencyRankingPath(exam: string) {
  return `/${exam}/frequent`;
}

export function frequentPracticePath(exam: string) {
  return `/quiz?mode=frequent&exam=${exam}`;
}

/** Keep in sync with the document bootstrap, which serializes this function. */
export function requestedFrequentExam(query: URLSearchParams) {
  const exam = query.get("exam");
  if (!exam || query.getAll("exam").length !== 1 || query.getAll("mode").length !== 1) return null;
  for (const key of query.keys()) {
    if (key !== "mode" && key !== "exam" && key !== "question") return null;
  }
  return query.getAll("question").length <= 1 ? exam : null;
}
