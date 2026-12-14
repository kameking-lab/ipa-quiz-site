import { questionFormatCopy } from "@/lib/questions/format-copy";
import { questionSourceEdition, questionSourceExam } from "@/lib/questions/source-label";
import { getQualificationByExamCode } from "@/lib/qualifications/catalog";
import type { Question } from "@/lib/questions/types";
import { sessionLabel } from "@/lib/seo/question-jsonld";
import { questionNumberForLearner } from "@/lib/questions/display";
import { isImageOnlyQuestion } from "@/lib/questions/content-quality";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import { examLabelAt, getExamNameHistory } from "@/lib/exam-naming/history";
import { displayQuestionExplanation } from "@/lib/questions/explanation-display";
import { sourcePracticeSessionLabel } from "@/lib/questions/practice-session";
import { questionContinuation, questionSearchText, safeSearchLabel, searchCategory, searchExcerpt } from "./question-search-text";

const STEM_MAX = 32;
const TITLE_SEPARATOR = "｜答えと解説｜";
const DESCRIPTION_MAX = 158;

function searchSourceExam(q: Question) {
  const name = q.exam.startsWith("shobo-setsubishi-") ? getQualificationByExamCode(q.exam)?.shortName : undefined;
  return name ?? questionSourceExam(q);
}

/** Source identity for the page heading and search description. */
export function questionHeading(q: Question): string {
  return `${questionHeadingContext(q)} ${questionNumberForLearner(q)}`;
}

export function questionHeadingContext(q: Question): string {
  // Shared booklets and multiple subjects reuse printed item numbers.
  const field = q.session === "am1" && searchSourceExam(q) === "高度試験共通"
    ? examLabelAt(q.exam, q.year, q.season)
    : q.exam === "energy-kanri" ? q.topicTags.find(tag => tag === "電気分野" || tag === "熱分野")
    : q.exam === "riku-tech1" && q.topicTags.length > 1 ? q.topicTags.at(-1)
    : undefined;
  return [questionSourceEdition(q), searchSourceExam(q), safeSearchLabel(q, field),
    questionSessionContext(q)].filter(Boolean).join(" ");
}

function questionSessionContext(q: Question): string {
  const session = sourcePracticeSessionLabel(q) ?? sessionLabel(q.session, q.exam);
  const number = questionNumberForLearner(q);
  if (number === session || number.startsWith(session + " ")) return "";
  if (/^(午前|午後) 問/u.test(number) && session === "試験問題（午前・午後）") return "";
  if (/^(普通|ビジネス)計算/u.test(number)) return session.replace(/\s+(?:普通|ビジネス)計算$/u, "");
  return session;
}

function questionSearchIdentity(q: Question): string {
  const edition = questionSourceEdition(q);
  const sourceExam = searchSourceExam(q);
  const historical = getExamNameHistory(q.exam).find(entry => entry.label === sourceExam);
  const exam = sourceExam === "高度試験共通" ? sourceExam
    : historical ? historical.shortLabel ?? q.exam.toUpperCase()
    : getQualificationByExamCode(q.exam)?.shortName ?? sourceExam;
  const field = q.exam.startsWith("zensho-eco-") ? q.subject ?? q.category
    : q.exam === "energy-kanri" ? q.topicTags.find(tag => tag === "電気分野" || tag === "熱分野")
    : q.exam === "dekyo-chief-2" || q.exam.startsWith("dekyo-charge-") ? q.category
    : q.exam === "riku-tech1" && q.topicTags.length > 1 ? q.topicTags.at(-1)
    : undefined;
  const qualifier = q.session === "am1" && exam === "高度試験共通" ? q.exam.toUpperCase() : undefined;
  const printedNumber = questionNumberForLearner(q);
  const numberedItem = /第(\d+)問\s*(.*)$/.exec(printedNumber);
  const qualifiedItem = /^(.+?)\s+(大問\d+)$/.exec(printedNumber);
  // Put the printed number before any language or paper qualifier.
  const number = numberedItem ? "問" + numberedItem[1] + numberedItem[2]
    : qualifiedItem ? `${qualifiedItem[2]} ${qualifiedItem[1]}`
    : printedNumber;
  const session = numberedItem ? sourcePracticeSessionLabel(q) ?? sessionLabel(q.session, q.exam) : questionSessionContext(q);
  const formatTag = q.topicTags.find(tag => tag === "真偽法" || tag === "多肢択一法");
  const format = formatTag && !/○×問題|択一問題|[45]択/u.test(`${session} ${number}`) ? questionFormatCopy(formatTag) : "";
  return [exam, edition, field && safeSearchLabel(q, questionFormatCopy(field)), session, qualifier, format, number].filter(Boolean).join(" ");
}

export function questionSocialTitle(q: Question): string {
  const name = q.exam === "takken" ? "宅建" : searchSourceExam(q);
  const session = q.session === "gakka" ? "" : questionSessionContext(q);
  const edition = questionSourceEdition(q).replace(/(?<=月)試験$/u, "");
  return [name, edition, session, questionNumberForLearner(q)].filter(Boolean).join(" ");
}

