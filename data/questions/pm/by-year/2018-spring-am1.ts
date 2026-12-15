// Source: IPA プロジェクトマネージャ試験 高度試験共通 午前I 2018年度春期
import type { Question } from "@/lib/questions/types";

export const PM_QUESTIONS_2018_SPRING_AM1: Question[] = [
  {
    "id": "pm-2018h-am1-q1",
    "exam": "pm",
    "session": "am1",
    "year": 2018,
    "season": "spring",
    "qNumber": 1,
    "type": "multiple-choice",
    "category": "基礎理論",
    "topicTags": [],
    "difficulty": 3,
    "isCalculation": true,
    "question": "ハミング符号とは、データに冗長ビットを付加して、1ビットの誤りを訂正できるようにしたものである。ここでは、X₁, X₂, X₃, X₄ の4ビットから成るデータに、3ビットの冗長ビット P₃, P₂, P₁ を付加したハミング符号 X₁ X₂ X₃ P₃ X₄ P₂ P₁ を考える。付加したビット P₁, P₂, P₃ は、それぞれ\n\nX₁ ⊕ X₃ ⊕ X₄ ⊕ P₁ = 0\nX₁ ⊕ X₂ ⊕ X₄ ⊕ P₂ = 0\nX₁ ⊕ X₂ ⊕ X₃ ⊕ P₃ = 0\n\nとなるように決める。ここで、⊕ は排他的論理和を表す。ハミング符号 1110011 には1ビットの誤りが存在する。誤りビットを訂正したハミング符号はどれか。",
    "choices": {
      "ア": "0110011",
      "イ": "1010011",
      "ウ": "1100011",
      "エ": "1110111"
    },
    "answer": "ア",
    "explanation": "1110011を各検査式に代入すると3本とも結果は1です。X₁は3本全てに含まれるので、X₁を反転すると全て0になります。よって先頭を0にした0110011です。",
    "choiceExplanations": {
      "ア": "X₁だけを反転するため3本の検査式が全て成立します。",
      "イ": "X₂はP₁の検査式に現れないので、反転してもその検査が失敗します。",
      "ウ": "X₃はP₂の検査式に現れず、その失敗が残ります。",
      "エ": "X₄はP₃の検査式に現れず、反転してもその失敗は解消しません。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2018h-am1-q2",
    "exam": "pm",
    "session": "am1",
    "year": 2018,
    "season": "spring",
    "qNumber": 2,
    "type": "multiple-choice",
    "category": "基礎理論",
    "topicTags": [],
    "difficulty": 3,
    "isCalculation": true,
    "question": "非負の整数 m, n に対して次のとおりに定義された関数 Ack(m, n) がある。Ack(1, 3) の値はどれか。\n\n```text\nAck(m, n) =\n  Ack(m−1, Ack(m, n−1))  （m > 0 かつ n > 0 のとき）\n  Ack(m−1, 1)           （m > 0 かつ n = 0 のとき）\n  n+1                   （m = 0 のとき）\n```",
    "choices": {
      "ア": "3",
      "イ": "4",
      "ウ": "5",
      "エ": "6"
    },
    "answer": "ウ",
    "explanation": "Ack(1, 0)＝Ack(0, 1)＝2です。m＝1でnが正のときは内側のAck(1, n−1)に1を加えるので、n＝1、2、3の順に3、4、5です。",
    "choiceExplanations": {
      "ア": "3はAck(1, 1)の値です。",
      "イ": "4はAck(1, 2)の値で、n＝3ではさらに1を加えます。",
      "ウ": "Ack(1, 3)＝Ack(0, Ack(1, 2))＝Ack(0, 4)＝5です。",
      "エ": "6になるのはAck(1, 4)で、指定されたnより1だけ大きい場合です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2018h-am1-q3",
    "exam": "pm",
    "session": "am1",
    "year": 2018,
    "season": "spring",
    "qNumber": 3,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [],
    "difficulty": 3,
    "question": "再帰的な処理を実現するためには、再帰的に呼び出したときのレジスタ及びメモリの内容を保存しておく必要がある。そのための記憶管理方式はどれか。",
    "choices": {
      "ア": "FIFO",
      "イ": "LFU",
      "ウ": "LIFO",
      "エ": "LRU"
    },
    "answer": "ウ",
    "explanation": "再帰呼出しから戻る際は、最も内側の呼出しから順に、保存していた戻り先や値を復元します。この後入れ先出しの順序をスタックで実現します。",
    "choiceExplanations": {
      "ア": "FIFOは先入れ先出しで、最も外側の呼出しの情報を先に取り出す順序です。",
      "イ": "LFUは参照回数が最少のものを選ぶ置換方式です。",
      "ウ": "LIFOは最後に積んだ呼出し状態から順に取り出せます。",
      "エ": "LRUは最後に使ってから最も時間が経ったものを置換候補にします。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2018h-am1-q4",
    "exam": "pm",
    "session": "am1",
    "year": 2018,
    "season": "spring",
    "qNumber": 4,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [],
    "difficulty": 3,
    "question": "メモリインタリーブの説明として、適切なものはどれか。",
    "choices": {
      "ア": "主記憶と外部記憶を一元的にアドレス付けし、主記憶の物理容量を超えるメモリ空間を提供する。",
      "イ": "主記憶と磁気ディスク装置との間にバッファメモリを置いて、双方のアクセス速度の差を補う。",
      "ウ": "主記憶と入出力装置との間でCPUとは独立にデータ転送を行う。",
      "エ": "主記憶を複数のバンクに分けて, CPU からのアクセス要求を並列的に処理できるようにする。"
    },
    "answer": "エ",
    "explanation": "メモリインタリーブは記憶領域を複数のバンクに分け、連続するアドレスなどを別のバンクに振り分けます。先のアクセスが続く間にも別のバンクへアクセスできます。",
    "choiceExplanations": {
      "ア": "物理メモリを超えるアドレス空間を見せる仕組みは仮想記憶です。",
      "イ": "バッファで主記憶とディスクの速度差を吸収する説明です。",
      "ウ": "CPUに個々の転送をさせずに入出力を行うDMAの説明です。",
      "エ": "独立した記憶バンクへの処理を重ねて、主記憶の利用効率を高めます。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2018h-am1-q5",
    "exam": "pm",
    "session": "am1",
    "year": 2018,
    "season": "spring",
    "qNumber": 5,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [],
    "difficulty": 3,
    "isCalculation": true,
    "question": "4種類の装置で構成される次のシステムの稼働率は、およそ幾らか。ここで、アプリケーションサーバとデータベースサーバの稼働率は 0.8 であり、それぞれのサーバのどちらかが稼働していればシステムとして稼働する。また、負荷分散装置と磁気ディスク装置は、故障しないものとする。",
    "choices": {
      "ア": "0.64",
      "イ": "0.77",
      "ウ": "0.92",
      "エ": "0.96"
    },
    "answer": "ウ",
    "explanation": "構成図ではアプリケーション系とデータベース系がともに必要で、それぞれ2台のうち1台が動けば使えます。各系の稼働率は1−0.2²＝0.96で、両系が稼働する割合は0.96²＝0.9216です。",
    "choiceExplanations": {
      "ア": "0.64は種類ごとに1台ずつで構成したときの0.8×0.8です。",
      "イ": "0.768は片方の系だけを2台構成にした場合です。",
      "ウ": "どちらの系も稼働率0.96で、両方が必要なので約0.92です。",
      "エ": "0.96は2台並列の一つの系の稼働率です。もう一方の系も動く必要があります。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-20261119/sc-2018h-am1-q5.png"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2018h-am1-q6",
    "exam": "pm",
    "session": "am1",
    "year": 2018,
    "season": "spring",
    "qNumber": 6,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [],
    "difficulty": 3,
    "question": "ページング方式の仮想記憶における主記憶の割当てに関する記述のうち、適切なものはどれか。",
    "choices": {
      "ア": "プログラム実行時のページフォールトを契機に、ページをロードするのに必要な主記憶が割り当てられる。",
      "イ": "プログラムで必要なページをロードするための主記憶の空きが存在しない場合には、実行中のプログラムのどれかが終了するまで待たされる。",
      "ウ": "プログラムに割り当てられる主記憶容量は一定であり、プログラムの進行によって変動することはない。",
      "エ": "プログラムの実行開始時には、プログラムのデータ領域とコード領域のうち, 少なくとも全てのコード領域に主記憶が割り当てられる。"
    },
    "answer": "ア",
    "explanation": "プログラムが主記憶にないページを参照するとページフォールトが起き、OSがページ枠を確保して読み込みます。空きがなければ別のページを追い出して枠を空けられます。",
    "choiceExplanations": {
      "ア": "存在しないページへの参照が必要なページ枠の割当てを起こします。",
      "イ": "ページ置換で枠を作れるので、別プログラムの終了を待つ必要はありません。",
      "ウ": "参照の状況に応じて割り当てるページ枠の数が変わる方式があります。",
      "エ": "実行時に参照されたページを読み込めるため、開始時にコード全体を置く必要はありません。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2018h-am1-q7",
    "exam": "pm",
    "session": "am1",
    "year": 2018,
    "season": "spring",
    "qNumber": 7,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [],
    "difficulty": 3,
    "isCalculation": true,
    "question": "ワンチップマイコンにおける内部クロック発生器のブロック図を示す。15MHzの発振器と,内部のPLL1, PLL2及び分周器の組合せで CPUに 240 MHz, シリアル通信(SIO)に 115 kHz のクロック信号を供給する場合の分周器の値は幾らか。ここで、 シリアル通信のクロック精度は±5%以内に収まればよいものとする。",
    "choices": {
      "ア": "1/2⁴",
      "イ": "1/2⁶",
      "ウ": "1/2⁸",
      "エ": "1/2¹⁰"
    },
    "answer": "エ",
    "explanation": "分周器に入るのはPLL1出力の15 MHz×8＝120 MHzです。2¹⁰で割ると117.1875 kHzになり、115 kHzの許容範囲109.25～120.75 kHzに入ります。",
    "choiceExplanations": {
      "ア": "2⁴で分周すると7,500 kHzで、許容上限を大きく超えます。",
      "イ": "2⁶で分周した場合は1,875 kHzです。",
      "ウ": "2⁸で分周すると468.75 kHzで、必要な115 kHzにはまだ高すぎます。",
      "エ": "2¹⁰で分周した値は約117.19 kHzで、115 kHzとの差は約1.9％です。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-20261119/sc-2018h-am1-q7.png"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2018h-am1-q8",
    "exam": "pm",
    "session": "am1",
    "year": 2018,
    "season": "spring",
    "qNumber": 8,
    "type": "multiple-choice",
    "category": "データベース",
    "topicTags": [],
    "difficulty": 3,
    "question": "関係データベースのテーブルにレコードを1件追加したところ、インデックスとして使う、図のB+木のリーフノードCがノード C1とC2に分割された。ノード分割後の B+木構造はどれか。ここで、矢印はノードへのポインタとする。また,中間ノードAには十分な空きがあるものとする。",
    "choices": {
      "ア": "AからB、C1、Dを指す。リーフはB、C1、C2、Dの順に相互につながる。",
      "イ": "AからB、C1、C2、Dを指す。リーフはB、C1、C2、Dの順に相互につながる。",
      "ウ": "AからB、C1、D、C2を指す。リーフはB、C1、D、C2の順に相互につながる。",
      "エ": "AからB、C1、Dを指す。B、C1、Dが順に相互につながり、C1とC2も相互につながる。"
    },
    "answer": "イ",
    "explanation": "Cの分割で生じたC1とC2の両方を、Aから探索できるようにします。リーフ同士の連結もキー順を保つので、B、C1、C2、Dと並べます。",
    "choiceExplanations": {
      "ア": "連結順は正しいですが、AからC2を指すポインタがありません。",
      "イ": "AがC1とC2を直接指し、リーフ同士の連結もキー順です。",
      "ウ": "C2がDの後ろにあり、元のCにあたるキーの範囲を途中で分断しています。",
      "エ": "AからC2を直接参照できず、リーフの連結もC1で枝分かれしています。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-20261119/sc-2018h-am1-q8.png"
    ],
    "choiceImageUrls": {
      "ア": "/questions/ipa-20261119/sc-2018h-am1-q8-1.png",
      "イ": "/questions/ipa-20261119/sc-2018h-am1-q8-2.png",
      "ウ": "/questions/ipa-20261119/sc-2018h-am1-q8-3.png",
      "エ": "/questions/ipa-20261119/sc-2018h-am1-q8-4.png"
    },
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2018h-am1-q9",
    "exam": "pm",
    "session": "am1",
    "year": 2018,
    "season": "spring",
    "qNumber": 9,
    "type": "multiple-choice",
    "category": "データベース",
    "topicTags": [],
    "difficulty": 3,
    "question": "ビッグデータの基盤技術として利用される NoSQL に分類されるデータベースはどれか。",
    "choices": {
      "ア": "関係データモデルをオブジェクト指向データモデルに拡張し、操作の定義や型の継承関係の定義を可能としたデータベース",
      "イ": "経営者の意思決定を支援するために、ある主題に基づくデータを現在の情報とともに過去の情報も蓄積したデータベース",
      "ウ": "様々な形式のデータを一つのキーに対応付けて管理するキーバリュー型データベース",
      "エ": "データ項目の名称や形式など、データそのものの特性を表すメタ情報を管理するデータベース"
    },
    "answer": "ウ",
    "explanation": "キーバリュー型データベースは、キーで値を識別します。値を関係表の固定した列として扱う必要がないため、NoSQLの代表的な形式です。",
    "choiceExplanations": {
      "ア": "関係モデルを継承やメソッドの扱いで拡張したオブジェクト関係型です。",
      "イ": "分析用に時系列で蓄積するデータウェアハウスの説明です。",
      "ウ": "一意のキーに対応する値を取り出す形式がキーバリュー型です。",
      "エ": "データの定義や構造を管理するデータ辞書やメタデータ管理の説明です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2018h-am1-q10",
    "exam": "pm",
    "session": "am1",
    "year": 2018,
    "season": "spring",
    "qNumber": 10,
    "type": "multiple-choice",
    "category": "ネットワーク",
    "topicTags": [],
    "difficulty": 3,
    "question": "ETSI(欧州電気通信標準化機構)によって提案された NFV (Network Functions Virtualisation) に関する記述として、適切なものはどれか。",
    "choices": {
      "ア": "インターネット上で地理情報システムと拡張現実の技術を利用することによって、現実空間と仮想空間をスムーズに融合させた様々なサービスを提供する。",
      "イ": "仮想化技術を利用し、ネットワーク機能を汎用サーバ上にソフトウェアとして実現したコンポーネントを用いることによって、柔軟なネットワーク基盤を構築する。",
      "ウ": "様々な入力情報に対する処理結果をニューラルネットワークに学習させることによって、画像認識や音声認識,自然言語処理などの問題に対する解を見いだす。",
      "エ": "プレースとトランジションと呼ばれる2種類のノードをもつ有向グラフであり, システムの並列性や競合性の分析などに利用される。"
    },
    "answer": "イ",
    "explanation": "NFVでは、従来は専用機器が提供していたネットワーク機能を、汎用サーバで動くソフトウェアとして構成します。機能の配置や台数を柔軟に変えられます。",
    "choiceExplanations": {
      "ア": "現実の場所に仮想情報を重ねる拡張現実の説明です。",
      "イ": "通信機能を汎用サーバにソフトウェアとして配置する点がNFVです。",
      "ウ": "ニューラルネットワークによる学習や認識の話です。",
      "エ": "プレースとトランジションで状態や処理を表すペトリネットです。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2018h-am1-q11",
    "exam": "pm",
    "session": "am1",
    "year": 2018,
    "season": "spring",
    "qNumber": 11,
    "type": "multiple-choice",
    "category": "ネットワーク",
    "topicTags": [],
    "difficulty": 3,
    "isCalculation": true,
    "question": "伝送速度 30M ビット/秒の回線を使ってデータを連続送信したとき、平均して 100秒に1回の1ビット誤りが発生した。この回線のビット誤り率は幾らか。",
    "choices": {
      "ア": "4.17×10⁻¹¹",
      "イ": "3.33×10⁻¹⁰",
      "ウ": "4.17×10⁻⁵",
      "エ": "3.33×10⁻⁴"
    },
    "answer": "イ",
    "explanation": "30 Mビット/秒で100秒送ると3×10⁹ビットです。平均誤りが1ビットなので、誤り率は1÷(3×10⁹)で約3.33×10⁻¹⁰になります。",
    "choiceExplanations": {
      "ア": "100秒間の総ビット数は3×10⁹です。回線速度は既にビット単位なので変換は不要です。誤って総ビット数をさらに8倍すると、1÷(3×10⁹×8)≒4.17×10⁻¹¹になります。",
      "イ": "1ビットの誤りを100秒間の総ビット数で割った値です。",
      "ウ": "この誤り率なら1ビットの誤りに対する総ビット数は約2.4万で、3×10⁹と一致しません。",
      "エ": "Mの10⁶倍を落として30×100で割ったときの値です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2018h-am1-q12",
    "exam": "pm",
    "session": "am1",
    "year": 2018,
    "season": "spring",
    "qNumber": 12,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [],
    "difficulty": 3,
    "question": "クロスサイトスクリプティングの手口はどれか。",
    "choices": {
      "ア": "Web アプリケーションのフォームの入力フィールドに、悪意のある JavaScript コードを含んだデータを入力する。",
      "イ": "インターネットなどのネットワークを通じてサーバに不正にアクセスしたり、 データの改ざんや破壊を行ったりする。",
      "ウ": "大量のデータを Web アプリケーションに送ることによって、用意されたバッファ領域をあふれさせる。",
      "エ": "パス名を推定することによって,本来は認証された後にしかアクセスが許可されないページに直接ジャンプする。"
    },
    "answer": "ア",
    "explanation": "クロスサイトスクリプティングの識別点は、入力された内容をサイトが適切に扱わず、利用者のブラウザでページのスクリプトとして解釈されてしまうことです。",
    "choiceExplanations": {
      "ア": "入力由来のスクリプトが閲覧者のブラウザで実行される問題に対応します。",
      "イ": "不正アクセスやデータ改ざんの一般的な説明で、ブラウザ上でのスクリプト実行を特定していません。",
      "ウ": "記憶領域の境界を超えるバッファオーバーフローの説明です。",
      "エ": "アクセス制御が不十分なページに到達する問題です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2018h-am1-q13",
    "exam": "pm",
    "session": "am1",
    "year": 2018,
    "season": "spring",
    "qNumber": 13,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [],
    "difficulty": 3,
    "question": "内部ネットワークの PC からインターネット上の Web サイトを参照するときに DMZ 上に用意した VDI (Virtual Desktop Infrastructure) サーバ上の Web ブラウザを利用すると、未知のマルウェアがPCにダウンロードされて、PCが感染することを防ぐというセキュリティ上の効果が期待できる。この効果を生み出す VDI サーバの動作の特徴はどれか。",
    "choices": {
      "ア": "Web サイトからの受信データのうち、実行ファイルを削除し,その他のデータをPCに送信する。",
      "イ": "Web サイトからの受信データのうち、不正なコード列が検知されない通信だけをPCに送信する。",
      "ウ": "Web サイトからの受信データを処理して VDI サーバで生成したデスクトップ画面の画像データだけをPCに送信する。",
      "エ": "Webサイトからの受信データを全て IPsec でカプセル化し、PCに送信する。"
    },
    "answer": "ウ",
    "explanation": "WebのデータをVDIサーバ側で処理し、手元のPCにはデスクトップ画面の描画結果を送ります。PCはWebサイトから元のファイルを直接受け取らずに閲覧できます。",
    "choiceExplanations": {
      "ア": "ファイルの種類による除外だけでは、残りのWebコンテンツをPCが直接処理します。",
      "イ": "既知のパターンの検知に基づくフィルタリングでは、未知のものの判定が難しくなります。",
      "ウ": "Webコンテンツの処理をサーバ側にとどめ、PCには画面を転送します。",
      "エ": "通信を暗号化して転送しても、受け取るWebデータそのものは変わりません。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2018h-am1-q14",
    "exam": "pm",
    "session": "am1",
    "year": 2018,
    "season": "spring",
    "qNumber": 14,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [],
    "difficulty": 3,
    "question": "ファジングに該当するものはどれか。",
    "choices": {
      "ア": "サーバに FIN パケットを送信し、サーバからの応答を観測して、稼働しているサービスを見つけ出す。",
      "イ": "サーバの OS やアプリケーションソフトが生成したログやコマンド履歴などを解析して、ファイルサーバに保存されているファイルの改ざんを検知する。",
      "ウ": "ソフトウェアに、問題を引き起こしそうな多様なデータを入力し、挙動を監視して、脆弱性を見つけ出す。",
      "エ": "ネットワーク上を流れるパケットを収集し、そのプロトコルヘッダやデータを解析して、あらかじめ登録された攻撃パターンと一致した場合は不正アクセスと判断する。"
    },
    "answer": "ウ",
    "explanation": "ファジングは、想定外も含めた多様な入力に対し、ソフトウェアが異常終了などを起こさないか調べる試験手法です。",
    "choiceExplanations": {
      "ア": "稼働サービスの識別を目的にした調査で、入力に対するソフトウェアの異常を試験するものではありません。",
      "イ": "記録を調べて既に起きた改ざんを検知する活動です。",
      "ウ": "様々な入力を試し、異常な挙動から修正すべき問題を見つける点が該当します。",
      "エ": "通信を既知のパターンと照合する侵入検知の説明です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2018h-am1-q15",
    "exam": "pm",
    "session": "am1",
    "year": 2018,
    "season": "spring",
    "qNumber": 15,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [],
    "difficulty": 3,
    "question": "Web システムにおいて、セッションの乗っ取りの機会を減らすために、利用者のログアウト時に Web サーバ又は Web ブラウザにおいて行うべき処理はどれか。ここで、利用者は自分専用のPCにおいて, Web ブラウザを利用しているものとする。",
    "choices": {
      "ア": "Web サーバにおいてセッションIDをディスクに格納する。",
      "イ": "Web サーバにおいてセッションIDを無効にする。",
      "ウ": "Web ブラウザにおいてキャッシュしているWebページをクリアする。",
      "エ": "Web ブラウザにおいてセッションIDをディスクに格納する。"
    },
    "answer": "イ",
    "explanation": "ログアウト時は、サーバにある認証済みのセッションを失効させます。以前のIDが再送されてもサーバが受け付けなくなるためです。",
    "choiceExplanations": {
      "ア": "IDをサーバに保存するだけでは、ログアウト前の認証状態は破棄されません。",
      "イ": "サーバ側でIDを無効化すれば、古いIDによるアクセスを拒否できます。",
      "ウ": "キャッシュ消去は保存ページへの対策で、サーバ側のセッションの有効性は変わりません。",
      "エ": "IDをブラウザのディスクに保存しても、サーバでの認証状態は失効しません。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2018h-am1-q16",
    "exam": "pm",
    "session": "am1",
    "year": 2018,
    "season": "spring",
    "qNumber": 16,
    "type": "multiple-choice",
    "category": "開発技術",
    "topicTags": [],
    "difficulty": 3,
    "question": "ソフトウェアライフサイクルプロセスにおいてソフトウェア実装プロセスを構成するプロセスのうち、次のタスクを実施するものはどれか。\n[タスク]\n・ソフトウェア品目の外部インタフェース、及びソフトウェアコンポーネント間のインタフェースについて最上位レベルの設計を行う。\n・データベースについて最上位レベルの設計を行う。\n・ソフトウェア結合のために暫定的なテスト要求事項及びスケジュールを定義する。",
    "choices": {
      "ア": "ソフトウェア結合プロセス",
      "イ": "ソフトウェア構築プロセス",
      "ウ": "ソフトウェア詳細設計プロセス",
      "エ": "ソフトウェア方式設計プロセス"
    },
    "answer": "エ",
    "explanation": "方式設計では、ソフトウェアの大枠を定めます。外部・コンポーネント間のインタフェースやデータベースの上位設計と、結合試験の概略を定義する段階です。",
    "choiceExplanations": {
      "ア": "結合は部品を組み合わせ、定めたインタフェースで動くかを確認する段階です。",
      "イ": "構築では設計に従ってコードを作り、単体で検証します。",
      "ウ": "詳細設計では、上位の構造を基に各部品の内部の処理などを定めます。",
      "エ": "全体の構造や上位インタフェースを決め、結合時の要求の概略を用意します。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2018h-am1-q17",
    "exam": "pm",
    "session": "am1",
    "year": 2018,
    "season": "spring",
    "qNumber": 17,
    "type": "multiple-choice",
    "category": "開発技術",
    "topicTags": [],
    "difficulty": 3,
    "question": "アジャイル開発などで導入されている“ペアプログラミング”の説明はどれか。",
    "choices": {
      "ア": "開発工程の初期段階に要求仕様を確認するために、プログラマと利用者がペアとなり、試作した画面や帳票を見て、相談しながらプログラムの開発を行う。",
      "イ": "効率よく開発するために、2人のプログラマがペアとなり、メインプログラムとサブプログラムを分担して開発を行う。",
      "ウ": "短期間で開発するために、2人のプログラマがペアとなり、交互に作業と休憩を繰り返しながら長時間にわたって連続でプログラムの開発を行う。",
      "エ": "品質の向上や知識の共有を図るために、2人のプログラマがペアとなり、その場で相談したりレビューしたりしながら、一つのプログラムの開発を行う。"
    },
    "answer": "エ",
    "explanation": "ペアプログラミングでは、一人がコードを書き、もう一人が進め方やコードを随時確認します。同じ作業を共有し、役割を入れ替えながら設計や知識を共有できます。",
    "choiceExplanations": {
      "ア": "利用者と試作品を検討するのは要求の確認のための活動です。",
      "イ": "担当を別々のプログラムに分ける分業では、同じコードを相談しながら作る点が欠けています。",
      "ウ": "交代で長く作業することが目的ではなく、二人が同時に一つの作業に関与します。",
      "エ": "一つのプログラムを共同で実装し、その場でレビューを行っています。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2018h-am1-q18",
    "exam": "pm",
    "session": "am1",
    "year": 2018,
    "season": "spring",
    "qNumber": 18,
    "type": "multiple-choice",
    "category": "プロジェクトマネジメント",
    "topicTags": [],
    "difficulty": 3,
    "question": "プロジェクトマネジメントにおけるスコープコントロールの活動はどれか。",
    "choices": {
      "ア": "開発ツールの新機能の教育が不十分と分かったので、開発ツールの教育期間を 2日間延長した。",
      "イ": "要件定義完了時に再見積りをしたところ、当初見積もった開発コストを超過することが判明したので、追加予算を確保した。",
      "ウ": "連携する計画であった外部システムのリリースが延期になったので、この外部システムとの連携に関わる作業は別プロジェクトで実施することにした。",
      "エ": "割り当てたテスト担当者が期待した成果を出せなかったので、経験豊富なテスト担当者と交代した。"
    },
    "answer": "ウ",
    "explanation": "スコープコントロールは、プロジェクトで何を作り、どの作業を行うかという範囲を監視して変更を管理します。外部連携を別案件に移すと、自案件の作業範囲が変わります。",
    "choiceExplanations": {
      "ア": "教育を行う期間の変更で、スケジュールに関係します。",
      "イ": "開発費の超過に対応する予算変更で、コスト管理に関係します。",
      "ウ": "予定していた外部連携を対象から外すため、作業範囲の変更です。",
      "エ": "同じテストの担当者を替える処置で、人的資源の調整です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2018h-am1-q19",
    "exam": "pm",
    "session": "am1",
    "year": 2018,
    "season": "spring",
    "qNumber": 19,
    "type": "multiple-choice",
    "category": "サービスマネジメント",
    "topicTags": [],
    "difficulty": 3,
    "question": "JIS Q 20000-1:2012 (サービスマネジメントシステム要求事項)は,サービスマネジメントシステム(以下,SMS という)及びサービスのあらゆる場面で PDCA 方法論の適用を要求している。SMS の実行 (Do)の説明はどれか。",
    "choices": {
      "ア": "SMS 及びサービスのパフォーマンスを継続的に改善するための処置を実施する。",
      "イ": "SMSを確立し、文書化し、合意する。",
      "ウ": "サービスの設計,移行,提供及び改善のためにSMSを導入し、運用する。",
      "エ": "方針,目的,計画及びサービスの要求事項について, SMS 及びサービスを監視, 測定及びレビューし、それらの結果を報告する。"
    },
    "answer": "ウ",
    "explanation": "SMSはサービスを管理する仕組みです。PDCAのDoでは、計画したSMSを実際に導入し、サービスの設計・移行・提供などの活動に使います。",
    "choiceExplanations": {
      "ア": "改善のための処置はActに当たります。",
      "イ": "SMSを文書化して合意するのは実施前のPlanです。",
      "ウ": "定めた仕組みを稼働させてサービスを提供する活動はDoです。",
      "エ": "実績を測り、要求を満たすか確認して報告するのはCheckです。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2018h-am1-q20",
    "exam": "pm",
    "session": "am1",
    "year": 2018,
    "season": "spring",
    "qNumber": 20,
    "type": "multiple-choice",
    "category": "サービスマネジメント",
    "topicTags": [],
    "difficulty": 3,
    "question": "JIS Q 20000-2:2013 (サービスマネジメントシステムの適用の手引)によれば、構成管理プロセスの活動として、適切なものはどれか。",
    "choices": {
      "ア": "構成品目の総所有費用及び総減価償却費用の計算",
      "イ": "構成品目の特定,管理,記録,追跡,報告及び検証、並びに CMDB での CI 情報の管理",
      "ウ": "正しい場所及び時間での構成品目の配付",
      "エ": "変更管理方針で定義された構成品目に対する変更要求の管理"
    },
    "answer": "イ",
    "explanation": "構成管理では、機器やソフトウェアなどを構成品目として識別し、状態や関係を記録して検証します。CMDBはその情報を管理する基盤です。",
    "choiceExplanations": {
      "ア": "保有に伴う費用や減価償却費の計算は財務・資産管理の視点です。",
      "イ": "構成品目の識別、追跡、検証と、CMDB上の記録の管理が該当します。",
      "ウ": "対象を配付する作業はリリースや展開の活動です。",
      "エ": "対応する変更要求の承認や管理は変更管理の活動です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2018h-am1-q21",
    "exam": "pm",
    "session": "am1",
    "year": 2018,
    "season": "spring",
    "qNumber": 21,
    "type": "multiple-choice",
    "category": "サービスマネジメント",
    "topicTags": [],
    "difficulty": 3,
    "question": "企業において整備したシステム監査規程の最終的な承認者として、最も適切な者は誰か。",
    "choices": {
      "ア": "監査対象システムの利用部門の長",
      "イ": "経営者",
      "ウ": "情報システム部門の長",
      "エ": "被監査部門の長"
    },
    "answer": "イ",
    "explanation": "システム監査規程は部門を越えた監査の権限、責任、実施の枠組みを定めます。監査対象からの独立性を確保するためにも、最終承認は経営者が行います。",
    "choiceExplanations": {
      "ア": "利用部門は監査の対象になり得るため、規程全体を最終承認する立場ではありません。",
      "イ": "組織全体の監査の権限と責任を与えられる経営者が承認します。",
      "ウ": "情報システム部門自身も監査対象になり得ます。",
      "エ": "被監査部門が最終承認すると監査の独立性が損なわれます。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2018h-am1-q22",
    "exam": "pm",
    "session": "am1",
    "year": 2018,
    "season": "spring",
    "qNumber": 22,
    "type": "multiple-choice",
    "category": "サービスマネジメント",
    "topicTags": [],
    "difficulty": 3,
    "question": "マスタファイル管理に関するシステム監査項目のうち、可用性に該当するものはどれか。",
    "choices": {
      "ア": "マスタファイルが置かれているサーバを二重化し,耐障害性の向上を図っていること",
      "イ": "マスタファイルのデータを複数件まとめて検索・加工するための機能が,システムに盛り込まれていること",
      "ウ": "マスタファイルのメンテナンスは、特権アカウントを付与された者だけに許されていること",
      "エ": "マスタファイルへのデータ入力チェック機能が、システムに盛り込まれていること"
    },
    "answer": "ア",
    "explanation": "可用性とは、必要なときに情報やシステムを利用できる性質です。マスタファイルを置くサーバを二重化すると、故障時も代替機でアクセスを継続できます。",
    "choiceExplanations": {
      "ア": "片方のサーバが故障しても、別のサーバで利用を続けられます。",
      "イ": "一括検索や加工は、データ利用時の機能の充実に関するものです。",
      "ウ": "特権アカウントに限定するのは、許可されていない変更を防ぐアクセス制御です。",
      "エ": "入力の妥当性を確認する仕組みはデータの完全性を保ちます。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2018h-am1-q23",
    "exam": "pm",
    "session": "am1",
    "year": 2018,
    "season": "spring",
    "qNumber": 23,
    "type": "multiple-choice",
    "category": "システム戦略",
    "topicTags": [],
    "difficulty": 3,
    "question": "システム管理基準(平成16年)によれば、情報戦略策定段階の成果物はどれか。",
    "choices": {
      "ア": "関連する他の情報システムと役割を分担し、組織体として最大の効果を上げる機能を実現するために、全体最適化計画との整合性を考慮して策定する開発計画",
      "イ": "経営戦略に基づいて組織体全体で整合性及び一貫性を確保した情報化を推進するために、方針及び目標に基づいて策定する全体最適化計画",
      "ウ": "情報システムの運用を円滑に行うために、運用設計及び運用管理ルールに基づき,さらに規模,期間,システム特性を考慮して策定する運用手順",
      "エ": "組織体として一貫し、効率的な開発作業を確実に遂行するために、組織体として標準化された開発方法に基づいて策定する開発手順"
    },
    "answer": "イ",
    "explanation": "出題時のシステム管理基準では、情報戦略策定の段階で経営戦略に沿う全体最適化計画を作り、組織全体の情報化を整合させます。",
    "choiceExplanations": {
      "ア": "全体最適化計画を踏まえた個別システムの開発計画です。",
      "イ": "部門ごとの部分最適を避け、全社の方針に沿って情報化を進める計画です。",
      "ウ": "運用を実施するための具体的な手順です。",
      "エ": "開発作業の標準化に関する手順で、情報戦略の成果物とは異なります。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2018h-am1-q24",
    "exam": "pm",
    "session": "am1",
    "year": 2018,
    "season": "spring",
    "qNumber": 24,
    "type": "multiple-choice",
    "category": "経営戦略",
    "topicTags": [],
    "difficulty": 3,
    "question": "EMS (electronics manufacturing services)の説明として、適切なものはどれか。",
    "choices": {
      "ア": "相手先ブランドで販売する電子機器の設計だけを受託し、製造は相手先で行う。",
      "イ": "外部から調達した電子機器に付加価値を加えて、自社ブランドで販売する。",
      "ウ": "自社ブランドで販売する電子機器のソフトウェア開発だけを外部に委託し,ハードウェアは自社で設計製造する。",
      "エ": "生産設備をもつ企業が、他社からの委託を受けて電子機器を製造する。"
    },
    "answer": "エ",
    "explanation": "EMSは、電子機器メーカーなどから製造を受託するサービスです。受託側が生産設備を用意し、委託元のために製品を製造します。",
    "choiceExplanations": {
      "ア": "設計を引き受けても製造は相手が行う設定です。",
      "イ": "仕入れた製品に付加価値を付けて販売する事業です。",
      "ウ": "ソフトウェアだけを委託し、電子機器自体の製造は自社が行う設定です。",
      "エ": "設備のある事業者が委託を受け、電子機器の製造を担います。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2018h-am1-q25",
    "exam": "pm",
    "session": "am1",
    "year": 2018,
    "season": "spring",
    "qNumber": 25,
    "type": "multiple-choice",
    "category": "システム戦略",
    "topicTags": [],
    "difficulty": 3,
    "question": "情報システムの調達の際に作成される RFI の説明はどれか。",
    "choices": {
      "ア": "調達者から供給者候補に対して、システム化の目的や業務内容などを示し、必要な情報の提供を依頼すること",
      "イ": "調達者から供給者候補に対して、対象システムや調達条件などを示し、提案書の提出を依頼すること",
      "ウ": "調達者から供給者に対して、契約内容で取り決めた内容に関して,変更を要請すること",
      "エ": "調達者から供給者に対して、双方の役割分担などを確認し、契約の締結を要請すること"
    },
    "answer": "ア",
    "explanation": "RFIは情報提供依頼です。調達者が目的や業務内容を示し、候補企業から実現手段や製品情報を集め、後の調達条件作りに役立てます。",
    "choiceExplanations": {
      "ア": "提案条件を固める前に、選択肢となる製品や技術などの情報を求めています。",
      "イ": "具体的な提案を求めるRFPです。",
      "ウ": "既に取り決めた契約条件の変更を求めています。",
      "エ": "役割を確認した上で契約を締結する段階です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2018h-am1-q26",
    "exam": "pm",
    "session": "am1",
    "year": 2018,
    "season": "spring",
    "qNumber": 26,
    "type": "multiple-choice",
    "category": "経営戦略",
    "topicTags": [],
    "difficulty": 3,
    "question": "PPMにおいて、投資用の資金源として位置付けられる事業はどれか。",
    "choices": {
      "ア": "市場成長率が高く,相対的市場占有率が高い事業",
      "イ": "市場成長率が高く,相対的市場占有率が低い事業",
      "ウ": "市場成長率が低く、相対的市場占有率が高い事業",
      "エ": "市場成長率が低く、相対的市場占有率が低い事業"
    },
    "answer": "ウ",
    "explanation": "PPMで「金のなる木」とされる事業は、市場の成長が低くシェアが高い事業です。地位の維持に要する投資を抑えながら収益を得て、他事業の資金を供給できます。",
    "choiceExplanations": {
      "ア": "高成長・高シェアの「花形」は、成長に対応する追加投資を必要としやすい事業です。",
      "イ": "高成長・低シェアの「問題児」はシェア拡大のための投資候補です。",
      "ウ": "低成長・高シェアで、比較的少ない追加投資で資金を生みやすい事業です。",
      "エ": "低成長・低シェアの「負け犬」は資金源としての役割を期待しにくい事業です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2018h-am1-q27",
    "exam": "pm",
    "session": "am1",
    "year": 2018,
    "season": "spring",
    "qNumber": 27,
    "type": "multiple-choice",
    "category": "システム戦略",
    "topicTags": [],
    "difficulty": 3,
    "question": "現在の動向から未来を予測したり、システム分析に使用したりする手法であり, 専門的知識や経験を有する複数の人にアンケート調査を行い、その結果を互いに参照した上で調査を繰り返して、集団としての意見を収束させる手法はどれか。",
    "choices": {
      "ア": "因果関係分析法",
      "イ": "クロスセクション法",
      "ウ": "時系列回帰分析法",
      "エ": "デルファイ法"
    },
    "answer": "エ",
    "explanation": "デルファイ法では、専門家への回答集計を各回答者に返し、それを踏まえて回答をやり直してもらう手順を繰り返し、見解の収束を図ります。",
    "choiceExplanations": {
      "ア": "要因と結果の関係を分析することが中心で、意見を反復集約する手順ではありません。",
      "イ": "同じ時点に観察した複数の対象を比較する分析です。",
      "ウ": "過去からの時系列データを回帰式に当てはめて予測する手法です。",
      "エ": "集計結果を見ながら複数回回答することで、専門家の見解を絞り込みます。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2018h-am1-q28",
    "exam": "pm",
    "session": "am1",
    "year": 2018,
    "season": "spring",
    "qNumber": 28,
    "type": "multiple-choice",
    "category": "経営戦略",
    "topicTags": [],
    "difficulty": 3,
    "isCalculation": true,
    "question": "図は、製品 A の構成部品を示し、括弧内の数字は上位の製品・部品1個当たりの所要数量である。この製品 Aを10個生産する場合,部品 Cは、少なくとも何個発注する必要があるか。ここで、現在の部品Bの在庫は0個,部品Cの在庫は5個である。",
    "choices": {
      "ア": "15",
      "イ": "20",
      "ウ": "25",
      "エ": "30"
    },
    "answer": "ウ",
    "explanation": "A1個にCを直接1個使い、A1個に必要なB2個にもCを1個ずつ使います。A10個でCは合計30個必要なので、在庫5個を差し引き25個を発注します。",
    "choiceExplanations": {
      "ア": "15個は、Bに使う20個分だけから在庫を引いた値です。Aに直接組み込む10個が欠けています。",
      "イ": "20個はBの製造に必要なCの数です。直接分を加え、Cの在庫を引く必要があります。",
      "ウ": "直接10個とB経由の20個を合計し、在庫の5個を使うと25個不足します。",
      "エ": "30個は必要総数で、発注時は手元の在庫を差し引けます。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-20261119/sc-2018h-am1-q28.png"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2018h-am1-q29",
    "exam": "pm",
    "session": "am1",
    "year": 2018,
    "season": "spring",
    "qNumber": 29,
    "type": "multiple-choice",
    "category": "企業と法務",
    "topicTags": [],
    "difficulty": 3,
    "isCalculation": true,
    "question": "取得原価30万円のPCを2年間使用した後、廃棄処分し、廃棄費用2万円を現金で支払った。このときの固定資産の除却損は廃棄費用も含めて何万円か。ここで, 耐用年数は4年,減価償却方法は定額法,定額法の償却率は0.250,残存価額は0円とする。",
    "choices": {
      "ア": "9.5",
      "イ": "13.0",
      "ウ": "15.0",
      "エ": "17.0"
    },
    "answer": "エ",
    "explanation": "定額法の償却費は年30×0.250＝7.5万円です。2年後の帳簿価額は15万円で、その資産を廃棄するために支払った2万円も含めるので計17万円です。",
    "choiceExplanations": {
      "ア": "年の償却費7.5万円と廃棄費用2万円の合計で、廃棄時の帳簿価額を使っていません。",
      "イ": "15万円から2万円を引くのではなく、廃棄に要した支出を損失へ加えます。",
      "ウ": "15万円は廃棄時の帳簿価額だけで、廃棄費用が未計上です。",
      "エ": "廃棄時に消える帳簿価額15万円と、実際に支払う2万円を合計した値です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2018h-am1-q30",
    "exam": "pm",
    "session": "am1",
    "year": 2018,
    "season": "spring",
    "qNumber": 30,
    "type": "multiple-choice",
    "category": "企業と法務",
    "topicTags": [],
    "difficulty": 3,
    "question": "企業の Web サイトに接続して Web ページを改ざんし、システムの使用目的に反する動作をさせて業務を妨害する行為を処罰の対象とする法律はどれか。",
    "choices": {
      "ア": "刑法",
      "イ": "特定商取引法",
      "ウ": "不正競争防止法",
      "エ": "プロバイダ責任制限法"
    },
    "answer": "ア",
    "explanation": "設問が問うのは電子計算機を本来の使用目的に反して動作させ、業務を妨害する行為の処罰根拠です。出題時の刑法には電子計算機損壊等業務妨害罪の規定があります。",
    "choiceExplanations": {
      "ア": "電子計算機損壊等業務妨害罪を定めている法律です。",
      "イ": "通信販売や訪問販売などの取引の適正化に関する法律です。",
      "ウ": "営業秘密の侵害や他社商品との混同などの不正競争を扱う法律です。",
      "エ": "出題時の同法は、情報流通による権利侵害に関する事業者の責任や発信者情報開示を扱います。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  }
];
