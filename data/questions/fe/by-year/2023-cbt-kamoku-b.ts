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
    "choiceExplanations": {
      "ア": "maxNumまで調べる。iをjで割った余りが0ならjが約数なので追加を見送る。例えば9はj＝3で除外される。",
      "イ": "商が1かどうかで割り切れるかは判断できない。例えばi＝5、j＝2では商が2なので、素数の5を除外してしまう。",
      "ウ": "余りによる判定は合っているが、maxNum＋1まで調べる。maxNumが4なら、指定範囲外の5が結果に入る。",
      "エ": "maxNum＋1まで調べるので範囲が広過ぎる。さらに商を使うので、例えば素数の5をj＝2で誤って除外する。"
    },
    "explanation": "aはmaxNumです。iに約数があれば、その対になる約数と両方が√iを超えることはないので、2から√iの整数部分までで調べられます。bで余り0を検出したときだけ候補から外すアが正解です。例えばi＝9はj＝3で余り0となり、pnListに入りません。\n\nイはi＝5、j＝2で商が2なので、割り切れないのに素数を除外します。ウは余りを正しく調べますが、例えばmaxNum＝4の場合に5まで追加します。エは上限を1超え、商で判定する点も誤りです。\n\n出典：IPA公式問題 https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_qs.pdf 公式解答例 https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_ans.pdf",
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
    "choiceExplanations": {
      "ア": "最初に実行される出力はproc3のC。Bを出力する処理はproc2内に1回だけある。",
      "イ": "この並びはproc1だけを呼び出したときの出力。proc2では、その前にCとBが出力される。",
      "ウ": "proc1のAとCは、proc2の先頭のproc3とBの出力を済ませてから実行される。",
      "エ": "proc2はBを出力する前にproc3を呼び出す。さらに後半のproc1から戻るまでに出力されるのはAとCで、Bは再出力しない。",
      "オ": "最初のproc3がCを出力してからBを1回出力する。最後はproc1内のproc3が出力するCになる。",
      "カ": "最初のC、Bまでは合っている。その後に呼ばれるproc1のAと、そこから呼ばれるproc3のCが抜けている。",
      "キ": "C、B、Aの順は合っているが、proc1はAを出力した後でproc3をもう一度呼ぶため、最後にCが加わる。",
      "ク": "proc2の最初のproc3でC、proc2本体でB、続くproc1でA、proc1内のproc3で再びCを出力する。"
    },
    "explanation": "proc2の先頭でproc3がCを出力し、proc2に戻るとBを出力します。次に呼ばれたproc1がAを出力し、その中のproc3がもう一度Cを出力するので、クの C→B→A→C です。\n\nア・イ・ウはAから始めていますが、proc1が呼ばれるのはBの出力後です。エ・オは先頭のproc3が出力するCより先にBを置いています。カはproc1のAと、その中のproc3のCが抜けています。キは最後のCだけが抜けています。\n\n出典：IPA公式問題 https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_qs.pdf 公式解答例 https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_ans.pdf",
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
    "choiceExplanations": {
      "ア": "左右の部分列まで整列した最終状態。最初の出力は、左右の再帰呼出しより前に実行される。",
      "イ": "左側の2と1が入れ替わっている。最初の呼出しの走査では両方の添字が3で止まり、交換は実行されない。",
      "ウ": "右側の5と4が入れ替わっている。最初の出力を行う時点では右側を対象とする再帰呼出しは実行されていない。",
      "エ": "左右の添字はどちらも基準値3の位置で止まる。交換処理を通らず、元の並びのまま最初の出力に達する。"
    },
    "explanation": "最初の呼出しでは中央のdata[3]＝3が基準値です。左から2、1を通過してi＝3、右から4、5を通過してj＝3で止まります。i≧jなので交換せずに繰返しを終了します。αで最初に出力するのは再帰呼出し前の配列なので、エの「2 1 3 5 4」です。\n\nアは左右両方、イは左側の「2 1」、ウは右側の「5 4」を整列した並びです。αの最初の実行時点では、どちらの部分列もまだ再帰で処理されていません。\n\n出典：IPA公式問題 https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_qs.pdf 公式解答例 https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_ans.pdf",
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
    "choiceExplanations": {
      "ア": "最初の3の格納先は3 mod 5＋1＝4。後から18と衝突しても、3を4番から2番には動かさない。",
      "イ": "2番に入った18は保持される。11の第1候補である2番は使用済みなので、第2候補の5番に入る。",
      "ウ": "4番にはすでに3があるため、18で上書きしない。18の第2候補は(18＋3) mod 5＋1＝2である。",
      "エ": "3を4番、4番で衝突した18を2番、2番で衝突した11を5番に入れる。1番と3番は空きのままになる。",
      "オ": "11の第1候補である2番が埋まっていても隣へ進めない。calcHash2(11)が返す5番に格納する。"
    },
    "explanation": "配列は5要素で、空きは－1です。3の第1候補は3 mod 5＋1＝4で、ここに3を格納します。18も第1候補が4なので、第2候補の(18＋3) mod 5＋1＝2に格納します。11の第1候補は11 mod 5＋1＝2で、既に18があるため、第2候補の(11＋3) mod 5＋1＝5に格納します。最終状態はエの {－1, 18, －1, 3, 11} です。\n\nアは先に格納した3の位置を2に変え、ウは4の3を18で置き換えています。イは2の18を11で上書きしています。オは衝突した11を隣の3番に置いていますが、使うのはcalcHash2が返す5番です。\n\n出典：IPA公式問題 https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_qs.pdf 公式解答例 https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_ans.pdf",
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
    "choiceExplanations": {
      "ア": "分母は二つの長さの積で合っているが、分子で積の平方根を足すと、同じ位置の成分の積を足す内積にならない。",
      "イ": "成分の積の平方根を足しても内積にならない。分母も二つの長さの和になり、式の積と一致しない。",
      "ウ": "分子が内積にならず、分母から第1ベクトルの長さも失われる。どちらもコサイン類似度の式と異なる。",
      "エ": "同じ位置の成分どうしの積を足して内積を求め、すでに得た第1ベクトルの長さに√tempで表される第2ベクトルの長さを掛ける。",
      "オ": "分子は内積になるが、二つの長さを足すと分母が変わる。長さが5と2なら分母は7ではなく10である。",
      "カ": "分子は内積になるが、√tempだけを代入すると第1ベクトルの長さを上書きし、分母に第2ベクトルの長さしか残らない。",
      "キ": "分母は正しいが、vector1の各成分の2乗を足すと第1ベクトルの長さの2乗になる。分子に第2ベクトルの値が現れない。",
      "ク": "分子は第1ベクトルの長さの2乗になり、分母は二つの長さの和になる。両方が指定の式と異なる。",
      "ケ": "分子が第1ベクトルの長さの2乗、分母が第2ベクトルの長さだけになるため、二つの向きの近さを表せない。"
    },
    "explanation": "分子は二つのベクトルの内積なので、aは同じ位置の成分の積 vector1[i]×vector2[i] です。bの直前ではdenominatorが第1ベクトルの長さ、√tempが第2ベクトルの長さです。この二つを掛けるエが正解です。例えば{3, 4}と{0, 2}なら、分子は3×0＋4×2＝8、分母は√(9＋16)×√(0＋4)＝10で、類似度は0.8です。\n\nア・イ・ウは各成分の積の平方根を足すので内積を求められません。キ・ク・ケは第1ベクトルの成分だけを2乗し、第2ベクトルを分子に使いません。また、イ・オ・クは長さを足しており、ウ・カ・ケは第2ベクトルの長さだけを分母にしています。\n\n出典：IPA公式問題 https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_qs.pdf 公式解答例 https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_ans.pdf",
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
    "choiceExplanations": {
      "ア": "公開された初期設定の外見だけでは通知の真偽を区別しにくい。利用者が正規通知と誤認して偽サイトを開くと、個人情報を守れなくなるおそれがある。",
      "イ": "扱っているのは正規の通知を誤って削除することによる業務の遅延。図3の設定情報が公開されていることに由来するリスクとは結び付かない。",
      "ウ": "添付ファイルの暗号化や盗聴対策は送信経路や添付データの保護に関わる。図3が示した通知の差出人や件名の初期設定とは別の問題である。",
      "エ": "本文でBサーバのURLを知っても、資料を読むには利用者IDとパスワードでの認証が必要。URLを入手しただけで情報に達するという筋道が成り立たない。"
    },
    "explanation": "複合機の通知に使う差出人や件名などの初期設定が公開されているため、受信者は同じ見た目のメールを本物の通知と誤認するおそれがあります。偽サイトへの誘導から個人情報が漏えいするリスクを説明しているのはアです。\n\nイは本物のメールの誤削除による業務の遅れで、公開設定を悪用した漏えいではありません。ウの身代金要求は通知の初期設定を知ることからは導けません。エは通知に記載されたURLを知るだけでBサーバに入れる想定ですが、原本では利用者IDとパスワードによる認証が必要です。\n\n出典：IPA公式問題 https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_qs.pdf 公式解答例 https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/t6hhco0000003zx0-att/2023r05_fe_kamoku_b_ans.pdf",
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
