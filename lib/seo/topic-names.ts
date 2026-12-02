import { isSubjectTopicTag } from "@/lib/questions/related";

export function topicTagToSlug(tag: string): string {
  return tag.trim().replace(/\s+/g, "-");
}

const paperLabels = new Set([
  "選択問題", "多肢択一法",
  "真偽法", "共通科目", "専門科目", "学科共通", "専門試験", "筆記試験", "労働経済の分析", "その他",
]);

export function isSubjectName(name: string): boolean {
  const text = name.normalize("NFKC").trim();
  const edition = /^(?:第?\d+回(?:試験)?$|(?:令和|平成)(?:元|\d+)年|(?:19|20)\d{2}(?:年|[-/]\d)|\d+級$)/u;
  const section = /^(?:第?[一二三四五六七八九十\d]+次(?:試験|検定)(?:$|\()|問題[A-Z\d]+$|[A-Z]問題$|午[前後][I12]*$)/u;
  return isSubjectTopicTag(text) && !paperLabels.has(text) && !edition.test(text) && !section.test(text);
}
