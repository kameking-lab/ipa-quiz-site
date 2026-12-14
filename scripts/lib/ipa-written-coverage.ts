import { isIpaSourceHost } from "@/lib/questions/source-link";
import type { Question } from "@/lib/questions/types";

// 問題冊子の図版で確認した設問構成。各配列の値は設問1から順に枝問数（0は枝問なし）。ローマ数字や入れ子の枝問はラベルを指定する。
const bookletLayouts: Readonly<Record<string, readonly (number | readonly string[])[]>> = {
  // 2025r07a_es_pm1_qs.pdf、9～13ページ
  "es-2025a-pm1-q1": [5, 3, 3],
  // 同、22～24ページ
  "es-2025a-pm1-q2": [["(1)", "(2)", "(3)(a)", "(3)(b)"], 3, ["(1)", "(2)(a)", "(2)(b)"]],
  // 2025r07a_au_pm1_qs.pdf、5・9・13ページ
  "au-2025a-pm1-q1": [0, ["(i)", "(ii)"], 0, 0],
  "au-2025a-pm1-q2": [0, 0, 0, 0, 0],
  "au-2025a-pm1-q3": [0, 0, 0, 0, 0],
  // 2024r06a_ap_pm_qs.pdf、9～61ページの設問欄
  "ap-2024a-pm-q1": [0, 0, 0, 0, 0, 2],
  "ap-2024a-pm-q2": [4, 3],
  "ap-2024a-pm-q3": [0, 0, 0, 0],
  "ap-2024a-pm-q4": [2, 4, 2],
  "ap-2024a-pm-q5": [2, 2, 2, 0],
  "ap-2024a-pm-q6": [0, 0, 2],
  "ap-2024a-pm-q7": [2, 0, 2, 2],
  "ap-2024a-pm-q8": [0, 3, 2],
  "ap-2024a-pm-q9": [2, 2, 3],
  "ap-2024a-pm-q10": [2, 2, 0, 0],
  "ap-2024a-pm-q11": [3, 2],
  // 2024r06a_au_pm1_qs.pdf、5・9・13ページ
  "au-2024a-pm1-q1": [["(i)", "(ii)", "(iii)"], 0, 0, 0],
  "au-2024a-pm1-q2": [0, 0, 0, 0, 0],
  "au-2024a-pm1-q3": [0, 0, 0, 0, 0, 0],
  // 2024r06h_sa_pm1_qs.pdf、7・13・18ページ
  "sa-2024h-pm1-q1": [2, 3, 2],
  "sa-2024h-pm1-q2": [0, 0, 3, 2],
  "sa-2024h-pm1-q3": [0, 2, 3],
};

