// IPA公式冊子・正答を照合。
import type { Question } from "@/lib/questions/types";

export const SA_QUESTIONS_2012_AUTUMN_AM2: Question[] = [
  {
    "id": "sa-2012a-am2-q1",
    "exam": "sa",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 1,
    "type": "multiple-choice",
    "category": "要求分析",
    "topicTags": [
      "要求分析"
    ],
    "difficulty": 3,
    "question": "DFDで用いられる図形要素を列記したものはどれか。",
    "choices": {
      "ア": "関連、実体、データストア",
      "イ": "関連、データストア、データフロー",
      "ウ": "源泉と吸収、実体、プロセス",
      "エ": "源泉と吸収、データフロー、プロセス"
    },
    "answer": "エ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "DFDはデータがどこから来て、どの処理を通り、どこへ渡るかを表します。基本要素は源泉・吸収、データフロー、プロセス、データストアです。",
    "choiceExplanations": {
      "ア": "関連と実体はE-R図で使う要素です。",
      "イ": "データストアとデータフローはDFDの要素ですが、関連はE-R図で使います。",
      "ウ": "源泉・吸収とプロセスはDFDの要素ですが、実体はE-R図で使います。",
      "エ": "三つともDFDの要素です。データの出入口、移動、加工をそれぞれ表します。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am2-q2",
    "exam": "sa",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 2,
    "type": "multiple-choice",
    "category": "要求分析",
    "topicTags": [
      "要求分析"
    ],
    "difficulty": 3,
    "question": "ソフトウェア要求モデルに関する記述のうち、ペトリネットモデルの説明として、 適切なものはどれか。",
    "choices": {
      "ア": "外界の事象をデータ構造として表現する，データモデリングのアプローチをとる。 その表現は，エンティティ，関連及び属性で構成される。",
      "イ": "システムの機能を入力データから出力データへの変換とみなすとともに，機能を段階的詳細化に基づき階層的に分割していく。",
      "ウ": "対象となる問題領域に対して，プロセスではなくオブジェクトを用いて解決を図るというアプローチをとる。",
      "エ": "並行して進行する事象間の同期を表すことができ，その構造は２種類の節点をもつ有向２部グラフで表される。"
    },
    "answer": "エ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "ペトリネットではプレースとトランジションを弧で結びます。プレースのトークンがトランジションを発火させることで、並行動作や同期を表せます。",
    "choiceExplanations": {
      "ア": "実体・関連・属性を使うE-Rモデルの説明です。",
      "イ": "データの変換と機能の階層化を扱う構造化分析の説明です。",
      "ウ": "対象をオブジェクトに分けるオブジェクト指向分析の説明です。",
      "エ": "プレースとトランジションという二種類の節点を用い、事象の並行や同期を表します。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am2-q3",
    "exam": "sa",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 3,
    "type": "multiple-choice",
    "category": "要求分析",
    "topicTags": [
      "要求分析"
    ],
    "difficulty": 3,
    "question": "要求分析・設計技法のうち，BPMN の説明はどれか。",
    "choices": {
      "ア": "イベント・アクティビティ・分岐・合流を示すオブジェクトと，フローを示す矢印などで構成された図によって，業務プロセスを表現する。",
      "イ": "木構造に基づいた構造化ダイアグラムであり，トップダウンでの機能分割やプログラム構造図，組織図などを表現する。",
      "ウ": "システムの状態が外部の信号や事象に対してどのように推移していくかを図で表現する。",
      "エ": "プログラムをモジュールに分割して表現し，モジュールの階層構造と編成，モジュール間のインタフェースを記述する。"
    },
    "answer": "ア",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "BPMNは業務の開始・終了や作業、条件分岐などを図形で表し、それらをフローで結ぶ表記法です。",
    "choiceExplanations": {
      "ア": "イベントや作業、分岐・合流と処理の流れによって業務プロセスを表現します。",
      "イ": "木構造で階層を表す図は機能の分解や組織構造を捉えるのに向きます。",
      "ウ": "外部の事象に応じた状態の移り変わりは状態遷移図で表現します。",
      "エ": "モジュールの呼出し関係やインタフェースを記述するのは構造図の用途です。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am2-q4",
    "exam": "sa",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 4,
    "type": "multiple-choice",
    "category": "設計技法",
    "topicTags": [
      "設計技法"
    ],
    "difficulty": 3,
    "question": "ソフトウェアパターンのうち，GoFのデザインパターンの説明はどれか。",
    "choices": {
      "ア": "Java のパターンとして引数オブジェクト、オブジェクトの可変性などで構成される。",
      "イ": "オブジェクト指向開発のためのパターンとして生成、構造、振舞いの ３ カテゴリから構成される。",
      "ウ": "構造、分散システム、対話型システム及び適合型システムの ４ カテゴリから構成される。",
      "エ": "抽象度の異なる要素を分割して階層化するための Layers、コンポーネント分割のための Broker などで構成される。"
    },
    "answer": "イ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "GoFの23パターンは、生成、構造、振舞いに分かれます。例えばFactory Methodは生成、Adapterは構造、Strategyは振舞いです。",
    "choiceExplanations": {
      "ア": "特定のプログラミング言語の慣用表現に限った分類ではありません。",
      "イ": "オブジェクトの作り方、組合せ方、相互作用に対応する三分類です。",
      "ウ": "システム全体の構成に関するアーキテクチャパターンの分類です。",
      "エ": "LayersやBrokerはアーキテクチャパターンの例です。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am2-q5",
    "exam": "sa",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 5,
    "type": "multiple-choice",
    "category": "組込み開発",
    "topicTags": [
      "組込み開発"
    ],
    "difficulty": 3,
    "question": "組込みシステムにおけるコデザインの説明として適切なものはどれか。",
    "choices": {
      "ア": "開発工程を分析，設計，開発，検証の工程に分けて順次行い，検証から再度分析に戻り，この工程を繰り返す手法",
      "イ": "上流工程段階で，ハードウェアとソフトウェアとの機能分担を協調シミュレーションによって十分に検証する手法",
      "ウ": "ハードウェアとソフトウェアとの開発を独立に並行して行った後，両者を組み合わせて統合テストを行うことで，初めて仕様を満たしているかどうかの検証を行う手法",
      "エ": "要求定義，設計，製作，試験，保守の順序で開発を進め，各工程でそれぞれの成果物を確認し，前工程には戻らないことを前提に各工程を完了させていく手法"
    },
    "answer": "イ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "コデザインでは、要求を満たすための機能をハードウェアとソフトウェアのどちらに持たせるか、両者を一緒にモデル化して早期に検証します。",
    "choiceExplanations": {
      "ア": "開発工程を反復する説明で、ハードウェアとソフトウェアの分担は検討していません。",
      "イ": "協調シミュレーションなら両者の機能分担やタイミングを実装前に評価できます。",
      "ウ": "開発を独立に進めると、分担の問題が一体となって初めて見つかることがあります。",
      "エ": "工程を順に確定するウォータフォール型の説明です。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am2-q6",
    "exam": "sa",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 6,
    "type": "multiple-choice",
    "category": "オブジェクト指向",
    "topicTags": [
      "オブジェクト指向"
    ],
    "difficulty": 3,
    "question": "図において、“営業状況を報告してください”という同じ指示（メッセージ）に対して、営業課長と営業部員は異なる報告（サービス）を行っている。オブジェクト指向において、このような特性を表す用語はどれか。\n\n| 送信者 | メッセージ | 受信者 | 応答 |\n|---|---|---|---|\n| 営業部長 | 営業状況を報告してください | 営業課長 | 課全体の売上目標、売上実績の報告 |\n| 営業部長 | 営業状況を報告してください | 営業部員 | 個人の売上目標、売上実績、担当顧客状況の報告 |",
    "choices": {
      "ア": "カプセル化",
      "イ": "継承",
      "ウ": "多相性",
      "エ": "抽象化"
    },
    "answer": "ウ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "同じメッセージでも、受け取ったオブジェクトの種類に応じて実行される処理が変わる性質を多相性と呼びます。",
    "choiceExplanations": {
      "ア": "データや処理を一つにまとめ、内部状態を外から隠すのがカプセル化です。",
      "イ": "継承は上位クラスの属性や操作を下位クラスが受け継ぐ仕組みです。",
      "ウ": "同じ指示に対して、営業課長と営業部員がそれぞれの役割に合った処理を選ぶのが多相性です。",
      "エ": "抽象化は対象の特徴から、その目的に必要な性質を取り出すことです。"
    },
    "explanationCoverage": "full",
    "officialReferenceUrls": [
      "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000009bhl-att/2009h21h_ap_am_qs.pdf#page=22"
    ]
  },
  {
    "id": "sa-2012a-am2-q7",
    "exam": "sa",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 7,
    "type": "multiple-choice",
    "category": "ソフトウェアテスト",
    "topicTags": [
      "ソフトウェアテスト"
    ],
    "difficulty": 3,
    "question": "データが昇順に並ぶようにリストへデータを挿入するサブルーチンを作成した。このサブルーチンのテストに用いるデータの組合せのうち、網羅性の観点から適切なものはどれか。ここで、データは左側から順にサブルーチンへ入力する。",
    "choices": {
      "ア": "1, 3, 2, 4",
      "イ": "3, 1, 4, 2",
      "ウ": "3, 4, 2, 1",
      "エ": "4, 3, 2, 1"
    },
    "answer": "イ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "空リストへの挿入に加え、先頭・末尾・途中への挿入を一通り試します。3、1、4、2ならこの順で四つの状況を網羅します。",
    "choiceExplanations": {
      "ア": "1の後の3と4は末尾、2は途中に入り、先頭への挿入を試せません。",
      "イ": "3で空、1で先頭、4で末尾、2で途中への挿入を試せます。",
      "ウ": "3の後の4は末尾、2と1は先頭に入り、途中への挿入を試せません。",
      "エ": "最初の4の後は常に先頭へ挿入され、末尾と途中のケースがありません。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am2-q8",
    "exam": "sa",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 8,
    "type": "multiple-choice",
    "category": "ソフトウェアテスト",
    "topicTags": [
      "ソフトウェアテスト"
    ],
    "difficulty": 3,
    "question": "プログラムテスト仕様書の作成手順として、作業項目を適切な順序に並べたものはどれか。a　テスト環境、テスト方法などのプログラムテストに関する概要を記述する。\nb　テストケースごとのテストデータの作成と予想結果の作成を行う。\nc　テストケースを設定する。\nd　テスト項目を全て列挙する。\ne　テストを実行するときの個々の詳細な手順を設定する。",
    "choices": {
      "ア": "a,d,c,b,e",
      "イ": "a,d,e,c,b",
      "ウ": "a,e,c,b,d",
      "エ": "a,e,d,c,b"
    },
    "answer": "ア",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "概要と対象を決めてからケースを選び、ケースごとに入力と期待結果を用意して、最後に実施手順を詰めます。",
    "choiceExplanations": {
      "ア": "概要、項目、ケース、データと予想結果、実施手順の順に具体化しています。",
      "イ": "ケースが決まる前に実施手順を定めると、実際の入力や確認内容を反映できません。",
      "ウ": "テスト項目を列挙する前にケースを決めるので、試すべき機能が漏れます。",
      "エ": "概要の直後に実施手順を決めています。項目とケースを確定してから具体化します。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am2-q9",
    "exam": "sa",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 9,
    "type": "multiple-choice",
    "category": "ソフトウェアテスト",
    "topicTags": [
      "ソフトウェアテスト"
    ],
    "difficulty": 3,
    "question": "プログラムのテストに関する記述のうち，適切なものはどれか。",
    "choices": {
      "ア": "静的テストとは、プログラムを実行することなくテストする手法であり、コード検査、静的解析などがある。",
      "イ": "単体テストでは、スタブから被検査モジュールを呼び出し、被検査モジュールから呼び出されるモジュールの代わりにドライバを使用する。",
      "ウ": "トップダウンテストは、仮の下位モジュールとしてのスタブを結合してテストするので、テストの最終段階になるまで全体に関係するような欠陥が発見されにくい。",
      "エ": "ブラックボックステストでは、分岐、反復などの内部構造を検証するので、全ての経路を通過するように、テストケースを設定する。"
    },
    "answer": "ア",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "静的テストはプログラムを走らせずに検査する方法で、レビューや静的解析によって欠陥を見つけます。",
    "choiceExplanations": {
      "ア": "コード検査も静的解析も、テスト対象を実行せずに問題を検出します。",
      "イ": "被検査モジュールを呼ぶ代役がドライバ、呼ばれる側の代役がスタブです。",
      "ウ": "トップダウンでは上位の制御を先に組み合わせるため、全体に関わる構造上の問題を早期に調べられます。",
      "エ": "内部の分岐や経路に注目するのはホワイトボックステストです。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am2-q10",
    "exam": "sa",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 10,
    "type": "multiple-choice",
    "category": "ソフトウェアテスト",
    "topicTags": [
      "ソフトウェアテスト"
    ],
    "difficulty": 3,
    "question": "学生レコードのデータが正しいかどうかを検証したい。学生レコードを構成するデータ項目には、学籍番号、出身高校コード、学年が含まれ、それぞれを入力とする原因-結果グラフは図のとおりである。テストケースを設計するために、このグラフから作成した決定表として正しいものはどれか。ここで、原因-結果グラフの要素間の関係には、次の表記を用いる。",
    "choices": {
      "ア": "| 項目 | 1 | 2 | 3 | 4 |\n|---|---|---|---|---|\n| 正しい学籍番号 | N | Y | ー | ー |\n| 正しい出身高校コード | N | ー | Y | ー |\n| 正しい学年 | N | ー | ー | Y |\n| 学生レコードを受け付け | X | ー | ー | ー |\n| 学生レコードを受け付けない | ー | X | X | X |",
      "イ": "| 項目 | 1 | 2 | 3 | 4 |\n|---|---|---|---|---|\n| 正しい学籍番号 | Y | N | － | － |\n| 正しい出身高校コード | N | － | N | － |\n| 正しい学年 | N | － | － | Y |\n| 学生レコードを受け付ける | X | － | － | － |\n| 学生レコードを受け付けない | － | X | X | X |",
      "ウ": "| 項目 | 1 | 2 | 3 | 4 |\n|---|---|---|---|---|\n| 正しい学籍番号 | Y | N | － | － |\n| 正しい出身高校コード | Y | － | N | － |\n| 正しい学年 | Y | － | － | N |\n| 学生レコードを受け付ける | X | － | － | － |\n| 学生レコードを受け付けない | － | X | X | X |",
      "エ": "| 項目 | 1 | 2 | 3 | 4 |\n|---|---|---|---|---|\n| 正しい学籍番号 | Y | N | － | － |\n| 正しい出身高校コード | Y | － | Y | － |\n| 正しい学年 | Y | － | － | N |\n| 学生レコードを受け付ける | X | － | － | － |\n| 学生レコードを受け付けない | － | X | X | X |"
    },
    "answer": "ウ",
    "hasImage": true,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "三つの入力が全て正しい場合は学生レコードを受け付け、いずれかが正しくない場合は受け付けません。決定表では、受け付ける列と受け付けない列の判定条件を確認します。",
    "choiceExplanations": {
      "ア": "三つともNの場合を受け付ける表です。正しいデータを受け付ける条件と逆になっています。",
      "イ": "受け付ける列で、出身高校コードと学年がNになっています。",
      "ウ": "全てYの場合に受け付け、どれか一つがNなら他の値によらず受け付けません。",
      "エ": "出身高校コードの列がYの場合も受け付けないため、全項目が正しい場合と条件が重なります。"
    },
    "explanationCoverage": "full",
    "needsReview": true,
    "publicAllowed": false
  },
  {
    "id": "sa-2012a-am2-q11",
    "exam": "sa",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 11,
    "type": "multiple-choice",
    "category": "共通フレーム",
    "topicTags": [
      "共通フレーム"
    ],
    "difficulty": 3,
    "question": "共通フレーム2007における、システム適格性確認テストで確認する内容を明確にするアクティビティはどれか。",
    "choices": {
      "ア": "システム方式設計",
      "イ": "システム要件定義",
      "ウ": "ソフトウェア方式設計",
      "エ": "ソフトウェア要件定義"
    },
    "answer": "イ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "システム適格性確認テストでは、完成したシステムがシステム要件を満たすかを確認します。確認内容はシステム要件定義で明確にします。",
    "choiceExplanations": {
      "ア": "方式設計では要件を実現するハードウェアやソフトウェアの構成を定めます。",
      "イ": "システム全体に求める条件を定義するので、適格性確認の判断基準になります。",
      "ウ": "ソフトウェア方式設計はソフトウェアの構造を決める活動です。",
      "エ": "ソフトウェア要件定義が扱うのはシステムを構成するソフトウェアへの要件です。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am2-q12",
    "exam": "sa",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 12,
    "type": "multiple-choice",
    "category": "ソフトウェア保守",
    "topicTags": [
      "ソフトウェア保守"
    ],
    "difficulty": 3,
    "question": "本番稼働中のシステムに発生したソフトウェア障害への対処として，最初に行う作業はどれか。",
    "choices": {
      "ア": "修正に関する選択肢を検討する。",
      "イ": "修正の内容を文書化して承認を得る。",
      "ウ": "修正量、修正費用及び修正時間を見積もる。",
      "エ": "障害の内容を把握するための検証を行う。"
    },
    "answer": "エ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "まず障害を再現し、ログや入力を確認して発生条件と影響範囲を把握します。この情報が、修正案の比較や見積りの前提になります。",
    "choiceExplanations": {
      "ア": "障害の状態を把握した後に、どこをどう変更するか比較します。",
      "イ": "承認は、障害を調査して修正すべき内容を定めた後に得ます。",
      "ウ": "修正箇所や影響範囲が見えない段階では工数や費用を見積もれません。",
      "エ": "影響や再現条件を特定することで、その後の修正案を立てられます。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am2-q13",
    "exam": "sa",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 13,
    "type": "multiple-choice",
    "category": "システム開発",
    "topicTags": [
      "システム開発"
    ],
    "difficulty": 3,
    "question": "マッシュアップに該当するものはどれか。",
    "choices": {
      "ア": "既存のプログラムから、そのプログラムの仕様を導き出す。",
      "イ": "既存のプログラムを部品化し、それらの部品を組み合わせて、新規プログラムを開発する。",
      "ウ": "クラスライブラリを利用して，新規プログラムを開発する。",
      "エ": "公開されている複数のサービスを利用して，新たなサービスを提供する。"
    },
    "answer": "エ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "マッシュアップでは、すでに公開されている複数のサービスやデータを組み合わせて、新しいサービスを構成します。",
    "choiceExplanations": {
      "ア": "既存プログラムの実装から仕様を導き出すのはリバースエンジニアリングです。",
      "イ": "既存コードを部品にすることだけでは、公開サービス間の組合せはありません。",
      "ウ": "ライブラリはプログラム内で使う部品であり、公開サービスを統合するとは限りません。",
      "エ": "複数の公開サービスを組み合わせ、個々のサービスにはない機能を提供します。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am2-q14",
    "exam": "sa",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 14,
    "type": "multiple-choice",
    "category": "IT投資評価",
    "topicTags": [
      "IT投資評価"
    ],
    "difficulty": 3,
    "question": "IT 投資案件において、投資効果を PBP（Pay Back Period）で評価する。投資額が 500 のとき、期待できるキャッシュインの四つのシナリオ a〜d のうち、最も投資効率が良いものはどれか。\n\n| シナリオ | 1年目 | 2年目 | 3年目 | 4年目 | 5年目 |\n|---|---:|---:|---:|---:|---:|\n| a | 100 | 150 | 200 | 250 | 300 |\n| b | 100 | 200 | 300 | 200 | 100 |\n| c | 200 | 150 | 100 | 150 | 200 |\n| d | 300 | 200 | 100 | 50 | 50 |",
    "choices": {
      "ア": "a",
      "イ": "b",
      "ウ": "c",
      "エ": "d"
    },
    "answer": "エ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "isCalculation": true,
    "explanation": "PBPは、受け取った資金の累計が投資額に達するまでの期間です。dは2年目の累計が500で、最も早く回収できます。",
    "choiceExplanations": {
      "ア": "aの3年目は450で、初めて500以上になるのは4年目です。",
      "イ": "bは2年目に300、3年目に600となるので、回収には3年目まで掛かります。",
      "ウ": "cの3年目は450で、初めて500以上になるのは4年目です。",
      "エ": "dは1年目の300と2年目の200で500に達します。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am2-q15",
    "exam": "sa",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 15,
    "type": "multiple-choice",
    "category": "データモデリング",
    "topicTags": [
      "データモデリング"
    ],
    "difficulty": 3,
    "question": "情報システムの全体計画立案のために E-R モデルを用いて全社のデータモデルを作成する手順はどれか。",
    "choices": {
      "ア": "管理層の業務から機能を抽出し，機能をエンティティとする。次に，機能の相互関係に基づいてリレーションシップを定義する。さらに，全社の帳票類を調査して整理し，正規化された項目に基づいて属性を定義し，全社のデータモデルとする。",
      "イ": "企業の全体像を把握するために，主要なエンティティだけを抽出し，それらの相互間のリレーションシップを含めて，鳥瞰図を作成する。次に，エンティティを詳細化し，全てのリレーションシップを明確にしたものを全社のデータモデルとする。",
      "ウ": "業務層の現状システムを分析し，エンティティとリレーションシップを抽出する。 それぞれについて適切な属性を定め，これらを基に E-R 図を作成し，それを抽象化して，全社のデータモデルを作成する。",
      "エ": "全社のデータとその処理過程を分析し，重要な処理を行っている業務を基本エンティティとする。次に，基本エンティティ相互のデータの流れをリレーションシップとして捉え，適切な識別名を与える。さらに，基本エンティティと関係あるデー タを属性とし，全社のデータモデルを作成する。"
    },
    "answer": "イ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "全社のデータモデルはまず企業全体の主要な実体と関連の鳥瞰図を作り、対象を絞りながら属性や関連を詳細化します。",
    "choiceExplanations": {
      "ア": "業務機能は処理や活動を表し、E-Rモデルの実体にそのまま置き換えられません。",
      "イ": "主要な実体と関連で企業全体を見渡し、そこから詳細化する手順です。",
      "ウ": "個々の現行システムを積み上げると、全社で共通する実体が分散したままになるおそれがあります。",
      "エ": "処理やデータの流れを起点にした分析で、企業全体の実体と関連の整理とは視点が異なります。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am2-q16",
    "exam": "sa",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 16,
    "type": "multiple-choice",
    "category": "要求分析",
    "topicTags": [
      "要求分析"
    ],
    "difficulty": 3,
    "question": "ソフトシステムズ方法論の説明はどれか。",
    "choices": {
      "ア": "様々な立場の人々の異なった考えを，七つのステージを経て合意形成を行い，問題を解決していく手法",
      "イ": "事前に質問項目を準備することなく，回答に応じて柔軟に次の質問項目を設定することによって，より深く回答者の意見を収集する手法",
      "ウ": "実際の作業現場などの会話を記録し，身体の動きも含め詳細な分析を行うことによって，現場での活動をあるがままに理解しようとする手法",
      "エ": "質問に対する回答の結果を，全ての回答者へフィードバックすることを繰り返すことによって，集団の意見を集約する手法"
    },
    "answer": "ア",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "ソフトシステムズ方法論は、人によって問題の見え方が異なる状況で、各立場の見方をモデル化し、現実と比較して実行できる改善を探します。",
    "choiceExplanations": {
      "ア": "問題状況の把握から改善の実行まで、七つの段階で多様な立場を調整する説明です。",
      "イ": "回答に合わせて掘り下げる非構造化インタビューの説明です。",
      "ウ": "発言や行動を現場で観察する調査単体では、関係者の合意形成までは扱いません。",
      "エ": "回答を集約し、結果を返して繰り返すデルファイ法の説明です。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am2-q17",
    "exam": "sa",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 17,
    "type": "multiple-choice",
    "category": "エンタープライズアーキテクチャ",
    "topicTags": [
      "エンタープライズアーキテクチャ"
    ],
    "difficulty": 3,
    "question": "エンタープライズアーキテクチャの参照モデルのうち、BRM（Business Reference Model）で提供されるものはどれか。",
    "choices": {
      "ア": "アプリケーションを機能的な観点から分類・体系化したサービスコンポーネントから成る、アプリケーションの再利用を促進するためのモデル",
      "イ": "業務分類に従った業務・システム体系と各種業務モデルから成る、組織全体で業務やシステムの共通化の対象領域を洗い出すためのモデル",
      "ウ": "サービスコンポーネントを実際に活用するためのプラットフォームやテクノロジの標準仕様から成る、組織全体での技術の標準化を促進するためのモデル",
      "エ": "組織間で共有される可能性の高い情報について、名称、定義及び各種属性を総体的に記述したモデルから成る、情報の再利用・統合を促進するためのモデル"
    },
    "answer": "イ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "BRMは組織の業務を分類し、機能の重複や、業務・システムを共通化できる領域を見つける参照モデルです。",
    "choiceExplanations": {
      "ア": "再利用するアプリケーションの機能分類はサービスコンポーネント参照モデルの領域です。",
      "イ": "部署の区分を越えて業務を機能で整理することで、共通化の候補を比較できます。",
      "ウ": "技術やプラットフォームの標準仕様は技術参照モデルで扱います。",
      "エ": "情報の名称、定義、属性の統一はデータ参照モデルの領域です。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am2-q18",
    "exam": "sa",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 18,
    "type": "multiple-choice",
    "category": "ストレージ",
    "topicTags": [
      "ストレージ"
    ],
    "difficulty": 3,
    "question": "ストレージ技術におけるシン・プロビジョニングの説明として、適切なものはどれか。",
    "choices": {
      "ア": "同じデータを複数台のハードディスクに書き込み、冗長化する。",
      "イ": "一つのハードディスクを、OSをインストールする領域とデータを保存する領域とに分割する。",
      "ウ": "ファイバチャネルなどを用いてストレージをネットワーク化する。",
      "エ": "利用者の要求に対して仮想ボリュームを提供し、物理ディスクは実際の使用量に応じて割り当てる。"
    },
    "answer": "エ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "シン・プロビジョニングでは、見かけのボリューム容量を先に設定し、データが実際に書き込まれた分だけ物理領域を割り当てます。",
    "choiceExplanations": {
      "ア": "複数のディスクに同じ内容を保持するのはミラーリングです。",
      "イ": "一つのディスクを用途別に分けるのはパーティション分割です。",
      "ウ": "ファイバチャネルを用いる専用のストレージ網はSANの実装例です。",
      "エ": "利用者には仮想容量を見せ、消費した分だけ物理領域を割り当てます。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am2-q19",
    "exam": "sa",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 19,
    "type": "multiple-choice",
    "category": "性能計算",
    "topicTags": [
      "性能計算"
    ],
    "difficulty": 3,
    "question": "ガーベジコレクションを行っている間は、全てのアプリケーションの実行が停止する Web アプリケーションサーバがある。Web アプリケーションサーバの仕様が次の場合、ガーベジコレクションによってアプリケーションの実行が停止している時間は CPU 稼働時間のうちの何%となるか。ここで、Web アプリケーションサーバの CPU 稼働時間はガーベジコレクションの処理時間とアプリケーションの処理時間から成り、 その他の要因については考慮しないものとする。[Web アプリケーションサーバの仕様]\n\n| CPU 数 | 1 |\n| --- | --- |\n| CPU 使用率 | 常に 80% |\n| ガーベジコレクション処理時間 | 1回当たり 100ミリ秒 |\n| ガーベジコレクションの頻度 | 5秒間に1回 |",
    "choices": {
      "ア": "2.00",
      "イ": "2.50",
      "ウ": "6.25",
      "エ": "8.33"
    },
    "answer": "イ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "isCalculation": true,
    "explanation": "5秒あたりCPUは80%の4秒だけ稼働します。停止に相当するガーベジコレクション時間は0.1秒なので、0.1÷4×100＝2.50%です。",
    "choiceExplanations": {
      "ア": "0.1秒を経過時間5秒で割った値です。設問の分母はCPUの稼働時間です。",
      "イ": "稼働時間4秒に対する0.1秒の割合が2.50%です。",
      "ウ": "6.25%になるには、4秒中0.25秒の処理時間が必要です。",
      "エ": "8.33%は4秒中約0.33秒に相当し、提示された0.1秒より長くなります。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am2-q20",
    "exam": "sa",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 20,
    "type": "multiple-choice",
    "category": "システム運用",
    "topicTags": [
      "システム運用"
    ],
    "difficulty": 3,
    "question": "自律コンピューティングの説明はどれか。",
    "choices": {
      "ア": "システム内の各コンピュータの役割は固定されず、状況に応じてサーバにもクライアントにもなる対等な関係のことである。",
      "イ": "従来は人手で対応してきたシステムの複雑さに起因する問題を、システムに自己管理機能を実装することによって、システムが自ら解決することを目指した技術のことである。",
      "ウ": "生活や社会のいたるところにコンピュータが存在し、コンピュータ同士が連携して動作することによって、人間の生活を支援する情報環境のことである。",
      "エ": "ネットワークに接続された各コンピュータ内の情報を探索して取得するために、 オーバレイネットワークと呼ぶ仮想ネットワークを利用する技術のことである。"
    },
    "answer": "イ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "自律コンピューティングではシステム自身が状態を監視し、故障の復旧や構成の調整など、本来は人手だった管理作業を行います。",
    "choiceExplanations": {
      "ア": "ノード間で役割が対等なピアツーピア構成の説明です。",
      "イ": "自己管理機能によって、複雑なシステムを少ない人手で運用する考え方です。",
      "ウ": "生活空間にコンピュータが遍在するユビキタスコンピューティングの説明です。",
      "エ": "オーバレイネットワークは既存ネットワーク上に構築する論理ネットワークです。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am2-q21",
    "exam": "sa",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 21,
    "type": "multiple-choice",
    "category": "UML",
    "topicTags": [
      "UML"
    ],
    "difficulty": 3,
    "question": "社員と年の対応関係を UML のクラス図で記述する。二つのクラス間の関連が次の条件を満たす場合、a、b に入る多重度の適切な組合せはどれか。ここで、年クラスのインスタンスは毎年存在する。\n\n〔条件〕\n\n(1)　全ての社員は入社年を特定できる。\n(2)　年によっては社員が入社しないこともある。",
    "choices": {
      "ア": "a：0..*、b：0..1",
      "イ": "a：0..*、b：1..1",
      "ウ": "a：1..*、b：0..1",
      "エ": "a：1..*、b：1..1"
    },
    "answer": "イ",
    "hasImage": true,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "社員一人には入社年が一つ対応します。同じ年に複数人が入社でき、入社者がいない年も存在するため、年から見た社員数は0人以上です。",
    "choiceExplanations": {
      "ア": "社員の入社年が存在しないことを許す0..1は、条件(1)に合いません。",
      "イ": "年ごとに社員は0人以上、社員ごとに入社年はちょうど一つです。",
      "ウ": "入社者のいない年を許さず、入社年がない社員を許すため、両方の条件に反します。",
      "エ": "社員ごとの入社年は正しいですが、社員が一人も入社しない年を表せません。"
    },
    "explanationCoverage": "full",
    "needsReview": true,
    "publicAllowed": false
  },
  {
    "id": "sa-2012a-am2-q22",
    "exam": "sa",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 22,
    "type": "multiple-choice",
    "category": "データベース",
    "topicTags": [
      "データベース"
    ],
    "difficulty": 3,
    "question": "RDBMS のロックに関する記述のうち、適切なものはどれか。ここで、X、Y はトランザクションとする。",
    "choices": {
      "ア": "XがA表内の特定行aに対して共有ロックを獲得しているときは、YはA表内の別の特定行bに対して専有ロックを獲得することができない。",
      "イ": "XがA表内の特定行aに対して共有ロックを獲得しているときは、YはA表に対して専有ロックを獲得することができない。",
      "ウ": "XがA表に対して共有ロックを獲得しているときでも、YはA表に対して専有ロックを獲得することができる。",
      "エ": "XがA表に対して専有ロックを獲得しているときでも、YはA表内の特定行aに対して専有ロックを獲得することができる。。"
    },
    "answer": "イ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "表全体の専有ロックは、その表の行を他のトランザクションが共有している間は取得できません。対象範囲が重なるロックの競合を避けるためです。",
    "choiceExplanations": {
      "ア": "行aを共有ロックしても、対象が重ならない行bへの専有ロックまで阻止しません。",
      "イ": "行aは表Aに含まれるため、表Aを専有すると既存の共有ロックと競合します。",
      "ウ": "同じ表の共有ロックと専有ロックは同時に成立しません。",
      "エ": "表Aの専有ロックはその中の行にも及ぶため、別の処理は行aを専有できません。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2012a-am2-q23",
    "exam": "sa",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 23,
    "type": "multiple-choice",
    "category": "ネットワーク",
    "topicTags": [
      "ネットワーク"
    ],
    "difficulty": 3,
    "question": "TCP/IPのクラスBのIPv4アドレスをもつ一つのネットワークに，割り当てることができるホストアドレス数は幾つか。",
    "choices": {
      "ア": "1,022",
      "イ": "4,094",
      "ウ": "32,766",
      "エ": "65,534"
    },
    "answer": "エ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "クラスBのクラスフルアドレスではIPアドレス32ビットのうち、ホスト部が16ビットです。2¹⁶通りからネットワークアドレスとブロードキャストアドレスを除くと65,534個です。",
    "choiceExplanations": {
      "ア": "1,022は10ビットのホスト部で使える個数です。クラスBのホスト部には6ビット多く使えます。",
      "イ": "4,094は12ビットでネットワーク用とブロードキャスト用を除いた数です。",
      "ウ": "32,766は15ビットのホスト部に相当し、クラスBの16ビットを使い切っていません。",
      "エ": "16ビットで65,536通りあり、全ビットが0と全ビットが1の二つを除くと65,534通りです。"
    },
    "explanationCoverage": "full",
    "needsReview": true,
    "publicAllowed": false,
    "isCalculation": true
  },
  {
    "id": "sa-2012a-am2-q24",
    "exam": "sa",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 24,
    "type": "multiple-choice",
    "category": "事業継続",
    "topicTags": [
      "事業継続"
    ],
    "difficulty": 3,
    "question": "ディザスタリカバリを計画する際の検討項目の一つであるRPO（Recovery Point Objective）はどれか。",
    "choices": {
      "ア": "業務の継続性を維持するために必要な人員計画と交代要員の要求スキルを示す指標",
      "イ": "業務を代替する遠隔地のシステム環境と，通常稼働しているシステム環境との設備投資の比率を示す指標",
      "ウ": "災害発生時からシステムを再稼働するまでの時間を示す指標",
      "エ": "システムが再稼働したときに災害発生前のどれだけ最新の状態に復旧できるかを示す指標"
    },
    "answer": "エ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "RPOは障害や災害の発生前のどの時点までデータを復旧できることを目標とするかを表します。例えばRPOが1時間なら、障害発生の1時間前より新しい状態まで戻せるようにデータを保全します。",
    "choiceExplanations": {
      "ア": "交代要員や必要なスキルは、業務を維持するための人員計画です。復旧させるデータの時点を示しません。",
      "イ": "代替環境との設備投資の比較はコスト評価であり、復旧データの鮮度を示しません。",
      "ウ": "再稼働までに許容する時間はRTO（目標復旧時間）です。",
      "エ": "復旧できるデータが災害発生前のどの時点まで新しいかを表すのが目標復旧時点です。"
    },
    "explanationCoverage": "full",
    "needsReview": true,
    "publicAllowed": false
  },
  {
    "id": "sa-2012a-am2-q25",
    "exam": "sa",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 25,
    "type": "multiple-choice",
    "category": "情報セキュリティ",
    "topicTags": [
      "情報セキュリティ"
    ],
    "difficulty": 3,
    "question": "SSHの説明はどれか。",
    "choices": {
      "ア": "MIMEを拡張した電子メールの暗号化とディジタル署名に関する標準",
      "イ": "オンラインショッピングで安全にクレジット決済を行うための仕様",
      "ウ": "対称暗号技術と非対称暗号技術を併用した電子メールの暗号化，復号の機能をもつ電子メールソフト",
      "エ": "リモートログインやリモートファイルコピーのセキュリティを強化したツール及びプロトコル"
    },
    "answer": "エ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "SSHは通信相手を認証し、やり取りを暗号化する仕組みです。ネットワーク越しにコマンドを実行するリモートログインや、安全なファイル転送に使います。",
    "choiceExplanations": {
      "ア": "MIME形式の電子メールに署名や暗号化を加える規格はS/MIMEです。",
      "イ": "クレジットカード決済のための安全な取引仕様は、例えばSETです。",
      "ウ": "メールの暗号化・復号を行うPGPなどの説明で、遠隔ログイン用ではありません。",
      "エ": "SSHは認証と暗号化によって遠隔操作を保護します。SSHを基盤にしたSFTPなどでファイルを転送できます。"
    },
    "explanationCoverage": "full",
    "officialReferenceUrls": [
      "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000001dzu-att/2014h26h_ap_am_qs.pdf#page=22"
    ]
  }
];
