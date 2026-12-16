const electricalSubjects = ["riron", "denryoku", "kikai", "houki"];
const limitedSessions: Readonly<Record<string, readonly string[]>> = {
  denken1: electricalSubjects,
  denken2: ["denryoku", "houki"],
  denken3: electricalSubjects,
};

export function allowsAnnualQuiz(exam: string, year: string, season: string, session: string): boolean {
  const sessions = limitedSessions[exam];
  if (!sessions) return true;
  if (exam === "denken2" && year === "2025") {
    return season === "primary" && electricalSubjects.includes(session);
  }
  if (!sessions.includes(session)) return false;
  if (exam === "denken3") {
    return year === "2021" ? season === "annual"
      : ["2022", "2023", "2024", "2025"].includes(year) && ["first", "second"].includes(season);
  }
  return year === "2026" && season === "primary";
}

export function requiresAnnualQuiz(exam: string): boolean {
  return Object.hasOwn(limitedSessions, exam);
}
