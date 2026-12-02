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

export function topicRedirectForPath(pathname: string) {
  const match = /^\/(?:topics\/|([^/]+)\/topic\/)([^/]+)$/.exec(pathname);
  if (!match || match[1] === "topics") return;
  const slug = decodeRouteSegment(match[2]);
  if (slug !== undefined) return mergedTopic(match[1] ?? "topics", slug);
}
