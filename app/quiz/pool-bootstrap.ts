import { requestedFrequentExam } from "@/lib/frequency/config";
import { ALL_QUIZ_EXAM_CODES } from "@/lib/exam-config";
import { PACKED_POOL_SUFFIX, QUIZ_POOL_PATH, QUIZ_POOL_YEARS, quizPoolVariant, SEARCH_POOL } from "@/lib/questions/quiz-pool-index";

/** Start harmless index downloads before hydration on a document navigation. */
export function quizPoolBootstrapScript(revision: string, frequencyModes: Readonly<Record<string, string>> = {}) {
  return `(() => {
    const query = new URLSearchParams(location.search);
    const codes = new Set(${JSON.stringify(ALL_QUIZ_EXAM_CODES)});
    const requested = query.get("exam");
    const exam = codes.has(requested) ? requested : "ap";
    const frequent = query.get("mode") === "frequent";
    if (frequent && (!(${requestedFrequentExam.toString()})(query) ||
      !Object.hasOwn(${JSON.stringify(frequencyModes)}, requested))) return;
    const source = query.get("source");
    const group = (query.get("examGroup") || "").split(",").map(code => code.trim()).filter(code => codes.has(code));
    const pools = frequent ? [requested] : source === "search" ? [${JSON.stringify(SEARCH_POOL)}] : source === "weakness" ? [exam]
      : group.length ? (query.get("mode") === "weakness" ? [...group, exam] : group) : [exam];
    if (!frequent && (source === "search" || source === "weakness") && (!query.get("ids") || query.getAll("ids").length !== 1)) return;
    const requests = window.__quizPoolRequests ||= new Map();
    const compressed = typeof DecompressionStream === "function";
    const variant = (${quizPoolVariant.toString()})(query, exam, ${JSON.stringify(QUIZ_POOL_YEARS)});
    for (const pool of new Set(pools)) {
      const url = ${JSON.stringify(`${QUIZ_POOL_PATH}/${revision}/`)} + pool + variant;
      if (requests.has(url)) continue;
      const request = {
        promise: fetch(url + (compressed ? ${JSON.stringify(PACKED_POOL_SUFFIX)} : ""), { credentials: "omit" }).then(result => {
          if (!result.ok) throw new Error(String(result.status));
          return compressed
            ? new Response(result.body.pipeThrough(new DecompressionStream("gzip"))).json()
            : result.json();
        }).then(value => {
          request.value = value;
          return value;
        }),
      };
      requests.set(url, request);
      request.promise.catch(() => { if (requests.get(url) === request) requests.delete(url); });
    }
  })();`;
}
