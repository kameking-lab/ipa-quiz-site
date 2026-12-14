import groups from "./topic-redirects.generated.json";
import { decodeRouteSegment } from "./route-segment";

let destinations: Map<string, string> | undefined;

export function mergedTopic(scope: string, slug: string) {
  if (!destinations) {
    destinations = new Map();
    for (const [destination, sources] of Object.entries(groups)) {
      for (const source of sources) destinations.set(source, destination);
    }
  }
  return destinations.get(`${scope}/${slug}`);
}

// /denken{1,2,3}/[edition]/[subject] takes precedence over
// /[exam]/topic/[topicSlug]. "topic" is not a valid electrical paper edition.
export function supportsExamTopicRoute(exam: string) {
  return !/^denken[123]$/.test(exam);
}

export function hasExamTopicPage(exam: string, category: string) {
  return supportsExamTopicRoute(exam) && !mergedTopic(exam, category);
}

export function topicRedirectForPath(pathname: string) {
  const match = /^\/(?:topics\/|([^/]+)\/topic\/)([^/]+)$/.exec(pathname);
  if (!match || match[1] === "topics") return;
  const slug = decodeRouteSegment(match[2]);
  if (slug !== undefined) return mergedTopic(match[1] ?? "topics", slug);
}