function apAfternoonSubject(q: Question): string | undefined {
  if (q.exam !== "ap" || q.session !== "pm" || q.type !== "descriptive") return;

  const firstLine = q.question.split(/[\r\n]/u, 1)[0].trim();
  const number = /^問\s*([\d０-９]+)\s*/u.exec(firstLine);
  if (!number || Number(number[1].normalize("NFKC")) !== q.qNumber) return;

  // 「点検に関する監査について」のように、主題自体に「に関する」を含むことがある。
  const opening = firstLine.slice(number[0].length);
  const match = /^([^。！？]+?)(?:に関する|について)[，、,]?\s*次の記述を読んで/u.exec(opening)
    ?? /^([^。！？]+)。\s*(?:次の本文・図表を読み、設問に答えよ|原本の設問に答えよ)。$/u.exec(opening);
  const subject = match?.[1].trim();
  if (!subject) return;
  if (Array.from(subject).length <= STEM_MAX) return subject;
  // 長い英語の併記を先に省き、括弧の後に続く日本語の主題を残す。
  return subject.replace(/（[A-Za-z][A-Za-z -]*）|\([A-Za-z][A-Za-z -]*\)/gu, "").trim() || subject;
}

function searchIdentityWithField(q: Question) {
  const identity = questionSearchIdentity(q);
  const category = searchCategory(q);
  return !category || identity.includes(category) ? identity : identity + "・" + category;
}

export function questionHeadingDetail(q: Question): string {
  const category = searchCategory(q);
  const stem = searchExcerpt(questionFormatCopy(questionSearchText(q)), STEM_MAX);
  return stem.includes(category) ? stem : category + "　" + stem;
}

export function questionTitle(q: Question): string {
  const stem = searchExcerpt(questionFormatCopy(apAfternoonSubject(q) ?? questionSearchText(q)), STEM_MAX);
  const figure = isImageOnlyQuestion(q) ? "（図表問題）" : "";
  const identity = figure || stem.endsWith("…") ? searchIdentityWithField(q) : questionSearchIdentity(q);
  return stem + figure + TITLE_SEPARATOR + identity;
}

function explanationConclusion(q: Question): string {
  // A paraphrase can give away each half of a combination even when the
  // complete choice never occurs verbatim. Use the printed question alone.
  if (!q.choices || Array.isArray(q.answer) || q.acceptedAnswerCombinations?.length ||
      (q.requiredSelections ?? 1) > 1 || /組み?合|対応関係|取り合わせ/u.test(q.question) ||
      Object.values(q.choices).some(choice => /[―—→⇒｜]|[-…・]{2,}|\s[-–/:]\s/u.test(choice))) return "";
  const explanation = displayQuestionExplanation(q, q.explanation).trim();
  const sentences = explanation.match(/[^。\n]+(?:。|$)/gu) ?? [];
  const first = sentences[0]?.trim() ?? "";
  // A bare choice key has no meaning in a result that doesn't show the choices.
  const sentence = /^(?:正[答解]は)?[アイウエオA-E0-9０-９]+(?:です|である)?。$/u.test(first)
    ? sentences[1]?.trim() ?? "" : first;
  if (!safeSearchLabel(q, sentence) || /正解|正答|解答|答え|選択肢|[①-⑳]|(?:^|[^ァ-ヶ])[アイウエオ](?:が|は|を|の|と|で|[、。])/u.test(sentence)) return "";
  // Keep the setting of a worked example without giving away its conclusion.
  const condition = /^(.{10,48}場合)は/u.exec(sentence);
  if (condition) return condition[1] + "の考え方。";
  return sentence;
}

export function questionSnippet(q: Question, includePublicConclusion = false): string {
  const source = "【" + searchIdentityWithField(q) + "】";
  const conclusion = includePublicConclusion && isPracticeReadyQuestion(q) ? explanationConclusion(q) : "";
  const image = isImageOnlyQuestion(q);
  const stem = questionFormatCopy(questionSearchText(q));
  const continuation = questionContinuation(stem, searchExcerpt(stem, STEM_MAX));
  // A clipped title often leaves only "最も適切なものはどれか" for the snippet.
  // Restore the prompt when its ending alone does not identify the subject.
  const text = image ? stem.replace(/[。．]$/u, "") + (q.imageUrls?.some(url => url.trim()) ? "。原本画像で確認。" : "。原典で確認。")
    : continuation.length <= 20 || (!conclusion && stem.length <= 95) ? stem : continuation;
  const budget = DESCRIPTION_MAX - source.length;
  const summary = searchExcerpt(conclusion, Math.max(1, budget - Math.min(50, text.length) - 1));
  return searchExcerpt(text, Math.max(1, budget - summary.length - Number(Boolean(summary)))) +
    (summary ? " " + summary : "") + source;
}
