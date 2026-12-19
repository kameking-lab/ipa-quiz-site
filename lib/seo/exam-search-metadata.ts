import { languageExamGuides } from "./language-exam-guides";
import { questionFormatCopy } from "@/lib/questions/format-copy";
import type { ExamCode } from "@/lib/questions/types";
import { entryExamName, entrySubjects, entryTitle } from "./exam-entry-copy";
import { questionSourceEdition } from "@/lib/questions/source-label";
import { PLAN_OFFER } from "@/lib/billing/plan-offer";
import { examMetaDescription, getQuestionsByExamStrict } from "@/lib/seo/exam-meta";
import { EXAM_REVIEW_GUIDES, EXAM_TOP_GUIDES } from "./exam-top-guide";
import { examCoverageYears } from "./exam-year-coverage";
import { answerInputIssue } from "@/lib/questions/answer-input";

export const EXAM_SEARCH_PHRASES: Partial<Record<ExamCode, {
  name: string;
  suffix?: string;
  qualification: string;
  subject?: string;
  official?: string;
}>> = {
  "kikai-hozen3": { name: "機械保全 3級", suffix: "（機械系）", qualification: "技能検定" },
  "kikai-hozen-denki3": { name: "機械保全 3級 電気系", qualification: "機械保全技能検定" },
  sequence3: { name: "シーケンス制御 3級", qualification: "技能検定", subject: "学科" },
  "kenchiku-daiku2": { name: "建築大工 2級", qualification: "技能検定", subject: "学科" },
  "reito-seko2": { name: "冷凍空調 2級", qualification: "冷凍空気調和機器施工", official: "冷凍空気調和機器施工技能士" },
};

export function examSearchMetadata(exam: ExamCode, count: number, coverageDescription = examMetaDescription(exam, count)) {
  const questions = getQuestionsByExamStrict(exam);
  const years = examCoverageYears(exam === "ip" ? questions.filter(q => !answerInputIssue(q)) : questions);
  const coverageYearCount = years.length;
  const yearCountText = coverageYearCount ? `${coverageYearCount}年度分・` : "";
  const phrase = EXAM_SEARCH_PHRASES[exam];
  if (phrase) {
    const { name, suffix = "", qualification, subject = "" } = phrase;
    const official = phrase.official ?? (qualification === "技能検定" ? "" : qualification);
    const size = (coverageYearCount ? `${coverageYearCount}年分` : "") + count.toLocaleString("ja-JP") + "問";
    const { description } = formatExamSearchMetadata(`${name}${suffix}${official && `（${official}）`}`, count, years, {
      coverage: coverageDescription, exam,
    });
    return { title: `${name} 過去問${suffix}｜${qualification} ${subject}${size}・解説`, description };
  }
  const languageGuide = languageExamGuides[exam];
  if (languageGuide && count > 0) {
    const size = count.toLocaleString("ja-JP");
    const description = languageGuide.description(size);
    const unit = exam.startsWith("jlpt") ? "大問" : "問";
    const firstSentenceEnd = description.indexOf("。") + 1;
    return {
      title: `${languageGuide.title}｜${size}${unit}`,
      description: `${coverageYearCount
        ? `${entryExamName(exam)}の過去問を${yearCountText}計${size}${unit}収録。${description.slice(firstSentenceEnd)}`
        : description}演習は1日${PLAN_OFFER.freeDaily}問まで無料です。`,
    };
  }
  const reviewGuide = EXAM_REVIEW_GUIDES[exam];
  if (reviewGuide && questions.length > 0) {
    const questionCount = count.toLocaleString("ja-JP");
    const title = `${reviewGuide.searchTitle}｜${questionCount}問・解説`;
    if (exam === "kikenbutsu-otsu4") {
      const editions = [...new Set(questions.map(q => q.year))].sort((a, b) => b - a);
      const coverage = editions.map(year => {
        const items = questions.filter(q => q.year === year);
        return questionSourceEdition(items[0]).split("（")[0] + items.length + "問";
      }).join("と");
      return {
        title,
        description: `${reviewGuide.coverage}${questionCount}問。指定数量・引火点などを科目別に解説。${coverage}を掲載。演習は1日${PLAN_OFFER.freeDaily}問まで無料です。`,
      };
    }
    if (exam === "fe") {
      const currentCount = questions.filter(q => q.session === "kamoku-a" || q.session === "kamoku-b").length;
      return {
        title,
        description: `${reviewGuide.coverage}を${yearCountText}${questionCount}問収録。科目A・Bの公開問題${currentCount.toLocaleString("ja-JP")}問と旧午前・午後${(count - currentCount).toLocaleString("ja-JP")}問に解説が付きます。演習は1日${PLAN_OFFER.freeDaily}問まで無料です。`,
      };
    }
    return {
      title,
      description: `${reviewGuide.coverage}を${yearCountText}${questionCount}問収録。1日${PLAN_OFFER.freeDaily}問まで無料です。${reviewGuide.snippet}`,
    };
  }
  const guide = EXAM_TOP_GUIDES[exam];
  if (guide) {
    if (questions.length === 0) {
      return { title: `${entryExamName(exam)}｜試験概要・出題分野`, description: guide.overview };
    }
    const questionCount = count.toLocaleString("ja-JP");
    return {
      title: `${guide.searchTitle}｜${coverageYearCount ? `${coverageYearCount}年分` : ""}${questionCount}問 無料・解説`,
      description: `${guide.coverage}を${yearCountText}${questionCount}問収録。年度別・分野別に解説を確認できます。1日${PLAN_OFFER.freeDaily}問まで無料。${guide.snippet}`,
    };
  }

  const facts = exam === "kanri" ? "各年度の法令基準日も確認できます。"
    : exam === "zoen2" ? "前期・後期の第一次検定を各回40問収録しています。"
    : exam === "denko1" && years.length > 0
      ? "収録は" + Math.min(...years) + "〜" + Math.max(...years) + "年度で、高圧受電設備の配線図も確認できます。"
      : null;
  const name = entryExamName(exam);
  if (exam === "literas") return {
    title: "リテラス論理言語力検定の公式例題｜2級・3級の社会理解力と解説",
    description: coverageDescription + "演習は1日" + PLAN_OFFER.freeDaily + "問まで無料です。",
  };
  if (exam.startsWith("keiryoshi")) {
    const metadata = formatExamSearchMetadata(name, count, years, { exam });
    const description = (coverageYearCount
      ? coverageDescription.replace("の過去問。", `の過去問を${coverageYearCount}年度分収録。`)
      : coverageDescription)
      .replace("を演習できます。", "を掲載。");
    return {
      ...metadata,
      description: `${description}1日${PLAN_OFFER.freeDaily}問まで無料。`,
    };
  }
  if ((exam.startsWith("kikenbutsu-") || exam.startsWith("shobo-setsubishi-")) &&
      questions.length && questions.every(q => q.season === "published")) {
    const edition = questionSourceEdition(questions[0]).split("（")[0];
    return {
      title: entryTitle(name, count, edition, 0),
      description: `${name}の${edition}から${count}問を収録。個別の出題年・回は非公表です。問題を選んで正答と解説を確認でき、苦手な分野は繰り返し練習できます。演習は1日${PLAN_OFFER.freeDaily}問まで無料です。`,
    };
  }
  return formatExamSearchMetadata(name, count, years, { coverage: facts ?? coverageDescription, useCoverage: facts !== null, exam });
}

