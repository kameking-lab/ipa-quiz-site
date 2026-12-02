import type { Question } from "@/lib/questions/types";

export const DENKEN3_2016_DENRYOKU_QUESTIONS: Question[] = [
  {
    "id": "denken3-2016-annual-power-q01",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2016,
    "season": "annual",
    "qNumber": 1,
    "type": "multiple-choice",
    "category": "発電",
    "topicTags": [
      "揚水発電所の出力・入力・総合効率"
    ],
    "difficulty": 3,
    "question": "揚水発電所の出力・入力・総合効率",
    "choices": {
      "ア": "原本の選択肢 (1)",
      "イ": "原本の選択肢 (2)",
      "ウ": "原本の選択肢 (3)",
      "エ": "原本の選択肢 (4)",
      "オ": "原本の選択肢 (5)"
    },
    "answer": "オ",
    "explanation": "発電時は通水の損失だけ落差が減って400×0.97＝388 mです。水の動力に効率を掛けると9.8×60×388×0.87≒198,500 kWになります。揚水時は損失を補うため412 m分を持ち上げ、電気入力は9.8×50×412÷0.85≒237,500 kWです。同じ量の水を戻す時間は8×60÷50＝9.6時間です。発電電力量を揚水電力量で割ると198,500×8÷(237,500×9.6)≒69.6 %です。すべて合う⑤です。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_q02.pdf#page=4",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2016年度 第三種電気主任技術者試験 一次・電力。",
    "license": "ECEE-educational-reuse",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2016-annual-denryoku/p04.webp",
      "/questions/denken3/2016-annual-denryoku/p05.webp"
    ],
    "imageAltTexts": [
      "2016年度 問1 揚水発電所の出力・入力・総合効率の本文・図表・選択肢（公式PDF 4ページ）",
      "2016年度 問1 揚水発電所の出力・入力・総合効率の本文・図表・選択肢（公式PDF 5ページ）"
    ],
    "fiscalYear": 2016,
    "examDate": "2016-09-04",
    "subject": "power",
    "officialAnswerNumber": "5",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denken3-2016-annual-power-q02",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2016,
    "season": "annual",
    "qNumber": 2,
    "type": "multiple-choice",
    "category": "発電",
    "topicTags": [
      "水車発電機とタービン発電機"
    ],
    "difficulty": 3,
    "question": "水車発電機とタービン発電機",
    "choices": {
      "ア": "原本の選択肢 (1)",
      "イ": "原本の選択肢 (2)",
      "ウ": "原本の選択肢 (3)",
      "エ": "原本の選択肢 (4)",
      "オ": "原本の選択肢 (5)"
    },
    "answer": "ア",
    "explanation": "回転が遅い水車発電機は、同じ周波数を出すため多くの磁極が必要で、磁極が突き出した突極機を使います。高速のタービン発電機は遠心力に耐えるよう、細長い円筒機にします。水車発電機に多い鉄機械は、鉄心の量が多くて大きく重い一方、短絡比が大きく同期インピーダンスが小さいものです。電圧を保ちやすく、安定度や線路の充電容量を大きく取れるので、組合せは①です。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_q02.pdf#page=6",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2016年度 第三種電気主任技術者試験 一次・電力。",
    "license": "ECEE-educational-reuse",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2016-annual-denryoku/p06.webp",
      "/questions/denken3/2016-annual-denryoku/p07.webp"
    ],
    "imageAltTexts": [
      "2016年度 問2 水車発電機とタービン発電機の本文・図表・選択肢（公式PDF 6ページ）",
      "2016年度 問2 水車発電機とタービン発電機の本文・図表・選択肢（公式PDF 7ページ）"
    ],
    "fiscalYear": 2016,
    "examDate": "2016-09-04",
    "subject": "power",
    "officialAnswerNumber": "1",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denken3-2016-annual-power-q03",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2016,
    "season": "annual",
    "qNumber": 3,
    "type": "multiple-choice",
    "category": "発電",
    "topicTags": [
      "汽力発電用ボイラの付属設備"
    ],
    "difficulty": 3,
    "question": "汽力発電用ボイラの付属設備",
    "choices": {
      "ア": "原本の選択肢 (1)",
      "イ": "原本の選択肢 (2)",
      "ウ": "原本の選択肢 (3)",
      "エ": "原本の選択肢 (4)",
      "オ": "原本の選択肢 (5)"
    },
    "answer": "イ",
    "explanation": "節炭器は、燃焼後の排ガスの熱を使ってボイラに送る水を予熱する装置です。給水を飽和温度以上にするという②は誤りです。①の蒸気ドラムは循環ボイラで蒸気と水を分け、③の空気予熱器は燃焼用空気を温めます。④の通風装置は空気を供給して燃焼ガスを排出し、⑤の安全弁は蒸気圧力が所定値を超えると開いて設備を守ります。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_q02.pdf#page=8",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2016年度 第三種電気主任技術者試験 一次・電力。",
    "license": "ECEE-educational-reuse",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2016-annual-denryoku/p08.webp"
    ],
    "imageAltTexts": [
      "2016年度 問3 汽力発電用ボイラの付属設備の本文・図表・選択肢（公式PDF 8ページ）"
    ],
    "fiscalYear": 2016,
    "examDate": "2016-09-04",
    "subject": "power",
    "officialAnswerNumber": "2",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denken3-2016-annual-power-q04",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2016,
    "season": "annual",
    "qNumber": 4,
    "type": "multiple-choice",
    "category": "発電",
    "topicTags": [
      "原子力発電の核燃料サイクル"
    ],
    "difficulty": 3,
    "question": "原子力発電の核燃料サイクル",
    "choices": {
      "ア": "原本の選択肢 (1)",
      "イ": "原本の選択肢 (2)",
      "ウ": "原本の選択肢 (3)",
      "エ": "原本の選択肢 (4)",
      "オ": "原本の選択肢 (5)"
    },
    "answer": "ア",
    "explanation": "軽水炉の燃料に使うウランは、天然で約0.7 %のウラン235の割合を、通常3〜5 %程度に高めたものです。使用済燃料からウランやプルトニウムを取り出す工程は再処理です。両者の酸化物を混ぜたものはMOX燃料で、イエローケーキはウラン鉱石を処理して得た別の中間原料です。核燃料の消費量より多く新たな核分裂性物質を生むようにした炉は高速増殖炉なので、組合せは①です。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_q02.pdf#page=9",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2016年度 第三種電気主任技術者試験 一次・電力。",
    "license": "ECEE-educational-reuse",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2016-annual-denryoku/p09.webp"
    ],
    "imageAltTexts": [
      "2016年度 問4 原子力発電の核燃料サイクルの本文・図表・選択肢（公式PDF 9ページ）"
    ],
    "fiscalYear": 2016,
    "examDate": "2016-09-04",
    "subject": "power",
    "officialAnswerNumber": "1",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denken3-2016-annual-power-q05",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2016,
    "season": "annual",
    "qNumber": 5,
    "type": "multiple-choice",
    "category": "発電",
    "topicTags": [
      "各種発電方式の特徴"
    ],
    "difficulty": 3,
    "question": "各種の発電に関する記述として，誤っているものを次の（1）～（5）のうちから一つ選べ。",
    "choices": {
      "ア": "燃料電池発電は，水素と酸素との化学反応を利用して直流の電力を発生させる。化学反応で発生する熱は給湯などに利用できる。",
      "イ": "貯水池式発電は水力発電の一種であり，季節的に変動する河川流量を貯水して使用することができる。",
      "ウ": "バイオマス発電は，植物などの有機物から得られる燃料を利用した発電方式である。さとうきびから得られるエタノールや，家畜の糞から得られるメタンガスなどが燃料として用いられている。",
      "エ": "風力発電は，風のエネルギーによって風車で発電機を駆動し発電を行う。風力発電で取り出せる電力は，損失を無視すると，風速の2乗に比例する。",
      "オ": "太陽光発電は，太陽電池によって直流の電力を発生させる。需要地点で発電が可能，発生電力の変動が大きい，などの特徴がある。"
    },
    "answer": "エ",
    "explanation": "風の動力は、1 kgの空気が持つ運動エネルギーと、風車を1秒間に通り抜ける空気の質量を掛けて求めます。風が2倍速ければ前者は4倍、後者は2倍なので、風の動力は8倍になります。風速の3乗に比例するため、2乗とした④が誤りです。①は水素と酸素で直流を作り排熱も使う燃料電池、②は水を蓄えて流量を調整する貯水池式、③は有機物由来の燃料を使うバイオマス、⑤は日射に応じて出力が変わる太陽光の説明です。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_q02.pdf#page=10",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2016年度 第三種電気主任技術者試験 一次・電力。",
    "license": "ECEE-educational-reuse",
    "hasImage": false,
    "fiscalYear": 2016,
    "examDate": "2016-09-04",
    "subject": "power",
    "officialAnswerNumber": "4",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denken3-2016-annual-power-q06",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2016,
    "season": "annual",
    "qNumber": 6,
    "type": "multiple-choice",
    "category": "変電",
    "topicTags": [
      "並列変圧器の負荷分担"
    ],
    "difficulty": 3,
    "question": "一次側定格電圧と二次側定格電圧がそれぞれ等しい変圧器Aと変圧器Bがある。変圧器Aは，定格容量 S_A＝5 000 kV·A，パーセントインピーダンス %Z_A＝9.0 %（自己容量ベース），変圧器Bは，定格容量 S_B＝1 500 kV·A，パーセントインピーダンス %Z_B＝7.5 %（自己容量ベース）である。この変圧器2台を並行運転し，6 000 kV·Aの負荷に供給する場合，過負荷となる変圧器とその変圧器の過負荷運転状態［%］（当該変圧器が負担する負荷の大きさをその定格容量に対する百分率で表した値）の組合せとして，正しいものを次の（1）～（5）のうちから一つ選べ。",
    "choices": {
      "ア": "過負荷となる変圧器 変圧器A　過負荷運転状態［%］ 101.5",
      "イ": "過負荷となる変圧器 変圧器B　過負荷運転状態［%］ 105.9",
      "ウ": "過負荷となる変圧器 変圧器A　過負荷運転状態［%］ 118.2",
      "エ": "過負荷となる変圧器 変圧器B　過負荷運転状態［%］ 137.5",
      "オ": "過負荷となる変圧器 変圧器A　過負荷運転状態［%］ 173.5"
    },
    "answer": "イ",
    "explanation": "並列の二台では、交流の電流を流しにくくするインピーダンスが小さい方が、より多くの負荷を受け持ちます。百分率は各機の定格容量を基準にした値なので、同じ電圧で実際の負荷分担を比較すると、A：B＝(5000÷9.0)：(1500÷7.5)＝25：9です。Bは6000×9÷34≒1588 kV·Aを受け持ち、定格1500 kV·Aの約105.9％で②です。④の137.5％は計算値を超え、Aは約4412 kV·Aで定格5000 kV·Aの約88.2％なので、Aとした①・③・⑤も外れます。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_q02.pdf#page=11",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2016年度 第三種電気主任技術者試験 一次・電力。",
    "license": "ECEE-educational-reuse",
    "hasImage": false,
    "fiscalYear": 2016,
    "examDate": "2016-09-04",
    "subject": "power",
    "officialAnswerNumber": "2",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denken3-2016-annual-power-q07",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2016,
    "season": "annual",
    "qNumber": 7,
    "type": "multiple-choice",
    "category": "変電",
    "topicTags": [
      "電力用遮断器の種類と特性"
    ],
    "difficulty": 3,
    "question": "電力用遮断器の種類と特性",
    "choices": {
      "ア": "原本の選択肢 (1)",
      "イ": "原本の選択肢 (2)",
      "ウ": "原本の選択肢 (3)",
      "エ": "原本の選択肢 (4)",
      "オ": "原本の選択肢 (5)"
    },
    "answer": "オ",
    "explanation": "接点が開いても空気などを通じて電流が流れ続ける放電をアークと呼びます。交流は電流が周期的に0になり、アークを消す機会があります。直流にはその機会が自然にはないため、遮断が容易とする⑤が誤りです。①の遮断器は運転・停止や故障電流の遮断に使います。②のガスによる消弧、③のSF₆ガスの温室効果と回収、④の高電圧系統でのガス遮断器の使用は適切です。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_q02.pdf#page=12",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2016年度 第三種電気主任技術者試験 一次・電力。",
    "license": "ECEE-educational-reuse",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2016-annual-denryoku/p12.webp"
    ],
    "imageAltTexts": [
      "2016年度 問7 電力用遮断器の種類と特性の本文・図表・選択肢（公式PDF 12ページ）"
    ],
    "fiscalYear": 2016,
    "examDate": "2016-09-04",
    "subject": "power",
    "officialAnswerNumber": "5",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denken3-2016-annual-power-q08",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2016,
    "season": "annual",
    "qNumber": 8,
    "type": "multiple-choice",
    "category": "送配電",
    "topicTags": [
      "電力線による通信線の誘導障害"
    ],
    "difficulty": 3,
    "question": "電力線による通信線の誘導障害",
    "choices": {
      "ア": "原本の選択肢 (1)",
      "イ": "原本の選択肢 (2)",
      "ウ": "原本の選択肢 (3)",
      "エ": "原本の選択肢 (4)",
      "オ": "原本の選択肢 (5)"
    },
    "answer": "ア",
    "explanation": "電圧の影響は、近い電線同士がコンデンサのように働く相互のキャパシタンスを介する静電誘導です。電流の影響は、電線を流れる電流の磁界が隣の線に電圧を生む相互インダクタンスを介する電磁誘導です。1線地絡時の誘導電圧は、角周波数2πfと、長さLでの相互インダクタンスML、地絡電流Iの積なので2πfMLIです。この対応を全部満たす①です。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_q02.pdf#page=13",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2016年度 第三種電気主任技術者試験 一次・電力。",
    "license": "ECEE-educational-reuse",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2016-annual-denryoku/p13.webp"
    ],
    "imageAltTexts": [
      "2016年度 問8 電力線による通信線の誘導障害の本文・図表・選択肢（公式PDF 13ページ）"
    ],
    "fiscalYear": 2016,
    "examDate": "2016-09-04",
    "subject": "power",
    "officialAnswerNumber": "1",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denken3-2016-annual-power-q09",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2016,
    "season": "annual",
    "qNumber": 9,
    "type": "multiple-choice",
    "category": "送配電",
    "topicTags": [
      "三相3線式送電線の電圧降下"
    ],
    "difficulty": 3,
    "question": "図のように，こう長5 kmの三相3線式1回線の送電線路がある。この送電線路における送電端線間電圧が22 200 V，受電端線間電圧が22 000 V，負荷力率が85 %（遅れ）であるとき，負荷の有効電力［kW］として，最も近いものを次の（1）～（5）のうちから一つ選べ。\n\nただし，1 km当たりの電線1線の抵抗は0.182 Ω，リアクタンスは0.355 Ωとし，その他の条件はないものとする。なお，本問では，送電端線間電圧と受電端線間電圧との位相角は小さいとして得られる近似式を用いて解答すること。",
    "choices": {
      "ア": "568",
      "イ": "937",
      "ウ": "2 189",
      "エ": "3 277",
      "オ": "5 675"
    },
    "answer": "ウ",
    "explanation": "送電端と受電端の線間電圧の差は22200−22000＝200 Vです。片道5 kmの1線当たりの抵抗は0.182×5＝0.91 Ω、交流で電流を流しにくくするリアクタンスは0.355×5＝1.775 Ωです。遅れ力率cosφ＝0.85よりsinφ≒0.527です。近似式は200≒√3 I(0.91×0.85＋1.775×0.527)なのでI≒67.6 A。負荷が実際に使う有効電力は√3×22000×67.6×0.85÷1000≒2189 kWで③です。線間電圧を使うため√3が入り、抵抗だけで電圧降下を計算すると値が過大になります。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_q02.pdf#page=14",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2016年度 第三種電気主任技術者試験 一次・電力。",
    "license": "ECEE-educational-reuse",
    "hasImage": true,
    "fiscalYear": 2016,
    "examDate": "2016-09-04",
    "subject": "power",
    "officialAnswerNumber": "3",
    "lastUpdated": "2026-11-19",
    "imageUrls": [
      "/questions/denken3/transcribed/2016-annual-power-q09-1.webp"
    ],
    "imageAltTexts": [
      "長さ5 kmの送電線路。送電端22 200 V、受電端22 000 V、受電側の負荷力率は遅れ85 %。"
    ]
  },
  {
    "id": "denken3-2016-annual-power-q10",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2016,
    "season": "annual",
    "qNumber": 10,
    "type": "multiple-choice",
    "category": "送配電",
    "topicTags": [
      "地中送電線の故障点標定"
    ],
    "difficulty": 3,
    "question": "地中送電線路の故障点位置標定に関する記述として，誤っているものを次の（1）～（5）のうちから一つ選べ。",
    "choices": {
      "ア": "マーレーループ法は，並行する健全相と故障相の2本のケーブルにおける一方の導体端部間にマーレーループ装置を接続し，他方の導体端部間を短絡してブリッジ回路を構成することで，ブリッジ回路の平衡条件から故障点を標定する方法である。",
      "イ": "パルスレーダ法は，故障相のケーブルにおける健全部と故障点でのサージインピーダンスの違いを利用して，故障相のケーブルの一端からパルス電圧を入力し，同位置で故障点からの反射パルスが返ってくる時間を測定することで故障点を標定する方法である。",
      "ウ": "静電容量測定法は，ケーブルの静電容量と長さが比例することを利用し，健全相と故障相のケーブルの静電容量をそれぞれ測定することで故障点を標定する方法である。",
      "エ": "測定原理から，マーレーループ法は地絡事故に，静電容量測定法は断線事故に，パルスレーダ法は地絡事故と断線事故の双方に適用可能である。",
      "オ": "各故障点位置標定法での測定回路で得た測定値に加えて，マーレーループ法では単位長さ当たりのケーブルの導体抵抗が，静電容量測定法ではケーブルのこう長が，パルスレーダ法ではケーブル中のパルス電圧の伝搬速度がそれぞれ与えられれば，故障点の位置標定ができる。"
    },
    "answer": "オ",
    "explanation": "マーレーループ法では、健全相と故障相を遠端でつなぎ、地絡点までの抵抗が全体の何割かをブリッジ回路で測ります。抵抗が長さに比例する同じ導体なら、この割合とループ全体の長さから地絡点までの距離が分かります。1 m当たりの導体抵抗だけでは比を距離に直せないので⑤が誤りです。①はこのループの構成です。②のパルスレーダは反射が戻る時間を使い、③の静電容量測定は容量と長さの比例を使います。④のとおり、地絡にはループ法、断線には静電容量測定、両方にはパルスレーダを使えます。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_q02.pdf#page=15",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2016年度 第三種電気主任技術者試験 一次・電力。",
    "license": "ECEE-educational-reuse",
    "hasImage": false,
    "fiscalYear": 2016,
    "examDate": "2016-09-04",
    "subject": "power",
    "officialAnswerNumber": "5",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denken3-2016-annual-power-q11",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2016,
    "season": "annual",
    "qNumber": 11,
    "type": "multiple-choice",
    "category": "送配電",
    "topicTags": [
      "地中配電線路用機器"
    ],
    "difficulty": 3,
    "question": "地中配電線路に用いられる機器の特徴に関する記述 a～e について，誤っているものの組合せを次の（1）～（5）のうちから一つ選べ。\n\na　現在使用されている高圧ケーブルの主体は，架橋ポリエチレンケーブルである。\nb　終端接続材料のがい管は，磁器製のほか，EPゴムやエポキシなど樹脂製のものもある。\nc　直埋変圧器（地中変圧器）は，変圧器孔を地下に設置する必要があり，設置コストが大きい。\nd　地中配電線路に用いられる開閉器では，ガス絶縁方式は採用されない。\ne　高圧需要家への供給用に使用される供給用配電箱には，開閉器のほかに供給用の変圧器がセットで収納されている。",
    "choices": {
      "ア": "a",
      "イ": "b，e",
      "ウ": "c，d",
      "エ": "d，e",
      "オ": "b，c，e"
    },
    "answer": "エ",
    "explanation": "誤りはdとeなので④です。dではガス絶縁を使わないとしていますが、地中配電用の開閉器にもガス絶縁方式があります。eの供給用配電箱は、高圧のまま供給する回路を分岐・開閉するもので、供給用変圧器と一体にする必要はありません。aの架橋ポリエチレンケーブルとbの樹脂製などのがい管は使われ、cの地中変圧器を収める設備には設置費がかかります。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_q02.pdf#page=16",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2016年度 第三種電気主任技術者試験 一次・電力。",
    "license": "ECEE-educational-reuse",
    "hasImage": false,
    "fiscalYear": 2016,
    "examDate": "2016-09-04",
    "subject": "power",
    "officialAnswerNumber": "4",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denken3-2016-annual-power-q12",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2016,
    "season": "annual",
    "qNumber": 12,
    "type": "multiple-choice",
    "category": "送配電",
    "topicTags": [
      "低圧配電系統の構成方式"
    ],
    "difficulty": 3,
    "question": "次の文章は，低圧配電系統の構成に関する記述である。\n放射状方式は，（ア）ごとに低圧幹線を引き出す方式で，構成が簡単で保守が容易なことから我が国では最も多く用いられている。\nバンキング方式は，同一の特別高圧又は高圧幹線に接続されている2台以上の配電用変圧器の二次側を低圧幹線で並列に接続する方式で，低圧幹線の（イ），電力損失を減少でき，需要の増加に対し融通性がある。しかし，低圧側に事故が生じ，1台の変圧器が使用できなくなった場合，他の変圧器が過負荷となりヒューズが次々と切れ広範囲に停電を引き起こす（ウ）という現象を起こす可能性がある。この現象を防止するためには，連系箇所に設ける区分ヒューズの動作時間が変圧器一次側に設けられる高圧カットアウトヒューズの動作時間より（エ）なるよう保護協調をとる必要がある。\n低圧ネットワーク方式は，複数の特別高圧又は高圧幹線から，ネットワーク変圧器及びネットワークプロテクタを通じて低圧幹線に供給する方式である。特別高圧又は高圧幹線側が1回線停電しても，低圧の需要家側に無停電で供給できる信頼度の高い方式であり，大都市中心部で実用化されている。\n\n上記の記述中の空白箇所（ア），（イ），（ウ）及び（エ）に当てはまる組合せとして，正しいものを次の（1）～（5）のうちから一つ選べ。",
    "choices": {
      "ア": "（ア） 配電用変電所　（イ） 電圧降下　（ウ） ブラックアウト　（エ） 長く",
      "イ": "（ア） 配電用変電所　（イ） フェランチ効果　（ウ） ブラックアウト　（エ） 長く",
      "ウ": "（ア） 配電用変圧器　（イ） 電圧降下　（ウ） カスケーディング　（エ） 短く",
      "エ": "（ア） 配電用変圧器　（イ） フェランチ効果　（ウ） カスケーディング　（エ） 長く",
      "オ": "（ア） 配電用変圧器　（イ） フェランチ効果　（ウ） ブラックアウト　（エ） 短く"
    },
    "answer": "ウ",
    "explanation": "放射状方式は配電用変圧器ごとに低圧の幹線を出す方式です。バンキング方式は変圧器の二次側を並列にして電流を分担させ、電圧降下と電力損失を減らします。ただし変圧器が1台止まると別の変圧器へ負荷が移り、次々にヒューズが切れるカスケーディングが起き得ます。連系側の区分ヒューズの動作時間を一次側より短くし、事故区間を先に切り離します。これが③です。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_q02.pdf#page=17",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2016年度 第三種電気主任技術者試験 一次・電力。",
    "license": "ECEE-educational-reuse",
    "hasImage": false,
    "fiscalYear": 2016,
    "examDate": "2016-09-04",
    "subject": "power",
    "officialAnswerNumber": "3",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denken3-2016-annual-power-q13",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2016,
    "season": "annual",
    "qNumber": 13,
    "type": "multiple-choice",
    "category": "送配電",
    "topicTags": [
      "単相2線式線路の負荷電流"
    ],
    "difficulty": 3,
    "question": "図のような単相2線式線路がある。母線F点の線間電圧が107 Vのとき，B点の線間電圧が96 Vになった。B点の負荷電流 I［A］として，最も近いものを次の（1）～（5）のうちから一つ選べ。\n\nただし，使用する電線は全て同じものを用い，電線1条当たりの抵抗は，1 km当たり0.6 Ωとし，抵抗以外は無視できるものとする。また，全ての負荷の力率は100 %とする。",
    "choices": {
      "ア": "29.3",
      "イ": "54.3",
      "ウ": "84.7",
      "エ": "102.7",
      "オ": "121.3"
    },
    "answer": "ア",
    "explanation": "FとBの電圧差107−96＝11 Vは、A経由でもC経由でも同じです。行き帰りの二本を合わせた抵抗は1 km当たり1.2 Ωです。AからBへ流れる電流をxとするとF–Aには負荷分も含む60＋xが流れ、0.06(60＋x)＋0.24x＝11からx≒24.67 A。CからBへ流れる電流をyとすると0.12(80＋y)＋0.18y＝11からy≒4.67 Aです。Bに集まるのは合計の29.3 Aで①です。AとCで先に分かれる60 Aと80 Aは、Bの電流には加えません。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_q02.pdf#page=18",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2016年度 第三種電気主任技術者試験 一次・電力。",
    "license": "ECEE-educational-reuse",
    "hasImage": true,
    "fiscalYear": 2016,
    "examDate": "2016-09-04",
    "subject": "power",
    "officialAnswerNumber": "1",
    "lastUpdated": "2026-11-19",
    "imageUrls": [
      "/questions/denken3/transcribed/2016-annual-power-q13-1.webp"
    ],
    "imageAltTexts": [
      "母線FからAを経てBに至る経路は50 mと200 m、FからCを経てBに至る経路は100 mと150 m。Aで60 A、Cで80 A、BでI Aを消費する。"
    ]
  },
  {
    "id": "denken3-2016-annual-power-q14",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2016,
    "season": "annual",
    "qNumber": 14,
    "type": "multiple-choice",
    "category": "電気材料",
    "topicTags": [
      "送電線導体の材料と構造"
    ],
    "difficulty": 3,
    "question": "送電線路に用いられる導体に関する記述として，誤っているものを次の（1）～（5）のうちから一つ選べ。",
    "choices": {
      "ア": "導体の特性として，一般に導電率は高く引張強さが大きいこと，質量及び線熱膨張率が小さいこと，加工性及び耐食性に優れていることなどが求められる。",
      "イ": "導体には，一般に銅やアルミニウム又はそれらの合金が用いられ，それらの導体の導電率は，温度や不純物成分，加工条件，熱処理条件などによって異なり，標準軟銅の導電率を100 %として比較した百分率で表される。",
      "ウ": "地中ケーブルの銅導体には，一般に軟銅が用いられ，硬銅と比べて引張強さは小さいが，伸びや可とう性に優れ，導電率が高い。",
      "エ": "鋼心アルミより線は，中心に亜鉛めっき鋼より線，その周囲に軟アルミ線をより合わせた電線であり，アルミの軽量かつ高い導電性と，鋼の強い引張強さとをもつ代表的な架空送電線である。",
      "オ": "純アルミニウムは，純銅と比較して導電率が2/3程度，比重が1/3程度であるため，電気抵抗と長さが同じ電線の場合，アルミニウム線の質量は銅線のおよそ半分である。"
    },
    "answer": "エ",
    "explanation": "長い距離を張る鋼心アルミより線では、中心の亜鉛めっき鋼より線が引っ張る力に耐え、外側の硬アルミ線が主に電流を運びます。外側を軟アルミ線とする④が誤りです。①の電気を通しやすく機械的にも強いという要求、②の標準軟銅を100％とする導電率の表し方は正しいです。③の軟銅は硬銅より曲げやすく地中ケーブルに向きます。⑤も正しく、純アルミは同じ抵抗に必要な断面積が銅の約3/2倍で、密度が約1/3なので、質量は3/2×1/3＝約1/2です。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_q02.pdf#page=19",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2016年度 第三種電気主任技術者試験 一次・電力。",
    "license": "ECEE-educational-reuse",
    "hasImage": false,
    "fiscalYear": 2016,
    "examDate": "2016-09-04",
    "subject": "power",
    "officialAnswerNumber": "4",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denken3-2016-annual-power-q15-a",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2016,
    "season": "annual",
    "qNumber": 15,
    "type": "multiple-choice",
    "category": "発電",
    "topicTags": [
      "ランキンサイクルの汽力発電"
    ],
    "difficulty": 3,
    "question": "ランキンサイクルの汽力発電 (a)",
    "choices": {
      "ア": "原本の選択肢 (1)",
      "イ": "原本の選択肢 (2)",
      "ウ": "原本の選択肢 (3)",
      "エ": "原本の選択肢 (4)",
      "オ": "原本の選択肢 (5)"
    },
    "answer": "ウ",
    "explanation": "タービン効率は、蒸気が失うはずのエネルギーに対して、軸から取り出せた仕事の割合です。図のタービンはCからDで、比エンタルピーの差は3,380−2,560＝820 kJ/kgです。蒸気100 t/hは100,000÷3,600≒27.8 kg/sなので、その差に対応する動力は820×27.8≒22.8 MWです。実際の軸出力18 MWをこれで割ると約79.0 %の③です。ボイラへ加える熱のBからCの差とは区別します。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_q02.pdf#page=20",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2016年度 第三種電気主任技術者試験 一次・電力。",
    "license": "ECEE-educational-reuse",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2016-annual-denryoku/p20.webp"
    ],
    "imageAltTexts": [
      "2016年度 問15 ランキンサイクルの汽力発電の本文・図表・選択肢（公式PDF 20ページ）"
    ],
    "fiscalYear": 2016,
    "examDate": "2016-09-04",
    "subject": "power",
    "officialAnswerNumber": "3",
    "lastUpdated": "2026-11-19",
    "part": "a"
  },
  {
    "id": "denken3-2016-annual-power-q15-b",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2016,
    "season": "annual",
    "qNumber": 15,
    "type": "multiple-choice",
    "category": "発電",
    "topicTags": [
      "ランキンサイクルの汽力発電"
    ],
    "difficulty": 3,
    "question": "ランキンサイクルの汽力発電 (b)",
    "choices": {
      "ア": "原本の選択肢 (1)",
      "イ": "原本の選択肢 (2)",
      "ウ": "原本の選択肢 (3)",
      "エ": "原本の選択肢 (4)",
      "オ": "原本の選択肢 (5)"
    },
    "answer": "オ",
    "explanation": "送電端電力16 MWは、発電機で作った電力から発電所内で使う5 %を差し引いて、外へ送り出した電力です。発電機出力は16÷(1−0.05)≒16.84 MWです。タービンから発電機に入る軸出力は18 MWなので、発電機効率は16.84÷18×100≒93.6 %の⑤です。16÷18≒88.9 %では、所内で使った分も発電機の損失に含めてしまいます。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_q02.pdf#page=20",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2016年度 第三種電気主任技術者試験 一次・電力。",
    "license": "ECEE-educational-reuse",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2016-annual-denryoku/p20.webp"
    ],
    "imageAltTexts": [
      "2016年度 問15 ランキンサイクルの汽力発電の本文・図表・選択肢（公式PDF 20ページ）"
    ],
    "fiscalYear": 2016,
    "examDate": "2016-09-04",
    "subject": "power",
    "officialAnswerNumber": "5",
    "lastUpdated": "2026-11-19",
    "part": "b"
  },
  {
    "id": "denken3-2016-annual-power-q16-a",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2016,
    "season": "annual",
    "qNumber": 16,
    "type": "multiple-choice",
    "category": "送配電",
    "topicTags": [
      "送電系統の短絡と接地"
    ],
    "difficulty": 3,
    "question": "送電系統の短絡と接地 (a)",
    "choices": {
      "ア": "原本の選択肢 (1)",
      "イ": "原本の選択肢 (2)",
      "ウ": "原本の選択肢 (3)",
      "エ": "原本の選択肢 (4)",
      "オ": "原本の選択肢 (5)"
    },
    "answer": "ア",
    "explanation": "A点が1線地絡すると、変圧器の1相から事故点の100 Ωを通って大地に流れ、中性点の300 Ωを通って戻ります。直列の合計は400 Ωです。66 kVは線間電圧なので、この1相の電圧は66,000/√3 Vです。地絡電流は66,000÷(√3×400)≒95 Aの①です。100 Ωと300 Ωのどちらかだけで割ったり、線間電圧をそのまま使ったりしません。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_q02.pdf#page=21",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2016年度 第三種電気主任技術者試験 一次・電力。",
    "license": "ECEE-educational-reuse",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2016-annual-denryoku/p21.webp"
    ],
    "imageAltTexts": [
      "2016年度 問16 送電系統の短絡と接地の本文・図表・選択肢（公式PDF 21ページ）"
    ],
    "fiscalYear": 2016,
    "examDate": "2016-09-04",
    "subject": "power",
    "officialAnswerNumber": "1",
    "lastUpdated": "2026-11-19",
    "part": "a"
  },
  {
    "id": "denken3-2016-annual-power-q16-b",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2016,
    "season": "annual",
    "qNumber": 16,
    "type": "multiple-choice",
    "category": "送配電",
    "topicTags": [
      "送電系統の短絡と接地"
    ],
    "difficulty": 3,
    "question": "送電系統の短絡と接地 (b)",
    "choices": {
      "ア": "原本の選択肢 (1)",
      "イ": "原本の選択肢 (2)",
      "ウ": "原本の選択肢 (3)",
      "エ": "原本の選択肢 (4)",
      "オ": "原本の選択肢 (5)"
    },
    "answer": "イ",
    "explanation": "三相短絡では三相の電流が釣り合い、中性点の接地抵抗には電流が流れません。基準容量がすべて10,000 kV·Aなので、発電機25 %、変圧器10 %、送電線5 %を直列に足して40 %です。66 kV側の基準電流は10,000÷(√3×66)≒87.5 Aです。短絡電流はこれを0.40で割った約219 Aの②です。発電機側の6.6 kVを使うと、A点とは別の側の電流になります。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_q02.pdf#page=21",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2016年度 第三種電気主任技術者試験 一次・電力。",
    "license": "ECEE-educational-reuse",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2016-annual-denryoku/p21.webp"
    ],
    "imageAltTexts": [
      "2016年度 問16 送電系統の短絡と接地の本文・図表・選択肢（公式PDF 21ページ）"
    ],
    "fiscalYear": 2016,
    "examDate": "2016-09-04",
    "subject": "power",
    "officialAnswerNumber": "2",
    "lastUpdated": "2026-11-19",
    "part": "b"
  },
  {
    "id": "denken3-2016-annual-power-q17-a",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2016,
    "season": "annual",
    "qNumber": 17,
    "type": "multiple-choice",
    "category": "送配電",
    "topicTags": [
      "単相3線式配電回路の負荷"
    ],
    "difficulty": 3,
    "question": "単相3線式配電回路の負荷 (a)",
    "choices": {
      "ア": "原本の選択肢 (1)",
      "イ": "原本の選択肢 (2)",
      "ウ": "原本の選択肢 (3)",
      "エ": "原本の選択肢 (4)",
      "オ": "原本の選択肢 (5)"
    },
    "answer": "ア",
    "explanation": "単相3線式の二つの負荷の差は30−20＝10 Aです。バランサをつなぐと、外線を流れる電流は両側で(30＋20)÷2＝25 Aずつとなり、電源側の中性線には電流が流れません。上側の負荷に必要な30 Aのうち外線で来ない分は、バランサのa′–b′間を流れます。30−25＝5 Aなので①です。10 Aは負荷二つの差で、巻線一つの電流ではありません。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_q02.pdf#page=22",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2016年度 第三種電気主任技術者試験 一次・電力。",
    "license": "ECEE-educational-reuse",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2016-annual-denryoku/p22.webp"
    ],
    "imageAltTexts": [
      "2016年度 問17 単相3線式配電回路の負荷の本文・図表・選択肢（公式PDF 22ページ）"
    ],
    "fiscalYear": 2016,
    "examDate": "2016-09-04",
    "subject": "power",
    "officialAnswerNumber": "1",
    "lastUpdated": "2026-11-19",
    "part": "a"
  },
  {
    "id": "denken3-2016-annual-power-q17-b",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2016,
    "season": "annual",
    "qNumber": 17,
    "type": "multiple-choice",
    "category": "送配電",
    "topicTags": [
      "単相3線式配電回路の負荷"
    ],
    "difficulty": 3,
    "question": "単相3線式配電回路の負荷 (b)",
    "choices": {
      "ア": "原本の選択肢 (1)",
      "イ": "原本の選択肢 (2)",
      "ウ": "原本の選択肢 (3)",
      "エ": "原本の選択肢 (4)",
      "オ": "原本の選択肢 (5)"
    },
    "answer": "ア",
    "explanation": "バランサ接続前は上の外線に30 A、下の外線に20 A、中性線に差の10 Aが流れます。線路損失は30²×0.1＋20²×0.1＋10²×0.15＝145 Wです。接続後は外線が25 Aずつ、中性線が0 Aなので、損失は2×25²×0.1＝125 Wです。減った量は145−125＝20 Wの①です。145 Wや125 Wは、どちらも変化量ではありません。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_q02.pdf#page=22",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20160904_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2016年度 第三種電気主任技術者試験 一次・電力。",
    "license": "ECEE-educational-reuse",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2016-annual-denryoku/p22.webp"
    ],
    "imageAltTexts": [
      "2016年度 問17 単相3線式配電回路の負荷の本文・図表・選択肢（公式PDF 22ページ）"
    ],
    "fiscalYear": 2016,
    "examDate": "2016-09-04",
    "subject": "power",
    "officialAnswerNumber": "1",
    "lastUpdated": "2026-11-19",
    "part": "b"
  }
];
