import { currentLearningRelations } from "@/lib/term-relations/current";
import type { RelationResource } from "@/lib/term-relations/model.mjs";
import { CuratedLearningLinks } from "./CuratedLearningLinks";

export function CurrentLearningLinks({ origin, placement, headingId, excludeHrefs }: {
  origin: Pick<RelationResource, "kind" | "id">; placement?: string; headingId: string; excludeHrefs?: ReadonlySet<string>;
}) {
  const result = currentLearningRelations(origin, placement);
  if (!result) return null;
  const groups = excludeHrefs?.size ? result.groups.map(group => ({
    ...group, items: group.items.filter(item => !excludeHrefs.has(item.href)),
  })).filter(group => group.items.length > 0) : result.groups;
  if (groups.length === 0) return null;
  return <CuratedLearningLinks result={{ ...result, groups }} headingId={headingId} />;
}
