import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";
import { EXAM_CONFIGS } from "@/lib/exam-config";
import { getChoiceKeys } from "@/lib/questions/answers";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { indexArchiveEvidence, type ArchivePaperEvidence } from "@/scripts/lib/question-archive-evidence";
import { checkQuestionQuality } from "@/scripts/lib/question-quality";
import type { Question } from "@/lib/questions/types";
import sources from "@/reports/site-gaps-20261211/radio-english-sources.json";
import retained from "@/reports/site-gaps-20261211/general1-existing-key-check.json";

it("completes 24 written and seven conversation questions while preserving the other 140 originals", () => {
  const ids = new Set(sources.map(source => source.id));
  const general = JSON.parse(readFileSync(join(process.cwd(), "data/questions/general1/additional-papers.json"), "utf8")) as Question[];
  const marine = JSON.parse(readFileSync(join(process.cwd(), "data/questions/maritime2/additional-papers.json"), "utf8")) as Question[];
  const qs = [...general, ...marine].filter(q => ids.has(q.id));
  expect(qs).toHaveLength(29);
  const paper = general.filter(q => q.year === 2026 && q.season === "september");
  expect(paper.filter(q => q.session === "eigo")).toHaveLength(24);
  expect(paper.filter(q => q.session === "eikaiwa")).toHaveLength(7);
  const translationQuestions = paper.filter(q => /^general1-2026-september-eigo-hikki-q[3-5]-/.test(q.id));
  expect(translationQuestions).toHaveLength(15);
  for (const q of translationQuestions) {
    const keys = getChoiceKeys(q.choices);
    expect(keys, q.id).toHaveLength(10);
    expect(q.officialChoiceLabels, q.id).toEqual(
      Object.fromEntries(keys.map((key, index) => [key, String(index + 1)])),
    );
    const answerKey = keys.find(key => key === q.answer);
    expect(answerKey && q.officialChoiceLabels?.[answerKey], q.id).toBe(String(q.officialAnswerNumber));
  }
  const originals = JSON.parse(readFileSync(join(process.cwd(), "data/questions/general1/two-sittings.json"), "utf8")) as Question[];
  expect(retained).toHaveLength(140);
  for (const record of retained) {
    const q = originals.find(q => q.id === record.id)!;
    const answer = q.nativeB ? Object.fromEntries(q.nativeB.slots.map(slot => [slot.label, slot.answer])) : q.answer;
    expect(answer, q.id).toEqual(record.answer);
  }
  const verifiedQuestions = [...paper, ...qs.filter(q => q.exam !== "general1")];
  const verifiedIds = new Set(verifiedQuestions.map(q => q.id));
  const archivePapers = (JSON.parse(readFileSync(join(process.cwd(), "docs/question-sources/verified-archive-papers.json"), "utf8")) as ArchivePaperEvidence[])
    .filter(paper => paper.questions.some(q => verifiedIds.has(q.id)));
  const evidence = indexArchiveEvidence(archivePapers, doc => {
    const asset = join(process.cwd(), "public/questions/source-archive/nichimu", doc.sha256 + ".pdf");
    return existsSync(asset) && createHash("sha256").update(readFileSync(asset)).digest("hex") === doc.sha256;
  });
  expect(verifiedQuestions.flatMap(q => [
    ...(!evidence.has(q.id) ? [`${q.id}: missing archive evidence`] : []),
    ...checkQuestionQuality(q, url => existsSync(join(process.cwd(), "public", url)), evidence).map(issue => `${q.id}: ${issue.rule}`),
    ...(!isPracticeReadyQuestion(q) ? [`${q.id}: not practice ready`] : []),
  ])).toEqual([]);
  for (const q of verifiedQuestions) expect(EXAM_CONFIGS[q.exam].sessions.some(s => s.session === q.session), q.id).toBe(true);
});
