import { describe, expect, it } from "vitest";

import { AP_QUESTIONS } from "@/data/questions/ap";
import type { Question } from "@/lib/questions/types";
import { questionSnippet, questionSocialTitle, questionTitle } from "@/lib/seo/question-meta";

const baseQuestion: Question = {
  id: "ap-2024s-am-q1",
  exam: "ap",
  session: "am",
  year: 2024,
  season: "spring",
  qNumber: 1,
  type: "multiple-choice",
  category: "基礎理論",
  topicTags: ["情報量・符号化"],
  difficulty: 3,
  question: "可変長符号化に関する説明として、最も適切なものはどれか。",
  choices: { ア: "A", イ: "B", ウ: "C", エ: "D" },
  answer: "ウ",
  explanation: "正解はウ。可変長符号化は出現頻度の高いシンボルに短い符号を割り当てる。",
  hasImage: false,
  sourcePdfUrl: "https://www.ipa.go.jp/example.pdf",
  license: "IPA-public",
};


describe("questionSnippet", () => {
  it("continues the printed question and includes an actual explanation only when public", () => {
    const q = { ...baseQuestion, question: "可変長符号化について説明した文章を比較するとき、文字の出現頻度によって長さが変わるものはどれか。" };
    const open = questionSnippet(q, true);
    expect(open).not.toContain("可変長符号化について説明した文章");
    expect(open).toContain("長さが変わるものはどれか。");
    expect(open).toContain("出現頻度の高いシンボルに短い符号を割り当てる。");
    expect(open).toContain("問1");
    expect(open.length).toBeLessThanOrEqual(158);
    expect(questionSnippet(q)).not.toContain("短い符号");
    expect(questionSnippet({ ...q, publicAllowed: false }, true)).not.toContain("短い符号");
  });
});

