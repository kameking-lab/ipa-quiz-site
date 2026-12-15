// Source: IPA プロジェクトマネージャ試験 高度試験共通 午前I 2019年度春期
import type { Question } from "@/lib/questions/types";

export const PM_QUESTIONS_2019_SPRING_AM1: Question[] = [
  {
    "id": "pm-2019h-am1-q1",
    "exam": "pm",
    "session": "am1",
    "year": 2019,
    "season": "spring",
    "qNumber": 1,
    "type": "multiple-choice",
    "category": "基礎理論",
    "topicTags": [],
    "difficulty": 3,
    "isCalculation": true,
    "question": "0以上255以下の整数 n に対して、\n\n```text\nnext(n) =\n  n+1  （0 ≤ n < 255）\n  0    （n = 255）\n```\n\nと定義する。next(n) と等しい式はどれか。ここで、x AND y 及び x OR y は、それぞれ x と y を2進数表現にして、桁ごとの論理積及び論理和をとったものとする。",
    "choices": {
      "ア": "(n+1) AND 255",
      "イ": "(n+1) AND 256",
      "ウ": "(n+1) OR 255",
      "エ": "(n+1) OR 256"
    },
    "answer": "ア",
    "explanation": "255は下位8ビットが全て1のマスクです。n＋1が1～255ならそのまま残り、256になったときは9ビット目だけが1なので、マスク後は0になります。",
    "choiceExplanations": {
      "ア": "下位8ビットだけを残すので、0～255で一周する動きになります。",
      "イ": "256との論理積で残るのは9ビット目で、nが255なら256になります。",
      "ウ": "下位8ビットを強制的に1にする式です。例えばn＝0の結果が255になります。",
      "エ": "9ビット目を強制的に1にするので、結果は256未満になりません。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2019h-am1-q2",
    "exam": "pm",
    "session": "am1",
    "year": 2019,
    "season": "spring",
    "qNumber": 2,
    "type": "multiple-choice",
    "category": "基礎理論",
    "topicTags": [],
    "difficulty": 3,
    "question": "AIにおけるディープラーニングに関する記述として、最も適切なものはどれか。",
    "choices": {
      "ア": "あるデータから結果を求める処理を、人間の脳神経回路のように多層の処理を重ねることによって、複雑な判断をできるようにする。",
      "イ": "大量のデータからまだ知られていない新たな規則や仮説を発見するために、想定値から大きく外れている例外事項を取り除きながら分析を繰り返す手法である。",
      "ウ": "多様なデータや大量のデータに対して、三段論法,統計的手法やパターン認識手法を組み合わせることによって、高度なデータ分析を行う手法である。",
      "エ": "知識がルールに従って表現されており、演繹手法を利用した推論によって有意な結論を導く手法である。"
    },
    "answer": "ア",
    "explanation": "深層学習では、多層のニューラルネットワークの重みをデータから調整します。例えば画像では、輪郭のような局所的特徴から複雑な形の特徴へと段階的に処理できます。",
    "choiceExplanations": {
      "ア": "多層の処理によって複雑な入力と出力の関係を学習します。",
      "イ": "外れ値の扱いや規則の発見はデータ分析の話で、多層ネットワークによる学習は示していません。",
      "ウ": "複数の分析技法を組み合わせても、多層のニューラルネットワークを学習させるとは限りません。",
      "エ": "明示した規則から結論を導く演繹推論です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2019h-am1-q3",
    "exam": "pm",
    "session": "am1",
    "year": 2019,
    "season": "spring",
    "qNumber": 3,
    "type": "multiple-choice",
    "category": "基礎理論",
    "topicTags": [],
    "difficulty": 3,
    "isCalculation": true,
    "question": "次の手順はシェルソートによる整列を示している。データ列7,2, 8, 3, 1, 9, 4,5,6を手順 (1) ~ (4)に従って整列するとき、手順(3)を何回繰り返して完了するか。ここで、[ ] は小数点以下を切り捨てた結果を表す。\n\n［手順］\n(1) “H←[データ数÷3]”とする。\n(2) データ列を、互いに H要素分だけ離れた要素の集まりから成る部分列とし、それぞれの部分列を、挿入法を用いて整列する。\n(3) “H← [H÷3]” とする。\n(4) Hが0であればデータ列の整列は完了し、0でなければ (2) に戻る。",
    "choices": {
      "ア": "2",
      "イ": "3",
      "ウ": "4",
      "エ": "5"
    },
    "answer": "ア",
    "explanation": "データは9個なので手順(1)でH＝3です。手順(3)の1回目でH＝1、2回目でH＝0となり、ここで手順(4)の終了条件を満たします。",
    "choiceExplanations": {
      "ア": "手順(3)による更新は3→1と1→0の2回です。",
      "イ": "Hの値は3種類ですが、最初の3は手順(1)で設定します。",
      "ウ": "整列操作を数える場合と、Hを更新する回数は別です。更新は3→1→0で終わります。",
      "エ": "割り算の結果を毎回切り捨てるため、H＝1から次の1回で0になります。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2019h-am1-q4",
    "exam": "pm",
    "session": "am1",
    "year": 2019,
    "season": "spring",
    "qNumber": 4,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [],
    "difficulty": 3,
    "question": "スーパスカラの説明として、適切なものはどれか。",
    "choices": {
      "ア": "一つのチップ内に複数のプロセッサコアを実装し、複数のスレッドを並列に実行する。",
      "イ": "一つのプロセッサコアで複数のスレッドを切り替えて並列に実行する。",
      "ウ": "一つの命令で、複数の異なるデータに対する演算を、複数の演算器を用いて並列に実行する。",
      "エ": "並列実行可能な複数の命令を、複数の演算器に振り分けることによって並列に実行する。"
    },
    "answer": "エ",
    "explanation": "スーパスカラでは、同時実行できる別々の命令を一つのコアから複数の実行ユニットへ送り、同じ時間帯に処理します。",
    "choiceExplanations": {
      "ア": "複数のコアを設けるマルチコア方式の説明です。",
      "イ": "スレッドの切替えは、同一コアで複数命令を同時発行することとは別です。",
      "ウ": "一命令で複数のデータを処理するSIMDの説明です。",
      "エ": "実行ユニットに複数の独立した命令を割り振る点が該当します。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2019h-am1-q5",
    "exam": "pm",
    "session": "am1",
    "year": 2019,
    "season": "spring",
    "qNumber": 5,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [],
    "difficulty": 3,
    "isCalculation": true,
    "question": "あるクライアントサーバシステムにおいて、クライアントから要求された 1件の検索を処理するために、サーバで平均 100 万命令が実行される。1件の検索につき,ネットワーク内で転送されるデータは平均2×10^5 バイトである。このサーバの性能は 100 MIPS であり、ネットワークの転送速度は8×10^7 ビット/秒である。このシステムにおいて、1秒間に処理できる検索要求は何件か。ここで、処理できる件数は、サーバとネットワークの処理能力だけで決まるものとする。また、1バイトは8ビットとする。",
    "choices": {
      "ア": "50",
      "イ": "100",
      "ウ": "200",
      "エ": "400"
    },
    "answer": "ア",
    "explanation": "サーバは毎秒100件を処理できます。回線は1件につき2×10⁵×8＝1.6×10⁶ビットを転送するので毎秒50件です。両方を通るため回線側が上限です。",
    "choiceExplanations": {
      "ア": "8×10⁷を1件当たり1.6×10⁶ビットで割ると50件です。",
      "イ": "100件はサーバ単体の上限です。回線で100件分を運ぶには毎秒1.6×10⁸ビットを要します。",
      "ウ": "200件には回線速度の4倍が必要です。",
      "エ": "ビット毎秒をバイト単位のデータ量で割ると400になりますが、単位がそろっていません。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2019h-am1-q6",
    "exam": "pm",
    "session": "am1",
    "year": 2019,
    "season": "spring",
    "qNumber": 6,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [],
    "difficulty": 3,
    "question": "二つのタスクが共用する二つの資源を排他的に使用するとき、デッドロックが発生するおそれがある。このデッドロックの発生を防ぐ方法はどれか。",
    "choices": {
      "ア": "一方のタスクの優先度を高くする。",
      "イ": "資源獲得の順序を両方のタスクで同じにする。",
      "ウ": "資源獲得の順序を両方のタスクで逆にする。",
      "エ": "両方のタスクの優先度を同じにする。"
    },
    "answer": "イ",
    "explanation": "両タスクが必ず資源Xを取ってからYを取るなら、先にXを取れなかったタスクはYを先取りできません。互いの資源を待つ循環が生じなくなります。",
    "choiceExplanations": {
      "ア": "実行順序の優先度を変えても、資源を保持したまま互いに待つ状態は起こり得ます。",
      "イ": "全タスクが同じ順に資源を要求するため、循環待ちを作れません。",
      "ウ": "それぞれが異なる資源を先に取るため、残りの一つを互いに待ち得ます。",
      "エ": "同じ優先度という条件では、資源を取る順序は決まりません。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2019h-am1-q7",
    "exam": "pm",
    "session": "am1",
    "year": 2019,
    "season": "spring",
    "qNumber": 7,
    "type": "multiple-choice",
    "category": "基礎理論",
    "topicTags": [],
    "difficulty": 3,
    "isCalculation": true,
    "question": "次の二つの回路の入力に値を与えたとき、表の入力 A, B, C, D と出力 E, F の組合せのうち、全ての素子が論理積素子で構成された左側の回路でだけ成立するものはどれか。",
    "choices": {
      "ア": "A=0, B=0, C=0, D=0 -> E=0, F=0",
      "イ": "A=0, B=0, C=1, D=1 -> E=1, F=1",
      "ウ": "A=1, B=1, C=0, D=1 -> E=0, F=0",
      "エ": "A=1, B=1, C=1, D=1 -> E=1, F=1"
    },
    "answer": "ウ",
    "explanation": "まずBとCを結合し、その結果をAと結合してE、Dと結合してFを得ます。ウでは左側の論理積による出力が(0, 0)、右側の論理和による出力が(1, 1)になります。",
    "choiceExplanations": {
      "ア": "全て0なので左右共に出力は(0, 0)です。",
      "イ": "CとDが1のとき、示された(1, 1)になるのは右の論理和回路です。",
      "ウ": "BとCが1と0なので、左では途中の信号が0となり、二つの出力も0になります。",
      "エ": "全て1なら左右共に出力は(1, 1)です。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-20261119/sc-2019h-am1-q7.png"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2019h-am1-q8",
    "exam": "pm",
    "session": "am1",
    "year": 2019,
    "season": "spring",
    "qNumber": 8,
    "type": "multiple-choice",
    "category": "開発技術",
    "topicTags": [],
    "difficulty": 3,
    "question": "コンピュータグラフィックスにおける、レンダリングに関する記述として、適切なものはどれか。",
    "choices": {
      "ア": "異なる色のピクセルを混ぜて配置することによって、中間色を表現すること",
      "イ": "複数の静止画を1枚ずつ連続表示することによって、動画を作ること",
      "ウ": "物体の表面に陰影を付けたり、光を反射させたりして、画像を作ること",
      "エ": "物体をワイヤフレーム、ポリゴンなどを用いて、モデル化すること"
    },
    "answer": "ウ",
    "explanation": "レンダリングは、モデルの形状や材質、照明、視点などを基に、画面に表示する画像を計算する工程です。例えば光源の位置から、物体が作る影の形を計算します。",
    "choiceExplanations": {
      "ア": "複数の色を細かく並べて中間色に見せるディザリングなどの説明です。",
      "イ": "静止画の連続表示はアニメーションの仕組みです。",
      "ウ": "照明や物体の反射を考慮して画像化する処理がレンダリングです。",
      "エ": "形状をポリゴンなどで作る処理はモデリングに当たります。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2019h-am1-q9",
    "exam": "pm",
    "session": "am1",
    "year": 2019,
    "season": "spring",
    "qNumber": 9,
    "type": "multiple-choice",
    "category": "データベース",
    "topicTags": [],
    "difficulty": 3,
    "question": "トランザクションのACID 特性のうち,一貫性(consistency)の説明はどれか。",
    "choices": {
      "ア": "整合性の取れたデータベースに対して、トランザクション実行後も整合性が取れている性質である。",
      "イ": "同時実行される複数のトランザクションは互いに干渉しないという性質である。",
      "ウ": "トランザクションは、完全に実行が完了するか、全く実行されなかったかの状態しかとらない性質である。",
      "エ": "ひとたびコミットすれば、その後どのような障害が起こっても状態の変更が保たれるという性質である。"
    },
    "answer": "ア",
    "explanation": "例えば参照先の行が必要という制約があるなら、取引処理が終わった時点でもその制約を満たす必要があります。これが一貫性です。",
    "choiceExplanations": {
      "ア": "処理の前後でデータベースの整合性制約が守られます。",
      "イ": "同時に動く処理の影響を隔離する独立性の説明です。",
      "ウ": "処理を全て行うか一切反映しないかを保証する原子性です。",
      "エ": "確定済みの変更を保持する永続性です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2019h-am1-q10",
    "exam": "pm",
    "session": "am1",
    "year": 2019,
    "season": "spring",
    "qNumber": 10,
    "type": "multiple-choice",
    "category": "ネットワーク",
    "topicTags": [],
    "difficulty": 3,
    "question": "プライベート IP アドレスを割り当てられたPCが NAPT (IPマスカレード) 機能をもつルータを経由して、インターネット上の Web サーバにアクセスしている。Web サーバからPCへの応答パケットに含まれるヘッダ情報のうち、このルータで書き換えられるフィールドの組合せとして、適切なものはどれか。",
    "choices": {
      "ア": "宛先IPアドレス、送信元IPアドレス",
      "イ": "宛先IPアドレス、宛先ポート番号",
      "ウ": "送信元IPアドレス、送信元ポート番号",
      "エ": "宛先ポート番号、送信元ポート番号"
    },
    "answer": "イ",
    "explanation": "NAPTのルータは、外部から届く応答の宛先を、変換時に記録した内部PCのIPアドレスとポート番号に戻します。応答の送信元はWebサーバです。",
    "choiceExplanations": {
      "ア": "送信元IPアドレスを変えると応答を送ったWebサーバの情報が変わり、内部PCのポートも復元されません。",
      "イ": "宛先のIPアドレスとポート番号を両方戻せば、内部PCの元の通信に配信できます。",
      "ウ": "二つとも送信元側で、応答を内部の宛先に戻す組合せではありません。",
      "エ": "宛先IPアドレスの復元がなく、Webサーバの送信元ポート番号まで変更しています。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2019h-am1-q11",
    "exam": "pm",
    "session": "am1",
    "year": 2019,
    "season": "spring",
    "qNumber": 11,
    "type": "multiple-choice",
    "category": "ネットワーク",
    "topicTags": [],
    "difficulty": 3,
    "question": "図のようなIPネットワークのLAN環境で、ホストAからホストBにパケットを送信する。LAN1 において、パケット内のイーサネットフレームの宛先と IP データグラムの宛先の組合せとして、適切なものはどれか。ここで、図中の MACn/IPm はホスト又はルータがもつインタフェースの MAC アドレスとIPアドレスを示す。",
    "choices": {
      "ア": "イーサネットフレームの宛先 (MAC2), IP データグラムの宛先 (IP2)",
      "イ": "イーサネットフレームの宛先 (MAC2), IP データグラムの宛先 (IP3)",
      "ウ": "イーサネットフレームの宛先 (MAC3), IP データグラムの宛先 (IP2)",
      "エ": "イーサネットフレームの宛先 (MAC3), IP データグラムの宛先 (IP3)"
    },
    "answer": "ウ",
    "explanation": "LAN1上でホストAの次にフレームを受け取るのはルータのLAN1側です。宛先MACはMAC3、IPでの最終宛先はホストBなので宛先IPはIP2です。",
    "choiceExplanations": {
      "ア": "MAC2はLAN2側のホストBのものです。LAN1での次の転送先はルータです。",
      "イ": "MAC2はLAN2側のホストB、IP3はルータで、次の転送先と最終宛先の指定が逆です。",
      "ウ": "MAC3でLAN1側のルータに渡し、IP2を宛先とするデータグラムを先へ転送してもらいます。",
      "エ": "IP3を指定するとIP上の最終宛先がルータ自身になります。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-20261119/sc-2019h-am1-q11.png"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2019h-am1-q12",
    "exam": "pm",
    "session": "am1",
    "year": 2019,
    "season": "spring",
    "qNumber": 12,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [],
    "difficulty": 3,
    "question": "リスクベース認証の特徴はどれか。",
    "choices": {
      "ア": "いかなる環境からの認証の要求においても認証方法を変更せずに、同一の手順によって普段どおりにシステムが利用できる。",
      "イ": "ハードウェアトークンとパスワードを併用させるなど、認証要求元の環境によらず常に二つの認証方式を併用することによって、安全性を高める。",
      "ウ": "普段と異なる環境からのアクセスと判断した場合、追加の本人認証をすることによって、不正アクセスに対抗し安全性を高める。",
      "エ": "利用者が認証情報を忘れ、かつ, Web ブラウザに保存しているパスワード情報も使用できない場合でも、救済することによって、利用者は普段どおりにシステムを利用できる。"
    },
    "answer": "ウ",
    "explanation": "リスクベース認証では、端末や接続状況などから認証要求の危険度を評価します。普段とは異なる環境からの要求に追加確認を求めるのがその例です。",
    "choiceExplanations": {
      "ア": "毎回同じ認証手順を取るので、アクセス時のリスクに応じた変化がありません。",
      "イ": "常時二つの方式を併用する設計で、リスクに応じて追加確認する設計とは異なります。",
      "ウ": "普段との違いを信号にして必要な場合に認証を強化しています。",
      "エ": "認証情報を失った利用者のアカウント回復を説明しています。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2019h-am1-q13",
    "exam": "pm",
    "session": "am1",
    "year": 2019,
    "season": "spring",
    "qNumber": 13,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [],
    "difficulty": 3,
    "question": "ディジタルフォレンジックスの手順を収集、検査、分析、報告に分けたとき、そのいずれかに該当するものはどれか。",
    "choices": {
      "ア": "サーバとネットワーク機器のログをログ管理サーバに集約し、リアルタイムに相関分析することによって、不正アクセスを検出する。",
      "イ": "ディスクを解析し、削除されたログファイルを復元することによって、不正アクセスの痕跡を発見する。",
      "ウ": "電子メールを外部に送る際に、本文及び添付ファイルを暗号化することによって、情報漏えいを防ぐ。",
      "エ": "プログラムを実行する際に、プログラムファイルのハッシュ値と脅威情報を突き合わせることによって、マルウェアを発見する。"
    },
    "answer": "イ",
    "explanation": "フォレンジックスは、事象の証拠を保全し、取り出したデータから何が起きたかを調べ、結果を報告する活動です。削除ログの復元と痕跡調査は検査・分析に当たります。",
    "choiceExplanations": {
      "ア": "リアルタイムにログを突き合わせるのは監視・検知の処理です。",
      "イ": "ディスクに残ったデータから削除ログを復元して事象を調べるもので、検査・分析に該当します。",
      "ウ": "送信時の暗号化は予防的な対策です。",
      "エ": "既知の脅威情報と照合して実行前後に検知する処理を説明しています。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2019h-am1-q14",
    "exam": "pm",
    "session": "am1",
    "year": 2019,
    "season": "spring",
    "qNumber": 14,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [],
    "difficulty": 3,
    "question": "情報セキュリティにおけるサンドボックスの説明はどれか。",
    "choices": {
      "ア": "OS, DBMS, アプリケーションソフトウェア、ネットワーク機器など多様なソフトウェアや機器が出力する大量のログデータを分析する。",
      "イ": "Web アプリケーションの入力フォームへの入力データに含まれる HTML タグ, JavaScript, SQL 文などを他の文字列に置き換えることによって、入力データ中に含まれる悪意のあるプログラムの実行を防ぐ。",
      "ウ": "Web サーバの前段に設置し、不特定多数のPCから特定の Web サーバへのリクエストに代理応答する。",
      "エ": "不正な動作をする可能性があるプログラムを特別な領域で動作させることによって、他の領域に悪影響が及ぶのを防ぐ。"
    },
    "answer": "エ",
    "explanation": "サンドボックスでは、調査対象のプログラムに利用できる資源や権限を限定し、隔離した領域で動かします。異常動作が周囲の環境に及ぶのを抑えるためです。",
    "choiceExplanations": {
      "ア": "複数の機器からのログを集めて分析するセキュリティ監視の説明です。",
      "イ": "入力値を無害化する対策で、プログラムを隔離して実行する仕組みではありません。",
      "ウ": "Webサーバへの通信を代理するリバースプロキシの説明です。",
      "エ": "プログラムの動作を隔離した領域に閉じ込めています。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2019h-am1-q15",
    "exam": "pm",
    "session": "am1",
    "year": 2019,
    "season": "spring",
    "qNumber": 15,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [],
    "difficulty": 3,
    "question": "WAFの説明はどれか。",
    "choices": {
      "ア": "Webアプリケーションへの攻撃を検知し、阻止する。",
      "イ": "Web ブラウザの通信内容を改ざんする攻撃をPC内で監視し、検出する。",
      "ウ": "サーバのOSへの不正なログインを監視する。",
      "エ": "ファイルへのマルウェア感染を監視し、検出する。"
    },
    "answer": "ア",
    "explanation": "WAFはWebアプリケーションとの通信内容を調べ、異常な要求を検知・遮断する対策です。監視対象はWebアプリケーションへのアクセスです。",
    "choiceExplanations": {
      "ア": "Webアプリケーションへの攻撃を検知して通信を止めるのがWAFの役割です。",
      "イ": "ブラウザを動かす端末内の監視はエンドポイントでの対策です。",
      "ウ": "OSへのログイン監視はホストの認証や監視の仕組みが担います。",
      "エ": "ファイルの感染検知はマルウェア対策ソフトなどの役割です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2019h-am1-q16",
    "exam": "pm",
    "session": "am1",
    "year": 2019,
    "season": "spring",
    "qNumber": 16,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [],
    "difficulty": 3,
    "question": "フェールセーフの考えに基づいて設計したものはどれか。",
    "choices": {
      "ア": "乾電池のプラスとマイナスを逆にすると、乾電池が装填できないようにする。",
      "イ": "交通管制システムが故障したときには、信号機に赤色が点灯するようにする。",
      "ウ": "ネットワークカードのコントローラを二重化しておき、片方のコントローラが故障しても運用できるようにする。",
      "エ": "ハードディスクに RAID1を採用して、MTBF で示される信頼性が向上するようにする。"
    },
    "answer": "イ",
    "explanation": "フェールセーフは故障したときに安全側へ移る設計です。交通管制が働かなくなっても、赤信号で車を止める状態にできます。",
    "choiceExplanations": {
      "ア": "電池の逆装填という誤操作を事前に防ぐフールプルーフです。",
      "イ": "故障時に車両を停止させる安全側の表示に切り替えています。",
      "ウ": "予備の装置によって故障後も機能を継続するフォールトトレラントの考え方です。",
      "エ": "データの複製による冗長化で、故障時に安全な状態へ移す例ではありません。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2019h-am1-q17",
    "exam": "pm",
    "session": "am1",
    "year": 2019,
    "season": "spring",
    "qNumber": 17,
    "type": "multiple-choice",
    "category": "開発技術",
    "topicTags": [],
    "difficulty": 3,
    "question": "アジャイル開発におけるプラクティスの一つであるバーンダウンチャートはどれか。ここで、図中の破線は予定又は予想を、実線は実績を表す。",
    "choices": {
      "ア": "残作業量と時間のグラフ。予定は直線で、実績は傾きを変えながら減少する。",
      "イ": "発生不具合数と時間のグラフ。予定・実績はいずれもU字形になる。",
      "ウ": "累積バグ数と時間のグラフ。予定・実績はいずれも増加した後に横ばいになる。",
      "エ": "要員数と時間のグラフ。予定・実績はいずれも階段状に増減する。"
    },
    "answer": "ア",
    "explanation": "アのバーンダウンチャートは横軸に時間、縦軸に残作業量を置きます。予定線より実績線が上なら、同じ時点で予定より多くの作業が残っています。",
    "choiceExplanations": {
      "ア": "予定と実績の残作業量を時系列で比べる図です。",
      "イ": "縦軸は発生不具合数なので、完了までの残作業量を示しません。",
      "ウ": "累積バグ数は過去に発見した件数の合計で、残りの作業量とは別です。",
      "エ": "要員の増減を示しており、作業がどれほど消化されたかは読み取れません。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-archive/2019h31h_koudo_am1-q17.webp"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2019h-am1-q18",
    "exam": "pm",
    "session": "am1",
    "year": 2019,
    "season": "spring",
    "qNumber": 18,
    "type": "multiple-choice",
    "category": "プロジェクトマネジメント",
    "topicTags": [],
    "difficulty": 3,
    "isCalculation": true,
    "question": "ある組織では、プロジェクトのスケジュールとコストの管理にアーンドバリューマネジメントを用いている。期間 10日間のプロジェクトの、5日目の終了時点の状況は表のとおりである。この時点でのコスト効率が今後も続くとしたとき、完成時総コスト見積り (EAC) は何万円か。\n\n| 管理項目 | 金額（万円） |\n| --- | --- |\n| 完成時総予算（BAC） | 100 |\n| プランドバリュー（PV） | 50 |\n| アーンドバリュー（EV） | 40 |\n| 実コスト（AC） | 60 |",
    "choices": {
      "ア": "110",
      "イ": "120",
      "ウ": "135",
      "エ": "150"
    },
    "answer": "エ",
    "explanation": "予算上40万円分の仕事に実際は60万円掛かっています。完了まで同じ比率で費用が掛かるなら、予算100万円に60÷40を掛け、完成時の費用は150万円です。",
    "choiceExplanations": {
      "ア": "110万円では残る60万円分の作業に50万円しか見込んでおらず、現在のコスト効率と合いません。",
      "イ": "実コスト60万円を日数で単純に倍にした値です。5日で得た出来高は全体の40％です。",
      "ウ": "135万円では残作業に75万円を見込みますが、現在の効率なら60×1.5＝90万円が必要です。",
      "エ": "残る仕事に90万円、支出済みが60万円なので、合計150万円です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2019h-am1-q19",
    "exam": "pm",
    "session": "am1",
    "year": 2019,
    "season": "spring",
    "qNumber": 19,
    "type": "multiple-choice",
    "category": "プロジェクトマネジメント",
    "topicTags": [],
    "difficulty": 3,
    "isCalculation": true,
    "question": "図のアローダイアグラムから読み取れることとして、適切なものはどれか。ここで、プロジェクトの開始日を1日目とする。",
    "choices": {
      "ア": "作業Cを最も早く開始できるのは6日目である。",
      "イ": "作業Dはクリティカルパス上の作業である。",
      "ウ": "作業Eの総余裕時間は30日である。",
      "エ": "作業Fを最も遅く開始できるのは11日目である。"
    },
    "answer": "ウ",
    "explanation": "CとEの前にはダミー作業があり、作業Bの終了も待つので最早開始は11日目です。C→Gの40日がHの開始を51日目に決めます。Eの最遅開始が41日目なので、余裕は41−11＝30日です。",
    "choiceExplanations": {
      "ア": "Aだけでなく、ダミー作業を介してBの完了もCの開始条件になります。",
      "イ": "同じ合流点へのC→Gは40日掛かり、30日のDには余裕があります。",
      "ウ": "Eは11日目から41日目まで開始を遅らせても、Hの開始を遅らせません。",
      "エ": "Fの11日目は最早開始日です。Hの開始までに10日確保すればよく、最遅開始は41日目です。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-20261119/sc-2019h-am1-q19.png"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2019h-am1-q20",
    "exam": "pm",
    "session": "am1",
    "year": 2019,
    "season": "spring",
    "qNumber": 20,
    "type": "multiple-choice",
    "category": "サービスマネジメント",
    "topicTags": [],
    "difficulty": 3,
    "question": "IT サービスマネジメントにおける問題管理プロセスにおいて実施することはどれか。",
    "choices": {
      "ア": "インシデントの発生後に暫定的にサービスを復旧させ、業務を継続できるようにする。",
      "イ": "インシデントの発生後に未知の根本原因を特定し、恒久的な解決策を策定する。",
      "ウ": "インシデントの発生に備えて、復旧のための設計をする。",
      "エ": "インシデントの発生を記録し、関係する部署に状況を連絡する。"
    },
    "answer": "イ",
    "explanation": "問題管理は、インシデントを引き起こした未知の原因を調べ、同じ事象を繰り返さない解決策につなげます。例えば障害で一時復旧を行った後に、再発防止のための設定変更を検討します。",
    "choiceExplanations": {
      "ア": "暫定復旧で業務への影響を抑えるのはインシデント管理です。",
      "イ": "根本原因の特定と恒久的な対策の検討は問題管理です。",
      "ウ": "障害に備えた復旧設計は継続性管理などの計画時の活動です。",
      "エ": "障害の受付・記録・関係者への連絡はインシデント対応の活動です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2019h-am1-q21",
    "exam": "pm",
    "session": "am1",
    "year": 2019,
    "season": "spring",
    "qNumber": 21,
    "type": "multiple-choice",
    "category": "サービスマネジメント",
    "topicTags": [],
    "difficulty": 3,
    "isCalculation": true,
    "question": "次の処理条件で磁気ディスクに保存されているファイルを磁気テープにバックアップするとき、バックアップの運用に必要な磁気テープは最少で何本か。\n\n［処理条件］\n(1) 毎月初日(1日)にフルバックアップを取る。フルバックアップは1本の磁気テープに1回分を記録する。\n(2) フルバックアップを取った翌日から次のフルバックアップを取るまでは、毎日,差分バックアップを取る。差分バックアップは、差分バックアップ用としてフルバックアップとは別の磁気テープに追記し、1本に1か月分を記録する。\n(3) 常に6か月前の同一日までのデータについて、指定日の状態にファイルを復元できるようにする。ただし、6か月前の月に同一日が存在しない場合は、当該月の末日までのデータについて、指定日の状態にファイルを復元できるようにする(例:本日が10月31日の場合は、4月30日までのデータについて、指定日の状態にファイルを復元できるようにする)。",
    "choices": {
      "ア": "12",
      "イ": "13",
      "ウ": "14",
      "エ": "15"
    },
    "answer": "ウ",
    "explanation": "例えば10月31日には、4月30日から10月31日までの状態を指定できます。4月から10月の7か月について、各月初のフルと各月の差分を1本ずつ残すため14本必要です。",
    "choiceExplanations": {
      "ア": "12本は6か月分で、4月末のように最も古い月のデータを含む7か月分を保持できません。",
      "イ": "最も古い月も、月初と異なる日の復元にはフルと差分の両方が必要です。",
      "ウ": "7か月それぞれに、月初のフル1本と追記用の差分1本が必要です。",
      "エ": "差分は月内で同じテープへ追記するので、余分な1本を数える必要はありません。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2019h-am1-q22",
    "exam": "pm",
    "session": "am1",
    "year": 2019,
    "season": "spring",
    "qNumber": 22,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [],
    "difficulty": 3,
    "question": "事務所の物理的セキュリティ対策について、JIS Q 27002:2014(情報セキュリティ管理策の実践のための規範)に基づいて情報セキュリティ監査を実施した。判明した状況のうち、監査人が監査報告書に指摘事項として記載すべきものはどれか。",
    "choices": {
      "ア": "外部からの荷物の受渡しは、サーバ室などの情報処理施設にアクセスすることなく荷物の積降ろしができる場所で行っている。",
      "イ": "機密性の高い情報資産が置かれている部屋には、入室許可を得た者が共通の暗証番号を入力して入室している。",
      "ウ": "機密性の高い情報資産が置かれる部屋は、社員以外の者の目に触れる場所を避けて設けている。",
      "エ": "取引先との打合せは、社員が業務を行っている執務室から分離された場所であって、かつ、機密性の高い情報資産が置かれていない場所で行っている。"
    },
    "answer": "イ",
    "explanation": "入室権限は個人単位で確認・管理できる仕組みが必要です。暗証番号を共用すると、入室者を特定できず、ある一人の権限だけを取り消す運用も難しくなります。",
    "choiceExplanations": {
      "ア": "荷受けを情報処理施設から分離することで、外部の人を管理区域へ入れずに済みます。",
      "イ": "共通の番号では、番号を知る人と個人として許可された人を区別できません。",
      "ウ": "機密資産の場所が外部の人の目につきにくくなる物理的対策です。",
      "エ": "来訪者との打合せを執務室や機密資産から分離しています。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2019h-am1-q23",
    "exam": "pm",
    "session": "am1",
    "year": 2019,
    "season": "spring",
    "qNumber": 23,
    "type": "multiple-choice",
    "category": "プロジェクトマネジメント",
    "topicTags": [],
    "difficulty": 3,
    "question": "事業目標達成のためのプログラムマネジメントの考え方として、適切なものはどれか。",
    "choices": {
      "ア": "活動全体を複数のプロジェクトの結合体と捉え、複数のプロジェクトの連携,統合,相互作用を通じて価値を高め、組織全体の戦略の実現を図る。",
      "イ": "個々のプロジェクト管理を更に細分化することによって、プロジェクトに必要な技術や確保すべき経営資源の明確化を図る。",
      "ウ": "システムの開発に使用するプログラム言語や開発手法を早期に検討することによって、開発リスクを低減し、投資効果の最大化を図る。",
      "エ": "リスクを最小化するように支援する専門組織を設けることによって、組織全体のプロジェクトマネジメントの能力と品質の向上を図る。"
    },
    "answer": "ア",
    "explanation": "プログラムマネジメントは、関連する複数のプロジェクトの依存関係を調整し、個々では得にくい事業上の便益を全体で実現する活動です。",
    "choiceExplanations": {
      "ア": "複数案件の成果を連携・統合し、組織の戦略につなげています。",
      "イ": "活動を細分化して必要な資源を明確にするのは、個別プロジェクトの計画です。",
      "ウ": "開発手段を先に選ぶのは、個別案件の技術やリスクの検討です。",
      "エ": "専門組織による能力向上はプロジェクトマネジメントオフィスなどの役割です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2019h-am1-q24",
    "exam": "pm",
    "session": "am1",
    "year": 2019,
    "season": "spring",
    "qNumber": 24,
    "type": "multiple-choice",
    "category": "経営戦略",
    "topicTags": [],
    "difficulty": 3,
    "question": "A社は、ソリューションプロバイダから、顧客に対するワントゥワンマーケティングを実現する統合的なソリューションの提案を受けた。この提案が該当するソリューションとして、最も適切なものはどれか。",
    "choices": {
      "ア": "CRMソリューション",
      "イ": "HRMソリューション",
      "ウ": "SCM ソリューション",
      "エ": "財務管理ソリューション"
    },
    "answer": "ア",
    "explanation": "ワントゥワンマーケティングでは、顧客ごとの購入履歴や相談履歴を使って案内や提案を変えます。顧客との関係を管理するCRMがその土台になります。",
    "choiceExplanations": {
      "ア": "顧客データを統合して、相手に応じた応対や提案に活用できます。",
      "イ": "HRMは従業員の採用や配置などの人材管理を支援します。",
      "ウ": "SCMは調達から販売までの供給の流れを管理します。",
      "エ": "財務管理は資金や会計を扱い、顧客別の接点管理を目的としません。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2019h-am1-q25",
    "exam": "pm",
    "session": "am1",
    "year": 2019,
    "season": "spring",
    "qNumber": 25,
    "type": "multiple-choice",
    "category": "開発技術",
    "topicTags": [],
    "difficulty": 3,
    "question": "要件定義において、利用者や外部システムと、業務の機能を分離して表現することによって、利用者を含めた業務全体の範囲を明らかにするために使用される図はどれか。",
    "choices": {
      "ア": "アクティビティ図",
      "イ": "オブジェクト図",
      "ウ": "クラス図",
      "エ": "ユースケース図"
    },
    "answer": "エ",
    "explanation": "ユースケース図は、利用者や外部システムをアクターとして外側に示し、業務が提供する機能をユースケースとして結びます。境界を描くと対象範囲が分かります。",
    "choiceExplanations": {
      "ア": "作業の順序や条件分岐、並行処理などの流れを表します。",
      "イ": "ある時点の具体的なオブジェクトとその結び付きを表します。",
      "ウ": "クラスの属性や操作、クラス同士の関係を表します。",
      "エ": "業務の内側の機能と外側の利用者・外部システムを分けて示せます。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2019h-am1-q26",
    "exam": "pm",
    "session": "am1",
    "year": 2019,
    "season": "spring",
    "qNumber": 26,
    "type": "multiple-choice",
    "category": "経営戦略",
    "topicTags": [],
    "difficulty": 3,
    "question": "コアコンピタンスに該当するものはどれか。",
    "choices": {
      "ア": "主な事業ドメインの高い成長率",
      "イ": "競合他社よりも効率性が高い生産システム",
      "ウ": "参入を予定している事業分野の競合状況",
      "エ": "収益性が高い事業分野での市場シェア"
    },
    "answer": "イ",
    "explanation": "コアコンピタンスは、他社が容易にまねできず、顧客価値や競争力を生む企業内の能力です。独自に磨いた効率の高い生産の仕組みが当てはまります。",
    "choiceExplanations": {
      "ア": "市場の成長率は外部環境の指標です。",
      "イ": "優れた生産システムは、自社が組織として持つ競争上の能力です。",
      "ウ": "参入先での競合状況は事業環境の情報です。",
      "エ": "市場シェアは競争の結果を測る指標で、競争力を生む能力そのものではありません。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2019h-am1-q27",
    "exam": "pm",
    "session": "am1",
    "year": 2019,
    "season": "spring",
    "qNumber": 27,
    "type": "multiple-choice",
    "category": "経営戦略",
    "topicTags": [],
    "difficulty": 3,
    "question": "オープンイノベーションに関する事例として、適切なものはどれか。",
    "choices": {
      "ア": "社外からアイディアを募集し、新サービスの開発に活用した。",
      "イ": "社内の製造部と企画部で共同プロジェクトを設置し、新製品を開発した。",
      "ウ": "物流システムを変更し、効率的な販売を行えるようにした。",
      "エ": "ブランド向上を図るために、自社製品の革新性について Webに掲載した。"
    },
    "answer": "ア",
    "explanation": "オープンイノベーションでは、組織の外にある知識や発想も取り入れて、新しい価値の実現につなげます。社外から募った案でサービスを開発する例が該当します。",
    "choiceExplanations": {
      "ア": "社外の発想を実際の開発に使って組織の境界を越えています。",
      "イ": "協力している二部門がいずれも社内であり、外部の知識の活用は示されていません。",
      "ウ": "物流の改善による効率化は示されていますが、社外との知識の交換は示されていません。",
      "エ": "Webへの掲載は製品の広報で、外部の発想を製品開発へ結び付ける活動ではありません。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2019h-am1-q28",
    "exam": "pm",
    "session": "am1",
    "year": 2019,
    "season": "spring",
    "qNumber": 28,
    "type": "multiple-choice",
    "category": "システム戦略",
    "topicTags": [],
    "difficulty": 3,
    "question": "IoT活用におけるディジタルツインの説明はどれか。",
    "choices": {
      "ア": "インターネットを介して遠隔地に設置した 3D プリンタへ設計データを送り、短時間に複製物を製作すること",
      "イ": "システムを正副の二重に用意し、災害や故障時にシステムの稼働の継続を保証すること",
      "ウ": "自宅の家電機器とインターネットでつながり、稼働監視や操作を遠隔で行うことができるウェアラブルデバイスのこと",
      "エ": "ディジタル空間に現実世界と同等な世界を、様々なセンサで収集したデータを用いて構築し、現実世界では実施できないようなシミュレーションを行うこと"
    },
    "answer": "エ",
    "explanation": "デジタルツインでは、センサなどから取得した現実の状態をデジタル上のモデルに反映します。例えば設備の仮想モデルで運転条件を変え、その影響を試せます。",
    "choiceExplanations": {
      "ア": "設計データを送って物を作る遠隔製造の説明です。",
      "イ": "正系から副系へ切り替える冗長構成の説明です。",
      "ウ": "家電を監視・操作する利用者向け機器で、現実の状態を再現する仮想モデルではありません。",
      "エ": "センサデータで現実の対象を表現し、そのモデルで予測や検証を行っています。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2019h-am1-q29",
    "exam": "pm",
    "session": "am1",
    "year": 2019,
    "season": "spring",
    "qNumber": 29,
    "type": "multiple-choice",
    "category": "サービスマネジメント",
    "topicTags": [],
    "difficulty": 3,
    "question": "発生した故障について,発生要因ごとの件数の記録を基に、故障発生件数で上位を占める主な要因を明確に表現するのに適している図法はどれか。",
    "choices": {
      "ア": "特性要因図",
      "イ": "パレート図",
      "ウ": "マトリックス図",
      "エ": "連関図"
    },
    "answer": "イ",
    "explanation": "パレート図は件数の多い順に棒を並べ、累積比率を折れ線で示します。対策候補の上位何項目で故障全体のどの程度を占めるかが分かります。",
    "choiceExplanations": {
      "ア": "結果に対する原因候補を分類・整理する図で、件数上位を直接示す図ではありません。",
      "イ": "要因別の棒を多い順に並べるので、主な故障要因を判別できます。",
      "ウ": "二つ以上の項目群を行と列に置き、項目間の対応を表します。",
      "エ": "複雑な要因同士の因果を矢印で示す図です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2019h-am1-q30",
    "exam": "pm",
    "session": "am1",
    "year": 2019,
    "season": "spring",
    "qNumber": 30,
    "type": "multiple-choice",
    "category": "企業と法務",
    "topicTags": [],
    "difficulty": 3,
    "question": "個人情報のうち、個人情報保護法における要配慮個人情報に該当するものはどれか。",
    "choices": {
      "ア": "個人情報の取得時に、本人が取扱いの配慮を申告することによって設定される情報",
      "イ": "個人に割り当てられた、運転免許証、クレジットカードなどの番号",
      "ウ": "生存する個人に関する、個人を特定するために用いられる勤務先や住所などの情報",
      "エ": "本人の病歴、犯罪の経歴など不当な差別や不利益を生じさせるおそれのある情報"
    },
    "answer": "エ",
    "explanation": "出題時の個人情報保護法で、病歴や犯罪の経歴は、本人に差別や不利益が及ぶおそれがあるため、特に取扱いに配慮を要する情報に含まれます。",
    "choiceExplanations": {
      "ア": "個人が取得時に申告することで設定する区分ではなく、法令で対象が定められています。",
      "イ": "番号が本人の識別に使えることと、病歴などの要配慮個人情報であることは別です。",
      "ウ": "勤務先や住所が本人を識別できる場合は個人情報ですが、それだけで要配慮の区分には入りません。",
      "エ": "病歴や犯罪の経歴は、個人情報保護法で要配慮個人情報に含まれる例です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000ddiw-att/2019h31h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  }
];
