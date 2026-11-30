import { getChoiceKeys } from "@/lib/questions/answers";
import { choiceDisplayLabel, choiceImageAlt } from "@/lib/questions/display";
import type { NativeBData, Question } from "@/lib/questions/types";
import { QuestionBody } from "./QuestionBody";

type PublicWordBank = Pick<NativeBData, "bankImageUrls" | "bankImageAltTexts"> & {
  candidates: Pick<NativeBData["candidates"][number], "id" | "label" | "imageUrl">[];
  slots: Pick<NativeBData["slots"][number], "label" | "prompt">[];
};

type Props = Pick<Question, "exam" | "choices" | "choiceImageUrls"> & {
  nativeB?: PublicWordBank;
  questionImageUrls?: string[];
};

// Original paper crops retain their intrinsic aspect ratio.
/* eslint-disable @next/next/no-img-element */
export function QuestionChoicePreview({ exam, choices, choiceImageUrls, nativeB, questionImageUrls = [] }: Props) {
  if (nativeB) {
    const shownImages = new Set(questionImageUrls);
    const bankImages = [...new Set(nativeB.bankImageUrls)].filter(url => !shownImages.has(url));
    return (
      <section aria-label="空欄と共通候補" className="p3-listed mt-4 space-y-2 px-3.5 py-3">
        <h2 className="text-sm font-bold">空欄と共通候補</h2>
        {nativeB.slots.map(slot => slot.prompt && (
          <div key={slot.label}><strong>{slot.label}</strong> <QuestionBody text={slot.prompt} /></div>
        ))}
        {bankImages.map(url => (
          <img key={url} src={url} alt={nativeB.bankImageAltTexts?.[nativeB.bankImageUrls!.indexOf(url)] ?? "公式問題の共通語群・数式表"} loading="lazy" className="max-w-full" />
        ))}
        <dl className="space-y-1">
          {nativeB.candidates.map(candidate => (
            <div key={candidate.id} className="flex gap-2">
              <dt className="font-semibold">{candidate.id}</dt>
              <dd>
                {candidate.label}
                {candidate.imageUrl && !shownImages.has(candidate.imageUrl) && !bankImages.includes(candidate.imageUrl) && (
                  <img src={candidate.imageUrl} alt={`候補 ${candidate.id} の原図`} loading="lazy" className="max-w-full" />
                )}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    );
  }
  if (!choices) return null;
  return (
    <section aria-label="選択肢" className="mt-4" data-auto-ad-keep-clear="question-choices">
      <h2 className="mb-1.5 text-sm font-bold">選択肢</h2>
      <dl className="space-y-2">
        {getChoiceKeys(choices).map(key => (
          <div key={key} className="p3-listed flex gap-3 px-3.5 py-3">
            <dt className="font-semibold">{choiceDisplayLabel(exam, key)}</dt>
            <dd className="min-w-0">
              <QuestionBody text={choices[key]!} />
              {choiceImageUrls?.[key] && (
                <img src={choiceImageUrls[key]} alt={choiceImageAlt(exam, key) ?? `選択肢 ${choiceDisplayLabel(exam, key)} の図`} loading="lazy" className="max-w-full" />
              )}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
