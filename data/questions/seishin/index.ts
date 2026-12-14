import type { Question } from "@/lib/questions/types";
import { SHAKAI_2021_SOURCE, SHAKAI_2022_SOURCE, SHAKAI_2023_SOURCE, SHAKAI_2025_SOURCE } from "../shakai";
import { type SsscSource, toSsscQuestion } from "../sssc-welfare";
import source2021 from "./2021-annual.json";
import source2022 from "./2022-annual.json";
import source2023 from "./2023-annual.json";
import source2024 from "./2024-annual.json";
import source from "./2025-annual.json";

const SEISHIN_2025_SOURCE = source as SsscSource;
export const SEISHIN_2024_SOURCE = source2024 as SsscSource;

/**
 * 第28回（令和7年度）精神保健福祉士国家試験。専門科目48問と、社会福祉士第38回と同一の
 * 共通科目84問（公式の精神保健福祉士試験ページが同じ問題PDFを掲載し、正答も同一）。
 */
const SEISHIN_2025_QUESTIONS: Question[] = [
  ...SEISHIN_2025_SOURCE.questions.map((item) =>
    toSsscQuestion("seishin", SEISHIN_2025_SOURCE, SEISHIN_2025_SOURCE.questionPdfs, item)),
  ...SHAKAI_2025_SOURCE.questions
    .filter((item) => item.session === "kyotsu")
    .map((item) => toSsscQuestion("seishin", SEISHIN_2025_SOURCE, SHAKAI_2025_SOURCE.questionPdfs, item)),
];

/**
 * 第27回（令和6年度）精神保健福祉士国家試験。専門科目48問と、社会福祉士第37回と同一の
 * 共通科目（公式の精神保健福祉士試験ページが sp_am_*_37.pdf を掲載し、正答も84問すべて同一）。
 * 保留3問を除く共通科目81問をこのJSONに保存し、社会福祉士第37回でも参照する。
 */
const SEISHIN_2024_QUESTIONS: Question[] = SEISHIN_2024_SOURCE.questions.map((item) =>
  toSsscQuestion("seishin", SEISHIN_2024_SOURCE, SEISHIN_2024_SOURCE.questionPdfs, item));

/** 第26回の共通科目83問は、社会福祉士第36回と公式問題PDF・正答が同一。 */
const SEISHIN_2023_COMMON_EDITION = { ...source2023, examDate: SHAKAI_2023_SOURCE.examDate };
const SEISHIN_2023_KYOTSU_QUESTIONS: Question[] = SHAKAI_2023_SOURCE.questions
  .filter((item) => item.session === "kyotsu")
  .map((item) => toSsscQuestion("seishin", SEISHIN_2023_COMMON_EDITION, SHAKAI_2023_SOURCE.questionPdfs, item));

/** 第25回（令和4年度）精神保健福祉士国家試験。専門科目80問と、社会福祉士第35回と同一の共通科目（問76は公式が全員に得点としたため除外）。 */
const SEISHIN_2022_SOURCE = source2022 as SsscSource;
const SEISHIN_2022_QUESTIONS: Question[] = [
  ...SEISHIN_2022_SOURCE.questions.map((item) =>
    toSsscQuestion("seishin", SEISHIN_2022_SOURCE, SEISHIN_2022_SOURCE.questionPdfs, item)),
  ...SHAKAI_2022_SOURCE.questions
    .filter((item) => item.session === "kyotsu")
    .map((item) => toSsscQuestion("seishin", SEISHIN_2022_SOURCE, SHAKAI_2022_SOURCE.questionPdfs, item)),
];

/** 第24回（令和3年度）精神保健福祉士国家試験。専門科目80問と、社会福祉士第34回と同一の共通科目83問。 */
const SEISHIN_2021_SOURCE = source2021 as SsscSource;
const SEISHIN_2021_QUESTIONS: Question[] = [
  ...SEISHIN_2021_SOURCE.questions.map((item) =>
    toSsscQuestion("seishin", SEISHIN_2021_SOURCE, SEISHIN_2021_SOURCE.questionPdfs, item)),
  ...SHAKAI_2021_SOURCE.questions
    .filter((item) => item.session === "kyotsu")
    .map((item) => toSsscQuestion("seishin", SEISHIN_2021_SOURCE, SHAKAI_2021_SOURCE.questionPdfs, item)),
];

export const SEISHIN_QUESTIONS: Question[] = [
  ...SEISHIN_2025_QUESTIONS, ...SEISHIN_2024_QUESTIONS, ...SEISHIN_2023_KYOTSU_QUESTIONS, ...SEISHIN_2022_QUESTIONS, ...SEISHIN_2021_QUESTIONS,
];
