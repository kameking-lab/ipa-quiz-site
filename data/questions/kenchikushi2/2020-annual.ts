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
    "explanation": "図1と図2とも荷重の合力は同じで、荷重配置は支間中央について対称です。最大せん断力に相当する支点反力の大きさは両図で等しくなります。",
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
    "explanation": "モーメント図の傾きとせん断力の関係を使い、部材端の力から外力の釣合いを求めます。",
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
    "explanation": "支点反力を求めてから各節点の水平・鉛直方向の力を釣り合わせます。部材Aの軸力が引張側に出るか圧縮側に出るかを確認します。",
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
    "explanation": "全選択肢の材端条件は等しいため、有効座屈長さに掛かる係数は共通です。断面二次モーメント I を l² で割った値を比較します。",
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
    "explanation": "地震層せん断力係数は高さ方向の分布係数 Ai を含みます。上階になるほど係数が小さくなるという記述が適切ではありません。",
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
    "explanation": "風圧力は速度圧に外圧係数と内圧係数の差を掛けて求めます。A点では 1,000×(0.8 − (−0.2)) = 1,000 N/m² です。",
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
    "explanation": "この試験で問う区分では、密実な砂質地盤の長期許容応力度は粘土質地盤より大きくなります。",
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
    "explanation": "根太の端を壁際で受ける部材の方向と、根太を受ける大引の方向を図に描くと選択肢の組合せを確認できます。",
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
    "explanation": "一か所に弱点が集中しないよう、並行する部材の継手の位置をずらします。",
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
    "explanation": "ボルトの引張耐力を確認するには軸部と接合部の抵抗を見ます。軸方向の長さだけから引張耐力が増すとは判断できません。",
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
    "explanation": "耐力壁端部の縦筋は、壁一般部の縦筋と区別して径の要件を確認します。",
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
    "explanation": "曲げを受ける鉄筋コンクリート断面の一般的な算定では、引張側は鉄筋に負担させます。",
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
    "explanation": "太径の異形鉄筋には重ね継手の適用条件があるため、D35に適用した選択肢の可否を確認します。",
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
    "explanation": "H形鋼の梁では、主にフランジが曲げを、ウェブがせん断を負担します。",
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
    "explanation": "高力ボルトの孔の中心間隔には、軸径に対する最小間隔の規定があり、軸径の2倍では不足します。",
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
    "explanation": "質量と水平剛性を使う単自由度の近似では、周期は質量を剛性で割った値の平方根に比例します。",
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
    "explanation": "柱や梁につながる袖壁や腰壁は、架構の剛性や剛心の位置に影響し得ます。偏心率の算定ではその影響を確認します。",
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
    "explanation": "年輪方向と半径方向の収縮率の差から板目材の反りを考えます。乾燥した板目材は木表側が凹になります。",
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
    "explanation": "圧縮・引張・曲げの強度を区別します。この比較で最も小さいのは引張強度です。",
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
    "explanation": "同じスランプでの単位水量を抑えるには、実積率が大きく空隙の少ない粗骨材が有利です。",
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
    "explanation": "SM490Aの490は引張強さの区分に関係する数字です。降伏点の下限値は板厚に応じて確認します。",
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
    "explanation": "熱線吸収板ガラスは熱線を吸収します。膜による反射で日射熱を抑える仕組みは熱線反射ガラスの説明です。",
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
    "explanation": "パーティクルボードは木材の小片を成形した板材です。壁や床の下地用途と、耐火性の評価は別に確認します。",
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
    "explanation": "危険物貯蔵所の設置許可は施設の区分に応じた許可権者を確認する必要があり、消防署長と一律に結び付ける組合せが適切ではありません。",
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
    "explanation": "軒の高さが基準に達する木造建築物の構造部材の組立ては、木造建築物の組立て等作業主任者の選任対象です。",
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
    "explanation": "建設工事に伴って発生する紙くずは、問題の条件では産業廃棄物として扱います。",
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
    "explanation": "枠組足場の壁つなぎについては水平方向と垂直方向それぞれの上限を確認します。選択肢の水平方向9 mは上限を超えています。",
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
    "explanation": "型枠の存置期間はセメントの種類や存置中の平均気温を踏まえて判断します。設問の条件では3日では不足します。",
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
    "explanation": "ベーン試験は、主として軟らかい粘性土のせん断強さを調べる試験です。",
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
    "explanation": "打継ぎ面からレイタンス等を除いた後は、面を湿潤に保って打ち継ぎます。",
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
    "explanation": "練混ぜから打込み終了までの管理時間は、外気温が高い場合に短くします。設問の28℃で120分を一律に採用した点を確認します。",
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
    "explanation": "片持ちスラブ下の支保工は、施工中の荷重に加えて、取り外しに必要なコンクリートの圧縮強度を確認します。",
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
    "explanation": "隣り合う主筋のガス圧接継手をずらす距離は、一般的な継手位置のずらしと区別して確認します。",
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
    "explanation": "ターンバックル付き筋かいは構造部材です。建入れ直しに使う仮設の調整手段と区別します。",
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
    "explanation": "隅肉溶接の有効長さから実際の溶接長さを求めるときは、始端と終端の両方に余長を見込みます。",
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
    "explanation": "隅角部で積みの基準を取り、中央に向かって水平に積み進めます。",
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
    "explanation": "折曲げ金物の用途は具体的な取り付け位置と部材の接合方法から確認します。小屋組の隅角の補強との組合せが不適当です。",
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
    "explanation": "大引の継手の支点からの持出し寸法と仕口の形状を分けて確認します。そぎ継ぎとした選択肢が不適当です。",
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
    "explanation": "加硫ゴム系の防水シートには、平場一般部で継ぎ目を確保するための重ね幅が必要です。設問の40 mmでは不足します。",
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
    "explanation": "密着張りでは、張付けモルタルを下地になじませるこて圧を掛けて塗り付けます。",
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
    "explanation": "吹付け塗りでは各行の吹付け幅を一部重ね、膜厚を均一にします。",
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
    "explanation": "通気性のない壁紙を張る場合は接着材の水分が抜けにくくなるため、ボード直張り後の乾燥期間を長めに確保します。",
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
    "explanation": "給水管と排水管を平行に埋設するときは、上下関係と水平離隔の両方を確認します。設問の水平離隔300 mmでは不足します。",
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
    "explanation": "モルタル面を露出させる全面撤去後は、下地に適合する塗装仕様を選びます。設問の合成樹脂調合ペイントを直接使う記述が適切ではありません。",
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
    "explanation": "五角形の内角の理論値は (5 − 2)×180° = 540° です。実測した5つの内角の和は539°59′24″なので、理論値との差の大きさは36″です。",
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
    "explanation": "直接工事費は、直接仮設や対象工事に直接関わる下請経費を含めて積み上げます。",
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
    "explanation": "平成29年7月改正の約款が設計図書として挙げる書類を確認します。工事の具体的な納まりを示す施工図は公式正答の選択肢です。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gakka3_4.pdf#page=22",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2020-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人建築技術教育普及センター「2020年 二級建築士試験 学科Ⅳ（施工）」問題・正答肢。",
    "license": "JAEIC-owner-approved-staging",
    "lawReferenceDate": "2020-01-01"
  }
];
