import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { checkQuestionQuality } from "@/scripts/lib/question-quality";
import { QUALIFICATION_HUBS, qualificationHubForEntry } from "@/lib/exam-qualification-hubs";
import type { Question } from "@/lib/questions/types";
import sources from "@/reports/site-gaps-20261211/toxic-replenishment-sources.json";

it("restores eight complete questions and links the existing blasting-technician library", () => {
  const ids = new Set(sources.map(source => source.id));
  const qs = ["dokugeki-tokyo", "dokugeki-kansai"].flatMap(exam => JSON.parse(readFileSync(join(process.cwd(), "data/questions", exam, "release-papers.json"), "utf8")) as Question[]).filter(q => ids.has(q.id));
  expect(qs).toHaveLength(8);
  expect(qs.flatMap(q => [
    ...checkQuestionQuality(q, url => existsSync(join(process.cwd(), "public", url))).map(issue => `${q.id}: ${issue.rule}`),
    ...(!isPracticeReadyQuestion(q) ? [`${q.id}: not practice ready`] : []),
  ])).toEqual([]);
  const hub = QUALIFICATION_HUBS.find(hub => hub.slug === "happa-gishi");
  expect(hub?.scope).toEqual({ kind: "subjects", names: ["発破技士"] });
  expect(hub?.group).toBe("lckohyo");
  expect(qualificationHubForEntry({ group: "lckohyo", subject: "発破技士" })?.slug).toBe("happa-gishi");
  const paper = JSON.parse(readFileSync(join(process.cwd(), "data/exam-library/papers/lckohyo-LC20262111.json"), "utf8"));
  expect(paper).toHaveLength(20);
});
