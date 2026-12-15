import type { Question } from "@/lib/questions/types";
import { isImageOnlyQuestion } from "@/lib/questions/content-quality";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { BILLING_SAMPLE_ID } from "@/lib/billing/sample";
import archiveDuplicates from "@/docs/question-sources/ipa-archive-duplicates.json";

const existingTargets = new Set([BILLING_SAMPLE_ID, ...Object.values(archiveDuplicates)]);

// This published 301 can be cached. Keep its destination when a newly
// registered exam view makes the 2019 sitting a shared-paper representative.
const publishedMorningRepeat = { from: "sc-2019a-am1-q1", to: "sc-2012a-am1-q1" };

function bookletSlot(q: Question) {
  return [q.sourcePdfUrl, q.year, q.season, q.session, q.qNumber].join("|");
}

// Do not fold case, mathematical symbols, spaces within words or line breaks.
// These can change the answer (code, units, formulae and language questions).
function printedText(text: string) {
  return text.trim().replace(/\r\n/g, "\n").replace(/[ \t　]+/g, " ");
}

// These releases guarantee a separate canonical URL for every accepted paper
// slot, including independently explained repeats (native580, maritime2, lab75).
const individualPapers = new Set(["amateur2", "maritime-radar", "maritime2", "rinsho-kensagishi"]);

function isStandalone(q: Question) {
  return !individualPapers.has(q.exam) && q.type === "multiple-choice" && !q.part &&
    !q.audio && !q.questionAudioUrl && !q.nativeB && q.question.trim().length >= 10 &&
    !isImageOnlyQuestion(q);
}

function answerSheet(q: Question) {
  const choices = Object.entries(q.choices ?? {}).sort(([a], [b]) => a.localeCompare(b, "ja"));
  if (choices.length < 2 || choices.some(([, text]) => !text.trim())) return;
  return JSON.stringify([
    choices.map(([key, text]) => [key, printedText(text)]), q.answer,
    q.requiredSelections, q.acceptedAnswerCombinations, q.lawReferenceDate,
    // A shared crop can occur in several subjects. Different figures, tables
    // or instructions always keep their own URL, even for identical text.
    q.hasImage, q.imageUrls ?? [], q.choiceImageUrls, q.answerImageUrls,
    q.originalContent, q.questionNotice, q.sourcePresentation,
  ]);
}

// Resolve only repeat appearances of complete, playable printed questions.
// The same words in two slots of a single paper can refer to different material.
export function repeatedQuestions(questions: readonly Question[], representative: (q: Question) => Question) {
  const byStem = new Map<string, Question[]>();
  // A retired morning-I variant resolves to a playable copy in the same
  // official booklet. Keep that destination even when an older paper repeats it.
  const archiveSlots = new Set<string>();
  for (const q of questions) {
    if (q.session === "am1" && q.sourcePdfUrl && !isPracticeReadyQuestion(q)) {
      archiveSlots.add(bookletSlot(q));
    }
    if (!isStandalone(q)) continue;
    const stem = printedText(q.question);
    const group = byStem.get(stem);
    if (group) group.push(q);
    else byStem.set(stem, [q]);
  }

  // A shared booklet's exam-specific views must keep their own sitting's canonical.
  const sharedTargets = new Set<string>();
  function priority(q: Question) {
    if (existingTargets.has(q.id) || sharedTargets.has(q.id) ||
        (q.session === "am1" && archiveSlots.has(bookletSlot(q)))) return 2;
    // The 2024 common aptitude booklet was first published under food sanitation.
    if (q.exam === "shokuhin-eisei-kanshiin" && q.year === 2024 && q.session === "kiso" &&
        q.sourcePdfUrl.split("#", 1)[0] === "https://www.jinji.go.jp/content/000007518.pdf") return 2;
    // Keep the common 2026 booklet's original destination as more classes are added.
    if (q.exam === "kikenbutsu-otsu3" && q.year === 2026 && q.season === "published" && q.qNumber <= 25) return 2;
    return q.session === "am1" || q.session === "kyotsu" ? 1 : 0;
  }
  const repeats = new Map<string, Question>();
  for (const group of byStem.values()) {
    if (group.length < 2) continue;
    const sheets = new Map<string, Question[]>();
    for (const q of group) {
      const source = representative(q);
      if (source !== q) {
        sharedTargets.add(source.id);
        continue;
      }
      if (!isPracticeReadyQuestion(q)) continue;
      const key = answerSheet(q);
      if (!key) continue;
      const matches = sheets.get(key);
      if (matches) matches.push(q);
      else sheets.set(key, [q]);
    }
    for (const matches of sheets.values()) {
      if (matches.length < 2) continue;
      const papers = new Set(matches.map(q => [q.exam, q.year, q.season, q.session, q.subject].join("/")));
      if (papers.size !== matches.length) continue;
      const publishedTarget = matches.some(q => q.id === publishedMorningRepeat.from)
        ? matches.find(q => q.id === publishedMorningRepeat.to)
        : undefined;
      // Keep the fixed public sample and prefer earlier appearances, so a new
      // edition does not normally move an already indexed URL.
      const first = publishedTarget ?? matches.sort((a, b) =>
        priority(b) - priority(a) ||
        a.year - b.year || a.id.localeCompare(b.id, "en"))[0];
      for (const q of matches) {
        const publishedSource = publishedTarget && q.id === publishedMorningRepeat.from;
        if (q !== first && (publishedSource || priority(q) < 2)) repeats.set(q.id, first);
      }
    }
  }
  return repeats;
}
