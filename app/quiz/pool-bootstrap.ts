import { ALL_QUIZ_EXAM_CODES } from "@/lib/exam-config";
import { QUIZ_POOL_PATH, SEARCH_POOL } from "@/lib/questions/quiz-pool-index";

/** Start harmless index downloads before hydration on a document navigation. */
export function quizPoolBootstrapScript(revision: string) {
  return `(() => {
    const query = new URLSearchParams(location.search);
    const codes = new Set(${JSON.stringify(ALL_QUIZ_EXAM_CODES)});
    const requested = query.get("exam");
    const exam = codes.has(requested) ? requested : "ap";
    const source = query.get("source");
    const group = (query.get("examGroup") || "").split(",").map(code => code.trim()).filter(code => codes.has(code));
    const pools = source === "search" ? [${JSON.stringify(SEARCH_POOL)}] : source === "weakness" ? [exam]
      : group.length ? (query.get("mode") === "weakness" ? [...group, exam] : group) : [exam];
    if ((source === "search" || source === "weakness") && (!query.get("ids") || query.getAll("ids").length !== 1)) return;
    const requests = window.__quizPoolRequests ||= new Map();
    for (const pool of new Set(pools)) {
      const url = ${JSON.stringify(`${QUIZ_POOL_PATH}/${revision}/`)} + pool;
      if (requests.has(url)) continue;
      const response = fetch(url, { credentials: "omit" }).then(result => {
        if (!result.ok) throw new Error("Quiz index unavailable");
        return result.json();
      });
      requests.set(url, response);
      response.catch(() => { if (requests.get(url) === response) requests.delete(url); });
    }
  })();`;
}
