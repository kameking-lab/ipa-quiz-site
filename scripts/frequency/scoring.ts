import { isImageOnlyQuestion, isOriginalChoicePlaceholder } from "@/lib/questions/content-quality";
import { formatQuestionAnswerForDisplay } from "@/lib/questions/display";
import type { ChoiceKey, Question } from "@/lib/questions/types";

export function normalizeText(text: string): string {
  return text.normalize("NFKC").toLowerCase()
    .replace(/!\[[^\]]*\]\([^\n)]*\)/gu, "")
    .replace(/\[([^\]]+)\]\([^\n)]*\)/gu, "$1")
    .replace(/[^\p{L}\p{M}\p{N}]/gu, "");
}

export function textGrams(text: string): Set<string> {
  const chars = Array.from(normalizeText(text));
  const grams = new Set<string>();
  // Keep short textual choices, such as 「誤り」, comparable by exact match.
  if (chars.length > 0 && chars.length < 3) grams.add(chars.join(""));
  for (let i = 0; i + 2 < chars.length; i++) grams.add(chars[i] + chars[i + 1] + chars[i + 2]);
  return grams;
}

export function jaccardFromCounts(shared: number, a: number, b: number): number {
  const total = a + b - shared;
  return total ? shared / total : 0;
}

export function jaccard(a: Set<string>, b: Set<string>): number {
  let shared = 0;
  const [small, large] = a.size <= b.size ? [a, b] : [b, a];
  for (const gram of small) if (large.has(gram)) shared++;
  return jaccardFromCounts(shared, a.size, b.size);
}

export function combineScores(stem: number, answer: number | null): number {
  // Round at a finer precision than the histogram and threshold.
  const score = answer === null ? stem : (9 * stem + answer) / 10;
  return Math.round(score * 1e12) / 1e12;
}

type AnswerStatus = "text" | "numeric" | "written" | "other-format" | "image-only" | "missing";

interface AnswerText {
  status: AnswerStatus;
  text: string;
  grams: Set<string>;
}

function unionGrams(texts: readonly string[]): Set<string> {
  const grams = new Set<string>();
  for (const text of texts) {
    for (const gram of textGrams(text)) grams.add(gram);
  }
  return grams;
}

const numericAnswer = /^[+\-−]?\s*(?:\d+(?:[,.]\d+)*|\.\d+)(?:\s*(?:[/÷:×*~〜–−-]|分の|[eE][+\-]?)\s*\d+(?:[,.]\d+)*(?:\s*\^\s*[+\-]?\d+)?)*(?:\s*(?:[%°℃]|[kMGTµμmcn]?(?:B|b|bps|bit|byte|Hz|s|sec|min|g|m|W|V|A|N|Pa|J|Ω)(?:[23])?|円|秒|分|時間|日|年|回|個|倍|割|点|人|台|件|ビット|バイト))?$/u;

function choiceText(q: Question, key: ChoiceKey): string {
  const text = q.choices?.[key]?.trim() ?? "";
  if (isOriginalChoicePlaceholder(text)) return "";
  if (q.choiceImageUrls?.[key] && /^(?:[図表]|選択肢|※?画像)(?:\s*のとおり|[：:\s]*[ァ-ヶA-Z0-9]+)?$/u.test(text.normalize("NFKC"))) return "";
  return text;
}

export function comparableAnswer(q: Question): AnswerText {
  const fallback = (status: Exclude<AnswerStatus, "text">, text?: string): AnswerText => ({
    status,
    text: text ?? formatQuestionAnswerForDisplay(q, q.answer),
    grams: new Set(),
  });
  if (q.type === "numeric") return fallback("numeric");
  if (q.type === "descriptive" || q.type === "essay") {
    return fallback("written", q.modelAnswer || (q.answerImageUrls?.length ? "（正解は画像）" : undefined));
  }
  if (q.type !== "multiple-choice") return fallback("other-format");

  const keys = [...new Set(q.acceptedAnswerCombinations?.flat() ?? (Array.isArray(q.answer) ? q.answer : [q.answer]))] as ChoiceKey[];
  const texts = keys.map(key => choiceText(q, key));
  const missingText = texts.some(text => !normalizeText(text));
  const display = texts.map((text, i) => text || (q.choiceImageUrls?.[keys[i]] ? "（正解肢は画像）" : keys[i])).join(" / ");
  if (q.officialScoring || keys.length === 0) return fallback("missing");
  if (missingText) {
    const imageOnly = isImageOnlyQuestion(q) || q.answerImageUrls?.length || keys.some(key => q.choiceImageUrls?.[key]);
    return fallback(imageOnly ? "image-only" : "missing", display);
  }
  if (texts.some(text => numericAnswer.test(text.normalize("NFKC")))) return fallback("numeric", display);
  return { status: "text", text: display, grams: unionGrams(texts) };
}

export function prepareQuestionText(q: Question) {
  const stemText = isImageOnlyQuestion(q) ? q.originalContent?.body ?? "" : q.question;
  return {
    stemText,
    stem: textGrams(stemText),
    answer: comparableAnswer(q),
    choices: unionGrams((Object.keys(q.choices ?? {}) as ChoiceKey[]).map(key => choiceText(q, key))),
  };
}
