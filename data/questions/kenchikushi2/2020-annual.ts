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
    "explanation": "断面Aは幅2 cm・高さ10 cmの縦材2本と幅6 cm・高さ2 cmの横材で、2×(2×10³/12) + 6×2³/12 ≈ 337 cm⁴。断面Bは10 cm角の正方形から幅4 cm・高さ6 cmの欠損2つを引き、10×10³/12 − 2×(4×6³/12) ≈ 689 cm⁴です。断面を回したら、三乗するのは常に軸に垂直な高さと覚えます。",
    "choiceExplanations": {
      "ア": "Aの337 cm⁴は合います。Bから引く欠損は1箇所あたり4×6³/12＝72 cm⁴です。10 cm角の833.3 cm⁴から2箇所分を引くと約689 cm⁴です。",
      "イ": "両断面とも各長方形の図心がX軸上にあり、bh³/12を直接加減できます。",
      "ウ": "Aの337 cm⁴は合います。Bの769 cm⁴は欠損を差し引いた量が不足しています。X軸方向に平行な幅を4 cm、軸に直角な高さを6 cmとして、2箇所分の144 cm⁴を引きます。",
      "エ": "Aの横材は図心がX軸上にあり、平行軸の定理による移動項は0です。縦材2本の合計333.3 cm⁴に横材の4 cm⁴を加えるので、577 cm⁴にはなりません。",
      "オ": "Aの縦材2本に中央の横材を加えると約337 cm⁴です。Bは10 cm角の断面から4×6 cmの欠損2箇所を引いた約689 cm⁴になります。"
    },
    "explanationCoverage": "full",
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
    "explanation": "固定端の曲げモーメントの大きさは wl²/2、幅b・高さhの長方形の断面係数は bh²/6 です。両者の比は (wl²/2)/(bh²/6) = 3wl²/(bh²) です。「荷重を面積に、作用点を重心に」と考え、合力wlを固定端からl/2に置きます。",
    "choiceExplanations": {
      "ア": "合力wlが固定端からl/2に作用します。固定端の曲げモーメントwl²/2を断面係数bh²/6で割ると、係数は6÷2＝3です。",
      "イ": "断面係数では曲げの方向に効く高さhを二乗します。この肢は幅bを二乗しています。",
      "ウ": "合力の腕を全長とすると正解の倍になります。",
      "エ": "合力の腕はl/2なので係数は3で、断面係数では幅bではなく高さhを二乗します。",
      "オ": "分母が長さの四乗では、力を面積で割った応力度の単位になりません。"
    },
    "explanationCoverage": "full",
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
    "explanation": "集中荷重は12 kN、等分布荷重の合力も2 kN/m×6 m＝12 kNで、作用位置はどちらも中央です。左右の支点反力は各6 kNで、支点直内側の最大せん断力も6 kNのままです。反力は荷重の合力と作用位置で決まり、曲げモーメントやたわみには荷重の広がりも影響します。",
    "choiceExplanations": {
      "ア": "どちらも合力は中央の12 kNで、左右に等分されます。",
      "イ": "中央の曲げは集中時の6×3＝18 kN·mから、分布時は左半分の荷重の寄与を引いて9 kN·mになります。",
      "ウ": "荷重が支点側にも分散し、中央のたわみは減ります。",
      "エ": "鉛直荷重だけなので水平反力も軸力もゼロです。",
      "オ": "中央の集中荷重を等分布荷重に変えても合力は12kNで、各支点の反力は6kNのままである。最大せん断力も6kNで変わらない。"
    },
    "explanationCoverage": "full",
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
    "explanation": "曲げモーメント図の傾きはせん断力を表し、傾きの跳びから集中荷重が分かります。BE間とEC間の傾きの大きさは、それぞれ(4P＋2P)/2＝3Pと(2P＋2P)/2＝2Pです。Eでは傾きの符号が反対なので、鉛直下向きの外力は5Pです。Fより下の傾きはゼロで、上は2 mの間に2P変わるため、Fには水平左向きにPが作用します。",
    "choiceExplanations": {
      "ア": "3PはEの左側のせん断力の大きさだけです。右側の逆向きの2Pを加えると下向きの外力は5Pです。",
      "イ": "Eの両側の傾きの差も、CF間の傾きも不足します。",
      "ウ": "水平力は合いますが、Eでは逆向きのせん断力の大きさを足します。",
      "エ": "Fから上の2mで2P変化するので水平力は0.5Pの倍。",
      "オ": "Eは下向きに3P＋2P＝5P、FはCF間の傾きから左向きに2P/2＝Pです。"
    },
    "explanationCoverage": "full",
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
    "explanation": "左支点まわりのモーメントを釣り合わせると右反力は3×3/9＝1 kNです。「反力を出してから切る」と考え、Aと上下の水平材を切って右側を取り出します。右反力を打ち消すにはAの鉛直成分が下向きに1 kN必要なので、Aは圧縮です。斜材の水平距離と高さはともに3 mで、軸力は−√2 kNとなります。",
    "choiceExplanations": {
      "ア": "荷重全体をAの鉛直成分にすると過大です。",
      "イ": "右側を下に押す力が必要なので圧縮です。斜材の水平距離と高さが等しく、軸力は−√2 kNです。",
      "ウ": "上下弦材が水平なのでAがせん断を伝える。",
      "エ": "引張とすると右側の切断面で上向きに働きます。",
      "オ": "引張の向きも、鉛直成分を荷重全体とする点も違います。"
    },
    "explanationCoverage": "full",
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
    "explanation": "一端固定・他端自由なので有効座屈長さは2lで、オイラー座屈荷重はπ²EI/(2l)²です。材質と材端条件が共通なので、I/l²を比較します。共通の10⁻⁵を省くと最大は選択肢1の2/2²＝0.50です。長さは二乗で効くため、Iが最大の柱が最も座屈しにくいとは限りません。",
    "choiceExplanations": {
      "ア": "共通の10⁻⁵を省くと2/2²＝0.50で最大です。",
      "イ": "3/2.5²＝0.48で、最短の柱にわずかに及びません。",
      "ウ": "4/3²は約0.44で、Iが倍になっても長さの二乗の増加が上回ります。",
      "エ": "5/12.25は約0.408に下がる。",
      "オ": "Iは最大でも6/4²＝0.375で、座屈荷重は最小です。"
    },
    "explanationCoverage": "full",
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
    "explanation": "地上各階の地震層せん断力係数はCi＝Z・Rt・Ai・C₀です。出題時の基準では、高さ方向の分布係数Aiが一般に上階ほど大きくなるので、Ciも大きくなります。層せん断力を求めるときはCiにその階が支える重量を掛けます。上階ほどその重量は小さくなるため、係数と力の大小は別に見ます。",
    "choiceExplanations": {
      "ア": "出題時の許容応力度等計算では、指定された軟弱地盤の区域内にある木造の建築物に、原則として0.3以上の標準せん断力係数を用います。",
      "イ": "岩盤や硬質砂れき層は硬い側の第一種地盤に当たります。",
      "ウ": "高さ方向の分布係数Aiは上階ほど一般に大きくなり層せん断力そのものの大小とは異なる。",
      "エ": "地下では地盤による拘束を受け、設問の範囲では深くなるほど水平震度を小さくします。",
      "オ": "地域ごとの地震活動や震害の違いを反映するのがZです。"
    },
    "explanationCoverage": "full",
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
    "explanation": "風圧力は速度圧に外圧係数と内圧係数の差を掛けて求めます。「外から内を引く」と覚え、内圧の負号ごと括弧に入れます。A点の係数差は0.8−(−0.2)＝1.0なので、風圧力は1,000 N/m²です。",
    "choiceExplanations": {
      "ア": "内圧係数の絶対値0.2だけを速度圧に掛けており外圧の寄与が抜けている。",
      "イ": "600 N/m²は0.8から0.2を引いた場合の値です。内圧係数は−0.2なので、差は0.8−(−0.2)＝1です。",
      "ウ": "風上面の外圧だけを計算しています。",
      "エ": "外から押す作用と内側の負圧が同じ向きに働き、正味の係数は1です。",
      "オ": "1,200 N/m²は外圧0.8に負の内圧の大きさ0.2を二度加えた場合の値です。加えるのは一度です。"
    },
    "explanationCoverage": "full",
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
    "explanation": "密実な砂は粒子同士がかみ合い、一般の粘土質地盤より大きな長期圧力を支えられます。設問の区分では「岩盤、密実な砂、粘土」の順に長期許容応力度が小さくなります。",
    "choiceExplanations": {
      "ア": "密実な砂質地盤は粒子間の摩擦で一般の粘土質地盤より大きな圧力を支える。",
      "イ": "地盤定数からの計算と、載荷による実測の両方が使えます。",
      "ウ": "基礎形式が違うと同じ荷重でも沈下量に差が出やすくなります。",
      "エ": "底盤上の土も継続的に基礎に載る重量です。",
      "オ": "表層の乾湿や凍結による体積変化を避け、安定した層で支えます。"
    },
    "explanationCoverage": "full",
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
    "explanation": "際根太は床の端で他の根太と平行に走り、床板の端を支えます。壁際で根太自体の端を受ける横材は根太掛けです。床板と根太のどちらの端を受けるかで区別します。",
    "choiceExplanations": {
      "ア": "真束は洋小屋の中央に立つ縦材です。",
      "イ": "長押は鴨居の上に水平に回す化粧材です。",
      "ウ": "面戸板は垂木間の開口を板でふさぎます。",
      "エ": "転び止めは傾斜した合掌上で母屋の回転やずれを抑えます。",
      "オ": "際根太は壁際に沿って床板の端を支え根太の端を受ける材は根太掛け。"
    },
    "explanationCoverage": "full",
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
    "explanation": "継手では材の断面が連続しません。継手を横一線に並べると、荷重を受けたときに複数の材が同じ位置で弱点を持ちます。継手を互いにずらすことで、力を伝えられる断面を確保します。",
    "choiceExplanations": {
      "ア": "同じ加速度なら重い建物ほど地震力が増し、必要壁量も増えます。",
      "イ": "出題時の風圧に対する計算では、平家と上階とで見付面積に掛ける係数は共通です。",
      "ウ": "継手をそろえると弱い断面が集中するので位置をずらして力の伝達経路を確保する。",
      "エ": "耐力壁線に囲まれる面積が60 m²の場合は、床版の枠組材と床材の緊結部を補強し、床の力を壁に伝えられるようにします。",
      "オ": "上下の耐力壁線がずれると上階の鉛直力を壁から壁へ直接伝えられないため、床版を介して下階の壁に伝えます。"
    },
    "explanationCoverage": "full",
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
    "explanation": "引張接合では、ボルト軸が引張力に耐えられるか、座金が木にめり込まないかを確認します。前者にはボルト径、後者には座金の支圧面積が関係します。ボルトを長くしてもこれらの面積は増えないため、軸長だけでは許容引張耐力は上がりません。",
    "choiceExplanations": {
      "ア": "上木を基礎に緊結すれば継手が上に外れるのを抑えられます。",
      "イ": "ボルトの引張強さや座金下のめり込みで決まり軸を長くしても断面や支圧面積は増えない。",
      "ウ": "ほぞとほぞ穴の側面が当たり、横ずれに抵抗します。",
      "エ": "木材の内部に納めることで金物の急激な温度上昇を遅らせます。",
      "オ": "火災時に失われる外周を除き、残る断面で安全性を確かめます。"
    },
    "explanationCoverage": "full",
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
    "explanation": "耐力壁が面内で曲げを受けると、壁の端部に引張力や圧縮力が集中します。出題時の基準では端部・隅角部の縦筋に径12 mm以上が必要で、異形鉄筋ならD13以上です。「端と角は太く」と覚えると、D10では不足することが分かります。",
    "choiceExplanations": {
      "ア": "端部は曲げで軸方向の力が集中します。縦筋は径12 mm以上が必要で、D10では不足します。",
      "イ": "空洞部内での継手の制限には、溶接接合の場合の例外があります。",
      "ウ": "端や角を場所打ちで一体化し、力の集中する部分を補強できます。",
      "エ": "臥梁は壁頂部をつなぎ、各壁に水平力を伝えます。",
      "オ": "開口に挟まれた短い壁にも耐力を持たせるため、有効高さの30％以上かつ55 cm以上の両方を満たします。"
    },
    "explanationCoverage": "full",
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
    "explanation": "「圧縮はコンクリート、引張は鉄筋」が曲げ計算の基本です。部材が曲げを受けると引張側のコンクリートにひび割れが生じます。通常の断面算定では、引張側の鉄筋と圧縮側のコンクリートが受け持つ力を釣り合わせます。",
    "choiceExplanations": {
      "ア": "最低主筋比で軸力や曲げに抵抗する鉄筋を確保する。",
      "イ": "らせん状に巻くと内部のコンクリートが拘束され、変形に耐えられます。",
      "ウ": "引張側にはひび割れが入るため、通常はコンクリートの引張抵抗を見込みません。",
      "エ": "斜めひび割れを横切るあばら筋が開きを抑え、せん断に抵抗します。",
      "オ": "厚い壁の両面近くに鉄筋を置くと、両側のひび割れを抑えられます。"
    },
    "explanationCoverage": "full",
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
    "explanation": "重ね継手では、鉄筋から周囲のコンクリートを介して隣の鉄筋へ、付着によって力を渡します。D35のような太径筋では断面積に比べて周長が小さく、大きな力を伝えると付着割裂を起こしやすいため、原則として重ね継手を避け、圧接や機械式継手などを検討します。",
    "choiceExplanations": {
      "ア": "引張力の小さい位置なら付着による力の受渡しが容易。",
      "イ": "太径になるほど断面積に対する周長が小さくなります。D35には原則として重ね継手を用いません。",
      "ウ": "柱の帯筋量は設問のせん断補強筋比で下限を満たします。",
      "エ": "圧縮側にも鉄筋を入れると長期たわみを抑え、逆向きの曲げにも備えられます。",
      "オ": "地震時に接合部の両側で主筋応力が大きく変わり、通し筋にも付着力が必要です。"
    },
    "explanationCoverage": "full",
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
    "explanation": "H形断面は「上下で曲げ、間でせん断」と覚えます。中立軸から遠い上下のフランジが引張りと圧縮の組合せで曲げに抵抗し、両者をつなぐウェブが主にせん断力を伝えます。",
    "choiceExplanations": {
      "ア": "十分な深さを取ると、埋込み部の上下の支圧で曲げに抵抗できます。",
      "イ": "ボルト孔では引張りに効く正味面積が減る。",
      "ウ": "構面内では腹材につながる節点が横移動を拘束します。",
      "エ": "弱軸曲げでは強軸曲げに特有の圧縮フランジの横座屈が問題にならない。",
      "オ": "中立軸から遠いフランジの引張りと圧縮で曲げを負担しウェブが主にせん断を伝える。"
    },
    "explanationCoverage": "full",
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
    "explanation": "出題時の基準では、ボルト孔の中心間距離は公称軸径の2.5倍以上です。孔を近づけると孔間に残る鋼板の幅が減るため、設問の2倍では不足します。孔の縁から測るあきと、中心から測る間隔を区別します。",
    "choiceExplanations": {
      "ア": "片面の未溶着部が引張で開くと、ルートに応力が集中します。",
      "イ": "突合せ溶接と隅肉溶接では、それぞれの有効断面積や許容応力度から負担できる力を求めます。継手に作用する力は、各溶接部がその上限を超えないように分担させることができます。",
      "ウ": "複数列で力を伝え、重ね部分の回転を抑えます。",
      "エ": "孔間の母材を確保するため中心間隔は公称軸径の2.5倍以上で2倍では不足する。",
      "オ": "片側接合では力の作用線がずれ、付加曲げが生じます。"
    },
    "explanationCoverage": "full",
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
    "explanation": "固有周期はT＝2π√(m/k)で、質量mは分子、水平剛性kは分母です。「重く柔らかいほどゆっくり」と覚えます。剛性が同じなら、軽い建物は慣性が小さく元の位置に戻る動きが速いため、周期は短くなります。",
    "choiceExplanations": {
      "ア": "周期は2π√(質量/剛性)で剛性一定なら軽いほど短くなる。",
      "イ": "同規模なら一般に鉄骨造のほうがしなやかで、長周期になります。",
      "ウ": "ひび割れで有効剛性が低下すると周期が延びます。",
      "エ": "腰壁の拘束が外れて柱の変形できる長さが増す。",
      "オ": "免震層が水平方向に柔らかく、建物全体がゆっくり動きます。"
    },
    "explanationCoverage": "full",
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
    "explanation": "偏心率を考えるときは「重心は重さ、剛心は硬さ」と区別します。柱や梁に一体化した袖壁・腰壁は、非耐力壁でも周囲の変形を拘束します。壁の配置で水平剛性の分布が変わると剛心が移動し、偏心率に影響します。",
    "choiceExplanations": {
      "ア": "変形でエネルギーを吸収しにくい構造には十分な強度が必要です。",
      "イ": "相互に力を伝えないよう分離した棟は独立に計算します。",
      "ウ": "層間の水平変位を階高で割り、一次設計時の変形を制限します。",
      "エ": "接合部の先行破断を防ぎ部材の塑性変形能力を生かす。",
      "オ": "一体の袖壁や腰壁は柱の変形を拘束し、剛心を移動させるため偏心率に影響します。"
    },
    "explanationCoverage": "full",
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
    "explanation": "木材は年輪に沿う方向の収縮が、年輪を横切る方向より大きくなります。そのため板目材は乾燥すると、樹皮に近い木表側が凹になります。幹の中心に近い木裏側は凸になります。",
    "choiceExplanations": {
      "ア": "層ごとに繊維方向を直交させ面内の方向差を抑える。",
      "イ": "板目材は樹皮に近い木表側が縮みやすく乾燥すると木表側が凹になる。",
      "ウ": "針葉樹は比較的加工しやすく、柱や梁にも使えます。",
      "エ": "切断すると薬剤が十分浸透していない内部が露出します。",
      "オ": "細胞壁自体の密度はほぼ共通で、空隙が多いほど見掛けの比重が下がります。"
    },
    "explanationCoverage": "full",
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
    "explanation": "直接引張りでは断面全体がほぼ一様な引張応力を受けます。曲げでは断面の縁だけが最大引張応力を受け、内部ほど応力が小さくなります。試験で得られる強度は小さい順に引張、曲げ、圧縮です。",
    "choiceExplanations": {
      "ア": "蒸発する余剰水が少ないため収縮を抑えられる。",
      "イ": "緻密になると二酸化炭素が内部へ入りにくくなります。",
      "ウ": "同程度の強度なら単位容積質量が大きいほど変形しにくくなります。",
      "エ": "引張試験は断面全体が引張りを受けるため一部だけが最大引張りとなる曲げより強度が低い。",
      "オ": "下層がまだ塑性を保つうちに重ねると、上下を一体に締め固められます。"
    },
    "explanationCoverage": "full",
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
    "explanation": "容器に粗骨材を詰め、隙間にモルタルを流す様子を思い浮かべます。実積率が小さいと粗骨材の間に空隙が多く残ります。これを埋めて同じスランプを得るにはモルタルが余分に必要となり、単位水量は増えやすくなります。",
    "choiceExplanations": {
      "ア": "球状のフライアッシュ粒子が材料の流動を助けます。",
      "イ": "高炉スラグ微粉末の反応で組織が緻密になり、水や劣化因子が入りにくくなります。",
      "ウ": "初期の膨張で後の収縮による引張応力を軽減します。",
      "エ": "独立した微細な気泡が凍結時の膨張圧を逃がします。",
      "オ": "実積率が小さいと骨材間の隙間を埋めるモルタルが多く要り同じ流動性に必要な水量は増えやすい。"
    },
    "explanationCoverage": "full",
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
    "explanation": "応力とひずみの図では、降伏点は塑性変形が始まる位置、引張強さは最大応力の位置です。SM490Aの490は引張強さの下限を表すため、この数字を降伏点として使うことはできません。",
    "choiceExplanations": {
      "ア": "熱間圧延でできる黒皮は、健全な状態では鋼面を覆って保護します。",
      "イ": "炭素量の増加で一般に硬さと引張強さが増します。",
      "ウ": "青熱脆性を示す温度域で引張強さが一時的に増し、さらに高温では低下します。",
      "エ": "SM490Aの490は引張強さの下限で降伏点は塑性変形が始まる別の応力度。",
      "オ": "SN材は建築物の耐震設計などに必要な性能を考慮した鋼材です。"
    },
    "explanationCoverage": "full",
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
    "explanation": "日射を「ガラスの中で吸うか、表面ではね返すか」で見分けます。熱線吸収板ガラスは素地に着色成分などを加えて日射の一部を吸収します。表面に金属酸化膜を設けて日射を反射するのは熱線反射板ガラスです。",
    "choiceExplanations": {
      "ア": "金網は割れたガラスの脱落を抑えるものです。板としての強度は同じ厚さのフロート板ガラスより低くなります。",
      "イ": "凹凸で光を散乱させ視線を遮る。",
      "ウ": "膜で反射するのは熱線反射ガラスです。吸収板ガラスはガラス自体が日射を吸収します。",
      "エ": "倍強度ガラスは細粒状に砕けにくく、破片が枠に残りやすい材料です。",
      "オ": "中空部が熱を伝えにくくし、厚いガラスの壁が音も遮ります。"
    },
    "explanationCoverage": "full",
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
    "explanation": "パーティクルボードは木片を接着して成形した板で、平らに成形しやすく壁や床の下地に使われます。下地としての使いやすさと熱に対する性能は別です。木質なので、耐火性に優れることを一般的な長所とはいえません。",
    "choiceExplanations": {
      "ア": "無機質のけい酸カルシウム板は燃えにくく、熱も伝えにくい材料です。",
      "イ": "木片を固めた板なので下地には使えても、一般品に優れた耐火性は期待できません。",
      "ウ": "結晶水の脱水に熱が使われ、裏面の温度上昇を遅らせます。",
      "エ": "鉱物繊維の隙間で音を吸収し、熱の移動も抑えます。",
      "オ": "ALCは無機質で燃えにくく、多数の気泡で軽量化と断熱を両立します。"
    },
    "explanationCoverage": "full",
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
    "explanation": "工事全体の最短日数は、A→C→ダミー→D→F→Hの経路で2＋4＋2＋4＋2＝14日です。Eを1日延長しても、EとDがともに8日目に終了し、Hの開始時期は変わりません。合流点では、遅く終わる作業の終了日を採ります。ダミーは日数を加えず、先行条件だけを伝えます。",
    "choiceExplanations": {
      "ア": "Cを待ってDを始め、Fが終わってからHに進む経路が最長です。",
      "イ": "Cを短縮すると今度はB待ちになり、Dの開始は1日しか早まりません。",
      "ウ": "EがDと同時に終わるだけで、後続の開始は遅れません。",
      "エ": "Fを短縮するとGと同じ11日目に終わり、Hを1日早く始められます。",
      "オ": "Gは1日延びてもFと同じ12日目に終わる。"
    },
    "explanationCoverage": "full",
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
    "explanation": "危険物貯蔵所の設置は、施設が基準に合うかを審査する許可手続です。消防法上、貯蔵所の区分などに応じて市町村長や都道府県知事等が許可します。道路に関する手続では、道路の管理は道路管理者、交通への影響を伴う道路使用は警察署長と分けて覚えます。",
    "choiceExplanations": {
      "ア": "クレーン設置は労働災害防止に関する届出です。",
      "イ": "混在作業の安全を管理する元方の事業開始も労働基準監督署長に報告します。",
      "ウ": "特殊車両の重量や寸法に道路が耐えられるかを道路管理者が判断します。",
      "エ": "工事で道路を使う際の交通の安全は所轄警察署長が審査します。",
      "オ": "貯蔵所の区分などに応じて市町村長や都道府県知事等が許可します。消防署長とする点が誤りです。"
    },
    "explanationCoverage": "full",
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
    "explanation": "選任基準は作業ごとに測る場所が異なります。木造の組立ては軒高5 m以上、地山の掘削は掘削面の高さ2 m以上です。「以上」には境界値が入るので、軒高5.0 mの組立てが該当します。",
    "choiceExplanations": {
      "ア": "軒高5 mちょうどで木造の構造部材の組立てに該当します。",
      "イ": "鉄骨の骨組みの高さが作業主任者の選任を要する５mに満たない。",
      "ウ": "通常の枠組足場で高さ5 m未満です。つり足場や張出し足場とは扱いが異なります。",
      "エ": "コンクリート工作物の解体では高さ5 m以上が該当します。設問の3.0 mはその下限に達しません。",
      "オ": "地山の掘削では掘削面の高さ２m以上が選任対象であり本件は達しない。"
    },
    "explanationCoverage": "full",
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
    "explanation": "紙くずは材質だけでなく、どの業種の何の作業で出たかで区分します。住宅から出る生活ごみと同じ紙でも、建設業で建築物の新築工事に伴って生じた紙くずは産業廃棄物です。",
    "choiceExplanations": {
      "ア": "解体時のコンクリート片はがれき類に当たります。",
      "イ": "建設業で解体から生じる木くずは産業廃棄物です。",
      "ウ": "石綿が付着したおそれのある除去用シートやマスクは廃石綿等として扱います。",
      "エ": "PCBを含む安定器は有害性があり、特別な管理が必要です。",
      "オ": "建設業で新築に伴い生じた紙くずも産業廃棄物です。事務所の日常の紙ごみと区別します。"
    },
    "explanationCoverage": "full",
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
    "explanation": "出題時の枠組足場の壁つなぎは、鉛直9 m以内、水平8 m以内です。横の上限が短いと覚え、設問の8 mと9 mを方向ごとに照らし合わせます。鉛直方向は上限以内ですが、水平方向は1 m超えています。",
    "choiceExplanations": {
      "ア": "最上層と途中に水平材を入れて足場の変形を抑えます。",
      "イ": "交差筋かいの下の開口を下桟で狭めています。",
      "ウ": "妻面は手摺と中桟で上下の開口からの墜落を防ぎます。",
      "エ": "床材間の隙間を小さくして足の踏み外しなどを防ぎます。",
      "オ": "枠組足場の壁つなぎは鉛直9m以内で水平は8m以内なので水平9mでは広い。"
    },
    "explanationCoverage": "full",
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
    "explanation": "寒いほどセメントの水和が遅く、必要な強度に達するまで時間がかかります。設問は普通ポルトランドセメントで10～12℃なので、打込み3日後という日数だけでは脱型を判断できません。セメントの種類と温度に応じた存置期間を取るか、試験で必要な強度を確認します。",
    "choiceExplanations": {
      "ア": "立上り高さを確保し、土台を地面の湿気や雨はねから離しています。",
      "イ": "布基礎の底盤に設問の径と間隔で主筋を配し、地反力による曲げに備えています。",
      "ウ": "突き固めた地面を全面的に覆い、水蒸気の上昇を抑えています。",
      "エ": "ねこ土台では外周に連続する隙間の有効換気面積で評価します。",
      "オ": "10～12℃では普通セメントの強度発現が遅く気温と日数だけで3日後の脱型はできない。"
    },
    "explanationCoverage": "full",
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
    "explanation": "ベーン試験では、地中に挿した羽根を回すときの抵抗からせん断強さを求めます。羽根の周囲にせん断面ができる軟弱な粘性土の非排水せん断強さを調べる方法で、排水しやすい砂には向きません。",
    "choiceExplanations": {
      "ア": "地中の物体と周囲の土との境界で反射する電磁波を捉えます。",
      "イ": "ベーン試験は羽根を回す抵抗から軟弱な粘性土の非排水せん断強さを求めます。排水しやすい砂には不向きです。",
      "ウ": "ボーリング孔の所定の深さで試料採取とN値の測定ができます。",
      "エ": "荷重や回転に対する貫入抵抗から地盤の支持性能を推定できます。",
      "オ": "孔内の水位変化や流量から地層の水の通しやすさを調べます。"
    },
    "explanationCoverage": "full",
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
    "explanation": "打継ぎ面は「弱い層を除き、面は湿らせる」と覚えます。レイタンスを除いて健全な面を出した後は十分に湿らせ、表面にたまった余分な水を除きます。乾き切った面は新しく打つコンクリートから水分を奪うため、付着が弱くなります。",
    "choiceExplanations": {
      "ア": "下層まで振動を伝えて層を一体化し、ゆっくり抜いて穴を残さない方法です。",
      "イ": "大きな曲げを受ける片持ち部の根元に弱い境界を作らずに済みます。",
      "ウ": "打継ぎ面が乾き切ると新しいコンクリートの水を奪うので十分に湿らせ表面の余分な水だけを除く。",
      "エ": "建築基準法施行令第75条は原則として打込み中と打込み後5日間、2℃を下回らない養生を求めます。",
      "オ": "標準養生で供試体の条件をそろえれば、所定の判定基準と比較できます。"
    },
    "explanationCoverage": "full",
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
    "explanation": "高温ではコンクリートの凝結が速まります。出題時の標準仕様では、25℃を超える場合、練混ぜから打込み終了までは原則90分以内です。外気温28℃で特段の措置なしに120分とするのは不適当です。荷卸しで時計を戻さず、運搬や圧送も含めて数えます。",
    "choiceExplanations": {
      "ア": "荷卸しの直前にドラムを高速回転させて再かくはんし、コンクリートを均質にしてから排出する。",
      "イ": "指定空気量からの許容差は±1.5％であり、設問の＋1.5％は許容範囲の上限に当たる。",
      "ウ": "指定スランプ18cmに対する許容差は±2.5cm。実測値20cmとの差は＋2cmなので、許容範囲内に入る。",
      "エ": "配管を潤滑したモルタルは本体の調合と異なるため除きます。",
      "オ": "外気温28℃では練混ぜから打込み終了までの限度は原則90分。特段の措置を講じず120分とした点が不適当である。"
    },
    "explanationCoverage": "full",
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
    "explanation": "せき板は形を保ち、支保工は重さを支えます。片持ちスラブは支保工を外すと、根元が直ちに自重による曲げを負担します。片持ちには通常の早期取外しの扱いを適用できません。設問の圧縮強度12 N/mm²と施工時の荷重の検討だけでは外せません。",
    "choiceExplanations": {
      "ア": "コーンがせき板の間隔を保持し端部の処理を容易にする。",
      "イ": "型枠用の規格に適合していれば、国産針葉樹の合板も使えます。",
      "ウ": "柱の底に落ちた木片やごみを打込み前に取り出せます。",
      "エ": "片持ちでは根元に曲げが集中するため通常の早期取外しの扱いを適用できず12N/mm²では足りない。",
      "オ": "穴の補修でペースト漏れを防ぎ、剝離剤で次の脱型を容易にします。"
    },
    "explanationCoverage": "full",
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
    "explanation": "圧接部の形状と、継手を配置する位置は別に確認します。隣り合う柱主筋のガス圧接継手が同じ高さに集中すると、その付近が弱点になります。出題時の標準では特記がなければ400 mm以上ずらすため、300 mmでは不足します。",
    "choiceExplanations": {
      "ア": "継手の集中を避けるため隣り合うガス圧接位置は原則400mm以上ずらし300mmでは近い。",
      "イ": "付着を妨げない軽微なさびは浮きさびと区別する。",
      "ウ": "折れ曲がりは再加熱して修正し、改めて合否を確認します。",
      "エ": "異径鉄筋の圧接部のふくらみ径は、細いほうの鉄筋径を基準に1.4倍以上を確保します。",
      "オ": "点対称に支持すると組み立てた鉄筋の偏りを防ぎ、かぶりを保てます。"
    },
    "explanationCoverage": "full",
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
    "explanation": "建入れ直しでは、建方用の仮設ワイヤロープなどで柱の傾きを調整します。本設の筋かいを引いて柱を直すと、完成後に水平力を負担する筋かいに、調整時の応力が残るおそれがあります。",
    "choiceExplanations": {
      "ア": "本設筋かいで倒れを修正すると残留応力が入るため専用の仮設ワイヤで調整する。",
      "イ": "溶接前の柱を確実に保持するため、エレクションピースの仮ボルトは全数を締めます。",
      "ウ": "本締めまで部材のずれと回転を防ぐため、仮ボルトは一群の3分の1以上を締め付けます。ボルトの少ない継手でも、1本を軸に部材が回らないよう2本以上を締め付けます。",
      "エ": "設問の肌すきは締付けで密着させられる範囲です。",
      "オ": "孔あけを先に済ませると、処理後の摩擦面を切削油などで汚さずに済みます。"
    },
    "explanationCoverage": "full",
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
    "explanation": "隅肉溶接の始端と終端には、必要な断面が十分にできない区間があります。有効な区間を両端の内側に取れるよう、必要な有効溶接長さに、始端と終端でそれぞれ隅肉サイズ分を加えます。加える長さは合計で隅肉サイズの2倍です。",
    "choiceExplanations": {
      "ア": "固着していて溶接を妨げない黒皮は、浮いた錆や油と区別します。",
      "イ": "始端と終端それぞれにサイズ分を見込み有効長にサイズの2倍を加える。",
      "ウ": "過度の余盛りを避け溶接止端の応力集中を抑える。",
      "エ": "設問の径の棒なら補修箇所の狭い部分でも手溶接で作業できます。",
      "オ": "下向きでは溶融金属が流れ落ちにくく、ビードの形を整えやすくなります。"
    },
    "explanationCoverage": "full",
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
    "explanation": "「角を決め、水糸を張り、間を埋める」と施工順に覚えます。先に積んだ両端の隅角部を水糸で結ぶと、各段の高さと壁の通りをそろえられます。",
    "choiceExplanations": {
      "ア": "縦筋の上を押さえて、後でブロックの空洞に通る位置を保ちます。",
      "イ": "横筋を直交する壁に定着させることで隅角部でも引張力を伝えられる。",
      "ウ": "隅角部を先に積んで高さと通りの基準を作り水糸を張って中間を積み進める。",
      "エ": "硬化する前なら目地ごてで締めて表面を整えられます。",
      "オ": "吸水しやすい面を湿らせ、モルタルから急に水が奪われるのを防ぎます。"
    },
    "explanationCoverage": "full",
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
    "explanation": "小屋組の直交する横架材の間に火打金物を斜めに渡すと、三角形ができ、水平面がひし形に変形するのを抑えられます。折曲げ金物は部材の接合に使うため、用途を混同しないよう平面図で斜材の位置を思い出します。",
    "choiceExplanations": {
      "ア": "かど金物は柱と横架材をつなぎ、柱の引抜きに抵抗します。",
      "イ": "短ざく金物は上下の柱にまたがって引張力を伝えます。",
      "ウ": "かね折り金物は直角に交わる通し柱と胴差を緊結します。",
      "エ": "小屋組の水平面の隅を固めるには斜めに渡す火打金物を用いる。",
      "オ": "ひねり金物は傾いた垂木と軒桁をつなぎ、風による浮上りを防ぎます。"
    },
    "explanationCoverage": "full",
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
    "explanation": "出題時の加硫ゴム系シートでは、平場の継ぎ目を幅方向、長手方向とも100 mm以上重ねます。40 mmでは接着面積が少なく、継ぎ目が開くおそれがあります。シートの継ぎ目では面を重ね、シーリングの動く目地では目地底に接着させない、と使い分けます。",
    "choiceExplanations": {
      "ア": "全厚を分ける目地なら保護コンクリートの伸縮を吸収できます。",
      "イ": "加硫ゴム系シートは接着面積を確保するため一般に100mm以上重ね40mmでは足りない。",
      "ウ": "通りのよい直角の入隅はシートを折り込む基準になります。",
      "エ": "当日分だけ塗ると、接着前のほこりや雨による汚染を防げます。",
      "オ": "底に接着させず両側だけを接着すると目地幅の変化に追従できます。"
    },
    "explanationCoverage": "full",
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
    "explanation": "密着張りは「こてで下地に、振動でタイルに」と、二つの界面を意識します。最初にこて圧をかけてモルタルを下地になじませ、続く塗付けで必要な厚さをそろえます。タイルを押し付ける際の振動では、下地に最初の層を密着させる工程を代替できません。",
    "choiceExplanations": {
      "ア": "使い切れる分だけ練ると、凝結の進んだ材料の使用を防げます。",
      "イ": "通風で表面だけが急乾燥すると収縮差が生じてひび割れやすくなる。",
      "ウ": "下地が動く位置に仕上げの目地を合わせ、タイルの割れを防ぎます。",
      "エ": "密着張りはこて圧をかけて下地になじませ二度に分けて所要厚を確保する。",
      "オ": "細長い大判の石を避けると、取付け部への負担や曲げ割れを抑えられます。"
    },
    "explanationCoverage": "full",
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
    "explanation": "吹付けの帯は端ほど塗料が薄くなります。「ガンは直角、帯は重ねる」と覚えます。素地に対して直角に吹いていても、隣の帯を重ねなければ境目の膜厚が不足します。",
    "choiceExplanations": {
      "ア": "吹付けの両端は塗料が薄くなるので隣の列と一部重ねて膜厚を均一にする。",
      "イ": "空気圧を口径に合わせ、粗い液滴による表面の凹凸を防ぎます。",
      "ウ": "設問の屋内木部では耐水形のパテで下塗り後の凹みを埋められます。",
      "エ": "研磨しやすい中塗りで透明な上塗りの下地を平滑にします。",
      "オ": "モルタルへの吸込みを抑えるシーラーは、塗装前の素地ごしらえに用います。その後の下塗りと上塗りには、同じJIS K 5670のアクリル樹脂系非水分散形塗料を用いて塗膜をつくります。"
    },
    "explanationCoverage": "full",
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
      "オ": "コンクリート壁下地へのせっこうボードの直張りにおいて、せっこうボード表面への仕上材が通気性のない壁紙であったので、直張り用接着材の乾燥期間を14 日間とした。"
    },
    "answer": "オ",
    "officialAnswerNumber": "5",
    "explanation": "通気性のない壁紙で覆うと、直張り用接着材に残った水分が抜けにくくなります。出題時の標準仕様では、せっこうボードを張って20日以上放置し、接着材が乾いたことを確認します。ボードを張る日と壁紙を張る日を工程上分けて考えます。",
    "choiceExplanations": {
      "ア": "躯体に埋め込んだ金物を介して建具のアンカーを固定できます。",
      "イ": "雨水のたまりやすい下辺と縦辺下部で網の錆による割れを防ぎます。",
      "ウ": "下枠の溝から浸入した雨水を外へ逃がす。",
      "エ": "熱で溶接棒とシート端部を一体化し、目地を閉じます。",
      "オ": "通気性のない壁紙を張る場合は、せっこうボード張付け後20日以上放置し、直張り用接着材が乾燥したことを確認する。"
    },
    "explanationCoverage": "full",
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
    "explanation": "給排水管を並べて埋設する場合は「給水を上に、横にも離す」と覚えます。排水の漏れによる汚染を防ぐため、出題時の基準では原則として水平に500 mm以上離します。給水管が上にあっても、水平間隔300 mmでは足りません。",
    "choiceExplanations": {
      "ア": "LPガスは空気より重く、漏れると床付近にたまります。",
      "イ": "打込み時に外箱が動かないよう型枠に固定します。",
      "ウ": "ますの底で土砂を沈殿させ、流出管の詰まりを防ぎます。",
      "エ": "排水からの汚染を避けるには給水を上に置いても水平500mm以上の離隔が原則で300mmでは不足。",
      "オ": "樹脂管は機械的に締め付けて接続できるため、設問の継手を使えます。"
    },
    "explanationCoverage": "full",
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
    "explanation": "既存塗膜を全面撤去したら、露出した素地に適した塗料を選びます。モルタルはアルカリ性で、合成樹脂調合ペイントの油性成分がけん化すると付着が損なわれます。露出したモルタルには耐アルカリ性のある塗装系を用います。",
    "choiceExplanations": {
      "ア": "タイル面を垂直に引き、剝がれるときの力から接着強度を求めます。",
      "イ": "アルカリ性のモルタル面に一般の合成樹脂調合ペイントを直接塗ると、塗膜が劣化するおそれがあります。",
      "ウ": "硬化を待てば、器具を外したときの樹脂の流出を防げます。",
      "エ": "既存面の凹凸が新旧部分のせん断伝達を助ける。",
      "オ": "樹脂のにじみで繊維への浸透を確かめ、上からも樹脂を含ませます。"
    },
    "explanationCoverage": "full",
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
    "explanation": "五角形は三つの三角形に分けられ、内角の和の理論値は3×180°＝540°です。五つの観測値を度・分・秒ごとに足し、60ごとに繰り上げると539°59′24″です。540°00′00″を539°59′60″と書き直せば、差の大きさは36″と分かります。",
    "choiceExplanations": {
      "ア": "6秒では合計が539度59分54秒の場合になる。",
      "イ": "539°59′24″に16″を足しても539°59′40″で、理論値の540°には届きません。",
      "ウ": "26秒を足すとあと10秒不足する。",
      "エ": "理論値より実測が60″−24″＝36″小さいので、誤差の大きさは36″です。",
      "オ": "539°59′24″に46″を足すと540°00′10″になり、理論値を10″超えます。"
    },
    "explanationCoverage": "full",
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
    "explanation": "仮設費は「工事全体で共用するか、個別の工事種目に結び付くか」で分けます。特定の工事種目に必要な足場などの直接仮設や、その施工に要する下請経費は、該当する工事の直接工事費に含めます。",
    "choiceExplanations": {
      "ア": "税を加える前が工事価格、加えた後が工事費です。",
      "イ": "現場の運営費は現場管理費、本社などの運営費は一般管理費等です。",
      "ウ": "個別工種専用の足場などの直接仮設や下請経費はその工種の施工に必要で直接工事費に含む。",
      "エ": "現場事務所は工事全体で利用するので共通仮設です。",
      "オ": "同じ工事種目の複数科目で使う足場などは直接仮設に分類します。"
    },
    "explanationCoverage": "full",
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
    "explanation": "契約時に「何を造るか」を定める設計図書と、施工段階で「どう納めるか」を示す施工図を区別します。施工図は受注後に施工者が取付け位置や部材の取り合いを具体化する図で、設問の約款の設計図書には含まれません。",
    "choiceExplanations": {
      "ア": "仕様書は材料や品質など契約上の要求を示す。",
      "イ": "設計図は完成させるものの位置や形状、寸法を示します。",
      "ウ": "施工図は受注者が設計図書に基づいて納まりを具体化する図で、設問の約款の設計図書には含まれません。",
      "エ": "現場説明書は敷地条件など設計図や仕様書を補う条件を示します。",
      "オ": "質問回答書は設計図書の疑義に対する回答で契約条件を明確にします。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=22",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅳ（施工）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  }
];
