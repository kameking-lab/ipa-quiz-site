import { getChoiceKeys, requiredSelectionCount } from "@/lib/questions/answers";
import { isOriginalChoicePlaceholder } from "@/lib/questions/content-quality";
import { isPracticeReadyQuestion } from "@/lib/questions/filter";
import type { ChoiceKey, Question } from "@/lib/questions/types";

export const WHY_WRONG_MESSAGE =
  "この問題の条件と掲載解説だけを根拠に、選んだ答えと正解の違い、勘違いしやすい点を具体的に一文で教えてください。" +
  "私が選んだ理由は決めつけず、計算の例は「〜なら」と仮定してください。" +
  "選択肢の記号ではなく内容で比べ、見出しや装飾なしの150字以内で、末尾にこの問題の引用番号[1]を付けてください。" +
  '比較が成立する場合だけ {"status":"compared","sentence":"比較の一文。[1]"} の形式で返してください。' +
  '根拠不足や比較できない場合は {"status":"insufficient"} とし、どちらもJSONだけを返してください。';

export function comparisonChoices(q: Question): string[] | null {
  if (q.type !== "multiple-choice" || !["am", "am1", "am2", "kamoku-a"].includes(q.session)
    || requiredSelectionCount(q) !== 1 || q.acceptedAnswerCombinations || Array.isArray(q.answer)
    // isPracticeReadyQuestion includes hasUnrenderableContent, which accepts transcribed tables.
    || !isPracticeReadyQuestion(q) || !q.question.trim() || q.imageUrls?.some(url => url.trim())
    || Object.values(q.choiceImageUrls ?? {}).some(url => url?.trim())) return null;

  const keys = getChoiceKeys(q.choices);
  if (keys.length !== 4 || !keys.some(key => key === q.answer)) return null;
  const choices = keys.map(key => q.choices![key]!);
  if (new Set(choices).size !== 4 || choices.some(text => !text.trim() || isOriginalChoicePlaceholder(text))) return null;
  return choices;
}

// Keep the prompt (including any labels in the explanation) and the quota
// fingerprint in the original order, even when the quiz shuffles the choices.
export function originalComparisonChoice(
  q: Question, displayed: string[], selected: string | undefined,
): ChoiceKey | undefined {
  const original = comparisonChoices(q);
  if (!original || displayed.length !== original.length || new Set(displayed).size !== original.length
    || displayed.some(text => !original.includes(text))) return;
  const keys = getChoiceKeys(q.choices);
  const index = keys.findIndex(key => key === selected);
  if (index < 0) return;
  return keys[original.indexOf(displayed[index])];
}