const essayExams = new Set(["au", "pm", "sa", "sm", "st"]);
const heading = /^[ \t]*(?:(?:[-#•・]+|\*{1,3})[ \t]*)?(?:問[ \t]*\d+[ \t]+)?設問[ \t]*(\d+|[アイウ])(?=[ \t/:(*、,.。・~〜–-]|$|では|は)/gm;
const questionBranch = /(?:^|\n)[ \t]*(?:[-*•・]+[ \t]*)?\((\d+|i{1,3}|iv|v)\)(?!の|について)/g;
const branch = /(?:^|\n|[。.!?、,;；]|(?<=\)))[ \t]*(?:[-*•・]+[ \t]*)?\((\d+|i{1,3}|iv|v)\)/g;
const nestedBranch = /(?:^|\n|[。.!?])[ \t]*(?:[-*•・]+[ \t]*)?\(([a-z])\)/g;
const grouped = /^[* \t]*[・、,~〜–-][ \t]*(?:設問[ \t]*)?(?:\d+|[アイウ])/;
const editorial = /(?:^|\n)\s*[#* ]*(?:独自(?:の)?|(?:学習用|参考)(?:の)?(?:答案|解答例)|答案構成例)/;
const pointer = /^(?:[（(]?(?:IPA)?(?:の)?(?:公式|原本|掲載)[^。\n]*(?:参照|掲載|確認できます|示します)|解説(?:は|を)?(?:準備中|作成中)|(?:数値解答は)?(?:原本|本文|公式解答例)(?:に示された)?[^。\n]*(?:参照|に沿って計算する|を確認する))[。.)）]*$/;

function plainText(text: string): string {
  return text.normalize("NFKC")
    .replace(/^[ \t]*```(?:text)?[ \t]*$/gm, "")
    .replace(/!?\[[^\]]*\]\([^)]+\)/g, "")
    .replace(/^[ \t]*(?:出典|出所|参照資料)[:：].*/gm, "")
    .trim();
}

function content(text: string): string {
  return text.replace(/^[\s*#:/・、。-]+|[\s*#]+$/g, "");
}

function hasContent(text: string): boolean {
  const value = content(text);
  return /[\p{L}\p{N}←→〇]/u.test(value) && !pointer.test(value) &&
    !/^(?:IPA)?(?:の)?(?:公式(?:の)?|原本の)?(?:解答例(?:・解答の要点)?|出題趣旨)[。.]?$/.test(value);
}

function sections(text: string, branchPattern = branch): Map<string, string> {
  const matches = [...text.matchAll(heading)];
  const result = new Map<string, string>();
  for (const [i, match] of matches.entries()) {
    const label = `設問${match[1]}`;
    const body = text.slice(match.index + match[0].length, matches[i + 1]?.index);
    // 「設問1・2」の共通見出しだけでは個々の根拠を特定できない。
    if (grouped.test(body)) continue;
    const boldTitle = match[0].includes("**") ? body.match(/^([^*\n]*)\*\*/) : null;
    const entry = content(boldTitle
      ? (boldTitle[1].trim().match(/^\([^()]+\)$/)?.[0] ?? "") + body.slice(boldTitle[0].length)
      : body);
    const parts = [...entry.matchAll(branchPattern)];
    if (parts.length === 0) {
      result.set(label, entry);
      continue;
    }
    for (const [j, part] of parts.entries()) {
      const partLabel = `${label}(${part[1]})`;
      const partText = content(entry.slice(part.index + part[0].length, parts[j + 1]?.index));
      const children = [...partText.matchAll(nestedBranch)];
      if (children.length === 0) result.set(partLabel, partText);
      for (const [k, child] of children.entries()) {
        result.set(`${partLabel}(${child[1]})`, content(partText.slice(child.index + child[0].length, children[k + 1]?.index)));
      }
    }
  }
  return result;
}

function expectedParts(question: Question, intent: boolean) {
  if (question.type === "multiple-choice") return { labels: ["大問"], source: "choice" as const };
  const original = question.question.normalize("NFKC");
  if (intent) {
    const essayText = original.replace(/([、。][ \t]*)([アイウ])(?=[ \t]*[:(])/g, "$1設問$2");
    const labels = new Set<string>();
    const kana = "アイウ";
    for (const [, group] of essayText.matchAll(/設問[ \t]*([アイウ](?:[・~〜][アイウ])*)(?=[ \t]*[:(]|[ \t]+\S|に従)/g)) {
      const range = group.match(/^([アイウ])[~〜]([アイウ])$/);
      const listed = range ? kana.slice(kana.indexOf(range[1]), kana.indexOf(range[2]) + 1) : group.replaceAll("・", "");
      for (const label of listed) labels.add(`設問${label}`);
    }
    if (labels.size > 0) return { labels: [...labels], source: labels.size === 3 ? "question" as const : "range" as const };
  } else {
    const labels = [...sections(plainText(original), questionBranch).keys()];
    if (labels.length > 0) return { labels, source: "question" as const };
  }
  const layout = bookletLayouts[question.id];
  if (layout) {
    return {
      labels: layout.flatMap((entry, i) => {
        const parts = typeof entry === "number" ? Array.from({ length: entry }, (_, j) => `(${j + 1})`) : entry;
        return parts.length ? parts.map((part) => `設問${i + 1}${part}`) : `設問${i + 1}`;
      }),
      source: "booklet" as const,
    };
  }
  // 短い導入文に明記された範囲からは、枝問の有無までは分からない。
  const range = original.match(/設問\s*(\d+)\s*[~〜–-]\s*(\d+)\s*に答え/);
  if (range && Number(range[1]) === 1 && Number(range[2]) <= 20) {
    return {
      labels: Array.from({ length: Number(range[2]) }, (_, i) => `設問${i + 1}`),
      source: "range" as const,
    };
  }
  return { labels: [] as string[], source: "unknown" as const };
}

function officialAnswerPdf(value: string | undefined): URL | null {
  const url = value ? URL.parse(value) : null;
  return url?.protocol === "https:" && isIpaSourceHost(url.hostname) && /_ans\.pdf$/i.test(url.pathname)
    ? url
    : null;
}

function textMaterial(question: Question, intent: boolean, pdf: URL) {
  const raw = question.type === "multiple-choice" ? question.answer : question.modelAnswer ?? question.answer;
  const value = typeof raw === "string" ? plainText(raw) : "";
  const parts = new Map<string, string>();
  if (!hasContent(value) || editorial.test(value)) return { available: false, parts };
  if (question.type === "multiple-choice") {
    return { available: /^[アイウエオカキクケコサシスセソタチツテト]+$/.test(value), parts };
  }
  if (intent) {
    // 旧版には見出しなしで転記され、出題趣旨のページを指定しているものがある。
    const available = /^(?:問\s*\d+\s+)?[#* \t]*(?:IPA公式の?)?出題趣旨\s+[^\s]/.test(value) ||
      (/^#page=\d+$/.test(pdf.hash) && /(?:本問|この問題)(?:で|は)/.test(value));
    return { available, parts };
  }
  for (const [label, answer] of sections(value)) {
    if (hasContent(answer)) parts.set(label, answer);
  }
  const available = parts.size > 0 || question.modelAnswerAuthority === "official" ||
    /(?:IPA公式(?:の)?解答例|解答例・解答の要点)\s*[^\n]*\n\s*[^\s]/.test(value);
  return { available, parts };
}

const parentLabel = (label: string) => label.replace(/\(.+$/, "");

export function inspectIpaWrittenCoverage(question: Question, imageExists: (url: string) => boolean) {
  const intent = question.type === "essay" || question.sourceAnswerKind === "intent" ||
    (question.session === "pm2" && essayExams.has(question.exam));
  const pdf = officialAnswerPdf(question.sourceAnswerUrl);
  const images = question.answerImageUrls ?? [];
  const missingImages = images.filter((url) => !imageExists(url));
  const hasOfficialImage = !!pdf && images.length > 0 && missingImages.length === 0 &&
    images.every((url, i) => /(?:解答例|解答の要点|出題趣旨|正答)/.test(question.answerImageAltTexts?.[i] ?? "") ||
      /(?:^|[/-])(?:answer|purpose|intent)[-./]/i.test(url));
  const officialText = pdf ? textMaterial(question, intent, pdf) : { available: false, parts: new Map<string, string>() };
  const expected = expectedParts(question, intent);
  const answerParents = new Set([...officialText.parts.keys()].map(parentLabel));
  const absentFromText = intent || question.type === "multiple-choice" ? [] : expected.labels.filter((label) =>
    expected.source === "range" ? !answerParents.has(label) : !officialText.parts.has(label),
  );
  const missingAnswerParts = hasOfficialImage ? [] : absentFromText;
  const imageAnswerParts = hasOfficialImage ? absentFromText : [];
  const hasOfficialMaterial = officialText.available || hasOfficialImage;

  const explanation = plainText([question.explanation, ...(question.explanationSections ?? []).map(({ label, text }) =>
    text.trim() ? `${label}\n${text}` : "",
  )].join("\n"));
  const hasExplanation = hasContent(explanation);
  const labelledExplanation = explanation
    .replace(/[。、][ \t]*(?=設問[アイウ](?:[:：]|では|は))/g, "\n")
    .replace(/^([ \t]*設問[アイウ])(?=で|の[^\n。、]{1,12}は)/gm, "$1 ");
  const comparable = (text: string) => text.replace(/[\s。、，,.]/g, "");
  const explained = [...sections(labelledExplanation)].filter(([label, text]) => {
    const answer = officialText.parts.get(label);
    return hasContent(text) && (!answer || comparable(text) !== comparable(answer)) &&
      !/^[\d,./+%×÷−-]+(?:MB|Mバイト|秒|円)?[。.]?$/i.test(text) &&
      !/^(?:では|は|について)?[、,：:\s]*[^。]*?(?:を確認する|に沿って計算する|を参照する)[。.]?$/.test(text);
  }).map(([label]) => label);
  const explainedLabels = new Set(expected.source === "range" ? explained.map(parentLabel) : explained);
  const unmarked = expected.labels.filter((label) =>
    label === "大問" ? !hasExplanation : !explainedLabels.has(label),
  );
  // 解答例に印字された枝問は参考情報。ここから問題の設問構成は確定しない。
  const provisional = expected.source === "unknown" || expected.source === "range"
    ? [...officialText.parts.keys()].filter((label) => !expected.labels.includes(label) && !explained.includes(label))
    : [];

  return {
    id: question.id,
    intent,
    missingAnswer: !intent && (!hasOfficialMaterial || missingAnswerParts.length > 0),
    missingIntent: intent && !hasOfficialMaterial,
    missingExplanation: !hasExplanation,
    layoutSource: expected.source,
    expected: expected.labels,
    missingAnswerParts,
    imageAnswerParts,
    missingImages,
    unmarked,
    provisional,
    needsReview: question.needsReview === true || question.publicAllowed === false,
  };
}
