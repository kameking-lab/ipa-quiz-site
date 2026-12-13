import type { Question } from "@/lib/questions/types";

export const FE_QUESTIONS_2023_CBT_KAMOKU_B: Question[] = [
  {
    "id": "fe-2023cbt-kamoku-b-q1",
    "exam": "fe",
    "year": 2023,
    "season": "cbt",
    "session": "kamoku-b",
    "qNumber": 1,
    "type": "multiple-choice",
    "category": "アルゴリズムとプログラミング",
    "topicTags": [
      "素数",
      "繰返し処理",
      "剰余"
    ],
    "difficulty": 3,
    "question": "次のプログラム中の［a］と［b］に入れる正しい答えの組合せを，解答群の中から選べ。ここで，配列の要素番号は1から始まる。\n\n関数findPrimeNumbersは，引数で与えられた整数以下の，全ての素数だけを格納した配列を返す関数である。ここで，引数に与える整数は2以上である。\n\n〔プログラム〕\n```text\n○整数型の配列: findPrimeNumbers(整数型: maxNum)\n  整数型の配列: pnList ← {}  // 要素数0の配列\n  整数型: i, j\n  論理型: divideFlag\n  for (i を 2 から ［a］ まで 1 ずつ増やす)\n    divideFlag ← true\n    /* iの正の平方根の整数部分が2未満のときは，繰返し処理を実行しない */\n    for (j を 2 から iの正の平方根の整数部分 まで 1 ずつ増やす)  // α\n      if (［b］)\n        divideFlag ← false\n        αの行から始まる繰返し処理を終了する\n      endif\n    endfor\n    if (divideFlag が true と等しい)\n      pnListの末尾 に iの値 を追加する\n    endif\n  endfor\n  return pnList\n```",
    "choices": {
      "ア": "a：maxNum ／ b：i ÷ j の余り が 0 と等しい",
      "イ": "a：maxNum ／ b：i ÷ j の商 が 1 と等しくない",
      "ウ": "a：maxNum ＋ 1 ／ b：i ÷ j の余り が 0 と等しい",
      "エ": "a：maxNum ＋ 1 ／ b：i ÷ j の商 が 1 と等しくない"
    },
    "answer": "ア",
    "officialAnswerNumber": "ア",
    "explanation": "2からmaxNumまでの素数を求めるので、aはmaxNumです。iが合成数なら、2以上の整数二つの積に分解でき、小さい方は√i以下です。そこでbでは、2から√iの整数部分までにiを割り切る整数jがあるかを、余りが0かどうかで判定します。例えばi＝9はj＝3で割り切れるため、pnListに入りません。\n\nイはi＝5、j＝2で商が2なので、割り切れないのに素数を除外します。ウは余りを正しく調べますが、例えばmaxNum＝4の場合に5まで追加します。エは上限を1超え、商で判定する点も誤りです。\n\n出典：IPA公式問題 https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_qs.pdf 公式解答例 https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_ans.pdf",
    "choiceExplanations": {
      "ア": "maxNumまでを候補にします。合成数なら√i以下に２以上の約数があるので、この範囲で余りが０になる候補だけを除けば素数が残ります。",
      "イ": "５を２で割ると商は２で、１とは異なります。この条件では余りが１でも５を除外してしまい、素数を取りこぼします。",
      "ウ": "余りによる判定は正しくても、上限が１大きくなります。maxNumが４のとき、範囲外の素数５までリストに入ります。",
      "エ": "maxNumの次の整数まで調べてしまいます。また、例えば７を２で割った商は３なので、割り切れない７も除外されます。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-plan5-qb8/2023r05_fe_kamoku_b-p2.webp",
      "/questions/ipa-plan5-qb8/2023r05_fe_kamoku_b-p3.webp",
      "/questions/ipa-plan5-qb8/2023r05_fe_kamoku_b-p4.webp"
    ],
    "imageAltTexts": [
      "2023年度 基本情報技術者 科目B 問1 擬似言語の共通記述形式（公式PDF 2ページ）",
      "2023年度 基本情報技術者 科目B 問1 擬似言語の共通記述形式（公式PDF 3ページ）",
      "2023年度 基本情報技術者 科目B 問1 問題・プログラム・解答群（公式PDF 4ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18"
  },
  {
    "id": "fe-2023cbt-kamoku-b-q2",
    "exam": "fe",
    "year": 2023,
    "season": "cbt",
    "session": "kamoku-b",
    "qNumber": 2,
    "type": "multiple-choice",
    "category": "アルゴリズムとプログラミング",
    "topicTags": [
      "手続呼出し",
      "トレース"
    ],
    "difficulty": 3,
    "question": "次の記述中の空欄に入れる正しい答えを，解答群の中から選べ。\n\n次のプログラムにおいて，手続proc2を呼び出すと，空欄の順に出力される。\n\n〔プログラム〕\n```text\n○proc1()\n  \"A\" を出力する\n  proc3()\n\n○proc2()\n  proc3()\n  \"B\" を出力する\n  proc1()\n\n○proc3()\n  \"C\" を出力する\n```",
    "choices": {
      "ア": "“A”，“B”，“B”，“C”",
      "イ": "“A”，“C”",
      "ウ": "“A”，“C”，“B”，“C”",
      "エ": "“B”，“A”，“B”，“C”",
      "オ": "“B”，“C”，“B”，“A”",
      "カ": "“C”，“B”",
      "キ": "“C”，“B”，“A”",
      "ク": "“C”，“B”，“A”，“C”"
    },
    "answer": "ク",
    "officialAnswerNumber": "ク",
    "explanation": "proc2の先頭でproc3がCを出力し、proc2に戻るとBを出力します。次に呼ばれたproc1がAを出力し、その中のproc3がもう一度Cを出力するので、クの C→B→A→C です。\n\nア・イ・ウはAから始めていますが、proc1が呼ばれるのはBの出力後です。エ・オは先頭のproc3が出力するCより先にBを置いています。カはproc1のAと、その中のproc3のCが抜けています。キは最後のCだけが抜けています。\n\n出典：IPA公式問題 https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_qs.pdf 公式解答例 https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_ans.pdf",
    "choiceExplanations": {
      "ア": "Ａを出力するproc1が呼ばれるのはＢの後です。また、Ｂを出力するproc2の該当行は１回しか実行されません。",
      "イ": "ＡとＣはproc1を呼んだ後の出力です。それより先にproc3のＣと、呼出し元のproc2のＢが出力されます。",
      "ウ": "最初のＡとＣをproc1の出力とすると、proc1をＢより先に実行したことになります。実際にはＢを出力してからproc1を呼びます。",
      "エ": "proc2はＢを出力する前にproc3を呼びます。先頭はＣであり、proc2に戻ってから出力するＢは１回だけです。",
      "オ": "先頭のＢより前にproc3がＣを出力します。また、最後のＡの直後にもproc1からproc3が呼ばれるのでＣが必要です。",
      "カ": "Ｃ、Ｂまではproc2の冒頭の処理と一致します。Ｂの後もproc1に進み、ＡとＣを順に出力します。",
      "キ": "Ａを出力した時点ではproc1はまだ終了していません。次にproc3を呼ぶので、末尾にＣがもう一つ必要です。",
      "ク": "proc2から呼んだproc3がＣを出力し、戻ってＢを出力します。続くproc1でＡ、その中から呼んだproc3でＣとなります。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-plan5-qb8/2023r05_fe_kamoku_b-p2.webp",
      "/questions/ipa-plan5-qb8/2023r05_fe_kamoku_b-p3.webp",
      "/questions/ipa-plan5-qb8/2023r05_fe_kamoku_b-p5.webp"
    ],
    "imageAltTexts": [
      "2023年度 基本情報技術者 科目B 問2 擬似言語の共通記述形式（公式PDF 2ページ）",
      "2023年度 基本情報技術者 科目B 問2 擬似言語の共通記述形式（公式PDF 3ページ）",
      "2023年度 基本情報技術者 科目B 問2 問題・プログラム・解答群（公式PDF 5ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18"
  },
  {
    "id": "fe-2023cbt-kamoku-b-q3",
    "exam": "fe",
    "year": 2023,
    "season": "cbt",
    "session": "kamoku-b",
    "qNumber": 3,
    "type": "multiple-choice",
    "category": "アルゴリズムとプログラミング",
    "topicTags": [
      "クイックソート",
      "再帰",
      "トレース"
    ],
    "difficulty": 3,
    "question": "次の記述中の空欄に入れる正しい答えを，解答群の中から選べ。ここで，配列の要素番号は1から始まる。\n\n次の手続sortは，大域の整数型の配列dataの，引数firstで与えられた要素番号から引数lastで与えられた要素番号までの要素を昇順に整列する。ここで，first ＜ lastとする。手続sortをsort(1, 5)として呼び出すと，/*** α ***/ の行を最初に実行したときの出力は空欄となる。\n\n〔プログラム〕\n```text\n大域: 整数型の配列: data ← {2, 1, 3, 5, 4}\n\n○sort(整数型: first, 整数型: last)\n  整数型: pivot, i, j\n  pivot ← data[(first ＋ last) ÷ 2 の商]\n  i ← first\n  j ← last\n  while (true)\n    while (data[i] ＜ pivot)\n      i ← i ＋ 1\n    endwhile\n    while (pivot ＜ data[j])\n      j ← j － 1\n    endwhile\n    if (i ≧ j)\n      繰返し処理を終了する\n    endif\n    data[i]とdata[j]の値を入れ替える\n    i ← i ＋ 1\n    j ← j － 1\n  endwhile\n  dataの全要素の値を要素番号の順に空白区切りで出力する  /*** α ***/\n  if (first ＜ i － 1)\n    sort(first, i － 1)\n  endif\n  if (j ＋ 1 ＜ last)\n    sort(j ＋ 1, last)\n  endif\n```",
    "choices": {
      "ア": "1 2 3 4 5",
      "イ": "1 2 3 5 4",
      "ウ": "2 1 3 4 5",
      "エ": "2 1 3 5 4"
    },
    "answer": "エ",
    "officialAnswerNumber": "エ",
    "explanation": "最初の呼出しでは中央のdata[3]＝3が基準値です。左から2、1を通過してi＝3、右から4、5を通過してj＝3で止まります。i≧jなので交換せずに繰返しを終了します。αで最初に出力するのは再帰呼出し前の配列なので、エの「2 1 3 5 4」です。\n\nアは左右両方、イは左側の「2 1」、ウは右側の「5 4」を整列した並びです。αの最初の実行時点では、どちらの部分列もまだ再帰で処理されていません。\n\n出典：IPA公式問題 https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_qs.pdf 公式解答例 https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_ans.pdf",
    "choiceExplanations": {
      "ア": "全体を整列し終えた並びです。最初のαは左右の部分列を再帰的に整列する前に実行されます。",
      "イ": "左端の２と１が入れ替わっています。どちらも基準値３より小さいため、左からの探索は交換せずに両方を通過します。",
      "ウ": "末尾の５と４が入れ替わっています。どちらも基準値３より大きいため、右からの探索では位置を変えません。",
      "エ": "左右の探索がともに３番目で止まり、i≧jで交換せずに終了します。最初のαでは入力の順序がそのまま残ります。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-plan5-qb8/2023r05_fe_kamoku_b-p2.webp",
      "/questions/ipa-plan5-qb8/2023r05_fe_kamoku_b-p3.webp",
      "/questions/ipa-plan5-qb8/2023r05_fe_kamoku_b-p6.webp",
      "/questions/ipa-plan5-qb8/2023r05_fe_kamoku_b-p7.webp"
    ],
    "imageAltTexts": [
      "2023年度 基本情報技術者 科目B 問3 擬似言語の共通記述形式（公式PDF 2ページ）",
      "2023年度 基本情報技術者 科目B 問3 擬似言語の共通記述形式（公式PDF 3ページ）",
      "2023年度 基本情報技術者 科目B 問3 問題・プログラム・解答群（公式PDF 6ページ）",
      "2023年度 基本情報技術者 科目B 問3 問題・プログラム・解答群（公式PDF 7ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18"
  },
  {
    "id": "fe-2023cbt-kamoku-b-q4",
    "exam": "fe",
    "year": 2023,
    "season": "cbt",
    "session": "kamoku-b",
    "qNumber": 4,
    "type": "multiple-choice",
    "category": "アルゴリズムとプログラミング",
    "topicTags": [
      "ハッシュ法",
      "衝突処理",
      "剰余"
    ],
    "difficulty": 3,
    "question": "次の記述中の空欄に入れる正しい答えを，解答群の中から選べ。ここで，配列の要素番号は1から始まる。\n\n関数addは，引数で指定された正の整数valueを大域の整数型の配列hashArrayに格納する。格納できた場合はtrueを返し，格納できなかった場合はfalseを返す。ここで，整数valueをhashArrayのどの要素に格納すべきかを，関数calcHash1及びcalcHash2を利用して決める。\n\n手続testは，関数addを呼び出して，hashArrayに正の整数を格納する。手続testの処理が終了した直後のhashArrayの内容は，空欄である。\n\n〔プログラム〕\n```text\n大域: 整数型の配列: hashArray\n\n○論理型: add(整数型: value)\n  整数型: i ← calcHash1(value)\n  if (hashArray[i] ＝ －1)\n    hashArray[i] ← value\n    return true\n  else\n    i ← calcHash2(value)\n    if (hashArray[i] ＝ －1)\n      hashArray[i] ← value\n      return true\n    endif\n  endif\n  return false\n\n○整数型: calcHash1(整数型: value)\n  return (value mod hashArrayの要素数) ＋ 1\n\n○整数型: calcHash2(整数型: value)\n  return ((value ＋ 3) mod hashArrayの要素数) ＋ 1\n\n○test()\n  hashArray ← {5個の －1}\n  add(3)\n  add(18)\n  add(11)\n```",
    "choices": {
      "ア": "{－1, 3, －1, 18, 11}",
      "イ": "{－1, 11, －1, 3, －1}",
      "ウ": "{－1, 11, －1, 18, －1}",
      "エ": "{－1, 18, －1, 3, 11}",
      "オ": "{－1, 18, 11, 3, －1}"
    },
    "answer": "エ",
    "officialAnswerNumber": "エ",
    "explanation": "配列は5要素で、空きは－1です。3の第1候補は3 mod 5＋1＝4で、ここに3を格納します。18も第1候補が4なので、第2候補の(18＋3) mod 5＋1＝2に格納します。11の第1候補は11 mod 5＋1＝2で、既に18があるため、第2候補の(11＋3) mod 5＋1＝5に格納します。最終状態はエの {－1, 18, －1, 3, 11} です。\n\nアは先に格納した3の位置を2に変え、ウは4の3を18で置き換えています。イは2の18を11で上書きしています。オは衝突した11を隣の3番に置いていますが、使うのはcalcHash2が返す5番です。\n\n出典：IPA公式問題 https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_qs.pdf 公式解答例 https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_ans.pdf",
    "choiceExplanations": {
      "ア": "３を入れる時点では４番は空いています。後から18が同じ位置を指定しても、移動先を計算するのは18の方です。",
      "イ": "２番には先に18が入っています。11はそこを上書きせず、第２候補の５番に入るので、18も残ります。",
      "ウ": "４番には最初に３を格納します。18は３を上書きせず２番に入り、さらに11が２番で衝突して５番に入ります。",
      "エ": "３の格納先は４番です。18は４番で衝突して(18＋３) mod ５＋１＝２番へ、11は２番で衝突して(11＋３) mod ５＋１＝５番へ進みます。",
      "オ": "11が２番で衝突した後は、隣の３番を試す手順ではありません。calcHash2で計算した５番が空いているので、そこに入ります。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-plan5-qb8/2023r05_fe_kamoku_b-p2.webp",
      "/questions/ipa-plan5-qb8/2023r05_fe_kamoku_b-p3.webp",
      "/questions/ipa-plan5-qb8/2023r05_fe_kamoku_b-p8.webp",
      "/questions/ipa-plan5-qb8/2023r05_fe_kamoku_b-p9.webp"
    ],
    "imageAltTexts": [
      "2023年度 基本情報技術者 科目B 問4 擬似言語の共通記述形式（公式PDF 2ページ）",
      "2023年度 基本情報技術者 科目B 問4 擬似言語の共通記述形式（公式PDF 3ページ）",
      "2023年度 基本情報技術者 科目B 問4 問題・プログラム・解答群（公式PDF 8ページ）",
      "2023年度 基本情報技術者 科目B 問4 問題・プログラム・解答群（公式PDF 9ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18"
  },
  {
    "id": "fe-2023cbt-kamoku-b-q5",
    "exam": "fe",
    "year": 2023,
    "season": "cbt",
    "session": "kamoku-b",
    "qNumber": 5,
    "type": "multiple-choice",
    "category": "アルゴリズムとプログラミング",
    "topicTags": [
      "コサイン類似度",
      "ベクトル",
      "アルゴリズム"
    ],
    "difficulty": 3,
    "question": "次のプログラム中の［a］と［b］に入れる正しい答えの組合せを，解答群の中から選べ。ここで，配列の要素番号は1から始まる。\n\nコサイン類似度は，二つのベクトルの向きの類似性を測る尺度である。関数calcCosineSimilarityは，いずれも要素数がn（n≧1）である実数型の配列vector1とvector2を受け取り，二つの配列のコサイン類似度を返す。配列vector1が{a1, a2, …, an}，配列vector2が{b1, b2, …, bn}のとき，コサイン類似度は次の数式で計算される。ここで，配列vector1と配列vector2のいずれも，全ての要素に0が格納されていることはないものとする。\n\n（a1b1 ＋ a2b2 ＋ … ＋ anbn）÷（√（a1の2乗 ＋ a2の2乗 ＋ … ＋ anの2乗）× √（b1の2乗 ＋ b2の2乗 ＋ … ＋ bnの2乗））\n\n〔プログラム〕\n```text\n○実数型: calcCosineSimilarity(実数型の配列: vector1,\n                            実数型の配列: vector2)\n  実数型: similarity, numerator, denominator, temp ← 0\n  整数型: i\n  numerator ← 0\n  for (i を 1 から vector1の要素数 まで 1 ずつ増やす)\n    numerator ← numerator ＋ ［a］\n  endfor\n  for (i を 1 から vector1の要素数 まで 1 ずつ増やす)\n    temp ← temp ＋ vector1[i]の2乗\n  endfor\n  denominator ← tempの正の平方根\n  temp ← 0\n  for (i を 1 から vector2の要素数 まで 1 ずつ増やす)\n    temp ← temp ＋ vector2[i]の2乗\n  endfor\n  denominator ← ［b］\n  similarity ← numerator ÷ denominator\n  return similarity\n```",
    "choices": {
      "ア": "a：(vector1[i] × vector2[i])の正の平方根 ／ b：denominator × (tempの正の平方根)",
      "イ": "a：(vector1[i] × vector2[i])の正の平方根 ／ b：denominator ＋ (tempの正の平方根)",
      "ウ": "a：(vector1[i] × vector2[i])の正の平方根 ／ b：tempの正の平方根",
      "エ": "a：vector1[i] × vector2[i] ／ b：denominator × (tempの正の平方根)",
      "オ": "a：vector1[i] × vector2[i] ／ b：denominator ＋ (tempの正の平方根)",
      "カ": "a：vector1[i] × vector2[i] ／ b：tempの正の平方根",
      "キ": "a：vector1[i]の2乗 ／ b：denominator × (tempの正の平方根)",
      "ク": "a：vector1[i]の2乗 ／ b：denominator ＋ (tempの正の平方根)",
      "ケ": "a：vector1[i]の2乗 ／ b：tempの正の平方根"
    },
    "answer": "エ",
    "officialAnswerNumber": "エ",
    "explanation": "分子は二つのベクトルの内積なので、aは同じ位置の成分の積 vector1[i]×vector2[i] です。bの直前ではdenominatorが第1ベクトルの長さ、√tempが第2ベクトルの長さです。この二つを掛けるエが正解です。例えば{3, 4}と{0, 2}なら、分子は3×0＋4×2＝8、分母は√(9＋16)×√(0＋4)＝10で、類似度は0.8です。\n\nア・イ・ウは各成分の積の平方根を足すので内積を求められません。キ・ク・ケは第1ベクトルの成分だけを2乗し、第2ベクトルを分子に使いません。また、イ・オ・クは長さを足しており、ウ・カ・ケは第2ベクトルの長さだけを分母にしています。\n\n出典：IPA公式問題 https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_qs.pdf 公式解答例 https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_ans.pdf",
    "choiceExplanations": {
      "ア": "分母は二つの長さの積で合っています。分子では、例えば成分が２と８なら積の16を加えるところ、平方根の４を加えてしまいます。",
      "イ": "イは各成分の積の平方根を加算するため、内積になりません。分母も長さの積ではなく和になっています。",
      "ウ": "積の平方根を足しても内積になりません。さらに√tempだけを代入すると、既に求めた第１ベクトルの長さが分母から消えます。",
      "エ": "同じ位置の成分を掛けて合計すると内積になります。分母は既に求めた第１ベクトルの長さに、第２ベクトルの長さ√tempを掛けて完成します。",
      "オ": "分子は内積になりますが、分母が長さの和になります。例えば長さが５と２なら分母は７ではなく５×２＝10です。",
      "カ": "内積は正しく求まりますが、√tempは第２ベクトルの長さだけです。第１ベクトルの長さを掛けないと両方の長さで正規化できません。",
      "キ": "分母は正しいものの、分子が第１ベクトルの長さの２乗になります。第２ベクトルの向きを変えても分子が変わりません。",
      "ク": "第１ベクトルの成分だけを２乗しても二つのベクトルの内積は求まりません。分母も長さを足すと、必要な積になりません。",
      "ケ": "分子は第１ベクトルの長さの２乗、分母は第２ベクトルの長さだけになります。これでは二つのベクトルが直交していても分子が０になりません。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-plan5-qb8/2023r05_fe_kamoku_b-p2.webp",
      "/questions/ipa-plan5-qb8/2023r05_fe_kamoku_b-p3.webp",
      "/questions/ipa-plan5-qb8/2023r05_fe_kamoku_b-p10.webp",
      "/questions/ipa-plan5-qb8/2023r05_fe_kamoku_b-p11.webp"
    ],
    "imageAltTexts": [
      "2023年度 基本情報技術者 科目B 問5 擬似言語の共通記述形式（公式PDF 2ページ）",
      "2023年度 基本情報技術者 科目B 問5 擬似言語の共通記述形式（公式PDF 3ページ）",
      "2023年度 基本情報技術者 科目B 問5 問題・プログラム・解答群（公式PDF 10ページ）",
      "2023年度 基本情報技術者 科目B 問5 問題・プログラム・解答群（公式PDF 11ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18"
  },
  {
    "id": "fe-2023cbt-kamoku-b-q6",
    "exam": "fe",
    "year": 2023,
    "season": "cbt",
    "session": "kamoku-b",
    "qNumber": 6,
    "type": "multiple-choice",
    "category": "情報セキュリティ",
    "topicTags": [
      "フィッシング",
      "委託先管理",
      "情報セキュリティ"
    ],
    "difficulty": 3,
    "question": "問６  A 社は，放送会社や運輸会社向けに広告制作ビジネスを展開している。A 社は，人\n\n  事業務の効率化を図るべく，人事業務の委託を検討することにした。A 社が委託する\n\n  業務（以下，B 業務という）を図1 に示す。\n\n\n\n  ・採用予定者から郵送されてくる入社時の誓約書，前職の源泉徴収票などの書類をPDF フ\n   ァイルに変換し，ファイルサーバに格納する。\n  （省略）\n\n                    図1  B 業務\n\n\n\n   委託先候補のC 社は，B 業務について，次のようにA 社に提案した。\n\n   ・B 業務だけに従事する専任の従業員を割り当てる。\n\n   ・B 業務では，図2 の複合機のスキャン機能を使用する。\n\n\n\n  ・スキャン機能を使用する際は，従業員ごとに付与した利用者ID とパスワードをパネルに入\n   力する。\n  ・スキャンしたデータをPDF ファイルに変換する。\n   ・PDF ファイルを従業員ごとに異なる鍵で暗号化して，電子メールに添付する。\n  ・スキャンを実行した本人宛てに電子メールを送信する。\n   ・PDF ファイルが大きい場合は，PDF ファイルを添付する代わりに，自社の社内ネットワーク\n   上に設置したサーバ（以下，B サーバという）1)に自動的に保存し，保存先のURL を電子メ\n   ールの本文に記載して送信する。\n\n   注1)  B サーバにアクセスする際は，従業員ごとの利用者ID とパスワードが必要になる。\n\n             図2 複合機のスキャン機能（抜粋）\n\n\n\n      A 社は，C 社と業務委託契約を締結する前に，秘密保持契約を締結した。その後，C\n\n  社に質問表を送付し，回答を受けて，業務委託での情報セキュリティリスクの評価を\n\n  実施した。その結果，図3 の発見があった。\n\n\n\n  ・複合機のスキャン機能では，電子メールの差出人アドレス，件名，本文及び添付ファイル\n   名を初期設定1)の状態で使用しており，誰がスキャンを実行しても同じである。\n  ・複合機のスキャン機能の初期設定情報はベンダーのWeb サイトで公開されており，誰でも\n   閲覧できる。\n   注1)  複合機の初期設定はC 社の情報システム部だけが変更可能である。\n\n                   図3 発見事項\n\nそこで，A 社では，初期設定の状態のままではA 社にとって情報セキュリティリス\n\n クがあり，初期設定から変更するという対策が必要であると評価した。\n\n\n\n設問 対策が必要であるとA 社が評価した情報セキュリティリスクはどれか。解答群の\n\n  うち，最も適切なものを選べ。",
    "choices": {
      "ア": "B業務に従事する従業員が，攻撃者からの電子メールを複合機からのものと信じて本文中にあるURLをクリックし，フィッシングサイトに誘導される。その結果，A社の採用予定者の個人情報が漏えいする。",
      "イ": "B業務に従事する従業員が，複合機から送信される電子メールをスパムメールと誤認し，電子メールを削除する。その結果，再スキャンが必要となり，B業務が遅延する。",
      "ウ": "攻撃者が，複合機から送信される電子メールを盗聴し，添付ファイルを暗号化して身代金を要求する。その結果，A社が復号鍵を受け取るために多額の身代金を支払うことになる。",
      "エ": "攻撃者が，複合機から送信される電子メールを盗聴し，本文に記載されているURLを使ってBサーバにアクセスする。その結果，A社の採用予定者の個人情報が漏えいする。"
    },
    "answer": "ア",
    "officialAnswerNumber": "ア",
    "explanation": "設問は、公開されている初期設定を使い続けることに起因するリスクを問うています。差出人アドレスや件名がいつもの通知と同じだと、従業員がメールを本物だと誤認するおそれがあります。その結果、フィッシングによって採用予定者の個人情報が漏えいするおそれがあるため、アが正解です。\n\nイの誤削除による業務遅延は、初期設定が公開されていることとの因果関係が示されていません。ウの盗聴や身代金要求も、設定の公開からは導けません。エでは保存先のURLを知っても、Bサーバへのアクセスには従業員ごとの利用者IDとパスワードが必要です。\n\n出典：IPA公式問題 https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_qs.pdf 公式解答例 https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_ans.pdf",
    "choiceExplanations": {
      "ア": "見慣れた差出人アドレスや件名から、従業員が通知を本物と誤認するおそれがあります。例えば偽サイトに認証情報を入力すると、採用予定者の個人情報への不正なアクセスにつながり得ます。",
      "イ": "正規の通知を誤って削除すれば再スキャンによる遅延が起きます。この選択肢には、初期設定が公開されていることと誤削除を結び付ける条件がありません。",
      "ウ": "通知の初期設定からは通信を盗聴できるとは判断できません。さらに、第三者が盗聴で得た添付ファイルを暗号化しても、正規の受信者が受け取った添付ファイルには影響しません。",
      "エ": "Ｂサーバには利用者IDとパスワードによる認証があります。通知のURLを知っても、それだけでは採用予定者の情報を閲覧できません。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-plan5-qb8/2023r05_fe_kamoku_b-p2.webp",
      "/questions/ipa-plan5-qb8/2023r05_fe_kamoku_b-p3.webp",
      "/questions/ipa-plan5-qb8/2023r05_fe_kamoku_b-p12.webp",
      "/questions/ipa-plan5-qb8/2023r05_fe_kamoku_b-p13.webp"
    ],
    "imageAltTexts": [
      "2023年度 基本情報技術者 科目B 問6 擬似言語の共通記述形式（公式PDF 2ページ）",
      "2023年度 基本情報技術者 科目B 問6 擬似言語の共通記述形式（公式PDF 3ページ）",
      "2023年度 基本情報技術者 科目B 問6 問題・プログラム・解答群（公式PDF 12ページ）",
      "2023年度 基本情報技術者 科目B 問6 問題・プログラム・解答群（公式PDF 13ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18"
  }
];
