const limitedSessions: Readonly<Record<string, readonly string[]>> = {
  denken1: ["riron", "denryoku", "kikai", "houki"],
  denken2: ["denryoku", "houki"],
  denken3: ["riron", "denryoku", "kikai", "houki"],
};

export function allowsAnnualQuiz(exam: string, year: string, season: string, session: string): boolean {
  const sessions = limitedSessions[exam];
  if (!sessions) return true;
  if (!sessions.includes(session)) return false;
  return exam === "denken3"
    ? ["2024", "2025"].includes(year) && ["first", "second"].includes(season)
    : year === "2026" && season === "primary";
}

export function requiresAnnualQuiz(exam: string): boolean {
  return Object.hasOwn(limitedSessions, exam);
}
