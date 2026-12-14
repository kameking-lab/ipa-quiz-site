import redirects from "./question-redirects.generated.json";
import { questionPagePath } from "./question-url";

const repeats: Readonly<Record<string, string>> = redirects;

// Only repeated slots need a separate exercise link. The rendered page keeps
// the representative's canonical URL and the requested slot's practice ID.
export function paperQuestionPath(q: Parameters<typeof questionPagePath>[0]) {
  const path = questionPagePath(q);
  return repeats[path] ? path + "?paper=1" : path;
}

export function repeatDestination(path: string, search: URLSearchParams) {
  return search.get("paper") === "1" ? undefined : repeats[path];
}
