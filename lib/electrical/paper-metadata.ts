import { electricalSubjectNames, type ElectricalNativeQuestion } from "./native-types";
import { withCanonicalSocialMetadata } from "@/lib/seo/page-metadata";

export { electricalSubjectNames };

export function electricalQuestionMetadata(
  exam: string, edition: string, question: ElectricalNativeQuestion, canonical: string,
) {
  const paper = `${exam} ${edition} ${electricalSubjectNames[question.subject]} 問${question.number}`;
  return withCanonicalSocialMetadata({
    title: `${paper}｜過去問と解説`,
    description: `${paper}「${question.topic}」の過去問。公式問題の原本画像を参照しながら、設問の正答と解説を確認できます。`,
    alternates: { canonical },
  });
}

export function electricalSubjectMetadata(
  exam: string, edition: string, subject: ElectricalNativeQuestion["subject"], count: number, canonical: string,
) {
  const paper = `${exam} ${edition} ${electricalSubjectNames[subject]}`;
  return withCanonicalSocialMetadata({
    title: `${paper} 過去問${count}題`,
    description: `${paper}の過去問を原問単位で${count}題収録。問題番号と出題テーマから選び、原本画像と解説を確認できます。`,
    alternates: { canonical },
  });
}
