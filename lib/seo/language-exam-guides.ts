import { editionSessionAnchor } from "./edition-practice";
import type { ExamCode } from "@/lib/questions/types";

export interface LanguageGuide {
  title: string;
  description: (count: string) => string;
  overview: string;
  distribution: string;
  steps: readonly string[];
  related: { href: string; label: string };
  source: { href: string; label: string };
}

export function languageReviewTopics(exam: ExamCode, categories: { category: string; count: number }[]) {
  const topics = new Map<string, { count: number; names: string[] }>();
  for (const { category, count } of categories) {
    const label = exam === "jlpt" && category === "言語知識（文字・語彙）" ? "文字・語彙" : category;
    const topic = topics.get(label);
    if (topic) {
      topic.count += count;
      topic.names.push(category);
    } else {
      topics.set(label, { count, names: [category] });
    }
  }
  return Array.from(topics, ([category, topic]) => ({ category, ...topic })).sort((a, b) => b.count - a.count);
}

const kanken = {
  href: "https://www.kanken.or.jp/kanken/grades/overview/",
  label: "日本漢字能力検定協会の出題内容と採点基準",
};
const jlpt = {
  href: "https://info.jees-jlpt.jp/wp-content/uploads/2026/02/ddb072fcbc37f22844858b481e730d91.pdf",
  label: "日本国際教育支援協会の試験科目と認定の目安（PDF）",
};

