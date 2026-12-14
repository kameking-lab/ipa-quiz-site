import { createHash } from "node:crypto";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { expect, it } from "vitest";
import { choiceDisplayLabel, questionNumberLabel } from "@/lib/questions/display";
import { displayQuestionExplanation } from "@/lib/questions/explanation-display";
import { EXAM_CONFIGS } from "@/lib/exam-config";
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
  const written = paper.filter(q => q.session === "eigo").sort((a, b) => a.qNumber - b.qNumber);
  expect(written.map(questionNumberLabel)).toEqual([
    ...Array.from({ length: 9 }, (_, i) => `A-${i + 1}`),
    ...[1, 2, 3].flatMap(n => Array.from("アイウエオ", letter => `B-${n} ${letter}`)),
  ]);
  for (const q of written.slice(0, 5)) {
    expect(q.question).toContain("soot 煤（すす）");
    expect(q.question).toContain("residual 残渣（ざんさ）油");
    expect(q.question).not.toContain("すす ざんさ");
  }
  const ruled = written[15];
  expect(ruled.answer).toBe("キ");
  expect(choiceDisplayLabel(ruled, "キ")).toBe("7");
  expect(ruled.choices?.キ).toBe("ruled");
  expect(displayQuestionExplanation(ruled, ruled.explanation)).toContain("公表正答は7（ruled）です");
  const originals = JSON.parse(readFileSync(join(process.cwd(), "data/questions/general1/two-sittings.json"), "utf8")) as Question[];
  expect(retained).toHaveLength(140);
  for (const record of retained) {
    const q = originals.find(q => q.id === record.id)!;
    const answer = q.nativeB ? Object.fromEntries(q.nativeB.slots.map(slot => [slot.label, slot.answer])) : q.answer;
    expect(answer, q.id).toEqual(record.answer);
  }
  const archivePapers = (JSON.parse(readFileSync(join(process.cwd(), "docs/question-sources/verified-archive-papers.json"), "utf8")) as ArchivePaperEvidence[])
    .filter(paper => paper.questions.some(q => ids.has(q.id)));
  const evidence = indexArchiveEvidence(archivePapers, doc => {
    const asset = join(process.cwd(), "public/questions/source-archive/nichimu", doc.sha256 + ".pdf");
    return existsSync(asset) && createHash("sha256").update(readFileSync(asset)).digest("hex") === doc.sha256;
  });
  expect(qs.flatMap(q => [
    ...checkQuestionQuality(q, url => existsSync(join(process.cwd(), "public", url)), evidence).map(issue => `${q.id}: ${issue.rule}`),
    ...(!isPracticeReadyQuestion(q) ? [`${q.id}: not practice ready`] : []),
  ])).toEqual([]);
  for (const q of qs) expect(EXAM_CONFIGS[q.exam].sessions.some(s => s.session === q.session), q.id).toBe(true);
});
