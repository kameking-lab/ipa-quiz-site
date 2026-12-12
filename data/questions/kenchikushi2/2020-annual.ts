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
      "ア": "Aは合いますが、Bの欠損を引き過ぎています。",
      "イ": "両断面とも各長方形の図心がX軸上にあり、bh³/12を直接加減できます。",
      "ウ": "Bの欠損は片側だけでなく左右とも差し引きます。",
      "エ": "Aは縦材だけで約333 cm⁴。中央の薄い横材を加えても577には届きません。",
      "オ": "Aは横材の高さを三乗し、Bは欠損の高さを三乗すると、両方の値が変わります。"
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
      "ア": "曲げ応力度はM/Zで、係数は6÷2＝3です。",
      "イ": "断面係数で二乗するのは幅でなく高さです。",
      "ウ": "合力の腕を全長とすると正解の倍になります。",
      "エ": "荷重の腕と断面の向きの両方が違います。",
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
    "explanation": "図1と図2とも荷重の合力は同じで、荷重配置は支間中央について対称です。最大せん断力に相当する支点反力の大きさは両図で等しくなります。反力は合力と重心、曲げは荷重の広がりで見分けます。",
    "choiceExplanations": {
      "ア": "どちらも合力は中央の12 kNで、左右に等分されます。",
      "イ": "中央の曲げは集中時の6×3＝18 kN·mから、分布時は左半分の荷重の寄与を引いて9 kN·mになります。",
      "ウ": "荷重が支点側にも分散し、中央のたわみは減ります。",
      "エ": "鉛直荷重だけなので水平反力も軸力もゼロです。",
      "オ": "支点直内側ではどちらも6 kNです。中央に向かう変化は違っても最大値は同じです。"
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
    "explanation": "曲げモーメント図の傾きはせん断力、傾きの跳びは集中荷重です。梁は引張側が上下で入れ替わるので、BE間の傾きの大きさは(4P＋2P)/2＝3P、EC間は(2P＋2P)/2＝2Pです。Eではせん断力の向きが反転するので差の大きさは5Pです。CF間では2 mで2P変化するので水平力はPです。",
    "choiceExplanations": {
      "ア": "3PはEの左側のせん断力だけです。",
      "イ": "Eの両側の傾きの差も、CF間の傾きも不足します。",
      "ウ": "水平力は合いますが、Eでは逆向きのせん断力の大きさを足します。",
      "エ": "Fより下は曲げがゼロなので、柱全長で割ると水平力を過小評価します。",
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
    "explanation": "「反力を出してから切る」が近道です。左支点まわりの釣合いから右反力は3×3/9＝1 kN。Aと上下の水平材を切り、右側の鉛直力を見ます。鉛直成分は下向きに1 kNで、部材Aは圧縮です。斜辺と高さの比を掛けると−√2 kNになります。",
    "choiceExplanations": {
      "ア": "荷重全体をAの鉛直成分にすると過大です。",
      "イ": "右側を下に押す力が必要なので圧縮です。斜材の水平距離と高さが等しく、軸力は−√2 kNです。",
      "ウ": "水平材だけでは右反力を打ち消せません。",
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
    "explanation": "全選択肢の材端条件は等しいため、有効座屈長さに掛かる係数は共通です。断面二次モーメント I を l² で割った値を比較します。オイラーの式はP＝π²EI/(2l)²。長さは二乗で効くので、Iだけで順位を決めないのがコツです。共通因子を除いたI/l²は最短の柱で最大になります。",
    "choiceExplanations": {
      "ア": "共通の10⁻⁵を省くと2/2²＝0.50で最大です。",
      "イ": "3/2.5²＝0.48で、最短の柱にわずかに及びません。",
      "ウ": "4/3²は約0.44で、Iが倍になっても長さの二乗の増加が上回ります。",
      "エ": "5/3.5²は約0.41にとどまります。",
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
    "explanation": "「係数」と「力」を区別します。Ci＝Z・Rt・Ai・C₀に、その階が支える重量を掛けたものが層せん断力です。上階ほど一般に係数は大きくなりますが、支える重量は減るため、力まで大きくなるとは限りません。",
    "choiceExplanations": {
      "ア": "指定された軟弱区域の木造では、揺れの増幅を見込んで標準せん断力係数を大きくします。",
      "イ": "岩盤や硬質砂れき層は硬い側の第一種地盤に当たります。",
      "ウ": "上階ほど上に載る重量の割合が減り、一般にAiは増すので、Ciの大小が逆です。",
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
    "explanation": "風圧力は速度圧に外圧係数と内圧係数の差を掛けて求めます。A点では 1,000×(0.8 − (−0.2)) = 1,000 N/m² です。「外から内を引く」と覚え、内圧の負号ごと括弧に入れます。",
    "choiceExplanations": {
      "ア": "内圧だけの大きさで、外圧が抜けています。",
      "イ": "負の内圧係数をそのまま足した値です。",
      "ウ": "風上面の外圧だけを計算しています。",
      "エ": "外から押す作用と内側の負圧が同じ向きに働き、正味の係数は1です。",
      "オ": "正味の係数にさらに内圧分を加えると二重計上です。"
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
    "explanation": "「岩盤、密実な砂、粘土」の順に、表の地盤区分を思い出します。",
    "choiceExplanations": {
      "ア": "密実な砂と粘土の順が逆です。砂は締まり具合まで読み取ります。",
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
    "explanation": "「際根太も根太の仲間」と覚えます。床の端で他の根太と平行に走る部材です。壁際で根太の木口を受ける横材には、根太掛けという別の名前があります。",
    "choiceExplanations": {
      "ア": "真束は洋小屋の中央に立つ縦材です。",
      "イ": "長押は鴨居の上に水平に回す化粧材です。",
      "ウ": "面戸板は垂木間の開口を板でふさぎます。",
      "エ": "転び止めは傾斜した合掌上で母屋の回転やずれを抑えます。",
      "オ": "大引と平行に根太の端を支えるのは根太掛けです。際根太とは向きが違います。"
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
    "explanation": "継手を横一線に並べたとき、どこで折れやすくなるかを想像します。床全体で荷重を支えるため、隣り合う材の継手は互いにずらします。",
    "choiceExplanations": {
      "ア": "同じ加速度なら重い建物ほど地震力が増し、必要壁量も増えます。",
      "イ": "出題時の風圧に対する計算では、平家と上階とで見付面積に掛ける係数は共通です。",
      "ウ": "断面が欠ける継手をそろえると、同じ位置で複数の材が弱くなります。",
      "エ": "広い床で水平力を壁に渡すには、床材と枠組材の接合を強めます。",
      "オ": "上下の壁がずれると力が直接下りないため、床を介した伝達経路を確保します。"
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
    "explanation": "ボルトは「軸が切れるか、座金が木にめり込むか」で考えます。どちらの限界も、軸の長さを増すだけでは高くなりません。",
    "choiceExplanations": {
      "ア": "上木を基礎に緊結すれば継手が上に外れるのを抑えられます。",
      "イ": "長くしても軸断面積や座金の支圧面積は増えません。",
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
    "explanation": "建築基準法施行令第62条の4第4項では、端部・隅角部の縦筋は径12 mm以上です。「端と角は太く」と覚えます。端部に一般部と同じ細い鉄筋を選んだ点が誤りです。",
    "choiceExplanations": {
      "ア": "端部にD10では必要な径に届きません。",
      "イ": "空洞部内での継手の制限には、溶接接合の場合の例外があります。",
      "ウ": "端や角を場所打ちで一体化し、力の集中する部分を補強できます。",
      "エ": "臥梁は壁頂部をつなぎ、各壁に水平力を伝えます。",
      "オ": "開口に挟まれた壁では、高さに対する割合と長さの下限を両方満たしています。"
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
    "explanation": "「圧縮はコンクリート、引張は鉄筋」が曲げ計算の基本です。ひび割れた後も力の釣合いが成り立つよう、鉄筋の引張力とコンクリートの圧縮力で曲げに抵抗させます。",
    "choiceExplanations": {
      "ア": "主筋量の下限を柱全断面に対する割合で確保しています。",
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
    "explanation": "重ね継手は「鉄筋からコンクリートへ、さらに隣の鉄筋へ」と付着で力を渡します。D35のような太径筋では、圧接や機械式継手などを検討します。",
    "choiceExplanations": {
      "ア": "応力の小さい位置なら継手が伝える力を抑えられます。",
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
    "explanation": "H形断面を横から見て「上下で曲げ、間でせん断」と覚えます。曲げに対しては上下の間隔が広いほど、同じ力で大きなモーメントを負担できます。",
    "choiceExplanations": {
      "ア": "十分な深さを取ると、埋込み部の上下の支圧で曲げに抵抗できます。",
      "イ": "孔の部分は引張力を伝えないので有効断面から除きます。",
      "ウ": "構面内では腹材につながる節点が横移動を拘束します。",
      "エ": "通常の横座屈は強軸曲げで圧縮フランジが横に逃げる現象です。",
      "オ": "中立軸から離れたフランジの引張・圧縮で曲げに抵抗します。役割が逆です。"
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
    "explanation": "建築基準法施行令第68条は中心距離を径の2.5倍以上と定めます。孔の縁から測るあきとは区別します。設問の最小間隔では、径の半分だけ足りません。",
    "choiceExplanations": {
      "ア": "片面の未溶着部が引張で開くと、ルートに応力が集中します。",
      "イ": "各溶接の許容耐力に応じて力を割り振れます。",
      "ウ": "複数列で力を伝え、重ね部分の回転を抑えます。",
      "エ": "径の2倍では孔の間に残る鋼材の幅が不足します。",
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
    "explanation": "T＝2π√(m/k)で、質量mは分子、水平剛性kは分母です。「重く柔らかいほどゆっくり」と覚えます。同じばねに軽いおもりを付けると、往復にかかる時間は短くなります。",
    "choiceExplanations": {
      "ア": "剛性一定なら軽くするほど周期は短くなります。",
      "イ": "同規模なら一般に鉄骨造のほうがしなやかで、長周期になります。",
      "ウ": "ひび割れで有効剛性が低下すると周期が延びます。",
      "エ": "スリットで腰壁の拘束が減ると柱が変形しやすくなります。",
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
    "explanation": "「重心は重さ、剛心は硬さ」で位置が決まります。非耐力壁という分類だけで計算から除かず、柱や梁と一緒に変形するかを調べます。",
    "choiceExplanations": {
      "ア": "変形でエネルギーを吸収しにくい構造には十分な強度が必要です。",
      "イ": "相互に力を伝えないよう分離した棟は独立に計算します。",
      "ウ": "層間の水平変位を階高で割り、一次設計時の変形を制限します。",
      "エ": "継手が先に切れると梁端の塑性変形を生かせません。",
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
    "explanation": "木表は樹皮側です。年輪に沿う方向ほど縮むため「木表がくぼむ」と覚えます。木裏は幹の中心に近い側で、乾燥後は凸になります。",
    "choiceExplanations": {
      "ア": "CLTは隣り合う層の繊維方向を直交させます。",
      "イ": "乾燥後に凹となる面を木裏とした点が逆です。",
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
    "explanation": "「押すと強く、引くと割れる」と覚えます。強度を小さい順に並べると、引張、曲げ、圧縮です。",
    "choiceExplanations": {
      "ア": "単位水量を抑えると、乾燥に伴う収縮も小さくなります。",
      "イ": "緻密になると二酸化炭素が内部へ入りにくくなります。",
      "ウ": "同程度の強度なら単位容積質量が大きいほど変形しにくくなります。",
      "エ": "直接引張では断面全体に引張応力が作用し、曲げ強度より低い値になります。",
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
    "explanation": "容器に石を詰め、隙間にペーストを流す様子を思い浮かべます。実積率が大きければ隙間が減り、同じスランプを得るための単位水量を抑えられます。",
    "choiceExplanations": {
      "ア": "球状のフライアッシュ粒子が材料の流動を助けます。",
      "イ": "高炉スラグ微粉末の反応で組織が緻密になり、水や劣化因子が入りにくくなります。",
      "ウ": "初期の膨張で後の収縮による引張応力を軽減します。",
      "エ": "独立した微細な気泡が凍結時の膨張圧を逃がします。",
      "オ": "実積率が小さいほど埋める隙間が増え、同じ流動性を少ない水で得るには不利です。"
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
    "explanation": "応力とひずみの図で、降伏の始まりと最大応力の位置を分けて覚えます。鋼種の記号にある数字を、そのまま降伏点として使うことはできません。",
    "choiceExplanations": {
      "ア": "熱間圧延でできる黒皮は、健全な状態では鋼面を覆って保護します。",
      "イ": "炭素量の増加で一般に硬さと引張強さが増します。",
      "ウ": "青熱脆性を示す温度域で引張強さが一時的に増し、さらに高温では低下します。",
      "エ": "SM490Aの490は引張強さの区分で、降伏点の下限ではありません。",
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
    "explanation": "日射を「ガラスの中で吸うか、表面ではね返すか」で区別します。どちらも室内に入る日射熱を減らしますが、表面の膜を使うという記述が反射型の手掛かりです。",
    "choiceExplanations": {
      "ア": "金網は破片の脱落を抑えますが、ガラス自体を強くするものではありません。",
      "イ": "表面の凹凸で光が散り、向こう側の像がぼやけます。",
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
    "explanation": "板の名前から芯の材料を思い出します。木片、石こう、鉱物繊維で熱への反応が違います。パーティクルボードの下地材としての使いやすさと、火災時の性能は別に判断します。",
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
      "オ": "Gは延長後もFの終了に間に合います。"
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
    "explanation": "「道路の構造は管理者、交通は警察」と整理し、危険物は消防法第11条の許可権者を確認します。「消防」という名前だけで、消防署長を設置許可の相手に選ばないようにします。",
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
    "explanation": "労働安全衛生法施行令第6条では、木造は「軒」、掘削は「掘削面」を測ります。「以上」は境界値も含みます。設問では、木造だけがちょうど選任の境界に達しています。",
    "choiceExplanations": {
      "ア": "軒高5 mちょうどで木造の構造部材の組立てに該当します。",
      "イ": "金属製の骨組みは高さ5 m以上が対象で、4.5 mでは届きません。",
      "ウ": "通常の枠組足場で高さ5 m未満です。つり足場や張出し足場とは扱いが異なります。",
      "エ": "コンクリート工作物の解体も高さ5 m以上が対象です。",
      "オ": "地山の掘削は掘削面の高さ2 m以上が対象で、1.8 mは未満です。"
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
    "explanation": "廃棄物処理法施行令第2条では、紙くずは「どの業種の何の作業で出たか」で分類します。同じ紙でも、この現場では新築工事に伴って生じたことが決め手です。",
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
    "explanation": "労働安全衛生規則第570条の表では、設問の枠組足場は垂直9 m、水平8 m以内です。「横のほうが短い」と覚えます。縦と横の値を入れ替えても、両方の条件を満たしたことにはなりません。",
    "choiceExplanations": {
      "ア": "最上層と途中に水平材を入れて足場の変形を抑えます。",
      "イ": "交差筋かいの下の開口を下桟で狭めています。",
      "ウ": "妻面は手摺と中桟で上下の開口からの墜落を防ぎます。",
      "エ": "床材間の隙間を小さくして足の踏み外しなどを防ぎます。",
      "オ": "垂直方向は範囲内ですが、水平方向が上限を1 m超えます。"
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
    "explanation": "「寒いほど硬化は遅い」と覚え、型枠を外す日はセメントの種類と養生温度を組み合わせて判断します。早強セメントと普通セメントの強度発現の違いにも注意します。",
    "choiceExplanations": {
      "ア": "立上り高さを確保し、土台を地面の湿気や雨はねから離しています。",
      "イ": "布基礎の底盤に設問の径と間隔で主筋を配し、地反力による曲げに備えています。",
      "ウ": "突き固めた地面を全面的に覆い、水蒸気の上昇を抑えています。",
      "エ": "ねこ土台では外周に連続する隙間の有効換気面積で評価します。",
      "オ": "普通ポルトランドセメントで設問の気温が続くと、日数だけで3日後に外せる条件を満たしません。"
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
    "explanation": "「羽根を回して粘土を切る」と試験の動作を思い出します。水が抜けにくく、羽根の周囲にせん断面を作れる土に適しています。",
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
    "explanation": "打継ぎ面は「弱い層は除く、水分は保つ」と覚えます。表面にたまった余分な水は除きます。",
    "choiceExplanations": {
      "ア": "下層まで振動を伝えて層を一体化し、ゆっくり抜いて穴を残さない方法です。",
      "イ": "大きな曲げを受ける片持ち部の根元に弱い境界を作らずに済みます。",
      "ウ": "乾いた面は新しいコンクリートから水を奪い、打継ぎ部の付着を損ないます。",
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
    "explanation": "高温時は凝結が速まります。時計は荷卸し時にリセットせず、練混ぜから数えます。運搬、待機、圧送にかかる時間を含めて、打込みを終えられるように計画します。",
    "choiceExplanations": {
      "ア": "排出前の高速かくはんで運搬中の材料の偏りを減らします。",
      "イ": "指定値との差が空気量の許容範囲の上限に収まっています。",
      "ウ": "指定スランプとの差は2 cmで、この指定値に対する許容範囲内です。",
      "エ": "配管を潤滑したモルタルは本体の調合と異なるため除きます。",
      "オ": "28℃では通常より早く流動性を失うため、特別な対策なしに120分まで認めるのは不適当です。"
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
    "explanation": "「せき板は形を保ち、支保工は重さを支える」と分けます。片持ち部は支保工を外すと自重による曲げを根元で負担します。途中で別の支点に荷重を移せないため、早期取外しの判断は特に慎重に行います。",
    "choiceExplanations": {
      "ア": "コーンを使うと打放し面のセパレーター跡を整えられます。",
      "イ": "型枠用の規格に適合していれば、国産針葉樹の合板も使えます。",
      "ウ": "柱の底に落ちた木片やごみを打込み前に取り出せます。",
      "エ": "設問の圧縮強度では片持ち部の取外し条件を満たさず、施工荷重の検討だけでは補えません。",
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
    "explanation": "継手の検査では「位置のずれ」と「圧接部の形」を分けて見ます。隣り合う主筋では圧接部が一か所に集まらないよう、設問より大きく位置をずらします。",
    "choiceExplanations": {
      "ア": "隣接する柱主筋のガス圧接部は、設問のずらし量では近すぎて同じ断面付近に集中します。",
      "イ": "ごく薄く密着した赤錆は、浮き錆のように付着を妨げません。",
      "ウ": "折れ曲がりは再加熱して修正し、改めて合否を確認します。",
      "エ": "異径の圧接では細い側を基準にふくらみの径を評価します。",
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
    "explanation": "建入れ直しは仮設材、完成後の水平力は本設材と役割を分けます。柱の傾きは建方用のワイヤロープなどで調整します。",
    "choiceExplanations": {
      "ア": "本設の筋かいを引いて柱を直すと、設計で見込まない初期応力が残ります。",
      "イ": "溶接前の柱を確実に保持するため、エレクションピースの仮ボルトは全数を締めます。",
      "ウ": "通常の高力ボルト継手では、所定の割合と最低本数をともに確保しています。",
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
    "explanation": "溶接の始まりと終わりに印を付け、有効な区間がその内側にあると考えます。必要な有効長さから実際の長さを求めるときは、始端と終端の余長を加えます。",
    "choiceExplanations": {
      "ア": "固着していて溶接を妨げない黒皮は、浮いた錆や油と区別します。",
      "イ": "両端では必要な断面が得にくく、隅肉サイズの半分だけを足しても余長が不足します。",
      "ウ": "板厚に応じた余盛りで、過大な盛上がりを避けています。",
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
    "explanation": "「角を決め、水糸を張り、間を埋める」と施工順に覚えます。隅角部を先に積めば、両端を結ぶ水糸に沿って中央部の高さをそろえられます。",
    "choiceExplanations": {
      "ア": "縦筋の上を押さえて、後でブロックの空洞に通る位置を保ちます。",
      "イ": "直交する壁の横筋をつないで交差部で力を伝えます。",
      "ウ": "中央から始めると、両端の高さや壁の通りを基準にできません。",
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
    "explanation": "小屋組の隅を平面図で描き、斜めに渡す「火打ち」を思い出します。直角のまま保ちたい隅に対角材を入れると、三角形ができて変形しにくくなります。",
    "choiceExplanations": {
      "ア": "かど金物は柱と横架材をつなぎ、柱の引抜きに抵抗します。",
      "イ": "短ざく金物は上下の柱にまたがって引張力を伝えます。",
      "ウ": "かね折り金物は直角に交わる通し柱と胴差を緊結します。",
      "エ": "折曲げ金物は土台と大引の接合などに使います。小屋組の隅の補強には火打ち金物が対応します。",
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
    "explanation": "大引は床荷重を束に渡す部材です。「どこで継ぐか」と「どんな形で継ぐか」を別々に見ます。この設問では、持出し寸法よりも、荷重を受ける面を確保できる継手の形が決め手です。",
    "choiceExplanations": {
      "ア": "外気に通じる小屋裏は天井断熱の場合、断熱区画の外になります。",
      "イ": "梁の背を上にすれば、荷重による下向きのたわみに備えられます。",
      "ウ": "束から持ち出して継ぐ場合は腰掛けあり継ぎなどとし、そぎ継ぎは用いません。",
      "エ": "設問の長さは、やむを得ず桁に短材を使う場合の下限を満たします。",
      "オ": "上端がそろうため面材を根太と横架材で直接支え、緊結できます。"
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
    "explanation": "シートの継ぎ目は面で接着し、動く目地では底を離す、と使い分けます。加硫ゴム系シートは幅方向と長手方向の両方で、設問より広い重ねが必要です。",
    "choiceExplanations": {
      "ア": "全厚を分ける目地なら保護コンクリートの伸縮を吸収できます。",
      "イ": "加硫ゴム系では設問の重ね幅では接合面積が不足し、継ぎ目が弱点になります。",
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
    "explanation": "密着張りは「こてで下地に、振動でタイルに」と二つの界面を意識します。張付け時の振動だけでは、下地への塗付け時に必要な圧力を代替できません。",
    "choiceExplanations": {
      "ア": "使い切れる分だけ練ると、凝結の進んだ材料の使用を防げます。",
      "イ": "通風を止めると表面だけが急に乾いて波打つのを防げます。",
      "ウ": "下地が動く位置に仕上げの目地を合わせ、タイルの割れを防ぎます。",
      "エ": "こて圧をかけないと下地の凹凸にモルタルが入り込まず、付着が不十分になります。",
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
    "explanation": "吹付けの帯は端ほど薄くなります。「ガンは直角、帯は重ねる」と覚えます。薄い部分を次の行で補うと、塗膜の厚さが均一になります。",
    "choiceExplanations": {
      "ア": "直角に保つ点は正しくても、重ねないと境目に薄い筋が残ります。",
      "イ": "空気圧を口径に合わせ、粗い液滴による表面の凹凸を防ぎます。",
      "ウ": "設問の屋内木部では耐水形のパテで下塗り後の凹みを埋められます。",
      "エ": "研磨しやすい中塗りで透明な上塗りの下地を平滑にします。",
      "オ": "設問の非水分散形塗料では、同じ塗料を下塗りにも使用できます。"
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
      "オ": "コンクリート壁下地へのせっこうボードの直張りにおいて、せっこうボード表面への仕上材が通気性のない壁紙であったので、直張り用接着剤の乾燥期間を14 日間とした。"
    },
    "answer": "オ",
    "officialAnswerNumber": "5",
    "explanation": "仕上げで水分の出口をふさぐほど、先にしっかり乾かす必要があります。ボードを張った日と、その上に壁紙を張れる日を分けて工程を組みます。",
    "choiceExplanations": {
      "ア": "躯体に埋め込んだ金物を介して建具のアンカーを固定できます。",
      "イ": "雨水のたまりやすい下辺と縦辺下部で網の錆による割れを防ぎます。",
      "ウ": "下枠の溝に入った水を水抜き孔から外へ逃がします。",
      "エ": "熱で溶接棒とシート端部を一体化し、目地を閉じます。",
      "オ": "通気性のない壁紙では接着剤の水分が残りやすく、設問の乾燥期間では不足します。"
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
    "explanation": "給排水の並行埋設は「給水を上に、横にも離す」と覚えます。上下関係だけで判断すると、漏水時の汚染を防ぐための離隔を見落とします。",
    "choiceExplanations": {
      "ア": "LPガスは空気より重く、漏れると床付近にたまります。",
      "イ": "打込み時に外箱が動かないよう型枠に固定します。",
      "ウ": "ますの底で土砂を沈殿させ、流出管の詰まりを防ぎます。",
      "エ": "上下関係は正しくても、排水漏れによる給水汚染を避けるには水平間隔が不足します。",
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
    "explanation": "塗膜を全面撤去したら、露出した下地の性質から塗料を選び直します。モルタル面では、下地のアルカリに耐えられる塗装系を選びます。",
    "choiceExplanations": {
      "ア": "タイル面を垂直に引き、剝がれるときの力から接着強度を求めます。",
      "イ": "アルカリ性のモルタル面に一般の合成樹脂調合ペイントを直接塗ると、塗膜が劣化するおそれがあります。",
      "ウ": "硬化を待てば、器具を外したときの樹脂の流出を防げます。",
      "エ": "目荒らしで既存面に凹凸を作り、補強部との一体性を高めます。",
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
    "explanation": "五角形の内角の理論値は (5 − 2)×180° = 540° です。実測した5つの内角の和は539°59′24″なので、理論値との差の大きさは36″です。度・分・秒を別々に足し、60ごとに繰り上げます。最後に540°00′00″を539°59′60″と書き直すのがコツです。",
    "choiceExplanations": {
      "ア": "6″なら実測の秒は54″のはずです。",
      "イ": "16″なら実測の秒は44″となり、合計と合いません。",
      "ウ": "26″なら実測の秒は34″ですが、秒の和144″の余りは24″です。",
      "エ": "理論値より実測が60″−24″＝36″小さいので、誤差の大きさは36″です。",
      "オ": "46″は14″を引いた場合の値で、実測の秒と異なります。"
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
    "explanation": "「現場全体で使うか、工事種目に結び付くか」で仮設費を分けます。直接工事費には、仕上がって目に見える材料や手間のほか、その施工に必要な仮設も入ります。",
    "choiceExplanations": {
      "ア": "税を加える前が工事価格、加えた後が工事費です。",
      "イ": "現場の運営費は現場管理費、本社などの運営費は一般管理費等です。",
      "ウ": "直接仮設も、下請の施工に必要な経費も、該当工事の費用に含めます。",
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
    "explanation": "契約時に「何を造るか」を定める書類と、施工段階で「どう納めるか」を示す図を分けます。施工図は契約で示された内容を現場で実現するために作成する側の資料です。",
    "choiceExplanations": {
      "ア": "仕様書は材料や品質、施工方法などの要求を文章で定めます。",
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