/** Count distinct years represented in the corpus, including gaps between editions. */
export function formatExamSearchMetadata(name: string, count: number, years: readonly number[], options: {
  coverage?: string;
  useCoverage?: boolean;
  exam?: ExamCode;
} = {}) {
  const { coverage = "", useCoverage = false, exam } = options;
  const subject = exam ? questionFormatCopy(entrySubjects[exam] ?? "") : "";
  const yearCount = new Set(years).size;
  const size = (yearCount ? `${yearCount}年度分・` : "") + count.toLocaleString("ja-JP") + "問";
  const first = Math.min(...years);
  const last = Math.max(...years);
  const period = yearCount > 1 ? first + "〜" + last + "年" : yearCount ? last + "年" : "年度別";
  const title = entryTitle(name, count, period, yearCount, subject);
  if (subject) {
    const scope = exam === "sc" && first < 2017 ? "旧情報セキュリティスペシャリストを含みます。" : "";
    const lead = `${name}の${subject}を${size}収録。${scope}年度別・分野別に問題を選び、正答と解説を確認できます。`;
    const free = `演習は1日${PLAN_OFFER.freeDaily}問まで無料です。`;
    return { title, description: lead + (lead.length + free.length < 80 ? "苦手な分野は繰り返し練習できます。" : "") + free };
  }
  const lead = name + "の過去問を" + size + "収録。答えと解説つきで、1日" + PLAN_OFFER.freeDaily + "問まで無料です。";
  const partial = /(?:部分|一部)収録|原問|公表版/.test(coverage);
  const readableCoverage = questionFormatCopy(coverage);
  const formats = [...new Set(readableCoverage.match(/○×問題|択一問題|[45]択/gu))];
  const scope = partial || useCoverage ? readableCoverage.split("。")[0].replace("無料・回数制限なしで", "") + "。"
    : formats.length ? formats.join("・") + "を掲載。" : "";
  const browse = "年度別・分野別の一覧から過去問を選び、間違えた問題や苦手な分野の問題を繰り返し解いて復習できます。";
  const detail = (lead.length + scope.length > 110
    ? `${name}の過去問${size}を収録。解説つき。1日${PLAN_OFFER.freeDaily}問まで無料です。`
    : lead) + scope;
  const endings = [browse, "年度別・分野別に問題を選び、答えと解説を確認できます。", "年度別・分野別に演習できます。", ""];
  const ending = endings.find(text => detail.length + text.length <= 110) ?? "";
  return { title, description: detail + ending };
}
