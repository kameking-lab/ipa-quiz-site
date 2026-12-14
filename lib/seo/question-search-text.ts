import { practiceCategoryLabel } from "@/lib/questions/practice-session";
import { isImageOnlyQuestion } from "@/lib/questions/content-quality";
import type { Question } from "@/lib/questions/types";

const requestEnding = /(?:[?？]|(?:か|求めよ|求めなさい|答えよ|選べ|選びなさい|述べよ|示せ)[。．]?)$/u;
const genericRequest = /^(?:(?:[0-9０-９一二三]\s*つ|全て|すべて)(?:選べ|選びなさい)|(?:最も)?(?:正しい|誤っている|適切な|不適切な|適当な|不適当な|適当でない)(?:もの|の|組合せ|対応)(?:はどれか|を(?:[1-3１-３一二三]つ)?選(?:べ|びなさい)))[。．]?$/u;
const sentenceBoundary = /(?<=[。！？?])(?=[^」）)])|(?<=[.!])\s+(?=[A-Z])/u;
const contextualLead = /^(?:(?:この|その|上記の?|以上の?)とき[、，,\s]|(?:この|その|上記の?|以上の?)(?:場合|結果|こと|図|文章|記述|条件|組合せ)(?:[、，,。\s]|について|において|で|の|から|を|が|として)|(?:次|以下|下記)の?うち(?:[、，,。\s]|最も|正しい|誤って)|(?:次|以下|下記)の(?:文|文章|問い|問|記述|表|図)(?:[、，,。\s]|を読|に答)|それぞれ[、，,\s])/u;
const setupLead = /^(?:(?:図(?:[Ⅰ-ⅫIVX\d０-９]+)?(?:のように|において|に示すように)|(?:次|以下)のように|ここで|いま)[、，,]\s*)+/u;
const standaloneInstruction = /^(?:次|以下|下記)の[^。]*(?:読み|読んで|を見て|を踏まえ)[^。]*(?:答えよ|答えなさい|答えてください)[。．]?$/u;

function comparable(text: string) {
  return text.normalize("NFKC").toLowerCase().replace(/\s+/gu, "");
}

// Circled numbers lose their identity under NFKC. Remove the printed choice
// marker first, without removing an unlabelled numeric answer such as 150.
function choiceText(text: string) {
  return text.trim().replace(/^[①-⑳❶-❿]/u, "").normalize("NFKC")
    .replace(/^(?:\(\d{1,2}\)|\d{1,2}(?:[、:)]|\.(?!\d)|\s+))\s*(?=\S)/u, "");
}

/** Suppress editorial additions that would supply the answer to a blank. */
export function safeSearchLabel(q: Question, label: string | undefined): string {
  if (!label || !q.choices) return label ?? "";
  const keys = Array.isArray(q.answer) ? q.answer : [q.answer];
  const choices: Record<string, string> = q.choices;
  const candidate = comparable(label);
  for (const key of [...keys, ...(q.acceptedAnswerCombinations?.flat() ?? [])]) {
    if (!Object.hasOwn(choices, key)) continue;
    const answer = comparable(choiceText(choices[key]));
    if (answer && candidate.includes(answer)) return "";
  }
  return label;
}

export function searchCategory(q: Question) {
  return safeSearchLabel(q, practiceCategoryLabel(q.category, q.exam));
}

