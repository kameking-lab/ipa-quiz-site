import type { Question } from "@/lib/questions/types";

export const SC_QUESTIONS_2011_SPRING_AM1: Question[] = [
  {
    "id": "sc-2011h-am1-q1",
    "exam": "sc",
    "session": "am1",
    "year": 2011,
    "season": "spring",
    "qNumber": 1,
    "type": "multiple-choice",
    "category": "基礎理論",
    "topicTags": [
      "相関係数",
      "散布図"
    ],
    "difficulty": 3,
    "question": "相関係数に関する記述のうち，適切なものはどれか。",
    "choices": {
      "ア": "すべての標本点が正の傾きをもつ直線上にあるときは，相関係数が +1 になる。",
      "イ": "変量間の関係が線形のときは，相関係数が 0 になる。",
      "ウ": "変量間の関係が非線形のときは，相関係数が負になる。",
      "エ": "無相関のときは，相関係数が −1 になる。"
    },
    "answer": "ア",
    "explanation": "相関係数は2変量の直線的な関係の向きと強さを表します。全ての点が右上がりの同じ直線上にあるとき、2変量の偏差は正の比例関係になるので相関係数は＋1です。",
    "choiceExplanations": {
      "ア": "正の傾きの直線上に全点があるので、完全な正の相関を表す＋1になります。",
      "イ": "直線関係が完全なら、傾きによって＋1または－1になります。0は直線的な相関がない値です。",
      "ウ": "非線形であることだけでは符号は決まりません。上に凸で左右対称な関係なら0になる場合もあります。",
      "エ": "－1は完全な負の相関です。無相関の相関係数は0です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 高度試験共通 午前I 問1（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am1-q2",
    "exam": "sc",
    "session": "am1",
    "year": 2011,
    "season": "spring",
    "qNumber": 2,
    "type": "multiple-choice",
    "category": "アルゴリズムとプログラミング",
    "topicTags": [
      "BNF",
      "再帰"
    ],
    "difficulty": 3,
    "question": "あるプログラム言語において，識別子（identifier）は，先頭が英字で始まり，それ以降に任意個の英数字が続く文字列である。これを BNF で定義したとき，a に入るものはどれか。\n\n```text\n<digit> ::= 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9\n<letter> ::= A | B | C | … | X | Y | Z | a | b | c | … | x | y | z\n<identifier> ::= □ a\n```",
    "choices": {
      "ア": "<letter> | <digit> | <identifier><letter> | <identifier><digit>",
      "イ": "<letter> | <digit> | <letter><identifier> | <identifier><digit>",
      "ウ": "<letter> | <identifier><digit>",
      "エ": "<letter> | <identifier><digit> | <identifier><letter>"
    },
    "answer": "エ",
    "explanation": "一文字だけの識別子を英字とし、既に作った識別子の後ろに英字か数字を一文字ずつ追加すれば、先頭を英字に保ったまま任意長にできます。BNFではその追加を識別子自身への再帰参照で表します。",
    "choiceExplanations": {
      "ア": "単独の数字が識別子として成り立ち、先頭が英字という制約を破ります。",
      "イ": "単独の数字を許すため、英字で始まるという条件が保たれません。",
      "ウ": "英字を後ろに追加する規則がなく、例えば英字二文字の識別子を生成できません。",
      "エ": "英字を最初の一文字にし、その後ろに数字または英字を再帰的に追加できます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 高度試験共通 午前I 問2（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am1-q3",
    "exam": "sc",
    "session": "am1",
    "year": 2011,
    "season": "spring",
    "qNumber": 3,
    "type": "multiple-choice",
    "category": "アルゴリズムとプログラミング",
    "topicTags": [
      "ハッシュ関数",
      "衝突"
    ],
    "difficulty": 3,
    "question": "キーが小文字のアルファベット1文字（a，b，…，z のいずれか）であるデータを，大きさが10のハッシュ表に格納する。ハッシュ関数として，アルファベットの ASCII コードを10進表記法で表したときの1の位の数を用いることにする。衝突が起こるキーの組合せはどれか。ASCII コードでは，昇順に連続した2進数が，アルファベット順にコードとして割り当てられている。",
    "choices": {
      "ア": "a と i",
      "イ": "b と r",
      "ウ": "c と l",
      "エ": "d と x"
    },
    "answer": "エ",
    "explanation": "ASCIIコードの一の位が同じになるのは、文字のコードの差が10の倍数のときです。小文字のコードは連続しているので、アルファベット上で20離れた d と x が同じ場所に格納されます。",
    "choiceExplanations": {
      "ア": "a と i のコードの差は8なので、10で割った余りは異なります。",
      "イ": "b と r のコードの差は16で、10の倍数ではありません。",
      "ウ": "c と l のコードの差は9なので、一の位は一致しません。",
      "エ": "d と x のコードの差は20です。コードを10で割った余りが同じなので衝突します。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 高度試験共通 午前I 問3（表示用に体裁を調整）",
    "license": "IPA-public",
    "isCalculation": true
  },
  {
    "id": "sc-2011h-am1-q4",
    "exam": "sc",
    "session": "am1",
    "year": 2011,
    "season": "spring",
    "qNumber": 4,
    "type": "multiple-choice",
    "category": "コンピュータ構成要素",
    "topicTags": [
      "キャッシュメモリ",
      "ライトバック"
    ],
    "difficulty": 3,
    "question": "主記憶アクセスの高速化技術であるライトバック方式における，キャッシュメモリ及び主記憶への書込みの説明として，適切なものはどれか。",
    "choices": {
      "ア": "キャッシュメモリ及び主記憶の両方に同時に書き込む。",
      "イ": "キャッシュメモリにだけ書き込み，対応する主記憶の更新は，キャッシュメモリからデータが追い出されるときに行う。",
      "ウ": "キャッシュメモリへの書込みと同時にバッファに書き込んだ後，バッファから主記憶へ順次書き込む。",
      "エ": "主記憶を，独立して動作する複数のブロックに分けて，各ブロックに並列に書き込む。"
    },
    "answer": "イ",
    "explanation": "ライトバックでは、書込み先のキャッシュラインを変更済みとして記録し、通常はそのラインをキャッシュから追い出す時点で主記憶に反映します。同じラインを何度も更新しても、その都度主記憶に書く必要がありません。",
    "choiceExplanations": {
      "ア": "キャッシュと主記憶の両方を更新するのはライトスルーです。",
      "イ": "キャッシュで先に更新し、主記憶への書込みを変更済みラインが追い出されるまで延期します。",
      "ウ": "書込みバッファで主記憶への反映を順次行う説明です。追い出しを更新の契機にしていません。",
      "エ": "主記憶を複数バンクに分ける構成の説明で、キャッシュと主記憶の同期方法ではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 高度試験共通 午前I 問4（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am1-q5",
    "exam": "sc",
    "session": "am1",
    "year": 2011,
    "season": "spring",
    "qNumber": 5,
    "type": "multiple-choice",
    "category": "システム構成要素",
    "topicTags": [
      "稼働率",
      "MTBF",
      "MTTR"
    ],
    "difficulty": 3,
    "question": "システムの稼働率を表す式はどれか。",
    "choices": {
      "ア": "（平均故障間隔 ＋ 平均修理時間）／ 平均修理時間",
      "イ": "（平均故障間隔 − 平均修理時間）／ 平均故障間隔",
      "ウ": "平均故障間隔 ／ （平均故障間隔 ＋ 平均修理時間）",
      "エ": "平均修理時間 ／ （平均故障間隔 ＋ 平均修理時間）"
    },
    "answer": "ウ",
    "explanation": "平均故障間隔（MTBF）を稼働時間、平均修理時間（MTTR）を停止時間と考えます。稼働と停止を合わせた1周期のうち、稼働している時間の割合が稼働率です。",
    "choiceExplanations": {
      "ア": "1周期を停止時間で割る式なので、停止割合の逆数になります。",
      "イ": "平均故障間隔から修理時間を引いており、稼働と停止を合わせた1周期を分母にしていません。",
      "ウ": "稼働時間を1周期の時間で割る MTBF÷(MTBF＋MTTR) が求める割合です。",
      "エ": "停止時間を1周期で割る式です。これは稼働率を1から引いた停止割合になります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 高度試験共通 午前I 問5（表示用に体裁を調整）",
    "license": "IPA-public",
    "isCalculation": true
  },
  {
    "id": "sc-2011h-am1-q6",
    "exam": "sc",
    "session": "am1",
    "year": 2011,
    "season": "spring",
    "qNumber": 6,
    "type": "multiple-choice",
    "category": "ソフトウェア",
    "topicTags": [
      "OS",
      "CPUスケジューリング"
    ],
    "difficulty": 3,
    "question": "OSのスケジューリング方式に関する記述のうち，適切なものはどれか。",
    "choices": {
      "ア": "処理時間順方式では，既に消費したCPU時間の長いジョブに高い優先度を与える。",
      "イ": "到着順方式では，ラウンドロビン方式に比べて特に処理時間の短いジョブの応答時間が短くなる。",
      "ウ": "優先度順方式では，一部のジョブの応答時間が極端に長くなることがある。",
      "エ": "ラウンドロビン方式では，ジョブに割り当てるCPU時間（タイムクウォンタム）を短くするほど，到着順方式に近づく。"
    },
    "answer": "ウ",
    "explanation": "優先度順方式では実行可能なジョブのうち優先度の高いものを選びます。高優先度のジョブが来続けると、低優先度のジョブの実行が先送りされることがあります。",
    "choiceExplanations": {
      "ア": "処理時間順方式は処理時間の短いジョブを優先します。既に消費した時間が長いことを優先する説明ではありません。",
      "イ": "到着順方式では先に長いジョブが来ると、後ろの短いジョブもその終了まで待ちます。",
      "ウ": "高優先度のジョブが続くと、低優先度のジョブが長く待つ可能性があります。",
      "エ": "タイムクウォンタムを短くすると、切替えが増えます。1回で実行が終わるほど長くすると到着順方式に近づきます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 高度試験共通 午前I 問6（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am1-q7",
    "exam": "sc",
    "session": "am1",
    "year": 2011,
    "season": "spring",
    "qNumber": 7,
    "type": "multiple-choice",
    "category": "ソフトウェア",
    "topicTags": [
      "クロスコンパイラ",
      "目的プログラム"
    ],
    "difficulty": 3,
    "question": "あるコンピュータ上で，異なる命令形式のコンピュータで実行できる目的プログラムを生成する言語処理プログラムはどれか。",
    "choices": {
      "ア": "エミュレータ",
      "イ": "クロスコンパイラ",
      "ウ": "最適化コンパイラ",
      "エ": "プログラムジェネレータ"
    },
    "answer": "イ",
    "explanation": "クロスコンパイラは、コンパイルを実行するホストと、生成したプログラムを実行するターゲットで命令形式などが異なる場合に使います。例えばPC上で組込み機器向けの機械語を生成できます。",
    "choiceExplanations": {
      "ア": "別のコンピュータの環境をまねて既存のプログラムを動かすのがエミュレータです。",
      "イ": "ホスト上で異なるターゲット向けの目的プログラムを生成するコンパイラです。",
      "ウ": "最適化コンパイラは実行速度やコードサイズなどを改善します。異なる命令形式を対象とすることは定義に含まれません。",
      "エ": "プログラムジェネレータは仕様などを基にプログラムを生成する一般的な仕組みです。別の命令形式への翻訳を指す名前ではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 高度試験共通 午前I 問7（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am1-q8",
    "exam": "sc",
    "session": "am1",
    "year": 2011,
    "season": "spring",
    "qNumber": 8,
    "type": "multiple-choice",
    "category": "ハードウェア",
    "topicTags": [
      "NAND",
      "ド・モルガンの法則"
    ],
    "difficulty": 3,
    "question": "NAND 素子を用いた次の組合せ回路の出力 Z を表す式はどれか。ここで，論理式中の・は論理積，＋は論理和，¬X は X の否定を表す。\n\n回路の接続\n\n| NAND素子 | 入力1 | 入力2 | 出力先 |\n| --- | --- | --- | --- |\n| 上段 | X | X | 右側のNAND素子の入力1 |\n| 下段 | Y | Y | 右側のNAND素子の入力2 |\n| 右側 | 上段の出力 | 下段の出力 | Z |",
    "choices": {
      "ア": "X・Y",
      "イ": "X＋Y",
      "ウ": "¬(X・Y)",
      "エ": "¬(X＋Y)"
    },
    "answer": "イ",
    "explanation": "同じ値 X をNANDの2入力に入れると出力は ¬X になります。Y についても ¬Y が得られます。右側のNANDの出力は ¬(¬X・¬Y) なので、ド・モルガンの法則により X＋Y です。",
    "choiceExplanations": {
      "ア": "X＝1、Y＝0の場合、回路の出力は1ですが、X・Yは0です。",
      "イ": "1段目はXとYをそれぞれ反転し、2段目のNANDで否定の論理積を反転するので、元の値の論理和です。",
      "ウ": "XとYを直接NANDに入れた式です。この回路では両入力が先に反転されています。",
      "エ": "論理和を反転したNORの式です。実際の回路はXとYの少なくとも一方が1なら1を出力します。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 高度試験共通 午前I 問8（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am1-q9",
    "exam": "sc",
    "session": "am1",
    "year": 2011,
    "season": "spring",
    "qNumber": 9,
    "type": "multiple-choice",
    "category": "ヒューマンインタフェース",
    "topicTags": [
      "アクセシビリティ",
      "入力フォーム"
    ],
    "difficulty": 3,
    "question": "Web ページの設計の例のうち，アクセシビリティを高める観点から適切なものはどれか。",
    "choices": {
      "ア": "音声を利用者に確実に聞かせるために，表示時に自動的に再生する。",
      "イ": "体裁の良いレイアウトにするために，表組みを用いる。",
      "ウ": "入力が必須な項目は，色で強調するだけでなく，項目名の隣に “(必須)” などと明記する。",
      "エ": "ハイパリンク先の内容が予測できるように，ハイパリンク画像の alt 属性にリンク先の URL を付記する。"
    },
    "answer": "ウ",
    "explanation": "色だけに意味を持たせると、色を区別しづらい人や読み上げを使う人に伝わらないことがあります。必須であることを項目の隣に文字でも示せば、色に頼らず判断できます。",
    "choiceExplanations": {
      "ア": "自動再生する音声は画面読み上げと重なり、情報を聞き取りづらくする場合があります。",
      "イ": "データ用の表を配置のためだけに使うと、読み上げで表の構造や読む順番が分かりにくくなる場合があります。",
      "ウ": "必須という文字情報があるので、強調色を判別できない場合も要件が伝わります。",
      "エ": "リンク画像の代替テキストでは、URLの文字列よりリンク先の内容や目的を示した方が理解しやすくなります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 高度試験共通 午前I 問9（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am1-q10",
    "exam": "sc",
    "session": "am1",
    "year": 2011,
    "season": "spring",
    "qNumber": 10,
    "type": "multiple-choice",
    "category": "マルチメディア",
    "topicTags": [
      "SMIL",
      "XML"
    ],
    "difficulty": 3,
    "question": "動画や音声などのマルチメディアコンテンツのレイアウトや再生のタイミングをXMLフォーマットで記述するためのW3C勧告はどれか。",
    "choices": {
      "ア": "Ajax",
      "イ": "CSS",
      "ウ": "SMIL",
      "エ": "SVG"
    },
    "answer": "ウ",
    "explanation": "SMILは、動画・音声・画像などを、画面のどこにどの順序やタイミングで表示・再生するかを記述するXMLベースのW3C規格です。別々のメディアを同期させる用途が識別点です。",
    "choiceExplanations": {
      "ア": "AjaxはWebページがサーバと非同期に通信して表示を更新する手法です。",
      "イ": "CSSは主に文書のレイアウトや見た目を指定するスタイルシート言語です。",
      "ウ": "複数のメディアの配置と再生時間、同期関係を記述する目的に合います。",
      "エ": "SVGはベクタ画像の構造をXMLで記述する規格です。出題の中心である異なるメディア間の同期を定義する規格はSMILです。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 高度試験共通 午前I 問10（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am1-q11",
    "exam": "sc",
    "session": "am1",
    "year": 2011,
    "season": "spring",
    "qNumber": 11,
    "type": "multiple-choice",
    "category": "データベース",
    "topicTags": [
      "関係代数",
      "射影"
    ],
    "difficulty": 3,
    "question": "関係データベースにおいて，表の中から特定の列だけを取り出す操作はどれか。",
    "choices": {
      "ア": "結合（join）",
      "イ": "射影（projection）",
      "ウ": "選択（selection）",
      "エ": "和（union）"
    },
    "answer": "イ",
    "explanation": "射影は関係から指定した属性だけを選び、列を絞る操作です。条件に合う行だけを絞る選択と対にして覚えると、行と列を混同しません。",
    "choiceExplanations": {
      "ア": "結合は、条件に基づいて複数の表の行を関連付け、属性を組み合わせる操作です。",
      "イ": "指定した属性を選ぶので、元の表から指定の列だけを取り出せます。",
      "ウ": "選択は条件を満たす行を取り出す操作です。残す列を指定する操作ではありません。",
      "エ": "和は同じ構造をもつ関係の行を合わせる操作です。列を取り出すこととは異なります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 高度試験共通 午前I 問11（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am1-q12",
    "exam": "sc",
    "session": "am1",
    "year": 2011,
    "season": "spring",
    "qNumber": 12,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [
      "SSL",
      "証明書",
      "RSA鍵交換"
    ],
    "difficulty": 3,
    "question": "SSLによるクライアントとWebサーバ間の通信手順 (1)〜(5) において，a，bに入る適切な語句の組合せはどれか。ここで，記述した手順は，一部簡略化している。\n\n(1) クライアントからのSSLによる接続要求に対し，Webサーバはサーバ証明書をクライアントに送付する。\n\n(2) クライアントは，保持している a によってこのサーバ証明書の正当性を確認する。\n\n(3) クライアントは，共通鍵生成用のデータを作成し，サーバ証明書に添付された b によってこの共通鍵生成用データを暗号化し，Webサーバに送付する。\n\n(4) 受け取ったWebサーバは，自らの秘密鍵によって暗号化された共通鍵生成用データを復号する。\n\n(5) クライアントとWebサーバの両者は，同一の共通鍵生成用データによって共通鍵を作成し，これ以降の両者間の通信は，この共通鍵による暗号化通信を行う。",
    "choices": {
      "ア": "a：クライアントの公開鍵 ／ b：Webサーバの秘密鍵",
      "イ": "a：クライアントの秘密鍵 ／ b：Webサーバの公開鍵",
      "ウ": "a：認証局の公開鍵 ／ b：Webサーバの公開鍵",
      "エ": "a：認証局の公開鍵 ／ b：Webサーバの秘密鍵"
    },
    "answer": "ウ",
    "explanation": "設問は旧来の公開鍵で共通鍵生成用データを保護するSSLの手順です。証明書は認証局の公開鍵で署名を確認し、確認済みの証明書に載ったWebサーバの公開鍵で生成用データを暗号化します。",
    "choiceExplanations": {
      "ア": "認証局の署名はクライアントの鍵で検証しません。Webサーバの秘密鍵もクライアントには配りません。",
      "イ": "データの暗号化にWebサーバの公開鍵を使うのは合っていますが、証明書の検証に使うのは認証局の公開鍵です。",
      "ウ": "署名者である認証局の公開鍵で証明書を検証し、その証明書に載るサーバの公開鍵を暗号化に使います。",
      "エ": "認証局の公開鍵で確認する点は合っていますが、Webサーバの秘密鍵はサーバ側で復号に使います。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 高度試験共通 午前I 問12（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am1-q13",
    "exam": "sc",
    "session": "am1",
    "year": 2011,
    "season": "spring",
    "qNumber": 13,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [
      "ソーシャルエンジニアリング",
      "情報管理"
    ],
    "difficulty": 3,
    "question": "緊急事態を装って組織内部の人間からパスワードや機密情報を入手する不正な行為は，どれに分類されるか。",
    "choices": {
      "ア": "ソーシャルエンジニアリング",
      "イ": "トロイの木馬",
      "ウ": "パスワードクラッキング",
      "エ": "踏み台攻撃"
    },
    "answer": "ア",
    "explanation": "ソーシャルエンジニアリングでは、人の信頼や思い込みにつけ込み、情報を話したり操作したりするよう誘います。この事例の識別点は、緊急を装って社員の判断に働き掛けていることです。",
    "choiceExplanations": {
      "ア": "人に働き掛けて機密情報を得ようとするので、ソーシャルエンジニアリングに分類します。",
      "イ": "トロイの木馬は、一見正当な機能やソフトウェアを装う不正プログラムです。",
      "ウ": "パスワードクラッキングは、パスワードを技術的に推測・解析する行為です。設問では人から聞き出しています。",
      "エ": "踏み台攻撃は、別の機器を中継に悪用して攻撃します。設問の記述には中継機器がありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 高度試験共通 午前I 問13（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am1-q14",
    "exam": "sc",
    "session": "am1",
    "year": 2011,
    "season": "spring",
    "qNumber": 14,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [
      "ゼロデイ攻撃",
      "脆弱性管理"
    ],
    "difficulty": 3,
    "question": "ゼロデイ攻撃の特徴はどれか。",
    "choices": {
      "ア": "セキュリティパッチが提供される前に攻撃する。",
      "イ": "特定のサイトに対し，日時を決めて，複数台のPCから同時に攻撃する。",
      "ウ": "特定のターゲットに対し，フィッシングメールを送信して不正サイトへ誘導する。",
      "エ": "不正中継が可能なメールサーバを見つけた後，それを踏み台にチェーンメールを大量に送信する。"
    },
    "answer": "ア",
    "explanation": "ゼロデイ攻撃では、悪用される脆弱性を修正するパッチがまだ提供されていません。防御する側が通常の更新で対応できるようになる前に攻撃が起きる点が特徴です。",
    "choiceExplanations": {
      "ア": "修正プログラムの提供前という条件が、ゼロデイ攻撃を区別する要点です。",
      "イ": "複数のPCが同時に攻撃したという条件だけでは、修正パッチが提供される前に脆弱性を悪用したかは判断できません。",
      "ウ": "標的にメールを送り偽サイトへ誘導する標的型フィッシングの説明です。未修正の脆弱性は条件にありません。",
      "エ": "メールの第三者中継を悪用する説明です。パッチ未提供であるとは示されていません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 高度試験共通 午前I 問14（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am1-q15",
    "exam": "sc",
    "session": "am1",
    "year": 2011,
    "season": "spring",
    "qNumber": 15,
    "type": "multiple-choice",
    "category": "システム開発技術",
    "topicTags": [
      "UML",
      "コンポジション",
      "多重度"
    ],
    "difficulty": 3,
    "question": "図は「顧客が商品を注文する」を表現した UML のクラス図である。「顧客が複数の商品をまとめて注文する」を表現したクラス図はどれか。ここで、「注文明細」は一つの注文に含まれる1種類の商品に対応し、「注文ヘッダ」は複数の「注文明細」を束ねた一つの注文に対応する。\n\n図のクラスと関連を次の表で示す。各多重度はクラス名に対応する。\n\n| 左側のクラス | 左側の多重度 | 右側のクラス | 右側の多重度 |\n| --- | --- | --- | --- |\n| 顧客 | 1 | 注文 | 0..* |\n| 注文 | 0..* | 商品 | 1 |\n\n選択肢の◆はコンポジションの集約側を表す。多重度1は必ず1、0..*は0以上、1..*は1以上を表す。",
    "choices": {
      "ア": "顧客 (1) ─ (0..*) 注文ヘッダ\n注文ヘッダ (1) ◆─ (1..*) 注文明細\n注文明細 (0..*) ─ (1) 商品",
      "イ": "顧客 (1) ─ (0..*) 注文ヘッダ\n注文ヘッダ (1..*) ─◆ (1) 注文明細\n注文明細 (0..*) ─ (1) 商品",
      "ウ": "顧客 (1) ─ (0..*) 注文明細\n注文ヘッダ (1) ◆─ (1..*) 注文明細\n注文ヘッダ (0..*) ─ (1) 商品",
      "エ": "顧客 (1) ─ (0..*) 注文明細\n注文ヘッダ (1..*) ─◆ (1) 注文明細\n注文ヘッダ (0..*) ─ (1) 商品"
    },
    "answer": "ア",
    "explanation": "注文ヘッダは顧客の一つの注文を表し、複数の商品を注文明細に分けて持ちます。ヘッダと明細は全体と部分の関係なので、黒ひし形をヘッダ側に置きます。明細はそれぞれ一種類の商品に対応します。",
    "choiceExplanations": {
      "ア": "顧客はヘッダを通じて注文し、ヘッダは一つ以上の明細を持ち、各明細が一種類の商品を参照します。",
      "イ": "黒ひし形が注文明細側にあり、明細が複数のヘッダをまとめる逆の構成です。",
      "ウ": "顧客が明細に直接関連し、商品がヘッダに関連しています。商品は明細ごとに関連付ける必要があります。",
      "エ": "黒ひし形が明細側にあり、顧客も明細に直接関連しています。商品は注文ヘッダに結び付いているため、明細ごとに一種類の商品を指定できません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 高度試験共通 午前I 問15（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am1-q16",
    "exam": "sc",
    "session": "am1",
    "year": 2011,
    "season": "spring",
    "qNumber": 16,
    "type": "multiple-choice",
    "category": "システム開発技術",
    "topicTags": [
      "単体テスト",
      "ドライバ",
      "スタブ"
    ],
    "difficulty": 3,
    "question": "テストで使用されるドライバ又はスタブの機能のうち，適切なものはどれか。",
    "choices": {
      "ア": "スタブは，テスト対象モジュールからの戻り値を表示・印刷する。",
      "イ": "スタブは，テスト対象モジュールを呼び出すモジュールである。",
      "ウ": "ドライバは，テスト対象モジュールから呼び出されるモジュールである。",
      "エ": "ドライバは，テスト対象モジュールに引数を渡して呼び出す。"
    },
    "answer": "エ",
    "explanation": "テスト対象の上位モジュールがまだない場合、ドライバが代わりに対象を呼び出します。対象が呼ぶ下位モジュールがまだない場合は、スタブが代わりに所定の応答を返します。",
    "choiceExplanations": {
      "ア": "テスト対象の戻り値を受け取るのは呼出し側です。スタブは対象に呼び出され、下位の依存先の代わりに値を返します。",
      "イ": "テスト対象を呼び出すのはドライバです。スタブは対象から呼び出される側です。",
      "ウ": "対象から呼び出される下位モジュールの代役はスタブです。",
      "エ": "ドライバは対象を呼び出す側として、検証したい入力を引数に渡します。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 高度試験共通 午前I 問16（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am1-q17",
    "exam": "sc",
    "session": "am1",
    "year": 2011,
    "season": "spring",
    "qNumber": 17,
    "type": "multiple-choice",
    "category": "ソフトウェア開発管理技術",
    "topicTags": [
      "共通フレーム2007",
      "取引の可視化"
    ],
    "difficulty": 3,
    "question": "共通フレーム2007をソフトウェア産業界に導入する目的として，適切なものはどれか。",
    "choices": {
      "ア": "ソフトウェア産業界において，ソフトウェア開発の生産性の尺度を統一する。",
      "イ": "ソフトウェアの開発及び取引における契約書や設計書など，文書の種類や書式を規定する。",
      "ウ": "ソフトウェアの開発及び取引の内容を明確にし，市場の透明性を高め，取引の更なる可視化を実現する。",
      "エ": "電子商取引を行う際に必要な国際会計基準への対応方法を標準化する。"
    },
    "answer": "ウ",
    "explanation": "共通フレーム2007は、ソフトウェアの取得・供給や開発から運用・保守までについて、作業や責任を共通用語で記述するための枠組みです。発注側と供給側が取引の範囲を共有しやすくなります。",
    "choiceExplanations": {
      "ア": "生産性を測る単位や尺度の統一ではなく、ライフサイクルの作業と役割を共通化します。",
      "イ": "作業や成果物を整理する枠組みですが、個々の契約書や設計書の書式を一律に規定するものではありません。",
      "ウ": "共通の言葉で開発・取引の内容を明示できるため、何を取引するかが見えやすくなります。",
      "エ": "電子商取引での国際会計基準への対応は、ソフトウェアのライフサイクルを整理する共通フレームの目的ではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 高度試験共通 午前I 問17（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am1-q18",
    "exam": "sc",
    "session": "am1",
    "year": 2011,
    "season": "spring",
    "qNumber": 18,
    "type": "multiple-choice",
    "category": "プロジェクトマネジメント",
    "topicTags": [
      "見積工数",
      "生産性"
    ],
    "difficulty": 3,
    "question": "あるプログラムの設計から結合テストまでの開発工程ごとの見積工数を表1に示す。また、この間の開発工程ごとの上級SEと初級SEの要員割当てを表2に示す。上級SEは、初級SEに比べて、プログラム作成・単体テストについて2倍の生産性を有する。表1の見積工数は、上級SEの生産性を基に算出している。\n\nすべての開発工程で、上級SEを1人追加して割り当てると、この間の開発工程の期間を何か月短縮できるか。ここで、開発工程の期間は重複させないものとし，要員全員が1か月当たり1人月の工数を投入するものとする。\n\n\n**表1**\n| 開発工程 | 見積工数（人月） |\n|---|---:|\n| 設計 | 6 |\n| プログラム作成・単体テスト | 12 |\n| 結合テスト | 12 |\n| 合計 | 30 |\n\n\n\n**表2**\n\n| 開発工程 | 上級SE（人） | 初級SE（人） |\n|---|---:|---:|\n| 設計 | 2 | 0 |\n| プログラム作成・単体テスト | 2 | 2 |\n| 結合テスト | 2 | 0 |",
    "choices": {
      "ア": "1",
      "イ": "2",
      "ウ": "3",
      "エ": "4"
    },
    "answer": "エ",
    "explanation": "追加前は設計3か月、作成・単体テスト4か月、結合テスト6か月で計13か月です。作成・単体テストの初級SE2人は上級SE1人分です。追加後はそれぞれ2、3、4か月で計9か月になり、4か月短縮できます。",
    "choiceExplanations": {
      "ア": "設計の短縮だけでは1か月ですが、作成・単体テストと結合テストも短縮します。",
      "イ": "結合テストの短縮は2か月ですが、他の2工程でもそれぞれ1か月短縮します。",
      "ウ": "作成・単体テストでも処理能力が上級SE換算3人分から4人分になり、12人月の期間が1か月縮みます。",
      "エ": "期間の短縮は設計1か月、作成・単体テスト1か月、結合テスト2か月で、合計4か月です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 高度試験共通 午前I 問18（表示用に体裁を調整）",
    "license": "IPA-public",
    "isCalculation": true
  },
  {
    "id": "sc-2011h-am1-q19",
    "exam": "sc",
    "session": "am1",
    "year": 2011,
    "season": "spring",
    "qNumber": 19,
    "type": "multiple-choice",
    "category": "プロジェクトマネジメント",
    "topicTags": [
      "品質管理",
      "パレート図"
    ],
    "difficulty": 3,
    "question": "パレート図の用途として，適切なものはどれか。",
    "choices": {
      "ア": "工程の状態や品質を時系列に表した図であり，工程が安定した状態にあるかどうかを判断するために用いる。",
      "イ": "項目別に層別して出現度数の大きさの順に並べるとともに累積和を示した図であり，主要な原因を識別するために用いる。",
      "ウ": "二つの特性を横軸と縦軸にとり測定値を打点した図であり，それらの相関を判断するために用いる。",
      "エ": "矢印付き大枝の先端に特性を，中枝，小枝に要因を表した図であり，どれがどれに影響しているかを分析するために用いる。"
    },
    "answer": "イ",
    "explanation": "パレート図では件数の多い項目から棒を並べ、累積件数や累積比率を示します。少数の項目で問題の何割を占めるかが分かり、優先して調べる原因を決められます。",
    "choiceExplanations": {
      "ア": "時系列のデータと管理限界から工程の安定性を見るのは管理図です。",
      "イ": "出現度数の大きい順の棒と累積和で、件数の多い要因と全体に占める割合を確認できます。",
      "ウ": "二つの変量の対応を点で表して相関を見るのは散布図です。",
      "エ": "原因を枝分かれさせて特性との関係を整理するのは特性要因図です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 高度試験共通 午前I 問19（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am1-q20",
    "exam": "sc",
    "session": "am1",
    "year": 2011,
    "season": "spring",
    "qNumber": 20,
    "type": "multiple-choice",
    "category": "サービスマネジメント",
    "topicTags": [
      "SLA",
      "サービスレベル"
    ],
    "difficulty": 3,
    "question": "SLAに記載する内容として，適切なものはどれか。",
    "choices": {
      "ア": "顧客とサービスプロバイダの間で合意されたサービスの目標及び責任範囲",
      "イ": "サービスデスクと IT サポート部門の役割分担",
      "ウ": "サービスプロバイダが提供するすべてのサービスの特徴，構成要素，料金",
      "エ": "利用者から出された IT サービスに対する業務要件"
    },
    "answer": "ア",
    "explanation": "SLAはサービス提供者と顧客が合意したサービス水準を文書化します。可用性や応答時間の目標、測定方法、双方の責任範囲などを明確にし、提供後の達成状況を評価できるようにします。",
    "choiceExplanations": {
      "ア": "顧客と提供者が合意した目標と責任範囲は、提供されるサービス水準を明確にするSLAの内容です。",
      "イ": "提供者内部の役割分担だけでは顧客と合意したサービスの目標が分かりません。",
      "ウ": "サービスの一覧や特徴、料金を提示するものはサービスカタログです。個々の顧客と合意した水準とは異なります。",
      "エ": "利用者の業務要件はSLAを決める材料です。それ自体は提供者と合意したサービス水準ではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 高度試験共通 午前I 問20（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am1-q21",
    "exam": "sc",
    "session": "am1",
    "year": 2011,
    "season": "spring",
    "qNumber": 21,
    "type": "multiple-choice",
    "category": "データベース",
    "topicTags": [
      "DA",
      "DBA",
      "データ標準化"
    ],
    "difficulty": 3,
    "question": "データ管理者（DA）とデータベース管理者（DBA）を別々に任命した場合の DA の役割として，適切なものはどれか。",
    "choices": {
      "ア": "業務データ量の増加傾向を把握し，ディスク装置の増設などを計画して実施する。",
      "イ": "システム開発の設計工程では，主に論理データベース設計を行い，データ項目を管理して標準化する。",
      "ウ": "システム開発のテスト工程では，主にパフォーマンスチューニングを担当する。",
      "エ": "システム障害が発生した場合には，データの復旧や整合性のチェックなどを行う。"
    },
    "answer": "イ",
    "explanation": "データ管理者（DA）は組織でデータ項目の定義や意味をそろえ、論理データベース設計を管理します。データベース管理者（DBA）は、実際のデータベースの設定や性能、復旧などを担当します。",
    "choiceExplanations": {
      "ア": "容量監視や装置の増設は、物理的なデータベース運用に関わるDBAの役割です。",
      "イ": "データを組織全体で一貫して使えるよう、項目を管理・標準化し、論理設計を担当するのがDAです。",
      "ウ": "パフォーマンスチューニングはデータベースの実装や物理設定を調整するDBAの役割です。",
      "エ": "障害に対するデータの復旧と整合性確認は、データベースの運用管理を担うDBAの役割です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 高度試験共通 午前I 問21（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am1-q22",
    "exam": "sc",
    "session": "am1",
    "year": 2011,
    "season": "spring",
    "qNumber": 22,
    "type": "multiple-choice",
    "category": "システム監査",
    "topicTags": [
      "システム監査基準",
      "ITガバナンス"
    ],
    "difficulty": 3,
    "question": "“システム監査基準”における，組織体がシステム監査を実施する目的はどれか。",
    "choices": {
      "ア": "外部の専門企業によるテストによって，社内ネットワーク環境の脆弱性を知り，ネットワーク環境を整備する。",
      "イ": "自社の強み・弱み，自社を取り巻く機会・脅威を整理し，新たな経営戦略・事業分野を設定する。",
      "ウ": "情報システムにまつわるリスクに対するコントロールの整備・運用状況を評価し，改善につなげることによって，IT ガバナンスの実現に寄与する。",
      "エ": "ソフトウェア開発の生産性のレベルを客観的に知り，開発組織の能力を向上させるために，より高い生産性レベルを目指して取り組む。"
    },
    "answer": "ウ",
    "explanation": "システム監査では、情報システムのリスクに対して必要な統制が整備され、意図どおり機能しているかを評価します。監査結果を改善につなげ、組織のITガバナンスに役立てます。",
    "choiceExplanations": {
      "ア": "脆弱性テストは技術面の一手段です。システム監査の目的は個別ネットワークの整備に限られません。",
      "イ": "自社と外部環境の分析で経営戦略を立てるのはSWOT分析などの用途です。",
      "ウ": "リスクへの統制の整備と運用を評価し、改善を通じてITガバナンスに寄与するという目的に合います。",
      "エ": "開発組織の生産性評価は限定的な改善活動で、システム監査の目的全体を表していません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 高度試験共通 午前I 問22（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am1-q23",
    "exam": "sc",
    "session": "am1",
    "year": 2011,
    "season": "spring",
    "qNumber": 23,
    "type": "multiple-choice",
    "category": "システム監査",
    "topicTags": [
      "システム管理基準",
      "情報システム化委員会"
    ],
    "difficulty": 3,
    "question": "“システム管理基準”によれば，情報システムの全体最適化を実現するために設置する情報システム化委員会の役割はどれか。",
    "choices": {
      "ア": "外部委託先を選定し，適切な業務遂行のための管理，監督を行う。",
      "イ": "業務活動に即した，物理的，論理的及び環境のセキュリティを確保する。",
      "ウ": "情報技術の動向に対応するため，技術採用に関する指針を明確にする。",
      "エ": "情報システムに係る法制度や社内規定に準拠する仕組みを確立する。"
    },
    "answer": "ウ",
    "explanation": "情報システム化委員会は、各部門の個別判断だけで技術が選ばれるのを防ぎ、全体最適化に向けた方針を整理します。情報技術の動向を踏まえて技術採用の指針を明らかにすることが役割に当たります。",
    "choiceExplanations": {
      "ア": "個別の委託先の選定と作業監督は外部委託管理です。全体最適化に向けた委員会の役割とは異なります。",
      "イ": "業務に応じた物理的、論理的及び環境の保護は、システム管理における個別のセキュリティ統制です。",
      "ウ": "組織横断の技術採用指針を定めると、部門ごとに異なる技術を選んで連携できなくなることを防げます。",
      "エ": "法制度や社内規定への準拠を確立する説明は法令順守の管理に当たります。設問の技術採用の方針とは目的が異なります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 高度試験共通 午前I 問23（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am1-q24",
    "exam": "sc",
    "session": "am1",
    "year": 2011,
    "season": "spring",
    "qNumber": 24,
    "type": "multiple-choice",
    "category": "システム監査",
    "topicTags": [
      "システム管理基準",
      "全体最適化計画"
    ],
    "difficulty": 3,
    "question": "“システム管理基準”によれば，組織全体の情報システムのあるべき姿を明確にする計画はどれか。",
    "choices": {
      "ア": "開発計画",
      "イ": "事業継続計画",
      "ウ": "全体最適化計画",
      "エ": "年間運用計画"
    },
    "answer": "ウ",
    "explanation": "全体最適化計画は、経営方針に沿って組織横断で情報システムのあるべき姿を定めます。この計画により、個別システムの立案や開発の方向をそろえられます。",
    "choiceExplanations": {
      "ア": "開発計画は選ばれたシステムをどう開発するかを具体化する計画です。",
      "イ": "事業継続計画は災害や障害に備えて重要業務を継続・復旧するための計画です。",
      "ウ": "部門をまたいで情報システム全体をどのような状態にするかを明確にする計画です。",
      "エ": "年間運用計画は既存システムを年間でどう運用するかを具体化します。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 高度試験共通 午前I 問24（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am1-q25",
    "exam": "sc",
    "session": "am1",
    "year": 2011,
    "season": "spring",
    "qNumber": 25,
    "type": "multiple-choice",
    "category": "システム開発技術",
    "topicTags": [
      "非機能要件",
      "可用性",
      "回復時間"
    ],
    "difficulty": 3,
    "question": "受注管理システムにおける要件のうち，非機能要件に該当するものはどれか。",
    "choices": {
      "ア": "顧客から注文を受け付けるとき，与信残金額を計算し，結果がマイナスになった場合は，入力画面に警告メッセージを表示すること",
      "イ": "受注管理システムの稼働率を決められた水準に維持するために，障害発生時は半日以内に回復できること",
      "ウ": "受注を処理するとき，倉庫に在庫がある商品はリアルタイムで自動的に在庫引当を行うこと",
      "エ": "出荷できる商品は，顧客から受注した情報を受注担当者がシステムに入力し，営業管理者が受注承認入力を行ったものに限ること"
    },
    "answer": "イ",
    "explanation": "非機能要件は、機能に求める品質や制約を表します。障害時に半日以内で復旧できるという目標は、受注処理の内容ではなく、運用上求められる回復性を定めています。",
    "choiceExplanations": {
      "ア": "与信残額を計算して条件により警告を表示するという、システムが行う処理の定義です。",
      "イ": "障害時に何時間で復旧するかという可用性・回復性の目標であり、非機能要件です。",
      "ウ": "在庫がある場合の自動引当という受注機能を定めています。リアルタイムという語があっても、主な記述は機能の要求です。",
      "エ": "承認済みの受注だけを出荷するという、業務ルールをシステムの機能にした要件です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 高度試験共通 午前I 問25（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am1-q26",
    "exam": "sc",
    "session": "am1",
    "year": 2011,
    "season": "spring",
    "qNumber": 26,
    "type": "multiple-choice",
    "category": "経営戦略マネジメント",
    "topicTags": [
      "コアコンピタンス",
      "競争優位"
    ],
    "difficulty": 3,
    "question": "コアコンピタンスを説明したものはどれか。",
    "choices": {
      "ア": "経営活動における基本精神や行動指針",
      "イ": "事業戦略の遂行によって達成すべき到達目標",
      "ウ": "自社を取り巻く環境に関するビジネス上の機会と脅威",
      "エ": "他社との差別化の源泉となる経営資源"
    },
    "answer": "エ",
    "explanation": "コアコンピタンスは、企業の競争優位を支える中核的な強みです。競合が容易に模倣できず、顧客に価値を提供できる技術、組織能力などが該当します。",
    "choiceExplanations": {
      "ア": "企業の基本精神や行動指針は、経営理念や行動規範に当たります。",
      "イ": "達成すべき到達点は経営や事業の目標です。コアコンピタンスはその達成に活用できる能力です。",
      "ウ": "機会と脅威は企業を取り巻く外部環境の分析項目です。",
      "エ": "模倣しにくい技術・能力など、他社との差別化を支える自社の経営資源の説明です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 高度試験共通 午前I 問26（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am1-q27",
    "exam": "sc",
    "session": "am1",
    "year": 2011,
    "season": "spring",
    "qNumber": 27,
    "type": "multiple-choice",
    "category": "技術戦略マネジメント",
    "topicTags": [
      "技術のSカーブ",
      "技術進化"
    ],
    "difficulty": 3,
    "question": "技術は，理想とする技術を目指す過程において，導入期，成長期，成熟期，衰退期，そして次の技術フェーズに移行するという進化の過程をたどる。この技術進化過程を表すものとして，適切なものはどれか。",
    "choices": {
      "ア": "技術のSカーブ",
      "イ": "需要曲線",
      "ウ": "バスタブ曲線",
      "エ": "ラーニングカーブ"
    },
    "answer": "ア",
    "explanation": "技術のSカーブでは、時間や投資に対する技術性能の伸びを描きます。導入期は伸びが緩やかで、成長期に加速し、成熟期には性能の限界に近づいて再び伸びが鈍くなります。",
    "choiceExplanations": {
      "ア": "技術性能の伸びが導入期、成長期、成熟期と変化する過程をS字形で表せます。",
      "イ": "需要曲線は価格と需要量の関係を示す図で、技術の成長段階を示すものではありません。",
      "ウ": "バスタブ曲線は機器の故障率の時間変化を表します。技術性能の成長を描くものではありません。",
      "エ": "ラーニングカーブは経験や連続した作業による習熟を表し、技術の導入から成熟までの変化とは対象が違います。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 高度試験共通 午前I 問27（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am1-q28",
    "exam": "sc",
    "session": "am1",
    "year": 2011,
    "season": "spring",
    "qNumber": 28,
    "type": "multiple-choice",
    "category": "ビジネスインダストリ",
    "topicTags": [
      "セル生産方式",
      "多品種生産"
    ],
    "difficulty": 3,
    "question": "セル生産方式の利点が生かせる対象はどれか。",
    "choices": {
      "ア": "生産性を上げるために，大量生産が必要なもの",
      "イ": "製品の仕様が長期間変わらないもの",
      "ウ": "多種類かつフレキシブルな生産が求められるもの",
      "エ": "標準化，単純化，専門化による分業が必要なもの"
    },
    "answer": "ウ",
    "explanation": "セル生産方式では、少人数の作業者が小さな作業単位で複数工程を担当します。固定した長いラインに比べ、品種や生産量に応じて作業を組み替えやすいことが利点です。",
    "choiceExplanations": {
      "ア": "同じ品種を大量に作る場合は、専用ラインで工程を分業する方が効率的な場合があります。",
      "イ": "仕様が安定して変化が少ない製品では、作業を柔軟に切り替える利点が生きにくくなります。",
      "ウ": "多品種の生産や仕様・数量の変更に、小さな作業単位で機動的に対応できます。",
      "エ": "細かい専門工程に分けるラインの特徴に近く、複数工程をまとめて担当するセルとは異なります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 高度試験共通 午前I 問28（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am1-q29",
    "exam": "sc",
    "session": "am1",
    "year": 2011,
    "season": "spring",
    "qNumber": 29,
    "type": "multiple-choice",
    "category": "企業活動",
    "topicTags": [
      "キャッシュフロー計算書",
      "営業活動"
    ],
    "difficulty": 3,
    "question": "キャッシュフロー計算書において，営業活動によるキャッシュフローに該当するものはどれか。",
    "choices": {
      "ア": "株式の発行による収入",
      "イ": "商品の仕入による支出",
      "ウ": "短期借入金の返済による支出",
      "エ": "有形固定資産の売却による収入"
    },
    "answer": "イ",
    "explanation": "商品を仕入れて販売することは本業の営業活動です。そこで生じる現金の支出は営業活動によるキャッシュフローに分類し、資金の調達・返済や固定資産の取得・売却は別区分にします。",
    "choiceExplanations": {
      "ア": "株式の発行は資金の調達なので、財務活動のキャッシュフローです。",
      "イ": "販売する商品を買う支出は、日常の営業活動に伴うキャッシュフローです。",
      "ウ": "借入金の返済は資金調達と返済に関わるため、財務活動に分類します。",
      "エ": "有形固定資産の売却は投資の回収なので、投資活動のキャッシュフローに分類します。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 高度試験共通 午前I 問29（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am1-q30",
    "exam": "sc",
    "session": "am1",
    "year": 2011,
    "season": "spring",
    "qNumber": 30,
    "type": "multiple-choice",
    "category": "法務",
    "topicTags": [
      "偽装請負",
      "指揮命令"
    ],
    "difficulty": 3,
    "question": "偽装請負となるものはどれか。",
    "choices": {
      "ア": "請負契約の要員が業務で使用するコンピュータや開発ツールなどは請負業者側で調達し管理する。",
      "イ": "請負契約の要員が発注先の事務所で業務を行う場合の規律，服装などの管理は，請負業者側で行う。",
      "ウ": "請負契約の要員と発注者の社員が混在しているチームで，発注者側の責任者が業務の割振り，指示を行う。",
      "エ": "請負契約の要員の時間外労働，休日労働は，業務の進捗状況などをみて請負業者の責任者が決める。"
    },
    "answer": "ウ",
    "explanation": "請負では、作業の割振りや指示を請負業者が自ら行います。契約の名称が請負でも、発注者が請負の要員に業務を直接割り振り、指示していれば、実態から偽装請負と判断されます。",
    "choiceExplanations": {
      "ア": "使用する機器を請負業者が調達・管理する行為は、請負業者が業務を独立して処理する要素です。",
      "イ": "発注者の事務所で勤務しても、服装などの規律を請負業者が管理するなら、その記述自体は発注者からの指揮命令ではありません。",
      "ウ": "発注者の責任者が請負要員にも直接作業を割り振り指示しているので、形式上の請負と実態が食い違っています。",
      "エ": "時間外・休日労働を請負業者の責任者が決めるのは、請負業者が労務管理を行っている形です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_koudo_am1_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 高度試験共通 午前I 問30（表示用に体裁を調整）",
    "license": "IPA-public"
  }
];
