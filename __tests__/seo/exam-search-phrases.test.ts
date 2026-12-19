import { expect, it } from "vitest";
import { getQuestionsByExamStrict } from "@/lib/seo/exam-meta";
import { examSearchMetadata } from "@/lib/seo/exam-search-metadata";

it.each([
  ["kikai-hozen3", "機械保全 3級 過去問（機械系）｜技能検定 3年分180問・解説"],
  ["kikai-hozen-denki3", "機械保全 3級 電気系 過去問｜機械保全技能検定 4年分210問・解説"],
  ["sequence3", "シーケンス制御 3級 過去問｜技能検定 学科3年分90問・解説"],
  ["kenchiku-daiku2", "建築大工 2級 過去問｜技能検定 学科3年分150問・解説"],
  ["reito-seko2", "冷凍空調 2級 過去問｜冷凍空気調和機器施工 3年分150問・解説"],
  ["kikai-hozen", "機械保全技能士 2級 過去問 2023〜2025年・150問｜解説つき"],
  ["sequence2", "シーケンス制御技能士 2級 過去問 3年分150問｜解説つき"],
] as const)("%s の検索タイトル", (exam, title) => {
  const metadata = examSearchMetadata(exam, getQuestionsByExamStrict(exam).length);
  expect(metadata.title).toBe(title);
  if (exam === "reito-seko2") expect(metadata.description).toMatch(/^冷凍空調 2級（冷凍空気調和機器施工技能士）の過去問を/);
});
