// IPA公式問題冊子・解答例（2016年度秋期 高度試験共通 午前I）
import type { Question } from "@/lib/questions/types";

export const NW_QUESTIONS_2016_AUTUMN_AM1: Question[] = [
  {
    "id": "nw-2016a-am1-q1",
    "exam": "nw",
    "session": "am1",
    "year": 2016,
    "season": "autumn",
    "qNumber": 1,
    "type": "multiple-choice",
    "category": "基礎理論",
    "topicTags": [
      "二分法"
    ],
    "difficulty": 3,
    "question": "0≦x≦1の範囲で単調に増加する連続関数f(x)がf(0)＜0≦f(1)を満たすときに、区間内でf(x)＝0であるxの値を近似的に求めるアルゴリズムにおいて、(2)は何回実行されるか。\n\n【アルゴリズム】\n\n1. x₀←0、x₁←1とする。\n2. x←(x₀＋x₁)÷2とする。\n3. x₁−x＜0.001ならばxの値を近似値として終了する。\n4. f(x)≧0ならばx₁←xとして、そうでなければx₀←xとする。\n5. (2)に戻る。",
    "choices": {
      "ア": "10",
      "イ": "20",
      "ウ": "100",
      "エ": "1,000"
    },
    "answer": "ア",
    "explanation": "値が0になる場所を端と端で挟み、真ん中を調べて、その場所がある半分だけを残します。手順(3)のx₁−xは右端からその回の真ん中までの長さです。初回は1÷2、9回目は1÷512で約0.001953です。10回目は1÷1024で約0.000977となり、初めて0.001未満です。",
    "choiceExplanations": {
      "ア": "手順(2)で求めた真ん中から右端までの距離は、10回目に1÷1024になります。この回に初めて終了条件を満たします。",
      "イ": "20回目まで続ける必要はありません。9回目にはまだ0.001以上ですが、次の10回目は0.001より小さくなります。",
      "ウ": "毎回一定の長さを引くのではなく、残す区間を半分にします。距離は急速に小さくなるので、100回よりも早く止まります。",
      "エ": "0.001が1の1000分の1でも、1000回必要とは限りません。半分にする10回で距離が1÷1024になります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "isCalculation": true
  },
  {
    "id": "nw-2016a-am1-q2",
    "exam": "nw",
    "session": "am1",
    "year": 2016,
    "season": "autumn",
    "qNumber": 2,
    "type": "multiple-choice",
    "category": "基礎理論",
    "topicTags": [
      "有限オートマトン"
    ],
    "difficulty": 3,
    "question": "表は、入力記号の集合が{0, 1}、状態集合が{a, b, c, d}である有限オートマトンの状態遷移表である。長さ3以上の任意のビット列を左（上位ビット）から順に読み込んで最後が110で終わっているものを受理するには、どの状態を受理状態とすればよいか。\n\n| 現在の状態 | 入力0 | 入力1 |\n|---|---|---|\n| a | a | b |\n| b | c | d |\n| c | a | b |\n| d | c | d |",
    "choices": {
      "ア": "a",
      "イ": "b",
      "ウ": "c",
      "エ": "d"
    },
    "answer": "ウ",
    "explanation": "状態遷移表は、今の状態で0や1を読むと次にどこへ移るかを示します。末尾の1を一つ読むと、元の状態がaかcならb、bかdならdです。もう一つ1を読むと、そのbとdのどちらからもdへ進みます。最後の0でdからcへ進むため、末尾が110の列はすべてcに着きます。",
    "choiceExplanations": {
      "ア": "最初の状態が何であっても、最後の0を読む直前はdです。そこから0を読むとaではなくcに移ります。",
      "イ": "1を一つ読んだ段階ではbになる場合があります。ただしもう一つの1でdに移り、続く0でcになります。",
      "ウ": "1を二つ続けて読むと必ずdになり、0を読むとcです。なお、表の性質上、110以外の末尾でcに着く場合もあります。",
      "エ": "二つの1を読み終えた時点ではdです。設問はその後の0も読んだ最終状態を聞くので、もう一つ先を見ます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2016a-am1-q3",
    "exam": "nw",
    "session": "am1",
    "year": 2016,
    "season": "autumn",
    "qNumber": 3,
    "type": "multiple-choice",
    "category": "開発技術",
    "topicTags": [
      "ヒープソート"
    ],
    "difficulty": 3,
    "question": "ヒープソートの説明として、適切なものはどれか。",
    "choices": {
      "ア": "ある間隔おきに取り出した要素から成る部分列をそれぞれ整列し、更に間隔を詰めて同様の操作を行い、間隔が1になるまでこれを繰り返す。",
      "イ": "中間的な基準値を決めて、それよりも大きな値を集めた区分と、小さな値を集めた区分に要素を振り分ける。次に、それぞれの区分の中で同様な処理を繰り返す。",
      "ウ": "隣り合う要素を比較して、大小の順が逆であれば、それらの要素を入れ替えるという操作を繰り返す。",
      "エ": "未整列の部分を順序木にし、そこから最小値を取り出して整列済の部分に移す。この操作を繰り返して、未整列の部分を縮めていく。"
    },
    "answer": "エ",
    "explanation": "ヒープソートは、データを順序木（ヒープ）構造で表現し、その根にある最大値（または最小値）を取り出して整列済の部分に移す操作を繰り返すソートアルゴリズムである。これにより、未整列の部分が徐々に縮小され、最終的に全体が整列される。",
    "choiceExplanations": {
      "ア": "誤りです。間隔を詰めて部分列を整列するのはシェルソートであり、木の根から値を取り出す方法ではありません。",
      "イ": "誤りです。基準値で大きい群と小さい群に分割するのはクイックソートで、ヒープを使う手法とは違います。",
      "ウ": "誤りです。隣り合う値を交換して整列するのはバブルソートであり、木の性質を使った最小値の取出しではありません。",
      "エ": "正しいです。未整列部分をヒープとして管理し、最小値を取り出すたびに木を再構成して整列を進めます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2016a-am1-q4",
    "exam": "nw",
    "session": "am1",
    "year": 2016,
    "season": "autumn",
    "qNumber": 4,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [
      "メモリインタリーブ"
    ],
    "difficulty": 3,
    "question": "メモリインタリーブの目的として、適切なものはどれか。",
    "choices": {
      "ア": "同一のバンクに連続してアクセスしたとき,アクセス時間を短くする。",
      "イ": "同一のバンクの連続したアドレスにアクセスしたとき、キャッシュミス発生時のアクセス時間を短くする。",
      "ウ": "一つのバンクが故障しても、システムが停止しないようにする。",
      "エ": "複数のバンクに割り振った連続したアドレスにアクセスしたとき、アクセス時間を短くする。"
    },
    "answer": "エ",
    "explanation": "メモリインタリーブは、主記憶を複数のバンクに分割し、連続したアドレスを異なるバンクに割り当てることで、複数のバンクに同時にアクセスできるようにする技術である。これにより、連続したデータへのアクセス要求に対して、データ転送の並列性を高め、実効的なアクセス時間を短縮することが可能となる。",
    "choiceExplanations": {
      "ア": "誤りです。同じバンクへの連続アクセスではそのバンクの処理待ちが生じ、分散による並列動作を利用できません。",
      "イ": "誤りです。同一バンクの連続領域にまとめるとバンク間の重なりを利用できず、キャッシュミスの有無が目的ではありません。",
      "ウ": "誤りです。バンクの故障に備える冗長化ではなく、正常動作時のメモリアクセスを高速化する仕組みです。",
      "エ": "正しいです。連続アドレスを異なるバンクへ割り振り、各バンクのアクセスを並行させて待ち時間を減らします。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2016a-am1-q5",
    "exam": "nw",
    "session": "am1",
    "year": 2016,
    "season": "autumn",
    "qNumber": 5,
    "type": "multiple-choice",
    "category": "サービスマネジメント",
    "topicTags": [
      "稼働率"
    ],
    "difficulty": 3,
    "question": "あるシステムにおいて,MTBF と MTTR がともに1.5倍になったとき,アベイラビリティ(稼働率)は何倍になるか。",
    "choices": {
      "ア": "2/3",
      "イ": "1.5",
      "ウ": "2.25",
      "エ": "変わらない"
    },
    "answer": "エ",
    "explanation": "アベイラビリティ（稼働率）は、MTBF / (MTBF + MTTR) で計算される。MTBFとMTTRがともに1.5倍になった場合、新しいアベイラビリティは (1.5 * MTBF) / (1.5 * MTBF + 1.5 * MTTR) となる。分子と分母から1.5を約分できるため、元の式と値は変わらない。",
    "choiceExplanations": {
      "ア": "誤りです。修復時間だけが増えるわけではなく、故障間隔も同時に増えるため、稼働率が３分の２にはなりません。",
      "イ": "誤りです。ＭＴＢＦは１．５倍でも、分母のＭＴＴＲも同じ倍率になるので、稼働率だけを１．５倍にはできません。",
      "ウ": "誤りです。二つの時間の倍率を掛ける式ではなく、時間の比率で求めるため２．２５倍にはなりません。",
      "エ": "正しいです。分子と分母から１．５をくくって消去でき、正常稼働と修復の時間割合は変わりません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "isCalculation": true
  },
  {
    "id": "nw-2016a-am1-q6",
    "exam": "nw",
    "session": "am1",
    "year": 2016,
    "season": "autumn",
    "qNumber": 6,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [
      "主記憶管理"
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
    "explanation": "ガーベジコレクションは、不要になったヒープ領域を回収して再利用できるようにする仕組みです。到達可能性に基づく方式では、実行中の関数のローカル変数やグローバル変数などを起点に参照をたどります。互いを参照するオブジェクトでも、起点からどちらにも到達できなければ回収されます。自動回収はメモリリークのリスクを軽減しますが、使い終わったオブジェクトへの参照を保持し続けると、到達可能なままなので回収されません。",
    "choiceExplanations": {
      "ア": "誤りです。空き領域を集約するのはコンパクションであり、要求量に応じて区画を作る可変区画方式とは違います。",
      "イ": "正しいです。実行中のプログラムから到達できなくなったオブジェクトなどが使うヒープ領域を回収し、再利用できるようにします。",
      "ウ": "誤りです。格納位置の変更は動的再配置に関する説明で、必要なモジュールを結び付ける動的リンキングではありません。",
      "エ": "誤りです。必要になったモジュールの読込みは動的ローディングであり、主記憶上の位置を変える動的再配置ではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2016a-am1-q7",
    "exam": "nw",
    "session": "am1",
    "year": 2016,
    "season": "autumn",
    "qNumber": 7,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [
      "論理回路"
    ],
    "difficulty": 3,
    "question": "次の条件を満足する論理回路はどれか。\n[条件]\n階段の上下にあるスイッチ A又はBで、一つの照明を点灯・消灯する。すなわち,一方のスイッチの状態にかかわらず、他方のスイッチで照明を点灯・消灯できる。\n\n論理回路への入力はスイッチAとスイッチB、出力は照明です。",
    "choices": {
      "ア": "AND",
      "イ": "NAND",
      "ウ": "NOR",
      "エ": "XOR"
    },
    "answer": "エ",
    "explanation": "正答はエです。XORは二つの入力が異なると1、同じなら0を出力する排他的論理和です。B=0に固定すると出力はAと同じ、B=1に固定するとAの反転になるため、どちらの場合もAを切り替えれば出力が反転します。Aを固定してBを操作しても同様です。ANDは一方が0なら他方を変えても0、NANDは一方が0なら常に1、NORは一方が1なら常に0なので条件を満たしません。どちらのスイッチからも現在の点灯・消灯状態を反転できるという要件を、全ての入力状態について確認します。",
    "choiceExplanations": {
      "ア": "誤りです。ＡＮＤでは一方が０だと他方を切り替えても出力は０のままなので、照明を切り替えられません。",
      "イ": "誤りです。ＮＡＮＤでは一方が０だと出力が１に固定され、他方のスイッチだけで点灯と消灯を切り替えられません。",
      "ウ": "誤りです。ＮＯＲでは一方が１だと出力が０に固定され、もう一方の切替えが照明に反映されません。",
      "エ": "正しいです。ＸＯＲは入力が異なると１、等しいと０なので、どちらの入力を変えても必ず出力が反転します。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2016a-am1-q8",
    "exam": "nw",
    "session": "am1",
    "year": 2016,
    "season": "autumn",
    "qNumber": 8,
    "type": "multiple-choice",
    "category": "ネットワーク",
    "topicTags": [
      "Web標準"
    ],
    "difficulty": 3,
    "question": "動画や音声などのマルチメディアコンテンツのレイアウトや再生のタイミングをXML フォーマットで記述するための W3C 勧告はどれか。",
    "choices": {
      "ア": "Ajax",
      "イ": "CSS",
      "ウ": "SMIL",
      "エ": "SVG"
    },
    "answer": "ウ",
    "explanation": "SMIL（Synchronized Multimedia Integration Language）は、W3Cによって策定されたXMLベースの言語であり、動画、音声、テキスト、画像などの複数のメディア要素の時間軸での同期再生や、画面上でのレイアウトを記述するために用いられる。",
    "choiceExplanations": {
      "ア": "誤りです。Ａｊａｘは非同期通信などで画面を更新する実装手法で、メディアの再生時間を記述する勧告ではありません。",
      "イ": "誤りです。ＣＳＳは文書の見栄えを指定する仕組みであり、設問が問うマルチメディアの同期記述言語ではありません。",
      "ウ": "正しいです。ＳＭＩＬは映像や音声などの提示位置や時間関係をＸＭＬで表し、複数のメディアを同期させます。",
      "エ": "誤りです。ＳＶＧは主にベクトル画像をＸＭＬで記述する形式で、設問のメディア同期を目的とする言語とは異なります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2016a-am1-q9",
    "exam": "nw",
    "session": "am1",
    "year": 2016,
    "season": "autumn",
    "qNumber": 9,
    "type": "multiple-choice",
    "category": "データベース",
    "topicTags": [
      "B+木"
    ],
    "difficulty": 3,
    "question": "B+木インデックスが定義されている候補キーを利用して,1件のデータを検索するとき、データ総件数Xに対するB+木インデックスを格納するノードへのアクセス回数のオーダを表す式はどれか。",
    "choices": {
      "ア": "√X",
      "イ": "logX",
      "ウ": "X",
      "エ": "X!"
    },
    "answer": "イ",
    "explanation": "B+木は平衡木の一種であり、データ総件数Xに対して木の深さは対数関数（logX）に比例する。B+木インデックスを用いたデータ検索では、ルートノードから目的のデータを格納するリーフノードまでたどる必要があるため、ノードへのアクセス回数はこの木の深さのオーダとなる。",
    "choiceExplanations": {
      "ア": "誤りです。平方根の増加ではなく、分岐数に応じて各段で探索対象を絞るため、木の高さの増え方は対数です。",
      "イ": "正しいです。候補キーを根からリーフまでたどる段数は、分岐数を底とした件数の対数に比例します。",
      "ウ": "誤りです。全件を順に走査する場合の線形の増加であり、木の索引を使って１件を特定する処理とは異なります。",
      "エ": "誤りです。階乗は件数増加に対して極めて急に増える式であり、木の高さに沿って探索する回数を表しません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2016a-am1-q10",
    "exam": "nw",
    "session": "am1",
    "year": 2016,
    "season": "autumn",
    "qNumber": 10,
    "type": "multiple-choice",
    "category": "データベース",
    "topicTags": [
      "ロールフォワード"
    ],
    "difficulty": 3,
    "question": "DBMSをシステム障害発生後に再立上げするとき、ロールフォワードすべきトランザクションとロールバックすべきトランザクションの組合せとして、適切なものはどれか。ここで、トランザクションの中で実行される処理内容は次のとおりとする。",
    "choices": {
      "ア": "ロールフォワード：T2、T5／ロールバック：T6",
      "イ": "ロールフォワード：T2、T5／ロールバック：T3、T6",
      "ウ": "ロールフォワード：T1、T2、T5／ロールバック：T6",
      "エ": "ロールフォワード：T1、T2、T5／ロールバック：T3、T6"
    },
    "answer": "ア",
    "explanation": "コミットは変更を確定することです。図のチェックポイントより後に確定した更新を反映し直すのがロールフォワードで、T2とT5が該当します。障害時に確定していなかった更新を戻すロールバックはT6です。T3とT4は読み取りだけで、取り消す更新がありません。",
    "choiceExplanations": {
      "ア": "T2とT5はチェックポイント後、障害の前に更新を確定しています。T6はまだ確定していない更新を取り消します。",
      "イ": "T3は障害時まで確定していませんが、表のWriteは0です。読み取っただけなので、取り消す更新はありません。",
      "ウ": "T1が確定したのはチェックポイントより前です。T2、T5と異なり、その後の更新を反映する対象ではありません。",
      "エ": "T1はチェックポイント前に確定済みで、T3は読取り専用です。したがって追加した二つはどちらも復旧の更新対象になりません。"
    },
    "explanationCoverage": "full",
    "hasImage": true,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "imageUrls": [
      "/questions/ipa-20261119/sc-2016a-am1-q10.png"
    ],
    "imageAltTexts": [
      "T1・T2はRead 10回、Write 20回。T3・T4はRead 100回。T5・T6はRead 20回、Write 10回。T1はチェックポイント前、T2とT5はチェックポイント後から障害前までにコミット。T3・T4・T6は障害時点で未コミット。"
    ]
  },
  {
    "id": "nw-2016a-am1-q11",
    "exam": "nw",
    "session": "am1",
    "year": 2016,
    "season": "autumn",
    "qNumber": 11,
    "type": "multiple-choice",
    "category": "ネットワーク",
    "topicTags": [
      "ARP"
    ],
    "difficulty": 3,
    "question": "TCP/IP ネットワークにおける ARP の説明として,適切なものはどれか。",
    "choices": {
      "ア": "IPアドレスから MACアドレスを得るプロトコルである。",
      "イ": "IPネットワークにおける誤り制御のためのプロトコルである。",
      "ウ": "ゲートウェイ間のホップ数によって経路を制御するプロトコルである。",
      "エ": "端末に対して動的にIPアドレスを割り当てるためのプロトコルである。"
    },
    "answer": "ア",
    "explanation": "ARP（Address Resolution Protocol）は、IPアドレスに対応するMACアドレス（物理アドレス）を解決するためのプロトコルである。TCP/IPネットワークにおいて、同じネットワークセグメント内のデバイスが通信する際に、IPパケットを適切なMACアドレスを持つ宛先に送信するために利用される。",
    "choiceExplanations": {
      "ア": "正しいです。指定したＩＰアドレスを持つ機器のＭＡＣアドレスを問い合わせ、フレームを送るための情報を得ます。",
      "イ": "誤りです。ＩＰのエラーや制御情報の通知はＩＣＭＰの役割で、ＩＰからＭＡＣを得るＡＲＰとは異なります。",
      "ウ": "誤りです。ホップ数による経路選択はＲＩＰなどの経路制御の説明であり、リンク内のアドレス解決ではありません。",
      "エ": "誤りです。ＩＰアドレスの動的割当てはＤＨＣＰの役割で、割当て済みのＩＰからＭＡＣを調べるＡＲＰとは違います。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2016a-am1-q12",
    "exam": "nw",
    "session": "am1",
    "year": 2016,
    "season": "autumn",
    "qNumber": 12,
    "type": "multiple-choice",
    "category": "ネットワーク",
    "topicTags": [
      "ネットワークセキュリティ"
    ],
    "difficulty": 3,
    "question": "IPv6 において、拡張ヘッダを利用することによって実現できるセキュリティ機能はどれか。",
    "choices": {
      "ア": "URL フィルタリング機能",
      "イ": "暗号化機能",
      "ウ": "ウイルス検疫機能",
      "エ": "情報漏えい検知機能"
    },
    "answer": "イ",
    "explanation": "IPv6では、IPsecのESPを使うと、IPパケットが運ぶデータを暗号化できます。ESPはIPv6の拡張ヘッダの一つです。拡張ヘッダの仕組みそのものが通信を暗号化するわけではなく、ESPを用いて保護する通信を設定します。",
    "choiceExplanations": {
      "ア": "誤りです。ＵＲＬの許可や拒否はＷｅｂアクセスの内容を判断する処理で、ＩＰｖ６拡張ヘッダが提供する機能ではありません。",
      "イ": "正しいです。ＥＳＰなどを用いることで通信データの暗号化を実現でき、ネットワーク層で機密性を保護できます。",
      "ウ": "誤りです。ウイルス検疫は端末やファイルの感染状況などを検査する処理で、拡張ヘッダだけで実現する機能ではありません。",
      "エ": "誤りです。情報漏えいの検知は内容や操作を監視する仕組みで、ＩＰｖ６拡張ヘッダによる暗号化機能とは別です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2016a-am1-q13",
    "exam": "nw",
    "session": "am1",
    "year": 2016,
    "season": "autumn",
    "qNumber": 13,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [
      "チャレンジレスポンス認証"
    ],
    "difficulty": 3,
    "question": "チャレンジレスポンス認証方式の特徴はどれか。",
    "choices": {
      "ア": "TLSによって、クライアント側で固定パスワードを暗号化して送信する。",
      "イ": "端末のシリアル番号を、クライアント側で秘密鍵を使って暗号化して送信する。",
      "ウ": "トークンという装置が自動的に表示する、認証のたびに異なるデータをパスワードとして送信する。",
      "エ": "利用者が入力したパスワードと、サーバから送られたランダムなデータとをクライアント側で演算し、その結果を送信する。"
    },
    "answer": "エ",
    "explanation": "チャレンジレスポンス認証は、サーバがクライアントにランダムな文字列（チャレンジ）を送信し、クライアントがそのチャレンジとパスワードを用いて演算した結果（レスポンス）を返送することで認証を行う。これにより、パスワード自体をネットワーク上に流すことなく、盗聴によるパスワード漏洩のリスクを低減できる。",
    "choiceExplanations": {
      "ア": "誤りです。固定パスワードをＴＬＳで保護して送る方式であり、サーバの問合せ値から応答を作る説明ではありません。",
      "イ": "誤りです。固定的な端末番号の暗号化だけでは、認証ごとに新しいチャレンジを使う応答計算になっていません。",
      "ウ": "誤りです。トークンが表示するワンタイムパスワードの説明で、サーバの問合せを入力とする点が示されていません。",
      "エ": "正しいです。サーバのランダムなチャレンジとパスワードから応答を演算し、その結果を返して本人確認を行います。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2016a-am1-q14",
    "exam": "nw",
    "session": "am1",
    "year": 2016,
    "season": "autumn",
    "qNumber": 14,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [
      "認証デバイス"
    ],
    "difficulty": 3,
    "question": "アクセス制御に用いる認証デバイスの特徴に関する記述のうち、適切なものはどれか。",
    "choices": {
      "ア": "USB メモリにディジタル証明書を組み込み、認証デバイスとする場合は、利用するPCのMACアドレスを組み込む必要がある。",
      "イ": "成人には虹彩の経年変化がなく、虹彩認証では,認証デバイスでのパターン更新がほとんど不要である。",
      "ウ": "静電容量方式の指紋認証デバイスでは,LED 照明を設置した室内において正常に認証できなくなる可能性がある。",
      "エ": "認証に利用する接触型 IC カードは、カード内のコイルの誘導起電力を利用している。"
    },
    "answer": "イ",
    "explanation": "虹彩認証は、個人の虹彩パターンを利用する生体認証の一つである。人間の虹彩パターンは2歳頃までに形成されると、その後は病気や怪我がない限り生涯にわたってほとんど変化しないため、一度登録すれば認証デバイスでのパターン更新が不要であるという利点を持つ。",
    "choiceExplanations": {
      "ア": "誤りです。証明書を使う認証にＰＣのＭＡＣアドレスの組込みは必須ではなく、証明書と鍵で認証できます。",
      "イ": "正しいです。虹彩の特徴は成人では安定しているという設問の前提に対応し、登録パターンの頻繁な更新を要しません。",
      "ウ": "誤りです。静電容量方式は指先の電気的な差を捉えるため、照明の影響を受ける光学方式との混同です。",
      "エ": "誤りです。コイルによる誘導給電は非接触型カードの特徴であり、接触型は接点を通じて給電や通信を行います。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2016a-am1-q15",
    "exam": "nw",
    "session": "am1",
    "year": 2016,
    "season": "autumn",
    "qNumber": 15,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [
      "ハイブリッド暗号"
    ],
    "difficulty": 3,
    "question": "OpenPGPやS/MIME において用いられるハイブリッド暗号方式の特徴はどれか。",
    "choices": {
      "ア": "暗号通信方式として IPsec と TLS を選択可能にすることによって利用者の利便性を高める。",
      "イ": "公開鍵暗号方式と共通鍵暗号方式を組み合わせることによって鍵管理コストと処理性能の両立を図る。",
      "ウ": "複数の異なる共通鍵暗号方式を組み合わせることによって処理性能を高める。",
      "エ": "複数の異なる公開鍵暗号方式を組み合わせることによって安全性を高める。"
    },
    "answer": "イ",
    "explanation": "ハイブリッド暗号方式は、高速な共通鍵暗号方式と、鍵の安全な受け渡しが可能な公開鍵暗号方式のそれぞれの利点を組み合わせたものである。通信データ本体の暗号化には処理速度の速い共通鍵暗号方式を用い、その共通鍵の配送には公開鍵暗号方式を利用することで、安全性と処理性能の両立を図っている。",
    "choiceExplanations": {
      "ア": "誤りです。ＩＰｓｅｃかＴＬＳかを選ぶ機能の説明ではなく、一つの暗号処理で公開鍵と共通鍵を組み合わせます。",
      "イ": "正しいです。本文を高速な共通鍵で暗号化し、その鍵を公開鍵暗号で保護して渡すことで、速度と鍵配送を両立します。",
      "ウ": "誤りです。共通鍵方式同士を複数使うことではなく、共通鍵暗号と公開鍵暗号の長所を組み合わせる方式です。",
      "エ": "誤りです。公開鍵方式だけを重ねるのではなく、大量の本文の処理には高速な共通鍵方式を用いる点が特徴です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2016a-am1-q16",
    "exam": "nw",
    "session": "am1",
    "year": 2016,
    "season": "autumn",
    "qNumber": 16,
    "type": "multiple-choice",
    "category": "開発技術",
    "topicTags": [
      "ユースケース図"
    ],
    "difficulty": 3,
    "question": "UMLのユースケース図の説明はどれか。",
    "choices": {
      "ア": "外部からのトリガに応じて、オブジェクトの状態がどのように遷移するかを表現する。",
      "イ": "クラスと関連から構成され、システムの静的な構造を表現する。",
      "ウ": "システムとアクタの相互作用を表現する。",
      "エ": "データの流れに注目してシステムの機能を表現する。"
    },
    "answer": "ウ",
    "explanation": "UMLのユースケース図は、システムが提供する機能（ユースケース）と、その機能を利用する外部の存在（アクタ）との間の相互作用を表現する。これにより、システムの機能要件を外部の視点から明確にし、システムが「何を」提供するかを理解しやすくする。",
    "choiceExplanations": {
      "ア": "誤りです。イベントを受けた状態の変化を表すのは状態遷移に関する図で、アクタと機能の対応を表す図ではありません。",
      "イ": "誤りです。クラスとクラス間の関連で静的構造を表すのはクラス図で、利用者から見た機能の図ではありません。",
      "ウ": "正しいです。利用者や外部システムをアクタとし、それぞれが利用するシステムの機能との相互作用を表現します。",
      "エ": "誤りです。データの流れを中心に処理を表すのはＤＦＤであり、ユースケース図のアクタと機能の表現とは異なります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2016a-am1-q17",
    "exam": "nw",
    "session": "am1",
    "year": 2016,
    "season": "autumn",
    "qNumber": 17,
    "type": "multiple-choice",
    "category": "企業と法務",
    "topicTags": [
      "使用許諾"
    ],
    "difficulty": 3,
    "question": "自社開発したソフトウェアの他社への使用許諾に関する説明として、適切なものはどれか。",
    "choices": {
      "ア": "使用許諾対象が特許で保護された技術を使っていないソフトウェアであっても、使用許諾することは可能である。",
      "イ": "既に自社の製品に搭載して販売していると、ソフトウェア単体では使用許諾対象にできない。",
      "ウ": "既にハードウェアと組み合わせて特許を取得していると、ソフトウェア単体では使用許諾対象にできない。",
      "エ": "ソースコードを無償で使用許諾すると,無条件でオープンソースソフトウェアになる。"
    },
    "answer": "ア",
    "explanation": "ソフトウェアは著作権法によって保護される著作物であり、特許権とは保護の対象が異なる。したがって、特許で保護された技術を使用していないソフトウェアであっても、著作権に基づいてその利用を許諾することは可能である。",
    "choiceExplanations": {
      "ア": "正しいです。特許技術を利用しないソフトウェアでも、著作権者などが利用条件を定めて他社へ許諾できます。ソフトウェアの使用許諾と特許、公開方法は別に考えます。",
      "イ": "誤りです。自社製品に搭載して販売した事実だけで、他社へソフトウェア単体の使用を許諾できなくなるわけではありません。ソフトウェアの使用許諾と特許、公開方法は別に考えます。",
      "ウ": "誤りです。関連する特許があっても単体の使用許諾は可能であり、特許の存在だけを禁止理由にはできません。ソフトウェアの使用許諾と特許、公開方法は別に考えます。",
      "エ": "誤りです。無償の使用許諾だけでは再配布や改変などの条件は決まらず、無条件でオープンソースにはなりません。ソフトウェアの使用許諾と特許、公開方法は別に考えます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2016a-am1-q18",
    "exam": "nw",
    "session": "am1",
    "year": 2016,
    "season": "autumn",
    "qNumber": 18,
    "type": "multiple-choice",
    "category": "プロジェクトマネジメント",
    "topicTags": [
      "変更管理"
    ],
    "difficulty": 3,
    "question": "PMBOK の統合変更管理プロセスにおいて,プロジェクトのプロダクト,サービス,所産,構成要素などに対する変更と実施状況を記録・報告したり,要求事項への適合性を検証する活動を支援したりする活動はどれか。",
    "choices": {
      "ア": "アーンド・バリュー・マネジメント",
      "イ": "コンフィギュレーション・マネジメント",
      "ウ": "コンフリクト・マネジメント",
      "エ": "ポートフォリオマネジメント"
    },
    "answer": "イ",
    "explanation": "コンフィギュレーション・マネジメント（構成管理）は、プロジェクトのプロダクトや成果物に対する変更を識別、記録、管理し、その状態を報告するとともに、要求事項への適合性を検証する活動を支援する。これは、プロジェクトの成果物の整合性を維持するために不可欠なプロセスである。",
    "choiceExplanations": {
      "ア": "誤りです。出来高、計画価値、実コストで費用と進捗を測るＥＶＭで、構成要素の変更記録を管理する活動ではありません。",
      "イ": "正しいです。構成要素の変更と実施状況を追跡し、要求との適合確認を支える構成管理に当たります。",
      "ウ": "誤りです。コンフリクト管理は対立や意見の不一致を調整する活動で、成果物の構成や変更履歴の管理ではありません。",
      "エ": "誤りです。投資やプロジェクト群の最適な配分を考える管理で、個々の構成要素への変更を追跡する管理ではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2016a-am1-q19",
    "exam": "nw",
    "session": "am1",
    "year": 2016,
    "season": "autumn",
    "qNumber": 19,
    "type": "multiple-choice",
    "category": "プロジェクトマネジメント",
    "topicTags": [
      "クリティカルパス"
    ],
    "difficulty": 3,
    "question": "あるプロジェクトの作業が図のとおり計画されているとき、最短日数で終了するためには、作業 Hはプロジェクトの開始から遅くとも何日後に開始しなければならないか。",
    "choices": {
      "ア": "12",
      "イ": "14",
      "ウ": "18",
      "エ": "21"
    },
    "answer": "エ",
    "explanation": "作業が合流する丸では、全部の先行作業を待ちます。丸4にはAとDで8＋10＝18日、BとEで5＋9＝14日掛かるので、18日で着きます。そこからGに12日掛かり、全体は30日です。Hを始めてからIまでに5＋4＝9日掛かります。全体の30日から9日を引くと、Hは遅くとも開始から21日後です。",
    "choiceExplanations": {
      "ア": "12日後には作業Cが終わりますが、Hの前には丸4からの点線もあります。Hは丸4が完了する18日より前には始められません。",
      "イ": "14日はBとEの合計です。丸4にはAとDの経路も入り、そちらは18日掛かります。Hの最遅開始は14日ではありません。",
      "ウ": "Hが最も早く開始できるのは18日後です。そこから9日で終点に着き、全体が終わる30日まで3日の余裕があります。",
      "エ": "全体の最短はGの経路が決める30日です。HとIに必要な9日を残すので、Hの最遅開始は30−9＝21日後です。"
    },
    "explanationCoverage": "full",
    "hasImage": true,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "imageUrls": [
      "/questions/ipa-20261119/sc-2016a-am1-q19.png"
    ],
    "isCalculation": true,
    "imageAltTexts": [
      "結合点間の作業と日数は、1→2がA（8日）、1→3がB（5日）、1→5がC（12日）、2→4がD（10日）、3→4がE（9日）、2→7がF（8日）、4→7がG（12日）、5→6がH（5日）、6→7がI（4日）。4→5はダミー作業。"
    ]
  },
  {
    "id": "nw-2016a-am1-q20",
    "exam": "nw",
    "session": "am1",
    "year": 2016,
    "season": "autumn",
    "qNumber": 20,
    "type": "multiple-choice",
    "category": "プロジェクトマネジメント",
    "topicTags": [
      "作業配分モデル"
    ],
    "difficulty": 3,
    "question": "過去のプロジェクトの開発実績から構築した作業配分モデルがある。システム要件定義からシステム内部設計までをモデルどおりに進めて 228 日で完了し、プログラム開発を開始した。現在,200 本のプログラムのうち 100本のプログラム開発を完了し、残りの 100 本は未着手の状況である。プログラム開発以降もモデルどおりに進捗すると仮定するとき、プロジェクトの完了まで、あと何日掛かるか。ここで,各プログラムの開発に掛かる工数及び期間は、全てのプログラムで同一であるものとする。",
    "choices": {
      "ア": "140",
      "イ": "150",
      "ウ": "161",
      "エ": "172"
    },
    "answer": "イ",
    "explanation": "期間比は、全体の日数のうち各工程が占める割合です。要件定義から内部設計までは0.25＋0.21＋0.11＝0.57で、228日です。全体は228÷0.57＝400日です。残りはプログラム開発の半分、システム結合、システムテストです。400×(0.11÷2＋0.11＋0.21)＝150日です。",
    "choiceExplanations": {
      "ア": "工程に必要な人の作業量を表す工数比と、経過日数の期間比を混同しないようにします。期間比から出る残りは150日です。",
      "イ": "開発の全期間は44日なので半分が残り22日です。結合の44日とテストの84日も必要で、計150日です。",
      "ウ": "未着手のプログラムは200本のうち100本です。開発の残りを半分の22日として、後続工程の44日と84日を足します。",
      "エ": "172日は400−228で、プログラム開発を始める前に残っていた日数です。既に半分の22日分が終わっています。"
    },
    "explanationCoverage": "full",
    "hasImage": true,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "imageUrls": [
      "/questions/ipa-20261119/sc-2016a-am1-q20.png"
    ],
    "isCalculation": true,
    "imageAltTexts": [
      "作業配分モデル。工程順はシステム要件定義、システム外部設計、システム内部設計、プログラム開発、システム結合、システムテスト。工数比は順に0.17、0.21、0.16、0.16、0.11、0.19。期間比は順に0.25、0.21、0.11、0.11、0.11、0.21。"
    ]
  },
  {
    "id": "nw-2016a-am1-q21",
    "exam": "nw",
    "session": "am1",
    "year": 2016,
    "season": "autumn",
    "qNumber": 21,
    "type": "multiple-choice",
    "category": "サービスマネジメント",
    "topicTags": [
      "差分バックアップ"
    ],
    "difficulty": 3,
    "question": "次の処理条件で磁気ディスクに保存されているファイルを磁気テープにバックアップするとき、バックアップの運用に必要な磁気テープは最少で何本か。\n〔処理条件〕\n(1) 毎月初日(1日)にフルバックアップを取る。フルバックアップは1本の磁気テープに1回分を記録する。\n(2) フルバックアップを取った翌日から次のフルバックアップまでは、毎日,差分バックアップを取る。差分バックアップは、差分バックアップ用としてフルバックアップとは別の磁気テープに追記録し、1本に1か月分を記録する。\n(3) 常に6か月前の同一日までのデータについて、指定日の状態にファイルを復元できるようにする。ただし、6か月前の月に同一日が存在しない場合は,当該月の末日までのデータについて,指定日の状態にファイルを復元できるようにする(例:本日が10月31日の場合は,4月30日までのデータについて、指定日の状態にファイルを復元できるようにする)。",
    "choices": {
      "ア": "12",
      "イ": "13",
      "ウ": "14",
      "エ": "15"
    },
    "answer": "ウ",
    "explanation": "6か月前の同一日までのデータを復元するには、当月を含めて過去7か月分のフルバックアップテープと、当月を含めて過去7か月分の差分バックアップテープをそれぞれ保持する必要がある。したがって、7本（フル）＋7本（差分）＝14本が最少で必要となる。",
    "choiceExplanations": {
      "ア": "誤りです。６組では月の途中に６か月前の同一日へ戻せず、最も古い対象月のバックアップが不足します。",
      "イ": "誤りです。フルと差分は月ごとに各１本必要で、７か月分の１４本に対して１本足りません。",
      "ウ": "正しいです。７か月についてフル１本と差分１本の組を保管するので、２×７＝１４本で条件を満たします。",
      "エ": "誤りです。７か月分の１４本で基点と日ごとの差分を保持でき、もう１本は処理条件から要求されません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "isCalculation": true
  },
  {
    "id": "nw-2016a-am1-q22",
    "exam": "nw",
    "session": "am1",
    "year": 2016,
    "season": "autumn",
    "qNumber": 22,
    "type": "multiple-choice",
    "category": "企業と法務",
    "topicTags": [
      "IT統制"
    ],
    "difficulty": 3,
    "question": "金融庁の“財務報告に係る内部統制の評価及び監査に関する実施基準”における“ITへの対応”に関する記述のうち、適切なものはどれか。",
    "choices": {
      "ア": "IT環境とは、企業内部に限られた範囲での IT の利用状況である。",
      "イ": "ITの統制は、ITに係る全般統制及びITに係る業務処理統制から成る。",
      "ウ": "IT の利用によって統制活動を自動化している場合、当該統制活動は有効であると評価される。",
      "エ": "IT を利用せず手作業だけで内部統制を運用している場合、直ちに内部統制の不備となる。"
    },
    "answer": "イ",
    "explanation": "金融庁の「財務報告に係る内部統制の評価及び監査に関する実施基準」において、ITに関する統制は「ITに係る全般統制」と「ITに係る業務処理統制」の二つに大別される。これらはそれぞれITシステム全体の運用・管理と個別の業務処理におけるITの利用に関する統制を指す。",
    "choiceExplanations": {
      "ア": "誤りです。ＩＴ環境は企業内部の利用状況だけに限定されず、外部環境との関係も踏まえて考える必要があります。",
      "イ": "正しいです。ＩＴ基盤を支える全般統制と、個々の業務処理に組み込む業務処理統制から成るという分類です。",
      "ウ": "誤りです。自動化されていても設定や処理内容、運用が不適切なら有効とはいえず、評価が必要です。",
      "エ": "誤りです。手作業でも目的に合う統制は可能であり、ＩＴを使わないという理由だけで不備にはなりません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2016a-am1-q23",
    "exam": "nw",
    "session": "am1",
    "year": 2016,
    "season": "autumn",
    "qNumber": 23,
    "type": "multiple-choice",
    "category": "経営戦略",
    "topicTags": [
      "バランススコアカード"
    ],
    "difficulty": 3,
    "question": "IT ベンダにおけるソリューションビジネスの推進で用いるバランススコアカードの、学習と成長の KPI の目標例はどれか。ここで、ソリューションとは“顧客の経営課題の達成に向けて、情報技術と専門家によるプロフェッショナルサービスを通して支援すること”とする。",
    "choices": {
      "ア": "サービスを提供した顧客に対して満足度調査を行い、満足度の平均を5段階評価で3.5以上とする。",
      "イ": "再利用環境の整備によってソリューション事例の登録などを増やし、顧客提案数を前年度の1.5倍とする。",
      "ウ": "情報戦略のコンサルティングサービスに重点を置くために、社内要員 30名をIT のプロフェッショナルとして育成する。",
      "エ": "情報戦略立案やシステム企画立案に対するコンサルティングの受注金額を、全体の15%以上とする。"
    },
    "answer": "ウ",
    "explanation": "バランススコアカードにおける「学習と成長の視点」は、組織が将来にわたって成長していくために必要な、人材の能力開発、情報システムの整備、組織文化の構築といった内部基盤に関する指標に焦点を当てる。社内要員をITのプロフェッショナルとして育成するという目標は、この視点のKPIとして適切である。",
    "choiceExplanations": {
      "ア": "誤りです。顧客満足度は顧客の視点の指標で、社内の人材能力や学習の成果を直接測るものではありません。",
      "イ": "誤りです。事例の再利用による提案件数の増加は主に業務プロセスの成果で、人材育成を直接示す指標とは違います。",
      "ウ": "正しいです。専門家として育成する人数は人的能力の向上を具体的に測るため、学習と成長の目標に対応します。",
      "エ": "誤りです。受注金額の構成割合は売上面の成果を測るもので、人材や知識の基盤の成長を直接測っていません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2016a-am1-q24",
    "exam": "nw",
    "session": "am1",
    "year": 2016,
    "season": "autumn",
    "qNumber": 24,
    "type": "multiple-choice",
    "category": "システム戦略",
    "topicTags": [
      "BI"
    ],
    "difficulty": 3,
    "question": "BI(Business Intelligence)の活用事例として、適切なものはどれか。",
    "choices": {
      "ア": "競合する他社が発行するアニュアルレポートなどの刊行物を入手し、経営戦略や財務状況を把握する。",
      "イ": "業績の評価や経営戦略の策定を行うために、業務システムなどに蓄積された膨大なデータを分析する。",
      "ウ": "電子化された学習教材を社員がネットワーク経由で利用することを可能にし、学習・成績管理を行う。",
      "エ": "りん議や決裁など、日常の定型的業務を電子化することによって、手続を確実に行い、処理を迅速化する。"
    },
    "answer": "イ",
    "explanation": "BI（Business Intelligence）とは、企業内の様々な業務システムに蓄積された膨大なデータを収集・統合し、分析することによって、企業の経営状況を可視化し、意思決定を支援するものである。業績の評価や経営戦略の策定を行うためにデータを分析することは、典型的なBIの活用事例である。",
    "choiceExplanations": {
      "ア": "誤りです。他社の公開資料から経営状況を調べる競合調査の説明で、業務データを分析するＢＩの活用事例とは違います。",
      "イ": "正しいです。大量の業務データを分析して業績の傾向や課題を見つけ、経営評価や戦略策定を支援する利用です。",
      "ウ": "誤りです。電子教材の配信や受講履歴の管理はｅラーニングの説明で、経営判断のためのデータ分析とは異なります。",
      "エ": "誤りです。りん議や決裁の電子化はワークフローの改善で、蓄積データを分析して意思決定する説明ではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2016a-am1-q25",
    "exam": "nw",
    "session": "am1",
    "year": 2016,
    "season": "autumn",
    "qNumber": 25,
    "type": "multiple-choice",
    "category": "企業と法務",
    "topicTags": [
      "システム開発契約"
    ],
    "difficulty": 3,
    "question": "“情報システム・モデル取引・契約書”によれば、要件定義工程を実施する際に、ユーザ企業がベンダと締結する契約の形態について適切なものはどれか。",
    "choices": {
      "ア": "構築するシステムがどのような機能となるか明確になっていないので準委任契約にした。",
      "イ": "仕様の決定権はユーザ側ではなくベンダ側にあるので準委任契約にした。",
      "ウ": "ベンダに委託する作業の成果物が具体的に想定できないので請負契約にした。",
      "エ": "ユーザ内のステークホルダとの調整を行う責任が曖昧にならないように請負契約にした。"
    },
    "answer": "ア",
    "explanation": "要件定義工程では、構築するシステムの具体的な機能や仕様がまだ不明確であり、成果物を明確に定義することが困難な場合が多い。このような状況では、成果物の完成を保証する請負契約よりも、作業の遂行に対して報酬を支払う準委任契約の方が、柔軟に対応できるため適切である。",
    "choiceExplanations": {
      "ア": "正しいです。要件を明らかにする段階では完成すべき機能が未確定なので、業務を適切に行う準委任型が対応します。",
      "イ": "誤りです。準委任にしても要件の決定主体がベンダへ移るわけではなく、ユーザ側が要求を明らかにする責任を持ちます。",
      "ウ": "誤りです。請負は仕事の完成を約するので、成果物が具体化できないことを請負選択の理由とするのは逆です。",
      "エ": "誤りです。ユーザ内部の調整責任は契約の請負化で解決せず、準委任でも役割を明確にする必要があります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2016a-am1-q26",
    "exam": "nw",
    "session": "am1",
    "year": 2016,
    "season": "autumn",
    "qNumber": 26,
    "type": "multiple-choice",
    "category": "経営戦略",
    "topicTags": [
      "ベンチマーキング"
    ],
    "difficulty": 3,
    "question": "ベンチマーキングを説明したものはどれか。",
    "choices": {
      "ア": "企業内に散在している知識を共有化し、全体の問題解決力を高めていく経営を行う。",
      "イ": "迅速な意思決定のために、組織の階層をできるだけ少なくしたフラット型の組織構造によって経営を行う。",
      "ウ": "優れた業績を上げている企業などとの比較分析を行い、結果を自社の経営改革に活用する。",
      "エ": "他社にはまねのできない、企業独自のノウハウや技術などの強みを核とした経営を行う。"
    },
    "answer": "ウ",
    "explanation": "ベンチマーキングとは、自社の経営プロセスや製品・サービスを、業界の優良企業や競合他社のそれらと比較・分析し、自社の改善点や目標設定に活用する経営手法です。正解のウは、この比較分析と経営改革への活用という本質を的確に説明しています。",
    "choiceExplanations": {
      "ア": "誤りです。社内の知識を共有して活用するナレッジマネジメントの説明で、優れた他社との比較とは異なります。",
      "イ": "誤りです。組織の階層を減らすフラット化の説明で、他社の優れた業績や業務を基準にする分析ではありません。",
      "ウ": "正しいです。先進企業の実績や仕事の進め方を調べ、自社との差を改善や経営改革に役立てる手法です。",
      "エ": "誤りです。模倣しにくい自社の中核能力を生かす経営の説明で、比較分析によって改善点を探す方法とは違います。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2016a-am1-q27",
    "exam": "nw",
    "session": "am1",
    "year": 2016,
    "season": "autumn",
    "qNumber": 27,
    "type": "multiple-choice",
    "category": "経営戦略",
    "topicTags": [
      "アンゾフの成長マトリクス"
    ],
    "difficulty": 3,
    "question": "アンゾフが提唱する成長マトリクスを説明したものはどれか。",
    "choices": {
      "ア": "自社の強みと弱み、市場における機会と脅威を、分類ごとに列挙して、事業戦略における企業の環境分析を行う。",
      "イ": "製品と市場の視点から、事業拡大の方向性を市場浸透・製品開発・市場開拓・多角化に分けて、戦略を検討する。",
      "ウ": "製品の市場占有率と市場成長率から、企業がそれぞれの事業に対する経営資源の最適配分を意思決定する。",
      "エ": "製品の導入期・成長期・成熟期・衰退期の各段階に応じて、製品の改良,新品種の追加,製品廃棄などを計画する。"
    },
    "answer": "イ",
    "explanation": "アンゾフの成長マトリクスは、製品（既存/新規）と市場（既存/新規）の2つの軸を用いて、企業の事業拡大戦略を「市場浸透」「製品開発」「市場開拓」「多角化」の4つの類型に分類するフレームワークです。正解のイは、この成長マトリクスの核心となる視点と分類を正確に示しています。",
    "choiceExplanations": {
      "ア": "誤りです。強み、弱み、機会、脅威で内外の環境を整理するＳＷＯＴ分析で、製品と市場の成長方向の分類ではありません。",
      "イ": "正しいです。既存市場への浸透、新製品の開発、新市場の開拓、両方が新しい多角化に分けて成長を検討します。",
      "ウ": "誤りです。市場占有率と成長率から事業への資源配分を検討するＰＰＭで、アンゾフの二軸とは違います。",
      "エ": "誤りです。導入から衰退までの段階に応じるのは製品ライフサイクルで、製品と市場の新旧による分類ではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2016a-am1-q28",
    "exam": "nw",
    "session": "am1",
    "year": 2016,
    "season": "autumn",
    "qNumber": 28,
    "type": "multiple-choice",
    "category": "経営戦略",
    "topicTags": [
      "正味所要量"
    ],
    "difficulty": 3,
    "question": "ある期間の生産計画において、図の部品表で表される製品Aの需要量が10個であるとき、部品Dの正味所要量は何個か。ここで、ユニットBの在庫残が5個,部品Dの在庫残が25個あり,他の在庫残,仕掛残,注文残,引当残などはないものとする。",
    "choices": {
      "ア": "80",
      "イ": "90",
      "ウ": "95",
      "エ": "105"
    },
    "answer": "イ",
    "explanation": "正味所要量は、必要な数から在庫で使える分を引いた数です。製品Aを10個作るにはBが10×4＝40個必要です。在庫のBを5個使うので、新しく作るBは35個で、Dは35×3＝105個です。Cは10個作り、Dは10×1＝10個です。D全体は115個で、在庫の25個を引くと90個です。",
    "choiceExplanations": {
      "ア": "Dが80個となるのは、B用の105個からDの在庫25個を引いた場合です。Cを10個作るためのDも加えます。",
      "イ": "Bを新しく35個とCを10個作るので、Dの必要数は105＋10＝115個です。Dの在庫を25個使い、残り90個です。",
      "ウ": "95個を補充すると、在庫25個と合わせて120個です。Bを35個、Cを10個作る分は合計115個なので、95個では多くなります。",
      "エ": "105個は、新しく作るBに使うDの個数です。Cにも10個必要で、用意するときはDの在庫25個を引きます。"
    },
    "explanationCoverage": "full",
    "hasImage": true,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "imageUrls": [
      "/questions/ipa-20261119/sc-2016a-am1-q28.png"
    ],
    "isCalculation": true,
    "imageAltTexts": [
      "製品Aを1個作るにはユニットBが4個、ユニットCが1個必要。ユニットBを1個作るには部品Dが3個、部品Eが1個必要。ユニットCを1個作るには部品Dが1個、部品Fが2個必要。"
    ]
  },
  {
    "id": "nw-2016a-am1-q29",
    "exam": "nw",
    "session": "am1",
    "year": 2016,
    "season": "autumn",
    "qNumber": 29,
    "type": "multiple-choice",
    "category": "サービスマネジメント",
    "topicTags": [
      "故障率曲線"
    ],
    "difficulty": 3,
    "question": "故障率曲線において、図中のAの期間に実施すべきことはどれか。",
    "choices": {
      "ア": "設計段階では予想できなかった設計ミス,生産工程では発見できなかった欠陥などによって故障が発生するので、出荷前に試運転を行う。",
      "イ": "対象の機器・部品が、様々な環境条件の下で使用されているうちに、偶発的に故障が発生するので、予備部品などを用意しておく。",
      "ウ": "疲労・摩耗・劣化などの原因によって故障が発生するので、部品交換などの保全作業を行い、故障率を下げる。",
      "エ": "摩耗故障が多く発生してくるので、定期的に適切な保守を行うことによって事故を未然に防止する。"
    },
    "answer": "イ",
    "explanation": "故障率は、機器の故障の起こりやすさです。図では初めに故障率が下がり、Aの期間では低いままほぼ一定で、最後に摩耗などで上がります。Aでは故障が起きる時期を予測しにくいので、予備部品を用意して、故障しても早く直せるようにします。",
    "choiceExplanations": {
      "ア": "試運転は、設計や製造に由来する早期の故障を出荷前に見付けるためです。ほぼ一定のAより左の期間に対応します。",
      "イ": "Aでは使っている間に偶発的な故障が起こります。予備部品があれば、故障したときすぐ交換でき、復旧までの時間を抑えられます。",
      "ウ": "疲労や摩耗が増えたときに部品を交換する対策です。図ではAの後に故障率が上がる期間の主な対策に当たります。",
      "エ": "すり減って故障が増える前に保守する説明です。故障率が低く一定で、偶発的な故障に備えるAに最も対応するものではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": true,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "imageUrls": [
      "/questions/ipa-20261119/sc-2016a-am1-q29.png"
    ],
    "imageAltTexts": [
      "横軸は時間、縦軸は故障率。故障率は初め高く、その後下がって低い水準でほぼ一定になり、最後に上昇する。Aは低い水準でほぼ一定の区間。"
    ]
  },
  {
    "id": "nw-2016a-am1-q30",
    "exam": "nw",
    "session": "am1",
    "year": 2016,
    "season": "autumn",
    "qNumber": 30,
    "type": "multiple-choice",
    "category": "企業と法務",
    "topicTags": [
      "産業財産権"
    ],
    "difficulty": 3,
    "question": "日本において、産業財産権と総称される四つの権利はどれか。",
    "choices": {
      "ア": "意匠権、実用新案権,商標権,特許権",
      "イ": "意匠権、実用新案権,著作権,特許権",
      "ウ": "意匠権、商標権,著作権、特許権",
      "エ": "実用新案権,商標権,著作権,特許権"
    },
    "answer": "ア",
    "explanation": "日本において、産業財産権は特許権、実用新案権、意匠権、商標権の四つの権利の総称です。これらは技術、考案、デザイン、ブランド名などを保護し、特許庁が所管しています。著作権は知的財産権の一つですが、産業財産権とは異なり文化庁が所管するため、このリストには含まれません。",
    "choiceExplanations": {
      "ア": "正しいです。技術的な創作、考案、デザイン、商品等の標識を保護する四つの権利が全てそろっています。",
      "イ": "誤りです。商標権の代わりに著作権を含んでいます。著作権は知的財産権ですが、産業財産権の四権には含めません。",
      "ウ": "誤りです。実用新案権の代わりに著作権を含めており、産業財産権を構成する四つの組合せと一致しません。",
      "エ": "誤りです。意匠権が抜けて著作権が入っているため、産業財産権の四つの権利という分類に合いません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  }
];
