// Source: IPA 基本情報技術者試験 2011年度特別試験 午前
import type { Question } from "@/lib/questions/types";

export const FE_QUESTIONS_2011_SPRING_AM: Question[] = [
  {
    "id": "fe-2011h-am-q1",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 1,
    "type": "multiple-choice",
    "category": "基礎理論",
    "topicTags": [
      "ド・モルガンの法則"
    ],
    "difficulty": 3,
    "question": "論理式 ¬((¬A＋B)・(A＋¬C)) と等しいものはどれか。ここで、・は論理積、＋は論理和、¬X は X の否定を表す。",
    "choices": {
      "ア": "A・¬B＋¬A・C",
      "イ": "¬A・B＋A・¬C",
      "ウ": "(A＋¬B)・(¬A＋C)",
      "エ": "(¬A＋B)・(A＋¬C)"
    },
    "answer": "ア",
    "explanation": "積全体の否定を各括弧の否定の論理和へ変形すると、A・¬B と ¬A・C の論理和になります。例えばA＝1、B＝0のときは最初の括弧が0なので、積全体の否定は1になります。",
    "choiceExplanations": {
      "ア": "¬(¬A＋B) は A・¬B、¬(A＋¬C) は ¬A・C なので、この二項の論理和です。",
      "イ": "A＝0、B＝1、C＝0 のとき、この式は1ですが原式は0です。",
      "ウ": "A＝1、B＝0、C＝0 ならこの積は0ですが、原式の積全体を否定した値は1です。",
      "エ": "この式は原式の外側の否定を外したものなので、原式の真理値と逆になります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q2",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 2,
    "type": "multiple-choice",
    "category": "基礎理論",
    "topicTags": [
      "相対誤差"
    ],
    "difficulty": 3,
    "question": "三つの実数 X～Z とそれぞれの近似値が次の場合， 相対誤差の小さい順に並べたものはどれか。\n\n|  | 真の値 | 近似値 |\n| --- | --- | --- |\n| X | 1.02 | 1 |\n| Y | 1.97 | 2 |\n| Z | 5.05 | 5 |",
    "choices": {
      "ア": "X, Y, Z",
      "イ": "Y, Z, X",
      "ウ": "Z, X, Y",
      "エ": "Z, Y, X"
    },
    "answer": "エ",
    "explanation": "近似値と真値の差の絶対値を真値の絶対値で割ると、Xは約1.96%、Yは約1.52%、Zは約0.99%です。",
    "choiceExplanations": {
      "ア": "Zの差 0.05 は最大ですが、真値 5.05 で割ると3つのうち最小の相対誤差です。",
      "イ": "Yは約1.52%、Zは約0.99%なので、ZをYより先に置きます。",
      "ウ": "真値に対する割合はXが約1.96%、Yが約1.52%なので、XはYより後です。",
      "エ": "0.05÷5.05、0.03÷1.97、0.02÷1.02 の順に相対誤差が大きくなります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public",
    "isCalculation": true
  },
  {
    "id": "fe-2011h-am-q3",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 3,
    "type": "multiple-choice",
    "category": "基礎理論",
    "topicTags": [
      "可変長符号"
    ],
    "difficulty": 3,
    "question": "表は、文字Ａ～Ｅを符号化したときのビット表記と、それぞれの文字の出現確率を表したものである。１文字当たりの平均ビット数は幾らになるか。\n\n| 文字 | ビット表記 | 出現確率（%） |\n| --- | --- | --- |\n| A | 0 | 50 |\n| B | 10 | 30 |\n| C | 110 | 10 |\n| D | 1110 | 5 |\n| E | 1111 | 5 |",
    "choices": {
      "ア": "1.6",
      "イ": "1.8",
      "ウ": "2.5",
      "エ": "2.8"
    },
    "answer": "イ",
    "explanation": "平均ビット数は符号長を出現確率で重み付けして足します。1×0.50＋2×0.30＋3×0.10＋4×0.05＋4×0.05＝1.8ビットです。",
    "choiceExplanations": {
      "ア": "長さ4のDとEはそれぞれ0.2ビット分を占めます。どちらか一方を落とすと1.6になります。",
      "イ": "5文字の符号長 1、2、3、4、4 をそれぞれの出現確率で重み付けした合計です。",
      "ウ": "短い符号を持つAとBだけで全体の80%を占めます。C〜Eも含めた加重平均は1.8です。",
      "エ": "2.8は符号長を単純平均した値です。出現頻度の高いAとBの短い符号に大きな重みを置きます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public",
    "isCalculation": true
  },
  {
    "id": "fe-2011h-am-q4",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 4,
    "type": "multiple-choice",
    "category": "基礎理論",
    "topicTags": [
      "状態遷移表"
    ],
    "difficulty": 3,
    "question": "次の表は，文字列を検査するための状態遷移表である。検査では，初期状態を a とし，文字列の検査中に状態が e になれば不合格とする。解答群で示される文字列のうち、不合格となるものはどれか。ここで、文字列は左端から検査し，解答群中の△は空白を表す。\n\n| 現在の状態 | 空白 | 数字 | 符号 | 小数点 | その他 |\n| --- | --- | --- | --- | --- | --- |\n| a | a | b | c | d | e |\n| b | a | b | e | d | e |\n| c | e | b | e | d | e |\n| d | a | e | e | e | e |",
    "choices": {
      "ア": "+0010",
      "イ": "-1",
      "ウ": "12.2",
      "エ": "9.△"
    },
    "answer": "ウ",
    "explanation": "左から1文字ずつ読むと、12.2だけが a → b → b → d → e と遷移します。状態dで数字を読むとeに入ります。",
    "choiceExplanations": {
      "ア": "先頭の符号でcへ進み、最初の数字でbに移ります。残りの数字でもbのままです。",
      "イ": "符号でc、続く1でbへ進むので、状態eには達しません。",
      "ウ": "1と2でb、小数点でd、最後の2でeになります。",
      "エ": "9でb、小数点でd、末尾の空白でaに戻ります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q5",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 5,
    "type": "multiple-choice",
    "category": "アルゴリズムとプログラミング",
    "topicTags": [
      "二分探索木"
    ],
    "difficulty": 3,
    "question": "空の２分探索木に，８，１２，５，３，１０，７，６の順にデータを与えたときにできる２分探索木はどれか。",
    "choices": {
      "ア": "8の左に5・右に10、5の左に3・右に6、10の左に7・右に12",
      "イ": "8の左に5・右に10、5の左に3・右に7、7の左に6、10の右に12",
      "ウ": "8の左に5・右に12、5の左に3・右に6、3の右に7、12の左に10",
      "エ": "8の左に5・右に12、5の左に3・右に7、7の左に6、12の左に10"
    },
    "answer": "エ",
    "explanation": "挿入のたびに根から大小を比較し、小さければ左、大きければ右へ進みます。8の子は左が5、右が12で、7は5の右、6は7の左、10は12の左に入ります。",
    "choiceExplanations": {
      "ア": "12は10より先に来るため、根8の右の最初の節点は12です。7は根8より小さいため左部分木に入ります。",
      "イ": "左部分木は挿入順に合いますが、右部分木では先に挿入する12が10の親になります。",
      "ウ": "7は5より大きいので5の右へ進みます。5の左部分木にある3の子にはなりません。",
      "エ": "根8の左に5、右に12を置き、3は5の左、10は12の左、7は5の右、6は7の左に順に入ります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q6",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 6,
    "type": "multiple-choice",
    "category": "アルゴリズムとプログラミング",
    "topicTags": [
      "再帰とユークリッドの互除法"
    ],
    "difficulty": 3,
    "question": "関数 f(x, y) が次のように定義されているとき、f(775, 527) の値は幾らか。ここで、x mod y は x を y で割った余りを返す。\n\n```text\nf(x, y):\n  if y = 0 then return x\n  else return f(y, x mod y)\n```",
    "choices": {
      "ア": "0",
      "イ": "31",
      "ウ": "248",
      "エ": "527"
    },
    "answer": "イ",
    "explanation": "再帰の引数は (775,527) → (527,248) → (248,31) → (31,0) です。第2引数が0のとき第1引数の31が返ります。",
    "choiceExplanations": {
      "ア": "0は再帰を終了する条件を満たす第2引数です。返すのはその時点の第1引数です。",
      "イ": "775÷527の余りは248、527÷248の余りは31、248÷31の余りは0です。最後の呼出し f(31,0) が31を返します。",
      "ウ": "248は最初の余りです。その時点の第2引数は0でないので再帰を続けます。",
      "エ": "527は最初の除数です。f(527,248) では248が0でないので、そのまま返り値にはなりません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public",
    "isCalculation": true
  },
  {
    "id": "fe-2011h-am-q7",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 7,
    "type": "multiple-choice",
    "category": "アルゴリズムとプログラミング",
    "topicTags": [
      "累積和の初期化"
    ],
    "difficulty": 3,
    "question": "次の流れ図は，１から１００までの整数の総和を求め，結果を変数ｘに代入するアルゴリズムを示したものであるが，一部誤りがある。どのように訂正すればよいか。\n\n【流れ図】① 1 → x、次に 1 → i とする。② i が100を超えれば終了する。100以下なら ③ x＋i → x、④ i＋1 → i を順に実行して②に戻る。",
    "choices": {
      "ア": "①の処理を “０ → x” にする。",
      "イ": "②の条件判定を “i : 99” にする。",
      "ウ": "③の処理を “x + i → i” にする。",
      "エ": "④の処理を “x + 1 → x” にする。"
    },
    "answer": "ア",
    "explanation": "累積用のxを0で初期化してから、iを1から100まで順に足します。0が加法の単位元なので、初期値そのものが合計に上乗せされません。",
    "choiceExplanations": {
      "ア": "①でxを0にすれば、最初の加算後は1となり、以後の加算も現在の合計を引き継ぎます。",
      "イ": "境界を99へ変更すると、100を加えるべきループ範囲が変わります。合計の初期値の問題も残ります。",
      "ウ": "③でiに代入すると、合計を更新できず、次に足すべき番号まで変わります。",
      "エ": "④でxを増やすとカウンタiが進みません。④の役割は次に足す整数を準備することです。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q8",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 8,
    "type": "multiple-choice",
    "category": "アルゴリズムとプログラミング",
    "topicTags": [
      "クイックソート"
    ],
    "difficulty": 3,
    "question": "整列アルゴリズムの一つであるクイックソートの記述として，適切なものはどれか。",
    "choices": {
      "ア": "対象集合から基準となる要素を選び，これよりも大きい要素の集合と小さい要素の集合に分割する。この操作を繰り返すことで，整列を行う。",
      "イ": "対象集合から最も小さい要素を順次取り出して，整列を行う。",
      "ウ": "対象集合から要素を順次取り出し，それまでに取り出した要素の集合に順序関係を保つよう挿入して，整列を行う。",
      "エ": "隣り合う要素を比較し，逆順であれば交換して，整列を行う。"
    },
    "answer": "ア",
    "explanation": "基準値（ピボット）を境に要素を分け、分割した部分に同じ処理を適用すると、全体が整列します。例えば3を基準に1と4を比べると、1を左、4を右の部分集合に分けます。",
    "choiceExplanations": {
      "ア": "各要素をピボットと比較して部分集合へ分け、再帰的に各部分を整列する手順です。",
      "イ": "最小値を選び出して確定位置を一つずつ増やすのは選択ソートです。",
      "ウ": "整列済み領域の適切な位置に次の要素を入れるのは挿入ソートです。",
      "エ": "隣接する逆順の要素を交換して端へ移動させるのはバブルソートです。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q9",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 9,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [
      "外部割込み"
    ],
    "difficulty": 3,
    "question": "外部割込みが発生するものはどれか。",
    "choices": {
      "ア": "仮想記憶管理での、主記憶に存在しないページへのアクセス",
      "イ": "システムコール命令の実行",
      "ウ": "ゼロによる除算",
      "エ": "入出力動作の終了"
    },
    "answer": "エ",
    "explanation": "入出力装置が動作完了をCPUに通知する割込みは、CPUが実行中の命令とは別に発生します。例えばディスクへの読込みを依頼した後は、処理完了の通知でOSが結果を受け取れます。",
    "choiceExplanations": {
      "ア": "未配置ページへのアクセスはメモリアクセス命令が引き起こすページフォールトです。",
      "イ": "システムコール命令に応じてOSへ制御を渡すのは、実行した命令に同期した割込みです。",
      "ウ": "ゼロ除算は算術命令の実行中にCPUが検出する例外です。",
      "エ": "周辺装置が入出力の終了を知らせるために起こす非同期の割込みです。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q10",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 10,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [
      "ベースレジスタと有効アドレス"
    ],
    "difficulty": 3,
    "question": "“LOAD　GR, B, AD”　は、ADが示す番地にベースレジスタBの内容を加えた値を有効アドレスとして、その有効アドレスが示す主記憶に格納されているデータを汎用レジスタGRにロードする命令である。図の状態で、次の命令を実行したとき、汎用レジスタ GR にロードされるデータはどれか。\n\n`LOAD GR, 1, 200`\n\nベースレジスタ1の内容は100。主記憶の内容は次のとおり。\n\n| 番地 | 内容 |\n| --- | --- |\n| 200 | 1200 |\n| 201 | 1201 |\n| 300 | 1300 |\n| 301 | 1301 |\n| 1200 | 2200 |\n| 1201 | 2201 |\n| 1300 | 2300 |\n| 1301 | 2301 |",
    "choices": {
      "ア": "1201",
      "イ": "1300",
      "ウ": "2200",
      "エ": "2300"
    },
    "answer": "イ",
    "explanation": "レジスタ番号1はレジスタの値そのものではありません。ベースレジスタ1の値100をADの200に加えて有効アドレス300を求め、番地300の内容1300をGRへ読み込みます。",
    "choiceExplanations": {
      "ア": "1201は201番地の値です。番号1ではなくベースレジスタ1の内容100を変位に加えます。",
      "イ": "ベース値100と変位200から求まる300番地には1300が入っています。",
      "ウ": "2200は1200番地の値です。変位200に加えるのは100なので、有効アドレスは1200になりません。",
      "エ": "2300は1300番地の値です。1300はロードするデータそのものであり、この命令でさらに番地として参照する値ではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public",
    "isCalculation": true
  },
  {
    "id": "fe-2011h-am-q11",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 11,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [
      "キャッシュの実効アクセス時間"
    ],
    "difficulty": 3,
    "question": "主記憶のアクセス時間 60 ナノ秒，キャッシュメモリのアクセス時間 10 ナノ秒のシステムがある。キャッシュメモリを介して主記憶にアクセスする場合の実効アクセス時間が 15 ナノ秒であるとき，キャッシュメモリのヒット率は幾らか。",
    "choices": {
      "ア": "0.1",
      "イ": "0.17",
      "ウ": "0.83",
      "エ": "0.9"
    },
    "answer": "エ",
    "explanation": "ヒット率をhとすると、設問の実効アクセス時間は 10h＋60(1−h)＝15 ナノ秒です。これを解くと h＝0.9 です。",
    "choiceExplanations": {
      "ア": "0.1はミス率に当たり、10と60の重みはそれぞれ0.9と0.1です。",
      "イ": "ヒット率が0.17なら 10×0.17＋60×0.83＝51.5 ナノ秒です。",
      "ウ": "ヒット率0.83では 10×0.83＋60×0.17＝18.5 ナノ秒になります。",
      "エ": "10×0.9＋60×0.1＝15 ナノ秒となり、問題の実効アクセス時間と一致します。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public",
    "isCalculation": true
  },
  {
    "id": "fe-2011h-am-q12",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 12,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [
      "メモリインタリーブ"
    ],
    "difficulty": 3,
    "question": "メモリインタリーブの説明はどれか。",
    "choices": {
      "ア": "CPU と磁気ディスク装置との間に半導体メモリによるデータバッファを設けて、磁気ディスクアクセスの高速化を図る。",
      "イ": "主記憶のデータの一部をキャッシュメモリにコピーすることによって，CPU と主記憶とのアクセス速度のギャップを埋め，メモリアクセスの高速化を図る。",
      "ウ": "主記憶へのアクセスを高速化するため，アクセス要求，データの読み書き及び後処理が終わってから，次のメモリアクセスの処理に移る。",
      "エ": "主記憶を複数の独立したグループに分けて，各グループに交互にアクセスすることによって，主記憶へのアクセスの高速化を図る。"
    },
    "answer": "エ",
    "explanation": "主記憶を複数のバンクに分け、連続するアドレスへのアクセスを別々のバンクに振り分けます。各バンクの処理を重ねることで転送効率が上がります。",
    "choiceExplanations": {
      "ア": "ディスクアクセスを減らすためのバッファの説明で、主記憶のバンクを使う仕組みではありません。",
      "イ": "高速なキャッシュにデータのコピーを置くキャッシュメモリの説明です。",
      "ウ": "前の処理が完全に終了するまで次を開始しない方式では、バンクを分けたときの処理の重なりを利用できません。",
      "エ": "別のバンクが処理中でも次のバンクでアクセスを開始できるので、連続したデータを効率よく転送できます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q13",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 13,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [
      "RFID"
    ],
    "difficulty": 3,
    "question": "RFID タグの特徴として，適切なものはどれか。",
    "choices": {
      "ア": "磁性体に記録された情報を接触によって読み取る。",
      "イ": "赤外線を用いて情報を非接触で読み取る。",
      "ウ": "電磁波を用いて情報を非接触で読み取る。",
      "エ": "バーコードで記録された情報を光学的に読み取る。"
    },
    "answer": "ウ",
    "explanation": "RFIDタグは、リーダとの無線通信によって識別情報などをやり取りします。接点やバーコードの光学読み取りは不要です。",
    "choiceExplanations": {
      "ア": "磁性体に記録する方式は磁気カードなどで使われます。RFIDの読み取りは無線です。",
      "イ": "赤外線を使う光通信ではなく、RFIDは無線周波数の電磁波を利用します。",
      "ウ": "リーダとタグが電磁波を利用して情報をやり取りするため、物理的に接触せず読み取れます。",
      "エ": "光学式バーコードは印刷されたパターンを読む方式です。RFIDタグは電子的に保持した情報を無線で伝えます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q14",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 14,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [
      "PCMのデータ量"
    ],
    "difficulty": 3,
    "question": "アナログ音声信号を、サンプリング周波数44.1kHzのPCM方式でディジタル録音するとき、録音されるデータ量は何によって決まるか。",
    "choices": {
      "ア": "音声信号の最高周波数",
      "イ": "音声信号の最大振幅",
      "ウ": "音声データの再生周波数",
      "エ": "音声データの量子化ビット数"
    },
    "answer": "エ",
    "explanation": "PCMでは毎秒の標本数、1標本の量子化ビット数、チャネル数と時間でデータ量が決まります。44.1 kHzが固定で同じ時間・チャネル数を比べると、選択肢では量子化ビット数が該当します。",
    "choiceExplanations": {
      "ア": "最高周波数は標本化周波数を決める際の条件になります。設問では標本化周波数は既に44.1 kHzです。",
      "イ": "振幅は標本に記録される数値に影響します。同じ量子化ビット数なら、各標本に割り当てるビット数は振幅によらず一定です。",
      "ウ": "再生時の設定は既に記録された各標本のビット数を決めません。",
      "エ": "例えば16ビットなら各標本に16ビット、24ビットなら24ビットを使うので、標本数が同じでも総量が変わります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q15",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 15,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [
      "密結合マルチプロセッサ"
    ],
    "difficulty": 3,
    "question": "コンピュータシステムの構成に関する記述のうち、密結合マルチプロセッサシステムを説明したものはどれか。",
    "choices": {
      "ア": "通常は一方のプロセッサは待機しており，本稼働しているプロセッサが故障すると，待機中のプロセッサに切り替えて処理を続行する。",
      "イ": "複数のプロセッサが磁気ディスクを共用し，それぞれ独立した OS で制御される。ジョブ単位で負荷を分散することで処理能力を向上させる。",
      "ウ": "複数のプロセッサが主記憶を共用し，単一の OS で制御される。システム内のタスクは，基本的にどのプロセッサでも実行できるので，細かい単位で負荷を分散することで処理能力を向上させる。",
      "エ": "並列に接続された 2 台のプロセッサが同時に同じ処理を行い，相互に結果を照合する。1 台のプロセッサが故障すると，それを切り離して処理を続行する。"
    },
    "answer": "ウ",
    "explanation": "密結合構成では各プロセッサが同じ主記憶を使い、単一のOSがタスクを割り振ります。ジョブ全体より細かい単位で負荷を分けられます。",
    "choiceExplanations": {
      "ア": "主系が故障した際に待機系へ切り替える構成で、通常時に複数CPUで負荷を分ける構成の説明ではありません。",
      "イ": "OSがプロセッサごとに独立しているので疎結合構成です。記憶装置の一部を共用しても単一のOSにはなりません。",
      "ウ": "主記憶を共用するプロセッサを一つのOSが管理するので、タスクを複数のCPUに分けられます。",
      "エ": "同じ処理を重複実行して照合する方式の主な目的は故障検出と処理の継続です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q16",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 16,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [
      "直列システムの稼働率"
    ],
    "difficulty": 3,
    "question": "装置 a と b の MTBF と MTTR が表のとおりであるとき，a と b を直列に接続したシステムの稼働率は幾らか。単位　時間\n\n| 装置 | MTBF | MTTR |\n| --- | --- | --- |\n| a | 80 | 20 |\n| b | 180 | 20 |",
    "choices": {
      "ア": "0.72",
      "イ": "0.80",
      "ウ": "0.85",
      "エ": "0.90"
    },
    "answer": "ア",
    "explanation": "装置aの稼働率は80÷100＝0.8、bは180÷200＝0.9です。直列では両方の稼働が必要なので 0.8×0.9＝0.72 です。",
    "choiceExplanations": {
      "ア": "両方が利用可能である確率は各装置の稼働率の積なので0.72です。",
      "イ": "0.80は装置a単体の稼働率です。装置bも動くという条件を入れていません。",
      "ウ": "0.85は二つの稼働率の単純平均です。直列の稼働には同時に動くことが必要です。",
      "エ": "0.90は装置bだけの稼働率です。装置aが止まる時間も含めて計算する必要があります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public",
    "isCalculation": true
  },
  {
    "id": "fe-2011h-am-q17",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 17,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [
      "フールプルーフ"
    ],
    "difficulty": 3,
    "question": "システムの信頼性設計のうち，フールプルーフを採用した設計はどれか。",
    "choices": {
      "ア": "オペレータが不注意による操作誤りを起こさないように，操作の確認などに配慮した設計",
      "イ": "システムの一部に異常や故障が発生したとき，その影響が小さくなるような設計",
      "ウ": "障害の発生を予防できるように，機器の定期保守を組み入れた運用システムの設計",
      "エ": "装置を二重化し，一方が故障してもその装置を切り離してシステムの運用を継続できる設計"
    },
    "answer": "ア",
    "explanation": "フールプルーフは、利用者が誤った操作をしても問題が起きにくいようにする考え方です。確認画面などで誤操作の確定を防ぎます。",
    "choiceExplanations": {
      "ア": "確認操作を設けることで、押し間違いや指定の誤りをそのまま実行する可能性を下げます。",
      "イ": "故障時の影響を抑える発想です。操作ミスの予防に着目した設計ではありません。",
      "ウ": "定期保守は機器の不調を事前に把握して故障を防ぐ活動です。",
      "エ": "冗長構成によって故障後も運転を継続する設計です。運用を続けるための故障対策です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q18",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 18,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [
      "CPUと入出力のスケジューリング"
    ],
    "difficulty": 3,
    "question": "CPU が 1 台で、入出力装置（I/O）が同時動作可能な場合の二つのタスク A、B のスケジューリングは図のとおりであった。この二つのタスクにおいて、入出力装置が CPU と同様に、一つの要求だけを発生順に処理するように変更した場合、両方のタスクが終了するまでの CPU 使用率はおよそ何%か。\n\n【図の処理順】時間は図の目盛りで示す。\n\n- A：CPU 2 → I/O 8 → CPU 3 → I/O 4 → CPU 3\n- B：待ち 2 → CPU 2 → I/O 4 → CPU 2 → I/O 4 → CPU 3",
    "choices": {
      "ア": "43",
      "イ": "50",
      "ウ": "60",
      "エ": "75"
    },
    "answer": "ウ",
    "explanation": "CPUを使用する長さはAが2＋3＋3、Bが2＋2＋3で合計15です。I/Oを発生順に並べ直すと、AのI/Oが2〜10、Bが10〜14、Aが14〜18、Bが18〜22となります。Bの最後のCPU処理が25で終わるので、使用率は15÷25＝60%です。",
    "choiceExplanations": {
      "ア": "CPUの15目盛りに対して43%なら全体はおよそ35目盛りです。CPUはI/O動作中も使えるため、全てのCPUとI/Oの所要時間を直列に足しません。",
      "イ": "50%は終了まで30目盛り掛かったときの値です。最後のI/Oが22で終わり、その後はBのCPU処理3目盛りだけです。",
      "ウ": "I/Oの待ちを織り込んだ二つのタスクの終了は25で、CPUを使用した15目盛りを25で割ると60%です。",
      "エ": "最初の図の全体時間20で15を割ると75%になります。変更後はBのI/OがAの終了待ちになり、分母が20ではなく25です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public",
    "isCalculation": true
  },
  {
    "id": "fe-2011h-am-q19",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 19,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [
      "ボトルネックとTPS"
    ],
    "difficulty": 3,
    "question": "Web サーバとデータベースサーバ各１台で構成されているシステムがある。次の運用条件の場合、このシステムでは最大何 TPS 処理できるか。ここで，各サーバの CPU は，1 個とする。\n\n【運用条件】\n(1)　トランザクションは、Web サーバを経由し、データベースサーバで SQL が実行される。\n(2)　Web サーバでは、1 トランザクション当たり、CPU 時間を 1 ミリ秒使用する。\n(3)　データベースサーバでは、1 トランザクション当たり、データベースの 10 データブロックにアクセスする SQL が実行される。1 データブロックのアクセスに必要なデータベースサーバの CPU 時間は、0.2 ミリ秒である。\n(4)　CPU 使用率の上限は、Web サーバが 70%、データベースサーバが 80% である。\n(5)　トランザクション処理は、CPU 時間だけに依存し、Web サーバとデータベースサーバは互いに独立して処理を行うものとする。",
    "choices": {
      "ア": "400",
      "イ": "500",
      "ウ": "700",
      "エ": "1,100"
    },
    "answer": "ア",
    "explanation": "Webサーバは700 ms÷1 msで700 TPS、DBサーバは800 ms÷(10×0.2 ms)で400 TPSです。全取引が両方を通るので、処理能力の小さいDBサーバで上限が決まります。",
    "choiceExplanations": {
      "ア": "DBサーバは1件に2 ms使い、1秒に稼働できるCPU時間が800 msなので400件です。",
      "イ": "500はDBサーバのCPUが100%使える場合の値です。この問題では80%が上限です。",
      "ウ": "700はWebサーバだけで計算した上限です。その件数ではDBサーバのCPU上限を超えます。",
      "エ": "1100は両サーバの個別上限の和です。1取引を2台で分担するため、両上限を足せません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public",
    "isCalculation": true
  },
  {
    "id": "fe-2011h-am-q20",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 20,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [
      "ページング"
    ],
    "difficulty": 3,
    "question": "ページング方式の説明として、適切なものはどれか。",
    "choices": {
      "ア": "仮想記憶空間と実記憶空間を，固定長の領域に区切り，対応づけて管理する方式",
      "イ": "主記憶装置の異なった領域で実行できるように，プログラムを再配置する方式",
      "ウ": "主記憶装置を，同時に並行して読み書き可能な複数の領域に分ける方式",
      "エ": "補助記憶装置に，複数のレコードをまとめて読み書きする方式"
    },
    "answer": "ア",
    "explanation": "仮想アドレス空間のページを、物理メモリにある同じ大きさのページ枠へ対応づけて管理します。隣り合う仮想ページを、物理メモリ上で離れたページ枠へ配置することもできます。",
    "choiceExplanations": {
      "ア": "固定長のページとページ枠をページ表で対応づける仮想記憶の仕組みです。",
      "イ": "プログラムの再配置の説明です。仮想空間を固定長単位で管理する仕組みは含まれていません。",
      "ウ": "バンクを分けてメモリアクセスを重ねるメモリインタリーブです。",
      "エ": "複数レコードをまとめて補助記憶とやり取りするブロック化です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q21",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 21,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [
      "LRU"
    ],
    "difficulty": 3,
    "question": "LRU アルゴリズムで、ページ置換えの判断基準に用いられる項目はどれか。",
    "choices": {
      "ア": "最後に参照した時刻",
      "イ": "最初に参照した時刻",
      "ウ": "単位時間当たりの参照頻度",
      "エ": "累積の参照回数"
    },
    "answer": "ア",
    "explanation": "LRUは「直近に使った時刻」が最も古いページを置き換えます。最後に使ってからの経過時間で判断します。",
    "choiceExplanations": {
      "ア": "最後の参照時刻が最も早いページを選べば、そのページは他より長い間参照されていません。",
      "イ": "最初に参照した時刻が古いページでも、直前に参照されていればLRUでは優先して追い出しません。",
      "ウ": "一定時間内の頻度による順位は、最後に参照した順序とは一致するとは限りません。",
      "エ": "累積回数による方式では、何度も使われた後に長期間使われていないページが残り得ます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q22",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 22,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [
      "リアルタイムOS"
    ],
    "difficulty": 3,
    "question": "組込みシステムでリアルタイム OS が用いられる理由として，適切なものはどれか。",
    "choices": {
      "ア": "アプリケーションがハングアップしても、データが失われない。",
      "イ": "期待される応答時間内にタスクや割込みを処理するための仕組みが提供される。",
      "ウ": "グラフィカルなユーザインタフェースを容易に利用できる。",
      "エ": "システムのセキュリティが保証される。"
    },
    "answer": "イ",
    "explanation": "組込み機器の制御では、センサや機器の状態変化に期限内に応答することが必要です。リアルタイムOSは優先度に応じたスケジューリングなどで応答を予測できるようにします。",
    "choiceExplanations": {
      "ア": "アプリが停止した際のデータ保持には、永続化や障害回復の仕組みが別に必要です。",
      "イ": "優先タスクの実行や迅速な割込み処理により、定められた応答時間を守るための仕組みを提供します。",
      "ウ": "GUIを使うための描画機能と、制御の応答期限を守る仕組みは別の要件です。",
      "エ": "セキュリティには認証やアクセス制御などが必要です。リアルタイム性は処理時刻・期限に関する特性です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q23",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 23,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [
      "コンパイルと実行時間"
    ],
    "difficulty": 3,
    "question": "Java などのバイトコードプログラムをインタプリタで実行する方法と、コンパイルしてから実行する方法を、次の条件で比較するとき、およそ何行以上のバイトコードであれば、コンパイル方式の方がインタプリタ方式よりも処理時間（コンパイル時間も含む）が短くなるか。\n\n【条件】\n(1)　実行時間はプログラムの行数に比例する。\n(2)　同じ 100 行のバイトコードのプログラムをインタプリタで実行すると 0.2 秒掛かり，コンパイルしてから実行すると 0.003 秒掛かる。\n(3)　コンパイル時間は 100 行当たり 0.1 秒掛かる。\n(4)　コンパイル方式の場合は，プログラムの行数に関係なくファイル入出力，コンパイラ起動などのために常に 0.15 秒のオーバヘッドが掛かる。\n(5)　プログラムファイルのダウンロード時間など，そのほかの時間は無視して考える。",
    "choices": {
      "ア": "50",
      "イ": "75",
      "ウ": "125",
      "エ": "155"
    },
    "answer": "エ",
    "explanation": "行数をnとすると、インタプリタは0.002n秒、コンパイル方式は0.15＋0.00103n秒です。後者が短くなるのは n＞0.15÷0.00097、すなわち約154.64を超えるときです。",
    "choiceExplanations": {
      "ア": "50行ではインタプリタが0.1秒で、コンパイル方式は固定費の0.15秒だけでもそれを超えます。",
      "イ": "75行ではインタプリタは0.15秒です。コンパイル方式には0.15秒の固定費に加え、行数に比例する費用が掛かります。",
      "ウ": "125行では0.25秒に対し、コンパイル方式は0.27875秒なのでまだ遅くなります。",
      "エ": "155行で0.31秒に対して約0.30965秒となり、コンパイル方式が短くなります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public",
    "isCalculation": true
  },
  {
    "id": "fe-2011h-am-q24",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 24,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [
      "偶数パリティ"
    ],
    "difficulty": 3,
    "question": "4ビットの入力データに対し，1の入力数が0個又は偶数個のとき出力が1に，奇数個のとき出力が0になる回路はどれか。\n\n各回路は、四つの入力を二つずつに分けて、それぞれを排他的論理和（XOR）に入力する。選択肢は二つのXORの出力を受ける最後の素子を表す。",
    "choices": {
      "ア": "論理積（AND）",
      "イ": "否定論理和（NOR）",
      "ウ": "排他的論理和（XOR）",
      "エ": "論理一致（XNOR）"
    },
    "answer": "エ",
    "explanation": "二つの入力組のXORは、それぞれの組の1の個数が奇数なら1です。全体の1が偶数となるのは、両組がともに偶数か、ともに奇数のときです。二つのXOR出力の一致を調べるにはXNORを使います。",
    "choiceExplanations": {
      "ア": "最終段がANDだと、全入力が0で中間出力は二つとも0となり、最終出力も0です。偶数の条件を満たしません。",
      "イ": "最終段がNORだと、例えば入力が01と01のときに二つのXOR出力がともに1となって出力は0です。全体の1は2個なので出力は1であるべきです。",
      "ウ": "最終段のXORは全体の1が奇数のときに1を出します。設問で必要な出力はその逆です。",
      "エ": "最終段がXNORなので、二つのXOR出力がともに0か、ともに1のときに1を出します。どちらも全体の1の個数は偶数です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q25",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 25,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [
      "半加算器"
    ],
    "difficulty": 3,
    "question": "図に示す1けたの2進数 x と y を加算し、z（和の1けた目）及び c（けた上げ）を出力する半加算器において、A と B の素子の組合せとして、適切なものはどれか。\n\n| 素子 | 入力 | 出力 |\n| --- | --- | --- |\n| A | x、y | z |\n| B | x、y | c |",
    "choices": {
      "ア": "A：排他的論理和 ／ B：論理積",
      "イ": "A：否定論理積 ／ B：否定論理和",
      "ウ": "A：否定論理和 ／ B：排他的論理和",
      "エ": "A：論理積 ／ B：論理和"
    },
    "answer": "ア",
    "explanation": "入力が01または10のときに和の下位桁zが1になり、11のときだけけた上げcが1になります。したがってAはXOR、BはANDです。",
    "choiceExplanations": {
      "ア": "XORは入力が異なる場合にz＝1を、ANDは両方が1の場合にc＝1を出力します。",
      "イ": "入力00でNANDもNORも1になります。0＋0で和やけた上げを1にするのは誤りです。",
      "ウ": "NORでは入力00で下位桁が1になります。さらにXORでは入力11でけたを上げられません。",
      "エ": "ANDでは入力01で下位桁が0になり、ORでは入力01でけた上げが1になります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q26",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 26,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [
      "チャタリング"
    ],
    "difficulty": 3,
    "question": "機械式接点の押しボタンスイッチを１回押すことに対して，押してから数ミリ秒の間，複数回のON，OFFが発生する現象はどれか。",
    "choices": {
      "ア": "サンプリング",
      "イ": "シェアリング",
      "ウ": "チャタリング",
      "エ": "バッファリング"
    },
    "answer": "ウ",
    "explanation": "機械式接点が押下直後に弾むと、一回の操作でも短い間だけ接触と開放を繰り返します。この現象がチャタリングです。",
    "choiceExplanations": {
      "ア": "サンプリングは連続信号から一定の間隔などで値を取得する操作です。",
      "イ": "シェアリングは資源を共有することです。接点の不安定な切替えを示す名称ではありません。",
      "ウ": "押下直後の接点の跳ね返りによりONとOFFが何度も生じる現象です。",
      "エ": "バッファリングはデータを一時的に貯めて転送速度などの差を吸収する処理です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q27",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 27,
    "type": "multiple-choice",
    "category": "データベース",
    "topicTags": [
      "マスタと過去の集計粒度"
    ],
    "difficulty": 3,
    "question": "ある企業では，顧客マスタファイル，商品マスタファイル，担当者マスタファイル及び当月受注ファイルを基にして，月次で受注実績を把握している。各ファイルの項目が表のとおりであるとき，これら四つのファイルを使用して当月分と直前の３か月分の出力が可能な受注実績はどれか。\n\n| ファイル | 項目 | 備考 |\n| --- | --- | --- |\n| 顧客マスタファイル | 顧客コード，名称，担当者コード， 前月受注額，２か月前受注額，３か月前受注額 | 各顧客の担当者は１人 |\n| 商品マスタファイル | 商品コード，名称， 前月受注額，２か月前受注額，３か月前受注額 | ―――― |\n| 担当者マスタファイル | 担当者コード，氏名 | ―――― |\n| 当月受注ファイル | 顧客コード，商品コード，受注額 | 当月の合計受注額 |",
    "choices": {
      "ア": "顧客別の商品別受注実績",
      "イ": "商品別の顧客別受注実績",
      "ウ": "商品別の担当者別受注実績",
      "エ": "担当者別の顧客別受注実績"
    },
    "answer": "エ",
    "explanation": "過去3か月の受注額は顧客マスタと商品マスタにそれぞれの粒度でしか残りません。顧客ごとに担当者コードがあるため、過去の顧客別額を担当者別に集計できます。",
    "choiceExplanations": {
      "ア": "顧客と商品を組み合わせた明細は当月分しかなく、顧客別額から商品への内訳は復元できません。",
      "イ": "商品別の過去額は分かりますが、その額をどの顧客が注文したかは残っていません。",
      "ウ": "商品別の過去額には担当者の区分がなく、担当者別に配分するための対応が得られません。",
      "エ": "当月分は受注ファイルを顧客別にまとめ、過去分は顧客マスタの月別額を使います。担当者コードで両方を分類できます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q28",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 28,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [
      "ベクトル画像"
    ],
    "difficulty": 3,
    "question": "ドローソフトを説明したものはどれか。",
    "choices": {
      "ア": "関連する複数の静止画を入力すると、静止画間の差分を順に変化させながら表示していくことで、簡易な動画のように表現することができる。",
      "イ": "図形や線などを部品として、始点、方向、長さの要素によって描画していく。また、これらの部品の変形や組合せで効率的に図形を描画していくことができる。",
      "ウ": "マウスを使ってカーソルを筆先のように動かして、画面上に絵を描いていく。出来上がった絵はビットマップ画像として保管することができる。",
      "エ": "文字や静止画データ、動画データ、音声データなど複数の素材をシナリオに沿って編集、配置し、コンテンツに仕上げることができる。"
    },
    "answer": "イ",
    "explanation": "ドローソフトは図形を座標や方向などの情報で表現します。図形ごとに形状を変更したり移動したりできます。",
    "choiceExplanations": {
      "ア": "静止画の変化を連続表示するのはアニメーションの作り方です。",
      "イ": "線・図形を個別の部品として保持するベクトル方式なので、あとでも変形や組合せを行えます。",
      "ウ": "画面上の画素を塗ってビットマップとして保存するのはペイントソフトの操作です。",
      "エ": "複数メディアを構成して作品にするのはマルチメディアのオーサリングです。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q29",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 29,
    "type": "multiple-choice",
    "category": "データベース",
    "topicTags": [
      "UMLの多重度"
    ],
    "difficulty": 3,
    "question": "UML を用いて表した図のデータモデルの多重度の説明のうち，適切なものはどれか。\n\n【図】組織と社員の間に関連線があり、組織側の多重度は1、社員側の多重度は1..*である。",
    "choices": {
      "ア": "社員が１人も所属しない組織は存在しない。",
      "イ": "社員は必ずしも組織に所属しなくてもよい。",
      "ウ": "社員は複数の組織に所属することができる。",
      "エ": "一つの組織に複数の社員は所属できない。"
    },
    "answer": "ア",
    "explanation": "組織から見た社員の多重度は1以上、社員から見た組織の多重度は1です。各組織に最低一人の社員が必要です。",
    "choiceExplanations": {
      "ア": "社員側の下限が1なので、社員が一人もいない組織はこのモデルで表せません。",
      "イ": "組織側の多重度が1なので、社員には所属先が必須です。",
      "ウ": "組織側の多重度が1なので、社員に二つ以上の所属先を割り当てられません。",
      "エ": "社員側は上限が指定されていないので、一つの組織に複数人が所属できます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q30",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 30,
    "type": "multiple-choice",
    "category": "データベース",
    "topicTags": [
      "SQLの論理条件"
    ],
    "difficulty": 3,
    "question": "次の表は，営業担当者のある年度の販売実績である。この表の第１期から第４期の販売金額の平均が4,000万円以上で，どの期でも3,000万円以上販売している営業担当者の名前を求めるSQL文として，適切なものはどれか。ここで，金額の単位は千円とする。\n\n販売実績\n\n| 番号 | 名前 | 第1期 | 第2期 | 第3期 | 第4期 |\n| --- | --- | --- | --- | --- | --- |\n| 123 | 山田　一郎 | 29,600 | 31,900 | 36,600 | 41,500 |\n| 594 | 鈴木　太郎 | 43,500 | 45,300 | 30,400 | 46,400 |\n| 612 | 佐藤　花子 | 49,600 | 39,400 | 42,300 | 51,100 |\n| … | … | … | … | … | … |",
    "choices": {
      "ア": "SELECT 名前 FROM 販売実績\n　　WHERE (第１期 + 第２期 + 第３期 + 第４期) / ４ >= 40000 OR\n　　　　第１期 >= 30000 OR 第２期 >= 30000 OR\n　　　　第３期 >= 30000 OR 第４期 >= 30000",
      "イ": "SELECT 名前 FROM 販売実績\n　　WHERE (第１期 + 第２期 + 第３期 + 第４期) >= 40000 AND\n　　　　第１期 >= 30000 AND 第２期 >= 30000 AND\n　　　　第３期 >= 30000 AND 第４期 >= 30000",
      "ウ": "SELECT　名前　FROM 販売実績 WHERE　第1期 > 40000 OR 第2期 > 40000 OR\n第3期 > 40000 OR 第4期 > 40000 AND\n第1期 >= 30000 OR 第2期 >= 30000 OR\n第3期 >= 30000 OR 第4期 >= 30000",
      "エ": "SELECT 名前 FROM 販売実績\n　　WHERE（第1期 + 第2期 + 第3期 + 第4期） >= 160000 AND\n　　　　第1期 >= 30000 AND 第2期 >= 30000 AND\n　　　　第3期 >= 30000 AND 第4期 >= 30000"
    },
    "answer": "エ",
    "explanation": "千円単位なので、平均4,000万円以上は合計160,000以上です。そこに各期30,000以上の条件四つをすべてANDで結びます。",
    "choiceExplanations": {
      "ア": "ORで結ぶと、平均が不足していても一つの期が30,000以上なら選ばれてしまいます。",
      "イ": "40,000を合計の下限にすると平均の検査になりません。4期分なので合計の下限は160,000です。",
      "ウ": "ある期が40,000を超えるかを見ても、4期の平均が40,000以上とは限りません。ORの使用で全期の下限も保証できません。",
      "エ": "4期合計160,000以上と全期30,000以上をANDで結んでいるため、二つの要件を満たします。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q31",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 31,
    "type": "multiple-choice",
    "category": "データベース",
    "topicTags": [
      "SQLビューの抽出条件"
    ],
    "difficulty": 3,
    "question": "“商品”表のデータが次の状態のとき、【ビュー定義】で示すビュー“収益商品”の行数が減少する更新処理はどれか。\n\n商品\n\n| 商品コード | 品名 | 型式 | 売値 | 仕入値 |\n| --- | --- | --- | --- | --- |\n| S001 | T | T2003 | 150,000 | 100,000 |\n| S003 | S | S2003 | 200,000 | 170,000 |\n| S005 | R | R2003 | 140,000 | 80,000 |\n\n【ビュー定義】\n\n```sql\nCREATE VIEW 収益商品\nAS SELECT * FROM 商品\nWHERE 売値 - 仕入値 >= 40000\n```",
    "choices": {
      "ア": "商品コードが S001 の売値を 130,000 に更新する。",
      "イ": "商品コードが S003 の仕入値を 150,000 に更新する。",
      "ウ": "商品コードが S005 の売値を 130,000 に更新する。",
      "エ": "商品コードが S005 の仕入値を 90,000 に更新する。"
    },
    "answer": "ア",
    "explanation": "ビューは売値と仕入値の差が40,000以上の行を表示します。S001の差を50,000から30,000に下げると、該当行が一つ消えます。",
    "choiceExplanations": {
      "ア": "S001は更新後に130,000−100,000＝30,000となり、ビューに表示されなくなります。",
      "イ": "S003は200,000−150,000＝50,000になり、これまで条件外だった行が加わります。",
      "ウ": "S005の差は更新後も130,000−80,000＝50,000で条件を満たします。",
      "エ": "S005の差は140,000−90,000＝50,000なので、ビューに残ります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q32",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 32,
    "type": "multiple-choice",
    "category": "データベース",
    "topicTags": [
      "JDBC"
    ],
    "difficulty": 3,
    "question": "Java のアプリケーションプログラムがデータベースにアクセスするための標準的な API（Application Program Interface）はどれか。",
    "choices": {
      "ア": "HTML",
      "イ": "Java VM",
      "ウ": "JDBC",
      "エ": "SQL"
    },
    "answer": "ウ",
    "explanation": "JDBCはJavaアプリケーションがデータベースへ接続し、SQLを実行して結果を取得する標準的なインタフェースです。",
    "choiceExplanations": {
      "ア": "HTMLはWeb文書の構造を記述するマークアップ言語です。",
      "イ": "Java VMはJavaバイトコードの実行環境です。データベースへのアクセス用APIは別に用意されています。",
      "ウ": "Javaのコードから接続や問合せのための操作を呼び出すためのAPIがJDBCです。",
      "エ": "SQLはデータベースへの指示を表す言語で、Javaで接続や結果取得を行うAPIの名称はJDBCです。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q33",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 33,
    "type": "multiple-choice",
    "category": "データベース",
    "topicTags": [
      "トランザクションログ"
    ],
    "difficulty": 3,
    "question": "データベースの更新前や更新後の値を書き出して、データベースの更新記録として保存するファイルはどれか。",
    "choices": {
      "ア": "ダンプファイル",
      "イ": "チェックポイントファイル",
      "ウ": "バックアップファイル",
      "エ": "ログファイル"
    },
    "answer": "エ",
    "explanation": "更新ログは変更前後の値などを記録するため、障害回復で更新のやり直しや取消しを行う根拠になります。例えば在庫数を10から8に更新した記録があれば、取引が取り消されたときに元の10へ戻せます。",
    "choiceExplanations": {
      "ア": "ダンプはある時点の内容を一括で出力したものです。各更新の変更前後を時系列に記録する目的とは異なります。",
      "イ": "チェックポイントは障害回復の開始位置を絞る目印です。各更新の詳細はログに記録します。",
      "ウ": "バックアップはある時点のデータを保存したものです。その後の変更の履歴を追う用途ではログを使います。",
      "エ": "更新した順に履歴を残すログファイルが該当します。更新前後の値はロールバックやロールフォワードに使えます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q34",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 34,
    "type": "multiple-choice",
    "category": "データベース",
    "topicTags": [
      "外部キー"
    ],
    "difficulty": 3,
    "question": "関係データベースにおいて、外部キー定義を行う目的として、適切なものはどれか。",
    "choices": {
      "ア": "関係する相互のテーブルにおいて、レコード間の参照一貫性が維持される制約をもたせる。",
      "イ": "関係する相互のテーブルの格納場所を近くに配置することによって、検索、更新を高速に行う。",
      "ウ": "障害によって破壊されたレコードを、テーブル間の相互の関係から可能な限り復旧させる。",
      "エ": "レコードの削除、追加の繰返しによる、レコード格納エリアの虫食い状態を防止する。"
    },
    "answer": "ア",
    "explanation": "注文表の顧客番号を、顧客表の顧客番号を参照する外部キーにすると、参照先の顧客表に存在しない顧客番号を、参照元の注文表に登録することを防げます。これによって注文表と顧客表の参照整合性が保たれます。",
    "choiceExplanations": {
      "ア": "注文表の顧客番号が実在する顧客を参照するように、表同士の参照整合性を維持できます。",
      "イ": "物理的な配置による高速化は記憶領域や索引の設計に関係します。外部キーは値の関係を制約します。",
      "ウ": "破損したレコードの回復にはバックアップやログが必要です。制約だけから失われた値を復元することはできません。",
      "エ": "空き領域の分断は物理的な格納管理の問題です。外部キーは参照の一貫性を扱います。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q35",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 35,
    "type": "multiple-choice",
    "category": "データベース",
    "topicTags": [
      "データディクショナリ"
    ],
    "difficulty": 3,
    "question": "DBMS が管理するデータ、利用者、プログラムに関する情報、及びそれらの間の関係を保持するデータの集合体はどれか。",
    "choices": {
      "ア": "データウェアハウス",
      "イ": "データディクショナリ",
      "ウ": "データマート",
      "エ": "データマイニング"
    },
    "answer": "イ",
    "explanation": "データディクショナリは、表や列の定義、利用者と権限、プログラムとデータの関係といったメタデータを保持します。",
    "choiceExplanations": {
      "ア": "データウェアハウスは分析するために業務データを集約した蓄積場所です。",
      "イ": "データそのものではなく、その構造や利用者、関係などを整理してDBMSに提供します。",
      "ウ": "データマートは特定部門などの分析目的に絞った業務データの集まりです。",
      "エ": "データマイニングは蓄積データから規則や傾向を見つける分析手法です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q36",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 36,
    "type": "multiple-choice",
    "category": "ネットワーク",
    "topicTags": [
      "ポート番号"
    ],
    "difficulty": 3,
    "question": "TCP 及び UDP のプロトコル処理において，通信相手のアプリケーションを識別するために使用されるものはどれか。",
    "choices": {
      "ア": "MAC アドレス",
      "イ": "シーケンス番号",
      "ウ": "プロトコル番号",
      "エ": "ポート番号"
    },
    "answer": "エ",
    "explanation": "TCPとUDPは送信元・宛先のポート番号を持ちます。宛先ホストに届いたデータを適切なサービスや通信の受け口へ渡すときに使います。",
    "choiceExplanations": {
      "ア": "MACアドレスはデータリンク層で通信相手のインタフェースを指定します。",
      "イ": "シーケンス番号はTCPのデータ順序や欠落の把握に用います。サービスの識別子ではありません。",
      "ウ": "IPのプロトコル番号はペイロードがTCP、UDPなどのどのプロトコルかを示します。",
      "エ": "同じホストで動く複数のサービスを区別する値がポート番号です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q37",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 37,
    "type": "multiple-choice",
    "category": "ネットワーク",
    "topicTags": [
      "CSMA/CD"
    ],
    "difficulty": 3,
    "question": "CSMA/CD方式のLANに接続されたノードの送信動作に関する記述として，適切なものはどれか。",
    "choices": {
      "ア": "各ノードに論理的な順位付けを行い、送信権を順次受け渡し、これを受け取ったノードだけが送信を行う。",
      "イ": "各ノードは伝送媒体が使用中かどうかを調べ、使用中でなければ送信を行う。衝突を検出したらランダムな時間経過後に再度送信を行う。",
      "ウ": "各ノードを環状に接続して、送信権を制御するための特殊なフレームを巡回させ、これを受け取ったノードだけが送信を行う。",
      "エ": "タイムスロットを割り当てられたノードだけが送信を行う。"
    },
    "answer": "イ",
    "explanation": "共有型イーサネットでは媒体が空いているか調べてから送信します。衝突を検出したら送信をいったん止め、ランダムな待ち時間の後に再試行します。",
    "choiceExplanations": {
      "ア": "順番に送信権を回す方式では、送信してよいノードを明示的に選びます。",
      "イ": "キャリア検知、共有媒体へのアクセス、衝突検出と再送の三つがCSMA/CDに対応します。",
      "ウ": "環にトークンを回して送信権を管理する方式はトークンリングです。",
      "エ": "割り当てた時間枠で送信する方式は時分割多元接続で、衝突検出に基づく手順ではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q38",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 38,
    "type": "multiple-choice",
    "category": "ネットワーク",
    "topicTags": [
      "リピータ"
    ],
    "difficulty": 3,
    "question": "LAN において、伝送距離を延長するために伝送路の途中でデータの信号波形を増幅・整形して、物理層での中継を行う装置はどれか。",
    "choices": {
      "ア": "スイッチングハブ（レイヤ２スイッチ）",
      "イ": "ブリッジ",
      "ウ": "リピータ",
      "エ": "ルータ"
    },
    "answer": "ウ",
    "explanation": "リピータは物理層で信号の波形を整えて送り直します。フレームやIPアドレスの内容を解析せずに信号が届く距離を延ばせます。",
    "choiceExplanations": {
      "ア": "レイヤ2スイッチはMACアドレスで出力ポートを決め、フレームを転送します。",
      "イ": "ブリッジはデータリンク層でセグメントを接続し、フレームを判断して中継します。",
      "ウ": "受け取った信号の波形を再生することが役割なので、設問の物理層中継に当てはまります。",
      "エ": "ルータはネットワーク層で宛先IPアドレスなどをもとにパケットの経路を選びます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q39",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 39,
    "type": "multiple-choice",
    "category": "ネットワーク",
    "topicTags": [
      "DHCP"
    ],
    "difficulty": 3,
    "question": "DHCP の説明として，適切なものはどれか。",
    "choices": {
      "ア": "IPアドレスの設定を自動化するためのプロトコルである。",
      "イ": "ディレクトリサービスにアクセスするためのプロトコルである。",
      "ウ": "電子メールを転送するためのプロトコルである。",
      "エ": "プライベートIPアドレスをグローバルIPアドレスに変換するためのプロトコルである。"
    },
    "answer": "ア",
    "explanation": "DHCPは端末にIPアドレスなどのネットワーク設定を貸し出すプロトコルです。端末ごとの手作業による設定を省けます。",
    "choiceExplanations": {
      "ア": "サーバがIPアドレスやサブネットマスクなどの値を端末へ配布します。",
      "イ": "ディレクトリサービスへの標準的なアクセスにはLDAPが使われます。",
      "ウ": "サーバ間で電子メールを転送する代表的なプロトコルはSMTPです。",
      "エ": "アドレスの変換を行うのはNATなどの機能です。DHCPで行うのは端末への設定配布です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q40",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 40,
    "type": "multiple-choice",
    "category": "ネットワーク",
    "topicTags": [
      "NTP"
    ],
    "difficulty": 3,
    "question": "NTP（Network Time Protocol）の用途に関する記述として、最も適切なものはどれか。",
    "choices": {
      "ア": "クライアントサーバシステムでの業務プログラムの応答時間を正確に測定する。",
      "イ": "タイムサーバを利用して、ネットワーク上の各PCの時刻を合わせる。",
      "ウ": "ファイルサーバに格納されている共用ファイルの更新時刻によって、最新かどうかを判断する。",
      "エ": "メールサーバで電子メールを受信した時刻を比較して、未読の電子メールを転送する。"
    },
    "answer": "イ",
    "explanation": "クライアントはタイムサーバから得る時刻と通信遅延の情報を用いて自分の時計を合わせます。複数の端末の時刻をそろえるのがNTPの用途です。",
    "choiceExplanations": {
      "ア": "アプリの応答時間は、要求を送ってから応答が届くまでの所要時間として計測します。時計を合わせるNTPの直接の測定対象ではありません。",
      "イ": "ネットワーク上の時刻参照先を使って、各PCの時計を同期する目的に合います。",
      "ウ": "ファイル更新時刻は鮮度を比較する指標です。ファイルの版を選ぶ処理はNTPの役割には含まれません。",
      "エ": "NTPは端末の時計を合わせます。メール本文の転送や未読の管理はメールシステムで行います。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q41",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 41,
    "type": "multiple-choice",
    "category": "ネットワーク",
    "topicTags": [
      "TELNET"
    ],
    "difficulty": 3,
    "question": "TCP/IP ネットワークで利用されるプロトコルのうち、ホストにリモートログインし、遠隔操作ができる仮想端末機能を提供するものはどれか。",
    "choices": {
      "ア": "FTP",
      "イ": "HTTP",
      "ウ": "SMTP",
      "エ": "TELNET"
    },
    "answer": "エ",
    "explanation": "TELNETはTCP/IP上で遠隔端末を利用するために設計されました。認証や通信の保護には暗号化されたSSHを使うのが現在の一般的な運用です。",
    "choiceExplanations": {
      "ア": "FTPはファイルを転送するプロトコルで、対話的な仮想端末を提供する用途とは異なります。",
      "イ": "HTTPはWebリソースを要求して応答を受け取るためのプロトコルです。",
      "ウ": "SMTPは電子メールの配送を扱います。遠隔端末の画面や入力は扱いません。",
      "エ": "遠隔のホストへ端末からログインして対話的な操作を行うためのプロトコルです。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q42",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 42,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [
      "RSA"
    ],
    "difficulty": 3,
    "question": "非常に大きな数の素因数分解が困難なことを利用した公開鍵暗号方式はどれか。",
    "choices": {
      "ア": "AES",
      "イ": "DSA",
      "ウ": "IDEA",
      "エ": "RSA"
    },
    "answer": "エ",
    "explanation": "RSAは大きな素数の積を使った公開鍵方式です。積から元の素数を求める大きな整数の素因数分解が困難であることが安全性の根拠に関係します。",
    "choiceExplanations": {
      "ア": "AESは同じ秘密鍵で暗号化と復号を行う共通鍵方式です。",
      "イ": "DSAは離散対数問題を利用するディジタル署名方式です。",
      "ウ": "IDEAは共通鍵ブロック暗号で、素因数分解を利用する公開鍵方式ではありません。",
      "エ": "公開情報の一部として素数の積を使うRSAが該当します。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q43",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 43,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [
      "バイオメトリクス"
    ],
    "difficulty": 3,
    "question": "認証デバイスに関する記述のうち，適切なものはどれか。",
    "choices": {
      "ア": "IEEE 802.1X では、ディジタル証明書や利用者 ID、パスワードを格納する USB キーは、200k バイト以上のメモリを内蔵することを規定している。",
      "イ": "安定した大容量の電力を必要とする高度な処理には、接触型 IC カードよりも非接触型 IC カードの方が適している。",
      "ウ": "虹彩認証では、成人には虹彩の経年変化がないので、認証デバイスでのパターン更新がほとんど不要である。",
      "エ": "静電容量方式の指紋認証デバイスでは、LED 照明を設置した室内において正常に認証できなくなる可能性がある。"
    },
    "answer": "ウ",
    "explanation": "虹彩の模様は成人では比較的安定しています。そのため、経年変化だけを理由に登録した特徴パターンを頻繁に更新する必要は通常ありません。",
    "choiceExplanations": {
      "ア": "IEEE 802.1Xはポートに基づくネットワークアクセス制御の規格で、このようなUSBキーの最小容量を定めていません。",
      "イ": "カード自身が電源を持たない場合、接触型は端子から給電できるので安定した電力を得やすくなります。",
      "ウ": "成人の虹彩模様は一般に安定しており、認証に使う特徴量の更新頻度を低くできます。",
      "エ": "静電容量方式は指の凹凸による容量の差を検出します。照明による光の変化の影響を受けやすいのは光学方式です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q44",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 44,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [
      "パケットフィルタリング"
    ],
    "difficulty": 3,
    "question": "社内ネットワークとインターネットの接続点にパケットフィルタリング型ファイアウォールを設置して，社内ネットワーク上のPCからインターネット上のWebサーバ（ポート番号80）にアクセスできるようにするとき，フィルタリングで許可するルールの適切な組合せはどれか。\n\n各選択肢のポート番号は「送信元 → あて先」の順に示す。",
    "choices": {
      "ア": "PC → Webサーバ：80 → 1024以上 ／ Webサーバ → PC：80 → 1024以上",
      "イ": "PC → Webサーバ：80 → 1024以上 ／ Webサーバ → PC：1024以上 → 80",
      "ウ": "PC → Webサーバ：1024以上 → 80 ／ Webサーバ → PC：80 → 1024以上",
      "エ": "PC → Webサーバ：1024以上 → 80 ／ Webサーバ → PC：1024以上 → 80"
    },
    "answer": "ウ",
    "explanation": "ブラウザの要求はPCの動的ポートからサーバの80番へ向かいます。応答は送信元と宛先の組を逆にして、サーバの80番からPCの動的ポートへ戻ります。",
    "choiceExplanations": {
      "ア": "応答のポートは合っていますが、要求の宛先を80番にしないとWebサーバのHTTPサービスへ届きません。",
      "イ": "要求と応答の両方でクライアント側とサービス側のポートが逆になっています。",
      "ウ": "要求はPCの1024以上からサーバの80番、応答はサーバの80番からPCの1024以上になる組合せです。",
      "エ": "要求は合いますが、応答時に使う80番は送信元のサーバ側です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q45",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 45,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [
      "電子透かし"
    ],
    "difficulty": 3,
    "question": "画像などのディジタルコンテンツが，不正にコピーされて転売されたものであるかを判別できる対策はどれか。",
    "choices": {
      "ア": "タイムスタンプ",
      "イ": "電子透かし",
      "ウ": "電子保存",
      "エ": "配達証明"
    },
    "answer": "イ",
    "explanation": "コンテンツに配布先などの識別情報を埋め込むと、見つかった複製から配布元の手がかりを得られます。この用途に対応するのが電子透かしです。",
    "choiceExplanations": {
      "ア": "タイムスタンプはデータの存在時刻や、その後の変更の有無を示すために使います。配布経路の識別情報は埋め込みません。",
      "イ": "見た目に影響しにくい形で識別情報を画像に持たせれば、その情報を複製から検出できる場合があります。",
      "ウ": "電子保存は資料を電子データとして保持する行為です。転売された複製との関係はそれだけでは追えません。",
      "エ": "配達証明は配達が行われたことを証明する方法で、コンテンツに識別情報を埋め込む技術ではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q46",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 46,
    "type": "multiple-choice",
    "category": "開発技術",
    "topicTags": [
      "E-R図"
    ],
    "difficulty": 3,
    "question": "E-R図で表せるものはどれか。",
    "choices": {
      "ア": "エンティティ間の関連",
      "イ": "エンティティの型とインスタンスの関連",
      "ウ": "データとプロセスの関連",
      "エ": "プロセス間の関連"
    },
    "answer": "ア",
    "explanation": "E-R図では、顧客や商品などのエンティティと、顧客が注文するなどのエンティティ間の関連を表します。例えば一人の顧客が複数の注文を行う関係は、顧客と注文を1対多で結ぶことで表せます。",
    "choiceExplanations": {
      "ア": "エンティティ同士を関連線で結び、1対多などの関係を表現できます。",
      "イ": "エンティティ型は複数のインスタンスに共通する定義です。型と個々の実例の対応そのものを関連として描く図ではありません。",
      "ウ": "プロセスがどのデータを入力・出力するかは、DFDなどでデータの流れとして示します。",
      "エ": "プロセス間の順序や制御関係は、処理の流れを扱う図で表します。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q47",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 47,
    "type": "multiple-choice",
    "category": "開発技術",
    "topicTags": [
      "ウォークスルー"
    ],
    "difficulty": 3,
    "question": "設計上の誤りを早期に発見することを目的として、作成者と複数の関係者が設計書をレビューする方法はどれか。",
    "choices": {
      "ア": "ウォークスルー",
      "イ": "机上デバッグ",
      "ウ": "トップダウンテスト",
      "エ": "並行シミュレーション"
    },
    "answer": "ア",
    "explanation": "作成者が設計書の内容を説明し、関係者がその設計に沿って読み進めながら疑問点を挙げるレビューです。実装前に矛盾や抜けを見つけられます。",
    "choiceExplanations": {
      "ア": "作成者を含む関係者が設計内容をたどって確認する手順がウォークスルーです。",
      "イ": "机上デバッグはプログラムの変数や実行経路を手で追って挙動を確認する方法です。",
      "ウ": "上位モジュールから順に結合して動作を確認するテスト方式です。",
      "エ": "並行シミュレーションでは比較する処理を走らせて結果を調べます。設計書を共同で読むレビューとは目的と手段が異なります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q48",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 48,
    "type": "multiple-choice",
    "category": "開発技術",
    "topicTags": [
      "オブジェクト指向と継承"
    ],
    "difficulty": 3,
    "question": "オブジェクト指向の特徴はどれか。",
    "choices": {
      "ア": "オブジェクト指向では、抽象化の対象となるオブジェクトに対する操作をあらかじめ指定しなければならない。",
      "イ": "カプセル化によって、オブジェクト間の相互依存性を高めることができる。",
      "ウ": "クラスの変更を行う場合には、そのクラスの上位にあるすべてのクラスの変更が必要となる。",
      "エ": "継承という概念によって、モデルの拡張や変更の際に変更箇所を局所化できる。"
    },
    "answer": "エ",
    "explanation": "継承では共通の属性と処理を基底クラスに置き、追加や違いを派生クラスに記述できます。派生クラス固有の変更をそのクラスへ局所化できます。",
    "choiceExplanations": {
      "ア": "オブジェクトが担う処理は分析・設計の中で判断します。対象の抽象化に先立ってすべての操作を確定する要件はありません。",
      "イ": "内部のデータや実装を隠し、公開した操作だけに依存させるため、カプセル化は相互依存を抑える方向に働きます。",
      "ウ": "派生クラス固有の処理を変更しても、通常は継承元やその上位のクラスへは波及しません。",
      "エ": "基底クラスの機能を使いながら派生クラスで必要な処理だけを追加・上書きでき、変更範囲が絞れます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q49",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 49,
    "type": "multiple-choice",
    "category": "開発技術",
    "topicTags": [
      "ホワイトボックステスト"
    ],
    "difficulty": 3,
    "question": "ホワイトボックステストの説明として，適切なものはどれか。",
    "choices": {
      "ア": "外部仕様に基づいてテストデータを作成する。",
      "イ": "同値分割の技法を使用してテストデータを作成する。",
      "ウ": "内部構造に基づいてテストデータを作成する。",
      "エ": "入力と出力の関係からテストデータを作成する。"
    },
    "answer": "ウ",
    "explanation": "ホワイトボックステストでは、コード内の分岐や条件、実行経路を調べ、必要な経路を通るようにテストデータを作ります。",
    "choiceExplanations": {
      "ア": "外部仕様に記された機能を根拠にテストするのはブラックボックステストの考え方です。",
      "イ": "同値分割は同じ動作が期待される入力群から代表値を選びます。内部経路を基準とする手法ではありません。",
      "ウ": "分岐の両方向を通るような入力を選ぶなど、内部構造を根拠とするので該当します。",
      "エ": "入力と期待出力だけを見て設計するなら、内部実装の知識を前提にしないブラックボックステストです。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q50",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 50,
    "type": "multiple-choice",
    "category": "開発技術",
    "topicTags": [
      "ソフトウェア構成管理"
    ],
    "difficulty": 3,
    "question": "ソフトウェア開発において，構成管理に起因しない問題はどれか。",
    "choices": {
      "ア": "開発者が定められた改版手続に従わずにプログラムを修正したので、今まで動作していたプログラムが不正な動作をする。",
      "イ": "システムテストにおいて，単体テストレベルのバグが多発して，開発が予定どおり進捗しない。",
      "ウ": "仕様書，設計書及びプログラムの版数が対応付けられていないので，プログラム修正時にソースプログラムを解析しないと，修正すべきプログラムが特定できない。",
      "エ": "一つのプログラムから多数の派生プログラムが作られているが，派生元のプログラム修正がすべての派生プログラムに反映されない。"
    },
    "answer": "イ",
    "explanation": "構成管理では、成果物の版や変更手続、派生物との関係を管理します。システムテストまで単体レベルの不具合を見逃したことは、主にテスト工程の問題です。",
    "choiceExplanations": {
      "ア": "改版手続が守られていないため、変更の管理という構成管理の問題です。",
      "イ": "単体テストで検出すべき欠陥が後工程まで残る問題です。成果物の版や構成の取違えについては記述されていません。",
      "ウ": "仕様書と設計書とコードの版の対応をたどれないので、成果物の版管理の不備です。",
      "エ": "派生元と派生先を追跡して必要な変更を反映することは構成管理の対象です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q51",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 51,
    "type": "multiple-choice",
    "category": "マネジメント",
    "topicTags": [
      "ファストトラッキング"
    ],
    "difficulty": 3,
    "question": "ファストトラッキング技法を用いてスケジュールの短縮を行う。当初の計画は図1のとおりである。作業Eを作業E1、E2、E3に分けて，図2のように計画を変更すると，スケジュールは全体で何日短縮できるか。\n\n各作業の矢印と日数を表に示す。番号は作業の結合点を表し、作業は矢印の向きに進む。\n\n| 図1の作業 | 始点 → 終点 | 日数 |\n| --- | --- | --- |\n| A | 1 → 2 | 5 |\n| B | 2 → 3 | 8 |\n| C | 2 → 5 | 7 |\n| D | 3 → 4 | 7 |\n| E | 3 → 6 | 9 |\n| F | 5 → 6 | 5 |\n| G | 4 → 8 | 7 |\n| H | 6 → 7 | 4 |\n| I | 7 → 8 | 2 |\n\n図2はEだけを以下に置き換えた計画である。XとYは追加の結合点を表す。\n\n| 図2の変更箇所 | 始点 → 終点 | 日数 |\n| --- | --- | --- |\n| E1 | 3 → X | 3 |\n| E2 | 3 → Y | 4 |\n| ダミー作業 | Y → X | 0 |\n| E3 | X → 6 | 2 |",
    "choices": {
      "ア": "1",
      "イ": "2",
      "ウ": "3",
      "エ": "4"
    },
    "answer": "ア",
    "explanation": "変更前の最長経路は A → B → E → H → I の28日です。変更後はEの区間が max(3, 4)＋2＝6日となり、同じ経路は25日になります。変更後の最長は A → B → D → G の27日なので、全体では28−27＝1日短縮です。",
    "choiceExplanations": {
      "ア": "Eの分割後は、別の経路の所要日数も含めて新たなクリティカルパスを求めるため、全体では1日短くなります。",
      "イ": "作業Eの短縮量だけを使うことはできません。新しい最長経路の完了時刻との差は2日にはなりません。",
      "ウ": "Eで9日から6日への短縮があっても、別の作業経路が全体の完了を制約するため3日すべては短縮できません。",
      "エ": "Eの区間そのものでも短縮は3日です。並行していた他の経路を考慮すると全体の短縮はさらに小さくなります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public",
    "isCalculation": true
  },
  {
    "id": "fe-2011h-am-q52",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 52,
    "type": "multiple-choice",
    "category": "マネジメント",
    "topicTags": [
      "ファンクションポイント法"
    ],
    "difficulty": 3,
    "question": "ファンクションポイント法の説明はどれか。",
    "choices": {
      "ア": "開発するプログラムごとのステップ数を積算し，開発規模を見積もる。",
      "イ": "開発プロジェクトで必要な作業のWBSを作成し，各作業の工数を見積もる。",
      "ウ": "外部入出力や内部論理ファイル，照会，インタフェースなどの個数や特性などから開発規模を見積もる。",
      "エ": "過去の類似例を探し、その実績と差異などを分析評価して開発規模を見積もる。"
    },
    "answer": "ウ",
    "explanation": "利用者から見える入力、出力、照会や、管理するファイルなどを機能として数え、複雑さで重み付けして開発規模を見積もります。",
    "choiceExplanations": {
      "ア": "コードのステップ数で規模を評価する方法はプログラムの記述量を基準とします。",
      "イ": "WBSで分けた作業の工数を足す方法は見積りの単位が作業であり、システムが提供する機能の個数や複雑さではありません。",
      "ウ": "外部入出力やファイルなどを特性に応じて点数化するので、個々のソースコードが未作成でも機能から規模を見積もれます。",
      "エ": "類似案件の実績から差分を見積もる方法は類推による見積りです。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q53",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 53,
    "type": "multiple-choice",
    "category": "マネジメント",
    "topicTags": [
      "上流の誤りと手戻り"
    ],
    "difficulty": 3,
    "question": "ウォータフォール型のソフトウェア開発において，運用テストで発見された誤りの修復に要するコストに関する記述のうち，適切なものはどれか。",
    "choices": {
      "ア": "外部設計の誤りは、プログラムだけでなく、マニュアルなどにも影響を与えるので、コーディングの誤りに比べて修復コストは高い。",
      "イ": "コーディングの誤りは、修復のための作業範囲がその後の全工程に及ぶので、要求定義の誤りに比べて修復コストは高い。",
      "ウ": "テストケースの誤りは、テストケースの修正とテストのやり直しだけでは済まないので、外部設計の誤りに比べて修復コストは高い。",
      "エ": "内部設計の誤りは、設計レビューによってほとんど除去できるので、もし発見されても、コーディングの誤りに比べて修復コストは安い。"
    },
    "answer": "ア",
    "explanation": "上流で決めた内容は、内部設計、コード、テストや利用者向け資料へ展開されます。その内容に誤りがあると、後工程で修正する対象が広くなります。",
    "choiceExplanations": {
      "ア": "外部仕様が変わると、コードの修正に加えてテストの期待値やマニュアルなどにも変更が必要になるため、手戻りが大きくなります。",
      "イ": "要求定義はコーディングより上流です。要求の誤りの方が設計から先の広い範囲に影響します。",
      "ウ": "テストケースの誤りは主にケースの修正と再試験が必要です。外部仕様を修正すると検証対象の設計やコードにも影響します。",
      "エ": "設計レビューで見つけやすいかどうかと、後工程で見つかった誤りの修復範囲は別です。既に作成したコードなどへの波及があります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q54",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 54,
    "type": "multiple-choice",
    "category": "マネジメント",
    "topicTags": [
      "パレート図"
    ],
    "difficulty": 3,
    "question": "品質問題を解決するために図を作成して原因の傾向を分析したところ、全体の80％以上が少数の原因で占められていることが判明した。作成した図はどれか。",
    "choices": {
      "ア": "管理図",
      "イ": "散布図",
      "ウ": "特性要因図",
      "エ": "パレート図"
    },
    "answer": "エ",
    "explanation": "原因を件数などの大きい順に並べ、累積構成比を重ねると、少数の原因が全体の何割を占めるか読めます。これがパレート図です。",
    "choiceExplanations": {
      "ア": "管理図は時系列の測定値が管理限界を外れていないかを調べる図です。",
      "イ": "散布図は二つの変数の関係を点の分布で調べます。原因別の累積構成比を表示する図とは異なります。",
      "ウ": "特性要因図は問題と原因候補の系統を整理する図です。原因ごとの件数や累積割合を直接示しません。",
      "エ": "原因を多いものから並べて累積割合を求めると、どこまで対処すれば全体の80%以上をカバーするかを判断できます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q55",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 55,
    "type": "multiple-choice",
    "category": "マネジメント",
    "topicTags": [
      "バックアップと整合性"
    ],
    "difficulty": 3,
    "question": "データのバックアップに関する記述のうち、適切なものはどれか。",
    "choices": {
      "ア": "バックアップからの復旧時間を最短にするために、差分バックアップ方式を採用する。",
      "イ": "バックアップからの復旧処理でランダムアクセスを可能にするために、磁気テープにバックアップする。",
      "ウ": "バックアップしたデータの整合性を保証するために、バックアップ処理と業務処理が重ならないようにスケジューリングする。",
      "エ": "バックアップ処理の時間を最短にするために、同一記憶媒体内にバックアップする。"
    },
    "answer": "ウ",
    "explanation": "バックアップの最中に業務更新が入ると、データの一部だけが更新後の状態で保存される可能性があります。業務処理と時間を分けると更新途中の状態を避けられます。",
    "choiceExplanations": {
      "ア": "差分方式の復旧では完全バックアップに加えて差分を読み戻す必要があり、完全バックアップだけで復旧する場合より作業が増えます。",
      "イ": "磁気テープは目的の位置まで順に送る逐次アクセスの媒体で、任意位置へ素早くランダムアクセスする目的に向きません。",
      "ウ": "業務処理を止めて更新が落ち着いた時間に採取すれば、同じ時点のデータとして復元できます。",
      "エ": "同一媒体に置くと、その媒体の故障で原本とバックアップを同時に失う恐れがあります。場所を同じにすることでは処理時間の最短も保証されません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q56",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 56,
    "type": "multiple-choice",
    "category": "マネジメント",
    "topicTags": [
      "インシデント管理"
    ],
    "difficulty": 3,
    "question": "IT サービスマネジメントの活動のうち，インシデント管理として行うものはどれか。",
    "choices": {
      "ア": "サービスデスクに対する顧客満足度が、サービスレベルの要求を満たしているかどうかを評価する。",
      "イ": "ディスクの空き容量がしきい値に近づいたので，対策を検討する。",
      "ウ": "プログラム変更を行った場合の影響度を調査する。",
      "エ": "利用者からの障害報告に対し，既知のエラーに該当するかどうかを照合する。"
    },
    "answer": "エ",
    "explanation": "インシデント管理の目標は、サービスの中断や性能低下から早く復旧することです。既知エラーを照合すれば、利用できる回避策や復旧手順を早く探せます。",
    "choiceExplanations": {
      "ア": "顧客満足度を要求水準と照らすのは、合意された品質を維持するサービスレベル管理の活動です。",
      "イ": "将来の空き容量を見通して対策するのはキャパシティ管理です。",
      "ウ": "変更の影響を調べるのは、変更を安全に承認・実施する変更管理の活動です。",
      "エ": "報告された障害を既知エラーと照合すると、原因の再調査を待たずに既存の回避手段を検討できます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q57",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 57,
    "type": "multiple-choice",
    "category": "マネジメント",
    "topicTags": [
      "逓減課金方式"
    ],
    "difficulty": 3,
    "question": "コンピュータシステムの利用料金を逓減課金方式にしたときのグラフはどれか。\n\nいずれのグラフも、横軸は使用量、縦軸は利用料金の総額を示す。",
    "choices": {
      "ア": "使用量が増えると料金が減少する。",
      "イ": "原点から一定の割合で上昇し、途中から水平になる。",
      "ウ": "原点から上昇し続け、途中で右上がりの傾きが小さくなる。",
      "エ": "原点から上昇し続け、途中で右上がりの傾きが大きくなる。"
    },
    "answer": "ウ",
    "explanation": "横軸の使用量を1単位増やしたときに料金総額がどれだけ増えるかは、グラフの傾きです。利用量が増えるほど追加単価が下がるので、料金は増え続けながら傾きが小さくなります。",
    "choiceExplanations": {
      "ア": "使用量が増えると料金総額が減ってしまいます。ここで逓減するのは追加の単位当たり料金です。",
      "イ": "一定量を超えると追加料金が掛からなくなる上限付きの形です。この場合、後半の傾きは0で総額が増えません。",
      "ウ": "使用量が増えるにつれて傾きが小さく、かつ正のままです。追加料金は下がりますが、総額は増え続けます。",
      "エ": "傾きが増えるグラフでは使用量が多い領域ほど追加単価が上がるので、逓増課金の形です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q58",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 58,
    "type": "multiple-choice",
    "category": "マネジメント",
    "topicTags": [
      "システムライフサイクル"
    ],
    "difficulty": 3,
    "question": "“システム管理基準”にいうシステムライフサイクルはどれか。",
    "choices": {
      "ア": "企画、開発、運用、保守",
      "イ": "計画、実行、点検、改善",
      "ウ": "構築、運用、評価、監査",
      "エ": "設計、開発、製造、試験"
    },
    "answer": "ア",
    "explanation": "システム管理基準のライフサイクル区分は、必要性や方針を定める企画、開発、稼働後の運用と保守です。稼働後の保守には、運用中に見つかった障害の修正や利用環境の変化への対応が含まれます。",
    "choiceExplanations": {
      "ア": "企画で方針・計画を定め、開発で構築し、稼働後に運用と保守を続ける区分が当てはまります。",
      "イ": "計画・実行・点検・改善はPDCAサイクルで、個別のシステムのライフサイクル区分を指す言葉ではありません。",
      "ウ": "監査はシステムの複数の段階を対象にできます。ここで問われるライフサイクルを構成する段階は企画、開発、運用、保守です。",
      "エ": "設計・製造・試験は開発工程の一部に相当し、開発前の企画と稼働後の扱いが欠けています。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q59",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 59,
    "type": "multiple-choice",
    "category": "マネジメント",
    "topicTags": [
      "システム監査の独立性"
    ],
    "difficulty": 3,
    "question": "システム監査の実施体制に関する記述のうち，適切なものはどれか。",
    "choices": {
      "ア": "監査依頼者が監査報告に基づく改善指示を行えるように、システム監査人は監査結果を監査依頼者に報告する。",
      "イ": "業務監査の一部として情報システムの監査を行う場合には、利用部門のメンバによる監査チームを編成して行う。",
      "ウ": "システム監査人がほかの専門家の支援を受ける場合には、支援の範囲、方法、監査結果の判断などは、ほかの専門家の責任において行う。",
      "エ": "情報システム部門における開発の状況の監査を行う場合は、開発内容を熟知した情報システム部門員による監査チームを編成して行う。"
    },
    "answer": "ア",
    "explanation": "システム監査人は独立した立場で監査を実施し、その結論を監査依頼者に報告します。報告を受けた依頼者が被監査部門へ改善を指示できます。",
    "choiceExplanations": {
      "ア": "監査結果を依頼者へ伝えることで、依頼者はその結果を根拠に改善の要否を判断できます。",
      "イ": "利用部門自身に監査を担当させると、監査対象から独立した評価にならない場合があります。",
      "ウ": "専門家を活用しても、支援内容を確認し、監査結論を判断する責任は監査人に残ります。",
      "エ": "開発した情報システム部門が自分たちの開発を評価すると、第三者としての客観性を確保できません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q60",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 60,
    "type": "multiple-choice",
    "category": "マネジメント",
    "topicTags": [
      "ヒアリングと監査証拠"
    ],
    "difficulty": 3,
    "question": "システム監査で実施するヒアリングに関する記述のうち、適切なものはどれか。",
    "choices": {
      "ア": "監査対象業務に精通した被監査部門の管理者の中からヒアリングの対象者を選ぶ。",
      "イ": "ヒアリングで被監査部門から得た情報を裏付けるための文書や記録を入手するよう努める。",
      "ウ": "ヒアリングの中で気が付いた不備事項について、その場で被監査部門に改善を指示する。",
      "エ": "複数人でヒアリングを行うと記録内容に相違が出ることがあるので、１人のシステム監査人が行う。"
    },
    "answer": "イ",
    "explanation": "ヒアリングは対象業務の実態を把握するための手続です。説明された内容を文書やログなどで照合し、判断の根拠を残します。",
    "choiceExplanations": {
      "ア": "実際に業務を担当する作業者が詳しい事項もあります。説明を求める相手を管理者だけに絞る必要はありません。",
      "イ": "口頭説明を記録や資料で裏付けると、複数の根拠をもとに監査所見を検討できます。",
      "ウ": "気づいた事実は証拠に基づいて評価し報告します。監査人が面談中に改善措置を指示すると自ら管理責任を負う形になります。",
      "エ": "複数人で聞取りを行い記録を突き合わせると、聞き漏らしや解釈の誤差を減らせます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q61",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 61,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "エンタープライズアーキテクチャ"
    ],
    "difficulty": 3,
    "question": "エンタープライズアーキテクチャの“四つの分類体系”に含まれるアーキテクチャは，ビジネスアーキテクチャ，テクノロジーアーキテクチャ，アプリケーションアーキテクチャともう一つはどれか。",
    "choices": {
      "ア": "システムアーキテクチャ",
      "イ": "ソフトウェアアーキテクチャ",
      "ウ": "データアーキテクチャ",
      "エ": "バスアーキテクチャ"
    },
    "answer": "ウ",
    "explanation": "EAの四つの分類は、業務、データ、アプリケーション、技術です。業務で使うデータの意味や構造を定めるデータアーキテクチャが残る分類です。",
    "choiceExplanations": {
      "ア": "システム全体の構成を指す一般的な用語です。業務・アプリケーション・技術と並ぶ分類にはデータが入ります。",
      "イ": "ソフトウェアの構造は主にアプリケーションの分類で検討します。",
      "ウ": "業務で必要な情報の定義や関係を表し、業務上のデータをどう管理するかを整理します。",
      "エ": "バスアーキテクチャは装置間の接続などを説明する語で、EAの四分類の名称ではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q62",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 62,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "BPM"
    ],
    "difficulty": 3,
    "question": "BPM の目的はどれか。",
    "choices": {
      "ア": "企業の業務プロセスの継続的な改善",
      "イ": "企業の経営資源の有効活用",
      "ウ": "企業の顧客情報の管理，分析",
      "エ": "企業の情報資源の分析，有効活用"
    },
    "answer": "ア",
    "explanation": "BPMでは業務手順を可視化して実行結果を測り、ボトルネックや手戻りを見つけて改善を繰り返します。例えば承認待ちが長い業務なら、待ち時間を測り、承認手順を見直した後の変化を確かめます。",
    "choiceExplanations": {
      "ア": "業務の流れを測定し、改善の効果を確かめながら手順を更新し続けるのがBPMです。",
      "イ": "人・物・金などの経営資源の統合的な活用を主眼とする考え方はERPの説明に近く、BPMでは仕事の流れそのものに着目します。",
      "ウ": "顧客接点や取引履歴を管理・分析して関係を強化するのはCRMです。",
      "エ": "情報資源を分析して活用することはBPMにも役立ちますが、BPMの直接の対象は業務プロセスです。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q63",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 63,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "共通フレーム2007の企画"
    ],
    "difficulty": 3,
    "question": "共通フレーム2007によれば，企画プロセスで実施することはどれか。",
    "choices": {
      "ア": "運用テスト",
      "イ": "システム化計画の立案",
      "ウ": "システム要件定義",
      "エ": "利害関係者要件の定義"
    },
    "answer": "イ",
    "explanation": "企画プロセスでは業務課題や経営上の必要性を整理し、対象範囲や進め方をシステム化計画にまとめます。例えば新たな在庫管理システムを検討するなら、対象となる倉庫や導入の順序を計画します。",
    "choiceExplanations": {
      "ア": "運用テストは開発したシステムが現場で使えるかを確かめる活動で、システム化を計画する段階より後です。",
      "イ": "目的、対象範囲、日程や資源の見通しを立てるシステム化計画の立案を行います。",
      "ウ": "システム要件定義はシステムが満たすべき機能などを具体化する活動で、企画プロセスの計画立案とは段階が異なります。",
      "エ": "利害関係者から要求を引き出して定義する活動は、共通フレーム2007では要件定義プロセスに当たります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q64",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 64,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "RFIとRFP"
    ],
    "difficulty": 3,
    "question": "情報システムの調達の際に作成されるRFIの説明はどれか。",
    "choices": {
      "ア": "システム化の目的や業務内容などを示し、ベンダに情報の提供を依頼すること",
      "イ": "調達対象システムや調達条件などを示し、ベンダに提案書の提出を依頼すること",
      "ウ": "発注元から調達先に対して、契約内容で取り決めた内容の変更を依頼すること",
      "エ": "発注元と調達先の役割分担などを確認し、契約の締結を依頼すること"
    },
    "answer": "ア",
    "explanation": "RFIは情報提供依頼です。調達要件を固める前に、目的や業務内容を知らせて製品や技術の情報を収集します。",
    "choiceExplanations": {
      "ア": "ベンダが持つ製品や技術を調達側が把握する段階の依頼なので、RFIに当たります。",
      "イ": "要件や条件を示して具体的な提案を求める文書はRFPです。",
      "ウ": "契約内容の変更は契約管理上の手続です。これから調達候補を調査するためのRFIより後の段階です。",
      "エ": "役割分担を確認して契約する行為は調達先の選定後に行います。RFIは情報を集める段階の資料です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q65",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 65,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "事業ポートフォリオ"
    ],
    "difficulty": 3,
    "question": "事業を図のa～dに分類した場合，bに該当する事業の特徴はどれか。\n\n|  | 市場占有率：小 | 市場占有率：大 |\n| --- | --- | --- |\n| 市場成長率：大 | a | b |\n| 市場成長率：小 | c | d |",
    "choices": {
      "ア": "現在は大きな資金の流入をもたらしているが，同時に将来にわたって資金の投下も必要である。",
      "イ": "現在は資金の主たる供給源の役割を果たしており，新たに資金を投下すべきではない。",
      "ウ": "現在は資金の流入が小さいが，資金投下を行えば，将来の資金供給源になる可能性がある。",
      "エ": "事業を継続させていくための資金投下の必要性は低く，将来的には撤退を考えざるを得ない。"
    },
    "answer": "ア",
    "explanation": "図のbは市場成長率と相対的市場占有率がともに高い「花形」です。成長市場で競争力を保つため、収入が大きくても継続投資が必要です。",
    "choiceExplanations": {
      "ア": "高シェアによって収入を得ながら、成長する市場に対応するため追加投資を続ける特徴が合います。",
      "イ": "高シェアかつ低成長で資金源となる「金のなる木」の特徴です。",
      "ウ": "高成長でシェアが低く、投資次第で成長する「問題児」の特徴です。",
      "エ": "低成長でシェアが低く、撤退などを検討する「負け犬」の特徴です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q66",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 66,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "SWOT分析"
    ],
    "difficulty": 3,
    "question": "SWOT 分析を説明したものはどれか。",
    "choices": {
      "ア": "企業の財務諸表を基に，収益性及び安全性を分析する手法である。",
      "イ": "経営戦略を立てるために，自社の強みと弱み，機会と脅威を分析する手法である。",
      "ウ": "自社製品・サービスの市場での位置付けや評価を明らかにする手法である。",
      "エ": "自社製品の価格設定のために，市場での競争力を分析する手法である。"
    },
    "answer": "イ",
    "explanation": "自社の内側にある強みと弱み、および外部環境の機会と脅威を整理し、戦略を考えるのがSWOT分析です。独自技術は内部の強み、新たな需要は外部の機会として、それぞれ異なる軸に整理します。",
    "choiceExplanations": {
      "ア": "財務諸表で利益率などを調べるのは財務分析で、外部の機会や脅威の検討を含みません。",
      "イ": "Strength、Weakness、Opportunity、Threatという内外二つずつの要因を扱います。",
      "ウ": "製品が競合と比べてどの位置にあるかを把握するのは、市場でのポジショニングの分析です。",
      "エ": "価格の検討は市場分析の一つです。SWOTは価格以外の内部・外部要因も含む戦略分析です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q67",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 67,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "一次式と需要"
    ],
    "difficulty": 3,
    "question": "ある製品の設定価格と期待需要の関係が 1 次式で表せるとき、a に入る適切な数値はどれか。(1)　設定価格を 3,000 円にすると、需要は 0 個になる。\n(2)　設定価格を 1,000 円にすると、需要は 60,000 個になる。\n(3)　設定価格を 1,500 円にすると、需要は □ a □ 個になる。",
    "choices": {
      "ア": "30,000",
      "イ": "35,000",
      "ウ": "40,000",
      "エ": "45,000"
    },
    "answer": "エ",
    "explanation": "2,000円の値下げで需要は60,000個増えるので、1円の値下げにつき30個増えます。3,000円から1,500円への値下げでは 1,500×30＝45,000個です。",
    "choiceExplanations": {
      "ア": "30,000個は3,000円から1,000円下げ、価格が2,000円になったときの需要です。",
      "イ": "値下げ1,500円を35,000個に換算すると1円当たり約23個で、与えられた傾きの30個と一致しません。",
      "ウ": "価格1,500円は3,000円から1,000円までの区間の75%の位置です。60,000個の75%は40,000個ではありません。",
      "エ": "3,000円の需要0から1,500円下げるので、30個/円×1,500円＝45,000個です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public",
    "isCalculation": true
  },
  {
    "id": "fe-2011h-am-q68",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 68,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "SFAのコンタクト管理"
    ],
    "difficulty": 3,
    "question": "SFA（Sales Force Automation）の基本機能の一つであるコンタクト管理について説明しているものはどれか。",
    "choices": {
      "ア": "営業担当者からの問合せに対して迅速に回答することによって、営業効率を高める。",
      "イ": "顧客への対応を営業担当者が個別に行うのではなく、営業組織全体で行うことによって受注率を向上させる。",
      "ウ": "顧客訪問日、営業結果などの履歴を管理し、見込客や既存客に対して効果的な営業活動を行う。",
      "エ": "個人レベルで蓄積している営業テクニックを洗い出して共有化し、営業部門全体のレベル向上を図る。"
    },
    "answer": "ウ",
    "explanation": "訪問日、面談内容、結果など顧客との接点を履歴に残すと、次の連絡や提案を顧客の状況に合わせられます。これがコンタクト管理です。",
    "choiceExplanations": {
      "ア": "担当者からの質問へ答えるのは営業支援の一例ですが、顧客との接点の履歴を管理する活動は記述されていません。",
      "イ": "組織で顧客を担当することは営業体制の設計です。接点の日付や結果を蓄積する具体的な機能とは異なります。",
      "ウ": "顧客との接点を記録して次の働きかけを決めるため、コンタクト管理の説明に当たります。",
      "エ": "個人のノウハウを集めて共有する活動はナレッジマネジメントに当たります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q69",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 69,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "フランチャイズチェーン"
    ],
    "difficulty": 3,
    "question": "小売業におけるフランチャイズチェーンを説明したものはどれか。",
    "choices": {
      "ア": "卸売業者が主導し，多数の小売業者が自発的に参加して，それぞれの独立性を保ちながら共同化の利点を生かす運営を行う組織形態である。",
      "イ": "多数の小売業者が主宰して設立する共同仕入や共同在庫管理，共同商品開発などを行う運営組織形態である。",
      "ウ": "地域開発事業によって計画的に形成された商業集積地域内に，集中して出店する組織形態である。",
      "エ": "本部が加盟店に対し，一定の対価を徴収して商標や標識の使用権を与え，経営指導や援助をして，販売活動をさせる組織形態である。"
    },
    "answer": "エ",
    "explanation": "フランチャイズの加盟店は本部との契約により商標や運営ノウハウを利用し、その対価を支払います。本部は経営指導などを行います。",
    "choiceExplanations": {
      "ア": "卸売業者が独立小売店をまとめる方式は卸主宰のボランタリーチェーンです。",
      "イ": "小売店が主宰して仕入れなどを共同化する方式で、本部が商標の使用権を加盟店に与える仕組みは示されていません。",
      "ウ": "計画された地区に小売店舗が集中する商業集積の説明です。加盟契約を交わすことは条件に含まれていません。",
      "エ": "商標や運営方法の利用権を本部が契約で提供し、加盟店が対価を負担する組合せが該当します。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q70",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 70,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "電子自治体のG to B"
    ],
    "difficulty": 3,
    "question": "電子自治体において，G to B に該当するものはどれか。",
    "choices": {
      "ア": "自治体内で電子決裁や電子公文書管理を行う。",
      "イ": "自治体の利用する物品や資材の電子調達，電子入札を行う。",
      "ウ": "住民基本台帳ネットワークによって，自治体間で住民票データを送受信する。",
      "エ": "住民票や戸籍謄本，婚姻届，パスポートなどを電子申請する。"
    },
    "answer": "イ",
    "explanation": "G to BのGは政府・自治体、Bは企業です。自治体が企業との間で行う電子調達や電子入札が該当します。",
    "choiceExplanations": {
      "ア": "庁内の電子決裁は同じ自治体内の業務で、企業とのやり取りがありません。",
      "イ": "物品の調達や入札では自治体が発注側、企業が供給側になるのでG to Bです。",
      "ウ": "自治体同士のデータ連携は、どちらも行政機関なのでG to Gです。",
      "エ": "住民向けの電子申請であるため、行政機関と市民の間のG to Cです。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q71",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 71,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "工程の生産能力"
    ],
    "difficulty": 3,
    "question": "四つの工程 A、B、C、D を経て生産される製品を、1か月で1,000個作る必要がある。各工程の、製品1個当たりの製造時間、保有機械台数、機械1台当たりの生産能力が表のとおりであるとき、能力不足となる工程はどれか。\n\n| 工程 | 1個製造時間（時間） | 保有機械台数（台） | 生産能力（時間） |\n| --- | --- | --- | --- |\n| A | 0.4 | 3 | 150 |\n| B | 0.3 | 2 | 160 |\n| C | 0.7 | 4 | 170 |\n| D | 1.2 | 7 | 180 |",
    "choices": {
      "ア": "A",
      "イ": "B",
      "ウ": "C",
      "エ": "D"
    },
    "answer": "ウ",
    "explanation": "必要な月間機械時間は製造時間に1,000を掛け、使える時間は台数と1台当たりの能力を掛けます。Cだけが必要700時間に対して680時間分しかありません。",
    "choiceExplanations": {
      "ア": "Aは400時間必要で、3台×150時間＝450時間を確保できます。",
      "イ": "Bは300時間必要で、2台×160時間＝320時間を確保できます。",
      "ウ": "Cは700時間必要ですが、4台×170時間＝680時間なので20時間不足します。",
      "エ": "Dは1,200時間必要で、7台×180時間＝1,260時間を確保できます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public",
    "isCalculation": true
  },
  {
    "id": "fe-2011h-am-q72",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 72,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "EDI"
    ],
    "difficulty": 3,
    "question": "EDIを説明したものはどれか。",
    "choices": {
      "ア": "OSI 基本参照モデルに基づく電子メールサービスの国際規格であり，メッセージの生成・転送・処理に関する総合的なサービスである。",
      "イ": "ネットワーク内で伝送されるデータを蓄積したり，データのフォーマットを変換したりするサービスなど，付加価値を加えた通信サービスである。",
      "ウ": "ネットワークを介して，商取引のためのデータをコンピュータ（端末を含む）間で標準的な規約に基づいて交換することである。",
      "エ": "発注情報をデータエントリ端末から入力することによって，本部又は仕入先に送信し，発注を行うシステムである。"
    },
    "answer": "ウ",
    "explanation": "EDIは企業間で注文書や請求書などの取引データを、相手が自動処理できる共通の書式と手順で電子交換する方式です。",
    "choiceExplanations": {
      "ア": "電子メールの国際規格の説明です。メッセージが商取引の標準形式であることは条件にありません。",
      "イ": "データの蓄積・変換などを追加するのは付加価値通信網（VAN）の説明です。",
      "ウ": "取引データを標準の取決めに従ってコンピュータ間で交換する点がEDIに当たります。",
      "エ": "端末で発注を行う仕組みは電子発注システムです。発注以外も含む標準形式の取引データ交換を指す名称がEDIです。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q73",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 73,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "職能別組織"
    ],
    "difficulty": 3,
    "question": "図のような構造をもつ企業組織はどれか。\n\n【図】経営者を頂点に、生産、販売、研究開発、経理、人事の五つの部門がそれぞれ経営者の直属として並ぶ。",
    "choices": {
      "ア": "事業部制組織",
      "イ": "職能別組織",
      "ウ": "プロジェクト組織",
      "エ": "マトリックス組織"
    },
    "answer": "イ",
    "explanation": "図では上位の経営者の下に業務の種類ごとの部門が並びます。製品や案件で編成する構造ではなく、担当する仕事の種類で部門を分けた職能別組織です。",
    "choiceExplanations": {
      "ア": "事業部制では製品や地域などの事業単位ごとに独立した部門を設け、その中に必要な職能を持たせます。",
      "イ": "製造・販売などの機能を基準に組織を分ける構造が該当します。",
      "ウ": "プロジェクト組織は特定の目的を達成するために人員を集めて編成します。",
      "エ": "マトリックス組織では職能別の軸に事業やプロジェクトなどの別軸が重なり、複数の指揮系統を持ちます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q74",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 74,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "ABC分析"
    ],
    "difficulty": 3,
    "question": "ABC 分析を適用する事例はどれか。",
    "choices": {
      "ア": "顧客が買物をしたときの購入商品の組合せを把握したい。",
      "イ": "商品ごとの販売金額や粗利益額から、売れ筋商品を把握したい。",
      "ウ": "商品の品切れを起こさないように、きめ細かな販売見込数量を把握したい。",
      "エ": "地域ごとのオピニオンリーダにアンケート調査を行い、市場ニーズを把握したい。"
    },
    "answer": "イ",
    "explanation": "商品ごとの売上高や粗利益を大きい順に並べ、累積構成比を基に区分します。全体への寄与が大きい商品の優先度を判断できます。",
    "choiceExplanations": {
      "ア": "同じ買物かごに入る商品を探す目的には、組合せの頻度を扱うバスケット分析が適しています。",
      "イ": "販売額や粗利益を用いて寄与の大きい商品から分類する使い方がABC分析です。",
      "ウ": "将来の販売個数を求めるには需要予測が必要です。ABC分析は既存の指標に基づき重要な品目を絞るために使えます。",
      "エ": "アンケートはニーズを集める市場調査の方法です。品目別の累積構成比を求める手順は含まれていません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q75",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 75,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "期待費用"
    ],
    "difficulty": 3,
    "question": "良品である確率が0.9，不良品である確率が0.1の外注部品について，受入検査を行いたい。受入検査には四つの案があり，それぞれの良品と不良品1個に掛かる諸費用は表のとおりである。期待費用が最も低い案はどれか。\n\n| 案 | 良品に掛かる費用 | 不良品に掛かる費用 |\n| --- | --- | --- |\n| A | 0 | 1,500 |\n| B | 40 | 1,000 |\n| C | 80 | 500 |\n| D | 120 | 200 |",
    "choices": {
      "ア": "A",
      "イ": "B",
      "ウ": "C",
      "エ": "D"
    },
    "answer": "ウ",
    "explanation": "良品の場合の費用に0.9、不良品の場合の費用に0.1を掛けて加えます。案AからDの期待費用は150、136、122、128で、最小はCです。",
    "choiceExplanations": {
      "ア": "Aの期待費用は0×0.9＋1,500×0.1＝150です。良品の費用が0でも不良品の費用が大きくなります。",
      "イ": "Bの期待費用は40×0.9＋1,000×0.1＝136です。Cの122を上回ります。",
      "ウ": "Cは80×0.9＋500×0.1＝122で、良品と不良品の確率を加味すると4案で最も低くなります。",
      "エ": "Dは120×0.9＋200×0.1＝128です。不良品の費用は低いですが、確率の高い良品の費用がCより高くなります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public",
    "isCalculation": true
  },
  {
    "id": "fe-2011h-am-q76",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 76,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "先入先出法"
    ],
    "difficulty": 3,
    "question": "商品Aを先入先出法で評価した場合、当月末の在庫の評価額は何円か。\n\n| 日付 | 摘要 | 受入個数 | 払出個数 | 単価（円） |\n| --- | --- | --- | --- | --- |\n| 1 | 前月繰越 | 10 |  | 100 |\n| 4 | 仕入 | 40 |  | 120 |\n| 5 | 売上 |  | 30 |  |\n| 7 | 仕入 | 30 |  | 130 |\n| 10 | 仕入 | 10 |  | 110 |\n| 30 | 売上 |  | 30 |  |",
    "choices": {
      "ア": "3,300",
      "イ": "3,600",
      "ウ": "3,660",
      "エ": "3,700"
    },
    "answer": "エ",
    "explanation": "5日の売上では繰越10個と4日仕入れのうち20個を払い出します。30日の売上では4日の残り20個と7日の10個を払い出すので、月末に7日分20個と10日分10個が残ります。",
    "choiceExplanations": {
      "ア": "月末の在庫30個をすべて110円とみなすと3,300円ですが、10日に仕入れた単価110円の在庫は10個だけです。",
      "イ": "30個をすべて120円で評価すると3,600円になります。4日に仕入れた120円の在庫は30日に全て払い出されています。",
      "ウ": "残った入荷分ごとに評価する必要があります。20個×130円＋10個×110円とすると3,660円にはなりません。",
      "エ": "7日仕入れ分20個×130円と10日仕入れ分10個×110円を足すと3,700円です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public",
    "isCalculation": true
  },
  {
    "id": "fe-2011h-am-q77",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 77,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "売上総利益"
    ],
    "difficulty": 3,
    "question": "売上総利益の計算式はどれか。",
    "choices": {
      "ア": "売上高－売上原価",
      "イ": "売上高－売上原価－販売費及び一般管理費",
      "ウ": "売上高－売上原価－販売費及び一般管理費＋営業外損益",
      "エ": "売上高－売上原価－販売費及び一般管理費＋営業外損益＋特別損益"
    },
    "answer": "ア",
    "explanation": "売上総利益は、売上高から販売した商品の原価を差し引いた利益です。販管費や営業外損益はこの後の段階で使います。",
    "choiceExplanations": {
      "ア": "売上で得た額から売上原価を控除した額が、売上総利益（粗利益）です。",
      "イ": "売上総利益から販売費と一般管理費を差し引くと営業利益になります。",
      "ウ": "営業利益に営業外損益を加えた値は経常利益です。",
      "エ": "経常利益に特別損益を加えた値は税引前当期純利益です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q78",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 78,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "官公庁資料と著作権"
    ],
    "difficulty": 3,
    "question": "著作権法に照らして適法な行為はどれか。",
    "choices": {
      "ア": "ある自社製品のパンフレットで使用しているスポーツ選手の写真を，撮影者に無断で，ほかの自社製品のパンフレットに使用する。",
      "イ": "経済白書の記載内容を説明の材料として，出所を明示して Web ページに転載する。",
      "ウ": "新聞の写真をスキャナで取り込んで，提案書に記載する。",
      "エ": "ユーザ団体の研究会のように限られた対象者に対し，雑誌の記事をコピーして配布する。"
    },
    "answer": "イ",
    "explanation": "設問の経済白書は、行政機関が一般への周知を目的に公表した資料です。転載禁止の表示などがないという前提で、説明の材料として出所を明示する例が該当します。",
    "choiceExplanations": {
      "ア": "パンフレットでの利用に関する許諾が別の制作物まで自動的に及ぶわけではありません。撮影者の権利が問題になります。",
      "イ": "一般周知を目的とする行政資料を説明の材料として転載し、出所も表示しています。著作権法32条2項の要件に沿う例です。",
      "ウ": "新聞写真をスキャンして提案書に載せる場合、複製・掲載の許諾や適法に利用できる根拠が必要です。その条件は記述されていません。",
      "エ": "配布範囲が研究会に限られていても、参加者へのコピー配布は個人や家庭に準ずる範囲での私的使用とはいえません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q79",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 79,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "特許と他の知的財産権"
    ],
    "difficulty": 3,
    "question": "特許法による保護の対象となるものはどれか。",
    "choices": {
      "ア": "自然法則を利用した技術的思想の創作のうち高度なもの",
      "イ": "思想又は感情を創作的に表現したもの",
      "ウ": "物品の形状、構造又は組合せに係る考案",
      "エ": "物品の形状、模様又は色彩など、視覚を通じて美感を起こさせるもの"
    },
    "answer": "ア",
    "explanation": "特許法が対象とするのは自然法則を利用した高度な技術的思想の創作、すなわち発明です。表現、物品の形に関する考案、外観の意匠には別の法制度があります。",
    "choiceExplanations": {
      "ア": "自然法則の利用、技術的思想の創作、高度性という特許法の発明の定義に対応します。",
      "イ": "思想や感情を創作的に表現したものは著作権法上の著作物です。",
      "ウ": "物品の形状、構造または組合せに係る考案は実用新案法の対象です。",
      "エ": "外観を通じた視覚上の美感を扱うのは意匠法です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  },
  {
    "id": "fe-2011h-am-q80",
    "exam": "fe",
    "session": "am",
    "year": 2011,
    "season": "spring",
    "qNumber": 80,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "不正アクセス禁止法"
    ],
    "difficulty": 3,
    "question": "不正アクセス禁止法において、不正アクセス行為に該当するものはどれか。",
    "choices": {
      "ア": "会社の重要情報にアクセスし得る者が株式発行の決定を知り，情報の公表前に当該会社の株を売買した。",
      "イ": "コンピュータウイルスを作成し，他人のコンピュータの画面表示をでたらめにする被害をもたらした。",
      "ウ": "自分自身で管理運営するホームページに，昨日の新聞に載った報道写真を新聞社に無断で掲載した。",
      "エ": "他人の利用者ID，パスワードを許可なく利用して，アクセス制御機能によって制限されているWebサイトにアクセスした。"
    },
    "answer": "エ",
    "explanation": "アクセス制御のあるサービスで、他人の識別符号を無断で用いて制限された機能を利用する行為が該当します。",
    "choiceExplanations": {
      "ア": "未公表の重要事実を知って株を売買するのは、設問の状況ではインサイダー取引の論点です。",
      "イ": "有害なプログラムによる被害の説明で、他人の識別符号の無断使用やアクセス制御の回避を行ったかは示されていません。",
      "ウ": "報道写真の無断掲載は著作権の論点です。アクセスを制限された機能を利用したという事実はありません。",
      "エ": "他人の利用者IDとパスワードを無断使用し、アクセス制御で制限されたサイトを利用しているため該当します。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_fe_am_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）基本情報技術者 2011年度特別試験 午前。表記・一部の図表をテキスト化。",
    "license": "IPA-public"
  }
];
