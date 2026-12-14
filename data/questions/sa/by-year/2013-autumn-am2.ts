// IPA公式冊子・正答を照合。
import type { Question } from "@/lib/questions/types";

export const SA_QUESTIONS_2013_AUTUMN_AM2: Question[] = [
  {
    "id": "sa-2013a-am2-q1",
    "exam": "sa",
    "session": "am2",
    "year": 2013,
    "season": "autumn",
    "qNumber": 1,
    "type": "multiple-choice",
    "category": "UML",
    "topicTags": [
      "UML"
    ],
    "difficulty": 3,
    "question": "UML を使って図のクラス P を定義した。このクラスの操作のうち，公開可視性（public）をもつものはどれか。\n\n```text\nクラスP\n──────────\n+ 操作A\n− 操作B\n# 操作C\n```",
    "choices": {
      "ア": "全ての操作",
      "イ": "操作A",
      "ウ": "操作B",
      "エ": "操作C"
    },
    "answer": "イ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "UMLの可視性は記号で表します。公開を示す「+」が付いている操作はAです。",
    "choiceExplanations": {
      "ア": "クラス内には公開以外の可視性を表す符号もあります。",
      "イ": "Aの先頭は「+」で、クラス外にも公開されます。",
      "ウ": "Bの「−」はprivateを示し、操作をクラスの外部に公開しません。",
      "エ": "Cの「#」はprotectedを示し、操作はサブクラスなど限られた範囲で利用できます。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2013a-am2-q2",
    "exam": "sa",
    "session": "am2",
    "year": 2013,
    "season": "autumn",
    "qNumber": 2,
    "type": "multiple-choice",
    "category": "レビュー",
    "topicTags": [
      "レビュー"
    ],
    "difficulty": 3,
    "question": "レビュー方法の一つであるインスペクションにおけるレビューアの行動のうち，作成者との関係に関して考慮すべきことはどれか。",
    "choices": {
      "ア": "技術力があり熟練している作成者の作業成果物に対しては，課題や欠陥の指摘を控えるようにする。",
      "イ": "作成者が修正作業をしやすくするために，課題の抽出よりも欠陥の解決策や修正方法の検討に多くの時間を割く。",
      "ウ": "作成者を非難することは避け，作業成果物の内容に焦点を当てて課題や欠陥を指摘する。",
      "エ": "指摘された課題や欠陥の個数を記録し，作成者の能力評価の参考情報として採用できるようにする。"
    },
    "answer": "ウ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "インスペクションでは、作成者の評価から切り離して成果物の欠陥を特定します。発見した課題は修正や再確認に結び付けます。",
    "choiceExplanations": {
      "ア": "作成者の経験にかかわらず、成果物にある欠陥を指摘します。",
      "イ": "レビューの時間は欠陥の発見に回し、具体的な修正方法は指摘後に検討します。",
      "ウ": "作成者個人への非難を避け、成果物から確認できる問題を指摘します。",
      "エ": "欠陥数を能力評価に使うと、率直な指摘や報告をしにくくなります。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2013a-am2-q3",
    "exam": "sa",
    "session": "am2",
    "year": 2013,
    "season": "autumn",
    "qNumber": 3,
    "type": "multiple-choice",
    "category": "UML",
    "topicTags": [
      "UML"
    ],
    "difficulty": 3,
    "question": "イベント駆動型のアプリケーションにおけるイベント処理のタイミングを設計するのに有用な図はどれか。",
    "choices": {
      "ア": "E-R図",
      "イ": "シーケンス図",
      "ウ": "データフロー図",
      "エ": "ペトリネット"
    },
    "answer": "イ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "シーケンス図では参加者のライフラインに沿ってメッセージを時間順に描くので、イベントを受け取ってから処理を起動する順序を確認できます。",
    "choiceExplanations": {
      "ア": "E-R図は実体と関連を表し、イベントの到着順は表現しません。",
      "イ": "ライフラインとメッセージにより、どの参加者がいつ応答するかを追えます。",
      "ウ": "データフロー図が表すのはデータの移動と変換で、処理の時系列を定める図ではありません。",
      "エ": "ペトリネットは並行動作や同期のモデル化に向きます。本問で問う処理の順序を直接示す選択肢はシーケンス図です。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2013a-am2-q4",
    "exam": "sa",
    "session": "am2",
    "year": 2013,
    "season": "autumn",
    "qNumber": 4,
    "type": "multiple-choice",
    "category": "設計技法",
    "topicTags": [
      "設計技法"
    ],
    "difficulty": 3,
    "question": "デザインパターンの中のストラテジパターンを用いて、帳票出力のクラスを図のとおりに設計した。この帳票出力ストラテジクラスの説明のうち、適切なものはどれか。\n\n```text\nコンテキスト ───────── 帳票出力ストラテジ\n                        + 帳票出力()\n                              △\n                   ┌──────────┴──────────┐\n          PDF帳票出力ストラテジ      HTML帳票出力ストラテジ\n```",
    "choices": {
      "ア": "クライアントは、どの帳票出力ストラテジクラスがどのフォーマットに対応するかを意識せずに利用できる。",
      "イ": "新規フォーマット用のアルゴリズムの追加が容易である。",
      "ウ": "帳票出力ストラテジクラスの中で、どのフォーマットで帳票を出力するかの振分けを行っている。",
      "エ": "帳票出力のアルゴリズムは、コンテキストクラスの中に記述する。"
    },
    "answer": "イ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "ストラテジでは、出力手順を共通インタフェースを実装するクラスに分けます。同じインタフェースに沿って新形式用クラスを用意すれば、既存の手順を保ったまま形式を追加できます。",
    "choiceExplanations": {
      "ア": "どの形式に対応する実装を選ぶかは、ストラテジを設定する側が判断します。",
      "イ": "新しい帳票出力用のクラスを実装して差し替えられます。",
      "ウ": "形式の振分けを一つのストラテジに集約する構造ではありません。",
      "エ": "コンテキストは出力を委譲し、出力手順は個々のストラテジに置きます。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2013a-am2-q5",
    "exam": "sa",
    "session": "am2",
    "year": 2013,
    "season": "autumn",
    "qNumber": 5,
    "type": "multiple-choice",
    "category": "設計技法",
    "topicTags": [
      "設計技法"
    ],
    "difficulty": 3,
    "question": "オブジェクト指向におけるデザインパターンに関する記述として、適切なものはどれか。",
    "choices": {
      "ア": "幾つかのクラスに共通する性質を抽出して、一般化したクラスを定義したものである。",
      "イ": "同じ性質をもつオブジェクト群を、更にクラスとして抽象化したものである。",
      "ウ": "オブジェクトの内部にデータを隠蔽し、オブジェクトの仕様と実装を分離したものである。",
      "エ": "システムの構造や機能について、典型的な設計上の問題とその解決策を示し、再利用できるようにしたものである。"
    },
    "answer": "エ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "デザインパターンは繰り返し現れる設計課題と、それを解く構造や役割分担を記述した再利用可能な設計知識です。",
    "choiceExplanations": {
      "ア": "クラス間の共通点を上位クラスにまとめる汎化の説明です。",
      "イ": "共通するオブジェクトの性質をクラスとして定義するのは抽象化です。",
      "ウ": "内部状態を隠して公開インタフェースから利用させるのはカプセル化です。",
      "エ": "設計上の問題と再利用できる解決構造の組を表しています。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2013a-am2-q6",
    "exam": "sa",
    "session": "am2",
    "year": 2013,
    "season": "autumn",
    "qNumber": 6,
    "type": "multiple-choice",
    "category": "モジュール設計",
    "topicTags": [
      "モジュール設計"
    ],
    "difficulty": 3,
    "question": "モジュール設計に関する記述のうち，モジュール強度（結束性）が最も強いものはどれか。",
    "choices": {
      "ア": "ある木構造データを扱う機能をデータとともに一つにまとめ，木構造データをモジュールの外から見えないようにした。",
      "イ": "複数の機能のそれぞれに必要な初期設定の操作が，ある時点で一括して実行できるので，一つのモジュールにまとめた。",
      "ウ": "二つの機能A，Bのコードは重複する部分が多いので，A，Bを一つのモジュールとし，A，Bの機能を使い分けるための引数を設けた。",
      "エ": "二つの機能A，Bは必ずA，Bの順番に実行され，しかもAで計算した結果をBで使うことがあるので，一つのモジュールにまとめた。"
    },
    "answer": "ア",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "木構造を扱う操作とそのデータをまとめると、全ての操作が同じデータ抽象に奉仕します。内部データの表現も他のモジュールから隠せます。",
    "choiceExplanations": {
      "ア": "同じデータを扱う操作をまとめた情報的強度で、選択肢の中で最も結束性が高くなります。",
      "イ": "同じ時期に実行するという理由でまとめた時間的強度です。",
      "ウ": "引数で異なる機能を選ぶまとめ方は論理的強度です。",
      "エ": "実行順に従って機能をまとめています。同じデータ抽象を実現するという共通の目的は示されていません。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2013a-am2-q7",
    "exam": "sa",
    "session": "am2",
    "year": 2013,
    "season": "autumn",
    "qNumber": 7,
    "type": "multiple-choice",
    "category": "組込み開発",
    "topicTags": [
      "組込み開発"
    ],
    "difficulty": 3,
    "question": "組込みシステムの“クロス開発”の説明として，適切なものはどれか。",
    "choices": {
      "ア": "実装担当及びチェック担当の二人一組で役割を交代しながら開発を行うこと",
      "イ": "設計とプロトタイピングとを繰り返しながら開発を行うこと",
      "ウ": "ソフトウェアを実行する機器とは異なる機器で開発を行うこと",
      "エ": "派生開発を，変更プロセスと追加プロセスとに分けて開発を行うこと"
    },
    "answer": "ウ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "クロス開発では、開発用ホストでターゲット機器向けのプログラムをビルドし、異なる機器で実行します。",
    "choiceExplanations": {
      "ア": "役割を交代する二人一組の開発はペアプログラミングに近い方法です。",
      "イ": "試作品を作って設計を見直すのはプロトタイピングです。",
      "ウ": "開発する機器と実行する機器が異なる点がクロス開発の特徴です。",
      "エ": "派生開発で変更と追加を分けるのはXDDPの考え方です。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2013a-am2-q8",
    "exam": "sa",
    "session": "am2",
    "year": 2013,
    "season": "autumn",
    "qNumber": 8,
    "type": "multiple-choice",
    "category": "ソフトウェアテスト",
    "topicTags": [
      "ソフトウェアテスト"
    ],
    "difficulty": 3,
    "question": "ブラックボックステストにおけるテストケースの設計に関する記述として，適切なものはどれか。",
    "choices": {
      "ア": "実データからテストデータを無作為に抽出して，テストケースを設計する。",
      "イ": "実データのうち使用頻度が高いものを重点的に抽出して，テストケースを設計する。",
      "ウ": "プログラムがどのような機能を果たすのかを仕様書で調べて，テストケースを設計する。",
      "エ": "プログラムの全命令が少なくとも1回は実行されるように，テストケースを設計する。"
    },
    "answer": "ウ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "ブラックボックステストでは機能仕様から入力条件と期待する出力を決めます。同値分割や境界値分析なら、内部コードに依存せずにケースを作れます。",
    "choiceExplanations": {
      "ア": "無作為抽出では、仕様上の例外や境界付近を押さえられるとは限りません。",
      "イ": "頻度の高い値だけでは、頻度が低くても重要なエラー条件を取り逃がします。",
      "ウ": "機能仕様に基づいて入力と期待結果を決めるのがブラックボックステストです。",
      "エ": "全命令を実行する命令網羅は、内部構造に着目するホワイトボックステストの考え方です。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2013a-am2-q9",
    "exam": "sa",
    "session": "am2",
    "year": 2013,
    "season": "autumn",
    "qNumber": 9,
    "type": "multiple-choice",
    "category": "品質コスト",
    "topicTags": [
      "品質コスト"
    ],
    "difficulty": 3,
    "question": "製品を出荷前に全数検査することによって，出荷後の故障数を減少させ，全体の費用を低減したい。次の条件で全数検査を行ったときに低減できる費用は何万円か。ここで，検査時に故障が発見された製品は修理して出荷するものとする。\n\n[条件]\n(1)　製造する個数：500個\n(2)　全数検査を実施しなかった場合の，出荷個数に対する故障率：3%\n(3)　全数検査で発見される製造個数に対する故障率：2%\n(4)　全数検査を実施した場合の，出荷個数に対する故障率：1%\n(5)　検査費用：1万円／個\n(6)　出荷以前の故障修理費用：50万円／個\n(7)　出荷後の故障修理費用：200万円／個",
    "choices": {
      "ア": "1,000",
      "イ": "1,500",
      "ウ": "2,000",
      "エ": "2,250"
    },
    "answer": "ア",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "isCalculation": true,
    "explanation": "検査なしでは15件×200万円＝3,000万円です。検査ありでは検査500万円、出荷前修理500万円、出荷後修理1,000万円で計2,000万円になります。差額は1,000万円です。",
    "choiceExplanations": {
      "ア": "検査なし3,000万円から検査あり2,000万円を引いた額です。",
      "イ": "1,500万円は検査ありの出荷前・出荷後の修理費の合計で、検査費を含む削減額ではありません。",
      "ウ": "2,000万円は検査ありの場合に掛かる総費用です。",
      "エ": "提示の故障率と費用を使い、検査費、出荷前修理、出荷後修理を全て計上すると削減額は1,000万円です。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2013a-am2-q10",
    "exam": "sa",
    "session": "am2",
    "year": 2013,
    "season": "autumn",
    "qNumber": 10,
    "type": "multiple-choice",
    "category": "ソフトウェアテスト",
    "topicTags": [
      "ソフトウェアテスト"
    ],
    "difficulty": 3,
    "question": "学生レコードを処理するプログラムをテストするために，実験計画法を用いてテストケースを決定する。学生レコード中のデータ項目（学生番号，科目コード，得点）を二つの状態で表す。テスト対象のデータ項目から任意に二つのデータ項目を選び，二つのデータ項目がとる状態の全ての組合せが必ず同一回数ずつ存在するように基準を設けた場合に，次の8通りのテストケースの候補のうち，最少で幾つを採択すればよいか。\n\n\n| テストケース No. | 学生番号 | 科目コード | 得点 |\n| --- | --- | --- | --- |\n| 1 | 存在する | 存在する | 数字である |\n| 2 | 存在する | 存在する | 数字でない |\n| 3 | 存在する | 存在しない | 数字である |\n| 4 | 存在する | 存在しない | 数字でない |\n| 5 | 存在しない | 存在する | 数字である |\n| 6 | 存在しない | 存在する | 数字でない |\n| 7 | 存在しない | 存在しない | 数字である |\n| 8 | 存在しない | 存在しない | 数字でない |",
    "choices": {
      "ア": "2",
      "イ": "3",
      "ウ": "4",
      "エ": "6"
    },
    "answer": "ウ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "isCalculation": true,
    "explanation": "二値の二項目には四通りの組合せがあります。例えばNo.1、4、6、7なら、どの二項目を取り出しても四通りが一回ずつ現れます。",
    "choiceExplanations": {
      "ア": "二項目に四通りあるため、2件では半分しか網羅できません。",
      "イ": "3件でも少なくとも一つの状態の組合せが出現しません。",
      "ウ": "No.1、4、6、7で、全ての二項目の組について四通りを一回ずつ検証できます。",
      "エ": "4件で条件を満たすので、6件は最小件数ではありません。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2013a-am2-q11",
    "exam": "sa",
    "session": "am2",
    "year": 2013,
    "season": "autumn",
    "qNumber": 11,
    "type": "multiple-choice",
    "category": "ソフトウェアテスト",
    "topicTags": [
      "ソフトウェアテスト"
    ],
    "difficulty": 3,
    "question": "図は，テスト項目消化件数 X において，目標のバグ累積件数に到達したことを示す。 この図の状況の説明として，適切なものはどれか。",
    "choices": {
      "ア": "テスト工程が順調に終了したことを示す。",
      "イ": "テスト前段階での机上チェックやシミュレーションが十分されていることを示す。",
      "ウ": "まだ多くのバグが内在している可能性があることを示す。",
      "エ": "目標のバグ累積件数が達成されたので，出荷してもよいことを示す。"
    },
    "answer": "ウ",
    "hasImage": true,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "バグの累積件数が目標に達したことだけで、バグの出現が収束したとは判断できません。テストを追加したときに新たな欠陥が出る余地があります。",
    "choiceExplanations": {
      "ア": "順調に終了したと判断するには、テストの完了条件とバグの収束を確認する必要があります。",
      "イ": "累積件数と消化件数だけから、前工程のレビューやシミュレーションが十分だったとは分かりません。",
      "ウ": "目標に達した時点でも、追加のテストで未検出の欠陥が見つかる可能性があります。",
      "エ": "累積目標は出荷可否を単独で決める条件ではなく、残存する重大欠陥なども確認します。"
    },
    "explanationCoverage": "full",
    "needsReview": true,
    "publicAllowed": false
  },
  {
    "id": "sa-2013a-am2-q12",
    "exam": "sa",
    "session": "am2",
    "year": 2013,
    "season": "autumn",
    "qNumber": 12,
    "type": "multiple-choice",
    "category": "保守管理",
    "topicTags": [
      "保守管理"
    ],
    "difficulty": 3,
    "question": "全国に分散しているシステムの保守に関する記述のうち，適切なものはどれか。",
    "choices": {
      "ア": "故障発生時に遠隔保守を実施することによって駆け付け時間が不要になり，MTBFは長くなる。",
      "イ": "故障発生時に行う臨時保守によって，MTBFは長くなる。",
      "ウ": "保守センタを1か所集中から分散配置に変えて駆け付け時間を短縮することによって，MTTRは短くなる。",
      "エ": "予防保守を実施することによって，MTTRは短くなる。"
    },
    "answer": "ウ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "平均修復時間MTTRには、故障を検出して復旧するまでの時間が関わります。駆け付けを速くすれば復旧までの平均時間が短くなります。",
    "choiceExplanations": {
      "ア": "駆け付け時間の短縮は、故障までの平均時間であるMTBFではなく、修復時間に効きます。",
      "イ": "故障後に臨時保守を行うだけでは、次の故障までの時間が延びるとは限りません。",
      "ウ": "保守員の到着時間が短くなれば、復旧をより早く始められます。",
      "エ": "予防保守は故障の発生を減らす取り組みで、故障時の修復時間を直接短くするものではありません。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2013a-am2-q13",
    "exam": "sa",
    "session": "am2",
    "year": 2013,
    "season": "autumn",
    "qNumber": 13,
    "type": "multiple-choice",
    "category": "ソフトウェア開発",
    "topicTags": [
      "ソフトウェア開発"
    ],
    "difficulty": 3,
    "question": "銀行の勘定系システムなどのような特定の分野のシステムに対して，業務知識，再利用部品，ツールなどを体系的に整備し，再利用を促進することによって，ソフトウェア開発の効率向上を図る活動や手法はどれか。",
    "choices": {
      "ア": "コンカレントエンジニアリング",
      "イ": "ドメインエンジニアリング",
      "ウ": "フォワードエンジニアリング",
      "エ": "リバースエンジニアリング"
    },
    "answer": "イ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "ドメインエンジニアリングでは、特定分野のシステム群に共通する知識や部品を整理し、新しいシステムでも再利用できるようにします。",
    "choiceExplanations": {
      "ア": "複数工程を同時並行で進めて期間を短縮するのがコンカレントエンジニアリングです。",
      "イ": "対象分野の共通要素を抽出し、知識・部品・ツールを体系化する活動です。",
      "ウ": "設計など上位の情報から実装を作る方向をフォワードエンジニアリングと呼びます。",
      "エ": "既存実装から設計や仕様を読み解くのがリバースエンジニアリングです。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2013a-am2-q14",
    "exam": "sa",
    "session": "am2",
    "year": 2013,
    "season": "autumn",
    "qNumber": 14,
    "type": "multiple-choice",
    "category": "BABOK",
    "topicTags": [
      "BABOK"
    ],
    "difficulty": 3,
    "question": "BABOK では，要求をビジネス要求，ステークホルダ要求，ソリューション要求及び移行要求の 4 種類に分類している。ソリューション要求の説明はどれか。",
    "choices": {
      "ア": "経営戦略や情報化戦略などから求められる要求であり，エンタープライズアナリシスの活動で定義している。",
      "イ": "新システムへのデータ変換や要員教育などに関する要求であり，ソリューションのアセスメントと妥当性確認の活動で定義している。",
      "ウ": "組織・業務・システムが実現すべき機能要求と非機能要求であり，要求アナリシスの活動で定義している。",
      "エ": "利用部門や運用部門などから個別に発せられるニーズであり，要求アナリシスの活動で定義している。"
    },
    "answer": "ウ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "出題時のBABOKでは、ビジネスやステークホルダの要求を満たすために必要な機能・非機能特性をソリューション要求として定義します。",
    "choiceExplanations": {
      "ア": "組織が実現したい目的や成果を示すビジネス要求です。",
      "イ": "切替えに伴う変換や教育など、一時的に必要な条件は移行要求です。",
      "ウ": "解決策がどんな機能と品質を備えるべきかを示すソリューション要求です。",
      "エ": "関係者ごとのニーズはステークホルダ要求として整理します。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2013a-am2-q15",
    "exam": "sa",
    "session": "am2",
    "year": 2013,
    "season": "autumn",
    "qNumber": 15,
    "type": "multiple-choice",
    "category": "IT投資評価",
    "topicTags": [
      "IT投資評価"
    ],
    "difficulty": 3,
    "question": "IT投資案件Xの投資効果をNPVで評価する場合の算出式はどれか。\n IT投資案件X（割引率：2.5%）\n\n\n| 年 | 0 | 1 | 2 | 3 | 4 | 5 |\n| --- | --- | --- | --- | --- | --- | --- |\n| キャッシュイン |  | 100 | 90 | 80 | 60 | 50 |\n| キャッシュアウト | 200 |  |  |  |  |  |",
    "choices": {
      "ア": "−200 + 100/0.025 + 90/0.025² + 80/0.025³ + 60/0.025⁴ + 50/0.025⁵",
      "イ": "−200 + 100/0.025⁵ + 90/0.025⁴ + 80/0.025³ + 60/0.025² + 50/0.025",
      "ウ": "−200 + 100/1.025 + 90/1.025² + 80/1.025³ + 60/1.025⁴ + 50/1.025⁵",
      "エ": "−200 + 100/1.025⁵ + 90/1.025⁴ + 80/1.025³ + 60/1.025² + 50/1.025"
    },
    "answer": "ウ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "isCalculation": true,
    "explanation": "将来の受取りを年数に応じて現在価値に直し、時点0の初期投資200を引きます。割引率2.5%なので、n年目の分母は1.025のn乗です。",
    "choiceExplanations": {
      "ア": "割引率そのものの累乗で割ると、将来の金額の現在価値が元の額より大きくなってしまいます。",
      "イ": "分母の元が0.025になっている上、年と指数の対応も逆になっています。",
      "ウ": "年数と指数が一致し、割引係数の基数は1＋0.025です。",
      "エ": "基数は正しいですが、5年目の50に1年分しか割引を掛けていません。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2013a-am2-q16",
    "exam": "sa",
    "session": "am2",
    "year": 2013,
    "season": "autumn",
    "qNumber": 16,
    "type": "multiple-choice",
    "category": "要求分析",
    "topicTags": [
      "要求分析"
    ],
    "difficulty": 3,
    "question": "要求の分析に当たって，データとプロセス（データの作成，読取り，更新，削除）の対応関係を検証するものはどれか。",
    "choices": {
      "ア": "CRUDマトリックス",
      "イ": "FURPS+モデル",
      "ウ": "KAOS法",
      "エ": "MoSCoW分析"
    },
    "answer": "ア",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "CRUDマトリックスでは、業務プロセスごとに各データを作成、読取り、更新、削除するかを表に示し、作成元や利用先の漏れを確認します。",
    "choiceExplanations": {
      "ア": "Create、Read、Update、Deleteの四操作をプロセスとデータの交点に記録します。",
      "イ": "FURPS+は機能性、ユーザビリティ、信頼性などの観点で要求を分類します。",
      "ウ": "KAOSはゴールを分解して要求を導く方法です。",
      "エ": "MoSCoWは必須・重要・任意などで要求の優先度を整理します。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2013a-am2-q17",
    "exam": "sa",
    "session": "am2",
    "year": 2013,
    "season": "autumn",
    "qNumber": 17,
    "type": "multiple-choice",
    "category": "プロジェクト管理",
    "topicTags": [
      "プロジェクト管理"
    ],
    "difficulty": 3,
    "question": "事業目標達成のためのプログラムマネジメントの考え方として，適切なものはどれか。",
    "choices": {
      "ア": "活動全体を複数のプロジェクトの結合体と捉え，複数のプロジェクトの連携，統合，相互作用を通じて価値を高め，組織全体の戦略の実現を図る。",
      "イ": "個々のプロジェクト管理を更に細分化することによって，プロジェクトに必要な技術や確保すべき経営資源の明確化を図る。",
      "ウ": "システムの開発に使用するプログラム言語や開発手法を早期に検討することによって，開発リスクを低減し，投資効果の最大化を図る。",
      "エ": "リスクを最小化するように支援する専門組織を設けることによって，組織全体のプロジェクトマネジメントの能力と品質の向上を図る。"
    },
    "answer": "ア",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "プログラムマネジメントは、関連プロジェクトをまとめ、依存関係や共通の成果を調整して、個別管理では得にくい事業上の価値を実現します。",
    "choiceExplanations": {
      "ア": "関連プロジェクトを統合して価値を高め、組織の戦略目標につなげます。",
      "イ": "一つのプロジェクトの管理を細分化しても、プロジェクト間の成果や依存関係は管理できません。",
      "ウ": "開発手法の早期評価は個別プロジェクトのリスク対策として行えます。",
      "エ": "専門組織による管理支援はPMOなどの役割で、事業目標に向けたプロジェクト群の一体管理とは異なります。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2013a-am2-q18",
    "exam": "sa",
    "session": "am2",
    "year": 2013,
    "season": "autumn",
    "qNumber": 18,
    "type": "multiple-choice",
    "category": "表示装置",
    "topicTags": [
      "表示装置"
    ],
    "difficulty": 3,
    "question": "有機ELディスプレイの説明として，適切なものはどれか。",
    "choices": {
      "ア": "電圧をかけて発光素子を発光させて表示する。",
      "イ": "電子ビームが発光体に衝突して生じる発光で表示する。",
      "ウ": "透過する光の量を制御することで表示する。",
      "エ": "放電によって発生した紫外線で，蛍光体を発光させて表示する。"
    },
    "answer": "ア",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "有機ELでは、有機材料に電流を流すと素子そのものが光ります。液晶のように背面光を通す量で明暗を作る仕組みとは異なります。",
    "choiceExplanations": {
      "ア": "電圧をかけて素子を直接発光させます。",
      "イ": "電子ビームで蛍光体を光らせるのはCRTです。",
      "ウ": "透過光の量を制御するのは透過型の液晶ディスプレイです。",
      "エ": "放電で生じた紫外線を蛍光体に当てるのはプラズマディスプレイです。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2013a-am2-q19",
    "exam": "sa",
    "session": "am2",
    "year": 2013,
    "season": "autumn",
    "qNumber": 19,
    "type": "multiple-choice",
    "category": "性能計算",
    "topicTags": [
      "性能計算"
    ],
    "difficulty": 3,
    "question": "1台のCPUの性能を1とするとき，そのCPUをn台用いたマルチプロセッサの性能Pが，\n P = n / {1 + (n - 1)a} で表されるとする。ここで，aはオーバヘッドを表す定数である。例えば，a = 0.1，n = 4 とすると，P ≒ 3 なので，4台のCPUから成るマルチプロセッサの性能は約3になる。この式で表されるマルチプロセッサの性能には上限があり，nを幾ら大きくしてもPはある値以上には大きくならない。a = 0.1の場合，Pの上限は幾らか。",
    "choices": {
      "ア": "5",
      "イ": "10",
      "ウ": "15",
      "エ": "20"
    },
    "answer": "イ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "isCalculation": true,
    "explanation": "分子と分母をnで割ると、P＝1／(0.1＋0.9/n)となります。nを増やすと0.9/nは0に近づき、Pは10に近づきます。",
    "choiceExplanations": {
      "ア": "5は上限ではなく、nが十分大きければPは5を超えます。",
      "イ": "分母の下限が0.1なので、性能は1÷0.1＝10に近づきます。",
      "ウ": "15に達するには分母が0.1未満である必要があります。",
      "エ": "nを増やしても、分母に残る0.1のため性能は20には達しません。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2013a-am2-q20",
    "exam": "sa",
    "session": "am2",
    "year": 2013,
    "season": "autumn",
    "qNumber": 20,
    "type": "multiple-choice",
    "category": "性能計算",
    "topicTags": [
      "性能計算"
    ],
    "difficulty": 3,
    "question": "ページング方式の仮想記憶において，主記憶の1回のアクセス時間が300ナノ秒で，主記憶アクセス100万回に1回の割合でページフォールトが発生し，ページフォールト1回当たり200ミリ秒のオーバヘッドを伴うコンピュータがある。主記憶の平均アクセス時間を短縮させる改善策を，効果の高い順に並べたものはどれか。\n[改善策]\na 主記憶の1回のアクセス時間はそのままで，ページフォールト発生時の1回当たりのオーバヘッド時間を1/5に短縮する。\nb 主記憶の1回のアクセス時間を1/4に短縮する。ただし，ページフォールトの発生率は1.2倍となる。\nc 主記憶の1回のアクセス時間を1/3に短縮する。この場合，ページフォールトの発生率は変化しない。",
    "choices": {
      "ア": "a, b, c",
      "イ": "a, c, b",
      "ウ": "b, a, c",
      "エ": "c, b, a"
    },
    "answer": "エ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "isCalculation": true,
    "explanation": "ページフォールトの平均加算時間は200ms÷100万＝200nsです。aは300＋40＝340ns、bは75＋240＝315ns、cは100＋200＝300nsになります。",
    "choiceExplanations": {
      "ア": "aは340nsで三案中最も遅く、先頭に置けません。",
      "イ": "aはcより40ns遅いので、aをcより前に置く順序は逆です。",
      "ウ": "bはaより速いものの、cの300nsには及びません。",
      "エ": "平均時間が300、315、340nsの順になるので、c、b、aが正解です。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2013a-am2-q21",
    "exam": "sa",
    "session": "am2",
    "year": 2013,
    "season": "autumn",
    "qNumber": 21,
    "type": "multiple-choice",
    "category": "SQL",
    "topicTags": [
      "SQL"
    ],
    "difficulty": 3,
    "question": "“社員”表から同姓同名が存在する社員の氏名を抽出するSQL文はどれか。\n 社員\n\n\n| 社員番号 | 氏名 | 生年月日 | 所属 |\n| --- | --- | --- | --- |\n| 0001 | 新井　健二 | 1970-02-04 | 営業部 |\n| 0002 | 鈴木　太郎 | 1975-03-13 | 総務部 |\n| 0003 | 佐藤　宏 | 1981-07-11 | 技術部 |\n| 0004 | 田中　博 | 1978-01-24 | 企画部 |\n| 0005 | 鈴木　太郎 | 1968-11-09 | 営業部 |\n| ： | ： | ： | ： |",
    "choices": {
      "ア": "`SELECT 氏名 FROM 社員 GROUP BY 氏名 HAVING COUNT(*) > 1`",
      "イ": "`SELECT 氏名 FROM 社員 WHERE 氏名 = 氏名`",
      "ウ": "`SELECT 氏名 FROM 社員 WHERE 氏名 = 氏名 ORDER BY 氏名`",
      "エ": "`SELECT 氏名, COUNT(*) FROM 社員 GROUP BY 氏名`"
    },
    "answer": "ア",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "氏名で行をグループ化し、同じ氏名の行が2件以上のグループだけをHAVINGで残すと、同姓同名が存在する氏名を抽出できます。",
    "choiceExplanations": {
      "ア": "GROUP BYで氏名ごとにまとめ、HAVING COUNT(*) > 1で複数件の氏名だけを返します。",
      "イ": "同一行の氏名をその行の氏名自身と比較しており、別の行との重複は判定しません。",
      "ウ": "ORDER BYで並べ替えても、同じ氏名が1件だけの行が残ります。",
      "エ": "氏名別の件数は集計できますが、1件の氏名を除外する条件がありません。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2013a-am2-q22",
    "exam": "sa",
    "session": "am2",
    "year": 2013,
    "season": "autumn",
    "qNumber": 22,
    "type": "multiple-choice",
    "category": "データベース",
    "topicTags": [
      "データベース"
    ],
    "difficulty": 3,
    "question": "DBMS に実装すべき原子性（atomicity）を説明したものはどれか。",
    "choices": {
      "ア": "同一データベースに対する同一処理は，何度実行しても結果は同じである。",
      "イ": "トランザクションが完了すると，その後にハードウェア障害が発生しても，更新されたデータベースの内容は保証される。",
      "ウ": "トランザクション内の処理は，全てが実行されるか，全てが取り消されるかのいずれかしかない。",
      "エ": "一つのトランザクションの処理結果は，他のトランザクション処理の影響を受けることはない。"
    },
    "answer": "ウ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "原子性とは、トランザクション内の複数の更新を一つの単位として扱い、全て成功するか全て取り消すかを保証する性質です。",
    "choiceExplanations": {
      "ア": "同じ操作を繰り返しても結果が同じという性質は冪等性です。",
      "イ": "確定した変更が障害後も残るという性質は耐久性です。",
      "ウ": "途中までの更新結果を残さず、一連の処理を全体で確定または取り消します。",
      "エ": "並行するトランザクション間の干渉から結果を守るのは独立性です。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2013a-am2-q23",
    "exam": "sa",
    "session": "am2",
    "year": 2013,
    "season": "autumn",
    "qNumber": 23,
    "type": "multiple-choice",
    "category": "ストレージ",
    "topicTags": [
      "ストレージ"
    ],
    "difficulty": 3,
    "question": "磁気ディスク装置や磁気テープ装置などのストレージ（補助記憶装置）を，通常のLANとは別の高速な専用ネットワークで構成する方式はどれか。",
    "choices": {
      "ア": "DAFS",
      "イ": "DAS",
      "ウ": "NAS",
      "エ": "SAN"
    },
    "answer": "エ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "SANは、サーバとストレージの間を一般のLANから分けた専用網で接続して記憶装置を提供します。",
    "choiceExplanations": {
      "ア": "DAFSはファイルへ効率的にアクセスするためのプロトコルです。",
      "イ": "DASは特定のサーバに直接つながれたストレージです。",
      "ウ": "NASは通常、LAN上でファイル共有を提供する装置です。",
      "エ": "SANはストレージ専用ネットワークで磁気ディスクなどを接続する方式です。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2013a-am2-q24",
    "exam": "sa",
    "session": "am2",
    "year": 2013,
    "season": "autumn",
    "qNumber": 24,
    "type": "multiple-choice",
    "category": "公開鍵基盤",
    "topicTags": [
      "公開鍵基盤"
    ],
    "difficulty": 3,
    "question": "何らかの理由で有効期間中に失効になったデジタル証明書の一覧を示すデータはどれか。",
    "choices": {
      "ア": "CA",
      "イ": "CP",
      "ウ": "CPS",
      "エ": "CRL"
    },
    "answer": "エ",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "認証局が証明書を期限前に失効させた場合、その証明書を識別する情報をCRLに掲載し、利用者側で失効を確認できるようにします。",
    "choiceExplanations": {
      "ア": "CAは証明書を発行・失効する認証局を指します。",
      "イ": "CPは証明書をどのような目的と要件で使うかを示すポリシーです。",
      "ウ": "CPSは認証局が証明書業務を運用する具体的な手続を示します。",
      "エ": "CRLは有効期間内に失効した証明書の一覧です。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "sa-2013a-am2-q25",
    "exam": "sa",
    "session": "am2",
    "year": 2013,
    "season": "autumn",
    "qNumber": 25,
    "type": "multiple-choice",
    "category": "災害対策",
    "topicTags": [
      "災害対策"
    ],
    "difficulty": 3,
    "question": "メインサイトには，業務サーバとストレージを設置しており，PCから業務サーバのデータを更新している。また，DR（Disaster Recovery）サイトには，メインサイトと同様の待機サーバとストレージを設置している。このとき，RPO（Recovery Point Objective）を最も短く設定できる対策はどれか。",
    "choices": {
      "ア": "メインサイトの業務データは，DRサイトに同期レプリケーションを行う。",
      "イ": "メインサイトの業務データは，業務処理の行われない夜間にバッチ処理でDRサイトへ転送する。",
      "ウ": "メインサイトの業務データは，定期的にメインサイトでテープバックアップを行い，早期復旧できるように，テープをDRサイトで保管する。",
      "エ": "メインサイトの障害発生時に，PCからDRサイトの待機サーバに接続できる仕組みを用意する。"
    },
    "answer": "ア",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p900000027za-att/2013h25a_sa_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "explanation": "RPOは障害時にデータをいつの状態まで戻せるかという目標です。同期複製なら更新の確定に合わせてDR側にも反映されるため、未複製の時間を最も短くできます。",
    "choiceExplanations": {
      "ア": "更新と複製を同期させるため、失われる更新の範囲を最小化できます。",
      "イ": "次回の夜間転送までに行われた更新は、DR側に届いていません。",
      "ウ": "最後に取得したバックアップ以後の更新は復元できません。",
      "エ": "待機サーバに早くつなげるだけでは、DR側データの鮮度は向上しません。"
    },
    "explanationCoverage": "full"
  }
];
