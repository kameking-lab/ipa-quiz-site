import type { Question } from "@/lib/questions/types";

export const KENCHIKUSHI2_2020_QUESTIONS: Question[] = [
  {
    "id": "kenchikushi2-2020-annual-gakka-III-q1",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 1,
    "type": "multiple-choice",
    "category": "断面二次モーメント",
    "topicTags": [
      "断面二次モーメント"
    ],
    "difficulty": 3,
    "question": "図のような形状の等しい断面Ａ及び断面Ｂにおいて、図心を通るX軸に関する断面二次モーメントの値の組合せとして、正しいものは、次のうちどれか。ただし、小数点以下は四捨五入とする。",
    "choices": {
      "ア": "断面A：337 cm⁴、断面B：653 cm⁴",
      "イ": "断面A：337 cm⁴、断面B：689 cm⁴",
      "ウ": "断面A：337 cm⁴、断面B：769 cm⁴",
      "エ": "断面A：577 cm⁴、断面B：407 cm⁴",
      "オ": "断面A：577 cm⁴、断面B：653 cm⁴"
    },
    "answer": "イ",
    "officialAnswerNumber": "2",
    "explanation": "断面Aは幅2 cm・高さ10 cmの縦材2本と幅6 cm・高さ2 cmの横材で、2×(2×10³/12) + 6×2³/12 ≈ 337 cm⁴。断面Bは10 cm角の正方形から幅4 cm・高さ6 cmの欠損2つを引き、10×10³/12 − 2×(4×6³/12) ≈ 689 cm⁴です。",
    "choiceExplanations": {
      "ア": "Aの337 cm⁴は合います。Bから引く欠損は1箇所あたり4×6³/12＝72 cm⁴です。10 cm角の833.3 cm⁴から2箇所分を引くと約689 cm⁴です。",
      "イ": "縦材主体のAは337で上下に面積が集まるBは689となる。",
      "ウ": "Aの337 cm⁴は合います。Bの769 cm⁴は欠損を差し引いた量が不足しています。X軸方向に平行な幅を4 cm、軸に直角な高さを6 cmとして、2箇所分の144 cm⁴を引きます。",
      "エ": "Aの横材は図心がX軸上にあり、平行軸の定理による移動項は0です。縦材2本の合計333.3 cm⁴に横材の4 cm⁴を加えるので、577 cm⁴にはなりません。",
      "オ": "Aの縦材2本に中央の横材を加えると約337 cm⁴です。Bは10 cm角の断面から4×6 cmの欠損2箇所を引いた約689 cm⁴になります。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": true,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=2",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅲ（構造）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01",
    "imageUrls": [
      "/questions/kenchikushi2/transcribed/2020-annual-gakka-III-q1-sections.webp"
    ],
    "imageAltTexts": [
      "中央にX軸を示した断面Aと断面B。ともに縦横10 cm。Aは左右の縦材を中央で水平につなぎ、Bは上下の横材を中央で垂直につないでいる。各材の厚さは2 cm。"
    ]
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-III-q2",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 2,
    "type": "multiple-choice",
    "category": "梁の曲げ応力度",
    "topicTags": [
      "梁の曲げ応力度"
    ],
    "difficulty": 3,
    "question": "図のような等分布荷重wを受ける長さlの片持ち梁に断面b×hの部材を用いたとき、その部材に生じる最大曲げ応力度として、正しいものは、次のうちどれか。ただし、部材の自重は無視するものとする。",
    "choices": {
      "ア": "3wl²/(bh²)",
      "イ": "3wl²/(b²h)",
      "ウ": "6wl²/(bh²)",
      "エ": "6wl²/(b²h)",
      "オ": "6wl²/(b³h)"
    },
    "answer": "ア",
    "officialAnswerNumber": "1",
    "explanation": "固定端の曲げモーメントの大きさは wl²/2、幅b・高さhの長方形の断面係数は bh²/6 です。両者の比は (wl²/2)/(bh²/6) = 3wl²/(bh²) です。",
    "choiceExplanations": {
      "ア": "合力wlが固定端からl/2に作用し断面係数で割ると係数3になる。",
      "イ": "二乗するのは曲げに効く高さh。",
      "ウ": "合力の腕を全長とすると2倍になる。",
      "エ": "合力の腕と断面の向きがともに違う。",
      "オ": "分母が長さの四乗では応力度の単位にならない。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": true,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=3",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅲ（構造）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01",
    "imageUrls": [
      "/questions/kenchikushi2/transcribed/2020-annual-gakka-III-q2-cantilever.webp"
    ],
    "imageAltTexts": [
      "左端固定・右端自由の長さlの片持ち梁に下向きの等分布荷重wが作用する。部材断面は幅b・高さhの長方形。"
    ]
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-III-q3",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 3,
    "type": "multiple-choice",
    "category": "単純梁の応力",
    "topicTags": [
      "単純梁の応力"
    ],
    "difficulty": 3,
    "question": "図-1 のように集中荷重を受ける単純梁を、図-2 のような等分布荷重を受けるように荷重条件のみ変更した場合に生じる変化に関する次の記述のうち、最も不適当なものはどれか。ただし、梁は自重を無視するものとする。",
    "choices": {
      "ア": "支点Ａ及びＢの反力は、荷重条件変更後も、変わらない。",
      "イ": "最大曲げモーメントが、荷重条件変更後に、小さくなる。",
      "ウ": "Ｃ点におけるたわみが、荷重条件変更後に、小さくなる。",
      "エ": "軸方向力は、荷重条件変更後も、変わらない。",
      "オ": "最大せん断力が、荷重条件変更後に、小さくなる。"
    },
    "answer": "オ",
    "officialAnswerNumber": "5",
    "explanation": "図1の集中荷重は中央に12kN、図2の等分布荷重の合力も2kN/m×6m＝12kNで、作用位置は中央にある。どちらも左右の支点反力は6kNずつである。せん断力の絶対値が最も大きい支点直近では反力と同じ6kNとなるため、変更後も最大せん断力は小さくならない。",
    "choiceExplanations": {
      "ア": "左右対称で各支点は総荷重の半分を受ける。",
      "イ": "荷重の一部が支点に近づき中央の曲げが減る。",
      "ウ": "中央への集中が解けて曲げによる変形が減る。",
      "エ": "鉛直荷重だけで梁軸方向の外力はない。",
      "オ": "中央の集中荷重を等分布荷重に変えても合力は12kNで、各支点の反力は6kNのままである。最大せん断力も6kNで変わらない。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": true,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=3",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅲ（構造）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01",
    "imageUrls": [
      "/questions/kenchikushi2/transcribed/2020-annual-gakka-III-q3-load-comparison.webp"
    ],
    "imageAltTexts": [
      "スパン6 mで中央がCの同じ単純梁。図1はCに下向きの12 kNの集中荷重、図2は全長に下向きの2 kN/mの等分布荷重。"
    ]
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-III-q4",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 4,
    "type": "multiple-choice",
    "category": "静定ラーメン",
    "topicTags": [
      "静定ラーメン"
    ],
    "difficulty": 3,
    "question": "図のような曲げモーメント図となる静定ラーメンにおいて、受けている外力の大きさとして、正しいものは、次のうちどれか。ただし、曲げモーメント図は、材の引張側に描くものとする。",
    "choices": {
      "ア": "E点に鉛直下向き3P、F点に水平左向きPの外力が作用する。",
      "イ": "E点に鉛直下向き4P、F点に水平左向き0.5Pの外力が作用する。",
      "ウ": "E点に鉛直下向き4P、F点に水平左向きPの外力が作用する。",
      "エ": "E点に鉛直下向き5P、F点に水平左向き0.5Pの外力が作用する。",
      "オ": "E点に鉛直下向き5P、F点に水平左向きPの外力が作用する。"
    },
    "answer": "オ",
    "officialAnswerNumber": "5",
    "explanation": "曲げモーメント図の傾きは、曲げモーメントの変化量を部材の長さで割ったせん断力を表す。Ｅの左は(4P＋2P)/2＝3P、右は(2P＋2P)/2＝2Pで、逆向きの傾きから鉛直下向きの外力は5Pとなる。柱のＦより下は傾きがなく、上は2P/2＝Pなので、Ｆの外力は水平左向きにPである。",
    "choiceExplanations": {
      "ア": "3Pは梁左側のせん断力だけで右側も加える。",
      "イ": "Eでの傾きの差もFより上の傾きも過小。",
      "ウ": "水平力は合うが梁左側は(4P＋2P)/2で3Pある。",
      "エ": "Fから上の2mで2P変化するので水平力は0.5Pの倍。",
      "オ": "Eの両側の傾きは符号が逆で差は3P＋2P＝5P、Fでは2P/2＝P。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": true,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=4",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅲ（構造）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01",
    "imageUrls": [
      "/questions/kenchikushi2/transcribed/2020-annual-gakka-III-q4-moment-diagram.webp"
    ],
    "imageAltTexts": [
      "静定ラーメンの曲げモーメント図。支点A・D、上端の節点B・C、梁中央E、右柱中央Fを示す。全高とスパンは各4 m。B・E・Cのモーメントの大きさは4P・2P・2P。"
    ],
    "choiceImageUrls": {
      "ア": "/questions/kenchikushi2/transcribed/2020-annual-gakka-III-q4-choice-1.webp",
      "イ": "/questions/kenchikushi2/transcribed/2020-annual-gakka-III-q4-choice-2.webp",
      "ウ": "/questions/kenchikushi2/transcribed/2020-annual-gakka-III-q4-choice-3.webp",
      "エ": "/questions/kenchikushi2/transcribed/2020-annual-gakka-III-q4-choice-4.webp",
      "オ": "/questions/kenchikushi2/transcribed/2020-annual-gakka-III-q4-choice-5.webp"
    }
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-III-q5",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 5,
    "type": "multiple-choice",
    "category": "静定トラス",
    "topicTags": [
      "静定トラス"
    ],
    "difficulty": 3,
    "question": "図のような外力を受ける静定トラスにおいて、部材Ａに生じる軸方向力の値として、正しいものは、次のうちどれか。ただし、軸方向力は、引張力を「+」、圧縮力を「-」とする。",
    "choices": {
      "ア": "−3√2 kN",
      "イ": "−√2 kN",
      "ウ": "0 kN",
      "エ": "＋√2 kN",
      "オ": "＋3√2 kN"
    },
    "answer": "イ",
    "officialAnswerNumber": "2",
    "explanation": "支点反力を求めてから各節点の水平・鉛直方向の力を釣り合わせます。部材Aの軸力が引張側に出るか圧縮側に出るかを確認します。右反力は3×3/9＝1kNで中央区間の切断面ではAの鉛直成分がこれに抗し圧縮の√2kN。",
    "choiceExplanations": {
      "ア": "荷重全体でなく右反力分を分解する。",
      "イ": "右反力は3×3/9＝1kNで中央区間の切断面ではAの鉛直成分がこれに抗し圧縮の√2kN。",
      "ウ": "上下弦材が水平なのでAがせん断を伝える。",
      "エ": "右側を取り出すとAは右下へ押す力が要る。",
      "オ": "右反力は3kNより小さく符号も圧縮となる。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": true,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=5",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅲ（構造）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01",
    "imageUrls": [
      "/questions/kenchikushi2/transcribed/2020-annual-gakka-III-q5-truss.webp"
    ],
    "imageAltTexts": [
      "高さ3 m、3 m間隔で横に3区間のトラス。左から2番目の上段節点に下向き3 kNの荷重が作用する。部材Aはこの節点から右隣の下段節点につながる斜材。"
    ]
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-III-q6",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 6,
    "type": "multiple-choice",
    "category": "弾性座屈",
    "topicTags": [
      "弾性座屈"
    ],
    "difficulty": 3,
    "question": "図のような長さl（m）の柱（材端条件は、一端自由、他端固定とする。）に圧縮力Pが作用したとき、次のlとIとの組合せのうち、弾性座屈荷重が最も大きくなるものはどれか。ただし、Iは断面二次モーメントの最小値とし、それぞれの柱は同一の材質で、断面は一様とする。",
    "choices": {
      "ア": "l：2.0 m、I：2×10⁻⁵ m⁴",
      "イ": "l：2.5 m、I：3×10⁻⁵ m⁴",
      "ウ": "l：3.0 m、I：4×10⁻⁵ m⁴",
      "エ": "l：3.5 m、I：5×10⁻⁵ m⁴",
      "オ": "l：4.0 m、I：6×10⁻⁵ m⁴"
    },
    "answer": "ア",
    "officialAnswerNumber": "1",
    "explanation": "全選択肢の材端条件は等しいため、有効座屈長さに掛かる係数は共通です。断面二次モーメント I を l² で割った値を比較します。同じ支持条件と材料ならI/l²の共通因子を除いた2/4＝0.5が最大。",
    "choiceExplanations": {
      "ア": "同じ支持条件と材料ならI/l²の共通因子を除いた2/4＝0.5が最大。",
      "イ": "3/6.25＝0.48で0.5に届かない。",
      "ウ": "4/9は約0.444で長さの影響が勝る。",
      "エ": "5/12.25は約0.408に下がる。",
      "オ": "Iは最大だが6/16＝0.375と比は最小。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": true,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=5",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅲ（構造）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01",
    "imageUrls": [
      "/questions/kenchikushi2/transcribed/2020-annual-gakka-III-q6-column.webp"
    ],
    "imageAltTexts": [
      "長さlで上端自由・下端固定の柱の両端に、軸方向の圧縮力Pが作用する。"
    ]
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-III-q7",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 7,
    "type": "multiple-choice",
    "category": "荷重・地震力",
    "topicTags": [
      "荷重・地震力"
    ],
    "difficulty": 3,
    "question": "構造計算における設計用地震力に関する次の記述のうち、最も不適当なものはどれか。",
    "choices": {
      "ア": "許容応力度等計算において、地盤が著しく軟弱な区域として指定された区域内における木造の建築物の標準せん断力係数C0は、原則として、0.3 以上とする。",
      "イ": "振動特性係数R_tの算出のための地盤種別は、基礎底部の直下の地盤が、主として岩盤や硬質砂れき層などの地層によって構成されている場合、第一種地盤とする。",
      "ウ": "建築物の地上部分の各階における地震層せん断力係数C_iは、一般に、上階になるほど小さくなる。",
      "エ": "建築物の地下の各部分に作用する地震力の計算に用いる水平震度kは、一般に、地盤面から深さ20 mまでは深さが深くなるほど小さくなる。",
      "オ": "地震地域係数Zは、過去の震害の程度及び地震活動の状況などに応じて、各地域ごとに1.0 から0.7 までの範囲内において定められている。"
    },
    "answer": "ウ",
    "officialAnswerNumber": "3",
    "explanation": "出題当時の基準では、高さ方向の分布係数Aiは上階ほど一般に大きくなり層せん断力そのものの大小とは異なる。地域係数などが同じであれば、上階ほど地震層せん断力係数は大きくなる。係数に掛ける重量は上階ほど小さくなるため、係数と計算結果の力とを区別する。",
    "choiceExplanations": {
      "ア": "指定軟弱地盤の木造には通常より大きな係数を使う。",
      "イ": "岩盤など硬い地盤は第一種に分類される。",
      "ウ": "高さ方向の分布係数Aiは上階ほど一般に大きくなり層せん断力そのものの大小とは異なる。",
      "エ": "地下は深くなるほど周囲の地盤の拘束を受ける。",
      "オ": "地域ごとの地震活動に応じて係数を設定する。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=6",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅲ（構造）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-III-q8",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 8,
    "type": "multiple-choice",
    "category": "風圧力",
    "topicTags": [
      "風圧力"
    ],
    "difficulty": 3,
    "question": "図のような方向に風を受ける建築物のＡ点における風圧力の大きさとして、最も適当なものは、次のうちどれか。ただし、速度圧は1,000 N/m²とし、建築物の外圧係数及び内圧係数は、図に示す値とする。\n\n※四角で囲んだ値は外圧係数を、（　）内の値は内圧係数を示す。",
    "choices": {
      "ア": "200N/m²",
      "イ": "600N/m²",
      "ウ": "800N/m²",
      "エ": "1,000N/m²",
      "オ": "1,200N/m²"
    },
    "answer": "エ",
    "officialAnswerNumber": "4",
    "explanation": "Ａ点の風圧力は、速度圧に外圧係数と内圧係数の差を掛けて求める。内圧係数は負なので、外圧係数0.8から−0.2を引いた値は1.0になる。この差を速度圧1,000N/m²に掛けると、求める風圧力も1,000N/m²となる。",
    "choiceExplanations": {
      "ア": "内圧係数の絶対値0.2だけを速度圧に掛けており外圧の寄与が抜けている。",
      "イ": "内圧は負なので0.2を引くと符号が逆。",
      "ウ": "外圧だけで室内側の吸引を含まない。",
      "エ": "係数差は0.8−(−0.2)＝1で速度圧と同じ値。",
      "オ": "係数差は1.2にはならず内圧の寄与が過大。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": true,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=6",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅲ（構造）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01",
    "imageUrls": [
      "/questions/kenchikushi2/transcribed/2020-annual-gakka-III-q8-wind-pressure.webp"
    ],
    "imageAltTexts": [
      "左側から建築物に風が当たり、風上側の壁のA点で外圧係数は0.8。反対側の壁は−0.4、左屋根面は−1.0、右屋根面は−0.5で、内圧係数は−0.2。"
    ]
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-III-q9",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 9,
    "type": "multiple-choice",
    "category": "地盤・基礎",
    "topicTags": [
      "地盤・基礎"
    ],
    "difficulty": 3,
    "question": "地盤及び基礎構造に関する次の記述のうち、最も不適当なものはどれか。",
    "choices": {
      "ア": "一般の地盤において、地盤の長期許容応力度の大小関係は、岩盤 ＞ 粘土質地盤 ＞ 密実な砂質地盤である。",
      "イ": "直接基礎の鉛直支持力は、原地盤から推定した地盤定数による支持力式を用いる方法又は平板載荷試験による方法のいずれかによって算定する。",
      "ウ": "不同沈下が生じないようにするため、原則として、直接基礎と杭基礎との混用は避ける。",
      "エ": "基礎に直接作用する固定荷重は、一般に、基礎構造各部の自重のほか、基礎スラブ上部の土被りの重量を考慮する。",
      "オ": "直接基礎の底盤の位置は、原則として、支持地盤以下とし、かつ、表土層以下で土の含水変化や凍結のおそれの少ない深さとする。"
    },
    "answer": "ア",
    "officialAnswerNumber": "1",
    "explanation": "密実な砂質地盤は粒子間の摩擦で一般の粘土質地盤より大きな圧力を支える。設問で比べる一般の地盤では、岩盤、砂質地盤、粘土質地盤の順に長期許容応力度が小さくなる。砂と粘土の順を逆にしない。",
    "choiceExplanations": {
      "ア": "密実な砂質地盤は粒子間の摩擦で一般の粘土質地盤より大きな圧力を支える。",
      "イ": "地盤の強さや載荷試験から支持力を求める。",
      "ウ": "支持層や沈下特性が異なると建物が傾く。",
      "エ": "埋め戻した土も基礎に鉛直荷重を加える。",
      "オ": "浅すぎると凍結膨張で基礎が持ち上がる。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=7",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅲ（構造）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-III-q10",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 10,
    "type": "multiple-choice",
    "category": "木造の部材",
    "topicTags": [
      "木造の部材"
    ],
    "difficulty": 3,
    "question": "木造建築物の部材の名称とその説明との組合せとして、最も不適当なものは、次のうちどれか。",
    "choices": {
      "ア": "真束｜小屋組（洋小屋）において、中央で棟木や合掌を受ける部材",
      "イ": "長押｜鴨居の上端に水平に取り付けられる和室の化粧造作材",
      "ウ": "面戸板｜垂木と垂木の間において、野地板と軒桁との間にできる隙間をふさぐために用いる板材",
      "エ": "転び止め｜小屋組においては、合掌の上に母屋を取り付ける際に、母屋が移動・回転しないように留めておく部材",
      "オ": "際根太｜大引と平行に柱や間柱の側面に取り付け、根太の端部を受ける部材"
    },
    "answer": "オ",
    "officialAnswerNumber": "5",
    "explanation": "際根太は壁際に沿って床板の端を支え根太の端を受ける材は根太掛け。際根太は床と壁が接する位置に置いて床板を支持する。これに対し、根太掛けは壁側で根太そのものの端部を受ける。",
    "choiceExplanations": {
      "ア": "小屋の中央で棟付近を支える縦材。",
      "イ": "柱面に沿って横に通す和室の意匠材。",
      "ウ": "屋根面と横架材の間の隙間をふさぐ。",
      "エ": "横から拘束して細長い部材の倒れを防ぐ。",
      "オ": "際根太は壁際に沿って床板の端を支え根太の端を受ける材は根太掛け。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=7",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅲ（構造）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-III-q11",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 11,
    "type": "multiple-choice",
    "category": "木造軸組",
    "topicTags": [
      "木造軸組"
    ],
    "difficulty": 3,
    "question": "木造建築物の構造設計に関する次の記述のうち、最も不適当なものはどれか。",
    "choices": {
      "ア": "地震力に対して必要な単位床面積当たりの耐力壁の有効長さは、一般に、壁や屋根の重量によって異なる。",
      "イ": "風圧力に対して必要な耐力壁の有効長さを求める場合、見付面積に乗ずる数値は、平家建ての建築物と2 階建ての建築物の2 階部分とでは同じ値である。",
      "ウ": "軸組構法では、建築物の十分な耐力を確保するために、継手位置をそろえる。",
      "エ": "枠組壁工法において、耐力壁線によって囲まれた部分の水平投影面積を60 m²とする場合、床版の枠組材と床材とを緊結する部分を構造耐力上有効に補強する必要がある。",
      "オ": "枠組壁工法において、セットバックやオーバーハングにより上下階の耐力壁線が一致しない場合、上階の壁からの鉛直力などが床版を介して下階に伝わるように設計する。"
    },
    "answer": "ウ",
    "officialAnswerNumber": "3",
    "explanation": "継手をそろえると弱い断面が集中するので位置をずらして力の伝達経路を確保する。継手は材の断面が連続しない部分なので、同じ位置に集めると応力が集中したときに複数の材が同時に弱点となる。",
    "choiceExplanations": {
      "ア": "重い屋根ほど地震時の慣性力が大きい。",
      "イ": "風に対する必要壁量は見付面積を基にする。",
      "ウ": "継手をそろえると弱い断面が集中するので位置をずらして力の伝達経路を確保する。",
      "エ": "開口で失った耐力を周辺材で補う。",
      "オ": "上階の荷重を下階の壁から基礎へ流す。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=7",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅲ（構造）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-III-q12",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 12,
    "type": "multiple-choice",
    "category": "木質接合",
    "topicTags": [
      "木質接合"
    ],
    "difficulty": 3,
    "question": "木質構造に関する次の記述のうち、最も不適当なものはどれか。",
    "choices": {
      "ア": "土台継手の上木側に、アンカーボルトを設置した。",
      "イ": "引張力を受けるボルト接合部において、ボルトの材質、ボルトの径、座金の寸法及び樹種が同じであったので、許容引張耐力は、ボルトが長くなるほど大きくなることを考慮した。",
      "ウ": "柱の上下端部と横架材の接合部は、ほぞ差しなどによって、せん断力を伝達できる仕口とした。",
      "エ": "大規模木造建築物の接合部に用いられる接合金物は、火災等により加熱されると急激に耐力が低下する特性があるので、部材内部に埋め込むようにした。",
      "オ": "燃えしろ設計では、柱や梁の燃えしろを除いた有効断面を用いて許容応力度等計算を行った。"
    },
    "answer": "イ",
    "officialAnswerNumber": "2",
    "explanation": "ボルトの引張強さや座金下のめり込みで決まり軸を長くしても断面や支圧面積は増えない。引抜きに抵抗する断面積にはボルト径が、木部への圧力の分散には座金寸法が関係する。設問の軸長と区別する。",
    "choiceExplanations": {
      "ア": "上木を押さえると継手全体の浮上りを防げる。",
      "イ": "ボルトの引張強さや座金下のめり込みで決まり軸を長くしても断面や支圧面積は増えない。",
      "ウ": "柱頭柱脚で引張力を伝えれば壁の浮上りを防げる。",
      "エ": "金物を木で覆うと火災時の温度上昇が遅れる。",
      "オ": "炭化で失う外周を除いた残存断面で検討する。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=8",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅲ（構造）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-III-q13",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 13,
    "type": "multiple-choice",
    "category": "補強コンクリートブロック造",
    "topicTags": [
      "補強コンクリートブロック造"
    ],
    "difficulty": 3,
    "question": "No.13　補強コンクリートブロック造",
    "choices": {
      "ア": "原本の1",
      "イ": "原本の2",
      "ウ": "原本の3",
      "エ": "原本の4",
      "オ": "原本の5"
    },
    "answer": "ア",
    "officialAnswerNumber": "1",
    "explanation": "出題当時の基準では、耐力壁端部には曲げによる引張力が集中するので縦筋にD13以上を用いD10では細い。壁端部は圧縮と引張りが交互に集中する位置で、壁の中央部と同じ鉄筋径をそのまま用いず、端部に必要な断面を確保する。",
    "choiceExplanations": {
      "ア": "耐力壁端部には曲げによる引張力が集中するので縦筋にD13以上を用いD10では細い。",
      "イ": "溶接で一体化すれば空洞内で重ねる場合の充塡不足を避けられる。",
      "ウ": "端や隅を一体打ちして壁同士の結合を強める。",
      "エ": "臥梁が各壁をつなぎ水平力を分配する。",
      "オ": "短すぎる壁片を除くため高さとの比と絶対長さの両方を制限する。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": true,
    "imageUrls": [
      "/questions/kenchikushi2/2020-annual-gakka-III/q13.webp"
    ],
    "imageAltTexts": [
      "2020年 二級建築士試験 学科Ⅲ（構造） No.13 補強コンクリートブロック造の問題と選択肢"
    ],
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=8",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅲ（構造）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-III-q14",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 14,
    "type": "multiple-choice",
    "category": "RC構造",
    "topicTags": [
      "RC構造"
    ],
    "difficulty": 3,
    "question": "鉄筋コンクリート構造に関する次の記述のうち、最も不適当なものはどれか。",
    "choices": {
      "ア": "柱のコンクリート全断面積に対する主筋全断面積の割合は、一般に、0.8 ％以上とする。",
      "イ": "地震時の柱の靱性を確保するために、帯筋としてスパイラル筋を用いることは有効である。",
      "ウ": "部材の曲げモーメントに対する断面算定においては、一般に、コンクリートの引張応力度を考慮する必要がある。",
      "エ": "あばら筋は、一般に、梁のひび割れの伸展の防止や、部材のせん断終局強度及び靱性の確保に有効である。",
      "オ": "壁板の厚さが200 mm以上の壁部材の壁筋は、複配筋（ダブル配筋）とする。"
    },
    "answer": "ウ",
    "officialAnswerNumber": "3",
    "explanation": "曲げで引張側にひび割れが生じるため通常はコンクリートの引張抵抗を無視し鉄筋に負担させる。長期の曲げの検討では、引張側の鉄筋と圧縮側のコンクリートが主に抵抗するとして、断面内の力のつり合いを考える。",
    "choiceExplanations": {
      "ア": "最低主筋比で軸力や曲げに抵抗する鉄筋を確保する。",
      "イ": "帯筋の拘束効果で柱の変形能力を高める。",
      "ウ": "曲げで引張側にひび割れが生じるため通常はコンクリートの引張抵抗を無視し鉄筋に負担させる。",
      "エ": "斜めひび割れを横切り急激なせん断破壊を防ぐ。",
      "オ": "厚い壁の両面近くに配筋して表面のひび割れを抑える。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=9",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅲ（構造）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-III-q15",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 15,
    "type": "multiple-choice",
    "category": "RC配筋",
    "topicTags": [
      "RC配筋"
    ],
    "difficulty": 3,
    "question": "鉄筋コンクリート構造における配筋に関する次の記述のうち、最も不適当なものはどれか。",
    "choices": {
      "ア": "鉄筋の重ね継手を、部材応力及び鉄筋の応力度の小さい箇所に設けた。",
      "イ": "D35 の異形鉄筋の継手を、重ね継手とした。",
      "ウ": "柱のせん断補強筋比を、0.2 ％とした。",
      "エ": "梁の圧縮鉄筋は、長期荷重によるクリープたわみの抑制及び地震時における靱性の確保に有効であることから、全スパンにわたって複筋梁とした。",
      "オ": "ラーメン構造の中間階にある内柱の柱梁接合部において、大梁主筋を通し配筋としたので、地震時の接合部内における大梁主筋の付着応力度の検討を行った。"
    },
    "answer": "イ",
    "officialAnswerNumber": "2",
    "explanation": "出題当時の基準では、D35の太径筋は伝達力が大きく付着割裂を生じやすいので原則として重ね継手を避ける。重ね継手では鉄筋の力を周囲のコンクリートとの付着で伝える。太径筋では圧接や機械式など適用できる継手を選ぶ。",
    "choiceExplanations": {
      "ア": "引張力の小さい位置なら付着による力の受渡しが容易。",
      "イ": "D35の太径筋は伝達力が大きく付着割裂を生じやすいので原則として重ね継手を避ける。",
      "ウ": "最低限の横補強で柱のせん断に抵抗する。",
      "エ": "圧縮側の鉄筋は長期のたわみを抑える。",
      "オ": "鉄筋とコンクリートが一体で働くには付着が必要。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=9",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅲ（構造）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-III-q16",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 16,
    "type": "multiple-choice",
    "category": "鉄骨構造",
    "topicTags": [
      "鉄骨構造"
    ],
    "difficulty": 3,
    "question": "鉄骨構造に関する次の記述のうち、最も不適当なものはどれか。",
    "choices": {
      "ア": "埋込み形式の柱脚においては、一般に、柱幅（柱の見付け幅のうち大きいほう）の2 倍以上の埋込み深さを確保する。",
      "イ": "引張材の有効断面積は、ボルト孔などの断面欠損を考慮して算出する。",
      "ウ": "トラスの弦材においては、一般に、構面内の座屈に関する座屈長さを、節点間距離とすることができる。",
      "エ": "断面の弱軸まわりに曲げモーメントを受けるＨ形鋼の梁については、横座屈を考慮する必要はない。",
      "オ": "Ｈ形鋼を梁に用いる場合、一般に、曲げモーメントをウェブで、せん断力をフランジで負担させるものとする。"
    },
    "answer": "オ",
    "officialAnswerNumber": "5",
    "explanation": "中立軸から遠いフランジの引張りと圧縮で曲げを負担しウェブが主にせん断を伝える。曲げに対しては上のフランジと下のフランジの間の距離が効き、ウェブは二つのフランジをつなぐ位置でせん断に抵抗する。",
    "choiceExplanations": {
      "ア": "埋込み部分の支圧で柱脚の曲げを伝える。",
      "イ": "ボルト孔では引張りに効く正味面積が減る。",
      "ウ": "節点で構面内の横移動を拘束できる。",
      "エ": "弱軸曲げでは強軸曲げに特有の圧縮フランジの横座屈が問題にならない。",
      "オ": "中立軸から遠いフランジの引張りと圧縮で曲げを負担しウェブが主にせん断を伝える。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=10",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅲ（構造）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-III-q17",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 17,
    "type": "multiple-choice",
    "category": "鉄骨接合",
    "topicTags": [
      "鉄骨接合"
    ],
    "difficulty": 3,
    "question": "鉄骨構造の接合に関する次の記述のうち、最も不適当なものはどれか。",
    "choices": {
      "ア": "片面溶接による部分溶込み溶接は、荷重の偏心によって生じる付加曲げによる引張応力がルート部に作用する箇所には使用しない。",
      "イ": "一つの継手に突合せ溶接と隅肉溶接を併用する場合、それぞれの応力は、各溶接継目の許容耐力に応じて分担させることができる。",
      "ウ": "応力を伝達する重ね継手の溶接には、原則として、2 列以上の隅肉溶接を用いる。",
      "エ": "高力ボルトの接合において、ボルト孔の中心間の距離は、公称軸径の2 倍以上とする。",
      "オ": "山形鋼や溝形鋼をガセットプレートの片側にのみ接合する場合は、偏心の影響を考慮して設計する。"
    },
    "answer": "エ",
    "officialAnswerNumber": "4",
    "explanation": "出題当時の基準では、孔間の母材を確保するため中心間隔は公称軸径の2.5倍以上で2倍では不足する。ボルト孔を近づけると二つの孔の間に残る鋼板が狭くなるため、孔位置はボルトの径に応じて離す。",
    "choiceExplanations": {
      "ア": "裏側の溶込み不足は繰返し荷重で亀裂の起点となる。",
      "イ": "先に摩擦接合を締めてすべりのない状態を作る。",
      "ウ": "短い溶接では始終端の不完全な部分の割合が増す。",
      "エ": "孔間の母材を確保するため中心間隔は公称軸径の2.5倍以上で2倍では不足する。",
      "オ": "重心と接合線がずれると付加曲げが生じる。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=10",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅲ（構造）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-III-q18",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 18,
    "type": "multiple-choice",
    "category": "構造計画",
    "topicTags": [
      "構造計画"
    ],
    "difficulty": 3,
    "question": "建築物の固有周期に関する次の記述のうち、最も不適当なものはどれか。",
    "choices": {
      "ア": "建築物は、水平剛性が同じであれば、質量が小さいほど固有周期が長くなる。",
      "イ": "形状及び高さが同じであれば、一般に、鉄筋コンクリート造建築物に比べて鉄骨造建築物のほうが固有周期が長くなる。",
      "ウ": "鉄筋コンクリート造建築物では、一般に、躯体にひび割れが発生するほど固有周期が長くなる。",
      "エ": "鉄筋コンクリート造建築物において、柱と腰壁の間に耐震スリットを設けると、設けない場合に比べて固有周期が長くなる。",
      "オ": "免震構造を採用した建築物は、一般に、免震構造を採用しない場合と比べて固有周期が長くなる。"
    },
    "answer": "ア",
    "officialAnswerNumber": "1",
    "explanation": "周期は2π√(質量/剛性)で剛性一定なら軽いほど短くなる。質量が小さいと同じ剛性に対して慣性が小さく、変位から元へ戻る動きが速くなる。よって設問の周期の大小が逆である。",
    "choiceExplanations": {
      "ア": "周期は2π√(質量/剛性)で剛性一定なら軽いほど短くなる。",
      "イ": "鉄骨造は一般に質量に比べ水平剛性が低い。",
      "ウ": "ひび割れで有効剛性が低下する。",
      "エ": "腰壁の拘束が外れて柱の変形できる長さが増す。",
      "オ": "柔らかい免震層が建物全体の水平剛性を下げる。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=11",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅲ（構造）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-III-q19",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 19,
    "type": "multiple-choice",
    "category": "耐震設計",
    "topicTags": [
      "耐震設計"
    ],
    "difficulty": 3,
    "question": "建築物の構造計画に関する次の記述のうち、最も不適当なものはどれか。",
    "choices": {
      "ア": "建築物の耐震性は、一般に、強度と靱性によって評価されるが、靱性が乏しい場合には、強度を十分に高くする必要がある。",
      "イ": "エキスパンションジョイントのみで接している複数の建築物については、それぞれ別の建築物として構造計算を行う。",
      "ウ": "各階における層間変形角の値は、一次設計用地震力に対し、原則として、1/200以内となるようにする。",
      "エ": "鉄骨造建築物において、大梁は、材端部が十分に塑性化するまで、継手で破断が生じないようにする。",
      "オ": "鉄筋コンクリート造建築物において、柱や梁に接続する袖壁、腰壁については非耐力壁として考え、偏心率の算定に当たり、影響はないものとする。"
    },
    "answer": "オ",
    "officialAnswerNumber": "5",
    "explanation": "柱梁に一体化した壁は非耐力壁でも剛性を変え剛心が移るため偏心率に影響する。左右で壁の付く位置が異なれば水平力への抵抗にも偏りが生じる。重心と剛心のずれを評価する際に壁の効果を無視できない。",
    "choiceExplanations": {
      "ア": "床面が水平力を各構面に伝える。",
      "イ": "応力を伝えない目地で切った部分は独立に変形する。",
      "ウ": "層間変形を抑えて内外装の損傷を防ぐ。",
      "エ": "接合部の先行破断を防ぎ部材の塑性変形能力を生かす。",
      "オ": "柱梁に一体化した壁は非耐力壁でも剛性を変え剛心が移るため偏心率に影響する。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=11",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅲ（構造）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-III-q20",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 20,
    "type": "multiple-choice",
    "category": "木材",
    "topicTags": [
      "木材"
    ],
    "difficulty": 3,
    "question": "建築材料として使用される木材及び木質材料に関する次の記述のうち、最も不適当なものはどれか。",
    "choices": {
      "ア": "CLTは、挽板を幅方向に並べたものを繊維方向が直交するように積層接着したものである。",
      "イ": "板目材は、乾燥すると、木裏側に凹に変形する。",
      "ウ": "スギやヒノキなどの針葉樹は軟木と言われ、一般に、加工がしやすく構造材にも適している。",
      "エ": "加圧式防腐処理木材は、現場で切断加工した場合、加工した面を再処理して使用する。",
      "オ": "木材の真比重は、樹種によらずほぼ一定であり、樹種によって比重が異なるのは木材中の空隙率の違いによるものである。"
    },
    "answer": "イ",
    "officialAnswerNumber": "2",
    "explanation": "板目材は樹皮に近い木表側が縮みやすく乾燥すると木表側が凹になる。木材は年輪に沿う方向と年輪を横切る方向で収縮率が異なるため、製材時の年輪の向きが乾燥後の反り方を左右する。",
    "choiceExplanations": {
      "ア": "層ごとに繊維方向を直交させ面内の方向差を抑える。",
      "イ": "板目材は樹皮に近い木表側が縮みやすく乾燥すると木表側が凹になる。",
      "ウ": "針葉樹材は真っすぐな長材を得やすい。",
      "エ": "切断で薬剤の届かない内部が露出する。",
      "オ": "細胞壁の密度は近く空隙率の差が重さに現れる。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=12",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅲ（構造）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-III-q21",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 21,
    "type": "multiple-choice",
    "category": "コンクリート",
    "topicTags": [
      "コンクリート"
    ],
    "difficulty": 3,
    "question": "コンクリートに関する次の記述のうち、最も不適当なものはどれか。",
    "choices": {
      "ア": "単位水量の少ないコンクリートほど、乾燥収縮の程度は小さくなる。",
      "イ": "水セメント比が小さいコンクリートほど、中性化速度は遅くなる。",
      "ウ": "気乾単位容積質量が大きいコンクリートほど、ヤング係数は大きくなる。",
      "エ": "コンクリートの圧縮強度、引張強度、曲げ強度のうち、最も小さい値となるのは曲げ強度である。",
      "オ": "コールドジョイントを防止するためには、先に打ち込まれたコンクリートの凝結が始まる前に、次のコンクリートを打ち重ねる必要がある。"
    },
    "answer": "エ",
    "officialAnswerNumber": "4",
    "explanation": "引張試験は断面全体が引張りを受けるため一部だけが最大引張りとなる曲げより強度が低い。曲げでは断面の縁で引張応力が最大になり、内部へ行くほど小さくなる。引張強度、曲げ強度、圧縮強度の順に大きい。",
    "choiceExplanations": {
      "ア": "蒸発する余剰水が少ないため収縮を抑えられる。",
      "イ": "緻密になり二酸化炭素の侵入が遅れる。",
      "ウ": "重い骨材を含むほど同じ力で変形しにくい傾向がある。",
      "エ": "引張試験は断面全体が引張りを受けるため一部だけが最大引張りとなる曲げより強度が低い。",
      "オ": "先の層が凝結する前なら一体に締め固められる。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=12",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅲ（構造）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-III-q22",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 22,
    "type": "multiple-choice",
    "category": "コンクリート材料",
    "topicTags": [
      "コンクリート材料"
    ],
    "difficulty": 3,
    "question": "コンクリートの材料に関する次の記述のうち、最も不適当なものはどれか。",
    "choices": {
      "ア": "フライアッシュを使用することにより、フレッシュコンクリートのワーカビリティーを良好にすることができる。",
      "イ": "高炉スラグ微粉末を使用することにより、硬化後のコンクリートの水密性や化学抵抗性を向上させることができる。",
      "ウ": "膨張材を使用することにより、硬化後のコンクリートの乾燥収縮によるひび割れを低減することができる。",
      "エ": "AE剤を使用することにより、コンクリートの凍結融解作用に対する抵抗性を大きくすることができる。",
      "オ": "実積率の小さい粗骨材を使用することにより、同一スランプを得るための単位水量を小さくすることができる。"
    },
    "answer": "オ",
    "officialAnswerNumber": "5",
    "explanation": "実積率が小さいと骨材間の隙間を埋めるモルタルが多く要り同じ流動性に必要な水量は増えやすい。実積率が低い骨材は同じ容積を詰めたとき空隙が多く、同程度のスランプを得るのにその空隙を満たすペーストが余分に要る。",
    "choiceExplanations": {
      "ア": "球状の微粒子が流動性を改善する。",
      "イ": "スラグの反応で組織が緻密になる。",
      "ウ": "初期膨張で後の収縮を補償する。",
      "エ": "気泡が水の凍結膨張を吸収する。",
      "オ": "実積率が小さいと骨材間の隙間を埋めるモルタルが多く要り同じ流動性に必要な水量は増えやすい。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=12",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅲ（構造）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-III-q23",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 23,
    "type": "multiple-choice",
    "category": "鋼材",
    "topicTags": [
      "鋼材"
    ],
    "difficulty": 3,
    "question": "鋼材に関する次の記述のうち、最も不適当なものはどれか。",
    "choices": {
      "ア": "鋼を熱間圧延して製造するときに生じる黒い錆（黒皮）は、鋼の表面に被膜として形成されるので防食効果がある。",
      "イ": "鋼材は、炭素含有量が多くなると硬質になり、引張強さが大きくなる。",
      "ウ": "鋼材の引張強さは、一般に、温度が200～300℃程度で最大となり、それ以上の温度になると急激に低下する。",
      "エ": "溶接構造用圧延鋼材SM490Aの降伏点の下限値は、490 N/mm²である。",
      "オ": "建築構造用圧延鋼材は、SN材と呼ばれ、建築物固有の要求性能を考慮して規格化された鋼材である。"
    },
    "answer": "エ",
    "officialAnswerNumber": "4",
    "explanation": "SM490Aの490は引張強さの下限で降伏点は塑性変形が始まる別の応力度。強度の区分を表す鋼材名の数字を降伏点に読み替えず、引張試験で引張強さと降伏点が区別されていることを押さえる。",
    "choiceExplanations": {
      "ア": "圧延時に生じる緻密な黒皮が表面を覆う。",
      "イ": "炭素量が多いほど一般に硬くなる。",
      "ウ": "青熱脆性域を越えると高温軟化が進む。",
      "エ": "SM490Aの490は引張強さの下限で降伏点は塑性変形が始まる別の応力度。",
      "オ": "SN材は建築での塑性変形などを考慮した規格。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=13",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅲ（構造）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-III-q24",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 24,
    "type": "multiple-choice",
    "category": "ガラス",
    "topicTags": [
      "ガラス"
    ],
    "difficulty": 3,
    "question": "ガラスに関する次の記述のうち、最も不適当なものはどれか。",
    "choices": {
      "ア": "網入り板ガラスは、板ガラスの中に金網を封入したガラスで、強度は同程度の厚さのフロート板ガラスに比べて低い。",
      "イ": "型板ガラスは、片面に型模様を付けたガラスで、装飾のためや、透視を避けるために用いられる。",
      "ウ": "熱線吸収板ガラスは、ガラスの片面又は両面に金属酸化膜をコーティングしたガラスで、太陽光線を反射して冷房負荷を軽減する。",
      "エ": "倍強度ガラスは、フロート板ガラスに熱処理を施し強度を増したもので、割れると大きな破片となるため、脱落しにくい。",
      "オ": "ガラスブロックは、内部の空気が低圧となっているため、フロート板ガラスに比べて、一般に、断熱性や遮音性が優れている。"
    },
    "answer": "ウ",
    "officialAnswerNumber": "3",
    "explanation": "金属膜で日射を反射するのは熱線反射板ガラスで吸収板はガラス素地に熱線を吸収させる。熱線吸収板ガラスでは素地に着色成分などを加えて日射の一部を吸収させ、金属酸化膜で反射させる方式と区別する。",
    "choiceExplanations": {
      "ア": "網は破片の保持用でガラス自体の強度を増さない。",
      "イ": "凹凸で光を散乱させ視線を遮る。",
      "ウ": "金属膜で日射を反射するのは熱線反射板ガラスで吸収板はガラス素地に熱線を吸収させる。",
      "エ": "破片が強化ガラスより大きく枠に残りやすい。",
      "オ": "中空部が熱を通しにくく両面の厚いガラスが音を遮る。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=13",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅲ（構造）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-III-q25",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 25,
    "type": "multiple-choice",
    "category": "建築材料",
    "topicTags": [
      "建築材料"
    ],
    "difficulty": 3,
    "question": "建築材料に関する次の記述のうち、最も不適当なものはどれか。",
    "choices": {
      "ア": "けい酸カルシウム板は、断熱性が高く、不燃材料であることから、防火構造や耐火構造の天井・壁に使用される。",
      "イ": "パーティクルボードは、耐火性に優れており、壁及び床などの下地材に使用される。",
      "ウ": "せっこうボードは、火災時にはせっこうに含まれる結晶水が分解されるまでの間、温度上昇を防ぐので、耐火性に優れている。",
      "エ": "ロックウール化粧吸音板は、ロックウールを主原料として板状に成形したもので、吸音性以外にも防火性や断熱性に優れており、天井の仕上材に使用される。",
      "オ": "ALCパネルは、軽量で耐火性及び断熱性に優れており、外壁や屋根等に使用される。"
    },
    "answer": "イ",
    "officialAnswerNumber": "2",
    "explanation": "木片を接着成形するため下地には使えても木質であり耐火性を長所とはいえない。平らな板に成形しやすい性質と、火災の熱の下で燃焼や熱の伝達を抑える性能は、材料を選ぶ際の別の評価項目である。",
    "choiceExplanations": {
      "ア": "無機質で熱に強く内装の防火に役立つ。",
      "イ": "木片を接着成形するため下地には使えても木質であり耐火性を長所とはいえない。",
      "ウ": "結晶水の放出が温度上昇を抑える。",
      "エ": "繊維の隙間で空気が振動すると摩擦で音のエネルギーが熱に変わる。",
      "オ": "材料内の多数の気泡が密度を下げるとともに熱の伝わり方を遅くする。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=13",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅲ（構造）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-IV-q1",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-IV",
    "qNumber": 1,
    "type": "multiple-choice",
    "category": "工程表",
    "topicTags": [
      "工程表"
    ],
    "difficulty": 3,
    "question": "下に示すネットワーク工程表に関する次の記述のうち、最も不適当なものはどれか。",
    "choices": {
      "ア": "この工事全体は、最短14 日で終了する。",
      "イ": "Ｃ作業の所要日数を2 日短縮すると、この工事全体の作業日数は、1 日の短縮となる。",
      "ウ": "Ｅ作業の所要日数を1 日延長すると、この工事全体の作業日数は、1 日の延長となる。",
      "エ": "Ｆ作業の所要日数を1 日短縮すると、この工事全体の作業日数は、1 日の短縮となる。",
      "オ": "Ｇ作業の所要日数を1 日延長しても、この工事全体の作業日数は、変わらない。"
    },
    "answer": "ウ",
    "officialAnswerNumber": "3",
    "explanation": "工事全体の最短日数は、A→C→ダミー→D→F→Hの経路で2＋4＋2＋4＋2＝14日です。Eを1日延長しても、EとDがともに8日目に終了し、Hの開始時期は変わりません。",
    "choiceExplanations": {
      "ア": "最長経路はA、C、D、F、Hの計14日。",
      "イ": "Cを2日減らしてもB終了の5日目までDは待つ。",
      "ウ": "Eが8日目終了でもDと同じでGの開始は遅れない。",
      "エ": "Fを1日縮めるとGと同じ11日目に終わる。",
      "オ": "Gは1日延びてもFと同じ12日目に終わる。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": true,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=14",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅳ（施工）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01",
    "imageUrls": [
      "/questions/kenchikushi2/transcribed/2020-annual-gakka-IV-q1-network.webp"
    ],
    "imageAltTexts": [
      "工事のネットワーク工程表。Aの後でBとCに分かれる。BとCの完了後にD、Cの完了後にEが始まる。DからFへ進み、DとEの完了後にG、FとGの完了後にHが始まる。"
    ]
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-IV-q2",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-IV",
    "qNumber": 2,
    "type": "multiple-choice",
    "category": "申請・届出",
    "topicTags": [
      "申請・届出"
    ],
    "difficulty": 3,
    "question": "建築工事に関する届・報告・申請書とその提出先との組合せとして、最も不適当なものは、次のうちどれか。",
    "choices": {
      "ア": "クレーン設置届｜労働基準監督署長",
      "イ": "特定元方事業者の事業開始報告｜労働基準監督署長",
      "ウ": "特殊車両通行許可申請書｜道路管理者",
      "エ": "道路使用許可申請書｜警察署長",
      "オ": "危険物貯蔵所設置許可申請書｜消防署長"
    },
    "answer": "オ",
    "officialAnswerNumber": "5",
    "explanation": "危険物貯蔵所の設置許可は消防法上の市町村長等の権限で消防署長宛ての届出とは異なる。設置の許可は施設が所定の基準に適合するかを審査する手続であり、消防署長に提出する届出と同じ扱いにはならない。",
    "choiceExplanations": {
      "ア": "揚重設備の安全を所管する労働基準監督署が扱う。",
      "イ": "混在作業の安全管理に関する労働行政の報告。",
      "ウ": "道路の耐荷力などを管理者が確認する。",
      "エ": "交通に影響する作業は警察の許可対象。",
      "オ": "危険物貯蔵所の設置許可は消防法上の市町村長等の権限で消防署長宛ての届出とは異なる。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=14",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅳ（施工）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-IV-q3",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-IV",
    "qNumber": 3,
    "type": "multiple-choice",
    "category": "作業主任者",
    "topicTags": [
      "作業主任者"
    ],
    "difficulty": 3,
    "question": "工事現場における次の作業のうち、「労働安全衛生法」上、所定の作業主任者を選任しなければならないものはどれか。ただし、いずれの作業も火薬、石綿などの取扱いはないものとする。",
    "choices": {
      "ア": "軒の高さが5.0 mの木造の建築物における構造部材の組立て作業",
      "イ": "高さが4.5 mの鉄骨造の建築物における骨組みの組立て作業",
      "ウ": "高さが3.6 mの枠組足場の組立て作業",
      "エ": "高さが3.0 mのコンクリート造の工作物の解体作業",
      "オ": "掘削面の高さが1.8 mの地山の掘削作業"
    },
    "answer": "ア",
    "officialAnswerNumber": "1",
    "explanation": "出題当時の基準では、木造で軒高5m以上の構造部材の組立ては作業主任者の対象。設問の「5.0m」は「5m以上」の下限に含まれる。軒高が5mを超える場合に限って選任するという読み方は誤りである。",
    "choiceExplanations": {
      "ア": "木造で軒高5m以上の構造部材の組立ては作業主任者の対象。",
      "イ": "鉄骨の骨組みの高さが作業主任者の選任を要する５mに満たない。",
      "ウ": "通常の枠組足場で5mに届かない。",
      "エ": "コンクリート工作物の解体で5m未満。",
      "オ": "地山の掘削では掘削面の高さ２m以上が選任対象であり本件は達しない。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=15",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅳ（施工）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-IV-q4",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-IV",
    "qNumber": 4,
    "type": "multiple-choice",
    "category": "建設廃棄物",
    "topicTags": [
      "建設廃棄物"
    ],
    "difficulty": 3,
    "question": "工事現場から排出される廃棄物等に関する次の記述のうち、「廃棄物の処理及び清掃に関する法律」に照らして、誤っているものはどれか。",
    "choices": {
      "ア": "建築物の解体に伴って生じたコンクリートの破片は、産業廃棄物に該当する。",
      "イ": "建築物の解体に伴って生じた木くずは、産業廃棄物に該当する。",
      "ウ": "建築物の解体において、石綿の除去作業に用いたプラスチックシート、粉塵マスクは、特別管理産業廃棄物に該当する。",
      "エ": "建築物の改築に伴って取り外した、ポリ塩化ビフェニルが含まれた蛍光灯安定器は、特別管理産業廃棄物に該当する。",
      "オ": "建築物の新築に伴って生じた紙くずは、一般廃棄物に該当する。"
    },
    "answer": "オ",
    "officialAnswerNumber": "5",
    "explanation": "紙くずは発生業種で区分が変わり建設工事の新築で生じたものは産業廃棄物。排出した事業と発生の経緯に着目する。住宅の生活ごみと同じ紙でも、新築工事に伴う紙くずは扱いが異なる。",
    "choiceExplanations": {
      "ア": "解体したコンクリートはがれき類。",
      "イ": "建設業の解体で生じた木くずは産業廃棄物。",
      "ウ": "除去用の養生材や保護具も石綿が付着している。",
      "エ": "PCB含有機器は毒性のため特別な管理を要する。",
      "オ": "紙くずは発生業種で区分が変わり建設工事の新築で生じたものは産業廃棄物。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=15",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅳ（施工）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-IV-q5",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-IV",
    "qNumber": 5,
    "type": "multiple-choice",
    "category": "仮設工事",
    "topicTags": [
      "仮設工事"
    ],
    "difficulty": 3,
    "question": "仮設工事の枠組足場に関する次の記述のうち、最も不適当なものはどれか。",
    "choices": {
      "ア": "水平材を、最上層及び5 層以内ごとに設けた。",
      "イ": "墜落防止設備として、構面には、交差筋かい及び作業床からの高さ30 cmの位置に下桟を設けた。",
      "ウ": "墜落防止設備として、妻面には、作業床からの高さ90 cmの位置に手摺と高さ40 cmの位置に中桟を設けた。",
      "エ": "作業床については、床材間の隙間が3 cm以下となるようにした。",
      "オ": "壁つなぎの間隔を、垂直方向8 m、水平方向9 mとした。"
    },
    "answer": "オ",
    "officialAnswerNumber": "5",
    "explanation": "出題当時の基準では、枠組足場の壁つなぎは鉛直9m以内で水平は8m以内なので水平9mでは広い。鉛直方向8mは上限以内だが、水平方向9mは上限を超える。足場の高さが同じでも二方向を個別に確認する。",
    "choiceExplanations": {
      "ア": "水平材で建枠を一体化し変形を防ぐ。",
      "イ": "下桟が交さ筋かいの下の隙間を狭める。",
      "ウ": "中桟で手すりと床の間をふさぐ。",
      "エ": "床材の隙間を制限して踏み外しを防ぐ。",
      "オ": "枠組足場の壁つなぎは鉛直9m以内で水平は8m以内なので水平9mでは広い。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=15",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅳ（施工）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-IV-q6",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-IV",
    "qNumber": 6,
    "type": "multiple-choice",
    "category": "木造住宅の基礎",
    "topicTags": [
      "木造住宅の基礎"
    ],
    "difficulty": 3,
    "question": "木造住宅の基礎工事に関する次の記述のうち、最も不適当なものはどれか。",
    "choices": {
      "ア": "べた基礎において、地面から基礎の立上り部分の上端までの高さを、400 mmとした。",
      "イ": "布基礎において、底盤部分の主筋にはD10 を用い、その間隔を300 mmとした。",
      "ウ": "布基礎の床下防湿措置として、床下地面を盛土し十分に突き固めた後、床下地面全面に厚さ60 mmのコンクリートを打ち込んだ。",
      "エ": "ねこ土台を使用するべた基礎の床下換気措置として、外周部の土台の全周にわたって、1 m当たり有効面積75 cm²以上の換気孔を設けた。",
      "オ": "普通ポルトランドセメントを用いたコンクリートの打込み後、気温が10～12℃の日が続いたので、型枠の存置期間を3 日とした。"
    },
    "answer": "オ",
    "officialAnswerNumber": "5",
    "explanation": "出題当時の基準では、10～12℃では普通セメントの強度発現が遅く気温と日数だけで3日後の脱型はできない。低温下ではセメントの水和が遅くなるため、所定の存置期間か、強度試験で必要な強度を確認してからせき板を外す。",
    "choiceExplanations": {
      "ア": "基礎を高くして雨の跳ね返りから土台を守る。",
      "イ": "底盤を均等に補強して曲げに抵抗する。",
      "ウ": "地面からの湿気をコンクリートで遮る。",
      "エ": "基礎と土台の隙間を利用して通気する。",
      "オ": "10～12℃では普通セメントの強度発現が遅く気温と日数だけで3日後の脱型はできない。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=16",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅳ（施工）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-IV-q7",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-IV",
    "qNumber": 7,
    "type": "multiple-choice",
    "category": "土工事",
    "topicTags": [
      "土工事"
    ],
    "difficulty": 3,
    "question": "地盤調査等に関する次の記述のうち、最も不適当なものはどれか。",
    "choices": {
      "ア": "地表面付近にある地下埋設物の調査は、電磁波探査法により行った。",
      "イ": "砂質地盤において、地盤のせん断強度を把握するために、ベーン試験を行った。",
      "ウ": "標準貫入試験を、ボーリングと同時に行った。",
      "エ": "スウェーデン式サウンディング試験の結果を、地盤の許容応力度の算定に利用した。",
      "オ": "地層の透水係数を求めるために、ボーリング孔を利用して透水試験を行った。"
    },
    "answer": "イ",
    "officialAnswerNumber": "2",
    "explanation": "ベーン試験は軟弱な粘性土の非排水せん断強さを測るもので排水しやすい砂には向かない。回転させた羽根に抵抗する力からせん断強度を求める試験で、羽根周囲の土が一体となってせん断する粘性土に用いる。",
    "choiceExplanations": {
      "ア": "浅い埋設物から電磁波が反射する。",
      "イ": "ベーン試験は軟弱な粘性土の非排水せん断強さを測るもので排水しやすい砂には向かない。",
      "ウ": "掘進しながら深さごとにN値を得る。",
      "エ": "貫入時の荷重と回転数から地盤の抵抗を推定できる。",
      "オ": "孔内の水位変化から水の通りやすさが分かる。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=16",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅳ（施工）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-IV-q8",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-IV",
    "qNumber": 8,
    "type": "multiple-choice",
    "category": "コンクリート施工",
    "topicTags": [
      "コンクリート施工"
    ],
    "difficulty": 3,
    "question": "コンクリート工事に関する次の記述のうち、最も不適当なものはどれか。",
    "choices": {
      "ア": "コンクリートの締固めにおいて、コンクリート棒形振動機は、打込み各層ごとに用い、その下層に振動機の先端が入るようにほぼ鉛直に挿入し、引き抜くときはコンクリートに穴を残さないように加振しながら徐々に行った。",
      "イ": "片持ちスラブなどのはね出し部は、これを支持する構造体部分と一体となるようにコンクリートを打ち込んだ。",
      "ウ": "コンクリートの打継ぎにおいては、打継ぎ面にあるレイタンスなどを取り除き、十分に乾燥させた状態で、コンクリートを打ち込んだ。",
      "エ": "寒冷期におけるコンクリートの養生については、コンクリートを寒気から保護し、打込み後5 日間にわたって、コンクリート温度を2 ℃以上に保った。",
      "オ": "構造体コンクリート強度の判定用の供試体の養生は、標準養生とした。"
    },
    "answer": "ウ",
    "officialAnswerNumber": "3",
    "explanation": "打継ぎ面が乾き切ると新しいコンクリートの水を奪うので十分に湿らせ表面の余分な水だけを除く。先にレイタンスを除去して健全な面を露出させ、その後に湿らせる。設問のように乾燥させた状態で打ち込まない。",
    "choiceExplanations": {
      "ア": "振動させながら抜くと棒の跡が空洞になりにくい。",
      "イ": "打込み順序で支保工のたわみによる影響を抑える。",
      "ウ": "打継ぎ面が乾き切ると新しいコンクリートの水を奪うので十分に湿らせ表面の余分な水だけを除く。",
      "エ": "氷点を上回る温度に保ち初期凍害を防ぐ。",
      "オ": "標準養生は試験時の温度と水分条件をそろえられる。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=16",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅳ（施工）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-IV-q9",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-IV",
    "qNumber": 9,
    "type": "multiple-choice",
    "category": "コンクリート施工",
    "topicTags": [
      "コンクリート施工"
    ],
    "difficulty": 3,
    "question": "コンクリート工事に関する次の記述のうち、最も不適当なものはどれか。",
    "choices": {
      "ア": "レディーミクストコンクリートの受入れにおいて、荷卸し直前にトラックアジテータのドラムを高速回転させ、コンクリートを均質にしてから排出した。",
      "イ": "レディーミクストコンクリートの受入検査において、指定した空気量の値に対して、+1.5 ％であったので許容した。",
      "ウ": "レディーミクストコンクリートの受入検査において、指定したスランプ18 cmに対して、20 cmであったので許容した。",
      "エ": "コンクリートの圧送に先立ち、コンクリートの品質の変化を防止するための先送りモルタルは、型枠内には打ち込まずに廃棄した。",
      "オ": "コンクリートの練混ぜから打込み終了までの時間は、外気温が28℃であったので、特段の措置を講ずることなく、120 分を限度とした。"
    },
    "answer": "オ",
    "officialAnswerNumber": "5",
    "explanation": "出題当時の標準仕様では、外気温が25℃を超える場合、練混ぜから打込み終了までの限度は原則90分となる。外気温28℃はこの区分に入り、コンクリートの凝結も進みやすい。特段の措置なしで120分を限度とした記述は不適当である。",
    "choiceExplanations": {
      "ア": "荷卸しの直前にドラムを高速回転させて再かくはんし、コンクリートを均質にしてから排出する。",
      "イ": "指定空気量からの許容差は±1.5％であり、設問の＋1.5％は許容範囲の上限に当たる。",
      "ウ": "指定スランプ18cmに対する許容差は±2.5cm。実測値20cmとの差は＋2cmなので、許容範囲内に入る。",
      "エ": "品質が保証できない残材の混入を防ぐ。",
      "オ": "外気温28℃では練混ぜから打込み終了までの限度は原則90分。特段の措置を講じず120分とした点が不適当である。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=17",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅳ（施工）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-IV-q10",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-IV",
    "qNumber": 10,
    "type": "multiple-choice",
    "category": "型枠工事",
    "topicTags": [
      "型枠工事"
    ],
    "difficulty": 3,
    "question": "型枠工事に関する次の記述のうち、最も不適当なものはどれか。",
    "choices": {
      "ア": "コンクリートの表面が打放し仕上げであったので、型枠緊張材（セパレーター）にコーンを使用した。",
      "イ": "せき板として使用する合板は、特記がなかったので、国産材の活用促進等の観点から、材料に国産の針葉樹を用いたコンクリート型枠用合板で、JASに適合するものを使用した。",
      "ウ": "柱の型枠下部には、打込み前の清掃用に掃除口を設けた。",
      "エ": "構造体コンクリートの圧縮強度が12 N/mm²に達し、かつ、施工中の荷重及び外力に対して、構造計算により安全が確認されたので、片持ちスラブ下の支保工を取り外した。",
      "オ": "使用後の型枠については、コンクリートに接する面をよく清掃し、締付けボルトなどの貫通孔や破損箇所を修理のうえ、剝離剤を塗布して再使用した。"
    },
    "answer": "エ",
    "officialAnswerNumber": "4",
    "explanation": "出題当時の基準では、片持ちでは根元に曲げが集中するため通常の早期取外しの扱いを適用できず12N/mm²では足りない。片持ちスラブは支保工を外すと直ちに根元で自重を負担する。短期の施工荷重を検討したという条件だけで外せるものではない。",
    "choiceExplanations": {
      "ア": "コーンがせき板の間隔を保持し端部の処理を容易にする。",
      "イ": "型枠用として強度と耐水性を確保する。",
      "ウ": "柱底のごみを除かないと打継ぎ不良になる。",
      "エ": "片持ちでは根元に曲げが集中するため通常の早期取外しの扱いを適用できず12N/mm²では足りない。",
      "オ": "清掃と剝離剤で次の打設面を保護する。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=17",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅳ（施工）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-IV-q11",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-IV",
    "qNumber": 11,
    "type": "multiple-choice",
    "category": "鉄筋工事",
    "topicTags": [
      "鉄筋工事"
    ],
    "difficulty": 3,
    "question": "鉄筋工事に関する次の記述のうち、最も不適当なものはどれか。",
    "choices": {
      "ア": "柱主筋のガス圧接継手の位置については、特記がなかったので、隣り合う主筋で同じ位置とならないように300 mmずらした。",
      "イ": "鉄筋表面のごく薄い赤錆は、コンクリートとの付着を妨げるものではないので、除去せずに鉄筋を組み立てた。",
      "ウ": "ガス圧接継手において、外観検査の結果、圧接部に明らかな折れ曲がりが生じたことによって不合格となったので、再加熱して修正し、所定の検査を行った。",
      "エ": "鉄筋径が異なるガス圧接継手において、圧接部のふくらみの直径を、細いほうの鉄筋径の1.4 倍以上とした。",
      "オ": "柱の配筋において、鉄筋のかぶり厚さを確保するために使用するスペーサーについては、特記がなかったので、同一平面に点対称となるように設置した。"
    },
    "answer": "ア",
    "officialAnswerNumber": "1",
    "explanation": "出題当時の基準では、継手の集中を避けるため隣り合うガス圧接位置は原則400mm以上ずらし300mmでは近い。継手が同じ高さに集まるとその断面が弱点になりやすいので、隣接する鉄筋どうしで圧接部の位置を分散する。",
    "choiceExplanations": {
      "ア": "継手の集中を避けるため隣り合うガス圧接位置は原則400mm以上ずらし300mmでは近い。",
      "イ": "付着を妨げない軽微なさびは浮きさびと区別する。",
      "ウ": "圧接部の外観や内部の接合状態を調べる。",
      "エ": "太い方を基準にすれば必要な間隔を確保できる。",
      "オ": "対向させて鉄筋かごの片寄りを防ぐ。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=17",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅳ（施工）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-IV-q12",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-IV",
    "qNumber": 12,
    "type": "multiple-choice",
    "category": "鉄骨建方",
    "topicTags": [
      "鉄骨建方"
    ],
    "difficulty": 3,
    "question": "鉄骨工事に関する次の記述のうち、最も不適当なものはどれか。",
    "choices": {
      "ア": "ターンバックル付き筋かいを有する建築物であったので、その筋かいを活用して建入れ直しを行った。",
      "イ": "柱の現場溶接継手において、エレクションピースに使用する仮ボルトは、高力ボルトを使用して全数締め付けた。",
      "ウ": "高力ボルト接合による継手の仮ボルトは、本接合のボルトと同軸径の普通ボルトを用い、締付け本数は、一群のボルト数の1/3以上、かつ、2 本以上とした。",
      "エ": "高力ボルト摩擦接合において、接合部の材厚の差により生じた肌すきが1.0 mmであったので、フィラープレートを挿入せず、そのまま締め付けた。",
      "オ": "高力ボルト用の孔あけ加工は、接合面をブラスト処理する前に行った。"
    },
    "answer": "ア",
    "officialAnswerNumber": "1",
    "explanation": "本設筋かいで倒れを修正すると残留応力が入るため専用の仮設ワイヤで調整する。建方中の柱は仮設のワイヤなどで位置を調整し、完成後に地震力を負担する筋かいに調整のための力を残さない。",
    "choiceExplanations": {
      "ア": "本設筋かいで倒れを修正すると残留応力が入るため専用の仮設ワイヤで調整する。",
      "イ": "溶接前の柱位置を全数の仮ボルトで保持する。",
      "ウ": "仮ボルトで部材のずれと回転を防ぐ。",
      "エ": "ごく小さい肌すきは締付けで密着できる。",
      "オ": "先に孔あけを済ませて摩擦面の汚染を防ぐ。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=18",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅳ（施工）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-IV-q13",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-IV",
    "qNumber": 13,
    "type": "multiple-choice",
    "category": "鉄骨溶接",
    "topicTags": [
      "鉄骨溶接"
    ],
    "difficulty": 3,
    "question": "鉄骨工事における溶接に関する次の記述のうち、最も不適当なものはどれか。",
    "choices": {
      "ア": "溶接部の清掃作業において、溶接作業に支障のない溶接面に固着したミルスケールは、除去せずにそのまま残した。",
      "イ": "隅肉溶接の溶接長さは、有効溶接長さに隅肉サイズの1/2倍を加えたものとした。",
      "ウ": "板厚が22 mmの鋼材相互を突合せ継手とする完全溶込み溶接において、溶接部の余盛りの高さは、特記がなかったので、2 mmとした。",
      "エ": "不合格溶接部の手溶接による補修作業は、径が4 mmの溶接棒を用いて行った。",
      "オ": "溶接作業は、治具を使用して、できるだけ下向きの姿勢で行った。"
    },
    "answer": "イ",
    "officialAnswerNumber": "2",
    "explanation": "隅肉溶接の始端と終端では所定の断面が十分に形成されない部分がある。必要な有効溶接長さを確保するには、両端それぞれに隅肉サイズ分を見込むため、全溶接長さは有効溶接長さに隅肉サイズの2倍を加えて求める。",
    "choiceExplanations": {
      "ア": "溶接を妨げる浮きさびと密着した皮膜は別扱い。",
      "イ": "始端と終端それぞれにサイズ分を見込み有効長にサイズの2倍を加える。",
      "ウ": "過度の余盛りを避け溶接止端の応力集中を抑える。",
      "エ": "補修でも必要な溶着金属の性能を確保する。",
      "オ": "下向きなら溶融金属を保持しやすい。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=18",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅳ（施工）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-IV-q14",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-IV",
    "qNumber": 14,
    "type": "multiple-choice",
    "category": "ブロック工事",
    "topicTags": [
      "ブロック工事"
    ],
    "difficulty": 3,
    "question": "補強コンクリートブロック造工事に関する次の記述のうち、最も不適当なものはどれか。",
    "choices": {
      "ア": "耐力壁の縦筋は、基礎コンクリート打込み時に移動しないように、仮設の振れ止めと縦筋上部とを固定した。",
      "イ": "直交壁がある耐力壁の横筋の端部は、その直交壁の横筋に重ね継手とした。",
      "ウ": "ブロック積みは、中央部から隅角部に向かって、順次水平に積み進めた。",
      "エ": "押し目地仕上げとするので、目地モルタルの硬化前に、目地ごてで目地ずりを行った。",
      "オ": "吸水率の高いブロックを使用するブロック積みに先立ち、モルタルと接するブロック面に、適度な水湿しを行った。"
    },
    "answer": "ウ",
    "officialAnswerNumber": "3",
    "explanation": "隅角部を先に積んで高さと通りの基準を作り水糸を張って中間を積み進める。先に積んだ隅角部を結ぶ水糸が各段の高さと壁の直線の基準になり、中間から積むとその基準を取れない。",
    "choiceExplanations": {
      "ア": "縦筋を固定し充塡時の移動を防ぐ。",
      "イ": "横筋を直交する壁に定着させることで隅角部でも引張力を伝えられる。",
      "ウ": "隅角部を先に積んで高さと通りの基準を作り水糸を張って中間を積み進める。",
      "エ": "目地を押さえて表面を緻密にする。",
      "オ": "モルタルの水が過度に奪われるのを防ぐ。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=18",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅳ（施工）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-IV-q15",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-IV",
    "qNumber": 15,
    "type": "multiple-choice",
    "category": "木造接合金物",
    "topicTags": [
      "木造接合金物"
    ],
    "difficulty": 3,
    "question": "木造軸組工法における接合金物とその用途との組合せとして、最も不適当なものは、次のうちどれか。",
    "choices": {
      "ア": "かど金物｜引張りを受ける柱の上下の接合",
      "イ": "短ざく金物｜上下階の柱相互の接合",
      "ウ": "かね折り金物｜通し柱と胴差の取り合い",
      "エ": "折曲げ金物｜小屋組の隅角部の補強",
      "オ": "ひねり金物｜垂木と軒桁の接合"
    },
    "answer": "エ",
    "officialAnswerNumber": "4",
    "explanation": "小屋組の直交する横架材を斜めにつなぎ、水平面がひし形に変形するのを抑えるには火打金物を用いる。折曲げ金物は主に接合部で部材を緊結するためのもので、隅角部を斜めに固める用途には火打金物が適する。",
    "choiceExplanations": {
      "ア": "柱端を横架材につないで抜出しに抵抗する。",
      "イ": "平らな帯状の金物で上下の柱をつなぐ。",
      "ウ": "直角に交わる柱と胴差を緊結する。",
      "エ": "小屋組の水平面の隅を固めるには斜めに渡す火打金物を用いる。",
      "オ": "ひねりで垂木側面と桁側面の向きの違いに対応する。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=19",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅳ（施工）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-IV-q16",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-IV",
    "qNumber": 16,
    "type": "multiple-choice",
    "category": "木工事",
    "topicTags": [
      "木工事"
    ],
    "difficulty": 3,
    "question": "木工事に関する次の記述のうち、最も不適当なものはどれか。",
    "choices": {
      "ア": "外気に通じる小屋裏の外壁部分については、断熱構造としなかった。",
      "イ": "梁は、背を上端にして取り付けた。",
      "ウ": "大引の継手は、床束心から150 mm持ち出し、そぎ継ぎとした。",
      "エ": "桁に使用する木材については、継ぎ伸ばしの都合上、やむを得ず短材を使用する必要があったので、その長さを2 mとした。",
      "オ": "構造用面材による床組の補強において、根太、床梁及び胴差の上端高さが同じであったので、根太の間隔を455 mmとした。"
    },
    "answer": "ウ",
    "officialAnswerNumber": "3",
    "explanation": "床荷重を受ける大引には支点近くで腰掛け蟻継ぎなどを用い単純なそぎ継ぎは避ける。床束から少し離れた位置で継ぐ場合も、上下の材が掛かり合い、荷重を受けてもずれにくい形に加工する。",
    "choiceExplanations": {
      "ア": "通気する空間と室内を隔てる面に断熱を設ける。",
      "イ": "むくりを上にし荷重によるたわみを見込む。",
      "ウ": "床荷重を受ける大引には支点近くで腰掛け蟻継ぎなどを用い単純なそぎ継ぎは避ける。",
      "エ": "短材でも2mを確保し継手の集中を避ける。",
      "オ": "面材の縁や中間を一定間隔で支持する。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=19",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅳ（施工）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-IV-q17",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-IV",
    "qNumber": 17,
    "type": "multiple-choice",
    "category": "防水工事",
    "topicTags": [
      "防水工事"
    ],
    "difficulty": 3,
    "question": "防水工事に関する次の記述のうち、最も不適当なものはどれか。",
    "choices": {
      "ア": "アスファルト防水工事において、アスファルト防水層の保護コンクリートにおける伸縮調整目地の深さは、保護コンクリートの上面から下面まで達するようにした。",
      "イ": "加硫ゴム系シートを用いた合成高分子系シート防水工事において、平場一般部のシートの重ね幅を、幅方向、長手方向とも40 mmとした。",
      "ウ": "合成高分子系シート防水工事において、防水下地の屋根スラブとパラペットとが交差する入隅部分は、通りよく直角とした。",
      "エ": "塗膜防水工事において、プライマー塗りについては、当日の防水材施工範囲のみ行った。",
      "オ": "シーリング防水工事において、窯業系サイディングのパネル間目地については、目地深さが所定の寸法であったので、目地底にボンドブレーカーを設置して、二面接着とした。"
    },
    "answer": "イ",
    "officialAnswerNumber": "2",
    "explanation": "出題当時の基準では、加硫ゴム系シートは接着面積を確保するため一般に100mm以上重ね40mmでは足りない。防水層は継ぎ目にも連続性が必要であり、十分な重ねで貼り付けて、シートの継ぎ目が開くのを防ぐ。",
    "choiceExplanations": {
      "ア": "水の回り込みを防ぐ高さまで防水層を連続させる。",
      "イ": "加硫ゴム系シートは接着面積を確保するため一般に100mm以上重ね40mmでは足りない。",
      "ウ": "入隅の通りを整えてシートの浮きを防ぐ。",
      "エ": "防水材と下地の密着が必要な範囲に塗る。",
      "オ": "目地底を絶縁して左右の動きに追従させる。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=19",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅳ（施工）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-IV-q18",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-IV",
    "qNumber": 18,
    "type": "multiple-choice",
    "category": "左官・タイル・石",
    "topicTags": [
      "左官・タイル・石"
    ],
    "difficulty": 3,
    "question": "左官工事、タイル工事及び石工事に関する次の記述のうち、最も不適当なものはどれか。",
    "choices": {
      "ア": "セメントモルタル塗りにおいて、練り混ぜは機械練りとし、1 回に練り混ぜる量は60 分以内に使い切れる量とした。",
      "イ": "屋内のセルフレベリング材塗りにおいて、材料が硬化するまでの間は、通風を避けるために窓や開口部をふさいだ。",
      "ウ": "コンクリート外壁へのタイル張りにおいて、下地のひび割れ誘発目地及び各階の水平打継ぎ部の目地の位置に、タイル面の伸縮調整目地を設けた。",
      "エ": "密着張りによるタイル張りにおいて、張付けモルタルはこて圧をかけずに1 層で塗り付けた。",
      "オ": "乾式工法による石張りにおいて、石材は、特記がなかったので、形状は正方形に近い矩形で、1 枚の面積は0.8 m²以下のものを用いた。"
    },
    "answer": "エ",
    "officialAnswerNumber": "4",
    "explanation": "密着張りはこて圧をかけて下地になじませ二度に分けて所要厚を確保する。こてで押さえる最初の層を下地に密着させ、続く層でタイルを押し付けるための均一な厚さをつくる。",
    "choiceExplanations": {
      "ア": "凝結前に施工できる分だけ練る。",
      "イ": "通風で表面だけが急乾燥すると収縮差が生じてひび割れやすくなる。",
      "ウ": "下地の伸縮が仕上げを割らないようにする。",
      "エ": "密着張りはこて圧をかけて下地になじませ二度に分けて所要厚を確保する。",
      "オ": "石材の重量を取付け金物で支持できる寸法に抑える。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=20",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅳ（施工）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-IV-q19",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-IV",
    "qNumber": 19,
    "type": "multiple-choice",
    "category": "塗装工事",
    "topicTags": [
      "塗装工事"
    ],
    "difficulty": 3,
    "question": "塗装工事に関する次の記述のうち、最も不適当なものはどれか。",
    "choices": {
      "ア": "外壁の吹付け塗りにおいて、スプレーガンを素地面に対して直角に保ち、1 行ごとの吹付け幅が重ならないように吹き付けた。",
      "イ": "吹付け塗りは、スプレー塗装時の空気圧力が低すぎると噴霧が粗く、塗り面がゆず肌状になるので、スプレーガンの口径に応じて空気圧力を調整した。",
      "ウ": "屋内の木部つや有合成樹脂エマルションペイント塗りの下塗り後のパテかいにおいて、水回り部分以外にあっては、耐水形の合成樹脂エマルションパテを使用した。",
      "エ": "屋内の木部のクリヤラッカー塗りの中塗り材は、サンジングシーラーを使用した。",
      "オ": "屋内のモルタル面のアクリル樹脂系非水分散形塗料塗りにおいて、下塗りには、シーラーではなく、上塗りと同一材料を使用した。"
    },
    "answer": "ア",
    "officialAnswerNumber": "1",
    "explanation": "吹付けの両端は塗料が薄くなるので隣の列と一部重ねて膜厚を均一にする。吹付けガンの向きが適切でも、各列を重ねなければ吹付けの境目の膜が薄くなるため、二つの条件を別々に確認する。",
    "choiceExplanations": {
      "ア": "吹付けの両端は塗料が薄くなるので隣の列と一部重ねて膜厚を均一にする。",
      "イ": "粘度や模様に応じて霧の細かさを調整する。",
      "ウ": "屋内の小さな凹部をパテで平らにする。",
      "エ": "研磨しやすい下塗り層で木肌を整える。",
      "オ": "同系の塗料で層間のなじみを確保する。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=20",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅳ（施工）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-IV-q20",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-IV",
    "qNumber": 20,
    "type": "multiple-choice",
    "category": "建具・ガラス・内装",
    "topicTags": [
      "建具・ガラス・内装"
    ],
    "difficulty": 3,
    "question": "建具工事、ガラス工事及び内装工事に関する次の記述のうち、最も不適当なものはどれか。",
    "choices": {
      "ア": "アルミニウム製建具のコンクリート躯体への取り付けにおいて、建具側のアンカーとあらかじめコンクリートに埋め込んだ溶接下地金物とを溶接により固定した。",
      "イ": "外部に面する網入り板ガラスの小口処理については、下辺小口及び縦小口下端から1/4の高さまで、防錆テープによる防錆処理を行った。",
      "ウ": "ガラスブロック積みにおいて、壁用金属枠の外部に面する下枠の溝には、径8 mmの水抜き孔を1.5 m間隔に設けた。",
      "エ": "ビニル床シートを張付け後、熱溶接工法によって目地処理を行った。",
      "オ": "コンクリート壁下地へのせっこうボードの直張りにおいて、せっこうボード表面への仕上材が通気性のない壁紙であったので、直張り用接着剤の乾燥期間を14 日間とした。"
    },
    "answer": "オ",
    "officialAnswerNumber": "5",
    "explanation": "出題当時の標準仕様では、通気性のない壁紙を仕上げに用いる場合は、直張り用接着剤を20日以上乾燥させる。接着剤に水分が残ったまま壁紙で覆うと水分が抜けにくくなるため、設問の14日間では足りない。",
    "choiceExplanations": {
      "ア": "埋込み金物に溶接して枠の力を躯体へ伝える。",
      "イ": "外気に触れる金物は水分でさびやすい。",
      "ウ": "下枠の溝から浸入した雨水を外へ逃がす。",
      "エ": "継ぎ目を閉じて水や汚れの侵入を防ぐ。",
      "オ": "通気性のない壁紙を張る場合は、せっこうボード張付け後20日以上放置し、直張り用接着材が乾燥したことを確認する。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=20",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅳ（施工）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-IV-q21",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-IV",
    "qNumber": 21,
    "type": "multiple-choice",
    "category": "設備工事",
    "topicTags": [
      "設備工事"
    ],
    "difficulty": 3,
    "question": "設備工事に関する次の記述のうち、最も不適当なものはどれか。",
    "choices": {
      "ア": "LPガス（液化石油ガス）のガス漏れ警報設備の検知器は、ガス燃焼器から水平距離4 m以内、かつ、その上端が床面から上方0.3 m以内の位置となるように取り付けた。",
      "イ": "コンクリート埋込みとなる分電盤の外箱は、型枠に取り付けた。",
      "ウ": "敷地内の雨水ますには、深さ150 mmの泥だめを設けた。",
      "エ": "給水管と排水管とを平行に地中に埋設するに当たり、両配管の水平間隔を300 mmとし、給水管が排水管の上方となるように埋設した。",
      "オ": "温水床暖房に用いる埋設方式の放熱管を樹脂管としたので、管の接合は、メカニカル継手とした。"
    },
    "answer": "エ",
    "officialAnswerNumber": "4",
    "explanation": "出題当時の基準では、排水からの汚染を避けるには給水を上に置いても水平500mm以上の離隔が原則で300mmでは不足。排水管の漏れによる給水の汚染を防ぐ措置なので、上下の位置関係が適切でも水平の離隔を確保する。",
    "choiceExplanations": {
      "ア": "LPガスは空気より重く床近くにたまる。",
      "イ": "打込み前に箱を固定して位置ずれを防ぐ。",
      "ウ": "土砂を沈殿させ下流の管を守る。",
      "エ": "排水からの汚染を避けるには給水を上に置いても水平500mm以上の離隔が原則で300mmでは不足。",
      "オ": "機械的に締め付けて温水管を接続する。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=21",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅳ（施工）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-IV-q22",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-IV",
    "qNumber": 22,
    "type": "multiple-choice",
    "category": "改修工事",
    "topicTags": [
      "改修工事"
    ],
    "difficulty": 3,
    "question": "改修工事に関する次の記述のうち、最も不適当なものはどれか。",
    "choices": {
      "ア": "外壁のタイル張替えにおいて、張付け後のタイルの引張接着強度については、接着力試験機を用いて測定した。",
      "イ": "下地がモルタル面の塗装改修工事において、既存塗膜を全面撤去した後、合成樹脂調合ペイントを塗布した。",
      "ウ": "エポキシ樹脂注入工法によるコンクリート外壁のひび割れ改修工事において、エポキシ樹脂注入材の硬化を待って、注入器具を撤去した。",
      "エ": "枠付き鉄骨ブレースを設置する耐震改修工事において、鉄骨が取り付く範囲の既存構造体のコンクリート面には、目荒らしを行った。",
      "オ": "コンクリート柱の耐震改修工事において、連続繊維シートの貼り付け後の上塗りは、貼り付けたシートの上面に、下塗りの含浸接着樹脂がにじみ出るのを確認した後、ローラーで塗布した。"
    },
    "answer": "イ",
    "officialAnswerNumber": "2",
    "explanation": "モルタルはアルカリ性で油性成分がけん化しやすく耐アルカリ性のある塗料を選ぶ。モルタル面からのアルカリに塗膜が耐えられないと付着が損なわれる。塗膜を全面撤去した後は素地に合う材料を用いる。",
    "choiceExplanations": {
      "ア": "タイル面を垂直に引いて付着力を確認する。",
      "イ": "モルタルはアルカリ性で油性成分がけん化しやすく耐アルカリ性のある塗料を選ぶ。",
      "ウ": "硬化を待つと注入樹脂の流出を防げる。",
      "エ": "既存面の凹凸が新旧部分のせん断伝達を助ける。",
      "オ": "含浸を確認してから上塗りし繊維と樹脂を一体化する。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=21",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅳ（施工）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-IV-q23",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-IV",
    "qNumber": 23,
    "type": "multiple-choice",
    "category": "測量",
    "topicTags": [
      "測量"
    ],
    "difficulty": 3,
    "question": "閉合トラバースの内角を測定した結果、図に示す実測値を得た。測角誤差の値として、正しいものは、次のうちどれか。",
    "choices": {
      "ア": "6″",
      "イ": "16″",
      "ウ": "26″",
      "エ": "36″",
      "オ": "46″"
    },
    "answer": "エ",
    "officialAnswerNumber": "4",
    "explanation": "五角形は三つの三角形に分けられるため、内角の和の理論値は3×180°＝540°である。図の5つの観測値を度・分・秒ごとに足すと539°59′24″となる。理論値はこれを36″上回るので、閉合差の大きさは36″である。",
    "choiceExplanations": {
      "ア": "6秒では合計が539度59分54秒の場合になる。",
      "イ": "16秒を足しても59分40秒にとどまる。",
      "ウ": "26秒を足すとあと10秒不足する。",
      "エ": "1分を60秒に直し24秒を引くと36秒不足。",
      "オ": "46秒では繰上げ後に10秒超える。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": true,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=22",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅳ（施工）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01",
    "imageUrls": [
      "/questions/kenchikushi2/transcribed/2020-annual-gakka-IV-q23-closed-traverse.webp"
    ],
    "imageAltTexts": [
      "A・B・C・D・Eを結ぶ五角形。実測の内角はAが117°50′30″、Bが100°10′20″、Cが112°20′30″、Dが108°57′24″、Eが100°40′40″。"
    ]
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-IV-q24",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-IV",
    "qNumber": 24,
    "type": "multiple-choice",
    "category": "建築積算",
    "topicTags": [
      "建築積算"
    ],
    "difficulty": 3,
    "question": "建築積算に関する次の記述のうち、最も不適当なものはどれか。",
    "choices": {
      "ア": "工事費は、工事価格に消費税等相当額を合わせたものをいう。",
      "イ": "一般管理費等には、現場管理費は含まれない。",
      "ウ": "直接工事費には、直接仮設及び下請経費は含まれない。",
      "エ": "共通仮設費には、現場事務所などの施設に要する仮設建物費が含まれる。",
      "オ": "直接仮設は、工事種目ごとの複数の工事科目に共通して使用する仮設をいう。"
    },
    "answer": "ウ",
    "officialAnswerNumber": "3",
    "explanation": "個別工種専用の足場などの直接仮設や下請経費はその工種の施工に必要で直接工事費に含む。特定の工事のためだけに設ける仮設は、その工事の費用として計上する。現場全体で共用する仮設とは計上先が異なる。",
    "choiceExplanations": {
      "ア": "工事価格に消費税等相当額を加えた総額。",
      "イ": "現場の運営費と本社の経費は別に計上する。",
      "ウ": "個別工種専用の足場などの直接仮設や下請経費はその工種の施工に必要で直接工事費に含む。",
      "エ": "現場事務所は複数工種に共通して使う。",
      "オ": "専用仮設は使用する工種に直接帰属する。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=22",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅳ（施工）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  },
  {
    "id": "kenchikushi2-2020-annual-gakka-IV-q25",
    "exam": "kenchikushi2",
    "year": 2020,
    "season": "annual",
    "session": "gakka-IV",
    "qNumber": 25,
    "type": "multiple-choice",
    "category": "標準請負契約約款",
    "topicTags": [
      "標準請負契約約款"
    ],
    "difficulty": 3,
    "question": "中央建設業審議会「民間建設工事標準請負契約約款（甲）」（平成29 年7 月改正）上、設計図書に含まれないものは、次のうちどれか。",
    "choices": {
      "ア": "仕様書",
      "イ": "設計図",
      "ウ": "施工図",
      "エ": "現場説明書",
      "オ": "質問回答書"
    },
    "answer": "ウ",
    "officialAnswerNumber": "3",
    "explanation": "施工図は受注後に施工者が納まりや手順を具体化するため作るので契約時の設計図書には含まれない。施工図では契約時の図面で示された設計内容を現場で実現するため、取付け位置や部材の取り合いを細かく示す。",
    "choiceExplanations": {
      "ア": "仕様書は材料や品質など契約上の要求を示す。",
      "イ": "設計図は施工すべき形状や寸法を定める。",
      "ウ": "施工図は受注後に施工者が納まりや手順を具体化するため作るので契約時の設計図書には含まれない。",
      "エ": "現場説明書は見積りの前提条件を補う。",
      "オ": "質疑への回答は契約条件の解釈を明確にする。"
    },
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=22",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅳ（施工）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  }
];
