import type { CuratedEdge } from "./curated.mjs";
import type { RelationResource } from "./model.mjs";
import authored from "./curated-data.json";

export const CURATED_EDGES = authored as readonly CuratedEdge[];
const origins = new Set(CURATED_EDGES.map(edge => JSON.stringify([edge.source.kind, edge.source.id])));

export function hasCuratedLearningRelations(origin: Pick<RelationResource, "kind" | "id">): boolean {
  return origins.has(JSON.stringify([origin.kind, origin.id]));
}
