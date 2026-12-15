// IPA公式冊子・正答を照合。
import type { Question } from "@/lib/questions/types";

export const SA_QUESTIONS_2012_AUTUMN_AM1: Question[] = [
  {
    "id": "sa-2012a-am1-q1",
    "exam": "sa",
    "session": "am1",
    "year": 2012,
    "season": "autumn",
    "qNumber": 1,
    "type": "multiple-choice",
    "category": "基礎理論",
    "topicTags": [
      "基礎理論"
    ],
    "difficulty": 3,
    "question": "全体集合S内に異なる部分集合AとBがあるとき，(¬A)∩(¬B)に等しいものはどれか。ここで，A∪BはAとBの和集合，A∩BはAとBの積集合，¬AはSにおけるAの補集合，A−BはAからBを除いた差集合を表す。",
    "choices": {
      "ア": "(¬A)−B",
      "イ": "((¬A)∪(¬B))−(A∩B)",
      "ウ": "(S−A)∪(S−B)",
      "エ": "S−(A∩B)"
    },
    "answer": "ア",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "choiceExplanations": {
      "ア": "Aの外側にある要素からBに属するものを除くと、AにもBにも属さない要素だけが残ります。",
      "イ": "Ā∪B̄ にAとBの共通部分は含まれないので、差を取っても片方だけに属する要素が残ります。",
      "ウ": "S−AはAの外側、S−BはBの外側です。その和集合は少なくとも片方の外側にある要素を集めるので、例えばAだけに属する要素も含みます。",
      "エ": "S−(A∩B) はAとBの両方に属する要素だけを除きます。片方だけに属する要素が残る点が、両方の外側を求める式と異なります。"
    },
    "explanation": "AとBのどちらにも属さない要素だけを残すには、まずSからAを除き、その結果からさらにBを除きます。したがって、(¬A)∩(¬B)＝(¬A)−Bです。",
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am1-q2",
    "exam": "sa",
    "session": "am1",
    "year": 2012,
    "season": "autumn",
    "qNumber": 2,
    "type": "multiple-choice",
    "category": "基礎理論",
    "topicTags": [
      "基礎理論"
    ],
    "difficulty": 3,
    "question": "4ビットから成る情報ビットx₁x₂x₃x₄に対して、(x₁+x₂+x₃+x₅) mod 2=0, (x₁+x₂+x₄+x₆) mod 2=0, (x₂+x₃+x₄+x₇) mod 2=0を満たす冗長ビットx₅x₆x₇を付加した符号x₁x₂x₃x₄x₅x₆x₇を送信する。受信符号y₁y₂y₃y₄y₅y₆y₇が、送信符号と高々1ビットしか異ならないとき, (y₁+y₂+y₃+y₅) mod 2, (y₁+y₂+y₄+y₆) mod 2, (y₂+y₃+y₄+y₇) mod 2がそれぞれ0になるかどうかによって、正しい情報ビットx₁x₂x₃x₄を求めることが可能である。y₁y₂y₃y₄y₅y₆y₇=1100010であるとき、正しい情報ビットはどれか。ここで、a mod bは、aをbで割った余りを表す。",
    "choices": {
      "ア": "0100",
      "イ": "1000",
      "ウ": "1100",
      "エ": "1101"
    },
    "answer": "エ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "isCalculation": true,
    "choiceExplanations": {
      "ア": "0100は最初のビットを反転する案です。しかしy₁は第1・第2式に現れるので、検査結果0・1・1という不一致の組と対応しません。",
      "イ": "1000は2ビット目を反転する案です。y₂は三つ全ての式に現れるため、この位置の誤りなら全式が不一致になり、設問の結果とは異なります。",
      "ウ": "1100は受信した情報部分をそのまま残しています。不一致が第2・第3式に出ているため、両式に共通する情報ビットy₄の訂正が必要です。",
      "エ": "第2・第3式だけに共通して含まれる情報ビットはy₄です。高々1ビットの誤りという条件から、4ビット目を反転した1101が正しい情報です。"
    },
    "explanation": "第2・第3式だけに共通して含まれる情報ビットはy₄です。高々1ビットの誤りという条件から、4ビット目を反転した1101が正しい情報です。",
    "explanationCoverage": "full",
    "officialReferenceUrls": [
      "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_ap_am_qs.pdf#page=4"
    ]
  },
  {
    "id": "sa-2012a-am1-q3",
    "exam": "sa",
    "session": "am1",
    "year": 2012,
    "season": "autumn",
    "qNumber": 3,
    "type": "multiple-choice",
    "category": "開発技術",
    "topicTags": [
      "開発技術"
    ],
    "difficulty": 3,
    "question": "配列を用いてスタックを実現する場合の構成要素として、最低限必要なものはどれか。",
    "choices": {
      "ア": "スタックに最後に入った要素を示す添字の変数",
      "イ": "スタックに最初に入った要素と最後に入った要素を示す添字の変数",
      "ウ": "スタックに一つ前に入った要素を示す添字の変数を格納する配列",
      "エ": "スタックの途中に入っている要素を示す添字の変数"
    },
    "answer": "ア",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "choiceExplanations": {
      "ア": "配列の末尾使用位置を示すトップの添字があれば、追加時に増やし、取出し時に減らせます。最後の要素を直接管理するだけで実現できます。",
      "イ": "先頭と末尾の二つの位置を管理するのはキューなどで使う構成です。スタックは追加も取出しも同じ側で行うため、二つは最低限ではありません。",
      "ウ": "配列上で要素を順に格納すれば、一つ前の位置は添字から分かります。各要素に前の位置を記録する別配列を持つ必要はありません。",
      "エ": "途中の要素の位置だけでは、最後に格納した要素を直接特定できません。LIFOの操作を管理するには、スタックのトップを示す添字が必要です。"
    },
    "explanation": "配列の末尾使用位置を示すトップの添字があれば、追加時に増やし、取出し時に減らせます。最後の要素を直接管理するだけで実現できます。",
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am1-q4",
    "exam": "sa",
    "session": "am1",
    "year": 2012,
    "season": "autumn",
    "qNumber": 4,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [
      "コンピュータシステム"
    ],
    "difficulty": 3,
    "question": "命令を並列実行するためのアーキテクチャであって、複数の命令を同時に実行するとき, 命令を実行する演算器をハードウェアによって動的に割り当てる方式はどれか。",
    "choices": {
      "ア": "SMP",
      "イ": "VLIW",
      "ウ": "スーパスカラ",
      "エ": "スーパパイプライン"
    },
    "answer": "ウ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "choiceExplanations": {
      "ア": "SMPは複数のプロセッサが対等に主記憶などを共有する構成です。一つのCPU内で複数命令を演算器へ動的に割り当てる方式とは異なります。",
      "イ": "VLIWはコンパイラが並列実行する命令の組合せを決めて長い命令語へまとめます。実行時のハードウェアによる動的割当てとは異なります。",
      "ウ": "スーパスカラは複数の実行器を備え、実行可能な命令をハードウェアが選んで並列実行します。設問の動的な演算器割当てに対応します。",
      "エ": "スーパパイプラインは命令処理の段数を細かく分け、クロックを上げる方式です。複数の演算器へ命令を動的に割り振る方式ではありません。"
    },
    "explanation": "スーパスカラは複数の実行器を備え、実行可能な命令をハードウェアが選んで並列実行します。設問の動的な演算器割当てに対応します。",
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am1-q5",
    "exam": "sa",
    "session": "am1",
    "year": 2012,
    "season": "autumn",
    "qNumber": 5,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [
      "コンピュータシステム"
    ],
    "difficulty": 3,
    "question": "キャッシュメモリへの書込み動作には、ライトスルー方式とライトバック方式がある。それぞれの特徴のうち、適切なものはどれか。",
    "choices": {
      "ア": "ライトスルー方式では、データをキャッシュメモリだけに書き込むので、高速に書込みができる。",
      "イ": "ライトスルー方式では、データをキャッシュメモリと主記憶の両方に同時に書き込むので、主記憶の内容は常に最新である。",
      "ウ": "ライトバック方式では、データをキャッシュメモリと主記憶の両方に同時に書き込むので、速度が遅い。",
      "エ": "ライトバック方式では、読出し時にキャッシュミスが発生してキャッシュメモリの内容が追い出されるときに、主記憶に書き戻す必要が生じることはない。"
    },
    "answer": "イ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "choiceExplanations": {
      "ア": "まずキャッシュだけを更新し、後で主記憶へ反映するのはライトバックです。ライトスルーは書込みのたびに主記憶側へも反映します。",
      "イ": "ライトスルーはキャッシュへの書込み時に主記憶も更新します。そのため両者の内容を合わせやすく、主記憶に最新値が反映されます。",
      "ウ": "キャッシュと主記憶へ同時に書き込むのはライトスルーです。ライトバックは主記憶への更新を遅らせ、繰返し書込みの負荷を減らします。",
      "エ": "更新済みのキャッシュブロックを追い出すときは、最新内容を主記憶へ書き戻す必要があります。読出しミスによる置換えでもこの処理は生じます。"
    },
    "explanation": "ライトスルーはキャッシュへの書込み時に主記憶も更新します。そのため両者の内容を合わせやすく、主記憶に最新値が反映されます。",
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am1-q6",
    "exam": "sa",
    "session": "am1",
    "year": 2012,
    "season": "autumn",
    "qNumber": 6,
    "type": "multiple-choice",
    "category": "ネットワーク",
    "topicTags": [
      "ネットワーク"
    ],
    "difficulty": 3,
    "question": "図の回線網における福岡・東京間の回線の稼働率はおよそ幾らか。ここで、隣接するノード間の回線の稼働率は、全て0.9とする。\n\n| 回線で接続される地点 |\n|---|\n| 福岡 ― 大阪 |\n| 大阪 ― 東京 |\n| 大阪 ― 名古屋 |\n| 東京 ― 名古屋 |",
    "choices": {
      "ア": "0.81",
      "イ": "0.88",
      "ウ": "0.89",
      "エ": "0.98"
    },
    "answer": "イ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "isCalculation": true,
    "choiceExplanations": {
      "ア": "0.81は福岡―大阪―東京の直通経路だけの稼働率です。大阪から名古屋経由で東京へ行ける経路もあるため、全体の稼働率はこれより高くなります。",
      "イ": "大阪以東は直通0.9と名古屋経由0.81の並列で、1−0.1×0.19＝0.981です。福岡―大阪の0.9を掛けて0.8829、約0.88です。",
      "ウ": "二経路の福岡―大阪区間は共通なので、独立した二本の経路として並列計算できません。共通区間を外に出して計算すると0.8829になります。",
      "エ": "約0.98は大阪から東京までの並列部分の稼働率です。福岡から大阪までの0.9の回線も通るので、全体ではさらに0.9を掛けます。"
    },
    "explanation": "大阪以東は直通0.9と名古屋経由0.81の並列で、1−0.1×0.19＝0.981です。福岡―大阪の0.9を掛けて0.8829、約0.88です。",
    "explanationCoverage": "full",
    "officialReferenceUrls": [
      "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_ap_am_qs.pdf#page=8"
    ]
  },
  {
    "id": "sa-2012a-am1-q7",
    "exam": "sa",
    "session": "am1",
    "year": 2012,
    "season": "autumn",
    "qNumber": 7,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [
      "コンピュータシステム"
    ],
    "difficulty": 3,
    "question": "プログラム実行時の主記憶管理に関する記述として、適切なものはどれか。",
    "choices": {
      "ア": "主記憶の空き領域を結合して一つの連続した領域にすることを、可変区画方式という。",
      "イ": "プログラムが使用しなくなったヒープ領域を回収して再度使用可能にすることを、ガーベジコレクションという。",
      "ウ": "プログラムの実行中に主記憶内でモジュールの格納位置を移動させることを、動的リンキングという。",
      "エ": "プログラムの実行中に必要になった時点でモジュールをロードすることを、動的再配置という。"
    },
    "answer": "イ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "choiceExplanations": {
      "ア": "誤りです。空き領域を集約するのはコンパクションであり、要求量に応じて区画を作る可変区画方式とは違います。主記憶管理では、不要領域の回収、空き領域の集約、結合、配置位置の変更を区別します。",
      "イ": "正しいです。参照されなくなったオブジェクトなどが使う領域を自動回収し、再利用可能にするのがガーベジコレクションです。主記憶管理では、不要領域の回収、空き領域の集約、結合、配置位置の変更を区別します。",
      "ウ": "誤りです。格納位置の変更は動的再配置に関する説明で、必要なモジュールを結び付ける動的リンキングではありません。主記憶管理では、不要領域の回収、空き領域の集約、結合、配置位置の変更を区別します。",
      "エ": "誤りです。必要になったモジュールの読込みは動的ローディングであり、主記憶上の位置を変える動的再配置ではありません。主記憶管理では、不要領域の回収、空き領域の集約、結合、配置位置の変更を区別します。"
    },
    "explanation": "参照されなくなったオブジェクトなどが使う領域を自動回収し、再利用可能にするのがガーベジコレクションです。主記憶管理では、不要領域の回収、空き領域の集約、結合、配置位置の変更を区別します。",
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am1-q8",
    "exam": "sa",
    "session": "am1",
    "year": 2012,
    "season": "autumn",
    "qNumber": 8,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [
      "コンピュータシステム"
    ],
    "difficulty": 3,
    "question": "ページング方式の仮想記憶を用いることによって、フラグメンテーションの問題を解決できる理由はどれか。",
    "choices": {
      "ア": "一連のプログラムやデータを,不連続な主記憶に割り付けることができる。",
      "イ": "仮想記憶のページ数を主記憶のページ数よりも多くすることができる。",
      "ウ": "プログラム全体を1ページに割り付けることができる。",
      "エ": "プログラムのローディング時に主記憶を割り付けることができる。"
    },
    "answer": "ア",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "choiceExplanations": {
      "ア": "論理的に連続した領域でも、各ページを別々の空きフレームへ置けます。連続した大きな空きが必要な外部フラグメンテーションを避けられます。",
      "イ": "仮想領域を主記憶より大きくするのは仮想記憶の利点です。ただし、主記憶上の小さな空き領域を使える理由は、ページ単位で分散配置できることです。",
      "ウ": "プログラム全体が一ページに収まる必要はありません。複数のページに分けて、それぞれを主記憶上の空きフレームへ割り当てる方式です。",
      "エ": "ロード時に領域を割り当てることだけでは、連続領域の不足は解消しません。ページングの利点はプログラム全体を連続配置しなくてよいことです。"
    },
    "explanation": "論理的に連続した領域でも、各ページを別々の空きフレームへ置けます。連続した大きな空きが必要な外部フラグメンテーションを避けられます。",
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am1-q9",
    "exam": "sa",
    "session": "am1",
    "year": 2012,
    "season": "autumn",
    "qNumber": 9,
    "type": "multiple-choice",
    "category": "データベース",
    "topicTags": [
      "データベース"
    ],
    "difficulty": 3,
    "question": "ストアドプロシージャの利点はどれか。",
    "choices": {
      "ア": "アプリケーションプログラムからネットワークを介してDBMSにアクセスする場合、両者間の通信量を減少させる。",
      "イ": "アプリケーションプログラムからの一連の要求を一括して処理することによって, DBMS内の実行計画の数を減少させる。",
      "ウ": "アプリケーションプログラムからの一連の要求を一括して処理することによって、DBMS内の必要バッファ数を減少させる。",
      "エ": "データが格納されているディスク装置へのI/O回数を減少させる。"
    },
    "answer": "ア",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "choiceExplanations": {
      "ア": "正しいです。ストアドプロシージャは、複数のSQL文と制御ロジックをDBMS側に登録しておき、クライアントからは1回呼び出すだけでまとめて実行させる仕組みです。SQL文を1つずつ送ってそのたびに結果を受け取る往復がなくなるので、ネットワーク上の通信量と通信回数が減ります。",
      "イ": "誤りです。ストアドプロシージャの中の各SQL文にも、それぞれ実行計画が必要です。プロシージャにまとめても実行計画の数そのものは減りません。利点として挙げられるのは、事前にコンパイルしておくことで構文解析や最適化の手間を省ける点であり、計画の数が減るわけではありません。",
      "ウ": "誤りです。DBMS内で必要なバッファの数は、処理で読み書きするデータページの量やアクセスパターンで決まります。一連の要求をプロシージャにまとめても扱うデータ量は変わらないので、必要なバッファ数が減ることはストアドプロシージャの利点ではありません。",
      "エ": "誤りです。ディスク装置へのI/O回数は、アクセスするデータ量、索引の有無、バッファのヒット率などで決まります。SQLをサーバ側でまとめて実行しても読み書きするページは同じなので、ディスクI/Oを減らすのはストアドプロシージャではなく、索引やバッファの調整の役割です。"
    },
    "explanation": "ストアドプロシージャは、複数のSQL文と制御ロジックをDBMS側に登録しておき、クライアントからは1回呼び出すだけでまとめて実行させる仕組みです。SQL文を1つずつ送ってそのたびに結果を受け取る往復がなくなるので、ネットワーク上の通信量と通信回数が減ります。",
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am1-q10",
    "exam": "sa",
    "session": "am1",
    "year": 2012,
    "season": "autumn",
    "qNumber": 10,
    "type": "multiple-choice",
    "category": "データベース",
    "topicTags": [
      "データベース"
    ],
    "difficulty": 3,
    "question": "データウェアハウスに業務データを取り込むとき、データを抽出して加工し、データベースに書き出すツールはどれか。",
    "choices": {
      "ア": "ETLツール",
      "イ": "OLAPツール",
      "ウ": "データマイニングツール",
      "エ": "統計ツール"
    },
    "answer": "ア",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "choiceExplanations": {
      "ア": "ETLはExtract、Transform、Loadの略で、元データを抽出・加工して格納します。データウェアハウスへの取込み処理の説明に合致します。データの抽出、変換、格納という三段階に対応します。",
      "イ": "OLAPは蓄積したデータを多次元の観点から集計・分析するための技術です。取込み前の抽出や変換、書込みを担うETLとは役割が異なります。ETLは、データの抽出、変換、格納という三段階に対応します。",
      "ウ": "データマイニングは大量のデータから関係や傾向を見つける分析です。データを集めて整形し、分析用データベースへ格納するツールではありません。ETLは、データの抽出、変換、格納という三段階に対応します。",
      "エ": "統計ツールは分布や相関、推定などの分析を支援します。設問の抽出・加工・書込みというデータ連携の一連の工程を表す名称はETLです。ETLは、データの抽出、変換、格納という三段階に対応します。"
    },
    "explanation": "ETLはExtract、Transform、Loadの略で、元データを抽出・加工して格納します。データウェアハウスへの取込み処理の説明に合致します。データの抽出、変換、格納という三段階に対応します。",
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am1-q11",
    "exam": "sa",
    "session": "am1",
    "year": 2012,
    "season": "autumn",
    "qNumber": 11,
    "type": "multiple-choice",
    "category": "開発技術",
    "topicTags": [
      "開発技術"
    ],
    "difficulty": 3,
    "question": "JavaScriptなどのスクリプト言語を使って、Webブラウザに組み込まれているサーバとの非同期通信機能を利用する技術であり、地図の高速なスクロールや、キーボード入力に合わせた検索候補の逐次表示などを実現するものはどれか。",
    "choices": {
      "ア": "Ajax",
      "イ": "CSS",
      "ウ": "DOM",
      "エ": "SAX"
    },
    "answer": "ア",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "choiceExplanations": {
      "ア": "正しいです。Ajax（Asynchronous JavaScript and XML）は、JavaScriptからブラウザ組込みのXMLHttpRequestなどを使ってサーバと非同期通信し、ページ全体を再読込みせずに一部だけを更新する技術です。地図のスクロールや入力に応じた検索候補表示が代表例です。",
      "イ": "誤りです。CSS（Cascading Style Sheets）は、HTML文書の色・フォント・レイアウトなどの見た目を指定するスタイルシート言語です。サーバとの非同期通信機能を提供する技術ではありません。",
      "ウ": "誤りです。DOM（Document Object Model）は、HTMLやXML文書を木構造のオブジェクトとして扱い、スクリプトから要素を参照・変更するためのAPIです。Ajaxで取得したデータを画面に反映する際に使われますが、非同期通信そのものの技術ではありません。",
      "エ": "誤りです。SAX（Simple API for XML）は、XML文書を先頭から読み込み、要素の開始・終了などのイベントごとに処理するイベント駆動型のXMLパーサAPIです。ブラウザとサーバの非同期通信を行う技術ではありません。"
    },
    "explanation": "Ajax（Asynchronous JavaScript and XML）は、JavaScriptからブラウザ組込みのXMLHttpRequestなどを使ってサーバと非同期通信し、ページ全体を再読込みせずに一部だけを更新する技術です。地図のスクロールや入力に応じた検索候補表示が代表例です。",
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am1-q12",
    "exam": "sa",
    "session": "am1",
    "year": 2012,
    "season": "autumn",
    "qNumber": 12,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [
      "セキュリティ"
    ],
    "difficulty": 3,
    "question": "SSLによるクライアントとWebサーバ間の通信手順(1)～(5)において、a, bに入る適切な語句の組合せはどれか。ここで、記述した手順は、一部簡略化している。\n\n\n(1) クライアントからのSSLによる接続要求に対し、Webサーバはサーバ証明書をクライアントに送付する。\n\n\n(2) クライアントは、保持しているaを用いてこのサーバ証明書の正当性を確認する。\n\n\n(3) クライアントは、共通鍵生成用のデータを作成し、サーバ証明書に添付されたbを用いてこの共通鍵生成用データを暗号化し、Webサーバに送付する。\n\n\n(4) 暗号化された共通鍵生成用データを受け取ったWebサーバは、自らの秘密鍵を用いてこれを復号する。\n\n\n(5) クライアントとWebサーバの両者は、同一の共通鍵生成用データによって共通鍵を作成し、これ以降の両者間の通信は、この共通鍵による暗号化通信を行う。",
    "choices": {
      "ア": "a: クライアントの公開鍵, b: Webサーバの秘密鍵",
      "イ": "a: クライアントの秘密鍵, b: Webサーバの公開鍵",
      "ウ": "a: 認証局の公開鍵, b: Webサーバの公開鍵",
      "エ": "a: 認証局の公開鍵, b: Webサーバの秘密鍵"
    },
    "answer": "ウ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "choiceExplanations": {
      "ア": "証明書の署名確認に使うのはクライアント自身でなく認証局の公開鍵です。またWebサーバの秘密鍵は証明書に添付して公開しません。",
      "イ": "クライアントの秘密鍵では認証局が署名したサーバ証明書を検証できません。bのサーバ公開鍵は適切ですが、aが認証局の公開鍵である必要があります。",
      "ウ": "認証局の公開鍵で証明書の署名を検証し、証明書内のサーバ公開鍵で共通鍵生成用データを暗号化します。対応するサーバ秘密鍵で復号できます。",
      "エ": "aは適切ですが、サーバの秘密鍵はサーバ内で秘匿するものです。クライアントが暗号化に使うbは、証明書に入っているサーバの公開鍵です。"
    },
    "explanation": "認証局の公開鍵で証明書の署名を検証し、証明書内のサーバ公開鍵で共通鍵生成用データを暗号化します。対応するサーバ秘密鍵で復号できます。",
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am1-q13",
    "exam": "sa",
    "session": "am1",
    "year": 2012,
    "season": "autumn",
    "qNumber": 13,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [
      "セキュリティ"
    ],
    "difficulty": 3,
    "question": "シングルサインオンの説明のうち、適切なものはどれか。",
    "choices": {
      "ア": "クッキーを使ったシングルサインオンの場合、サーバごとの認証情報を含んだクッキーをクライアントで生成し、各サーバ上で保存,管理する。",
      "イ": "クッキーを使ったシングルサインオンの場合、認証対象のサーバを、異なるインターネットドメインに配置する必要がある。",
      "ウ": "リバースプロキシを使ったシングルサインオンの場合、認証対象のWebサーバを,異なるインターネットドメインに配置する必要がある。",
      "エ": "リバースプロキシを使ったシングルサインオンの場合、利用者認証においてパスワードの代わりにディジタル証明書を用いることができる。"
    },
    "answer": "エ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "choiceExplanations": {
      "ア": "認証情報のクッキーは通常サーバ側が発行し、クライアントが保持して送信します。利用者が勝手に生成して各サーバへ保存する説明は逆です。",
      "イ": "クッキーにはドメインなどの送信範囲の制約があります。異なるドメインへの配置が必要なわけではなく、むしろ共有の範囲を考慮する必要があります。",
      "ウ": "リバースプロキシは前段で認証し、背後のWebサーバへのアクセスを中継します。背後の各サーバを異なるインターネットドメインに置く必要はありません。",
      "エ": "前段のリバースプロキシで利用者を認証する際、クライアント証明書を使う方法があります。認証方式はパスワードだけに限定されません。"
    },
    "explanation": "前段のリバースプロキシで利用者を認証する際、クライアント証明書を使う方法があります。認証方式はパスワードだけに限定されません。",
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am1-q14",
    "exam": "sa",
    "session": "am1",
    "year": 2012,
    "season": "autumn",
    "qNumber": 14,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [
      "セキュリティ"
    ],
    "difficulty": 3,
    "question": "暗号方式に関する記述のうち、適切なものはどれか。",
    "choices": {
      "ア": "AESは公開鍵暗号方式, RSAは共通鍵暗号方式の一種である。",
      "イ": "共通鍵暗号方式では、暗号化及び復号に使用する鍵が同一である。",
      "ウ": "公開鍵暗号方式を通信内容の秘匿に使用する場合は、暗号化に使用する鍵を秘密にして、復号に使用する鍵を公開する。",
      "エ": "ディジタル署名に公開鍵暗号方式が使用されることはなく、共通鍵暗号方式が使用される。"
    },
    "answer": "イ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "choiceExplanations": {
      "ア": "AESは同じ秘密の鍵を双方で使う共通鍵方式です。RSAは公開鍵と秘密鍵を組にする方式なので、二つの分類が逆です。",
      "イ": "共通鍵方式では、同じ鍵を送る側と受け取る側があらかじめ共有します。その鍵で内容を暗号化し、また元へ戻します。",
      "ウ": "内容を隠したいときは受け手の公開鍵で暗号化し、本人の秘密鍵で復号します。復号する鍵を公開すると誰でも読めます。",
      "エ": "ディジタル署名では、署名した人の秘密鍵で署名を作り、その公開鍵で確かめる方式があります。共通鍵方式だけを使うわけではありません。"
    },
    "explanation": "共通鍵方式では、同じ鍵を送る側と受け取る側があらかじめ共有します。その鍵で内容を暗号化し、また元へ戻します。",
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am1-q15",
    "exam": "sa",
    "session": "am1",
    "year": 2012,
    "season": "autumn",
    "qNumber": 15,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [
      "セキュリティ"
    ],
    "difficulty": 3,
    "question": "安全なWebアプリケーションの作り方について、攻撃と対策の適切な組合せはどれか。",
    "choices": {
      "ア": "SQLインジェクション — SQL文の組立てに静的プレースホルダを使用する。",
      "イ": "クロスサイトスクリプティング — 任意の外部サイトのスタイルシートを取り込めるようにする。",
      "ウ": "クロスサイトリクエストフォージェリ — リクエストにGETメソッドを使用する。",
      "エ": "セッションハイジャック — 利用者ごとに固定のセッションIDを使用する。"
    },
    "answer": "ア",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "choiceExplanations": {
      "ア": "対策は外部から来たデータがどの段階で処理に影響するかに合わせて選びます。静的プレースホルダならSQLの構造と入力値が分離され、値が命令として解釈されません。",
      "イ": "対策は外部から来たデータがどの段階で処理に影響するかに合わせて選びます。任意の外部スタイルを許しても出力時の文脈に応じたエスケープにはなりません。",
      "ウ": "対策は外部から来たデータがどの段階で処理に影響するかに合わせて選びます。GETという方式だけでは正規の画面からの操作かを検証できません。",
      "エ": "対策は外部から来たデータがどの段階で処理に影響するかに合わせて選びます。固定IDでは漏えい時の影響が続くので、認証時などにIDを更新します。"
    },
    "explanation": "対策は外部から来たデータがどの段階で処理に影響するかに合わせて選びます。静的プレースホルダならSQLの構造と入力値が分離され、値が命令として解釈されません。",
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am1-q16",
    "exam": "sa",
    "session": "am1",
    "year": 2012,
    "season": "autumn",
    "qNumber": 16,
    "type": "multiple-choice",
    "category": "開発技術",
    "topicTags": [
      "開発技術"
    ],
    "difficulty": 3,
    "question": "ソフトウェアの要件定義や分析・設計で用いられる技法に関する記述のうち、適切なものはどれか。",
    "choices": {
      "ア": "決定表は、条件と処理を対比させた表形式で論理を表現したものであり、複雑な条件判定を伴う要件定義の記述手段として有効である。",
      "イ": "構造化チャートは、システムの“状態”の種別とその状態が遷移するための“要因”との関係を分かりやすく表現する手段として有効である。",
      "ウ": "状態遷移図は、DFDに“コントロール変換とコントロールフロー”を付加したものであり、制御系システムに特有な処理を表現する手段として有効である。",
      "エ": "制御フロー図は、データの“源泉,吸収、流れ,処理,格納”を基本要素としており、システム内のデータの流れを表現する手段として有効である。"
    },
    "answer": "ア",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "choiceExplanations": {
      "ア": "決定表は条件の組合せと、それぞれで実行する処理を対応付けます。複雑な分岐の漏れや矛盾を整理し、要件を明確にするのに適しています。",
      "イ": "状態と遷移の要因を表すのは状態遷移図です。構造化チャートはモジュールの階層などを示すもので、状態の変化を中心に扱う図ではありません。",
      "ウ": "DFDに制御の変換や流れを加えて表す説明は制御フロー図です。状態遷移図は状態と、それを変える事象などを表します。",
      "エ": "データの源泉、吸収、処理、格納と流れを示すのはDFDです。制御フロー図の特徴として挙げるべき制御の流れと混同しています。"
    },
    "explanation": "決定表は条件の組合せと、それぞれで実行する処理を対応付けます。複雑な分岐の漏れや矛盾を整理し、要件を明確にするのに適しています。",
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am1-q17",
    "exam": "sa",
    "session": "am1",
    "year": 2012,
    "season": "autumn",
    "qNumber": 17,
    "type": "multiple-choice",
    "category": "企業と法務",
    "topicTags": [
      "企業と法務"
    ],
    "difficulty": 3,
    "question": "プログラムの著作権侵害に該当するものはどれか。",
    "choices": {
      "ア": "A社が開発したソフトウェアの公開済プロトコルに基づいて、A社が販売しているソフトウェアと同等の機能をもつソフトウェアを独自に開発して販売した。",
      "イ": "ソフトウェアハウスと使用許諾契約を締結し、契約上は複製権の許諾は受けていないが、使用許諾を受けたソフトウェアにはプロテクトがかけられていたので、そのプロテクトを外し、バックアップのために複製した。",
      "ウ": "他人のソフトウェアを正当な手段で入手し、逆コンパイルを行った。",
      "エ": "複製及び改変する権利が付与されたソース契約の締結によって、許諾されたソフトウェアを改造して製品に組み込み、ソース契約の範囲内で製品を販売した。"
    },
    "answer": "イ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "choiceExplanations": {
      "ア": "公開された通信の手順に従い、別のコードを独自に書いています。同じ働きをするというだけで元のコードの複製にはなりません。",
      "イ": "使用許諾を受けても、複製の許可はありません。コピーを防ぐ仕組みを外した複製なので、バックアップ目的でも許されるとはいえません。",
      "ウ": "合法に入手したプログラムを解析したという記述です。この記述だけでは、複製物の利用目的など、著作権侵害を断定する条件が足りません。",
      "エ": "契約で複製や変更の許諾を受け、販売もその契約の範囲内です。権利者が許可した範囲の利用なので、侵害に当たりません。"
    },
    "explanation": "使用許諾を受けても、複製の許可はありません。コピーを防ぐ仕組みを外した複製なので、バックアップ目的でも許されるとはいえません。",
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am1-q18",
    "exam": "sa",
    "session": "am1",
    "year": 2012,
    "season": "autumn",
    "qNumber": 18,
    "type": "multiple-choice",
    "category": "プロジェクトマネジメント",
    "topicTags": [
      "プロジェクトマネジメント"
    ],
    "difficulty": 3,
    "question": "図のアローダイアグラムから読み取れることのうち、適切なものはどれか。ここで、プロジェクトの開始日は0日目とする。\n\n| 始点 | 終点 | 作業 | 所要日数 |\n|---|---|---|---:|\n| 開始 | 中央 | A | 5 |\n| 開始 | 左下 | B | 10 |\n| 左下 | 中央 | ダミー作業 | 0 |\n| 中央 | 上 | C | 20 |\n| 上 | 合流 | G | 20 |\n| 中央 | 合流 | D | 30 |\n| 中央 | 下 | E | 10 |\n| 左下 | 下 | F | 10 |\n| 下 | 合流 | ダミー作業 | 0 |\n| 合流 | 終了 | H | 10 |",
    "choices": {
      "ア": "作業Cを最も早く開始できるのは5日目である。",
      "イ": "作業Dはクリティカルパス上の作業である。",
      "ウ": "作業Eの余裕日数は30日である。",
      "エ": "作業Fを最も遅く開始できるのは10日目である。"
    },
    "answer": "ウ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "isCalculation": true,
    "choiceExplanations": {
      "ア": "CはAだけでなくBの完了も待ちます。Aは5日目に終わってもBは10日目に終わるので、Cの最早開始日は10日目です。",
      "イ": "Dは10日目から30日かけて40日目に終わります。H開始はG完了の50日目なので、Dには10日の余裕があり最長経路上ではありません。",
      "ウ": "Eは10日目に始めて20日目に終えられます。H開始の50日目までに終わればよいので、Eの余裕は50−20＝30日です。",
      "エ": "Fは10日間かかり、Hが始まる50日目までに終了すれば間に合います。最遅開始は40日目で、10日目は最早開始の時点です。"
    },
    "explanation": "Eは10日目に始めて20日目に終えられます。H開始の50日目までに終わればよいので、Eの余裕は50−20＝30日です。",
    "explanationCoverage": "full",
    "officialReferenceUrls": [
      "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_ap_am_qs.pdf#page=24"
    ]
  },
  {
    "id": "sa-2012a-am1-q19",
    "exam": "sa",
    "session": "am1",
    "year": 2012,
    "season": "autumn",
    "qNumber": 19,
    "type": "multiple-choice",
    "category": "プロジェクトマネジメント",
    "topicTags": [
      "プロジェクトマネジメント"
    ],
    "difficulty": 3,
    "question": "プロジェクト管理においてパフォーマンス測定に使用するEVMの管理対象の組はどれか。",
    "choices": {
      "ア": "コスト、スケジュール",
      "イ": "コスト、リスク",
      "ウ": "スケジュール、品質",
      "エ": "品質、リスク"
    },
    "answer": "ア",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "choiceExplanations": {
      "ア": "正しいです。実コストと出来高で費用を、計画価値と出来高で進捗を評価し、コストとスケジュールを管理します。ＥＶＭでは計画価値、出来高、実コストを対応付けて、費用と進捗の差異を測定します。",
      "イ": "誤りです。コストは対象ですが、リスクの発生可能性などをＥＶＭの出来高指標で直接測定するものではありません。ＥＶＭでは計画価値、出来高、実コストを対応付けて、費用と進捗の差異を測定します。",
      "ウ": "誤りです。スケジュールは対象ですが、品質の欠陥数や適合度をＥＶＭの主要指標として測るわけではありません。ＥＶＭでは計画価値、出来高、実コストを対応付けて、費用と進捗の差異を測定します。",
      "エ": "誤りです。品質とリスクはいずれも重要な管理対象ですが、ＥＶＭが一体的に測るコストと進捗の組合せではありません。ＥＶＭでは計画価値、出来高、実コストを対応付けて、費用と進捗の差異を測定します。"
    },
    "explanation": "実コストと出来高で費用を、計画価値と出来高で進捗を評価し、コストとスケジュールを管理します。ＥＶＭでは計画価値、出来高、実コストを対応付けて、費用と進捗の差異を測定します。",
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am1-q20",
    "exam": "sa",
    "session": "am1",
    "year": 2012,
    "season": "autumn",
    "qNumber": 20,
    "type": "multiple-choice",
    "category": "サービスマネジメント",
    "topicTags": [
      "サービスマネジメント"
    ],
    "difficulty": 3,
    "question": "ITサービスマネジメントにおけるインシデント管理の主な活動はどれか。",
    "choices": {
      "ア": "インシデントから発生する問題の解決策の評価",
      "イ": "インシデントの解決とサービスの復旧",
      "ウ": "インシデントの根本原因の究明",
      "エ": "インシデントのトレンド分析と予防措置"
    },
    "answer": "イ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "choiceExplanations": {
      "ア": "根本的な問題の解決策を評価するのは主に問題管理の活動です。インシデント管理は業務への影響を抑えるための迅速な復旧を重視します。",
      "イ": "インシデントを解決し、停止や品質低下したサービスをできるだけ早く戻します。原因を完全に解明する前でも復旧を優先する役割です。",
      "ウ": "根本原因を調べて再発を防ぐのは問題管理の役割です。インシデント管理ではまずサービスの中断や影響を小さくすることを目指します。",
      "エ": "トレンドを分析して将来の発生を防ぐのは予防的な問題管理に対応します。発生中のインシデントを解決してサービスを戻す主活動とは異なります。"
    },
    "explanation": "インシデントを解決し、停止や品質低下したサービスをできるだけ早く戻します。原因を完全に解明する前でも復旧を優先する役割です。",
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am1-q21",
    "exam": "sa",
    "session": "am1",
    "year": 2012,
    "season": "autumn",
    "qNumber": 21,
    "type": "multiple-choice",
    "category": "サービスマネジメント",
    "topicTags": [
      "サービスマネジメント"
    ],
    "difficulty": 3,
    "question": "ITサービスマネジメントの可用性管理のKPIとして用いるものはどれか。",
    "choices": {
      "ア": "災害を想定した復旧テストの回数",
      "イ": "サービスの中断回数",
      "ウ": "性能不足に起因するインシデントの数",
      "エ": "目標を達成できなかったSLAの項目数"
    },
    "answer": "イ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "choiceExplanations": {
      "ア": "災害復旧テストの実施回数は継続性の準備状況を示す指標です。サービスが実際に中断せず使えたかという可用性そのものの指標とは異なります。",
      "イ": "サービスの中断回数を測れば、利用できない事象の発生頻度が分かります。停止時間などと併せ、可用性の維持・改善を評価する指標に使えます。",
      "ウ": "性能不足によるインシデント数は主に容量・能力面の管理の指標です。サービス中断全般の発生を数える可用性の指標より対象が限定されています。",
      "エ": "SLA未達の項目数はサービスレベル管理全体の指標です。性能なども含むため、可用性管理に直接対応する指標としては中断回数が適切です。"
    },
    "explanation": "サービスの中断回数を測れば、利用できない事象の発生頻度が分かります。停止時間などと併せ、可用性の維持・改善を評価する指標に使えます。",
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am1-q22",
    "exam": "sa",
    "session": "am1",
    "year": 2012,
    "season": "autumn",
    "qNumber": 22,
    "type": "multiple-choice",
    "category": "サービスマネジメント",
    "topicTags": [
      "サービスマネジメント"
    ],
    "difficulty": 3,
    "question": "システム監査人が負う責任はどれか。",
    "choices": {
      "ア": "監査結果の外部への開示",
      "イ": "監査対象システムの管理",
      "ウ": "監査報告会で指摘した問題点の改善",
      "エ": "監査報告書に記載した監査意見"
    },
    "answer": "エ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "choiceExplanations": {
      "ア": "監査結果を外部へ開示するかは組織の方針や権限に従い、監査人が当然に負う役割ではありません。監査人は自分が報告書に表明した監査意見に責任を負います。",
      "イ": "対象システムの管理は被監査部門などの責任であり、監査人が管理者になると独立性を損ないます。監査人の責任は、証拠に基づく監査意見を適切に表明することです。",
      "ウ": "指摘事項を改善する実施責任は経営者や被監査部門にあります。監査人は改善の状況を確認することはありますが、自らの監査意見について責任を負います。",
      "エ": "システム監査人は、監査の独立性と客観性を保ち、監査の結果として表明する監査意見に対して責任を負う。監査対象システムの管理や問題点の改善は、被監査部門の責任であり、監査人の責任範囲ではない。"
    },
    "explanation": "システム監査人は、監査の独立性と客観性を保ち、監査の結果として表明する監査意見に対して責任を負う。監査対象システムの管理や問題点の改善は、被監査部門の責任であり、監査人の責任範囲ではない。",
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am1-q23",
    "exam": "sa",
    "session": "am1",
    "year": 2012,
    "season": "autumn",
    "qNumber": 23,
    "type": "multiple-choice",
    "category": "経営戦略",
    "topicTags": [
      "経営戦略"
    ],
    "difficulty": 3,
    "question": "BPOを説明したものはどれか。",
    "choices": {
      "ア": "企業内の業務全体を対象として、業務プロセスを抜本的に見直すことによって、品質・コスト・スピードを改善し、競争優位性を確保すること",
      "イ": "災害や事故で被害を受けても、重要事業を中断させない、又は可能な限り中断期間を短くする仕組みを構築すること",
      "ウ": "社内業務のうちコアビジネス以外の業務の一部又は全部を、情報システムと併せて外部に委託することによって、経営資源をコアビジネスに集中させること",
      "エ": "プロジェクトを、戦略との適合性や費用対効果、リスクといった観点から評価を行い、情報化投資のバランスを管理し、最適化を図ること"
    },
    "answer": "ウ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "choiceExplanations": {
      "ア": "業務を抜本的に見直して品質や費用、速度を改善するのはBPRです。業務プロセスを外部の専門事業者へ委託するBPOとは異なります。",
      "イ": "災害などでも重要事業を継続・早期復旧できる仕組みは事業継続の取組です。非中核業務を外部に委託するBPOの説明ではありません。",
      "ウ": "BPOは業務プロセスを情報システムも含めて外部へ委託する方法です。非中核業務を委ね、自社の資源を中核事業へ集中させる狙いがあります。",
      "エ": "複数の投資を戦略適合性やリスク、効果から管理するのはポートフォリオ管理です。業務を外部へ委託するというBPOの方式とは異なります。"
    },
    "explanation": "BPOは業務プロセスを情報システムも含めて外部へ委託する方法です。非中核業務を委ね、自社の資源を中核事業へ集中させる狙いがあります。",
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am1-q24",
    "exam": "sa",
    "session": "am1",
    "year": 2012,
    "season": "autumn",
    "qNumber": 24,
    "type": "multiple-choice",
    "category": "開発技術",
    "topicTags": [
      "開発技術"
    ],
    "difficulty": 3,
    "question": "非機能要件に該当するものはどれか。",
    "choices": {
      "ア": "新しい業務の在り方をまとめた上で、業務上実現すべき要件",
      "イ": "業務の手順や入出力情報、ルールや制約などの要件",
      "ウ": "業務要件を実現するために必要なシステムの機能に関する要件",
      "エ": "ソフトウェアの信頼性、効率性など品質に関する要件"
    },
    "answer": "エ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "choiceExplanations": {
      "ア": "新しい業務のあり方と実現したい内容は業務要件です。システムに求める性能や信頼性などの品質を規定する非機能要件とは異なります。",
      "イ": "業務手順や入出力、ルールなどは業務要件を具体化した内容です。機能の実現時に要求される品質や制約を示す非機能要件とは異なります。",
      "ウ": "必要なシステム機能は機能要件です。非機能要件は機能が存在することだけでなく、性能や信頼性などどのような水準で動くかを示します。",
      "エ": "信頼性や効率性などは、提供する機能の品質に関わる非機能要件です。利用者の操作や業務処理という機能そのものとは分けて整理します。"
    },
    "explanation": "信頼性や効率性などは、提供する機能の品質に関わる非機能要件です。利用者の操作や業務処理という機能そのものとは分けて整理します。",
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am1-q25",
    "exam": "sa",
    "session": "am1",
    "year": 2012,
    "season": "autumn",
    "qNumber": 25,
    "type": "multiple-choice",
    "category": "システム戦略",
    "topicTags": [
      "システム戦略"
    ],
    "difficulty": 3,
    "question": "RFIを説明したものはどれか。",
    "choices": {
      "ア": "サービス提供者と顧客との間で、提供するサービスの内容,品質などに関する保証範囲やペナルティについてあらかじめ契約としてまとめた文書",
      "イ": "システムの調達に際して、調達側から技術的要件やサービスレベル要件を提示し,ベンダに対して、指定した期限内で効果的な実現策の提案を依頼する文書",
      "ウ": "ユーザ要件を実現するために、現在の状況において利用可能な技術・製品,ベンダにおける導入実績など実現手段に関する情報提供をベンダに依頼する文書",
      "エ": "要件定義との整合性を図り,ユーザと開発要員及び運用要員の共有物とするために、業務処理の概要,入出力情報の一覧、データフローなどをまとめた文書"
    },
    "answer": "ウ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "choiceExplanations": {
      "ア": "サービスの品質や責任などを合意した文書はSLAです。調達の前段階でベンダが持つ技術や導入実績を調べるRFIとは異なります。",
      "イ": "要件を示して具体的な実現案の提出を求めるのはRFPです。提案を評価する前の情報収集を目的とするRFIとは段階が異なります。",
      "ウ": "RFIは情報提供依頼書で、利用できる技術や製品、実績などの情報を集めます。調達方針や要件を具体化するための材料を得る文書です。",
      "エ": "業務処理や入出力、データフローを共有する資料は要件定義や設計に関する文書です。ベンダへ実現手段の情報を求める依頼書ではありません。"
    },
    "explanation": "RFIは情報提供依頼書で、利用できる技術や製品、実績などの情報を集めます。調達方針や要件を具体化するための材料を得る文書です。",
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am1-q26",
    "exam": "sa",
    "session": "am1",
    "year": 2012,
    "season": "autumn",
    "qNumber": 26,
    "type": "multiple-choice",
    "category": "経営戦略",
    "topicTags": [
      "経営戦略"
    ],
    "difficulty": 3,
    "question": "企業の競争戦略におけるフォロワ戦略はどれか。",
    "choices": {
      "ア": "上位企業の市場シェアを奪うことを目標に、製品、サービス、販売促進,流通チャネルなどのあらゆる面での差別化戦略をとる。",
      "イ": "潜在的な需要がありながら、大手企業が参入してこないような専門特化した市場に、限られた経営資源を集中する。",
      "ウ": "目標とする企業の戦略を観察し、迅速に模倣することで、開発や広告のコストを抑制し、市場での存続を図る。",
      "エ": "利潤,名声の維持・向上と最適市場シェアの確保を目標として,市場内の全ての顧客をターゲットにした全方位戦略をとる。"
    },
    "answer": "ウ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "choiceExplanations": {
      "ア": "上位企業からシェアを奪うため差別化するのは、リーダに挑むチャレンジャの戦略です。",
      "イ": "特定分野に資源を集中して大手との正面競争を避けるのは、ニッチャの戦略です。",
      "ウ": "上位企業の成功した施策を取り入れ、開発や広告の費用を抑えて市場での存続を図ります。",
      "エ": "市場全体を対象に首位の地位を維持するのは、リーダの全方位戦略です。"
    },
    "explanation": "フォロワは上位企業の製品や施策を観察し、成功した施策を追随します。先行開発や市場開拓に掛かる費用を抑えながら、市場に残る戦略です。",
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am1-q27",
    "exam": "sa",
    "session": "am1",
    "year": 2012,
    "season": "autumn",
    "qNumber": 27,
    "type": "multiple-choice",
    "category": "経営戦略",
    "topicTags": [
      "経営戦略"
    ],
    "difficulty": 3,
    "question": "技術は、理想とする技術を目指す過程において、導入期,成長期,成熟期,衰退期,そして次の技術フェーズに移行するという進化の過程をたどる。この技術進化過程を表すものとして、適切なものはどれか。",
    "choices": {
      "ア": "技術のSカーブ",
      "イ": "需要曲線",
      "ウ": "バスタブ曲線",
      "エ": "ラーニングカーブ"
    },
    "answer": "ア",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "choiceExplanations": {
      "ア": "技術は導入時の緩やかな進歩から成長期の急速な進歩へ進み、成熟で伸びが鈍ります。この推移をS字形の曲線として捉える説明が対応します。",
      "イ": "需要曲線は主に価格と需要量の関係を表します。時間や開発の進展に伴って技術が導入から成熟へ向かう過程を表すものではありません。",
      "ウ": "バスタブ曲線は製品の故障率が初期・偶発・摩耗の各時期にどう変わるかを示します。技術の性能が進化する過程の曲線とは異なります。",
      "エ": "ラーニングカーブは経験や累積生産量の増加で効率が高まる関係を示します。導入から成熟、次の技術への移行という進化過程とは異なります。"
    },
    "explanation": "技術は導入時の緩やかな進歩から成長期の急速な進歩へ進み、成熟で伸びが鈍ります。この推移をS字形の曲線として捉える説明が対応します。",
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am1-q28",
    "exam": "sa",
    "session": "am1",
    "year": 2012,
    "season": "autumn",
    "qNumber": 28,
    "type": "multiple-choice",
    "category": "経営戦略",
    "topicTags": [
      "経営戦略"
    ],
    "difficulty": 3,
    "question": "PLM (Product Lifecycle Management)の目的はどれか。",
    "choices": {
      "ア": "NC工作機械,自動搬送装置,倉庫などを有機的に結合し、コンピュータで集中管理することで多品種少量生産に対応できる生産の自動化を実現する。",
      "イ": "製品開発、製造,販売,保守、リサイクルに至る製造業のプロセスにおいて、製品に関連する情報を一元管理し、商品力向上やコスト低減を図る。",
      "ウ": "製品の生産計画に基づいてその生産に必要な資材の所要量を展開し、これを基準にして資材の需要とその発注時期を算出する。",
      "エ": "部品の供給から製品の販売までの一連のプロセスの情報をリアルタイムで交換することによって、在庫の削減とリードタイムの短縮を実現する。"
    },
    "answer": "イ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "choiceExplanations": {
      "ア": "機械、搬送装置、倉庫をまとめて管理し、生産を自動化する説明です。工場内の作業が中心で、製品の一生の情報管理ではありません。",
      "イ": "開発からリサイクルまで、同じ製品に関する情報をまとめます。部門が替わっても情報を使えて、改良や費用削減に役立ちます。",
      "ウ": "生産計画から必要な資材の数や発注日を求めるのはMRPです。主に材料の手配を扱い、製品の修理や回収までは扱いません。",
      "エ": "部品の供給から販売までの流れを管理するのはSCMです。ここでの中心は在庫や納期の改善で、製品の全期間の情報管理とは異なります。"
    },
    "explanation": "開発からリサイクルまで、同じ製品に関する情報をまとめます。部門が替わっても情報を使えて、改良や費用削減に役立ちます。",
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am1-q29",
    "exam": "sa",
    "session": "am1",
    "year": 2012,
    "season": "autumn",
    "qNumber": 29,
    "type": "multiple-choice",
    "category": "開発技術",
    "topicTags": [
      "開発技術"
    ],
    "difficulty": 3,
    "question": "親和図の特徴はどれか。",
    "choices": {
      "ア": "原因と結果を対比させた図式表現であり、不良原因の追及に用いられる。",
      "イ": "錯綜した問題点や、まとまっていない意見、アイディアなどを整理し、まとめるために用いられる。",
      "ウ": "二つ以上の変数の相互関係を表すのに役立つ。",
      "エ": "分布の形、目標値からのばらつき状態などから、製品の品質の状態が規格値に対して満足いくものかなどを判断するために用いられる。"
    },
    "answer": "イ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "choiceExplanations": {
      "ア": "不良の結果と、それを引き起こしそうな原因を枝にして並べるのは特性要因図です。自由に出た意見を近さで集める図とは違います。",
      "イ": "まとまっていない意見や案を一枚ずつ書き、意味の近さでグループを作ります。まとまりに名前を付けると、全体を整理できます。",
      "ウ": "二つの数値の関係を見るなら、例えば横軸と縦軸に置いて散布図を作ります。親和図が整理するのは、主に言葉で表した意見です。",
      "エ": "測定した値の分布やばらつきは、ヒストグラムなどで調べます。親和図は数の分布から規格内かを判断する図ではありません。"
    },
    "explanation": "まとまっていない意見や案を一枚ずつ書き、意味の近さでグループを作ります。まとまりに名前を付けると、全体を整理できます。",
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am1-q30",
    "exam": "sa",
    "session": "am1",
    "year": 2012,
    "season": "autumn",
    "qNumber": 30,
    "type": "multiple-choice",
    "category": "企業と法務",
    "topicTags": [
      "企業と法務"
    ],
    "difficulty": 3,
    "question": "国際的な標準として取り決められた会計基準であり、資本市場の国際化に対し、利害関係者からみた会計情報の比較可能性や均質性を担保するものはどれか。",
    "choices": {
      "ア": "GAAP",
      "イ": "IASB",
      "ウ": "IFRS",
      "エ": "SEC"
    },
    "answer": "ウ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "choiceExplanations": {
      "ア": "GAAPは一般に公正妥当と認められた会計原則を意味する呼称です。国際的な基準として固有の体系を指す設問ではIFRSが該当します。",
      "イ": "IASBは国際会計基準審議会という基準を設定する組織です。組織の名称と、その組織が策定する会計基準そのものを区別します。",
      "ウ": "IFRSは国際財務報告基準で、国際的な会計情報の比較可能性を高めるための基準体系です。会計基準を問う設問の説明に対応します。",
      "エ": "SECは米国証券取引委員会という監督機関です。国際的に比較可能な会計情報のための基準自体を表す名称ではありません。"
    },
    "explanation": "IFRSは国際財務報告基準で、国際的な会計情報の比較可能性を高めるための基準体系です。会計基準を問う設問の説明に対応します。",
    "explanationCoverage": "full"
  }
];
