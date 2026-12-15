// Source: IPA プロジェクトマネージャ試験 高度試験共通 午前I 2017年度春期
import type { Question } from "@/lib/questions/types";

export const PM_QUESTIONS_2017_SPRING_AM1: Question[] = [
  {
    "id": "pm-2017h-am1-q1",
    "exam": "pm",
    "session": "am1",
    "year": 2017,
    "season": "spring",
    "qNumber": 1,
    "type": "multiple-choice",
    "category": "基礎理論",
    "topicTags": [],
    "difficulty": 3,
    "isCalculation": true,
    "question": "(1＋α)ⁿの計算を、1＋n×αで近似計算ができる条件として、適切なものはどれか。",
    "choices": {
      "ア": "|α|が1に比べて非常に小さい。",
      "イ": "|α|がnに比べて非常に大きい。",
      "ウ": "|α÷n|が1よりも大きい。",
      "エ": "|n×α|が1よりも大きい。"
    },
    "answer": "ア",
    "explanation": "nを固定して二項展開すると、定数項は1、一次の項はnαです。次の項はn(n−1)α²/2なので、αが0に十分近ければ省略できます。nが大きい場合は省略項が小さいかも確認します。",
    "choiceExplanations": {
      "ア": "αの絶対値が十分小さいと、αの二乗以上を含む項は一次項より速く小さくなります。",
      "イ": "αの絶対値が大きい場合、展開で省く二次以上の項が大きくなり得ます。",
      "ウ": "n＝2、α＝3では条件を満たしますが、正確には16で近似値は7です。",
      "エ": "n＝2、α＝1ではnα＝2で、(1＋α)²＝4と近似値3に差が残ります。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2017h-am1-q2",
    "exam": "pm",
    "session": "am1",
    "year": 2017,
    "season": "spring",
    "qNumber": 2,
    "type": "multiple-choice",
    "category": "基礎理論",
    "topicTags": [],
    "difficulty": 3,
    "question": "あるプログラム言語において、識別子（identifier）は、先頭が英字で始まり、それ以降に任意個の英数字が続く文字列である。これを BNF で定義したとき、a に入るものはどれか。\n\n```text\n<digit> ::= 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9\n<letter> ::= A | B | C | … | X | Y | Z | a | b | c | … | x | y | z\n<identifier> ::= [a]\n```",
    "choices": {
      "ア": "<letter> | <digit> | <identifier><letter> | <identifier><digit>",
      "イ": "<letter> | <digit> | <letter><identifier> | <identifier><digit>",
      "ウ": "<letter> | <identifier><digit>",
      "エ": "<letter> | <identifier><digit> | <identifier><letter>"
    },
    "answer": "エ",
    "explanation": "最初は英字1文字を作り、そこに既存の識別子の末尾へ英字または数字を1文字足す規則を適用します。この二つの追加規則を繰り返せば、先頭を英字に保ったまま任意の長さにできます。",
    "choiceExplanations": {
      "ア": "digitを単独で選べるので、例えば「7」も識別子になってしまいます。",
      "イ": "digitが基底に含まれ、先頭が数字の「7」や「72」を生成できます。",
      "ウ": "基底は正しいですが末尾に追加できるのは数字だけなので、「AB」を生成できません。",
      "エ": "letterだけを基底にし、識別子の末尾にdigitまたはletterを追加できます。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2017h-am1-q3",
    "exam": "pm",
    "session": "am1",
    "year": 2017,
    "season": "spring",
    "qNumber": 3,
    "type": "multiple-choice",
    "category": "基礎理論",
    "topicTags": [],
    "difficulty": 3,
    "question": "次の流れ図の処理で、終了時のxに格納されているものはどれか。ここで、与えられたa,bは正の整数であり, mod (x,y) はxをyで割った余りを返す。",
    "choices": {
      "ア": "aとbの最小公倍数",
      "イ": "aとbの最大公約数",
      "ウ": "aとbの小さい方に最も近い素数",
      "エ": "aをbで割った商"
    },
    "answer": "イ",
    "explanation": "図のループは、xをyで割った余りtを使って(x, y)を(y, t)に置き換えます。置換の前後で公約数は変わらないため、yが0になったときのxが最大公約数です。",
    "choiceExplanations": {
      "ア": "例えば18と12の最小公倍数は36ですが、図の更新で残るのは6です。",
      "イ": "余りが0になるまで公約数を保つユークリッドの互除法です。",
      "ウ": "18と12を入力すると6が残る例のように、結果が素数とは限りません。",
      "エ": "図で保存して次に使うのは割り算の商ではなく余りです。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-20261119/sc-2017h-am1-q3.png"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2017h-am1-q4",
    "exam": "pm",
    "session": "am1",
    "year": 2017,
    "season": "spring",
    "qNumber": 4,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [],
    "difficulty": 3,
    "isCalculation": true,
    "question": "15M バイトのプログラムを圧縮した状態でフラッシュメモリに格納している。プログラムの圧縮率が40%, フラッシュメモリから主記憶への転送速度が 20 M バイト/秒であり,1M バイトに圧縮されたデータの展開に主記憶上で 0.03 秒が掛かるとき、このプログラムが主記憶に展開されるまでの時間は何秒か。ここで、フラッシュメモリから主記憶への転送と圧縮データの展開は同時には行われないものとする。",
    "choices": {
      "ア": "0.48",
      "イ": "0.75",
      "ウ": "0.93",
      "エ": "1.20"
    },
    "answer": "ア",
    "explanation": "転送する圧縮済みデータは15×0.40＝6 MBです。転送に6÷20＝0.30秒、展開に6×0.03＝0.18秒掛かり、順に行うので合計0.48秒です。",
    "choiceExplanations": {
      "ア": "圧縮後6 MBの転送時間と展開時間を合計しています。",
      "イ": "15 MBをそのまま転送した時間で、圧縮と展開の双方を反映していません。",
      "ウ": "圧縮後の展開時間0.18秒に、圧縮前の大きさで計算した転送時間0.75秒を足した値です。",
      "エ": "0.75秒と0.45秒はどちらも15 MBを基にした値で、実際の圧縮済み容量は6 MBです。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2017h-am1-q5",
    "exam": "pm",
    "session": "am1",
    "year": 2017,
    "season": "spring",
    "qNumber": 5,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [],
    "difficulty": 3,
    "isCalculation": true,
    "question": "図に示す二つの装置から構成される並列システムの稼働率は幾らか。ここで、どちらか一つの装置が稼働していればシステムとして稼働しているとみなし、装置 A, Bとも, MTBFは450時間,MTTR は 50 時間とする。",
    "choices": {
      "ア": "0.81",
      "イ": "0.90",
      "ウ": "0.96",
      "エ": "0.99"
    },
    "answer": "エ",
    "explanation": "各装置の稼働率は450÷(450＋50)＝0.90です。片方でも使えれば稼働するため、両装置が停止する確率0.10×0.10を1から引き、エの0.99になります。",
    "choiceExplanations": {
      "ア": "0.81は両方の装置が同時に稼働する割合です。",
      "イ": "0.90は装置1台の稼働率です。",
      "ウ": "両方が停止する割合は0.04ではなく0.10²＝0.01です。",
      "エ": "1−0.01＝0.99が、少なくとも一方が稼働する割合です。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-archive/2017h29h_koudo_am1-q5.webp"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2017h-am1-q6",
    "exam": "pm",
    "session": "am1",
    "year": 2017,
    "season": "spring",
    "qNumber": 6,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [],
    "difficulty": 3,
    "question": "4ブロックのキャッシュメモリ C0 ～ C3 が表に示す状態である。ここで、新たに別のブロックの内容をキャッシュメモリにロードする必要が生じたとき,C2のブロックを置換の対象とするアルゴリズムはどれか。\n\n| キャッシュメモリ | ロード時刻（分：秒） | 最終参照時刻（分：秒） | 参照回数 |\n| --- | --- | --- | --- |\n| C0 | 0:00 | 0:08 | 10 |\n| C1 | 0:03 | 0:06 | 1 |\n| C2 | 0:04 | 0:05 | 3 |\n| C3 | 0:05 | 0:10 | 5 |",
    "choices": {
      "ア": "FIFO",
      "イ": "LFU",
      "ウ": "LIFO",
      "エ": "LRU"
    },
    "answer": "エ",
    "explanation": "LRUは「最後に参照されてから最も時間が経ったもの」を選びます。表で最終参照時刻が最も早いのは0:05のC2です。",
    "choiceExplanations": {
      "ア": "FIFOではロード時刻が最も早い0:00のC0を選びます。",
      "イ": "LFUでは参照回数が最少の1回であるC1を選びます。",
      "ウ": "LIFOでは最後にロードされたC3を選びます。",
      "エ": "LRUでは最終参照時刻を比べ、その時刻が最も早いC2を選びます。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2017h-am1-q7",
    "exam": "pm",
    "session": "am1",
    "year": 2017,
    "season": "spring",
    "qNumber": 7,
    "type": "multiple-choice",
    "category": "基礎理論",
    "topicTags": [],
    "difficulty": 3,
    "isCalculation": true,
    "question": "図の回路が実現する論理式はどれか。ここで、論理式中の“・”は論理積,“+”は論理和を表す。",
    "choices": {
      "ア": "F=A",
      "イ": "F=B",
      "ウ": "F=A・B",
      "エ": "F=A+B"
    },
    "answer": "イ",
    "explanation": "上の論理積の出力は「Aの否定とBの論理積」、下の出力はAとBの論理積です。二つの論理和を取ると、Aの値にかかわらずBが1のときだけFが1になります。",
    "choiceExplanations": {
      "ア": "A＝1、B＝0でもFは0なのでAとは一致しません。",
      "イ": "B＝0なら上下の論理積が両方0で、B＝1なら片方が1になります。",
      "ウ": "A＝0、B＝1なら上の論理積が1です。A・Bだけの出力0とは異なります。",
      "エ": "A＝1、B＝0の場合にA＋Bは1ですが、この回路の出力は0です。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-20261119/sc-2017h-am1-q7.png"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2017h-am1-q8",
    "exam": "pm",
    "session": "am1",
    "year": 2017,
    "season": "spring",
    "qNumber": 8,
    "type": "multiple-choice",
    "category": "データベース",
    "topicTags": [],
    "difficulty": 3,
    "question": "トランザクションAとBが、共通の資源であるテーブルaとbを表に示すように更新するとき、デッドロックとなるのはどの時点か。ここで、表中の①~⑧は処理の実行順序を示す。また、ロックはテーブルの更新直前にテーブル単位で行い,アンロックはトランザクション終了時に行うものとする。\n\n| トランザクションA | トランザクションB |\n| --- | --- |\n| ① トランザクション開始 |  |\n|  | ② トランザクション開始 |\n| ③ テーブルa更新 |  |\n|  | ④ テーブルb更新 |\n| ⑤ テーブルb更新 |  |\n|  | ⑥ テーブルa更新 |\n| ⑦ トランザクション終了 |  |\n|  | ⑧ トランザクション終了 |",
    "choices": {
      "ア": "③",
      "イ": "④",
      "ウ": "⑤",
      "エ": "⑥"
    },
    "answer": "エ",
    "explanation": "Aは③で表aを、Bは④で表bをロックします。⑤でAがBの解放を待ち、⑥でBもAの解放を待つため、両者が終了できない循環待ちになります。",
    "choiceExplanations": {
      "ア": "修正対象aを最初にロックする時点で、相互の待ちはまだありません。",
      "イ": "Bが確保するbはAが確保したaと異なるので、ロックの競合はありません。",
      "ウ": "AはBを待ちますが、Bはこの時点ではAを待っていません。",
      "エ": "Bがaを求めてAを待ち、既にBを待つAとの間で循環が完成します。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2017h-am1-q9",
    "exam": "pm",
    "session": "am1",
    "year": 2017,
    "season": "spring",
    "qNumber": 9,
    "type": "multiple-choice",
    "category": "データベース",
    "topicTags": [],
    "difficulty": 3,
    "question": "ビッグデータの利用におけるデータマイニングを説明したものはどれか。",
    "choices": {
      "ア": "蓄積されたデータを分析し、単なる検索だけでは分からない隠れた規則や相関関係を見つけ出すこと",
      "イ": "データウェアハウスに格納されたデータの一部を、特定の用途や部門用に切り出して、データベースに格納すること",
      "ウ": "データ処理の対象となる情報を基に規定した、データの構造,意味及び操作の枠組みのこと",
      "エ": "データを複数のサーバに複製し,性能と可用性を向上させること"
    },
    "answer": "ア",
    "explanation": "データマイニングは、データを分析して隠れた規則や相関を発見します。例えば購買記録から、商品が一緒に売れる傾向を見つけることができます。",
    "choiceExplanations": {
      "ア": "記録済みのデータに現れる関係を分析して見つける活動です。",
      "イ": "データウェアハウスから部門別データマートを作る説明です。",
      "ウ": "データの構造や意味を規定するデータモデルです。",
      "エ": "複製による負荷分散や冗長化の説明です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2017h-am1-q10",
    "exam": "pm",
    "session": "am1",
    "year": 2017,
    "season": "spring",
    "qNumber": 10,
    "type": "multiple-choice",
    "category": "ネットワーク",
    "topicTags": [],
    "difficulty": 3,
    "question": "イーサネットで使用されるメディアアクセス制御方式である CSMA/CD に関する記述として、適切なものはどれか。",
    "choices": {
      "ア": "それぞれのステーションがキャリア検知を行うとともに、送信データの衝突が起きた場合は再送する。",
      "イ": "タイムスロットと呼ばれる単位で分割して,同一周波数において複数の通信を可能にする。",
      "ウ": "データ送受信の開始時にデータ送受信のネゴシエーションとして RTS/CTS 方式を用い、受信の確認はACKを使用する。",
      "エ": "伝送路上にトークンを巡回させ、トークンを受け取った端末だけがデータを送信できる。"
    },
    "answer": "ア",
    "explanation": "共有型のイーサネットで使うCSMA/CDでは、送信前に伝送路を確認します。同時送信が衝突したときはそれを検出し、待ち時間を置いて再送します。",
    "choiceExplanations": {
      "ア": "伝送路の使用状況を調べ、衝突時に再送する点が該当します。",
      "イ": "利用時間をスロットに分ける時分割多元接続の説明です。",
      "ウ": "RTS、CTS、ACKを用いるのは無線LANでの通信制御です。",
      "エ": "送信権を示すトークンを順に回すトークンパッシングの説明です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2017h-am1-q11",
    "exam": "pm",
    "session": "am1",
    "year": 2017,
    "season": "spring",
    "qNumber": 11,
    "type": "multiple-choice",
    "category": "ネットワーク",
    "topicTags": [],
    "difficulty": 3,
    "question": "OpenFlow を使った SDN (Software-Defined Networking)の説明として、適切なものはどれか。",
    "choices": {
      "ア": "単一の物理サーバ内の仮想サーバ同士が、外部のネットワーク機器を経由せずに、物理サーバ内部のソフトウェアで実現された仮想スイッチを経由して,通信する方式",
      "イ": "データを転送するネットワーク機器とは分離したソフトウェアによって、ネットワーク機器を集中的に制御、管理するアーキテクチャ",
      "ウ": "プロトコルの文法を形式言語を使って厳密に定義する, ISO で標準化された通信プロトコルの規格",
      "エ": "ルータやスイッチの機器内部で動作するソフトウェアを、オープンソースソフトウェア(OSS)で実現する方式"
    },
    "answer": "イ",
    "explanation": "OpenFlowを使うSDNでは、通信をどう転送するかを決める制御機能を転送機器から分離します。コントローラからスイッチに転送ルールを設定できます。",
    "choiceExplanations": {
      "ア": "物理サーバ内に仮想スイッチを設けることだけでは、ネットワーク全体の制御を分離したとはいえません。",
      "イ": "転送を担当する機器と、その動作をまとめて決めるソフトウェアを分離しています。",
      "ウ": "形式言語で仕様を記述する方法と、ネットワークの制御構造は別の話です。",
      "エ": "機器内の実装がオープンソースかどうかと、制御機能を外部に分離するかどうかは別です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2017h-am1-q12",
    "exam": "pm",
    "session": "am1",
    "year": 2017,
    "season": "spring",
    "qNumber": 12,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [],
    "difficulty": 3,
    "question": "A社の Web サーバは、サーバ証明書を使って TLS 通信を行っている。PCから A社の Web サーバへのTLSを用いたアクセスにおいて、当該 PC がサーバ証明書を入手した後に、認証局の公開鍵を利用して行う動作はどれか。",
    "choices": {
      "ア": "暗号化通信に利用する共通鍵を生成し、認証局の公開鍵を使って暗号化する。",
      "イ": "暗号化通信に利用する共通鍵を、認証局の公開鍵を使って復号する。",
      "ウ": "サーバ証明書の正当性を、認証局の公開鍵を使って検証する。",
      "エ": "利用者が入力して送付する秘匿データを、認証局の公開鍵を使って暗号化する。"
    },
    "answer": "ウ",
    "explanation": "認証局はサーバ証明書に署名します。PCはその認証局の公開鍵で署名を検証し、信頼した発行元による証明書であることや、内容が改変されていないことを確認します。",
    "choiceExplanations": {
      "ア": "認証局の鍵で通信鍵を暗号化しても、通信相手は認証局ではありません。",
      "イ": "認証局の公開鍵の役割は署名の検証であって、通信鍵の復号ではありません。",
      "ウ": "認証局が付けた署名を、対応する公開鍵で確認します。",
      "エ": "利用者データは検証後に確立したTLSの通信鍵で保護します。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2017h-am1-q13",
    "exam": "pm",
    "session": "am1",
    "year": 2017,
    "season": "spring",
    "qNumber": 13,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [],
    "difficulty": 3,
    "question": "暗号方式に関する説明のうち、適切なものはどれか。",
    "choices": {
      "ア": "共通鍵暗号方式で相手ごとに秘密の通信をする場合,通信相手が多くなるに従って、鍵管理の手間が増える。",
      "イ": "共通鍵暗号方式を用いて通信を暗号化するときには、送信者と受信者で異なる鍵を用いるが、通信相手にそれぞれの鍵を知らせる必要はない。",
      "ウ": "公開鍵暗号方式で通信文を暗号化して内容を秘密にした通信をするときには、復号鍵を公開することによって,鍵管理の手間を減らす。",
      "エ": "公開鍵暗号方式では、署名に用いる鍵を公開しておく必要がある。"
    },
    "answer": "ア",
    "explanation": "通信相手ごとに秘密を分ける共通鍵暗号では、各相手と共有する鍵を個別に用意して保管します。相手が増えるほど、配布や更新の管理が増えます。",
    "choiceExplanations": {
      "ア": "相手との組ごとに秘密鍵を共有するため、相手の数が増えると管理対象も増えます。",
      "イ": "共通鍵暗号では送り手と受け手が同じ秘密鍵を共有します。",
      "ウ": "内容を秘密にするには復号鍵を受け手が秘密にします。公開するのは暗号化に使う鍵です。",
      "エ": "署名者は署名に使う秘密鍵を保管し、検証に使う公開鍵を公開します。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2017h-am1-q14",
    "exam": "pm",
    "session": "am1",
    "year": 2017,
    "season": "spring",
    "qNumber": 14,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [],
    "difficulty": 3,
    "question": "経済産業省と IPA が策定した“サイバーセキュリティ経営ガイドライン (Ver1.1)”の説明はどれか。",
    "choices": {
      "ア": "企業が IT 活用を推進していく中で、サイバー攻撃から企業を守る観点で経営者が認識すべき 3原則と、情報セキュリティ対策を実施する上での責任者となる担当幹部に、経営者が指示すべき事項をまとめたもの",
      "イ": "経営者が、情報セキュリティについて方針を示し、マネジメントシステムの要求事項を満たすルールを定め、組織が保有する情報を CIA の観点から維持し、継続的に見直すためのプロセス及び管理策を体系的に規定したもの",
      "ウ": "事業体のITに関する経営者の活動を大きく IT ガバナンス (統制)とIT マネジメント(管理)に分割し、具体的な目標と工程として37のプロセスを定義したもの",
      "エ": "世界的規模で生じているサイバーセキュリティ上の脅威に関して、企業の経営者を支援する施策を総合的かつ効果的に推進するための国の責務を定めたもの"
    },
    "answer": "ア",
    "explanation": "出題対象のVer1.1では、サイバーセキュリティを経営判断として扱い、経営者が認識する三原則と、担当幹部に指示する重要事項を示しています。",
    "choiceExplanations": {
      "ア": "経営者の三原則と担当幹部への指示事項を示すという構成が該当します。",
      "イ": "情報の機密性・完全性・可用性を維持するISMSの要求事項・運用に関する説明です。",
      "ウ": "37のプロセスを定めているのはCOBIT 5の説明です。",
      "エ": "企業への実務上の指針と、国の責務を定める法制度は区別されます。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2017h-am1-q15",
    "exam": "pm",
    "session": "am1",
    "year": 2017,
    "season": "spring",
    "qNumber": 15,
    "type": "multiple-choice",
    "category": "ネットワーク",
    "topicTags": [],
    "difficulty": 3,
    "question": "無線LAN環境における WPA2-PSK の機能はどれか。",
    "choices": {
      "ア": "アクセスポイントに設定されている SSID を共通鍵とし、通信を暗号化する。",
      "イ": "アクセスポイントに設定されているのと同じ SSIDとパスワード(Pre-Shared Key)が設定されている端末だけに接続を許可する。",
      "ウ": "アクセスポイントは, IEEE 802.11ac に準拠している端末だけに接続を許可する。",
      "エ": "アクセスポイントは、利用者ごとに付与された SSID を確認し、無線LAN へのアクセス権限を識別する。"
    },
    "answer": "イ",
    "explanation": "WPA2-PSKではアクセスポイントと端末に同じ事前共有鍵を設定し、接続時に共通の秘密を知っていることを確認します。SSIDは接続するネットワークの識別名です。",
    "choiceExplanations": {
      "ア": "SSIDはネットワーク名であり、秘密にする共通鍵ではありません。",
      "イ": "同じSSIDのネットワークに対し、アクセスポイントと一致する事前共有鍵で認証します。",
      "ウ": "WPA2-PSKの認証は特定の無線伝送規格に準拠する端末だけに限定されません。",
      "エ": "SSIDは利用者ごとの資格情報ではなく、無線LANを識別します。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2017h-am1-q16",
    "exam": "pm",
    "session": "am1",
    "year": 2017,
    "season": "spring",
    "qNumber": 16,
    "type": "multiple-choice",
    "category": "開発技術",
    "topicTags": [],
    "difficulty": 3,
    "question": "汎化の適切な例はどれか。各選択肢の矢印は、下位の三つの概念から上位概念へ向かう白抜き三角形の矢印を表す。",
    "choices": {
      "ア": "人・犬・猫 → 哺乳類",
      "イ": "アクセル・ブレーキ・ハンドル → 自動車",
      "ウ": "受注・在庫・出荷 → 商品",
      "エ": "会社名・住所・電話番号 → 取引先"
    },
    "answer": "ア",
    "explanation": "汎化は、具体的なクラスが共通の上位クラスの一種であることを表します。「人は哺乳類である」のように、下位のどの例にも同じ関係が成り立ちます。",
    "choiceExplanations": {
      "ア": "いずれも哺乳類の一種なので「種類」の関係が成立します。",
      "イ": "アクセルなどは自動車の部品であり、自動車の種類ではありません。",
      "ウ": "受注や出荷は商品に関わる処理で、商品の種類ではありません。",
      "エ": "会社名などは取引先が持つ属性であり、取引先の下位クラスではありません。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2017h-am1-q17",
    "exam": "pm",
    "session": "am1",
    "year": 2017,
    "season": "spring",
    "qNumber": 17,
    "type": "multiple-choice",
    "category": "開発技術",
    "topicTags": [],
    "difficulty": 3,
    "question": "アジャイル開発で“イテレーション”を行う目的のうち、適切なものはどれか。",
    "choices": {
      "ア": "ソフトウェアに存在する顧客の要求との不一致を解消したり、要求の変化に柔軟に対応したりする。",
      "イ": "タスクの実施状況を可視化して、いつでも確認できるようにする。",
      "ウ": "ペアプログラミングのドライバとナビゲータを固定化させない。",
      "エ": "毎日決めた時刻にチームメンバが集まって開発の状況を共有し,問題が拡大したり、状況が悪化したりするのを避ける。"
    },
    "answer": "ア",
    "explanation": "イテレーションでは短い周期で開発と確認を繰り返します。動くソフトウェアに対する顧客のフィードバックを次の周期に取り込み、思い違いや要件の変化に対応できます。",
    "choiceExplanations": {
      "ア": "短い周期ごとに成果物を確認することで、要件との差や変化を反映できます。",
      "イ": "実施状況を可視化する道具の目的で、開発全体を反復する目的ではありません。",
      "ウ": "二人の役割を交代するのはペアプログラミングの運用です。",
      "エ": "毎日の短い会議で進捗や問題を共有するプラクティスの説明です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2017h-am1-q18",
    "exam": "pm",
    "session": "am1",
    "year": 2017,
    "season": "spring",
    "qNumber": 18,
    "type": "multiple-choice",
    "category": "プロジェクトマネジメント",
    "topicTags": [],
    "difficulty": 3,
    "isCalculation": true,
    "question": "図のアローダイアグラムから読み取ったことのうち、適切なものはどれか。ここで、プロジェクトの開始日は0日目とする。",
    "choices": {
      "ア": "作業Cを最も早く開始できるのは5日目である。",
      "イ": "作業Dはクリティカルパス上の作業である。",
      "ウ": "作業Eの余裕日数は30日である。",
      "エ": "作業Fを最も遅く開始できるのは10日目である。"
    },
    "answer": "ウ",
    "explanation": "CとEの開始にはAとBの両方が終わる必要があり、最早は10日目です。C→Gに40日かかるのでHの最早開始は50日目です。Eは10日かかるので40日目までに始めればよく、余裕は30日です。",
    "choiceExplanations": {
      "ア": "Aが5日で終わっても、Bからのダミー作業に依存しているためCは10日目まで始められません。",
      "イ": "同じ合流点に至るC→GがDより10日長いため、Dは全体の所要日数を支配しません。",
      "ウ": "Eの最早開始10日目と最遅開始40日目の差が30日です。",
      "エ": "Fの10日目は最早開始時点です。Hの開始を遅らせない最遅開始は40日目です。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-20261119/sc-2017h-am1-q18.png"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2017h-am1-q19",
    "exam": "pm",
    "session": "am1",
    "year": 2017,
    "season": "spring",
    "qNumber": 19,
    "type": "multiple-choice",
    "category": "プロジェクトマネジメント",
    "topicTags": [],
    "difficulty": 3,
    "question": "PMBOK ガイド第5版によれば、定量的リスク分析で実施することはどれか。",
    "choices": {
      "ア": "特定したリスクがプロジェクト目標全体に与える影響を数量的に分析する。",
      "イ": "特定したリスクの発生確率や影響度を評価してリスクに優先順位を付ける。",
      "ウ": "特定したリスクへの対応計画を策定する。",
      "エ": "プロジェクトに影響を与える可能性があるリスクを洗い出す。"
    },
    "answer": "ア",
    "explanation": "第5版でいう定量的リスク分析は、識別済みの不確実性が、プロジェクト全体の費用や完了時期などに与える影響を数値で調べます。",
    "choiceExplanations": {
      "ア": "リスクの総合的な影響を数量で示す活動が該当します。",
      "イ": "発生確率や影響度で優先順位を付けるのは定性的リスク分析です。",
      "ウ": "分析結果を基に対策を決めるのはリスク対応計画です。",
      "エ": "リスクを洗い出すのは分析に先立つリスク特定です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2017h-am1-q20",
    "exam": "pm",
    "session": "am1",
    "year": 2017,
    "season": "spring",
    "qNumber": 20,
    "type": "multiple-choice",
    "category": "サービスマネジメント",
    "topicTags": [],
    "difficulty": 3,
    "question": "ITIL 2011 edition の可用性管理プロセスにおいて、ITサービスの可用性と信頼性の管理に関わる KPI として用いるものはどれか。",
    "choices": {
      "ア": "サービスの中断回数及びそのインパクトの削減率",
      "イ": "災害を想定した復旧テストの回数",
      "ウ": "処理能力不足に起因するインシデント数の削減率",
      "エ": "目標を達成できなかったSLAの項目数"
    },
    "answer": "ア",
    "explanation": "可用性管理は、サービスを必要なときに使える状態に保つ活動です。サービス中断の件数や、その業務影響がどれだけ減ったかで改善を測れます。",
    "choiceExplanations": {
      "ア": "中断の頻度と影響の両方を測り、可用性や信頼性の改善を確認できます。",
      "イ": "災害を想定した復旧訓練はITサービス継続性管理の活動です。",
      "ウ": "処理能力に原因を限定しており、キャパシティ管理の指標です。",
      "エ": "SLA項目の達成状況はサービスレベル管理を評価する指標です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2017h-am1-q21",
    "exam": "pm",
    "session": "am1",
    "year": 2017,
    "season": "spring",
    "qNumber": 21,
    "type": "multiple-choice",
    "category": "サービスマネジメント",
    "topicTags": [],
    "difficulty": 3,
    "question": "ITサービスマネジメントにおける問題管理プロセスの活動はどれか。",
    "choices": {
      "ア": "根本原因の特定",
      "イ": "サービス要求の優先度付け",
      "ウ": "変更要求の記録",
      "エ": "リリースの試験"
    },
    "answer": "ア",
    "explanation": "問題管理は、インシデントの根本原因を突き止め、再発や影響を減らす活動です。事象の復旧が済んだ後でも原因の分析を行います。",
    "choiceExplanations": {
      "ア": "再発を抑えるための根本原因の特定が該当します。",
      "イ": "利用者の依頼の優先度を判断するのは要求実現などで行う活動です。",
      "ウ": "変更を受け付けて記録する活動は変更管理に属します。",
      "エ": "新しい版が想定どおり動くかを試験するのはリリース・展開に関連する活動です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2017h-am1-q22",
    "exam": "pm",
    "session": "am1",
    "year": 2017,
    "season": "spring",
    "qNumber": 22,
    "type": "multiple-choice",
    "category": "サービスマネジメント",
    "topicTags": [],
    "difficulty": 3,
    "question": "システム監査人が監査報告書に記載する改善勧告に関する説明のうち、適切なものはどれか。",
    "choices": {
      "ア": "改善の実現可能性は考慮せず、監査人が改善の必要があると判断した事項だけを記載する。",
      "イ": "監査証拠による裏付けの有無にかかわらず、監査人が改善の必要があると判断した事項を記載する。",
      "ウ": "監査人が改善の必要があると判断した事項のうち、被監査部門の責任者が承認した事項だけを記載する。",
      "エ": "調査結果に事実誤認がないことを被監査部門に確認した上で、監査人が改善の必要があると判断した事項を記載する。"
    },
    "answer": "エ",
    "explanation": "改善勧告は、監査証拠から確認した事実を基に、監査人が独立した立場でまとめます。事実の誤りがないか被監査部門に確認しても、必要性の判断は監査人が行います。",
    "choiceExplanations": {
      "ア": "勧告は、実現可能性も踏まえて改善につながる内容にします。",
      "イ": "監査上の指摘には、客観的な監査証拠による裏付けが必要です。",
      "ウ": "被監査部門の承認は勧告を記載する前提ではありません。",
      "エ": "事実の確認と、独立した監査人による改善の判断を両立しています。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2017h-am1-q23",
    "exam": "pm",
    "session": "am1",
    "year": 2017,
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
    "explanation": "プログラムでは、関係するプロジェクトを一体として調整します。例えば新サービス開発と業務移行の依存関係を管理し、両方の成果を組み合わせて事業効果を出します。",
    "choiceExplanations": {
      "ア": "複数プロジェクトの相互関係を扱い、全体で戦略の実現を図っています。",
      "イ": "個々のプロジェクトの必要資源を確かめる作業です。",
      "ウ": "使用する言語や手法の選定は、特定の開発案件での計画に当たります。",
      "エ": "専門組織による支援や標準化は、プロジェクトマネジメントオフィスなどの役割です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2017h-am1-q24",
    "exam": "pm",
    "session": "am1",
    "year": 2017,
    "season": "spring",
    "qNumber": 24,
    "type": "multiple-choice",
    "category": "経営戦略",
    "topicTags": [],
    "difficulty": 3,
    "question": "IT 投資に対する評価指標の設定に際し、バランススコアカードの手法を用いて KPI を設定する場合に、内部ビジネスプロセスの視点に立った KPI の例はどれか。",
    "choices": {
      "ア": "売上高営業利益率を前年比5%アップとする。",
      "イ": "顧客クレーム件数を1か月当たり20件以内とする。",
      "ウ": "新システムの利用者研修会の受講率を100%とする。",
      "エ": "注文受付から製品出荷までの日数を3日短縮とする。"
    },
    "answer": "エ",
    "explanation": "内部ビジネスプロセスの視点では、社内の仕事の質や所要時間を測ります。注文受付から出荷までの時間は、一連の社内業務の効率を直接表します。",
    "choiceExplanations": {
      "ア": "売上高営業利益率は財務の視点です。",
      "イ": "クレーム件数は顧客から見た成果を測る指標です。",
      "ウ": "利用者研修の受講率は学習と成長の視点に当たります。",
      "エ": "部門をまたぐ受注・出荷のリードタイムは内部プロセスの指標です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2017h-am1-q25",
    "exam": "pm",
    "session": "am1",
    "year": 2017,
    "season": "spring",
    "qNumber": 25,
    "type": "multiple-choice",
    "category": "開発技術",
    "topicTags": [],
    "difficulty": 3,
    "question": "業務要件定義において、業務フローを記述する際に、処理の分岐や並行処理,処理の同期などを表現できる図はどれか。",
    "choices": {
      "ア": "アクティビティ図",
      "イ": "クラス図",
      "ウ": "状態遷移図",
      "エ": "ユースケース図"
    },
    "answer": "ア",
    "explanation": "アクティビティ図では、業務を構成する動作とその間の制御の流れを描きます。ひし形で分岐を、フォークとジョインで並列開始・同期を表せます。",
    "choiceExplanations": {
      "ア": "分岐や並行処理を含む業務の手順を表せます。",
      "イ": "クラス図は構造やクラス間の関係を表します。",
      "ウ": "状態遷移図は一つの対象がイベントによりどの状態へ変化するかを表します。",
      "エ": "ユースケース図は外部の利用者とシステムが提供する機能の関係を表します。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2017h-am1-q26",
    "exam": "pm",
    "session": "am1",
    "year": 2017,
    "season": "spring",
    "qNumber": 26,
    "type": "multiple-choice",
    "category": "経営戦略",
    "topicTags": [],
    "difficulty": 3,
    "question": "事業戦略のうち、浸透価格戦略に該当するものはどれか。",
    "choices": {
      "ア": "売上高をできるだけ維持しながら、製品や事業に掛けるコストを徐々に引き下げていくことによって、短期的なキャッシュフローの増大を図る。",
      "イ": "事業を分社化し、その会社を売却することによって、投下資金の回収を図る。",
      "ウ": "新規事業に進出することによって、企業を成長させ,利益の増大を図る。",
      "エ": "低価格戦略と積極的なプロモーションによって、新製品のマーケットシェアの増大を図る。"
    },
    "answer": "エ",
    "explanation": "浸透価格戦略では、新製品の導入時に低い価格を設定して、試しやすくします。販促も組み合わせ、短期間で利用者を増やして市場シェアを広げます。",
    "choiceExplanations": {
      "ア": "費用を抑えつつ既存事業から資金を得る収穫戦略に近い考え方です。",
      "イ": "事業の売却による投下資金の回収に当たります。",
      "ウ": "新規事業への進出を示すだけで、導入時の価格付けは示していません。",
      "エ": "低価格と積極的な販促で普及を早める導入戦略が該当します。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2017h-am1-q27",
    "exam": "pm",
    "session": "am1",
    "year": 2017,
    "season": "spring",
    "qNumber": 27,
    "type": "multiple-choice",
    "category": "経営戦略",
    "topicTags": [],
    "difficulty": 3,
    "question": "他の技法では答えが得られにくい、未来予測のような問題に多く用いられ, (1) ~(3)の手順に従って行われる予測技法はどれか。\n(1) 複数の専門家を回答者として選定する。\n(2) 質問に対する回答結果を集約してフィードバックし,再度質問を行う。\n(3) 回答結果を統計的に処理し、分布とともに回答結果を示す。",
    "choices": {
      "ア": "クロスセクション法",
      "イ": "シナリオライティング法",
      "ウ": "親和図法",
      "エ": "デルファイ法"
    },
    "answer": "エ",
    "explanation": "デルファイ法では複数の専門家に質問し、回答の集約結果を返して再回答を求めます。これを繰り返すことで意見の分布と収束の程度を把握できます。",
    "choiceExplanations": {
      "ア": "同一時点で複数の対象を横断して比較する分析です。",
      "イ": "将来起こり得る筋書きを描き、複数の可能性を検討する方法です。",
      "ウ": "似た意見を分類・グループ化して整理する手法です。",
      "エ": "専門家への反復質問と回答結果のフィードバックが特徴です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2017h-am1-q28",
    "exam": "pm",
    "session": "am1",
    "year": 2017,
    "season": "spring",
    "qNumber": 28,
    "type": "multiple-choice",
    "category": "経営戦略",
    "topicTags": [],
    "difficulty": 3,
    "question": "セル生産方式の特徴はどれか。",
    "choices": {
      "ア": "作業指示と現場管理を見えるようにするために、かんばんを使用する。",
      "イ": "生産ライン上の作業場所を通過するに従い製品の加工が進む。",
      "ウ": "必要とする部品,仕様,数量が後工程から前工程へと順次伝わる。",
      "エ": "部品の組立てから完成検査まで、ほとんどの工程を1人又は数人で作業する。"
    },
    "answer": "エ",
    "explanation": "セル生産では少人数が一つの作業単位を持ち、組立てから検査まで幅広い工程を担当します。作業者や製品を工程ごとに固定するライン生産との違いです。",
    "choiceExplanations": {
      "ア": "かんばんによる作業指示の可視化は、セルの工程の受持ち範囲を示しません。",
      "イ": "製品が作業場所を順に通るライン生産の説明です。",
      "ウ": "後工程から必要量を指示するプル方式で、セル生産の担当範囲とは別の観点です。",
      "エ": "一人または少人数が一連の工程をまとめて受け持っています。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2017h-am1-q29",
    "exam": "pm",
    "session": "am1",
    "year": 2017,
    "season": "spring",
    "qNumber": 29,
    "type": "multiple-choice",
    "category": "経営戦略",
    "topicTags": [],
    "difficulty": 3,
    "question": "損益分岐点の特性を説明したものはどれか。",
    "choices": {
      "ア": "固定費が変わらないとき、変動費率が低くなると損益分岐点は高くなる。",
      "イ": "固定費が変わらないとき、変動費率の変化と損益分岐点の変化は正比例する。",
      "ウ": "損益分岐点での売上高は、固定費と変動費の和に等しい。",
      "エ": "変動費率が変わらないとき、固定費が小さくなると損益分岐点は高くなる。"
    },
    "answer": "ウ",
    "explanation": "利益は売上高から固定費と変動費を引いた額です。損益分岐点では利益が0となるので、売上高と費用の合計が等しくなります。",
    "choiceExplanations": {
      "ア": "変動費率が下がると売上から残る割合が増え、同じ固定費を回収する売上は小さくなります。",
      "イ": "売上高は固定費÷(1−変動費率)なので、変動費率に正比例する関係ではありません。",
      "ウ": "売上高と総費用が等しいところでは、利益も損失も発生しません。",
      "エ": "変動費率が一定で固定費が下がれば、回収すべき金額が下がるので分岐点も下がります。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2017h-am1-q30",
    "exam": "pm",
    "session": "am1",
    "year": 2017,
    "season": "spring",
    "qNumber": 30,
    "type": "multiple-choice",
    "category": "企業と法務",
    "topicTags": [],
    "difficulty": 3,
    "question": "Web ページの著作権に関する記述のうち、適切なものはどれか。",
    "choices": {
      "ア": "営利目的ではなく趣味として,個人が開設している Web ページに他人の著作物を無断掲載しても、私的使用であるから著作権の侵害とはならない。",
      "イ": "作成したプログラムをインターネット上でフリーウェアとして公開した場合,配布されたプログラムは、著作権法による保護の対象とはならない。",
      "ウ": "試用期間中のシェアウェアを使用して作成したデータを、試用期間終了後もWeb ページに掲載することは、著作権の侵害に当たる。",
      "エ": "特定の分野ごとに Web ページの URL を収集し、独自の解釈を付けたリンク集は、著作権法で保護され得る。"
    },
    "answer": "エ",
    "explanation": "リンク先のURL自体と、選び方や並べ方、独自の解説を備えたリンク集は区別します。素材の選択・配列や表現に創作性があれば、リンク集も著作権法で保護され得ます。",
    "choiceExplanations": {
      "ア": "公開Webページは不特定の閲覧者に向けたものなので、趣味であっても私的使用とは限りません。",
      "イ": "無料で配布する条件と、プログラムの著作権による保護は別です。",
      "ウ": "試用期間の終了だけで、利用者が作成したデータの掲載が直ちに著作権侵害となるわけではありません。",
      "エ": "素材の選択・配列に創作性があれば編集著作物となり得ます。独自の解説も創作的な表現として保護され得ます。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fzx1-att/2017h29h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  }
];