export const languageExamGuides: Partial<Record<ExamCode, LanguageGuide>> = {
  "kanken-3": {
    title: "漢検3級 過去問と解説｜読み・書き取り・部首",
    description: count => `漢検3級の過去問を3回分、計${count}問収録。読み、書き取り、部首など10分野から選べます。同じ音の漢字を文脈で選ぶ練習や、送りがなを含めた書き直しに。`,
    overview: "漢検3級は中学校卒業程度の1,623字が対象です。200点満点の70％程度が合格の目安です。読みを答える力に加え、同じ音の漢字を文の意味に合わせて使い分ける力も問われます。",
    distribution: "2026年度第1回は読み30問、書き取り20問、同音・同訓異字15問。熟語の構成、部首、対義語・類義語、四字熟語が各10問、漢字識別、漢字と送りがな、誤字訂正が各5問でした。",
    steps: [
      "読みで迷った語は、漢字を隠して例文ごと書き直します。読めても書けなかった字は、部首と残りの部分に分けて形を確かめましょう。",
      "同音・同訓異字では「資源がジュン沢にある」と「順番が一ジュンする」を比べます。豊かにあるなら「潤」、ひと回りするなら「巡」と、文の意味から字を決めます。",
      "熟語を短い文に直して、二字の関係を確かめます。「厳罰」は「厳しい罰」で、上の字が罰の重さを説明しています。「減刑」は「刑を減らす」で、下の字が動作の対象です。",
    ],
    related: { href: "/kanken-3/2026-round1", label: "2026年度第1回の3級を解く" },
    source: kanken,
  },
  "jlpt-n3": {
    title: "日本語能力試験 N3 過去問｜語彙・文法・読解の解説",
    description: count => `JLPT N3の公式問題集（2012年版）から${count}大問を収録。文字・語彙、文法、読解の解説と正答を確認できます。文の組み立てや、案内を読んで条件を探す問題の復習に。`,
    overview: "N3は、日常の場面で使う日本語をある程度理解できるかを測ります。試験時間は文字・語彙が30分、文法・読解が70分、聴解が40分です。",
    distribution: "2012年版の公式問題集から、文字・語彙5大問（33問）、文法3大問（23問）、読解4大問（16問）を練習できます。下の数字は大問の数です。",
    steps: [
      "漢字の読みを確かめたら、意味の近い言葉に置き換えます。たとえば「通勤する」は「仕事に行く」と言い換えられます。",
      "文を組み立てる問題では、先に「ちっとも」と「ない」のように一緒に使う言葉を探します。文ができてから星の位置を見ましょう。",
      "読解では、お知らせの日時や条件に線を引きます。解き終えたら、別の回のN3で同じ読み方を試してください。",
    ],
    related: { href: `/jlpt/2018-published#${editionSessionAnchor("mondai-c")}`, label: "2018年版のN3を解く" },
    source: jlpt,
  },
  jlpt: {
    title: "日本語能力試験 JLPT 過去問と解説｜N1〜N4",
    description: count => `日本語能力試験の公式問題集からN1〜N4の${count}大問を収録。N2は文字・語彙から長文読解まで75問の正答を確認できます。言い換えや文章比較の解説で復習しましょう。`,
    overview: "日本語能力試験（JLPT）は言語知識、読解、聴解を通して日本語を使う力を測ります。N2は言語知識と読解を合わせて105分、聴解は50分です。ここでは聴解以外の大問を扱います。",
    distribution: "2018年版はN1が13大問、N2が14大問、N3が12大問、N4が11大問です。N2の内訳は文字・語彙32問、文法22問、読解21問。2012年版のN1も13大問あります。",
    steps: [
      "まず2018年版で受けたいレベルを選びます。N2なら短い例文で「保証」と「補償」のように音が同じ語を使い分けましょう。",
      "文法では空欄の前後が理由と結果の関係か、反対の内容かを考えます。接続の違いが分かると、長い文章の流れも追いやすくなります。",
      "二つの文章を比べる読解では、共通する話題と、意見が分かれる点を一行ずつ書きます。誤答したら、選んだ内容を実際に述べたのがどちらの筆者か確認します。",
    ],
    related: { href: "/jlpt-n3", label: "N3を2012年版でも練習する" },
    source: jlpt,
  },
  "kanken-j2": {
    title: "漢検準2級 過去問と解説｜四字熟語・音訓読み",
    description: count => `漢検準2級の2026年度第1回を${count}問収録。四字熟語の空欄補充と意味、音訓読み、熟語の構成を分野別に練習。標準解答を見ながら、書き取りで迷った字を復習できます。`,
    overview: "高校在学程度の1,951字を扱う漢検準2級では、同じ漢字でも熟語によって音読みと訓読みがどう変わるかが問われます。合格の目安は200点満点の70％程度です。",
    distribution: "2026年度第1回は読み30問、書き取り25問、四字熟語15問。音訓読み、熟語の構成、対義語・類義語、同音・同訓異字が各10問で、誤字訂正と漢字と送りがなが各5問でした。",
    steps: [
      "音訓読みから始めます。「山道」のように訓で読む語と、「登山」のように音で読む語を対にして、同じ字の読みを比べます。",
      "四字熟語は空欄を埋めたら、四字全体の意味を短く言ってみます。意味から選ぶ問題で、似た表現との違いを確かめましょう。",
      "書き取りは、誤った一字と正しい字を並べて違う部分を探します。翌日は読みだけを見て熟語を再現します。",
    ],
    related: { href: "/kanken-j2/2026-round1", label: "準2級の9分野を出題順に見る" },
    source: kanken,
  },
  "kanken-4": {
    title: "漢検4級 過去問と解説｜漢字識別・読み・書き取り",
    description: count => `漢検4級の過去問を抄録も含めて${count}問掲載。読み、部首、書き取りのほか、三つの熟語に共通する漢字を探す漢字識別や、文中の誤字を直す問題を分野別に復習できます。`,
    overview: "漢検4級は中学校在学程度の1,339字が範囲です。小学校で習った字も含め、熟語を作ったり、文章の中で正しい字を選んだりします。200点満点の70％程度が合格の目安です。",
    distribution: "2026年度第1回の120問のうち、読みは30問、書き取りは20問、同音・同訓異字は15問、部首は10問です。短く練習するなら、2023年6月の抄録で読み3問、漢字識別2問、誤字訂正3問を試せます。",
    steps: [
      "読みでは、送りがながどこから始まるかを確認します。「斜め」で問われた部分が「斜」だけなら、答えに「め」を含めません。",
      "漢字識別は知っている熟語を一つ作り、残り二つにも同じ字を入れます。字が前に来る場合も後ろに来る場合も、三語とも意味が通るか確かめます。",
      "最後に誤字訂正で、似た音に引きずられずに書けるか試します。直した字を使う別の熟語も書いてみましょう。",
    ],
    related: { href: "/kanken-4/2023-june", label: "4級の抄録8問で力試し" },
    source: kanken,
  },
};