function clean(text: string): string {
  return text.replace(/([㐀-鿿々〆]+)｛[^｝]+｝/gu, "$1")
    .replace(/\*\*|^\s*#{1,6}\s+/gmu, "")
    .replace(/\s+/gu, " ").trim();
}

function skipPrefix(text: string): string {
  return text.replace(/^(?:(?:(?:第[\d０-９]+回\s+(?:午前|午後)\s+)?問(?:題)?\s*[\d０-９]+|図\s*[\d０-９]+)[：:．.、\s]+|[●◆■▶※]+\s*)+/u, "")
    .replace(/^(?:次の|下記の?|以下の)(?:うち[、，,]\s*|[<＜【][^>＞】]{1,32}[>＞】]において[、，,]\s*|(?!うち))/u, "")
    .replace(/^図(?:\s*[\d０-９]+)?(?:のような|に示す)\s*/u, "").trim() || text;
}

function identifyingText(prompt: string, context: string[], q: Question): string {
  const lead = contextualLead.exec(prompt);
  if (!lead && !genericRequest.test(prompt)) return prompt;
  const earlier = context.filter(s => !standaloneInstruction.test(s))
    .map(s => skipPrefix(s.replace(setupLead, "")))
    .find(s => s && !contextualLead.test(s) && !genericRequest.test(s));
  if (earlier) return earlier + " " + prompt;

  // An item may have no printed introduction of its own.
  const remainder = lead ? prompt.slice(lead[0].length).replace(/^[、，,\s]+/u, "") : "";
  if (remainder && !contextualLead.test(remainder) && !genericRequest.test(remainder)) return remainder;
  const topic = safeSearchLabel(q, q.topicTags.find(tag => tag !== q.exam && tag !== q.category)) || searchCategory(q);
  return topic ? topic + " " + prompt : prompt;
}

/** Use the printed question, including its final request when a case or passage precedes it. */
function printedPrompt(q: Question): string {
  const blocks = q.question.trim().split(/\n\s*---\s*\n/u);
  // Language papers often put a passage before a rule and the actual item after it.
  let text = blocks.at(-1)?.trim() || q.question;
  // Some papers print only a common instruction before the individual item.
  // Use the figures or sentence actually printed below it, never an answer.
  if (q.exam.startsWith("zensho-calc") && /^(?:次の)?(?:金額の[小合]計を求めなさい|計算の答えを求めよ)/u.test(text)) {
    const [instruction, ...values] = text.split(/\n+/u);
    if (values.join("").trim()) return clean(values.join(" ")) + " " + skipPrefix(clean(instruction));
  }
  if (q.exam.startsWith("zensho-english")) {
    if (text.endsWith("問題冊子の指示に従い、答えの番号を選びなさい。")) return searchCategory(q) || "リスニング";
    text = text.replace(/^(?:英文の)?空欄に入る(?:最も適当な)?語を選びなさい。\s*(?=\S)/u, "");
  }
  if (q.exam === "dekyo-digital2" && q.part) {
    // The repeated directions above the numbered blank do not identify the item.
    text = text.replace(/^第[０-９\d]+問[^\n]*\n+\s*[（(][０-９\d]+[）)]\s*/u, "");
  }
  const gap = /^空所[（(](\d+)[)）]に/u.exec(text);
  if (gap && blocks.length > 1) {
    const passage = clean(blocks[0]);
    const sentence = passage.split(/(?<=[.!?])\s+/u).find(s => s.includes(`(${gap[1]})`));
    if (sentence) text = sentence;
  }
  text = text.replace(/^(?:空所に入れるのに|示した漢字の|次の(?:英文|文|文章)を読[みん])[^\n。]*[。．]\s*(?=\S)/u, "");
  if (q.exam.startsWith("kanken-") && text.includes("\n")) {
    const [instruction, ...item] = text.split(/\n+/u);
    if (item.join("").trim()) return clean(item.join(" ")) + " " + clean(instruction);
  }
  if (isImageOnlyQuestion(q) || q.hasImage && /^(?:.{1,12} )?問題[\d０-９]+[（(][^）)]*[）)]$/u.test(text)) {
    text = q.originalContent?.body?.trim() || text;
    // Full-page scans sometimes have just a printed number or an instruction to open the scan.
    if (!text.trim() || /公式(?:原本問題|原問)画像|原本画像の設問|原問題の本文・選択肢|^(?:.{0,24}\s)?(?:問題?|第)\s*[\d０-９]+(?:問|[（(][^）)]*[）)])?[。.]?$/u.test(text)) {
      text = safeSearchLabel(q, q.topicTags.filter(tag => tag !== q.exam && tag !== q.category).at(-1)) || searchCategory(q) || "原本画像の設問";
    }
  }
  // Ignore trailing selection counts, conditions and the statements following a combination question.
  const sentences = clean(text).split(sentenceBoundary)
    .map(s => s.trim()).filter(Boolean);
  const precedingBlock = blocks.length > 1 ? clean(blocks.slice(0, -1).join(" ")).split(sentenceBoundary).map(s => s.trim()) : [];
  const request = sentences.filter(s => requestEnding.test(s) && !/^[0-9０-９一二三]つ選/u.test(s)).at(-1);
  if (request && genericRequest.test(request)) {
    const context = sentences.slice(0, sentences.lastIndexOf(request)).filter(s => !standaloneInstruction.test(s));
    if (context.length) return skipPrefix(context.join(" ")) + " " + request;
  }
  const lastRequest = sentences.filter(s => requestEnding.test(s) && !genericRequest.test(s)).at(-1);
  if (lastRequest) {
    // A reference such as 下線部⒜ needs the words it points at in the passage.
    const marker = /^下線部([⒜-⒵])/u.exec(lastRequest)?.[1];
    const at = marker ? text.indexOf(marker) : -1;
    if (at >= 0 && at < text.lastIndexOf(lastRequest)) {
      return clean(text.slice(at + 1).split(/[。⒜-⒵]/u)[0]) + " " + lastRequest;
    }
    const prompt = skipPrefix(lastRequest);
    const context = sentences.slice(0, sentences.lastIndexOf(lastRequest));
    if (contextualLead.test(prompt) || genericRequest.test(prompt)) {
      return identifyingText(prompt, [...context, ...precedingBlock], q);
    }
    const previous = sentences[sentences.lastIndexOf(lastRequest) - 1];
    if (prompt.length < 26 && previous && /^(?:この|その|[Ａ-ＺA-Z]\s*さん|看護師|外来)/u.test(prompt)) {
      return prompt + " " + previous;
    }
    return prompt;
  }
  const context = sentences.filter(s => !genericRequest.test(s));
  if (genericRequest.test(sentences.at(-1) ?? "") && context.length > 1) {
    return identifyingText(skipPrefix(context.at(-1)! + " " + sentences.at(-1)), [...context.slice(0, -1), ...precedingBlock], q);
  }
  return identifyingText(skipPrefix(context.join(" ") || clean(text)), precedingBlock, q);
}

