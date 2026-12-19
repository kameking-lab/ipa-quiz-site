import type { PilotQuestion } from "../v2/corpus";

/** Keys refer to positions in the original body, including short fragments. */
export function sourceSentences(q: PilotQuestion) {
  return q.original.split(/[。\n]/u).map((text, i) => ({ key: `文:${i + 1}`, text: text.trim() }))
    .filter(row => row.text);
}
