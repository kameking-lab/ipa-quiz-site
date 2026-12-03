import { isImageOnlyQuestion } from "@/lib/questions/content-quality";
import type { Question } from "@/lib/questions/types";

const requestEnding = /(?:[?？]|(?:か|求めよ|求めなさい|答えよ|選べ|選びなさい|述べよ|示せ)[。．]?)$/u;
const genericRequest = /^(?:(?:[0-9０-９一二三]\s*つ|全て|すべて)(?:選べ|選びなさい)|(?:最も)?(?:正しい|誤っている|適切な|不適切な)(?:もの|の|組合せ)(?:はどれか|を選べ))[。．]?$/u;
const sentenceBoundary = /(?<=[。！？?])(?=[^」）)])|(?<=[.!])\s+(?=[A-Z])/u;
const contextualLead = /^(?:(?:この|その|上記の?|以上の?)とき[、，,\s]|(?:この|その|上記の?|以上の?)(?:場合|結果|こと|図|文章|記述|条件|組合せ)(?:[、，,。\s]|について|において|で|の|から|を|が|として)|(?:次|以下|下記)の?うち(?:[、，,。\s]|最も|正しい|誤って)|(?:次|以下|下記)の(?:文|文章|問い|問|記述|表|図)(?:[、，,。\s]|を読|に答)|それぞれ[、，,\s])/u;
const setupLead = /^(?:(?:図(?:[Ⅰ-ⅫIVX\d０-９]+)?(?:のように|において|に示すように)|(?:次|以下)のように|ここで|いま)[、，,]\s*)+/u;
const standaloneInstruction = /^(?:次|以下|下記)の[^。]*(?:読み|読んで|を見て|を踏まえ)[^。]*(?:答えよ|答えなさい|答えてください)[。．]?$/u;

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
  const topic = q.topicTags.find(tag => tag !== q.exam && tag !== q.category) || q.category;
  return topic ? topic + " " + prompt : prompt;
}

/** Use the printed question, including its final request when a case or passage precedes it. */
export function questionSearchText(q: Question): string {
  const blocks = q.question.trim().split(/\n\s*---\s*\n/u);
  // Language papers often put a passage before a rule and the actual item after it.
  let text = blocks.at(-1)?.trim() || q.question;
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
      text = q.topicTags.filter(tag => tag !== q.exam && tag !== q.category).at(-1) || q.category;
    }
  }
  // Ignore trailing selection counts, conditions and the statements following a combination question.
  const sentences = clean(text).split(sentenceBoundary)
    .map(s => s.trim()).filter(Boolean);
  const precedingBlock = blocks.length > 1 ? clean(blocks.slice(0, -1).join(" ")).split(sentenceBoundary).map(s => s.trim()) : [];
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
