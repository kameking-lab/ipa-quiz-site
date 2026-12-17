import type { Question } from "@/lib/questions/types";
import { isImageOnlyQuestion } from "@/lib/questions/content-quality";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { BILLING_SAMPLE_ID } from "@/lib/billing/sample";
import archiveDuplicates from "@/docs/question-sources/ipa-archive-duplicates.json";

const existingTargets = new Set([
  BILLING_SAMPLE_ID,
  ...Object.values(archiveDuplicates),
  // These published 301 destinations must stay reachable as more SA papers are added.
  "ap-2009a-am-q36",
  "sa-2015a-am2-q13",
  // The legacy /ap/q/2019-autumn-am/q78 already redirects to the AP page.
  "ap-2019a-am-q78",
  // These existing archive destinations also occur in the replenished papers.
  "ap-2012a-am-q47", "ap-2014a-am-q75", "ap-2014a-am-q78", "ap-2016a-am-q56",
  "nw-2016a-am2-q19", "sa-2014a-am2-q12", "sa-2015a-am2-q8", "sa-2016a-am2-q10",
  "sa-2017a-am2-q24", "sa-2019a-am2-q7", "es-2020a-am2-q4", "sm-2017a-am2-q16",
]);

// Already published 301s can be cached. Keep their destinations when a new
// edition changes the preferred representative of an exact repeat group.
const publishedRepeatTargets = new Map([
  ["ap-2017a-am-q66", "ap-2012a-am-q66"],
  ["ap-2025h-am-q14", "ap-2021h-am-q17"],
  ["sc-2019a-am1-q1", "sc-2012a-am1-q1"],
  // Archive spellings of these AP URLs already return a 301 to the AP page.
  ["sa-2017a-am1-q6", "ap-2021h-am-q17"],
  ["sa-2017a-am1-q25", "ap-2012a-am-q66"],
  ["st-2015a-am1-q13", "ap-2015a-am-q42"],
  ["st-2015a-am1-q16", "ap-2015a-am-q46"],
  ["st-2015a-am1-q24", "ap-2013h-am-q66"],
  ["st-2015a-am1-q26", "ap-2017h-am-q66"],
  ["st-2016a-am1-q17", "ap-2016a-am-q50"],
  ["st-2017a-am1-q8", "ap-2017a-am-q24"],
  ["st-2017a-am1-q22", "ap-2014a-am-q60"],
  ["st-2018a-am1-q21", "ap-2018a-am-q58"],
  ["st-2019a-am1-q4", "ap-2010a-am-q5"],
  ["st-2019a-am1-q30", "ap-2023a-am-q78"],
]);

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
    // Round 36 was first published on the marketing exam's original route.
    if (q.exam === "zensho-marketing" && q.year === 2021 && q.season === "annual" &&
        q.session === "gakka" && q.sourcePdfUrl.endsWith("/eco_36_marketing.pdf")) return 2;
    // The 2024 common aptitude booklet was first published under food sanitation.
    if (q.exam === "shokuhin-eisei-kanshiin" && q.year === 2024 && q.session === "kiso" &&
        q.sourcePdfUrl.split("#", 1)[0] === "https://www.jinji.go.jp/content/000007518.pdf") return 2;
    // Keep the common 2026 booklet's original destination as more classes are added.
    if (q.exam === "kikenbutsu-otsu3" && q.year === 2026 && q.season === "published" && q.qNumber <= 25) return 2;
    return q.session === "am1" || q.session === "kyotsu" ? 1 : 0;
  }
  const repeats = new Map<string, Question>();
  const targets = new Map(publishedRepeatTargets);
  const aliases = new Map<string, Question>();
  for (const group of byStem.values()) {
    if (group.length < 2) continue;
    const sheets = new Map<string, Question[]>();
    for (const q of group) {
      const source = representative(q);
      if (source !== q) {
        sharedTargets.add(source.id);
        // ST and SA may now share a representative. Keep the explicit ST
        // redirect and resolve both views to the same exact AP repeat.
        const target = publishedRepeatTargets.get(q.id);
        if (target && isPracticeReadyQuestion(q) && answerSheet(q) === answerSheet(source)) {
          targets.set(source.id, target);
          aliases.set(q.id, source);
        }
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
      // Prefer a published destination within the exact match group. For new
      // groups, keep the fixed public sample and prefer earlier appearances.
      const publishedTargets = new Set(matches.map(q => targets.get(q.id)));
      const first = matches.find(q => publishedTargets.has(q.id)) ?? matches.sort((a, b) =>
        priority(b) - priority(a) ||
        a.year - b.year || a.id.localeCompare(b.id, "en"))[0];
      for (const q of matches) {
        if (q !== first && (priority(q) < 2 || targets.get(q.id) === first.id)) {
          repeats.set(q.id, first);
        }
      }
    }
  }
  for (const [id, source] of aliases) {
    const target = repeats.get(source.id);
    if (target && target.id === targets.get(id)) repeats.set(id, target);
  }
  return repeats;
}
