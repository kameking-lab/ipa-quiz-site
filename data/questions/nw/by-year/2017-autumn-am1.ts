// IPA公式問題冊子・解答例（2017年度秋期 高度試験共通 午前I）
import type { Question } from "@/lib/questions/types";

export const NW_QUESTIONS_2017_AUTUMN_AM1: Question[] = [
  {
    "id": "nw-2017a-am1-q1",
    "exam": "nw",
    "session": "am1",
    "year": 2017,
    "season": "autumn",
    "qNumber": 1,
    "type": "multiple-choice",
    "category": "基礎理論",
    "topicTags": [
      "相関係数"
    ],
    "difficulty": 3,
    "question": "相関係数に関する記述のうち、適切なものはどれか。",
    "choices": {
      "ア": "全ての標本点が正の傾きをもつ直線上にあるときは、相関係数が+1になる。",
      "イ": "変量間の関係が線形のときは、相関係数が0になる。",
      "ウ": "変量間の関係が非線形のときは、相関係数が負になる。",
      "エ": "無相関のときは、相関係数が-1になる。"
    },
    "answer": "ア",
    "explanation": "相関係数は2つの変数の線形関係の強さと方向を示す指標です。全ての標本点が正の傾きを持つ直線上に完全に並んでいる場合、両変数間には完全な正の線形関係があり、相関係数は最大値の+1となります。",
    "choiceExplanations": {
      "ア": "正しいです。全ての点が右上がりの直線上にあるなら完全な正の相関で、相関係数は＋１になります。",
      "イ": "誤りです。直線的な関係があるときは一般に０とはならず、０は直線的な関連が認められない場合の値です。",
      "ウ": "誤りです。非線形というだけで負にはならず、負の係数は一方の増加に伴い他方が減る直線的傾向を表します。",
      "エ": "誤りです。－１は完全な負の相関であり、無相関を表す値は０なので、定義を取り違えています。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2017a-am1-q2",
    "exam": "nw",
    "session": "am1",
    "year": 2017,
    "season": "autumn",
    "qNumber": 2,
    "type": "multiple-choice",
    "category": "基礎理論",
    "topicTags": [
      "可変長符号"
    ],
    "difficulty": 3,
    "question": "四つのアルファベット a～dから成るテキストがあり、各アルファベットは2ビットの固定長 2 進符号で符号化されている。このテキストにおける各アルファベットの出現確率を調べたところ、表のとおりであった。各アルファベットの符号を表のような可変長 2 進符号に変換する場合,符号化されたテキストの、変換前に対する変換後のビット列の長さの比は、およそ幾つか。\n\nアルファベット | a  | b  | c   | d\n--------------|----|----|-----|----\n出現確率(%)   | 40 | 30 | 20  | 10\n可変長2進符号 | 0  | 10 | 110 | 111",
    "choices": {
      "ア": "0.75",
      "イ": "0.85",
      "ウ": "0.90",
      "エ": "0.95"
    },
    "answer": "エ",
    "explanation": "正答はエの0.95です。変換前はa〜dの全てが2ビットなので、一文字当たりの平均長も2ビットです。変換後の符号長はaが1、bが2、cとdが3ビットで、出現確率を掛けた平均は0.4×1+0.3×2+0.2×3+0.1×3=1.9ビットになります。問われているのは変換前に対する変換後の長さなので、1.9÷2=0.95です。例えば100文字なら200ビットから190ビットになる計算です。四種類の符号長を単純平均せず、出現しやすさで重み付けし、圧縮で減った割合0.05と取り違えないようにします。",
    "choiceExplanations": {
      "ア": "誤りです。比率０．７５なら平均１．５ビットですが、表の確率で計算した平均は１．９ビットになります。",
      "イ": "誤りです。比率０．８５は平均１．７ビットに相当し、ｃとｄが合わせて３０％ある表の重みと合いません。",
      "ウ": "誤りです。比率０．９０なら平均１．８ビットですが、０．４＋０．６＋０．６＋０．３＝１．９です。",
      "エ": "正しいです。平均は０．４×１＋０．３×２＋０．２×３＋０．１×３＝１．９で、２で割ると０．９５です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "isCalculation": true
  },
  {
    "id": "nw-2017a-am1-q3",
    "exam": "nw",
    "session": "am1",
    "year": 2017,
    "season": "autumn",
    "qNumber": 3,
    "type": "multiple-choice",
    "category": "基礎理論",
    "topicTags": [
      "再帰"
    ],
    "difficulty": 3,
    "question": "fact (n)は、非負の整数nに対してnの階乗を返す。fact (n) の再帰的な定義はどれか。",
    "choices": {
      "ア": "if n=0 then return 0 else return n× fact (n-1)",
      "イ": "if n=0 then return 0 else return n× fact (n+1)",
      "ウ": "if n=0 then return 1 else return n× fact (n-1)",
      "エ": "if n=0 then return 1 else return n× fact (n+1)"
    },
    "answer": "ウ",
    "explanation": "正答はウです。階乗は0!=1、nが正ならn!=n×(n−1)!という関係で定義できます。そのためn=0では1を返し、それ以外はn×fact(n−1)を返します。例えばfact(3)は3×fact(2)、更に3×2×fact(1)、最後に3×2×1×fact(0)=6となります。アは終了時に0を返すため、掛け算の結果が0になります。イとエは引数をn+1に増やすので、正のnから終了条件の0へ到達しません。再帰では正しい基本値と、終了条件へ近づく引数の変化の両方を確認します。",
    "choiceExplanations": {
      "ア": "誤りです。終了条件の戻り値を０にすると、最後に全ての積が０になり、正のｎの階乗を返せません。階乗の再帰定義では、０の階乗を１とし、正のｎではｎ×（ｎ－１）の階乗へ分解します。",
      "イ": "誤りです。０の戻り値が誤りであり、さらにｎを増やす再帰では正の入力から０の終了条件へ到達しません。階乗の再帰定義では、０の階乗を１とし、正のｎではｎ×（ｎ－１）の階乗へ分解します。",
      "ウ": "正しいです。０なら１を返し、それ以外では引数を１ずつ減らすので、有限回で正しい階乗を計算できます。階乗の再帰定義では、０の階乗を１とし、正のｎではｎ×（ｎ－１）の階乗へ分解します。",
      "エ": "nが0なら1を返す点は正しいです。正のnからは引数を1ずつ増やすので、n＝0に到達できず計算が終わりません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2017a-am1-q4",
    "exam": "nw",
    "session": "am1",
    "year": 2017,
    "season": "autumn",
    "qNumber": 4,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [
      "命令キャッシュ"
    ],
    "difficulty": 3,
    "question": "容量がa Mバイトでアクセス時間がxナノ秒の命令キャッシュと、容量がb Mバイトでアクセス時間がy ナノ秒の主記憶をもつシステムにおいて, CPUからみた、主記憶と命令キャッシュとを合わせた平均アクセス時間を表す式はどれか。ここで、読み込みたい命令コードがキャッシュに存在しない確率をrとし、キャッシュ管理に関するオーバヘッドは無視できるものとする。",
    "choices": {
      "ア": "(1-r)・a / (a+b)・x + r・b / (a+b)・y",
      "イ": "(1-r)・x+r・y",
      "ウ": "r・a / (a+b)・x + (1-r)・b / (a+b)・y",
      "エ": "r・x+(1-r)・y"
    },
    "answer": "イ",
    "explanation": "正答はイです。rは命令がキャッシュに存在しない確率なので、主記憶を使う確率がr、キャッシュで読み出せる確率が1−rです。本問のオーバヘッドを無視するモデルでは、キャッシュアクセス時間xと主記憶アクセス時間yをその確率で加重平均し、(1−r)x+ryとなります。容量a、bは示されていますが、既にミス率rが与えられているので容量比を重ねて掛ける必要はありません。r=0なら常にヒットしてx、r=1なら常にミスしてyとなることも確認できます。エはヒット率とミス率の対応が逆です。",
    "choiceExplanations": {
      "ア": "誤りです。容量比はヒット率やミス率そのものではなく、既に与えられた確率に容量の比率を掛ける根拠はありません。ヒットの確率は１－ｒ、ミスの確率はｒです。",
      "イ": "正しいです。ヒット時の時間ｘに１－ｒ、ミス時の時間ｙにｒを掛けて足した、設問の平均アクセス時間の式です。ヒットの確率は１－ｒ、ミスの確率はｒです。",
      "ウ": "誤りです。ヒットとミスの確率が逆であり、さらに容量比による重みを掛けているため、与えられた確率の平均になりません。ヒットの確率は１－ｒ、ミスの確率はｒです。",
      "エ": "誤りです。ｒはキャッシュにない確率なので、短いキャッシュの時間ｘにｒを掛けるとヒットとミスが逆になります。ヒットの確率は１－ｒ、ミスの確率はｒです。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "isCalculation": true
  },
  {
    "id": "nw-2017a-am1-q5",
    "exam": "nw",
    "session": "am1",
    "year": 2017,
    "season": "autumn",
    "qNumber": 5,
    "type": "multiple-choice",
    "category": "サービスマネジメント",
    "topicTags": [
      "MTTR"
    ],
    "difficulty": 3,
    "question": "MTBFを長くするよりも、MTTRを短くするのに役立つものはどれか。",
    "choices": {
      "ア": "エラーログ取得機能",
      "イ": "記憶装置のビット誤り訂正機能",
      "ウ": "命令再試行機能",
      "エ": "予防保守"
    },
    "answer": "ア",
    "explanation": "正答はアです。MTBFは平均故障間隔で、正常に稼働する時間の長さを表し、MTTRは故障後の平均修復時間です。エラーログがあれば、故障時の状況や原因、影響範囲を調査しやすくなり、修理や復旧作業に要する時間を短縮できます。したがってMTTRの改善に直接役立ちます。ビット誤り訂正や命令再試行は、一時的な誤りを回復してシステムの故障へ発展することを抑えます。予防保守も故障の発生を減らす方向の対策です。故障しにくくする対策か、故障してから直すまでを速める対策かで区別します。",
    "choiceExplanations": {
      "ア": "正しいです。エラーログがあれば障害時の状況や原因を調べやすくなり、修復に要する平均時間を短くできます。",
      "イ": "誤りです。ビット誤りの訂正は誤りが故障につながることを防ぎ、主に故障間隔や耐障害性の改善に役立ちます。",
      "ウ": "誤りです。命令の再試行は一時的な異常を回復して故障を回避する働きで、故障後の原因調査を早める機能ではありません。",
      "エ": "誤りです。予防保守は故障が起こる前に点検や交換を行うため、主として故障の発生を抑える対策です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2017a-am1-q6",
    "exam": "nw",
    "session": "am1",
    "year": 2017,
    "season": "autumn",
    "qNumber": 6,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [
      "プリエンプション"
    ],
    "difficulty": 3,
    "question": "リアルタイム OS において,実行中のタスクがプリエンプションによって遷移する状態はどれか。",
    "choices": {
      "ア": "休止状態",
      "イ": "実行可能状態",
      "ウ": "終了状態",
      "エ": "待ち状態"
    },
    "answer": "イ",
    "explanation": "正答はイの実行可能状態です。プリエンプションは、より優先度の高いタスクの実行などのために、OSが実行中のタスクからCPUの使用権を取り上げることです。取り上げられたタスクは処理を続ける準備ができているので、CPUの再割当てを待つ実行可能状態に移ります。待ち状態は入出力の完了やイベントの発生など、CPU以外の条件が満たされるのを待つ状態であり異なります。また、処理が完了したわけでも休止させたわけでもありません。CPUさえ割り当てられれば再開できる点を押さえます。",
    "choiceExplanations": {
      "ア": "誤りです。休止状態は起動されていない状態などであり、ＣＰＵを一時的に失った実行中タスクの遷移先ではありません。",
      "イ": "正しいです。タスクは実行する条件を満たしたままなので、ＣＰＵの再割当てを待つ実行可能状態になります。",
      "ウ": "誤りです。プリエンプションは処理の完了や強制終了ではなく、後で続きから実行するため終了状態にはなりません。",
      "エ": "誤りです。待ち状態は入出力完了などのイベントを待つ状態であり、単にＣＰＵを取り上げられた状態とは異なります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2017a-am1-q7",
    "exam": "nw",
    "session": "am1",
    "year": 2017,
    "season": "autumn",
    "qNumber": 7,
    "type": "multiple-choice",
    "category": "基礎理論",
    "topicTags": [
      "論理回路"
    ],
    "difficulty": 3,
    "question": "入力G＝0のときはX＝A、Y＝Bを出力し、G＝1のときはX＝¬A、Y＝¬Bを出力する回路はどれか。ここで、¬は否定を表す。",
    "choices": {
      "ア": "X＝A AND G、Y＝NOT(B AND G)",
      "イ": "X＝A OR G、Y＝B OR G",
      "ウ": "X＝A XOR G、Y＝B XOR G",
      "エ": "X＝A AND G、Y＝B AND NOT G"
    },
    "answer": "ウ",
    "explanation": "正答はウです。排他的論理和XORは、入力の一方が0なら他方をそのまま出力し、一方が1なら他方を反転して出力します。したがってX=A XOR G、Y=B XOR Gとすれば、G=0でX=A、Y=B、G=1でX=~A、Y=~Bとなります。アはG=0でX=0、Y=1に固定され、イはG=1で両出力が1に固定されます。エもG=0でXが0、G=1でYが0になるので条件を満たしません。原図のウは上下ともXORであり、制御入力Gを二つのゲートに共通で与えています。",
    "choiceExplanations": {
      "ア": "誤りです。Ｇ＝０でＸが常に０、Ｙが常に１となるため、ＡとＢをそのまま出す条件を満たしません。",
      "イ": "誤りです。Ｇ＝１だと出力がどちらも１に固定されるので、ＡとＢそれぞれの反転値を出すことができません。",
      "ウ": "正しいです。ＸＯＲは０との演算では元の値、１との演算では反転値になるので、制御入力による切替えを実現します。",
      "エ": "誤りです。Ｇ＝０でＸが０に固定され、Ｇ＝１でＹが０に固定されるので、二つの出力の条件に合いません。"
    },
    "explanationCoverage": "full",
    "hasImage": true,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "imageUrls": [
      "/questions/ipa-audit-20260913/sc-2017a-am1-q7.png"
    ],
    "imageAltTexts": [
      "回路の選択肢。アはAND（A、G）をX、NAND（B、G）をY。イはOR（A、G）をX、OR（B、G）をY。ウはXOR（A、G）をX、XOR（B、G）をY。エはAND（A、G）をX、AND（B、反転したG）をY。"
    ]
  },
  {
    "id": "nw-2017a-am1-q8",
    "exam": "nw",
    "session": "am1",
    "year": 2017,
    "season": "autumn",
    "qNumber": 8,
    "type": "multiple-choice",
    "category": "企業と法務",
    "topicTags": [
      "アクセシビリティ"
    ],
    "difficulty": 3,
    "question": "アクセシビリティ設計に関する規格である JIS X 8341-1:2010(高齢者・障害者等配慮設計指針-情報通信における機器、ソフトウェア及びサービス-第1部:共通指針)を適用する目的のうち、適切なものはどれか。",
    "choices": {
      "ア": "全ての個人に対して,等しい水準のアクセシビリティを達成できるようにする。",
      "イ": "多様な人々に対して、利用の状況を理解しながら、多くの個人のアクセシビリティ水準を改善できるようにする。",
      "ウ": "人間工学に関する規格が要求する水準よりも高いアクセシビリティを、多くの人々に提供できるようにする。",
      "エ": "平均的能力をもった人々に対して、標準的なアクセシビリティが達成できるようにする。"
    },
    "answer": "イ",
    "explanation": "JIS X 8341-1は、高齢者・障害者を含む多様な人々が情報通信機器、ソフトウェア、サービスを利用できるように、アクセシビリティの確保を目指す規格です。その目的は、個々の利用状況を理解し、可能な限り多くの人が利用できるようアクセシビリティ水準を改善することにあります。",
    "choiceExplanations": {
      "ア": "誤りです。個人の能力や利用状況は異なり、全員の水準を同一にすることを一律に保証する規格ではありません。",
      "イ": "正しいです。多様な利用者と利用状況を理解した上で、利用できる人を広げアクセシビリティを改善する目的に対応します。",
      "ウ": "誤りです。他の人間工学規格より高い水準であることの比較や保証を目的とするものではありません。",
      "エ": "誤りです。平均的能力の人だけを対象にせず、高齢者や障害のある人を含む多様な人への配慮が必要です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2017a-am1-q9",
    "exam": "nw",
    "session": "am1",
    "year": 2017,
    "season": "autumn",
    "qNumber": 9,
    "type": "multiple-choice",
    "category": "データベース",
    "topicTags": [
      "射影"
    ],
    "difficulty": 3,
    "question": "関係 R(ID, A, B, C) のA, Cへの射影の結果と SQL 文で求めた結果が同じになるように、aに入れるべき字句はどれか。ここで、関係Rを表Tで実現し、表Tに各行を格納したものを次に示す。\n\nT\nID | A  | B  | C\n---|----|----|----\n001| a1 | b1 | c1\n002| a1 | b1 | c2\n003| a1 | b2 | c1\n004| a2 | b1 | c2\n005| a2 | b2 | c2\n\n[SQL文]\nSELECT a A, C FROM T",
    "choices": {
      "ア": "ALL",
      "イ": "DISTINCT",
      "ウ": "ORDER BY",
      "エ": "REFERENCES"
    },
    "answer": "イ",
    "explanation": "正答はイです。関係代数の射影は、指定した属性を取り出し、同じ組の重複を除いた関係を作ります。表からA、Cだけを取り出すと、(a1,c1)がID001と003に、(a2,c2)が004と005に重複します。DISTINCTを指定するとこれらが一つずつになり、(a1,c1)、(a1,c2)、(a2,c2)の三行が得られます。ALLや通常のSELECTでは重複が残ります。ORDER BYは並べ替え、REFERENCESは参照制約に使う語で、射影の重複排除には該当しません。",
    "choiceExplanations": {
      "ア": "誤りです。ＡＬＬでは同じＡ、Ｃの組を持つ複数行が残り、重複を除く関係代数の射影と一致しません。関係代数の射影は指定列を取り出して重複を除きます。",
      "イ": "正しいです。ＤＩＳＴＩＮＣＴを指定すれば、ＡとＣの値の組が同じ行を一つにまとめ、射影と同じ結果になります。関係代数の射影は指定列を取り出して重複を除きます。",
      "ウ": "誤りです。ＯＲＤＥＲ　ＢＹは行の並び順を指定する句であり、選択列の前に置いて重複を除く字句ではありません。関係代数の射影は指定列を取り出して重複を除きます。",
      "エ": "誤りです。ＲＥＦＥＲＥＮＣＥＳは参照先を定義する際の字句で、ＳＥＬＥＣＴの結果から重複を除くものではありません。関係代数の射影は指定列を取り出して重複を除きます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2017a-am1-q10",
    "exam": "nw",
    "session": "am1",
    "year": 2017,
    "season": "autumn",
    "qNumber": 10,
    "type": "multiple-choice",
    "category": "経営戦略",
    "topicTags": [
      "データマイニング"
    ],
    "difficulty": 3,
    "question": "データマイニングの説明として、最も適切なものはどれか。",
    "choices": {
      "ア": "基幹業務のデータベースとは別に作成され、更新処理をしない集計データの分析を主目的とする。",
      "イ": "個人別データ,部門別データ,サマリデータなど、分析の目的別に切り出され,カスタマイズされたデータを分析する。",
      "ウ": "スライシング、ダイシング,ドリルダウンなどのインタラクティブな操作によって多次元分析を行い、意思決定を支援する。",
      "エ": "ニューラルネットワークや統計解析などの手法を使って、大量に蓄積されているデータから、特徴あるパターンを探し出す。"
    },
    "answer": "エ",
    "explanation": "データマイニングは、統計学や機械学習などの手法を用いて、大量に蓄積されたデータの中から隠れたパターンや相関関係、傾向などを自動的に発見する技術やプロセスです。したがって、ニューラルネットワークや統計解析などの手法を使って特徴あるパターンを探し出すエが最も適切です。",
    "choiceExplanations": {
      "ア": "誤りです。業務用とは別に分析用データを蓄えるデータウェアハウスの説明で、パターンを発見する分析手法とは異なります。",
      "イ": "誤りです。用途や部門ごとに分析用データを切り出すデータマートに関する説明で、未知の規則を探す処理ではありません。",
      "ウ": "誤りです。多次元データを対話的に切り替えて見るＯＬＡＰの説明で、統計などで未知の規則を発見する手法とは違います。",
      "エ": "正しいです。統計解析やニューラルネットワークなどによって、単純な検索では見えにくい特徴的なパターンを発見します。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2017a-am1-q11",
    "exam": "nw",
    "session": "am1",
    "year": 2017,
    "season": "autumn",
    "qNumber": 11,
    "type": "multiple-choice",
    "category": "ネットワーク",
    "topicTags": [
      "CSMA/CD"
    ],
    "difficulty": 3,
    "question": "CSMA/CD方式に関する記述のうち、適切なものはどれか。",
    "choices": {
      "ア": "衝突発生時の再送動作によって、衝突の頻度が増すとスループットが下がる。",
      "イ": "送信要求が発生したステーションは、共通伝送路の搬送波を検出してからデータを送信するので、データ送出後の衝突は発生しない。",
      "ウ": "ハブによって複数のステーションが分岐接続されている構成では、衝突の検出ができないので、この方式は使用できない。",
      "エ": "フレームとしては任意長のビットが直列に送出されるので、フレーム長がオクテットの整数倍である必要はない。"
    },
    "answer": "ア",
    "explanation": "CSMA/CD方式では、衝突が発生した場合に送信を中断し再送を行います。衝突の頻度が増加すると再送処理のオーバーヘッドが増え、実質的なデータ転送量が減少するため、ネットワーク全体のスループットは低下します。",
    "choiceExplanations": {
      "ア": "正しいです。衝突が増えると再送や待機に時間を使うため、有効なデータを転送できる割合が下がります。",
      "イ": "誤りです。送信前の搬送波確認だけでは伝搬遅延中の同時送信を排除できず、送信開始後にも衝突は起こります。",
      "ウ": "誤りです。リピータハブで共有する構成でも衝突を検出でき、そのような共有伝送路で使われる方式です。",
      "エ": "誤りです。イーサネットのフレームはオクテット単位で構成され、任意のビット数でよいという説明は誤りです。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2017a-am1-q12",
    "exam": "nw",
    "session": "am1",
    "year": 2017,
    "season": "autumn",
    "qNumber": 12,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [
      "ドライブバイダウンロード攻撃"
    ],
    "difficulty": 3,
    "question": "ドライブバイダウンロード攻撃の説明はどれか。",
    "choices": {
      "ア": "PCにUSB メモリが接続されたとき, USB メモリに保存されているプログラムを自動的に実行する機能を用いてマルウェアを実行し,PC をマルウェアに感染させる。",
      "イ": "PC に格納されているファイルを勝手に暗号化して、復号することと引換えに金銭を要求する。",
      "ウ": "不正にアクセスする目的で、建物の外部に漏れた無線LANの電波を傍受して、セキュリティの設定が脆弱な無線LANのアクセスポイントを見つけ出す。",
      "エ": "利用者が Web サイトを閲覧したとき、利用者に気付かれないように、利用者のPCに不正プログラムを転送させる。"
    },
    "answer": "エ",
    "explanation": "正答はエです。ドライブバイダウンロードは、利用者がWebサイトを閲覧した際に、意図的なダウンロード操作をしていないのに不正プログラムを取得させる攻撃です。改ざんされたページなどを経由し、ブラウザ等の脆弱性を悪用して感染させる場合があります。アはUSBメモリなどの自動実行機能を利用する感染、イは暗号化したファイルの復号と引換えに金銭を要求するランサムウェア、ウは脆弱な無線LANを探す行為です。Web閲覧をきっかけに利用者に気付かれずプログラムを転送するという侵入経路に注目します。",
    "choiceExplanations": {
      "ア": "誤りです。ＵＳＢ接続時の自動実行を悪用する感染であり、Ｗｅｂサイトの閲覧に伴うダウンロードとは異なります。",
      "イ": "誤りです。ファイルを暗号化し金銭を要求するのはランサムウェアの動作で、閲覧時の感染手口そのものではありません。",
      "ウ": "誤りです。弱い無線ＬＡＮを探す行為に関する説明であり、閲覧したサイトから不正プログラムを送り込む攻撃ではありません。",
      "エ": "正しいです。サイトの閲覧に伴って脆弱性などを悪用し、利用者の意識しないまま端末へ不正プログラムを転送します。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2017a-am1-q13",
    "exam": "nw",
    "session": "am1",
    "year": 2017,
    "season": "autumn",
    "qNumber": 13,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [
      "暗号方式"
    ],
    "difficulty": 3,
    "question": "暗号方式に関する記述のうち、適切なものはどれか。",
    "choices": {
      "ア": "AES は公開鍵暗号方式,RSA は共通鍵暗号方式の一種である。",
      "イ": "共通鍵暗号方式では,暗号化及び復号に同一の鍵を使用する。",
      "ウ": "公開鍵暗号方式を通信内容の秘匿に使用する場合は、暗号化に使用する鍵を秘密にして、復号に使用する鍵を公開する。",
      "エ": "ディジタル署名に公開鍵暗号方式が使用されることはなく、共通鍵暗号方式が使用される。"
    },
    "answer": "イ",
    "explanation": "AESなどの共通鍵暗号では、送信者が暗号化に使った鍵と同じ鍵で受信者が復号します。この鍵を第三者が入手すると、その人も暗号文を読めるので、通信する当事者だけで安全に共有します。これに対し、RSAで通信内容を秘匿するときは、受信者の公開鍵で暗号化し、受信者の秘密鍵で復号します。",
    "choiceExplanations": {
      "ア": "誤りです。ＡＥＳは共通鍵暗号、ＲＳＡは公開鍵暗号なので、二つのアルゴリズムの分類が逆です。",
      "イ": "正しいです。送信者と受信者が同じ秘密鍵を共有し、その鍵を暗号化と復号の両方に用いるのが共通鍵方式です。",
      "ウ": "誤りです。通信内容の秘匿では受信者の公開鍵で暗号化し、秘密鍵で復号するため、鍵の公開と秘匿が逆です。",
      "エ": "誤りです。ディジタル署名には公開鍵技術を使い、秘密鍵で署名し公開鍵で検証するので、使用されないという説明は誤りです。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2017a-am1-q14",
    "exam": "nw",
    "session": "am1",
    "year": 2017,
    "season": "autumn",
    "qNumber": 14,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [
      "J-CRAT"
    ],
    "difficulty": 3,
    "question": "サイバーレスキュー隊(J-CRAT)の役割はどれか。",
    "choices": {
      "ア": "外部からのサイバー攻撃などの情報セキュリティ問題に対して、政府横断的な情報収集や監視機能を整備し、政府機関の緊急対応能力強化を図る。",
      "イ": "重要インフラに関わる業界などを中心とした参加組織と秘密保持契約を締結し、その契約の下に提供された標的型サイバー攻撃の情報を分析及び加工することによって、参加組織間で情報共有する。",
      "ウ": "セキュリティオペレーション技術向上,オペレータ人材育成,及びサイバーセキュリティに関係する組織・団体間の連携を推進することによって、セキュリティオペレーションサービスの普及とサービスレベルの向上を促す。",
      "エ": "標的型サイバー攻撃を受けた組織や個人から提供された情報を分析し、社会や産業に重大な被害を及ぼしかねない標的型サイバー攻撃の把握,被害の分析,対策の早期着手の支援を行う。"
    },
    "answer": "エ",
    "explanation": "正答はエです。J-CRATは、標的型サイバー攻撃について被害を受けた側から得た情報を分析し、被害の把握や対策への早期着手を支援する役割を担います。社会や産業に重大な影響を与え得る被害への対応支援が、この設問での識別点です。アは政府機関を横断した監視と対応能力の強化、イは秘密保持契約を結んだ参加組織間の攻撃情報共有、ウはセキュリティオペレーション技術・人材・サービスの向上を目的とする活動です。同じセキュリティ分野でも、個別被害の分析と対応支援という目的を区別します。",
    "choiceExplanations": {
      "ア": "誤りです。政府機関を横断した監視や緊急対応能力の強化に関する活動で、被害組織へのレスキュー支援とは異なります。",
      "イ": "誤りです。秘密保持の枠組みで参加組織間に攻撃情報を共有するＪ－ＣＳＩＰの活動に関する説明です。",
      "ウ": "誤りです。セキュリティ運用の技術や人材、サービス水準を高める活動の説明で、標的型攻撃の被害対応支援とは違います。",
      "エ": "正しいです。標的型攻撃の情報を分析し、深刻な被害や連鎖のおそれのある組織に調査、分析、対策着手の支援を行います。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2017a-am1-q15",
    "exam": "nw",
    "session": "am1",
    "year": 2017,
    "season": "autumn",
    "qNumber": 15,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [
      "WAF"
    ],
    "difficulty": 3,
    "question": "WAFの説明はどれか。",
    "choices": {
      "ア": "Webアプリケーションへの攻撃を監視し阻止する。",
      "イ": "Webブラウザの通信内容を改ざんする攻撃をPC内で監視し検出する。",
      "ウ": "サーバのOSへの不正なログインを監視する。",
      "エ": "ファイルのマルウェア感染を監視し検出する。"
    },
    "answer": "ア",
    "explanation": "正答はアです。WAFはWeb Application Firewallの略で、Webアプリケーションとの通信内容を検査し、SQLインジェクションなどの攻撃に当たる要求を検知・遮断します。IPアドレスやポートだけでなく、HTTPのパラメータなどアプリケーション層の内容を扱う点が特徴です。イのPC内のブラウザへの攻撃監視、ウのOSへの不正ログイン監視、エのファイルのマルウェア検査は主たる役割ではありません。WAFの導入だけで全ての脆弱性がなくなるわけではなく、アプリケーション自体の修正も必要です。",
    "choiceExplanations": {
      "ア": "正しいです。WAFはWebアプリケーションへの通信を調べ、不正な要求を検知・遮断します。SQLインジェクションなど、アプリケーション層の攻撃に備える対策です。",
      "イ": "誤りです。PC内でブラウザ通信の改ざんを監視するのは端末側の保護対策です。WAFはWebサーバ側への要求を調べ、Webアプリケーションを守ります。",
      "ウ": "誤りです。OSの不正ログイン監視はホストの認証ログ監視などの役割です。WAFが主に検査するのは、Webアプリケーションに送られるHTTPなどの通信です。",
      "エ": "誤りです。ファイルへのマルウェア感染を検知するのはウイルス対策ソフトなどの役割です。WAFの主な対象はファイル全般ではなくWebへの攻撃通信です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2017a-am1-q16",
    "exam": "nw",
    "session": "am1",
    "year": 2017,
    "season": "autumn",
    "qNumber": 16,
    "type": "multiple-choice",
    "category": "開発技術",
    "topicTags": [
      "モジュール強度"
    ],
    "difficulty": 3,
    "question": "モジュール設計に関する記述のうち、モジュール強度(結束性)が最も強いものはどれか。",
    "choices": {
      "ア": "ある木構造データを扱う機能をこのデータとともに一つにまとめ、木構造データをモジュールの外から見えないようにした。",
      "イ": "複数の機能のそれぞれに必要な初期設定の操作が、ある時点で一括して実行できるので、一つのモジュールにまとめた。",
      "ウ": "二つの機能 A, Bのコードは重複する部分が多いので、A,Bを一つのモジュールにまとめ、A,Bの機能を使い分けるための引数を設けた。",
      "エ": "二つの機能 A, Bは必ず A, B の順番に実行され、しかも A で計算した結果をBで使うことがあるので、一つのモジュールにまとめた。"
    },
    "answer": "ア",
    "explanation": "モジュール強度（結束性）が最も強いのは、モジュールが単一の明確な機能を持つ場合や、データとそれに関連する操作をカプセル化している場合です。アの記述は、木構造データとその操作を一体化し外部から隠蔽する「情報的凝集」に該当し、最も結束性が高いとされます。",
    "choiceExplanations": {
      "ア": "正しいです。同じ木構造とその操作をカプセル化し、外部に内部構造を隠す情報的なまとまりとなっています。",
      "イ": "誤りです。初期化という同じ実行時点を理由に異なる機能をまとめた時間的強度で、機能上のまとまりは弱くなります。",
      "ウ": "誤りです。引数で異なる機能を選ぶ論理的強度であり、コードの共通性だけでは単一目的の強いまとまりになりません。",
      "エ": "誤りです。実行順や中間結果の受渡しで結ぶ逐次的なまとまりで、同じデータと操作を隠蔽するアより強くはありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2017a-am1-q17",
    "exam": "nw",
    "session": "am1",
    "year": 2017,
    "season": "autumn",
    "qNumber": 17,
    "type": "multiple-choice",
    "category": "開発技術",
    "topicTags": [
      "CMMI"
    ],
    "difficulty": 3,
    "question": "CMMIの説明はどれか。",
    "choices": {
      "ア": "ソフトウェア開発組織及びプロジェクトのプロセスの成熟度を評価するためのモデルである。",
      "イ": "ソフトウェア開発のプロセスモデルの一種である。",
      "ウ": "ソフトウェアを中心としたシステム開発及び取引のための共通フレームのことである。",
      "エ": "プロジェクトの成熟度に応じてソフトウェア開発の手順を定義したモデルである。"
    },
    "answer": "ア",
    "explanation": "CMMI（Capability Maturity Model Integration）は、ソフトウェア開発を含む組織のプロセス改善のための成熟度モデルです。組織の現在のプロセスの成熟度レベルを評価し、より高い成熟度レベルへ移行するための具体的な改善指針を提供します。",
    "choiceExplanations": {
      "ア": "正しいです。開発組織などのプロセスの能力や成熟度を評価し、改善の方向を示すモデルという説明が対応します。",
      "イ": "誤りです。ウォータフォールなどの開発の進め方を表すプロセスモデルと、成熟度を評価するモデルは別です。",
      "ウ": "誤りです。開発や取引の作業を共通に整理する共通フレームの説明であり、成熟度評価のモデルではありません。",
      "エ": "誤りです。成熟度ごとに必ず同じ開発手順を採用させるのではなく、プロセスの状態を評価し改善するためのモデルです。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2017a-am1-q18",
    "exam": "nw",
    "session": "am1",
    "year": 2017,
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
      "イ": "コスト,リスク",
      "ウ": "スケジュール,品質",
      "エ": "品質,リスク"
    },
    "answer": "ア",
    "explanation": "EVM（Earned Value Management）は、プロジェクト管理において、計画に対する進捗状況とコストパフォーマンスを同時に測定・監視するための手法です。具体的には、出来高、計画値、実績コストを比較し、コストとスケジュールの両面からプロジェクトの健全性を評価します。",
    "choiceExplanations": {
      "ア": "正しいです。実コストと出来高で費用を、計画価値と出来高で進捗を評価し、コストとスケジュールを管理します。",
      "イ": "誤りです。コストは対象ですが、リスクの発生可能性などをＥＶＭの出来高指標で直接測定するものではありません。",
      "ウ": "誤りです。スケジュールは対象ですが、品質の欠陥数や適合度をＥＶＭの主要指標として測るわけではありません。",
      "エ": "誤りです。品質とリスクはいずれも重要な管理対象ですが、ＥＶＭが一体的に測るコストと進捗の組合せではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2017a-am1-q19",
    "exam": "nw",
    "session": "am1",
    "year": 2017,
    "season": "autumn",
    "qNumber": 19,
    "type": "multiple-choice",
    "category": "サービスマネジメント",
    "topicTags": [
      "保守性"
    ],
    "difficulty": 3,
    "question": "品質の定量的評価の指標のうち、ソフトウェアの保守性の評価指標になるものはどれか。",
    "choices": {
      "ア": "(最終成果物に含まれる誤りの件数)÷(最終成果物の量)",
      "イ": "(修正時間の合計)÷(修正件数)",
      "ウ": "(変更が必要となるソースコードの行数)÷(移植するソースコードの行数)",
      "エ": "(利用者からの改良要求件数)÷(出荷後の経過月数)"
    },
    "answer": "イ",
    "explanation": "ソフトウェアの保守性は、変更や修正のしやすさを示す指標です。「修正時間の合計 ÷ 修正件数」は、1件あたりの修正にかかる平均時間を示し、この値が短いほど保守性が高いと評価できるため、保守性の直接的な評価指標となります。",
    "choiceExplanations": {
      "ア": "誤りです。成果物当たりの誤り件数は欠陥密度であり、修正するための作業のしやすさを直接測る指標ではありません。",
      "イ": "正しいです。１件当たりの平均修正時間が分かり、保守作業をどれだけ効率的に行えるかの評価に使えます。",
      "ウ": "誤りです。移植時に変更する行の割合は移植性に関する指標であり、通常の保守の修正時間を測るものではありません。",
      "エ": "誤りです。改良要求の頻度は利用者の要望の多さを示し、要求を受けた後の修正の容易さを直接示しません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2017a-am1-q20",
    "exam": "nw",
    "session": "am1",
    "year": 2017,
    "season": "autumn",
    "qNumber": 20,
    "type": "multiple-choice",
    "category": "サービスマネジメント",
    "topicTags": [
      "可用性"
    ],
    "difficulty": 3,
    "question": "サービス提供時間帯が毎日6～20時のシステムにおいて,ある月の停止時間,修復時間及びシステムメンテナンス時間は次のとおりであった。この月の可用性は何%か。ここで、1か月の稼働日数は30日,可用性(%)は小数第2位を四捨五入するものとする。\n\n〔停止時間,修復時間及びシステムメンテナンス時間〕\n・システム障害によるサービス提供時間内の停止時間:7時間\n・システム障害に対処するサービス提供時間外の修復時間:3時間\n・サービス提供時間外のシステムメンテナンス時間:8時間",
    "choices": {
      "ア": "95.7",
      "イ": "97.6",
      "ウ": "98.3",
      "エ": "99.0"
    },
    "answer": "ウ",
    "explanation": "総サービス提供時間は、1日14時間×30日=420時間です。サービス提供時間内の停止時間は7時間のみが可用性の計算に影響します。したがって、システム稼働時間は420時間 - 7時間 = 413時間となり、可用性は (413 ÷ 420) × 100 ≒ 98.33% で、小数第2位を四捨五入すると98.3%となります。",
    "choiceExplanations": {
      "ア": "誤りです。提供時間外の修復３時間と保守８時間まで含む１８時間で計算しており、対象外の停止を加えています。",
      "イ": "誤りです。提供時間内の７時間に時間外の修復３時間を加えた１０時間を使うと、この誤った値になります。",
      "ウ": "正しいです。提供時間内の停止だけを引き、（４２０－７）／４２０×１００≒９８．３％になります。",
      "エ": "誤りです。１日の２４時間全体を３０日分の分母にすると約９９％ですが、サービス提供時間の条件と異なります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14",
    "isCalculation": true
  },
  {
    "id": "nw-2017a-am1-q21",
    "exam": "nw",
    "session": "am1",
    "year": 2017,
    "season": "autumn",
    "qNumber": 21,
    "type": "multiple-choice",
    "category": "企業と法務",
    "topicTags": [
      "フォローアップ"
    ],
    "difficulty": 3,
    "question": "システム監査の改善指導(フォローアップ)において,被監査部門による改善が計画よりも遅れていることが判明したとき,システム監査人が採るべき行動はどれか。",
    "choices": {
      "ア": "遅れを取り戻すために、具体的な対策の実施を,被監査部門の責任者に指示する。",
      "イ": "遅れを取り戻すために、被監査部門の改善活動に参加する。",
      "ウ": "遅れを取り戻すための方策について、被監査部門の責任者に助言する。",
      "エ": "遅れを取り戻すための要員の追加を、人事部長に要求する。"
    },
    "answer": "ウ",
    "explanation": "システム監査人は、監査の独立性と客観性を維持する必要があります。そのため、被監査部門の改善活動に直接関与したり、具体的な指示を出したりするのではなく、遅れを取り戻すための方策について助言を行うことが適切な行動です。",
    "choiceExplanations": {
      "ア": "誤りです。具体策の実施を命令する立場にはなく、被監査部門の責任者が改善の方策を判断して実行します。",
      "イ": "誤りです。自ら改善活動に参加すると、後に自分の作業を評価することになり、監査の独立性を損ないます。",
      "ウ": "正しいです。遅れの原因や対処の選択肢について助言し、被監査部門による主体的な改善を支援する対応が適切です。",
      "エ": "誤りです。人員の追加を人事部長へ直接要求するのは執行側の判断に踏み込む行為で、監査人のフォローアップの範囲を超えます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2017a-am1-q22",
    "exam": "nw",
    "session": "am1",
    "year": 2017,
    "season": "autumn",
    "qNumber": 22,
    "type": "multiple-choice",
    "category": "企業と法務",
    "topicTags": [
      "網羅性"
    ],
    "difficulty": 3,
    "question": "在庫管理システムを対象とするシステム監査において,当該システムに記録された在庫データの網羅性のチェックポイントとして、適切なものはどれか。",
    "choices": {
      "ア": "設定された選定基準に従って、自動的に購入業者を選定していること",
      "イ": "適正在庫高であることを、責任者が承認していること",
      "ウ": "適正在庫量を維持するための発注点に達したときに、自動的に発注していること",
      "エ": "入庫及び出庫記録に対して、自動的に連番を付与していること"
    },
    "answer": "エ",
    "explanation": "網羅性とは、情報が抜け漏れなく記録されているかを確認することです。入庫および出庫記録に自動的に連番を付与することで、記録の欠落や重複を容易に発見でき、データの網羅性を確保する上で有効な手段となります。他の選択肢は、選定基準、承認、自動発注といった別の側面（効率性、正確性、承認プロセスなど）に関するものであり、データの網羅性とは直接関係がありません。",
    "choiceExplanations": {
      "ア": "誤りです。購入業者が基準どおり選ばれるかという妥当性の確認で、入出庫記録の漏れの検出ではありません。",
      "イ": "誤りです。適正在庫の承認は在庫水準の妥当性を確認する統制で、取引の記録漏れとは別です。",
      "ウ": "誤りです。自動発注は在庫を維持する処理であり、既に起きた入出庫の欠落を検出する仕組みではありません。",
      "エ": "正しいです。連続した番号の欠番を確認することで、入出庫記録の入力漏れや欠落を発見しやすくなります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2017a-am1-q23",
    "exam": "nw",
    "session": "am1",
    "year": 2017,
    "season": "autumn",
    "qNumber": 23,
    "type": "multiple-choice",
    "category": "システム戦略",
    "topicTags": [
      "エンタープライズアーキテクチャ"
    ],
    "difficulty": 3,
    "question": "エンタープライズアーキテクチャにおいて、業務と情報システムの理想を表すモデルはどれか。",
    "choices": {
      "ア": "EA 参照モデル",
      "イ": "To-Be モデル",
      "ウ": "ザックマンモデル",
      "エ": "データモデル"
    },
    "answer": "イ",
    "explanation": "エンタープライズアーキテクチャ（EA）では、現状のシステムや業務を分析する「As-Isモデル」と、将来のあるべき姿を示す「To-Beモデル」を策定します。To-Beモデルは、業務と情報システムの理想的な状態を表し、この理想像を目標に改革を進めます。他の選択肢は、EAのフレームワーク、参照モデル、または特定のデータ構造を指すものであり、理想の姿そのものを表すモデルではありません。",
    "choiceExplanations": {
      "ア": "誤りです。参照モデルは共通の分類や設計の参考にするモデルで、特定組織が目指す理想の姿そのものではありません。",
      "イ": "正しいです。Ｔｏ－Ｂｅモデルは将来あるべき業務と情報システムの姿を示し、改善や移行の目標となります。",
      "ウ": "誤りです。ザックマンモデルは様々な観点から全体を整理する枠組みで、理想の将来像を表すモデルの呼称ではありません。",
      "エ": "誤りです。データモデルは情報の構造や関係を表すもので、業務とシステム全体の理想像を示す名称ではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2017a-am1-q24",
    "exam": "nw",
    "session": "am1",
    "year": 2017,
    "season": "autumn",
    "qNumber": 24,
    "type": "multiple-choice",
    "category": "企業と法務",
    "topicTags": [
      "多段階契約"
    ],
    "difficulty": 3,
    "question": "“情報システム・モデル取引・契約書”によれば、情報システムの開発において,多段階契約の考え方を採用する目的はどれか。ここで、多段階契約とは、工程ごとに個別契約を締結することである。",
    "choices": {
      "ア": "開発段階において,前工程の遂行の結果,後工程の見積前提条件に変更が生じた場合に、各工程の開始のタイミングで、再度見積りを可能とするため",
      "イ": "サービスレベルの達成・未達の結果に対する対応措置(協議手続,解約権,ペナルティ・インセンティブなど) 及びベンダの報告条件などを定めるため",
      "ウ": "正式な契約を締結する前に、情報システム構築を開始せざるを得ない場合の措置として、仮発注合意書(Letter of Intent: LOI)を交わすため",
      "エ": "ユーザ及びベンダのそれぞれの役割分担を、システムライフサイクルプロセスに応じて、あらかじめ詳細に決定しておくため"
    },
    "answer": "ア",
    "explanation": "情報システム開発は不確実性が高く、前工程の成果によって後工程の前提条件が大きく変動することがあります。多段階契約では、工程ごとに個別契約を締結することで、各工程の開始時にその時点での状況に基づき、再度見積もりや契約条件の見直しを可能とします。これにより、開発リスクを軽減し、より実態に即した形でプロジェクトを推進できます。",
    "choiceExplanations": {
      "ア": "正しいです。前工程で仕様などが明確になった時点で後工程を見積り直せるので、不確実な前提の固定を避けられます。",
      "イ": "誤りです。サービス水準の未達時の扱いを決める説明であり、開発工程ごとに個別契約を結ぶ目的ではありません。",
      "ウ": "誤りです。正式発注前の着手について合意するＬＯＩの説明で、工程を分けて再見積りする多段階契約とは違います。",
      "エ": "誤りです。役割分担の明確化は大切ですが、前工程の結果に合わせて契約と見積りを行う目的を説明していません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2017a-am1-q25",
    "exam": "nw",
    "session": "am1",
    "year": 2017,
    "season": "autumn",
    "qNumber": 25,
    "type": "multiple-choice",
    "category": "経営戦略",
    "topicTags": [
      "ファブレス"
    ],
    "difficulty": 3,
    "question": "半導体ファブレス企業の説明として、適切なものはどれか。",
    "choices": {
      "ア": "委託者の依頼を受けて、自社工場で半導体製造だけを行う。",
      "イ": "自社で設計し,自社工場で生産した製品を相手先ブランドで納入する。",
      "ウ": "自社内で回路設計から製造まで全ての設備をもち、自社ブランド製品を販売する。",
      "エ": "製品の企画、設計及び開発は行うが、半導体製造の工場は所有しない。"
    },
    "answer": "エ",
    "explanation": "ファブレス企業とは、「ファブ（半導体製造工場）」を持たない企業を指します。製品の企画、設計、開発といった上流工程は自社で行いますが、実際の半導体製造は他社の専門工場（ファウンドリ）に委託するビジネスモデルです。これにより、設備投資を抑え、設計・開発に経営資源を集中できる利点があります。",
    "choiceExplanations": {
      "ア": "誤りです。他社の委託を受け工場で製造するのはファウンドリの説明で、自社工場を持たない企業とは逆です。",
      "イ": "誤りです。自社工場で製造して相手先ブランドへ納めるＯＥＭの説明で、工場を持たない条件に合いません。",
      "ウ": "誤りです。設計から製造までの設備を自社で持つ垂直統合型の説明で、ファブレスとは製造設備の有無が異なります。",
      "エ": "正しいです。企画、設計、開発を行う一方、製造は工場を持つ外部企業へ任せるため、工場を所有しません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2017a-am1-q26",
    "exam": "nw",
    "session": "am1",
    "year": 2017,
    "season": "autumn",
    "qNumber": 26,
    "type": "multiple-choice",
    "category": "経営戦略",
    "topicTags": [
      "CRM"
    ],
    "difficulty": 3,
    "question": "CRMを説明したものはどれか。",
    "choices": {
      "ア": "卸売業者・メーカが、小売店の経営活動を支援してその売上と利益を伸ばすことによって、自社との取引拡大につなげる方法である。",
      "イ": "企業全体の経営資源を有効かつ総合的に計画して管理し、経営の高効率化を図るための手法である。",
      "ウ": "企業内の全ての顧客チャネルで情報を共有し、サービスのレベルを引き上げて顧客満足度を高め、顧客ロイヤリティの最大化に結び付ける考え方である。",
      "エ": "生産,在庫,購買,販売,物流などの全ての情報をリアルタイムに交換することによって、サプライチェーン全体の効率を大幅に向上させる経営手法である。"
    },
    "answer": "ウ",
    "explanation": "CRM（Customer Relationship Management：顧客関係管理）は、顧客との関係を構築・強化することで、顧客満足度を高め、長期的な顧客ロイヤルティを最大化する経営戦略です。企業内の全ての顧客接点（チャネル）で顧客情報を共有し、顧客一人ひとりに合わせた質の高いサービスを提供することを目指します。これにより、顧客生涯価値の向上を図ります。",
    "choiceExplanations": {
      "ア": "誤りです。取引先の小売店の経営を支援して取引拡大につなげるリテールサポートの説明で、顧客情報の統合とは異なります。",
      "イ": "誤りです。企業全体の経営資源を統合的に管理するＥＲＰの説明であり、顧客との関係を中心とするものではありません。",
      "ウ": "正しいです。複数の顧客接点で情報を共有し、応対品質を高めて満足や長期的な顧客関係につなげるものです。",
      "エ": "誤りです。生産から販売までの情報を連携し供給網を効率化するＳＣＭの説明で、顧客との関係管理とは焦点が違います。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2017a-am1-q27",
    "exam": "nw",
    "session": "am1",
    "year": 2017,
    "season": "autumn",
    "qNumber": 27,
    "type": "multiple-choice",
    "category": "企業と法務",
    "topicTags": [
      "国際標準"
    ],
    "difficulty": 3,
    "question": "ISO, IEC, ITU などの国際標準に適合した製品を製造及び販売する利点として、適切なものはどれか。",
    "choices": {
      "ア": "WTO 政府調達協定の加盟国では,政府調達は国際標準の仕様に従って行われる。",
      "イ": "国際標準に適合しない競合製品に比べて、技術的に優位であることが保証される。",
      "ウ": "国際標準に適合するために必要な特許は,全て無償でライセンスを受けられる。",
      "エ": "輸出先国の国内標準及び国内法規の規制を受けることなく製品を輸出できる。"
    },
    "answer": "ア",
    "explanation": "国際標準に適合する製品は、国際市場での互換性や信頼性が高まり、受け入れられやすくなります。特に、WTO政府調達協定の加盟国では、政府調達において国際標準の仕様が尊重されるため、国際標準への適合はこれらの市場への参入障壁を低減し、競争力を高める利点となります。他の選択肢は、技術的優位性の保証、特許の無償ライセンス、輸出規制の免除といった誤った内容です。",
    "choiceExplanations": {
      "ア": "正しいです。政府調達の仕様では適切な国際標準を基礎にする原則があり、標準に適合した製品は調達への対応で利点を持ちます。",
      "イ": "誤りです。標準への適合は共通仕様を満たすことを示すもので、非適合品より技術的に優れている保証ではありません。",
      "ウ": "誤りです。標準に関係する特許でもライセンス条件や対価があり得るため、全て無償という断定は誤りです。",
      "エ": "誤りです。国際標準への適合で国内法規の適用がなくなるわけではなく、輸出先の安全などの規制にも従う必要があります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2017a-am1-q28",
    "exam": "nw",
    "session": "am1",
    "year": 2017,
    "season": "autumn",
    "qNumber": 28,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [
      "エッジコンピューティング"
    ],
    "difficulty": 3,
    "question": "IoT の技術として注目されている、エッジコンピューティングの説明として,適切なものはどれか。",
    "choices": {
      "ア": "演算処理のリソースを端末の近傍に置くことによって、アプリケーション処理の低遅延化や通信トラフィックの最適化を行う。",
      "イ": "データの特徴を学習して、事象の認識や分類を行う。",
      "ウ": "ネットワークを介して複数のコンピュータを結ぶことによって、全体として処理能力が高いコンピュータシステムを作る。",
      "エ": "周りの環境から微小なエネルギーを収穫して、電力に変換する。"
    },
    "answer": "ア",
    "explanation": "エッジコンピューティングは、データ発生源である端末（エッジデバイス）の近傍でデータ処理を行う技術です。これにより、クラウドへのデータ転送量を削減し、通信トラフィックを最適化するとともに、処理のリアルタイム性（低遅延化）を向上させます。IoTデバイスから大量に発生するデータの即時処理やセキュリティ強化に貢献します。",
    "choiceExplanations": {
      "ア": "正しいです。端末の近くに計算資源を配置すれば、通信の往復時間や送るデータ量を減らし、低遅延化につなげられます。",
      "イ": "誤りです。データから特徴を学んで認識や分類を行うのは機械学習で、処理資源を置く場所の考え方とは別です。",
      "ウ": "誤りです。複数の計算機を連携させる分散処理一般の説明で、端末の近くで処理するという特徴を示していません。",
      "エ": "誤りです。周囲の光や振動などから電力を得るエネルギーハーベスティングの説明で、計算資源の配置とは違います。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2017a-am1-q29",
    "exam": "nw",
    "session": "am1",
    "year": 2017,
    "season": "autumn",
    "qNumber": 29,
    "type": "multiple-choice",
    "category": "経営戦略",
    "topicTags": [
      "デルファイ法"
    ],
    "difficulty": 3,
    "question": "予測手法の一つであるデルファイ法の説明はどれか。",
    "choices": {
      "ア": "現状の指標の中に将来の動向を示す指標があることに着目して予測する。",
      "イ": "将来予測のためのモデル化した連立方程式を解いて予測する。",
      "ウ": "同時点における複数の観測データの統計比較分析によって将来を予測する。",
      "エ": "複数の専門家へのアンケートの繰返しによる回答の収束によって将来を予測する。"
    },
    "answer": "エ",
    "explanation": "デルファイ法は、複数の専門家から匿名で意見を収集し、そのフィードバックを繰り返すことで意見の収束を図り、将来を予測する手法です。専門家間の直接的な議論を避け、相互の影響を排除しつつ、客観的かつ合意形成された予測を得ることを目的とします。各専門家は他者の意見に影響されずに自身の判断を修正し、最終的な予測の精度を高めます。",
    "choiceExplanations": {
      "ア": "誤りです。将来に先行して変化する指標を使う予測の説明で、複数の専門家への反復的な調査ではありません。",
      "イ": "誤りです。変数間の関係を方程式として解くモデルによる予測であり、専門家の意見を集約する手法ではありません。",
      "ウ": "誤りです。同じ時点の複数対象を比較するクロスセクション分析で、反復アンケートによる意見の収束とは違います。",
      "エ": "正しいです。専門家の回答を集計して返し、再び回答を求める過程を通じて、将来についての見通しをまとめます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  },
  {
    "id": "nw-2017a-am1-q30",
    "exam": "nw",
    "session": "am1",
    "year": 2017,
    "season": "autumn",
    "qNumber": 30,
    "type": "multiple-choice",
    "category": "企業と法務",
    "topicTags": [
      "職務著作"
    ],
    "difficulty": 3,
    "question": "企業が請負で受託して開発したか、又は派遣契約によって派遣された社員が開発したプログラムの著作権の帰属に関し契約に定めがないとき、著作権の原始的な帰属はどのようになるか。",
    "choices": {
      "ア": "請負の場合は発注先に帰属し、派遣の場合は派遣先に帰属する。",
      "イ": "請負の場合は発注先に帰属し,派遣の場合は派遣元に帰属する。",
      "ウ": "請負の場合は発注元に帰属し、派遣の場合は派遣先に帰属する。",
      "エ": "請負の場合は発注元に帰属し、派遣の場合は派遣元に帰属する。"
    },
    "answer": "ア",
    "explanation": "請負では、受託した会社が自ら仕事を管理してプログラムを作ります。決めごとがなければ、発注しただけで発注者に著作権は移りません。出題の派遣の場面では、派遣先の指示でその会社の仕事として作るため、職務著作の要件を満たせば派遣先に帰属します。",
    "choiceExplanations": {
      "ア": "正しいです。請負では独立して作成する受託側、派遣では指揮命令下で職務著作が成立する派遣先への帰属という整理です。",
      "イ": "誤りです。請負で受託側に帰属する点は対応しますが、派遣では雇用元という理由だけで派遣元に帰属するとはしません。",
      "ウ": "誤りです。派遣先への帰属は設問の職務著作の前提に対応しますが、請負の発注者は委託しただけで権利を取得しません。",
      "エ": "誤りです。請負では発注した側ではなく作成した受託側に帰属し、派遣でも単に雇用元へ帰属するという整理ではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_koudo_am1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-12-14"
  }
];
