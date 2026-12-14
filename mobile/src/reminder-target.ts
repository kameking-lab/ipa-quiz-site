export const localStudyUrl = "capacitor://localhost/index.html?local=1";

// Only carry the existing notification destinations across WebView origins.
export function reminderDestination(search: string) {
  const params = new URLSearchParams(search);
  if (params.get("reminder") === "review") return "/review";
  if (params.get("reminder") !== "today") return "/";
  const plan = params.get("plan");
  return plan ? `/quiz/today?${new URLSearchParams({plan})}` : "/quiz/today";
}

export function localReminderUrl(path: string) {
  const params = new URLSearchParams({reminder:path === "/review" ? "review" : "today"});
  const plan = new URL(path,"https://www.kakomon-ai.jp").searchParams.get("plan");
  if (plan) params.set("plan", plan);
  return `${localStudyUrl}&${params}`;
}