describe("questionTitle", () => {
  const autumnAfternoon = (year: number) =>
    AP_QUESTIONS.filter(q => q.year === year && q.season === "autumn" && q.session === "pm");

  it("応用情報の2025年秋期午後11問は大問の主題に続けて出典を一度だけ表示する", () => {
    const questions = autumnAfternoon(2025);
    expect(questions).toHaveLength(11);
    const subjects = questions.map(q => {
      const title = questionTitle(q);
      const subject = title.split("｜")[0];
      const opening = q.question.split("次の記述", 1)[0]
        .replace(/^問\d+\s*/u, "").replace("（Longest Common Subsequence）", "");
      expect([subject + "に関する", subject + "について，"]).toContain(opening);
      expect(title).toBe(`${subject}｜答えと解説｜AP 令和7年度 秋期 午後 問${q.qNumber}`);
      return subject;
    });
    expect(new Set(subjects).size).toBe(11);
    expect(subjects).toContain("二つの列の最長共通部分列の長さを求めるアルゴリズム");
    expect(subjects).toContain("エッジコンピューティング");
    expect(subjects).toContain("社内手続を扱うサービスデスク");
    expect(subjects).toContain("情報システムのアクセス管理状況の点検に関する監査");
  });

  it.each([
    [2024, "令和6年度"],
    [2018, "2018年度"],
  ] as const)("応用情報の%d年秋期午後11問は定型指示の前の主題を使う", (year, edition) => {
    const questions = autumnAfternoon(year);
    expect(questions).toHaveLength(11);
    for (const q of questions) {
      const subject = q.question.split("。", 1)[0].replace(/^問\d+\s*/u, "");
      expect(questionTitle(q)).toBe(`${subject}｜答えと解説｜AP ${edition} 秋期 午後 問${q.qNumber}`);
    }
  });

  it.each([
    "障害対応の事例を示す。",
    "問1 障害対応について説明する。",
    "問10 障害対応に関する次の記述を読んで，設問に答えよ。",
    "注意事項\n問1 障害対応に関する次の記述を読んで，設問に答えよ。",
    "問1 障害対応。次の記録を確認せよ。",
    "問1 障害対応。原本の設問に答えよ。続きがある。",
    "問1 障害対応。復旧作業。原本の設問に答えよ。",
    "問10 障害対応。次の本文・図表を読み、設問に答えよ。",
  ])("応用情報の午後でも先頭行から主題を確定できなければ従来の設問を使う（%s）", firstLine => {
    const q: Question = { ...baseQuestion, session: "pm", type: "descriptive", question: firstLine + "\n復旧の手順を答えよ。" };
    expect(questionTitle(q)).toBe("復旧の手順を答えよ。｜答えと解説｜AP 令和6年度 春期 午後 問1");
  });

  it("同じ書式でも午前・他試験・記述式以外では従来の設問を使う", () => {
    const q: Question = {
      ...baseQuestion, session: "pm", type: "descriptive",
      question: "問1 障害対応に関する次の記述を読んで，設問に答えよ。\n復旧の手順を答えよ。",
    };
    expect(questionTitle({ ...q, session: "am" })).toBe("復旧の手順を答えよ。｜答えと解説｜AP 令和6年度 春期 午前 問1");
    expect(questionTitle({ ...q, exam: "sc" })).toBe("復旧の手順を答えよ。｜答えと解説｜SC 令和6年度 春期 午後 問1");
    expect(questionTitle({ ...q, type: "multiple-choice" })).toBe("復旧の手順を答えよ。｜答えと解説｜AP 令和6年度 春期 午後 問1");
  });

  it("検索・共有用の題名には技能検定の方式と元の問題番号を出す", () => {
    const question: Question = {
      ...baseQuestion, exam: "tobi1", year: 2025, season: "early", session: "gakka",
      officialQuestionLabel: "A群 1", topicTags: ["真偽法"], choices: { ア: "○", イ: "×" }, answer: "ア",
    };
    expect(questionTitle(question)).toContain("○×問題 問1");
    expect(questionSnippet(question)).toContain("○×問題 問1");
    expect(questionSocialTitle(question)).toContain("○×問題 問1");
    expect(questionTitle(question)).not.toMatch(/A群|真偽法/);
  });

  it.each([
    ["医療保険はどれか。", "医療保険はどれか。"],
    ["図2：次の回路に流れる電流はいくらか。", "回路に流れる電流はいくらか。"],
    ["下記<親族関係図>において、Aさんの相続が開始した場合の法定相続人はどれか。", "Aさんの相続が開始した場合の法定相続人はどれか。"],
    ["Aさんは退院した。退院後の訪問看護で最初に確認することはどれか。2つ選べ。", "退院後の訪問看護で最初に確認することはどれか。"],
    ["売上高は200万円である。営業利益率はいくらか。", "営業利益率はいくらか。"],
    ["条件を表に示す。温度と圧力の組合せで正しいのはどれか。", "温度と圧力の組合せで正しいのはどれか。"],
    ["Read the following passage. It was cold and rainy. Why did Sarah take the bus?", "Why did Sarah take the bus?"],
    ["A trip to London\n\n---\n\nWhat did John buy?", "What did John buy?"],
  ])("selects the identifying prompt from %s", (question, stem) => {
    expect(questionTitle({ ...baseQuestion, question })).toBe(stem + "｜答えと解説｜AP 令和6年度 春期 午前 問1");
  });

  it("reserves 32 code points for a long stem even with a long qualification label", () => {
    const question = "電界の" + "𠮷".repeat(60);
    const stem = questionTitle({ ...baseQuestion, exam: "dekyo-chief-2", question }).split("｜")[0];
    expect(stem).toBe("電界の" + "𠮷".repeat(28) + "…");
  });

  it.each([
    ["次の文章を読み、問いに答えなさい。ばねで小球を押し出した。小球は斜面を上った。このとき、高さはいくらか。", "ばねで小球を押し出した。"],
    ["ねじを200本製造した。\n\n---\n\nこのとき、不良品は何本か。", "ねじを200本製造した。"],
    ["コンデンサを直列に接続した。次のうち、最も適切なものはどれか。", "コンデンサを直列に接続した。"],
    ["このとき、営業利益率はいくらか。", "営業利益率はいくらか。"],
  ])("starts with concrete text from %s", (question, lead) => {
    expect(questionTitle({ ...baseQuestion, question }).startsWith(lead)).toBe(true);
  });

  it("prefers a scan's printed transcript and falls back to its topic when missing", () => {
    const q = { ...baseQuestion, hasImage: true, imageUrls: ["/figure.png"], question: "原本画像の設問を読み、答えなさい。" };
    expect(questionTitle(q)).toContain("情報量・符号化（図表問題）｜");
    expect(questionTitle({ ...q, originalContent: { body: "資産の時価を求めよ。" } })).toContain("資産の時価を求めよ。（図表問題）｜");
  });

  it("identifies the shared paper and requested exam", () => {
    const title = questionTitle({ ...baseQuestion, exam: "es", session: "am1" });
    expect(title).toContain("高度試験共通");
    expect(title).toContain("午前I ES 問1");
  });
});