// Some standalone questions supply only an instruction and the options.
// Give the reader the field without exposing an option or an answer.
const selectionOnly = /^(?:.{0,8}(?:うち|として|のは|について|選択肢)[、， ]*)?(?:最も)?(?:正しい|正しくない|誤っている|適切な|不適切な|適当な|妥当な|適切でない|間違っている|誤った|不適当な)(?:もの|の|記述|組合せ|組み合わせ|選択肢)?(?:はどれ(?:です)?か|を(?:[一二１２12]つ)?選(?:べ|びなさい)|か)[。．?？]*$/u;

export function questionSearchText(q: Question): string {
  const prompt = printedPrompt(q);
  if (!selectionOnly.test(prompt) && prompt !== "次のうちから選べ。") return prompt;
  const field = searchCategory(q);
  return field && !prompt.includes(field) ? field + "　" + prompt : prompt;
}

/** Count Unicode code points and prefer a nearby word boundary when clipping English. */
export function searchExcerpt(text: string, limit: number): string {
  if (text.length <= limit) return text;
  const chars = Array.from(text.slice(0, 2 * limit + 2));
  if (chars.length <= limit) return text;
  let head = chars.slice(0, limit - 1).join("");
  if (/[a-z]$/iu.test(head) && /[a-z]/iu.test(chars[limit - 1])) {
    head = head.replace(/\s+[a-z’-]+$/iu, match => head.length - match.length >= limit - 6 ? "" : match);
  }
  return head.trimEnd() + "…";
}

const words = new Intl.Segmenter("ja", { granularity: "word" });

/** Continue a clipped title at a clause or word boundary in the printed text. */
export function questionContinuation(stem: string, titleStem: string): string {
  if (stem === titleStem) return stem;
  const cut = titleStem.length - 1;
  const prefix = stem.slice(0, cut);
  const clause = Math.max(prefix.lastIndexOf("、"), prefix.lastIndexOf("，"), prefix.lastIndexOf("。"));
  if (clause >= 8) return stem.slice(clause + 1).trimStart();
  const boundary = words.segment(stem.slice(0, cut + 32)).containing(cut);
  return "…" + stem.slice(boundary?.index ?? cut).trimStart();
}
