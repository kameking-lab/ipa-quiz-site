// 出典 IPA 2018年度秋期 高度試験共通 午前Iの問題冊子・解答例
import type { Question } from "@/lib/questions/types";

export const ST_QUESTIONS_2018_AUTUMN_AM1: Question[] = [
  {
    "id": "st-2018a-am1-q1",
    "exam": "st",
    "session": "am1",
    "year": 2018,
    "season": "autumn",
    "qNumber": 1,
    "type": "multiple-choice",
    "category": "基礎理論",
    "topicTags": [],
    "difficulty": 3,
    "question": "任意のオペランドに対するブール演算Aの結果とブール演算Bの結果が互いに否定の関係にあるとき、AはBの(又は、BはAの)相補演算であるという。排他的論理和の相補演算はどれか。",
    "choices": {
      "ア": "等価演算",
      "イ": "否定論理和",
      "ウ": "論理積",
      "エ": "論理和"
    },
    "answer": "ア",
    "explanation": "XORが1になるのは、二つの入力の値が異なる場合です。出力がちょうど反対になるのは同じ値のときだけ1になる等価演算で、図では重なりと二つの円の外側が塗られます。",
    "choiceExplanations": {
      "ア": "入力が等しいときに1、異なるときに0なので、XORの出力をちょうど反転した演算です。",
      "イ": "否定論理和は両入力が0のときだけ1です。両方が1のときは0なので、等しい入力を全て1にはできません。",
      "ウ": "論理積は両入力が1のときだけ1です。両方が0の場合に0となるため、XORの補演算ではありません。",
      "エ": "論理和は片方だけが1の場合でも1です。その条件でXORと同じ値になり、否定の関係が成立しません。"
    },
    "hasImage": true,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "choiceImageUrls": {
      "ア": "/question-assets/st/2018-autumn-am1-q01-a.png",
      "イ": "/question-assets/st/2018-autumn-am1-q01-i.png",
      "ウ": "/question-assets/st/2018-autumn-am1-q01-u.png",
      "エ": "/question-assets/st/2018-autumn-am1-q01-e.png"
    },
    "figureDimensions": {
      "/question-assets/st/2018-autumn-am1-q01-a.png": {
        "width": 204,
        "height": 120
      },
      "/question-assets/st/2018-autumn-am1-q01-i.png": {
        "width": 204,
        "height": 120
      },
      "/question-assets/st/2018-autumn-am1-q01-u.png": {
        "width": 204,
        "height": 120
      },
      "/question-assets/st/2018-autumn-am1-q01-e.png": {
        "width": 204,
        "height": 120
      }
    },
    "explanationCoverage": "full",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "st-2018a-am1-q2",
    "exam": "st",
    "session": "am1",
    "year": 2018,
    "season": "autumn",
    "qNumber": 2,
    "type": "multiple-choice",
    "category": "基礎理論",
    "topicTags": [],
    "difficulty": 3,
    "question": "コンピュータによる伝票処理システムがある。このシステムは、伝票データをためる待ち行列をもち、M/M/1 の待ち行列モデルが適用できるものとする。平均待ち時間が T秒以上となるのは、システムの利用率が少なくとも何%以上となったときか。ここで、伝票データをためる待ち行列の特徴は次のとおりである。\n・伝票データは、ポアソン分布に従って到着する。\n・伝票データをためる数に制限はない。\n・1件の伝票データの処理時間は、平均T秒の指数分布に従う。",
    "choices": {
      "ア": "33",
      "イ": "50",
      "ウ": "67",
      "エ": "80"
    },
    "answer": "イ",
    "explanation": "利用率をρとすると、M/M/1の平均待ち時間はT×ρ／(1−ρ)です。これがT以上となるにはρ≧1−ρ、つまりρ≧0.5が必要です。",
    "choiceExplanations": {
      "ア": "利用率33％ではρ／(1−ρ)が約0.49で、平均待ち時間はTより短くなります。",
      "イ": "利用率50％ではρと1−ρが等しく、平均待ち時間がちょうどTになります。",
      "ウ": "67％で平均待ち時間はT以上になりますが、その条件を満たす最小の利用率は50％です。",
      "エ": "80％では平均待ち時間は4Tです。T以上になる境目はそこまで高くありません。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "isCalculation": true,
    "explanationCoverage": "full",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "st-2018a-am1-q3",
    "exam": "st",
    "session": "am1",
    "year": 2018,
    "season": "autumn",
    "qNumber": 3,
    "type": "multiple-choice",
    "category": "基礎理論",
    "topicTags": [],
    "difficulty": 3,
    "question": "受験者1,000人の4教科のテスト結果は表のとおりであり、いずれの教科の得点分布も正規分布に従っていたとする。90点以上の得点者が最も多かったと推定できる教科はどれか。\n\n| 教科 | 平均点 | 標準偏差 |\n|---|---:|---:|\n| A | 45 | 18 |\n| B | 60 | 15 |\n| C | 70 | 8 |\n| D | 75 | 5 |",
    "choices": {
      "ア": "A",
      "イ": "B",
      "ウ": "C",
      "エ": "D"
    },
    "answer": "イ",
    "explanation": "90点が平均を何標準偏差上回るかは、Aが2.5、Bが2、Cが2.5、Dが3です。正規分布ではこの値が小さいほど右側の面積が大きくなるので、90点以上の割合が最も大きいのはBです。",
    "choiceExplanations": {
      "ア": "Aは(90−45)÷18＝2.5です。Bの2より大きく、90点以上の割合はBより小さくなります。",
      "イ": "Bは(90−60)÷15＝2です。標準化すると90点が平均から最も近く、90点以上の割合は最も大きくなります。",
      "ウ": "Cは(90−70)÷8＝2.5です。平均はBより高いものの、標準偏差が小さいため、90点はBより分布の右端に近くなります。",
      "エ": "Dは(90−75)÷5＝3です。平均点は最も高い一方で得点のばらつきが小さく、90点以上は最も少なくなります。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "isCalculation": true,
    "explanationCoverage": "full",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "st-2018a-am1-q4",
    "exam": "st",
    "session": "am1",
    "year": 2018,
    "season": "autumn",
    "qNumber": 4,
    "type": "multiple-choice",
    "category": "基礎理論",
    "topicTags": [],
    "difficulty": 3,
    "question": "2次元配列 A[i,j]（i, j はいずれも0〜99の値をとる）の i＞j である要素 A[i,j] は全部で幾つか。",
    "choices": {
      "ア": "4,851",
      "イ": "4,950",
      "ウ": "4,999",
      "エ": "5,050"
    },
    "answer": "イ",
    "explanation": "対角のi＝jは100要素です。残る100×100−100＝9,900要素はi＞jとi＜jが同数なので、求める要素は4,950個です。",
    "choiceExplanations": {
      "ア": "4,851は1から98までの和です。i＝99のときの99個が含まれていません。",
      "イ": "100×100個からi＝jの100個を除くと、残りはi＞jとi＜jに同数ずつ分かれます。求める数は(10,000−100)÷2＝4,950です。",
      "ウ": "1万個の半分から1個だけ引くと4,999になりますが、除外する対角成分は100個あり、除外後に半分を取ります。",
      "エ": "5,050は、対角成分を含めてi≧jの要素を数えた値です。設問はi＞jなので対角の100個を除きます。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "isCalculation": true,
    "explanationCoverage": "full",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "st-2018a-am1-q5",
    "exam": "st",
    "session": "am1",
    "year": 2018,
    "season": "autumn",
    "qNumber": 5,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [],
    "difficulty": 3,
    "question": "メモリの誤り制御方式で、2ビットの誤り検出機能と、1ビットの誤り訂正機能をもたせるのに用いられるものはどれか。",
    "choices": {
      "ア": "奇数パリティ",
      "イ": "水平パリティ",
      "ウ": "チェックサム",
      "エ": "ハミング符号"
    },
    "answer": "エ",
    "explanation": "正答はハミング符号です。1ビット反転の場所を検査ビットの組合せで特定でき、全体のパリティを加えた拡張ハミング符号では1ビット訂正と2ビット誤り検出を両立できます。",
    "choiceExplanations": {
      "ア": "検査対象全体の1の個数だけを調べる方法です。どのビットが反転したか分からず、2ビットが反転しても奇偶は変わりません。",
      "イ": "行ごとにパリティを付けるだけでは、行の中のどのビットが反転したかを一意に求められません。",
      "ウ": "チェックサムはデータから求めた検査値を照合します。不一致で誤りを検出できても、特定の誤りビットを訂正する方式ではありません。",
      "エ": "ハミング符号の検査結果から1ビットの位置を特定でき、全体パリティを加えた構成では2ビット誤りも区別できます。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "explanationCoverage": "full",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "st-2018a-am1-q6",
    "exam": "st",
    "session": "am1",
    "year": 2018,
    "season": "autumn",
    "qNumber": 6,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [],
    "difficulty": 3,
    "question": "ページング方式の仮想記憶において、あるプログラムを実行したとき、1回のページフォールトの平均処理時間は30ミリ秒であった。ページフォールト発生時の処理時間が次の条件であったとすると、ページアウトを伴わないページインだけの処理の割合は幾らか。\n［ページフォールト発生時の処理時間］\n(1) ページアウトを伴わない場合、ページインの処理時間は20ミリ秒である。\n(2) ページアウトを伴う場合、置換えページの選択、ページアウト、ページインの合計処理時間は60ミリ秒である。",
    "choices": {
      "ア": "0.25",
      "イ": "0.33",
      "ウ": "0.67",
      "エ": "0.75"
    },
    "answer": "エ",
    "explanation": "ページインだけで済む割合をpとすると、平均処理時間は20p＋60(1−p)＝30ミリ秒になります。これを解くと40p＝30で、pは0.75です。",
    "choiceExplanations": {
      "ア": "0.25はページアウトを伴う場合の割合です。ページインだけの場合は残りの0.75です。",
      "イ": "20と60をそれぞれ0.33、0.67の重みで平均すると約47ミリ秒になり、30ミリ秒に一致しません。",
      "ウ": "ページインだけが0.67だと、20×0.67＋60×0.33で約33ミリ秒になり、条件の30ミリ秒より長くなります。",
      "エ": "20×0.75＋60×0.25＝30で、条件の平均処理時間と一致します。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "isCalculation": true,
    "explanationCoverage": "full",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "st-2018a-am1-q7",
    "exam": "st",
    "session": "am1",
    "year": 2018,
    "season": "autumn",
    "qNumber": 7,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [],
    "difficulty": 3,
    "question": "1桁の2進数A、Bを加算し、Xに桁上がり、Yに桁上げなしの和(和の1桁目)が得られる論理回路はどれか。",
    "choices": {
      "ア": "回路1",
      "イ": "回路2",
      "ウ": "回路3",
      "エ": "回路4"
    },
    "answer": "ア",
    "explanation": "2進数の1＋1は10で、桁上がりXが1、下位桁Yが0です。それ以外でYが1になるのは一方だけが1の場合です。XにAND、YにXORを置く回路がこの動作を実現します。",
    "choiceExplanations": {
      "ア": "ANDが両入力1のときに桁上がりを出し、XORが入力の一方だけ1のときに和の下位1桁を1にします。",
      "イ": "YのXORは正しいですが、XをORにすると0＋1や1＋0でも桁上がりが発生します。",
      "ウ": "XをORにすると片方だけ1でも桁上がりし、YをANDにすると1＋1の和の下位1桁が1になってしまいます。",
      "エ": "XのANDは正しいですが、YをORにすると1＋1でYが1になります。2進数の1＋1は10なので下位1桁は0です。"
    },
    "hasImage": true,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "choiceImageUrls": {
      "ア": "/question-assets/st/2018-autumn-am1-q07-a.png",
      "イ": "/question-assets/st/2018-autumn-am1-q07-i.png",
      "ウ": "/question-assets/st/2018-autumn-am1-q07-u.png",
      "エ": "/question-assets/st/2018-autumn-am1-q07-e.png"
    },
    "figureDimensions": {
      "/question-assets/st/2018-autumn-am1-q07-a.png": {
        "width": 255,
        "height": 125
      },
      "/question-assets/st/2018-autumn-am1-q07-i.png": {
        "width": 255,
        "height": 125
      },
      "/question-assets/st/2018-autumn-am1-q07-u.png": {
        "width": 255,
        "height": 125
      },
      "/question-assets/st/2018-autumn-am1-q07-e.png": {
        "width": 255,
        "height": 125
      }
    },
    "explanationCoverage": "full",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "st-2018a-am1-q8",
    "exam": "st",
    "session": "am1",
    "year": 2018,
    "season": "autumn",
    "qNumber": 8,
    "type": "multiple-choice",
    "category": "開発技術",
    "topicTags": [],
    "difficulty": 3,
    "question": "バーチャルリアリティにおけるモデリングに関する記述のうち、レンダリングの説明はどれか。",
    "choices": {
      "ア": "ウェアラブルカメラ、慣性センサなどを用いて非言語情報を認識する処理",
      "イ": "仮想世界の情報をディスプレイに描画可能な形式の画像に変換する処理",
      "ウ": "視覚的に現実世界と仮想世界を融合させるために、それぞれの世界の中に定義された3次元座標を一致させる処理",
      "エ": "時間経過とともに生じる物の移動などの変化について、モデル化したものを物理法則などに当てはめて変化させる処理"
    },
    "answer": "イ",
    "explanation": "レンダリングは、仮想空間の物体の形状、光源、視点などのデータを基に、画面に表示する画像を作る処理です。",
    "choiceExplanations": {
      "ア": "カメラや慣性センサによる姿勢・動作の認識です。これは仮想世界への入力に使う処理で、画面の画像を作る段階とは異なります。",
      "イ": "仮想世界のモデルからディスプレイに描く画像を生成する処理なので、レンダリングに当たります。",
      "ウ": "現実と仮想世界の座標を一致させるのは位置合わせです。位置合わせした情報を用いて画面に描く画像を作るのがレンダリングです。",
      "エ": "物体の移動や変形を法則に従って求めるのは、シミュレーションなどの処理です。レンダリングはその計算結果を画像化します。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "explanationCoverage": "full",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "st-2018a-am1-q9",
    "exam": "st",
    "session": "am1",
    "year": 2018,
    "season": "autumn",
    "qNumber": 9,
    "type": "multiple-choice",
    "category": "データベース",
    "topicTags": [],
    "difficulty": 3,
    "question": "自然数を除数とした剰余を返すハッシュ関数がある。値がそれぞれ 571、1168、1566 である三つのレコードのキー値を入力値としてこのハッシュ関数を施したところ、全てのハッシュ値が衝突した。このとき使用した除数は幾つか。",
    "choices": {
      "ア": "193",
      "イ": "197",
      "ウ": "199",
      "エ": "211"
    },
    "answer": "ウ",
    "explanation": "同じ数で割った余りが等しいとき、元の数の差はその除数の倍数です。1,168−571＝597と1,566−1,168＝398の最大公約数は199です。元のキー値571、1,168、1,566を199で割ると、余りはいずれも173です。",
    "choiceExplanations": {
      "ア": "597＝193×3＋18なので、571と1,168の余りは等しくなりません。",
      "イ": "597＝197×3＋6なので、571と1,168の差は197で割り切れません。",
      "ウ": "二つの差はどちらも199の倍数です。実際に571、1,168、1,566を199で割ると余りはいずれも173です。",
      "エ": "597＝211×2＋175で割り切れず、同じ余りが得られる条件を満たしません。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "isCalculation": true,
    "explanationCoverage": "full",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "st-2018a-am1-q10",
    "exam": "st",
    "session": "am1",
    "year": 2018,
    "season": "autumn",
    "qNumber": 10,
    "type": "multiple-choice",
    "category": "データベース",
    "topicTags": [],
    "difficulty": 3,
    "question": "データベースシステムにおいて、二つのプログラムが同一データへのアクセス要求を行うとき、後続プログラムのアクセス要求に対する並行実行の可否の組合せのうち、適切なものはどれか。ここで、表中の○は二つのプログラムが並行して実行されることを表し、×は先行プログラムの実行終了まで後続プログラムは待たされることを表す。",
    "choices": {
      "ア": "| 後続＼先行 | 共用 | 排他 |\n|---|:---:|:---:|\n| 共用 | ○ | ○ |\n| 排他 | ○ | × |",
      "イ": "| 後続＼先行 | 共用 | 排他 |\n|---|:---:|:---:|\n| 共用 | ○ | × |\n| 排他 | ○ | × |",
      "ウ": "| 後続＼先行 | 共用 | 排他 |\n|---|:---:|:---:|\n| 共用 | ○ | ○ |\n| 排他 | × | × |",
      "エ": "| 後続＼先行 | 共用 | 排他 |\n|---|:---:|:---:|\n| 共用 | ○ | × |\n| 排他 | × | × |"
    },
    "answer": "エ",
    "explanation": "二つの共用ロックはいずれもデータを読むため、両立します。更新を保護する排他ロックが一方にでもあれば、先行処理がロックを解放するまで後続処理は待機します。",
    "choiceExplanations": {
      "ア": "排他ロックが先行・後続の片方にだけある場合も待機が必要です。この表では両方向とも並行実行を認めています。",
      "イ": "先行が共用ロックを持っている間に後続が排他ロックを取得すると、先行の参照中にデータが変わるおそれがあります。",
      "ウ": "先行が排他ロックを取得して更新中の場合、後続の共用ロックは更新が終わるまで待つ必要があります。",
      "エ": "共用と共用の組合せだけを許可し、先行・後続の少なくとも一方が排他なら待機させています。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_qs.pdf#page=6",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "explanationCoverage": "full",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "st-2018a-am1-q11",
    "exam": "st",
    "session": "am1",
    "year": 2018,
    "season": "autumn",
    "qNumber": 11,
    "type": "multiple-choice",
    "category": "ネットワーク",
    "topicTags": [],
    "difficulty": 3,
    "question": "CSMA/CD方式のLANで使用されるスイッチングハブ(レイヤ2スイッチ)は、フレームの蓄積機能、速度変換機能や交換機能をもっている。このようなスイッチングハブと同等の機能をもち、同じプロトコル階層で動作する装置はどれか。",
    "choices": {
      "ア": "ゲートウェイ",
      "イ": "ブリッジ",
      "ウ": "リピータ",
      "エ": "ルータ"
    },
    "answer": "イ",
    "explanation": "ブリッジは同じ種類のLANをデータリンク層で接続し、宛先MACアドレスに応じてフレームを転送します。スイッチングハブも同じ層でこの転送を行います。",
    "choiceExplanations": {
      "ア": "ゲートウェイの名称は異なる体系間の接続や変換に使われ、同じリンク上でMACアドレスに従ってフレームを交換する装置を指しません。",
      "イ": "ブリッジはMACアドレスを学習し、フレームの転送先を決めるレイヤ2の装置です。",
      "ウ": "リピータは物理層で信号を再生する装置で、フレームの宛先に応じた転送は行いません。",
      "エ": "ルータはネットワーク層でIPアドレスを使いパケットを中継するので、動作する層が異なります。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "explanationCoverage": "full",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "st-2018a-am1-q12",
    "exam": "st",
    "session": "am1",
    "year": 2018,
    "season": "autumn",
    "qNumber": 12,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [],
    "difficulty": 3,
    "question": "インターネットに接続された利用者のPCから、DMZ 上の公開 Web サイトにアクセスし、利用者の個人情報を入力すると、その個人情報が内部ネットワークのデータベース(DB) サーバに蓄積されるシステムがある。このシステムにおいて、利用者個人のディジタル証明書を用いた TLS 通信を行うことによって期待できるセキュリティ上の効果はどれか。",
    "choices": {
      "ア": "PCとDB サーバ間の通信データを暗号化するとともに、正当なDB サーバであるかを検証することができるようになる。",
      "イ": "PCとDBサーバ間の通信データを暗号化するとともに、利用者を認証することができるようになる。",
      "ウ": "PCとWeb サーバ間の通信データを暗号化するとともに、正当なDBサーバであるかを検証することができるようになる。",
      "エ": "PCとWeb サーバ間の通信データを暗号化するとともに、利用者を認証することができるようになる。"
    },
    "answer": "エ",
    "explanation": "公開Webサーバと利用者PCの間にTLSを設定すると、その通信区間で個人情報を暗号化できます。利用者認証にはクライアント証明書を用いる相互認証が可能です。WebサーバからDBサーバまでは別の区間です。",
    "choiceExplanations": {
      "ア": "利用者PCはWebサーバに接続するので、PCとDBサーバ間を直接暗号化したり、DBサーバを認証したりする仕組みではありません。",
      "イ": "クライアント証明書によって利用者を認証できますが、暗号化される区間はPCとWebサーバとの間です。",
      "ウ": "PCとWebサーバの通信は暗号化されますが、クライアント証明書が証明するのは利用者側の身元です。背後のDBサーバを検証するものではありません。",
      "エ": "PCとWebサーバとの間で通信を暗号化し、Webサーバがクライアント証明書で利用者を認証できます。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "explanationCoverage": "full",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "st-2018a-am1-q13",
    "exam": "st",
    "session": "am1",
    "year": 2018,
    "season": "autumn",
    "qNumber": 13,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [],
    "difficulty": 3,
    "question": "クロスサイトスクリプティング対策に該当するものはどれか。",
    "choices": {
      "ア": "Web サーバで SNMP エージェントを常時稼働させることによって、攻撃を検知する。",
      "イ": "Web サーバのOSにセキュリティパッチを適用する。",
      "ウ": "Web ページに入力されたデータの出力データが、HTML タグとして解釈されないように処理する。",
      "エ": "許容量を超えた大きさのデータをWebページに入力することを禁止する。"
    },
    "answer": "ウ",
    "explanation": "出力する値がHTMLの構造として解釈されないよう、挿入先に合ったエスケープを行います。例えばHTML本文に表示する入力値の半角の小なり記号を文字参照に変換すると、タグの始まりとして扱われません。",
    "choiceExplanations": {
      "ア": "SNMPによる監視で機器やサーバの状態を確認できますが、ブラウザが利用者の入力をHTMLとして解釈するのは防げません。",
      "イ": "OSの更新は既知の脆弱性対策ですが、Webアプリケーションが入力をHTMLへ安全に埋め込む処理までは補いません。",
      "ウ": "出力データをタグとして解釈されない形に変換するので、ブラウザで意図しないスクリプトが動くことを防げます。",
      "エ": "短い入力にもタグやスクリプトに解釈される文字列を含められます。入力長の制限だけでは対処できません。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "explanationCoverage": "full",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "st-2018a-am1-q14",
    "exam": "st",
    "session": "am1",
    "year": 2018,
    "season": "autumn",
    "qNumber": 14,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [],
    "difficulty": 3,
    "question": "ブルートフォース攻撃に該当するものはどれか。",
    "choices": {
      "ア": "Web ブラウザと Web サーバの間の通信で、認証が成功してセッションが開始されているときに、Cookieなどのセッション情報を盗む。",
      "イ": "コンピュータへのキー入力を全て記録して外部に送信する。",
      "ウ": "使用可能な文字のあらゆる組合せをそれぞれパスワードとして、繰り返しログインを試みる。",
      "エ": "正当な利用者のログインシーケンスを盗聴者が記録してサーバに送信する。"
    },
    "answer": "ウ",
    "explanation": "ブルートフォースは、候補になる文字の組合せを総当たりする手法です。よく使われる単語に絞ったり、既知の認証情報を再利用したりする方法と区別します。",
    "choiceExplanations": {
      "ア": "既に成立しているセッションの情報を奪うセッションハイジャックの説明です。パスワード候補を総当たりする方法ではありません。",
      "イ": "キー入力の記録はキーロガーによる情報収集です。入力からパスワードを窃取する仕組みで、候補を順に試すわけではありません。",
      "ウ": "使える文字の組合せを一つずつパスワードとして試すので、総当たりに該当します。",
      "エ": "以前の通信内容を再送するリプレイ攻撃の説明です。新しいパスワード候補を多数試す方法ではありません。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "explanationCoverage": "full",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "st-2018a-am1-q15",
    "exam": "st",
    "session": "am1",
    "year": 2018,
    "season": "autumn",
    "qNumber": 15,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [],
    "difficulty": 3,
    "question": "脆弱性検査手法の一つであるファジングはどれか。",
    "choices": {
      "ア": "既知の脆弱性に対するシステムの対応状況に注目し、システムに導入されているソフトウェアのバージョン及びパッチの適用状況の検査を行う。",
      "イ": "ソフトウェアのデータの入出力に注目し、問題を引き起こしそうなデータを大量に多様なパターンで入力して挙動を観察し、脆弱性を見つける。",
      "ウ": "ベンダや情報セキュリティ関連機関が提供するセキュリティアドバイザリなどの最新のセキュリティ情報に注目し、ソフトウェアの脆弱性の検査を行う。",
      "エ": "ホワイトボックス検査の一つであり、ソフトウェアの内部構造に注目し、ソースコードの構文をチェックすることによって脆弱性を見つける。"
    },
    "answer": "イ",
    "explanation": "ファジングは、さまざまなテスト入力に対するソフトウェアの挙動を観察する動的検査です。異常終了や想定外の応答を手掛かりに、入力処理の不備を発見します。",
    "choiceExplanations": {
      "ア": "導入済み製品のバージョンや修正プログラムの状態を検査するのは、既知の脆弱性に対する構成の点検です。",
      "イ": "データの種類を変えながら実際に入力し、そのときのソフトウェアの挙動を観察しているので、ファジングに該当します。",
      "ウ": "公開アドバイザリを参照して問題を確認する方法です。対象の入出力を変えて挙動を試す方法ではありません。",
      "エ": "ソースコードを動かさずに調べるのは静的解析です。ファジングではソフトウェアを動かし、入力への反応を確認します。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "explanationCoverage": "full",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "st-2018a-am1-q16",
    "exam": "st",
    "session": "am1",
    "year": 2018,
    "season": "autumn",
    "qNumber": 16,
    "type": "multiple-choice",
    "category": "開発技術",
    "topicTags": [],
    "difficulty": 3,
    "question": "安全性と信頼性について、次の方針でプログラム設計を行う場合、その方針を表す用語はどれか。\n〔方針〕\n不特定多数の人が使用するプログラムには、自分だけが使用するプログラムに比べて、より多く、データチェックの機能を組み込む。プログラムが処理できるデータの前提条件を文書に書いておくだけでなく、プログラムについても前提条件を満たしていないデータが入力されたときは、エラーメッセージを表示して再入力を促すようなものとする。",
    "choices": {
      "ア": "フールプルーフ",
      "イ": "フェールセーフ",
      "ウ": "フェールソフト",
      "エ": "フォールトトレランス"
    },
    "answer": "ア",
    "explanation": "フールプルーフは入力間違いなどの人のミスが障害に発展しないようにする考え方です。設問では処理開始前に入力を検査し、要件に合わない入力を受け付けません。",
    "choiceExplanations": {
      "ア": "条件外のデータを受け付けない仕組みで、人の入力ミスによる誤動作を防いでいます。",
      "イ": "フェールセーフは、機器やシステムが故障した場合に安全側の状態へ移行させる考え方です。この設問の対象は故障ではなく誤入力です。",
      "ウ": "フェールソフトは、故障が起きたときに機能や性能を落としても動作を続ける考え方です。入力を検査してやり直させる仕組みとは異なります。",
      "エ": "フォールトトレランスは、故障が生じても冗長化などで必要な機能を提供し続ける考え方です。設問のチェックは誤操作対策です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "explanationCoverage": "full",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "st-2018a-am1-q17",
    "exam": "st",
    "session": "am1",
    "year": 2018,
    "season": "autumn",
    "qNumber": 17,
    "type": "multiple-choice",
    "category": "開発技術",
    "topicTags": [],
    "difficulty": 3,
    "question": "アジャイル開発で“イテレーション”を行う目的のうち、適切なものはどれか。",
    "choices": {
      "ア": "ソフトウェアに存在する顧客の要求との不一致を短いサイクルで解消したり、要求の変化に柔軟に対応したりする。",
      "イ": "タスクの実施状況を可視化して、いつでも確認できるようにする。",
      "ウ": "ペアプログラミングのドライバとナビゲータを固定化させない。",
      "エ": "毎日決めた時刻にチームメンバが集まって開発の状況を共有し、問題が拡大したり、状況が悪化したりするのを避ける。"
    },
    "answer": "ア",
    "explanation": "イテレーションでは、短い期間で設計・実装・評価を繰り返します。顧客からの評価で要求との差に早く気付き、次のサイクルで優先順位や実装を修正できます。",
    "choiceExplanations": {
      "ア": "短い間隔で顧客からフィードバックを得られるので、要求の変化や理解のずれに対応しやすくなります。",
      "イ": "作業状況を可視化するのはタスクボードなどの役割です。イテレーションの定義は一定期間内の作業サイクルの反復です。",
      "ウ": "ドライバとナビゲータの交代はペアプログラミングの進め方です。イテレーションで達成しようとする目的ではありません。",
      "エ": "毎日の短時間の集まりはデイリースタンドアップなどに当たります。一回の開発サイクルで成果を確認するイテレーションとは役割が異なります。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "explanationCoverage": "full",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "st-2018a-am1-q18",
    "exam": "st",
    "session": "am1",
    "year": 2018,
    "season": "autumn",
    "qNumber": 18,
    "type": "multiple-choice",
    "category": "プロジェクトマネジメント",
    "topicTags": [],
    "difficulty": 3,
    "question": "システム開発の進捗管理などに用いられるトレンドチャートの説明はどれか。",
    "choices": {
      "ア": "作業に関与する人と責任をマトリックスで示したもの",
      "イ": "作業日程の計画と実績を対比できるように帯状に示したもの",
      "ウ": "作業の進捗状況と予算の消費状況を関連付けて折れ線で示したもの",
      "エ": "作業の順序や相互関係をネットワーク図で示したもの"
    },
    "answer": "ウ",
    "explanation": "トレンドチャートでは、進捗と費用消化の推移を折れ線で関連付けて示します。予定に対して作業や費用がどのように推移しているかを確認できます。",
    "choiceExplanations": {
      "ア": "人と責任の対応を示すのは責任分担表です。指標の時間的な変化は示していません。",
      "イ": "作業予定や実績を帯の長さ・位置で示す方法はガントチャートです。",
      "ウ": "進捗と予算消費を折れ線で関連付けると、消費に見合った進捗になっているかを時系列で追えます。",
      "エ": "工程間の依存関係や順序を示すのはアローダイアグラムなどのネットワーク図です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "explanationCoverage": "full",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "st-2018a-am1-q19",
    "exam": "st",
    "session": "am1",
    "year": 2018,
    "season": "autumn",
    "qNumber": 19,
    "type": "multiple-choice",
    "category": "開発技術",
    "topicTags": [],
    "difficulty": 3,
    "question": "ソフトウェアの機能量に着目して開発規模を見積もるファンクションポイント法で、調整前 FPを求めるために必要となる情報はどれか。",
    "choices": {
      "ア": "開発者数",
      "イ": "画面数",
      "ウ": "プログラムステップ数",
      "エ": "利用者数"
    },
    "answer": "イ",
    "explanation": "ファンクションポイント法は利用者から見える機能を数えます。画面で情報を入力・照会する機能などを数えるため、提示された候補では画面数が調整前FPを求める手掛かりになります。",
    "choiceExplanations": {
      "ア": "参加する開発者が多くても、実装する機能が増えるとは限りません。人数は調整前の機能量を直接表しません。",
      "イ": "画面は利用者が行う入力や照会、表示出力を洗い出す手掛かりです。これらは調整前FPで数える機能に関係します。",
      "ウ": "プログラムのステップ数は実装言語や記述方法に依存します。FPでは実装前でも把握できる利用者から見た機能を数えます。",
      "エ": "利用者が何人であっても、提供する機能が同じなら調整前FPは変わりません。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "explanationCoverage": "full",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "st-2018a-am1-q20",
    "exam": "st",
    "session": "am1",
    "year": 2018,
    "season": "autumn",
    "qNumber": 20,
    "type": "multiple-choice",
    "category": "サービスマネジメント",
    "topicTags": [],
    "difficulty": 3,
    "question": "図は、ITIL 2011 editionのサービスライフサイクルの各段階の説明と流れである。a〜dの段階名の適切な組合せはどれか。",
    "choices": {
      "ア": "a：サービスストラテジ、b：サービスオペレーション、c：サービストランジション、d：サービスデザイン",
      "イ": "a：サービスストラテジ、b：サービスデザイン、c：サービストランジション、d：サービスオペレーション",
      "ウ": "a：サービスデザイン、b：サービスストラテジ、c：サービストランジション、d：サービスオペレーション",
      "エ": "a：サービスデザイン、b：サービストランジション、c：サービスストラテジ、d：サービスオペレーション"
    },
    "answer": "イ",
    "explanation": "図のaは提供サービスの方針を決めるストラテジ、bは設計を行うデザイン、cは検証・移行を行うトランジション、dは提供開始後の運用を担うオペレーションです。",
    "choiceExplanations": {
      "ア": "bでは要件を取り入れてサービスや管理ツールを作り出すので、サービスデザインです。dでの稼働中の提供や支援がサービスオペレーションです。",
      "イ": "aで方針を立て、bでサービスを設計し、cで検証と本番への移行を行い、dで稼働中のサービスを提供する、という順序が図と一致します。",
      "ウ": "aとbの対応が逆です。サービスの設計より先に、提供する価値や事業方針を含む戦略を決めます。",
      "エ": "aはストラテジであり、bはデザインです。cはテストや本番環境への展開を行うため、トランジションに当たります。"
    },
    "hasImage": true,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "imageUrls": [
      "/questions/ipa-20261119/sc-2018a-am1-q20.png"
    ],
    "explanationCoverage": "full",
    "lastUpdated": "2026-12-14",
    "sharedFigureSourceId": "sc-2018a-am1-q20"
  },
  {
    "id": "st-2018a-am1-q21",
    "exam": "st",
    "session": "am1",
    "year": 2018,
    "season": "autumn",
    "qNumber": 21,
    "type": "multiple-choice",
    "category": "企業と法務",
    "topicTags": [],
    "difficulty": 3,
    "question": "システム監査における、サンプリング(試査)に関する用語の説明のうち、適切なものはどれか。",
    "choices": {
      "ア": "許容逸脱率とは、受け入れることができる所定の内部統制からの逸脱率であり、監査人がサンプルの件数を決めるときに用いられる指標である。",
      "イ": "サンプリングリスクとは、固有リスクと統制リスクを掛け合わせた結果である。",
      "ウ": "統計的サンプリングとは、特定の種類の例外取引を全て抽出する方法である。",
      "エ": "母集団とは、評価対象から結論を導き出すのに必要なデータ全体のうち、リスクが高いデータの集合である。"
    },
    "answer": "ア",
    "explanation": "許容逸脱率は、統制の手順から外れた記録が何割までなら許容できるかという上限です。この上限と求める保証の程度などを基に、監査で調べる標本の件数を決めます。",
    "choiceExplanations": {
      "ア": "許容逸脱率が小さいほど少数の逸脱も見落とせないため、必要なサンプル数を見積もる際に使います。",
      "イ": "サンプリングリスクは、一部を調べた結論が母集団全体を調べた場合の結論と異なるリスクです。固有リスクと統制リスクの積ではありません。",
      "ウ": "統計的サンプリングでは無作為抽出や確率論で結果を評価します。特定種類の取引を全件抽出することとは異なります。",
      "エ": "母集団は抽出元となる評価対象全体です。高リスクのものだけを取り出した集合に限定されません。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "explanationCoverage": "full",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "st-2018a-am1-q22",
    "exam": "st",
    "session": "am1",
    "year": 2018,
    "season": "autumn",
    "qNumber": 22,
    "type": "multiple-choice",
    "category": "企業と法務",
    "topicTags": [],
    "difficulty": 3,
    "question": "情報システムの可監査性を説明したものはどれか。",
    "choices": {
      "ア": "コントロールの有効性を監査できるように、情報システムが設計・運用されていること",
      "イ": "システム監査人が、監査の目的に合致した有効な手続を行える能力をもっていること",
      "ウ": "情報システムから入手した監査証拠の十分性と監査報告書の完成度が保たれていること",
      "エ": "情報システム部門の積極的な協力が得られること"
    },
    "answer": "ア",
    "explanation": "可監査性を備えるには、ログや承認記録などから統制の働きを後で確かめられる必要があります。監査人が統制の有効性を評価できるように設計し、運用することを指します。",
    "choiceExplanations": {
      "ア": "統制の有効性を確かめるための証跡などをシステムで確認できるという説明です。",
      "イ": "監査人の知識・技能について述べています。システム側に監査可能な記録や機能が備わっているかとは別の話です。",
      "ウ": "証拠や報告書の質だけでは、システムの統制を追跡・検証できるように設計されているかは判断できません。",
      "エ": "部門の協力は監査を進める助けになりますが、統制を検証できるシステムの性質そのものを指しません。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "explanationCoverage": "full",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "st-2018a-am1-q23",
    "exam": "st",
    "session": "am1",
    "year": 2018,
    "season": "autumn",
    "qNumber": 23,
    "type": "multiple-choice",
    "category": "開発技術",
    "topicTags": [],
    "difficulty": 3,
    "question": "業務プロセスを可視化する手法として UML を採用した場合の活用シーンはどれか。",
    "choices": {
      "ア": "対象をエンティティとその属性及びエンティティ間の関連で捉え、データ中心アプローチの表現によって図に示す。",
      "イ": "データの流れによってプロセスを表現するために、データ送出し、データ受取り、データ格納域、データに施す処理を、データの流れを示す矢印でつないで表現する。",
      "ウ": "複数の観点でプロセスを表現するために、目的に応じたモデル図法を使用し、オブジェクトモデリングのために標準化された記述ルールで表現する。",
      "エ": "プロセスの機能を網羅的に表現するために、一つの要件に対して発生する事象を条件分岐の形式で記述する。"
    },
    "answer": "ウ",
    "explanation": "UMLはシステムや業務を共通の表記で表すための記法です。例えば処理の流れをアクティビティ図、関係者間のやりとりをシーケンス図で表すなど、確認したい観点から図法を選びます。",
    "choiceExplanations": {
      "ア": "データをエンティティ、属性、関連で表すのはE-R図の説明です。UMLを使い分ける特徴を説明していません。",
      "イ": "処理、保管、外部とのやり取りをデータの流れで結ぶ方法はデータフロー図です。",
      "ウ": "UMLはオブジェクト指向の標準的な記述法であり、業務の構造や振る舞いを複数の種類の図で表せます。",
      "エ": "条件分岐による一つの処理の表現に限定されています。UMLには関係者や業務対象の構造、相互作用などを表す図もあります。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "explanationCoverage": "full",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "st-2018a-am1-q24",
    "exam": "st",
    "session": "am1",
    "year": 2018,
    "season": "autumn",
    "qNumber": 24,
    "type": "multiple-choice",
    "category": "経営戦略",
    "topicTags": [],
    "difficulty": 3,
    "question": "IT 投資に対する評価指標の設定に際し、バランススコアカードの手法を用いて KPI を設定する場合に、内部ビジネスプロセスの視点に立ったKPIの例はどれか。",
    "choices": {
      "ア": "売上高営業利益率を前年比5%アップとする。",
      "イ": "顧客クレーム件数を1か月当たり20件以内とする。",
      "ウ": "新システムの利用者研修会の受講率を100%とする。",
      "エ": "注文受付から製品出荷までの日数を3日短縮とする。"
    },
    "answer": "エ",
    "explanation": "受注から出荷までの所要日数は、社内の処理や連携が効率よく進むかを測る指標です。この工程の日数を短縮する目標は、内部ビジネスプロセスの視点に当たります。",
    "choiceExplanations": {
      "ア": "売上高営業利益率は利益の達成度を測る財務の視点です。",
      "イ": "顧客の苦情件数は顧客が受け取るサービスの評価に関わり、顧客の視点です。",
      "ウ": "研修の受講率は人材の知識・技能向上に関わるため、学習と成長の視点です。",
      "エ": "受注から出荷までの流れは企業内の業務プロセスです。その所要日数の短縮は業務の改善度を測ります。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "explanationCoverage": "full",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "st-2018a-am1-q25",
    "exam": "st",
    "session": "am1",
    "year": 2018,
    "season": "autumn",
    "qNumber": 25,
    "type": "multiple-choice",
    "category": "システム戦略",
    "topicTags": [],
    "difficulty": 3,
    "question": "ある企業が、AIなどの情報技術を利用した自動応答システムを導入して、コールセンタにおける顧客対応を無人化しようとしている。この企業が、システム化構想の立案プロセスで行うべきことはどれか。",
    "choices": {
      "ア": "AIなどの情報技術の動向を調査し、顧客対応における省力化と品質向上など、競争優位を生み出すための情報技術の利用方法について分析する。",
      "イ": "AIなどを利用した自動応答システムを構築する上でのソフトウェア製品又はシステムの信頼性、効率性など品質に関する要件を定義する。",
      "ウ": "自動応答に必要なシステム機能及び能力などのシステム要件を定義し、システム要件を、AIなどを利用した製品又はサービスなどのシステム要素に割り当てる。",
      "エ": "自動応答を実現するソフトウェア製品又はシステムの要件定義を行い、AIなどを利用した実現方式やインタフェース設計を行う。"
    },
    "answer": "ア",
    "explanation": "システム化構想では、事業上の課題にどの技術をどう使えば競争上の効果を得られるかを検討します。この段階では、AIの動向と省力化・応対品質の向上に使える方法を分析します。",
    "choiceExplanations": {
      "ア": "技術の動向と、顧客対応で競争上の効果を得られる利用方法を比較するので、構想の立案に当たります。",
      "イ": "信頼性や効率性などの具体的な品質要件を決めるのは、システムの要件を定める段階です。",
      "ウ": "必要な機能・能力を定義し、それを構成要素へ割り当てるのは、構想以降の要件定義や方式設計に当たります。",
      "エ": "ソフトウェアの要件、実現方式、インタフェースを具体化するのは、構想を決めたあとの作業です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "explanationCoverage": "full",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "st-2018a-am1-q26",
    "exam": "st",
    "session": "am1",
    "year": 2018,
    "season": "autumn",
    "qNumber": 26,
    "type": "multiple-choice",
    "category": "基礎理論",
    "topicTags": [],
    "difficulty": 3,
    "question": "観測データを類似性によって集団や群に分類し、その特徴となる要因を分析する手法はどれか。",
    "choices": {
      "ア": "クラスタ分析法",
      "イ": "指数平滑法",
      "ウ": "デルファイ法",
      "エ": "モンテカルロ法"
    },
    "answer": "ア",
    "explanation": "クラスタ分析では、観測値の距離などを定義して似たデータを同じ群にまとめます。できた群の特徴を比較すると、観測対象の構造を調べられます。",
    "choiceExplanations": {
      "ア": "観測データ同士の類似性から、各データが属する群を求めるので、設問の説明と一致します。",
      "イ": "指数平滑法は直近の観測値をより重く扱い、時系列を予測する方法です。観測対象を類似性で群に分けません。",
      "ウ": "デルファイ法は専門家への反復調査で意見を収束させる手法です。観測データ間の距離で分類するわけではありません。",
      "エ": "モンテカルロ法は乱数による試行を重ねて量や確率を推定します。分類対象の類似性を用いる手法ではありません。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "explanationCoverage": "full",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "st-2018a-am1-q27",
    "exam": "st",
    "session": "am1",
    "year": 2018,
    "season": "autumn",
    "qNumber": 27,
    "type": "multiple-choice",
    "category": "システム戦略",
    "topicTags": [],
    "difficulty": 3,
    "question": "IoT がもたらす効果を“監視”、“制御”、“最適化”、“自律化”の4段階に分類すると、IoT によって工場の機械の監視や制御などを行っているシステムにおいて、“自律化”の段階に達している例はどれか。",
    "choices": {
      "ア": "機械に対して、保守員が遠隔地の保守センタからインターネットを経由して、機器の電源のオン・オフなどの操作命令を送信する。",
      "イ": "機械の温度や振動データをセンサで集めて、インターネットを経由してクラウドシステム上のサーバに蓄積する。",
      "ウ": "クラウドサービスを介して、機械同士が互いの状態を常時監視・分析し、人手を介すことなく目標に合わせた協調動作を自動で行う。",
      "エ": "クラウドシステム上に常時収集されている機械の稼働情報を基に、機械の故障検知時に、保守員が故障部位を分析して特定する。"
    },
    "answer": "ウ",
    "explanation": "自律化では、状態を見てどの動作を取るかの判断までシステムが行います。各機械が互いの状態を分析し、目標に合わせて人の指示なしに協調動作する例が該当します。",
    "choiceExplanations": {
      "ア": "離れた場所から操作できても、指示を決めて出しているのは保守員です。これは遠隔制御の例です。",
      "イ": "センサーで測った値を収集・蓄積している段階であり、機械が自ら判断して動作する記述がありません。",
      "ウ": "機械同士が状態を分析し、自ら目標に合う動作を決めて協調するので、自律化の要件を満たします。",
      "エ": "故障時の分析と特定を保守員が行っています。監視データを使っていても、機械自身が判断を完結する例ではありません。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "explanationCoverage": "full",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "st-2018a-am1-q28",
    "exam": "st",
    "session": "am1",
    "year": 2018,
    "season": "autumn",
    "qNumber": 28,
    "type": "multiple-choice",
    "category": "経営戦略",
    "topicTags": [],
    "difficulty": 3,
    "question": "ある期間の生産計画において、表の部品表で表される製品Aの需要量が10個であるとき、部品Dの正味所要量は何個か。ここで、ユニットBの在庫残が5個、部品Dの在庫残が25個あり、他の在庫残、仕掛残、注文残、引当残などはないものとする。",
    "choices": {
      "ア": "80",
      "イ": "90",
      "ウ": "95",
      "エ": "105"
    },
    "answer": "イ",
    "explanation": "Aの10個に対してBが40個、Cが10個必要です。Bは在庫5個を使うので、Dは新規B用の35×3個とC用の10×1個で計115個です。Dの在庫25個を差し引き、90個を調達します。",
    "choiceExplanations": {
      "ア": "Bを新たに作るための105個だけからDの在庫25個を引くと80個になります。Cを作るためのDも10個必要です。",
      "イ": "Bの不足35個とCの不足10個に使用するDは115個です。Dの在庫25個を差し引くと90個になります。",
      "ウ": "Dを使うのは新たに製造するBとCです。Bの5個の在庫を先に引き、部品Dの段階で在庫25個を差し引くと90個になります。",
      "エ": "Bの在庫を無視すると、Dが40×3＋10×1−25＝105個必要になります。在庫から出すBの分だけ、Dの新規所要量を15個減らせます。"
    },
    "hasImage": true,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "imageUrls": [
      "/questions/ipa-20261119/sc-2018a-am1-q28.png"
    ],
    "isCalculation": true,
    "explanationCoverage": "full",
    "lastUpdated": "2026-12-14",
    "sharedFigureSourceId": "sc-2018a-am1-q28"
  },
  {
    "id": "st-2018a-am1-q29",
    "exam": "st",
    "session": "am1",
    "year": 2018,
    "season": "autumn",
    "qNumber": 29,
    "type": "multiple-choice",
    "category": "経営戦略",
    "topicTags": [],
    "difficulty": 3,
    "question": "売上高が7,000万円のとき、200万円の損失、売上高が9,000万円のとき、600万円の利益と予想された。売上高が8,000万円のときの変動費は何万円か。ここで、売上高が変わっても変動費率は変わらないものとする。",
    "choices": {
      "ア": "3,200",
      "イ": "4,000",
      "ウ": "4,800",
      "エ": "5,600"
    },
    "answer": "ウ",
    "explanation": "売上高が7,000万円から9,000万円へ増える間に、利益は−200万円から600万円に増えます。限界利益率は増分の800÷2,000＝40％なので変動費率は60％、求める変動費は8,000×0.60＝4,800万円です。",
    "choiceExplanations": {
      "ア": "3,200万円は売上高8,000万円に限界利益率40％を掛けた限界利益です。変動費は残りの60％に当たります。",
      "イ": "変動費4,000万円なら変動費率は50％です。その場合は売上高2,000万円の増加に対し、利益が1,000万円増えるはずです。",
      "ウ": "2,000万円の増収が800万円の増益を生むので、限界利益率は40％です。変動費は売上の60％で4,800万円になります。",
      "エ": "5,600万円は変動費率70％に相当します。その場合の増益幅は2,000×0.3＝600万円となり、設問の800万円と合いません。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "isCalculation": true,
    "explanationCoverage": "full",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "st-2018a-am1-q30",
    "exam": "st",
    "session": "am1",
    "year": 2018,
    "season": "autumn",
    "qNumber": 30,
    "type": "multiple-choice",
    "category": "企業と法務",
    "topicTags": [],
    "difficulty": 3,
    "question": "ユーザから請け負うソフトウェア開発を下請業者に委託する場合、下請代金支払遅延等防止法で禁止されている行為はどれか。",
    "choices": {
      "ア": "交通費などの経費については金額を明記せず、実費負担とする旨を発注書面に記載する。",
      "イ": "下請業者に委託する業務内容は決まっているが、ユーザとの契約代金が未定なので、下請代金の取決めはユーザとの契約決定後とする。",
      "ウ": "発注書面を交付する代わりに、下請業者の承諾を得て、必要な事項を記載した電子メールで発注を行う。",
      "エ": "ユーザの事情で下請予定の業務内容の一部が未定なので、その部分及び下請代金は別途取り決める。"
    },
    "answer": "イ",
    "explanation": "出題当時の下請法では、委託時に下請代金額などを示す書面の交付が原則です。この選択肢では委託する業務が確定しているのに、顧客との契約額が未定という理由だけで下請代金の取決めを後回しにしています。",
    "choiceExplanations": {
      "ア": "交通費の実額を発注時に確定できなくても、実費を負担すると書面で示せば、この選択肢のような取決めが直ちに禁止行為にはなりません。",
      "イ": "委託する業務内容が決まっているので、発注者が顧客と契約するまで下請代金を未定にしておく正当な理由にはなりません。",
      "ウ": "下請業者の承諾を得て法定事項を電磁的方法で提供することは、書面交付に代わる方法として認められます。",
      "エ": "発注時に業務内容の一部を確定できない正当な理由がある場合、未定部分は確定後に書面で補充できます。決まった事項は先に明示します。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "explanationCoverage": "full",
    "lastUpdated": "2026-12-14"
  }
];
