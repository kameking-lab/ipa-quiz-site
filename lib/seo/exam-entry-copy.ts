import type { ExamCode } from "@/lib/questions/types";
import { publicExamLabel } from "@/lib/exam-naming/history";
import { getQualificationByExamCode } from "@/lib/qualifications/catalog";
import { isIpaTop } from "./ipa-top";

export function entryExamName(exam: ExamCode): string {
  const name = publicExamLabel(exam);
  if (exam === "sc") return name + "（セキスペ）";
  if (isIpaTop(exam)) return name + "（" + exam.toUpperCase() + "）";
  if (exam === "fp3") return "FP3級（3級FP技能検定）";
  if (exam === "zensho-eco-77") return "全商商業経済検定（ビジネス基礎）";
  if (exam.startsWith("shobo-setsubishi-")) return getQualificationByExamCode(exam)?.shortName ?? name;
  return name;
}

// Scope refers to material on the landing page, including partial papers.
export const entrySubjects: Partial<Record<ExamCode, string>> = {
  ap: "午前・午後", sc: "午前・午後", nw: "午前・午後", db: "午前・午後",
  sa: "午前・午後", pm: "午前・午後", st: "午前・午後", au: "午前・午後",
  fe: "科目A・Bと旧午前・午後", kankoji2: "第一次検定", fp3: "学科・実技",
  "zensho-bido": "1〜3級の筆記・実技", "zensho-calc": "普通計算・ビジネス計算",
  "zensho-info": "情報処理・プログラミング", "zensho-boki": "会計・原価計算",
  kanteishi: "短答式", eiken1: "一次試験", eikenp2plus: "一次試験",
  eikenp1: "一次試験", eiken3: "一次試験", eiken4: "筆記・リスニング",
  "gengo-chokakushi": "採点通知の掲載問題", "kyoto-kentei3": "公式問題の抜粋",
  topik1: "読解", "aviation-comm": "無線工学・法規・英語",
};

export function entryTitle(name: string, count: number, period: string, yearCount: number, subject = ""): string {
  const prefix = name + " 過去問";
  const size = count.toLocaleString("ja-JP") + "問";
  const span = yearCount ? yearCount + "年分" : "";
  const details = [
    subject && `${subject}${size}｜${period}・解説つき`,
    subject && `${subject}${size}｜${span}・解説つき`,
    subject && `${subject}${size}｜年度別の問題と解説`,
    subject && `${subject}${size}｜解説つき`,
    subject && `${subject}${size}・解説`,
    `${period}・${size}｜解説つき`,
    `${period}・${size}｜年度別の問題と解説`,
    span && `${span}${size}｜解説つき`,
    `${size}｜年度別の問題と解説`,
    `${size}｜解説つき`,
    size,
  ];
  const titles = details.filter(Boolean).map(detail => prefix + " " + detail).filter(title => title.length <= 35);
  return titles.find(title => title.length >= 30) ?? titles[0] ?? prefix;
}
