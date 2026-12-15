// IPA公式問題冊子・解答例（2015年度秋期 高度試験共通 午前I）
import type { Question } from "@/lib/questions/types";

export const NW_QUESTIONS_2015_AUTUMN_AM1: Question[] = [
  {
    "id": "nw-2015a-am1-q1",
    "exam": "nw",
    "session": "am1",
    "year": 2015,
    "season": "autumn",
    "qNumber": 1,
    "type": "multiple-choice",
    "category": "基礎理論",
    "topicTags": [
      "集合演算"
    ],
    "difficulty": 3,
    "question": "集合A、B、Cに対して、A∪B∪Cの補集合が空集合であるとき、包含関係として適切なものはどれか。ここで、∪は和集合、∩は積集合、¬Xは集合Xの補集合を表す。また、X⊆YはXがYの部分集合であることを表す。",
    "choices": {
      "ア": "(A∩B)⊆C",
      "イ": "(A∩¬B)⊆C",
      "ウ": "(¬A∩B)⊆C",
      "エ": "(¬A∩¬B)⊆C"
    },
    "answer": "エ",
    "explanation": "正答はエです。(A∪B∪C)の補集合が空集合であることは、全体集合のどの要素もA、B、Cの少なくとも一つに属するという意味です。そこでAにもBにも属さない要素を考えると、その要素は必ずCに属さなければなりません。したがって~A∩~B⊆Cが成り立ちます。ド・モルガンの法則を使えば、条件を~A∩~B∩~C=∅と書き換えても同じ結論になります。A又はBに属する要素については、それだけで条件を満たせるのでCへの所属は保証されず、ア・イ・ウは導けません。",
    "choiceExplanations": {
      "ア": "誤りです。ＡとＢの共通部分がＣに含まれるとは限らず、Ｃの外にある要素を含んでも条件を満たします。",
      "イ": "誤りです。Ａだけに属する部分までＣに含まれるとは限らず、和集合が全体という条件からは導けません。",
      "ウ": "誤りです。Ｂだけに属する部分までＣに含まれるとは限らず、Ａ、Ｂの外側だけがＣに必要です。",
      "エ": "正しいです。ＡとＢの両方の外側にある要素をＣが覆わなければ、三集合の和が全体になりません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2015a-am1-q2",
    "exam": "nw",
    "session": "am1",
    "year": 2015,
    "season": "autumn",
    "qNumber": 2,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [
      "行列パリティ"
    ],
    "difficulty": 3,
    "question": "次の表のように16ビットのデータを4×4の正方形状に並べ、行と列にパリティビットを付加することによって何ビットまでの誤りを訂正できるか。表の右端列と最下行がパリティビットを表す。\n\n| データ1列目 | データ2列目 | データ3列目 | データ4列目 | 行のパリティビット |\n|---|---|---|---|---|\n| 1 | 0 | 0 | 0 | 1 |\n| 0 | 1 | 1 | 0 | 0 |\n| 0 | 0 | 1 | 0 | 1 |\n| 1 | 1 | 0 | 1 | 1 |\n| 0 | 0 | 0 | 1 |  |",
    "choices": {
      "ア": "1",
      "イ": "2",
      "ウ": "3",
      "エ": "4"
    },
    "answer": "ア",
    "explanation": "行と列ごとに1の個数の偶奇を調べます。データが1ビット反転すると、対応する行と列が一つずつ異常になるので、その交点を反転すれば元に戻ります。パリティビット自体が1ビット反転した場合は、行か列の片方だけに異常が出ます。2ビットでは、同じ長方形のどちらの対角線上を反転させても異常な行と列が同じになり、位置を特定できません。",
    "choiceExplanations": {
      "ア": "正しいです。データ部分の1ビットが反転した場合は、パリティが合わない行と列が一つずつ見つかり、その交点のビットを反転すれば元に戻ります。パリティビット自体が反転した場合は、行か列の片方だけでパリティが合わなくなるので、その行または列のパリティビットを反転します。",
      "イ": "誤りです。2ビットの訂正を考えます。2行2列の四隅のうち、どちらの対角線上の2か所が反転しても同じ行と列が異常になるので、場所を決められません。",
      "ウ": "誤りです。3ビットの訂正を考えます。長方形の四隅のうち3か所が反転すると、残る1か所だけが反転した場合と検査結果が同じになります。",
      "エ": "誤りです。4ビットの訂正を考えます。長方形の四隅が反転すると、関係する行と列でそれぞれ2個ずつ変わり、偶数か奇数かの判定が変わりません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2015a-am1-q3",
    "exam": "nw",
    "session": "am1",
    "year": 2015,
    "season": "autumn",
    "qNumber": 3,
    "type": "multiple-choice",
    "category": "基礎理論",
    "topicTags": [
      "ハッシュ表"
    ],
    "difficulty": 3,
    "question": "キーが小文字のアルファベット1文字(a, b, ..., zのいずれか)であるデータを、大きさが 10 のハッシュ表に格納する。ハッシュ関数として、アルファベットのASCII コードを10進表記法で表したときの1の位の数を用いることにする。衝突が起こるキーの組合せはどれか。ASCII コードでは、昇順に連続した 2進数が、アルファベット順にコードとして割り当てられている。",
    "choices": {
      "ア": "aとi",
      "イ": "bとr",
      "ウ": "cとl",
      "エ": "dとx"
    },
    "answer": "エ",
    "explanation": "ASCIIコードは文字に割り当てた番号です。aからzまではアルファベット順に1ずつ増えます。このハッシュ表は、その番号の1の位が示す場所にデータを入れます。番号の差が10の倍数なら1の位が等しく、同じ場所に入ろうとして衝突します。dとxは20文字分離れているので、場所が一致します。",
    "choiceExplanations": {
      "ア": "aの番号は97、iの番号は105です。差が8で、1の位も7と5に分かれるため、記録する場所は同じになりません。",
      "イ": "bの番号は98、rは114です。差は16で、1の位は8と4です。別々の場所を使うので、この組合せでは衝突しません。",
      "ウ": "cの番号は99、小文字のlの番号は108です。差は9で、1の位が9と8になるため、同じ場所には入りません。",
      "エ": "dの番号は100、xの番号は120です。差20は10の倍数で、1の位がどちらも0なので、同じ場所に割り当てられます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "isCalculation": true
  },
  {
    "id": "nw-2015a-am1-q4",
    "exam": "nw",
    "session": "am1",
    "year": 2015,
    "season": "autumn",
    "qNumber": 4,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [
      "並列処理"
    ],
    "difficulty": 3,
    "question": "複数のデータに対して 1 個の命令で同一の操作を同時並列に行う方式で、マルチメディアデータなどを扱う CPUに採用されているものはどれか。",
    "choices": {
      "ア": "MIMD",
      "イ": "MISD",
      "ウ": "SIMD",
      "エ": "SISD"
    },
    "answer": "ウ",
    "explanation": "複数のデータに対して1個の命令で同一の操作を同時並列に行う方式は、SIMD（Single Instruction Multiple Data）と呼ばれます。これは、画像処理や音声処理などのマルチメディアデータ処理の高速化に広く利用されています。",
    "choiceExplanations": {
      "ア": "誤りです。ＭＩＭＤは複数命令で複数データを処理する方式で、１個の命令という条件と異なります。",
      "イ": "誤りです。ＭＩＳＤは複数命令と単一データの組合せで、単一命令と複数データの組合せとは逆です。",
      "ウ": "正しいです。ＳＩＭＤは単一の命令で複数データに同じ演算を行い、画像などの並列処理に向いています。",
      "エ": "誤りです。ＳＩＳＤは一つの命令列で一つのデータ列を処理する分類で、複数データの並列演算ではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2015a-am1-q5",
    "exam": "nw",
    "session": "am1",
    "year": 2015,
    "season": "autumn",
    "qNumber": 5,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [
      "システムの可用性"
    ],
    "difficulty": 3,
    "question": "クラスタリングシステムで、ノード障害が発生したときに信頼性を向上させる機能のうち、適切なものはどれか。",
    "choices": {
      "ア": "アプリケーションを代替ノードに転送して実行するためのホットプラグ機能が働く。",
      "イ": "アプリケーションを再び動かすために、代替ノードを再起動する機能が働く。",
      "ウ": "障害ノードを排除して代替ノードでアプリケーションを実行させるフェールオーバ機能が働く。",
      "エ": "ノード間の通信が途切れるので、クラスタの再構成を行うフェールバック機能が働く。"
    },
    "answer": "ウ",
    "explanation": "クラスタリングシステムにおいて、稼働中のノードに障害が発生した際、その処理を自動的に待機系の代替ノードに引き継ぎ、サービスを継続させる機能をフェールオーバと呼びます。これにより、システムの信頼性（可用性）が向上します。",
    "choiceExplanations": {
      "ア": "誤りです。ホットプラグは電源を入れたまま部品を接続、交換する機能で、アプリケーションの引継ぎではありません。",
      "イ": "誤りです。代替ノードの再起動だけでは処理の引継ぎを表さず、障害時に業務を継続する機能の説明として不十分です。",
      "ウ": "正しいです。故障ノードから正常な代替ノードへ処理を切り替えるフェールオーバで、サービス停止を抑えます。",
      "エ": "誤りです。フェールバックは復旧した元のノードへ処理を戻すことであり、障害発生直後の切替えではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2015a-am1-q6",
    "exam": "nw",
    "session": "am1",
    "year": 2015,
    "season": "autumn",
    "qNumber": 6,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [
      "デマンドページング"
    ],
    "difficulty": 3,
    "question": "デマンドページング方式による仮想記憶の利点はどれか。",
    "choices": {
      "ア": "実際にアクセスが行われたときにだけ主記憶にロードするので、無駄なページをロードしなくて済む。",
      "イ": "主記憶に対する仮想記憶の容量比を大きくするほど、ページフォールトの発生頻度を低くできる。",
      "ウ": "プロセスが必要とするページを前もって主記憶にロードするので、補助記憶へのアクセスによる遅れを避けることができる。",
      "エ": "ページフォールトの発生頻度が極端に高くなっても、必要な場合にしかページを読み込まないのでスラッシング状態を回避できる。"
    },
    "answer": "ア",
    "explanation": "デマンドページング方式は、プログラムの実行中に実際に参照されたページだけを主記憶（メインメモリ）にロードする方式です。これにより、プログラムの実行に不必要なページをロードする無駄を省き、主記憶の利用効率を高めることができます。",
    "choiceExplanations": {
      "ア": "正しいです。使われないページを事前に読まず、実際に必要なページだけを主記憶に置ける利点があります。",
      "イ": "誤りです。仮想空間を大きくするだけでは主記憶が増えず、ページフォールトの頻度が下がる保証はありません。",
      "ウ": "誤りです。先に必要ページを読み込むのはプリページングの考え方で、要求時に読むデマンド方式とは違います。",
      "エ": "誤りです。主記憶が不足するとページの出入れが頻発し、デマンド方式であってもスラッシングは発生します。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2015a-am1-q7",
    "exam": "nw",
    "session": "am1",
    "year": 2015,
    "season": "autumn",
    "qNumber": 7,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [
      "分周器"
    ],
    "difficulty": 3,
    "question": "ワンチップマイコンにおける内部クロック発生器のブロック図を示す。15MHzの発振器と,内部のPLL1, PLL2及び分周器の組合せでCPUに 240 MHz, シリアル通信(SIO)に 115 kHz のクロック信号を供給する場合の分周器の値は幾らか。ここで、シリアル通信のクロック精度は±5%以内に収まればよいものとする。",
    "choices": {
      "ア": "1／2⁴",
      "イ": "1／2⁶",
      "ウ": "1／2⁸",
      "エ": "1／2¹⁰"
    },
    "answer": "エ",
    "explanation": "クロック信号は機器が動く間隔を決めます。分周器は信号を決まった比率で遅くします。図では15MHzをPLL1で8倍して120MHzにした所から分かれ、CPU用のPLL2には入りません。120000kHz÷1024は約117.2kHzで、115kHzの±5％の範囲109.25～120.75kHzに入ります。",
    "choiceExplanations": {
      "ア": "2⁴は16です。分周器に入る120000kHzを16で割ると7500kHzになり、115kHzより大きすぎます。",
      "イ": "2⁶は64です。120000kHzを64で割ると1875kHzで、許容範囲の上限120.75kHzを超えます。",
      "ウ": "2⁸は256です。120000kHz÷256は約468.8kHzで、通信に必要な115kHzより大きくなります。",
      "エ": "2¹⁰は1024です。120000kHz÷1024は約117.2kHzで、115kHzより約1.9％高く、5％以内です。"
    },
    "explanationCoverage": "full",
    "hasImage": true,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "imageUrls": [
      "/questions/ipa-20261119/sc-2015a-am1-q7.png"
    ],
    "isCalculation": true,
    "imageAltTexts": [
      "発振器（15MHz）をPLL1で8逓倍する。その出力を二つに分け、一方はPLL2で2逓倍してCPUへ240MHzを供給し、もう一方は分周器を経てSIOへ115kHz（±5%）を供給する。"
    ]
  },
  {
    "id": "nw-2015a-am1-q8",
    "exam": "nw",
    "session": "am1",
    "year": 2015,
    "season": "autumn",
    "qNumber": 8,
    "type": "multiple-choice",
    "category": "基礎理論",
    "topicTags": [
      "コード設計"
    ],
    "difficulty": 3,
    "question": "コードの値からデータの対象物が連想できるものはどれか。",
    "choices": {
      "ア": "シーケンスコード",
      "イ": "デシマルコード",
      "ウ": "ニモニックコード",
      "エ": "ブロックコード"
    },
    "answer": "ウ",
    "explanation": "ニモニックコードは、対象物の内容を覚えやすいように英単語や略語などを用いて表現するコードです。例えば、性別を表す「M（男性）」や「F（女性）」のように、コード自体から対象物を連想できる特徴を持ちます。",
    "choiceExplanations": {
      "ア": "誤りです。シーケンスコードは連続した番号を順に付けるもので、番号だけから対象の意味は通常分かりません。",
      "イ": "誤りです。デシマルコードは十進の階層などで分類するもので、名称を連想させる記憶しやすさが主眼ではありません。",
      "ウ": "正しいです。名称や特徴を連想できる文字の並びを使うため、コードと対象との対応を覚えやすくなります。",
      "エ": "誤りです。ブロックコードは分類ごとに番号範囲を割り当てるもので、対象の名称を連想させる方式とは違います。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2015a-am1-q9",
    "exam": "nw",
    "session": "am1",
    "year": 2015,
    "season": "autumn",
    "qNumber": 9,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [
      "メディアの符号化"
    ],
    "difficulty": 3,
    "question": "ディジタルハイビジョン対応のビデオカメラやワンセグの映像圧縮符号化方式として採用されているものはどれか。",
    "choices": {
      "ア": "AC-3",
      "イ": "G.729",
      "ウ": "H.264/AVC",
      "エ": "MPEG-1"
    },
    "answer": "ウ",
    "explanation": "H.264/AVC（Advanced Video Coding）は、高効率な映像圧縮符号化方式であり、ディジタルハイビジョン放送、Blu-ray Disc、ワンセグ、YouTubeなどのインターネット動画配信といった幅広い分野で採用されています。",
    "choiceExplanations": {
      "ア": "誤りです。ＡＣ－３は音声の符号化方式であり、ビデオカメラなどの映像圧縮符号化方式ではありません。",
      "イ": "誤りです。Ｇ．７２９は音声を低ビットレートで符号化する方式で、映像を符号化する方式ではありません。",
      "ウ": "正しいです。Ｈ．２６４／ＡＶＣは映像圧縮の方式で、設問のハイビジョン映像やワンセグの用途に対応します。",
      "エ": "誤りです。ＭＰＥＧ－１も映像を扱いますが、設問が挙げる機器やワンセグでの採用方式とは異なります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2015a-am1-q10",
    "exam": "nw",
    "session": "am1",
    "year": 2015,
    "season": "autumn",
    "qNumber": 10,
    "type": "multiple-choice",
    "category": "データベース",
    "topicTags": [
      "チェックポイント"
    ],
    "difficulty": 3,
    "question": "チェックポイントを取得する DBMS において、図のような時間経過でシステム障害が発生した。前進復帰(ロールフォワード)によって障害回復できるトランザクションだけを全て挙げたものはどれか。",
    "choices": {
      "ア": "T1",
      "イ": "T2とT3",
      "ウ": "T4とT5",
      "エ": "T5"
    },
    "answer": "ウ",
    "explanation": "コミットはデータの変更を確定することです。チェックポイントは、どこまで保存が進んだかを示す印です。障害で失われた確定済みの変更をログからやり直すのがロールフォワードです。図ではチェックポイントより後、障害より前にコミットしたT4とT5が対象です。T4は開始がチェックポイントより前ですが、判断に使うのは確定した時刻です。",
    "choiceExplanations": {
      "ア": "T1はチェックポイントを取る前にコミットしています。ここではその変更は保存済みで、障害の後にログからやり直す対象になりません。",
      "イ": "T2とT3は障害が起きた時点でコミットしていません。途中の変更を戻すことはあっても、確定した変更としてやり直しません。",
      "ウ": "T4とT5は両方とも、チェックポイントを取った後で、障害が起きる前にコミットしました。二つともログから再反映します。",
      "エ": "T5は確かに対象です。T4も確定の時刻はチェックポイントより後なので、T5だけを選ぶとT4が抜けてしまいます。"
    },
    "explanationCoverage": "full",
    "hasImage": true,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "imageUrls": [
      "/questions/ipa-20261119/sc-2015a-am1-q10.png"
    ],
    "imageAltTexts": [
      "時間軸上にチェックポイントと障害発生時点がある。T1はチェックポイント前に開始・コミット。T2はチェックポイント前、T3は後に開始し、共に障害時点で未コミット。T4はチェックポイント前、T5は後に開始し、共にチェックポイント後から障害前までにコミット。"
    ]
  },
  {
    "id": "nw-2015a-am1-q11",
    "exam": "nw",
    "session": "am1",
    "year": 2015,
    "season": "autumn",
    "qNumber": 11,
    "type": "multiple-choice",
    "category": "ネットワーク",
    "topicTags": [
      "ターンアラウンドタイム"
    ],
    "difficulty": 3,
    "question": "図のようなネットワーク構成のシステムにおいて、同じメッセージ長のデータをホストコンピュータとの間で送受信した場合のターンアラウンドタイムは、端末 Aでは100ミリ秒,端末Bでは820ミリ秒であった。上り、下りのメッセージ長は同じ長さで、ホストコンピュータでの処理時間は端末 A,端末 B のどちらから利用しても同じとするとき、端末 A からホストコンピュータへの片道の伝送時間は何ミリ秒か。ここで、ターンアラウンドタイムは、端末がデータを回線に送信し始めてから応答データを受信し終わるまでの時間とし,伝送時間は回線速度だけに依存するものとする。",
    "choices": {
      "ア": "10",
      "イ": "20",
      "ウ": "30",
      "エ": "40"
    },
    "answer": "エ",
    "explanation": "応答を受け取るまでの時間は、行きの伝送、ホストの処理、帰りの伝送の合計です。Aの回線はBの10倍速いので、同じ量を送るBの片道はAの10倍かかります。Aの片道をxミリ秒とすると、BとAの往復時間の差は20x−2x＝18xです。ホストの処理時間は共通で消えるため、18x＝820−100＝720、x＝40です。",
    "choiceExplanations": {
      "ア": "Aの片道が10ミリ秒ならBの片道は100ミリ秒で、往復の差は200−20＝180ミリ秒です。観測された差の720ミリ秒になりません。",
      "イ": "片道20ミリ秒はAの伝送時間としては短すぎます。算出したAの往復80ミリ秒を100から引くと得られる、ホストの処理時間です。",
      "ウ": "片道30ミリ秒ならBは300ミリ秒であり、往復の差は600−60＝540ミリ秒です。問題の差720ミリ秒より小さくなります。",
      "エ": "片道40ミリ秒ならAの往復は80、Bは800ミリ秒です。両方に共通の処理時間20ミリ秒を加えると100と820になります。"
    },
    "explanationCoverage": "full",
    "hasImage": true,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "imageUrls": [
      "/questions/ipa-20261119/sc-2015a-am1-q11.png"
    ],
    "isCalculation": true,
    "imageAltTexts": [
      "ホストコンピュータと端末Aの回線速度は1Gビット／秒、ホストコンピュータと端末Bの回線速度は100Mビット／秒。"
    ]
  },
  {
    "id": "nw-2015a-am1-q12",
    "exam": "nw",
    "session": "am1",
    "year": 2015,
    "season": "autumn",
    "qNumber": 12,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [
      "公開鍵暗号"
    ],
    "difficulty": 3,
    "question": "公開鍵暗号方式の暗号アルゴリズムはどれか。",
    "choices": {
      "ア": "AES",
      "イ": "KCipher-2",
      "ウ": "RSA",
      "エ": "SHA-256"
    },
    "answer": "ウ",
    "explanation": "RSAは、公開鍵暗号方式の代表的なアルゴリズムの一つであり、鍵のペア（公開鍵と秘密鍵）を用いて暗号化と復号を行います。AESやKCipher-2は共通鍵暗号方式、SHA-256はハッシュ関数です。",
    "choiceExplanations": {
      "ア": "誤りです。ＡＥＳは暗号化と復号に共通の秘密鍵を用いる方式で、公開鍵と秘密鍵の対を使う方式ではありません。",
      "イ": "誤りです。ＫＣｉｐｈｅｒ－２は共通鍵のストリーム暗号で、公開鍵暗号のアルゴリズムではありません。",
      "ウ": "正しいです。ＲＳＡは公開鍵と秘密鍵を対で用いる方式で、暗号化やディジタル署名に利用されます。",
      "エ": "誤りです。ＳＨＡ－２５６はデータの要約値を求めるハッシュ関数で、鍵で復号する暗号方式ではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2015a-am1-q13",
    "exam": "nw",
    "session": "am1",
    "year": 2015,
    "season": "autumn",
    "qNumber": 13,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [
      "ゼロデイ攻撃"
    ],
    "difficulty": 3,
    "question": "ゼロデイ攻撃の特徴はどれか。",
    "choices": {
      "ア": "セキュリティパッチが提供される前にパッチが対象とする脆弱性を攻撃する。",
      "イ": "特定の Web サイトに対し、日時を決めて、複数台のPCから同時に攻撃する。",
      "ウ": "特定のターゲットに対し,フィッシングメールを送信して不正サイトへ誘導する。",
      "エ": "不正中継が可能なメールサーバを見つけた後、それを踏み台にチェーンメールを大量に送信する。"
    },
    "answer": "ア",
    "explanation": "ゼロデイ攻撃は、ソフトウェアの脆弱性が発見されてから、それに対応するセキュリティパッチが提供されるまでの間に行われる攻撃です。防御側が対策を講じる前に攻撃が行われるため、非常に危険な攻撃とされています。",
    "choiceExplanations": {
      "ア": "正しいです。利用者が適用できる修正パッチの提供に先行して脆弱性を悪用する点が、ゼロデイの特徴です。",
      "イ": "誤りです。日時を合わせて複数端末から攻撃するのは分散攻撃に関する説明で、修正前の脆弱性という条件がありません。",
      "ウ": "誤りです。偽サイトに誘導して情報を盗むフィッシングの説明であり、パッチ未提供の脆弱性の悪用とは異なります。",
      "エ": "誤りです。メールサーバの不正中継を悪用する迷惑メールの説明で、ゼロデイ攻撃を特徴付ける条件がありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2015a-am1-q14",
    "exam": "nw",
    "session": "am1",
    "year": 2015,
    "season": "autumn",
    "qNumber": 14,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [
      "ブルートフォース攻撃"
    ],
    "difficulty": 3,
    "question": "ブルートフォース攻撃に該当するものはどれか。",
    "choices": {
      "ア": "Web ブラウザと Web サーバの間の通信で、認証が成功してセッションが開始されているときに、Cookieなどのセッション情報を盗む。",
      "イ": "可能性がある文字のあらゆる組合せのパスワードでログインを試みる。",
      "ウ": "コンピュータへのキー入力を全て記録して外部に送信する。",
      "エ": "盗聴者が正当な利用者のログインシーケンスをそのまま記録してサーバに送信する。"
    },
    "answer": "イ",
    "explanation": "ブルートフォース攻撃（総当たり攻撃）は、パスワードや暗号鍵などを解読するために、考えられる全ての文字の組み合わせを試行する攻撃手法です。これにより、正解のパスワードを力ずくで探し出そうとします。",
    "choiceExplanations": {
      "ア": "誤りです。認証済みのセッション情報を盗んで利用するのはセッションハイジャックで、候補の総当たりではありません。",
      "イ": "正しいです。使用可能な文字の組合せを順に試し、正しいパスワードに当たるまでログインを繰り返します。",
      "ウ": "誤りです。キー入力を記録して情報を盗むキーロガーの説明であり、パスワード候補を試す方法ではありません。",
      "エ": "誤りです。取得した認証のやり取りを再送するリプレイ攻撃で、異なる候補を網羅的に試す攻撃ではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2015a-am1-q15",
    "exam": "nw",
    "session": "am1",
    "year": 2015,
    "season": "autumn",
    "qNumber": 15,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [
      "ペネトレーションテスト"
    ],
    "difficulty": 3,
    "question": "ペネトレーションテストの目的はどれか。",
    "choices": {
      "ア": "暗号化で使用している暗号方式と鍵長が,設計仕様と一致することを確認する。",
      "イ": "対象プログラムの入力に対する出力結果が、出力仕様と一致することを確認する。",
      "ウ": "ファイアウォールが単位時間当たりに処理できるセッション数を確認する。",
      "エ": "ファイアウォールや公開サーバに対して侵入できないかどうかを確認する。"
    },
    "answer": "エ",
    "explanation": "ペネトレーションテスト（侵入テスト）は、実際に攻撃者の視点に立ってシステムやネットワークに侵入を試みることで、セキュリティ上の脆弱性や弱点を特定し、その対策の有効性を評価するテストです。これにより、現実の攻撃に対する耐性を検証します。",
    "choiceExplanations": {
      "ア": "誤りです。暗号方式や鍵長が設計どおりかの仕様適合性の確認であり、侵入可能性を試す目的とは異なります。",
      "イ": "誤りです。入力に対する出力が仕様を満たすかを見る機能テストで、外部からの侵入の実証ではありません。",
      "ウ": "誤りです。単位時間の処理能力を測定する性能テストであり、セキュリティ上の侵入可否を確かめるものではありません。",
      "エ": "正しいです。公開サーバなどを対象に攻撃を模した検証を行い、防御を突破して侵入できるかを確認します。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2015a-am1-q16",
    "exam": "nw",
    "session": "am1",
    "year": 2015,
    "season": "autumn",
    "qNumber": 16,
    "type": "multiple-choice",
    "category": "開発技術",
    "topicTags": [
      "DFD"
    ],
    "difficulty": 3,
    "question": "DFDにおけるデータストアの性質として、適切なものはどれか。",
    "choices": {
      "ア": "最終的には、開発されたシステムの物理ファイルとなる。",
      "イ": "データストア自体が,データを作成したり変更したりすることがある。",
      "ウ": "データストアに入ったデータが出て行くときは、データフロー以外のものを通ることがある。",
      "エ": "他のデータストアと直接にデータフローで結ばれることはなく、処理が介在する。"
    },
    "answer": "エ",
    "explanation": "DFD（Data Flow Diagram）において、データストア間のデータの流れ（データフロー）は、必ず何らかの処理（プロセス）を介して行われます。つまり、あるデータストアから別のデータストアへ直接データが流れることはありません。",
    "choiceExplanations": {
      "ア": "誤りです。論理的なデータのまとまりを表すため、一つの物理ファイルにそのまま対応するとは限りません。",
      "イ": "誤りです。データを生成、変更するのはプロセスであり、データストア自身には加工する機能がありません。",
      "ウ": "誤りです。データの入出力はデータフローで表すので、別のものを通って出るという説明は記法に合いません。",
      "エ": "正しいです。二つの保管場所の間でデータを移す場合も、読み書きを行う処理を介してフローを表現します。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2015a-am1-q17",
    "exam": "nw",
    "session": "am1",
    "year": 2015,
    "season": "autumn",
    "qNumber": 17,
    "type": "multiple-choice",
    "category": "開発技術",
    "topicTags": [
      "共通フレーム"
    ],
    "difficulty": 3,
    "question": "共通フレームをプロジェクトに適用する場合の考え方のうち、適切なものはどれか。",
    "choices": {
      "ア": "JIS規格に基づいているので、個々のプロジェクトの都合でアクティビティやタスクを変えずに、そのまま適用する。",
      "イ": "共通フレームで規定しているプロセスの実施順序に合わせて,作業手順を決めて適用する。",
      "ウ": "共通フレームで推奨している開発モデル,技法やツールを取捨選択して適用する。",
      "エ": "プロジェクトの特性や開発モデルに合わせて,アクティビティやタスクを取捨選択して適用する。"
    },
    "answer": "エ",
    "explanation": "共通フレーム（SLCP-JCFなど）は、プロジェクトの特性や規模、採用する開発モデル（ウォーターフォール、アジャイルなど）に合わせて、必要なアクティビティやタスクを取捨選択し、適用（テーラリング）することが推奨されています。画一的に全てを適用するものではありません。",
    "choiceExplanations": {
      "ア": "誤りです。規格に基づくことと全タスクの一律実施は別であり、プロジェクトの特性に応じた適用が必要です。",
      "イ": "誤りです。プロセスの記載順はそのまま実施順序を強制するものではなく、開発モデルに応じて組み立てます。",
      "ウ": "誤りです。特定の開発モデルや技法、ツールを一律に推奨するものではなく、必要な活動を共通に整理する枠組みです。",
      "エ": "正しいです。規模や開発モデルなどの特性に合わせて活動やタスクを選ぶ、テーラリングによる適用が適切です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2015a-am1-q18",
    "exam": "nw",
    "session": "am1",
    "year": 2015,
    "season": "autumn",
    "qNumber": 18,
    "type": "multiple-choice",
    "category": "プロジェクトマネジメント",
    "topicTags": [
      "EVM"
    ],
    "difficulty": 3,
    "question": "プロジェクト管理においてパフォーマンス測定に使用する EVM の管理対象の組みはどれか。",
    "choices": {
      "ア": "コスト,スケジュール",
      "イ": "コスト, リスク",
      "ウ": "スケジュール,品質",
      "エ": "品質,リスク"
    },
    "answer": "ア",
    "explanation": "EVM（Earned Value Management：出来高管理）は、プロジェクトの進捗状況をコストとスケジュールの観点から定量的に管理・評価する手法です。完了した作業の価値（出来高）を基準に、計画と実績を比較分析します。",
    "choiceExplanations": {
      "ア": "正しいです。実コストと出来高で費用を、計画価値と出来高で進捗を評価し、コストとスケジュールを管理します。",
      "イ": "誤りです。コストは対象ですが、リスクの発生可能性などをＥＶＭの出来高指標で直接測定するものではありません。",
      "ウ": "誤りです。スケジュールは対象ですが、品質の欠陥数や適合度をＥＶＭの主要指標として測るわけではありません。",
      "エ": "誤りです。品質とリスクはいずれも重要な管理対象ですが、ＥＶＭが一体的に測るコストと進捗の組合せではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2015a-am1-q19",
    "exam": "nw",
    "session": "am1",
    "year": 2015,
    "season": "autumn",
    "qNumber": 19,
    "type": "multiple-choice",
    "category": "プロジェクトマネジメント",
    "topicTags": [
      "クリティカルパス"
    ],
    "difficulty": 3,
    "question": "図に示すとおりに作業を実施する予定であったが、作業Aで1日の遅れが生じた。各作業の費用増加率を表の値とするとき、当初の予定日数で終了するために掛かる増加費用を最も少なくするには、どの作業を短縮すべきか。ここで、費用増加率とは、作業を1日短縮するために要する増加費用のことである。",
    "choices": {
      "ア": "B",
      "イ": "C",
      "ウ": "D",
      "エ": "E"
    },
    "answer": "エ",
    "explanation": "プロジェクト全体の日数は、並行する作業経路のうち最も長いものが決めます。もともとA→B→E→Gは4＋6＋5＋5＝20日で、Cを通る経路とDを通る経路はともに17日です。Aが1日遅れると最長経路は21日になります。そこにある作業から1日短縮できるものを選び、単価の小さいEを選ぶと20日に戻せます。",
    "choiceExplanations": {
      "ア": "Bも最長経路にあり、1日短くすれば20日に戻せます。ただし増加費用は6で、Eを1日短くしたときの2.5より高くなります。",
      "イ": "Cの経路はAの遅れを含めても18日です。そこを短くしても、全体を決めるA→B→E→Gは21日のまま残ります。",
      "ウ": "Dは1日短くする費用が2ですが、Dを通る経路は遅れた後でも18日です。Dを短縮しても21日の経路は変わりません。",
      "エ": "Eは21日になった最長経路上にあります。1日だけ短縮すれば全体を20日に戻せて、増加費用2.5は該当する候補の中で最小です。"
    },
    "explanationCoverage": "full",
    "hasImage": true,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "imageUrls": [
      "/questions/ipa-20261119/sc-2015a-am1-q19.png"
    ],
    "isCalculation": true,
    "imageAltTexts": [
      "作業A（4日）の後にB（6日）→E（5日）、C（8日）、D（4日）→F（4日）の3経路が並行する。3経路の完了後に作業G（5日）を行う。費用増加率はAが4、Bが6、Cが3、Dが2、EとFが2.5、Gが5。"
    ]
  },
  {
    "id": "nw-2015a-am1-q20",
    "exam": "nw",
    "session": "am1",
    "year": 2015,
    "season": "autumn",
    "qNumber": 20,
    "type": "multiple-choice",
    "category": "サービスマネジメント",
    "topicTags": [
      "問題管理"
    ],
    "difficulty": 3,
    "question": "IT サービスマネジメントにおける問題管理プロセスにおいて実施することはどれか。",
    "choices": {
      "ア": "インシデントの発生後に暫定的にサービスを復旧させ、業務を継続できるようにする。",
      "イ": "インシデントの発生後に未知の根本原因を特定し、恒久的な解決策を策定する。",
      "ウ": "インシデントの発生に備えて、復旧のための設計をする。",
      "エ": "インシデントの発生を記録し、関係する部署に状況を連絡する。"
    },
    "answer": "イ",
    "explanation": "ITサービスマネジメントにおける問題管理プロセスは、インシデントの根本原因を特定し、その原因に対する恒久的な解決策を策定することを目的とします。これにより、インシデントの再発防止や影響の最小化を図ります。",
    "choiceExplanations": {
      "ア": "誤りです。業務への影響を早く抑えるため暫定復旧するのはインシデント管理の役割で、原因の解消とは異なります。",
      "イ": "正しいです。未知の根本原因を特定し、再発防止につながる恒久的な解決策を検討するのが問題管理です。",
      "ウ": "誤りです。障害などに備えて復旧手段をあらかじめ設計する活動であり、根本原因を特定する処理ではありません。",
      "エ": "誤りです。発生を記録して関係部署へ連絡するのはインシデントへの初動対応で、問題の根本的な解決ではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2015a-am1-q21",
    "exam": "nw",
    "session": "am1",
    "year": 2015,
    "season": "autumn",
    "qNumber": 21,
    "type": "multiple-choice",
    "category": "企業と法務",
    "topicTags": [
      "予備調査"
    ],
    "difficulty": 3,
    "question": "システム監査人が、予備調査において実施する作業として、“システム監査基準”に照らして適切なものはどれか。",
    "choices": {
      "ア": "監査テーマに基づいて、監査項目を設定し、監査手続を策定し、個別監査計画書に記載する。",
      "イ": "経営トップにヒアリングを行い、経営戦略・方針,現在抱えている問題についての認識を確認し、監査テーマを設定する。",
      "ウ": "個別監査計画を策定するために、監査スケジュールについて被監査部門と調整を図る。",
      "エ": "被監査部門から事前に入手した資料を閲覧し、監査対象の実態を明確に把握する。"
    },
    "answer": "エ",
    "explanation": "システム監査基準における予備調査は、監査計画を策定するために監査対象に関する基本的な情報を収集し、実態を把握する段階です。被監査部門から入手した資料を閲覧し、監査対象の概要、リスク、課題などを理解することが重要な作業となります。",
    "choiceExplanations": {
      "ア": "誤りです。監査項目や手続を具体化して個別計画書を作るのは計画策定の作業で、実態把握の予備調査とは異なります。予備調査では対象の概要や実態を把握します。",
      "イ": "誤りです。経営トップの認識から監査テーマを決めるのは計画の上流に関する作業で、対象資料の事前調査とは異なります。予備調査では対象の概要や実態を把握します。",
      "ウ": "誤りです。被監査部門との日程調整は個別監査計画の策定に関する作業で、対象の実態を調べる作業ではありません。予備調査では対象の概要や実態を把握します。",
      "エ": "正しいです。事前資料を閲覧して業務やシステムの実態を理解し、その後の監査計画や手続の検討に役立てます。予備調査では対象の概要や実態を把握します。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2015a-am1-q22",
    "exam": "nw",
    "session": "am1",
    "year": 2015,
    "season": "autumn",
    "qNumber": 22,
    "type": "multiple-choice",
    "category": "企業と法務",
    "topicTags": [
      "監査手続"
    ],
    "difficulty": 3,
    "question": "販売管理システムにおいて、起票された受注伝票が漏れなく,重複することなく入力されていることを確かめる監査手続のうち、適切なものはどれか。",
    "choices": {
      "ア": "受注データから値引取引データなどの例外取引データを抽出し、承認の記録を確かめる。",
      "イ": "受注伝票の入力時に論理チェック及びフォーマットチェックが行われているか,テストデータ法で確かめる。",
      "ウ": "プルーフリストと受注伝票との照合が行われているか、プルーフリスト又は受注伝票上の照合印を確かめる。",
      "エ": "並行シミュレーション法を用いて,受注伝票を処理するプログラムの論理の正当性を確かめる。"
    },
    "answer": "ウ",
    "explanation": "受注伝票が漏れなく重複することなく入力されていることを確かめるには、入力されたデータがリスト化されたプルーフリストと元の受注伝票を照合し、その照合作業が適切に行われた証拠（照合印など）を確認することが有効です。これにより入力の完全性が検証できます。",
    "choiceExplanations": {
      "ア": "誤りです。例外取引の承認は処理の妥当性の確認であり、起票した全受注伝票の漏れや重複を確かめる手続ではありません。",
      "イ": "誤りです。形式や値の論理チェックでは未入力の伝票や二重入力を全て把握できず、原票との照合が必要です。",
      "ウ": "正しいです。入力結果のプルーフリストと原票を照合した印を見れば、漏れや重複の点検を実施した証跡になります。",
      "エ": "誤りです。プログラムの処理結果を別計算と比較する方法であり、原票が全て一度ずつ入力されたかの直接確認ではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2015a-am1-q23",
    "exam": "nw",
    "session": "am1",
    "year": 2015,
    "season": "autumn",
    "qNumber": 23,
    "type": "multiple-choice",
    "category": "システム戦略",
    "topicTags": [
      "情報戦略"
    ],
    "difficulty": 3,
    "question": "“システム管理基準”によれば、情報戦略における情報システム全体の最適化目標を設定する際の留意事項はどれか。",
    "choices": {
      "ア": "開発,運用及び保守の費用の算出基礎を明確にすること",
      "イ": "開発の規模,システム特性などを考慮して開発手順を決めておくこと",
      "ウ": "経営戦略との整合性を考慮すること",
      "エ": "必要な要員,予算,設備,期間などを確保すること"
    },
    "answer": "ウ",
    "explanation": "システム管理基準において、情報システム全体の最適化目標を設定する際には、企業の経営戦略との整合性を考慮することが最も重要な留意事項です。情報システムは経営目標達成のための手段であり、経営戦略と密接に連携する必要があります。",
    "choiceExplanations": {
      "ア": "誤りです。費用の算出基礎の明確化は見積りの妥当性に関する事項で、全体最適化の目標設定の中心ではありません。全体最適化の目標は経営の方向と対応させます。",
      "イ": "誤りです。開発手順の選択は開発計画の事項であり、企業全体として何を実現するかという目標設定とは違います。全体最適化の目標は経営の方向と対応させます。",
      "ウ": "正しいです。情報システム全体が経営戦略の達成を支えるよう、経営上の目標と整合する最適化目標を定めます。全体最適化の目標は経営の方向と対応させます。",
      "エ": "誤りです。要員や予算などの確保は計画実行の資源準備で、最適化目標を経営と対応付ける留意点とは異なります。全体最適化の目標は経営の方向と対応させます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2015a-am1-q24",
    "exam": "nw",
    "session": "am1",
    "year": 2015,
    "season": "autumn",
    "qNumber": 24,
    "type": "multiple-choice",
    "category": "システム戦略",
    "topicTags": [
      "RFI"
    ],
    "difficulty": 3,
    "question": "情報システムの調達の際に作成される RFI の説明はどれか。",
    "choices": {
      "ア": "調達者から供給者候補に対して、システム化の目的や業務内容などを示し,情報の提供を依頼すること",
      "イ": "調達者から供給者候補に対して、対象システムや調達条件などを示し,提案書の提出を依頼すること",
      "ウ": "調達者から供給者に対して、契約内容で取り決めた内容に関して、変更を要請すること",
      "エ": "調達者から供給者に対して、双方の役割分担などを確認し、契約の締結を要請すること"
    },
    "answer": "ア",
    "explanation": "RFI（Request For Information：情報提供依頼書）は、調達側がベンダー候補に対して、自社のシステム化の目的や業務内容などを提示し、それに対してベンダーが持つ技術やサービスに関する一般的な情報の提供を依頼する文書です。RFP（提案依頼書）の作成前に、市場動向やベンダー能力を把握するために用いられます。",
    "choiceExplanations": {
      "ア": "正しいです。供給者候補に目的や業務の概要を伝え、製品、技術、実現方法などの情報提供を求めるものです。",
      "イ": "誤りです。調達条件を示して提案書を求めるのはＲＦＰであり、検討に必要な情報を集めるＲＦＩとは段階が違います。",
      "ウ": "誤りです。既存契約の内容の変更を要請する手続であり、供給者候補から情報を収集するＲＦＩではありません。",
      "エ": "誤りです。役割分担を確認して契約を結ぶ手続であり、調達の準備段階で情報を集めるＲＦＩではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2015a-am1-q25",
    "exam": "nw",
    "session": "am1",
    "year": 2015,
    "season": "autumn",
    "qNumber": 25,
    "type": "multiple-choice",
    "category": "経営戦略",
    "topicTags": [
      "環境表示"
    ],
    "difficulty": 3,
    "question": "環境省の環境表示ガイドラインによれば、環境表示の説明はどれか。",
    "choices": {
      "ア": "温室効果ガスを削減するために、企業や国が排出枠を決め、温室効果ガスが排出枠に届かない不足分と、排出枠に収まらない超過分を、企業や国が市場で取引することを明らかにしたもの",
      "イ": "国や地方公共団体などの公的機関が、率先して環境物品(環境負荷の低減に資する製品やサービス)の調達を推進するなど、環境物品への需要の転換を促進するために必要な事項を規定したもの",
      "ウ": "製品やサービスについて、環境に配慮した点や環境負荷の低減効果などの特徴,事業者の環境配慮への姿勢を、説明文やシンボルマーク, 図表などを通して主張したもの",
      "エ": "風力,太陽光,バイオマスなどの再生可能エネルギーによって発電されたグリーン電力が、化石燃料に比較して温室効果ガスの排出量が少ないなどという環境付加価値を取引可能な証書にしたもの"
    },
    "answer": "ウ",
    "explanation": "環境省の環境表示ガイドラインによれば、環境表示は製品やサービスが環境に配慮している点や環境負荷の低減効果、事業者の環境配慮への姿勢などを、説明文やシンボルマーク、図表などを用いて消費者に伝えるものです。これにより、消費者が環境に配慮した製品選択をする際の参考情報を提供します。",
    "choiceExplanations": {
      "ア": "誤りです。排出枠の過不足を取引する排出量取引の説明であり、製品の環境配慮を表示することとは異なります。",
      "イ": "誤りです。公的機関の環境物品調達を推進する制度の説明で、製品や事業者による環境上の主張そのものではありません。",
      "ウ": "正しいです。環境負荷の低減などの特徴や事業者の姿勢を、説明文、図表、マークなどによって表すことです。",
      "エ": "誤りです。再生可能エネルギーの環境価値を証書化する仕組みの説明であり、環境表示全般の定義ではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2015a-am1-q26",
    "exam": "nw",
    "session": "am1",
    "year": 2015,
    "season": "autumn",
    "qNumber": 26,
    "type": "multiple-choice",
    "category": "経営戦略",
    "topicTags": [
      "垂直統合"
    ],
    "difficulty": 3,
    "question": "多角化戦略のうち, M&Aによる垂直統合に該当するものはどれか。",
    "choices": {
      "ア": "銀行による保険会社の買収・合併",
      "イ": "自動車メーカによる軽自動車メーカの買収・合併",
      "ウ": "製鉄メーカによる鉄鋼石採掘会社の買収・合併",
      "エ": "電機メーカによる不動産会社の買収・合併"
    },
    "answer": "ウ",
    "explanation": "垂直統合とは、企業が原材料の調達や販売など、自社の事業活動の上流または下流に位置する企業を買収・合併する戦略です。製鉄メーカが原材料である鉄鉱石を採掘する会社を買収することは、サプライチェーンの上流への統合にあたるため、垂直統合に該当します。",
    "choiceExplanations": {
      "ア": "誤りです。銀行と保険は異なる金融サービスへの展開であり、製造工程の上流や下流を取り込む関係ではありません。",
      "イ": "誤りです。同じ自動車製造分野の企業の統合は水平統合に当たり、原材料側への垂直統合とは異なります。",
      "ウ": "正しいです。製鉄に必要な原料の採掘会社を取り込むことで、調達側の上流工程を統合することになります。",
      "エ": "誤りです。電機と不動産は供給工程の前後に直接つながる事業ではなく、異分野への多角化に相当します。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2015a-am1-q27",
    "exam": "nw",
    "session": "am1",
    "year": 2015,
    "season": "autumn",
    "qNumber": 27,
    "type": "multiple-choice",
    "category": "経営戦略",
    "topicTags": [
      "予測手法"
    ],
    "difficulty": 3,
    "question": "現在の動向から未来を予測したり、システム分析に使用したりする手法であり,専門的知識や経験を有する複数の人にアンケート調査を行い、その結果を互いに参照した上で調査を繰り返して、集団としての意見を収束させる手法はどれか。",
    "choices": {
      "ア": "因果関係分析法",
      "イ": "クロスセクション法",
      "ウ": "時系列回帰分析法",
      "エ": "デルファイ法"
    },
    "answer": "エ",
    "explanation": "デルファイ法は、複数の専門家から匿名で意見を収集し、その意見を相互にフィードバックしながら調査を繰り返すことで、集団としての意見を収束させる予測・意思決定手法です。設問の「複数の人にアンケート調査を行い、その結果を互いに参照した上で調査を繰り返して、集団としての意見を収束させる」という説明は、この手法の核心的な特徴と一致します。",
    "choiceExplanations": {
      "ア": "誤りです。因果関係分析は原因と結果のつながりを調べる方法で、専門家への反復的なアンケートとは異なります。",
      "イ": "誤りです。同一時点の複数対象を比較する分析であり、専門家の意見を繰り返し集約する方法ではありません。",
      "ウ": "誤りです。時間の順に並ぶデータから関係や将来を推定する方法で、専門家への反復調査とは違います。",
      "エ": "正しいです。専門知識や経験を持つ複数の人の回答を集計し、それを参照して再回答する過程で意見をまとめます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2015a-am1-q28",
    "exam": "nw",
    "session": "am1",
    "year": 2015,
    "season": "autumn",
    "qNumber": 28,
    "type": "multiple-choice",
    "category": "経営戦略",
    "topicTags": [
      "かんばん方式"
    ],
    "difficulty": 3,
    "question": "かんばん方式の運用方法はどれか。",
    "choices": {
      "ア": "前工程が生産完了した後、生産量を記載したかんばんとともに部品を後工程に供給する。",
      "イ": "前工程は後工程から回ってくるかんばんの指示量に備え、自工程の在庫を最小限に抑えながら生産しておく必要がある。",
      "ウ": "前工程は後工程の引取り時期やかんばんの指示量が大きく変動しても、対応できる生産能力の余力をもつ必要がある。",
      "エ": "前工程は故障などによる後工程への供給量不足に備え,平均故障時間で生産される部品の量を、かんばんの指示量に加算して、後工程に供給する。"
    },
    "answer": "イ",
    "explanation": "かんばん方式は、後工程が必要な部品を前工程から必要な時に必要な量だけ引き取る「プル生産」を基本としています。そのため、前工程は後工程から回ってくるかんばん（生産指示）に基づいて生産を行い、過剰な作り置き在庫を最小限に抑える必要があります。",
    "choiceExplanations": {
      "ア": "誤りです。前工程の生産完了を起点に後工程へ押し出す説明で、後工程の引取りを起点とする方式とは逆です。",
      "イ": "正しいです。前工程は必要量の補充に対応しつつ在庫を抑え、かんばんに従って必要な分だけ生産します。",
      "ウ": "誤りです。大きな変動を余剰能力だけで吸収するのではなく、生産の平準化によって安定した引取りを目指します。",
      "エ": "誤りです。故障に備えて指示量に一律の余分を加えると、かんばんに基づく必要量の管理から外れ過剰在庫を生みます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2015a-am1-q29",
    "exam": "nw",
    "session": "am1",
    "year": 2015,
    "season": "autumn",
    "qNumber": 29,
    "type": "multiple-choice",
    "category": "経営戦略",
    "topicTags": [
      "意思決定"
    ],
    "difficulty": 3,
    "question": "経営会議で来期の景気動向を議論したところ、景気は悪化する、横ばいである、好転するという三つの意見に完全に分かれてしまった。来期の投資計画について、積極的投資、継続的投資、消極的投資のいずれかに決定しなければならない。表の予想利益については意見が一致した。意思決定に関する記述のうち、適切なものはどれか。\n\n予想利益（万円）\n\n| 投資計画 ＼ 景気動向 | 悪化 | 横ばい | 好転 |\n|---|---:|---:|---:|\n| 積極的投資 | 50 | 150 | 500 |\n| 継続的投資 | 100 | 200 | 300 |\n| 消極的投資 | 400 | 250 | 200 |",
    "choices": {
      "ア": "混合戦略に基づく最適意思決定は、積極的投資と消極的投資である。",
      "イ": "純粋戦略に基づく最適意思決定は、積極的投資である。",
      "ウ": "マクシマックス原理に基づく最適意思決定は、継続的投資である。",
      "エ": "マクシミン原理に基づく最適意思決定は,消極的投資である。"
    },
    "answer": "エ",
    "explanation": "マクシミン原理では、投資案ごとに最小の予想利益を取り、その最小値が最大の案を選びます。積極的投資の最小は50万円、継続的投資は100万円、消極的投資は200万円です。最悪の場合も200万円を見込める消極的投資が正答です。",
    "choiceExplanations": {
      "ア": "混合戦略では複数の案に選択確率を割り当てます。設問では来期の投資計画を三つから一つに決めるので、二案を挙げるだけでは投資計画を決定できません。",
      "イ": "純粋戦略では一つの案を確定して使います。どの案を選ぶとよいかは、最小利益などの比較基準を定めて初めて決まります。",
      "ウ": "マクシマックスは各行の最大利益を比べます。順に500、300、400万円なので、この基準では積極的投資を選びます。",
      "エ": "各案の最小利益は50、100、200万円です。最も悪い場合の利益を最大にする基準なら、200万円の消極的投資を選びます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "isCalculation": true
  },
  {
    "id": "nw-2015a-am1-q30",
    "exam": "nw",
    "session": "am1",
    "year": 2015,
    "season": "autumn",
    "qNumber": 30,
    "type": "multiple-choice",
    "category": "企業と法務",
    "topicTags": [
      "サイバーセキュリティ基本法"
    ],
    "difficulty": 3,
    "question": "サイバーセキュリティ基本法において、サイバーセキュリティの対象として規定されている情報の説明はどれか。",
    "choices": {
      "ア": "外交,国家安全に関する機密情報に限られる。",
      "イ": "公共機関で処理される対象の手書きの書類に限られる。",
      "ウ": "個人の属性を含むプライバシー情報に限られる。",
      "エ": "電磁的方式によって、記録,発信,伝送,受信される情報に限られる。"
    },
    "answer": "エ",
    "explanation": "サイバーセキュリティ基本法において、サイバーセキュリティの対象となる情報は、電磁的方式によって記録、発信、伝送、受信される情報と規定されています。これは、デジタルデータとして取り扱われるあらゆる情報が、サイバー攻撃や情報漏洩のリスクから保護されるべき対象であることを意味します。",
    "choiceExplanations": {
      "ア": "誤りです。外交や安全保障に関する情報だけでなく、電子的に扱われる幅広い情報が対象となるため限定が誤りです。",
      "イ": "誤りです。手書きの紙の書類だけという範囲ではなく、電磁的方式で記録や送受信される情報を対象としています。",
      "ウ": "誤りです。個人のプライバシー情報だけに限定されず、企業の業務情報なども電子的に扱われれば対象になります。",
      "エ": "正しいです。電磁的に記録、発信、伝送、受信される情報を対象とする点が、法の定義に対応しています。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gxj0-att/2015h27a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  }
];
