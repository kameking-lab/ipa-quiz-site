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
    "choiceExplanations": {
      "ア": "204,600 kWと230,600 kWは、ともに損失水頭を含めず400 mで計算した値です。発電に使える388 mと、揚水時に越える412 mを別々に使います。",
      "イ": "発電・揚水に同じ400 mを使うと通水損失が反映されません。また復水量を等しくするには、8時間に流量比60/50を掛けた9.6時間が必要です。",
      "ウ": "出力、入力、時間は合います。効率は電力量の比198,500×8÷(237,500×9.6)で求めるので、71.0 %ではなく約69.6 %です。",
      "エ": "出力、入力、効率は合います。使った水量と揚水量をそろえる条件は60×8＝50×時間なので、時間は10.0ではなく9.6です。",
      "オ": "発電落差388 mから198,500 kW、揚水側の水頭412 mから237,500 kWを得ます。同じ水量を戻す9.6時間を使うと、電力量の比は約69.6 %です。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "低速で多極の水車発電機には突極機、高速で回るタービン発電機には円筒機が向きます。鉄機械は短絡比が大きく同期インピーダンスが小さいため、線路充電容量を大きく取れます。",
      "イ": "回転子形状の割当てが逆です。水車の低い回転速度で所定の周波数を得るには磁極数を増やす必要があり、突極機が適します。",
      "ウ": "回転子形状と短絡比・同期インピーダンスの特徴は合います。設問が示す電圧安定性に関係する利点は、線路充電容量を大きく取れることです。",
      "エ": "多極の水車には突極機、高速のタービンには円筒機です。鉄機械の短絡比は大きく、同期インピーダンスは小さくなります。",
      "オ": "発電機の形状は合いますが、鉄機械は短絡比が大きく、同期インピーダンスは小さいため変動を抑えやすく、線路充電容量も大きく取れます。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "自然循環・強制循環ボイラでは、蒸気ドラムで蒸発管から戻る気水混合物を分離します。水を一度通す貫流ボイラには蒸気ドラムを要しません。",
      "イ": "節炭器は煙道ガスの余熱で給水を予熱する装置です。設問の「飽和温度以上に加熱」は、給水を予熱する節炭器の説明として誤りです。",
      "ウ": "空気予熱器では煙道ガスの熱を燃焼用空気に移します。燃焼に先立って空気を温めるため、排ガスとともに失う熱を減らせます。",
      "エ": "燃焼空気の供給と燃焼ガスの排出を担うのが通風装置です。煙突のドラフトを使う自然通風と、ファンを用いる強制通風があります。",
      "オ": "ドラムや過熱器などに設ける安全弁は、蒸気圧が設定値を超えたときに開きます。蒸気を逃がして圧力上昇を抑える保安装置です。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "通常の軽水炉燃料のウラン235割合は約3～5 %です。使用済燃料からの回収は再処理、ウランとプルトニウムの混合酸化物はMOXで、新たな核分裂性物質が消費量を上回るようにした炉は高速増殖炉です。",
      "イ": "濃度、再処理、高速増殖炉は合います。イエローケーキはウラン鉱石から得る中間原料で、軽水炉のプルサーマル用の混合酸化物燃料はMOXです。",
      "ウ": "通常の軽水炉の濃度は合いますが、使用済燃料を分離して回収する工程は再処理です。プルサーマルにはMOXを使い、消費以上に増やす炉は高速増殖炉です。",
      "エ": "10～20 %は通常の軽水炉燃料の濃度約3～5 %より高い値です。イエローケーキはウラン鉱由来の中間原料であり、プルサーマル用の混合燃料はMOXです。",
      "オ": "MOXは合っています。通常の軽水炉燃料の濃度は約3～5 %で、回収工程は再処理、核分裂性物質の生成が消費を上回るようにした炉は高速増殖炉です。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "燃料電池は水素と酸素の電気化学反応から直流を得ます。反応で生じる熱を給湯に回せるという記述も正しいです。",
      "イ": "貯水池式なら河川流量の多い時期に水を蓄え、少ない時期にも発電に回せます。季節をまたいで流量を調整できる点が記述に合います。",
      "ウ": "有機物から作るエタノールや、家畜排せつ物を発酵させたメタンを発電燃料にできます。いずれも生物に由来する燃料です。",
      "エ": "空気の単位質量当たりの運動エネルギーは風速の2乗ですが、毎秒通る空気の質量も風速に比例します。したがって風の動力は風速の3乗に比例します。",
      "オ": "太陽電池の出力は直流です。需要家の近くにも設置できますが、日射の強さが天候や時刻で変わるため、出力も変動します。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "Aは全負荷6,000 kV·Aの25/34を分担するので約4,412 kV·Aです。定格5,000 kV·Aの約88.2 %で、101.5 %には達しません。",
      "イ": "分担比は容量を自己容量ベースの％インピーダンスで割った25対9です。Bは6,000×9/34≒1,588 kV·Aで、定格の約105.9 %です。",
      "ウ": "Aに118.2 %を負担させると5,910 kV·Aとなり、ほぼ全負荷をAが受け持つことになります。分担比25対9からはAの負荷率は約88.2 %です。",
      "エ": "過負荷になるのはBですが、Bの分担は6,000×9/34≒1,588 kV·Aです。これを1,500 kV·Aで割った負荷率は約105.9 %です。",
      "オ": "Aの定格に173.5 %を掛けた8,675 kV·Aは全負荷6,000 kV·Aを超えます。実際にはAの分担は約4,412 kV·Aです。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "遮断器は正常時には回路の開閉を行い、事故時には故障電流を遮断します。いずれも送電線路の運用に必要な働きです。",
      "イ": "接点を開いたときのアークに圧縮ガスを吹き付けると、冷却と絶縁回復が進み、電流零点の後にアークが再点弧しにくくなります。",
      "ウ": "SF₆は絶縁・消弧性能に優れますが、温室効果が大きいガスです。機器の更新・廃棄などで大気へ放出せず回収する意味があります。",
      "エ": "設問の高電圧系統では、優れた絶縁性能と消弧性能を持つガス遮断器が広く用いられてきたという記述が適切です。",
      "オ": "直流には交流のような周期的な電流零点がありません。アークを切るために電流を減らす工夫が必要となり、直流の遮断が容易という結論は誤りです。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "線路間のキャパシタンスが電圧による静電誘導を、相互インダクタンスが電流による電磁誘導を生みます。後者の誘導電圧はω(ML)I＝2πfMLIです。",
      "イ": "静電誘導と電磁誘導の区別は合います。ただし電磁誘導の係数は角周波数ω＝2πfなので、πfMLIでは半分になります。",
      "ウ": "電圧からキャパシタンスを介するのは静電誘導で、電流から相互インダクタンスを介するのが電磁誘導です。角周波数もπfではなく2πfです。",
      "エ": "高電圧の線路との電界による結合はキャパシタンスで表し、地絡電流の磁界による結合は相互インダクタンスで表します。二つの結合が逆です。",
      "オ": "誘導現象の名称と最後の式は合います。静電誘導に対応する結合はキャパシタンス、電磁誘導に対応する結合は相互インダクタンスです。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "568 kWを√3×22 kV×0.85で割ると約17.5 Aです。設問の線路定数で生じる電圧降下は約52 Vとなり、200 Vに届きません。",
      "イ": "937 kWでは電流は約28.9 Aとなり、√3×28.9×(0.91×0.85＋1.775×0.527)≒85 Vで、観測された200 Vを満たしません。",
      "ウ": "片道の抵抗0.91 Ωとリアクタンス1.775 Ωの両方を使うと、200 Vの降下から約67.6 Aを得ます。受電端の有効電力は√3×22 kV×67.6 A×0.85≒2,189 kWです。",
      "エ": "3,277 kWに必要な電流は約101 Aです。このとき約299 Vの電圧降下が生じ、送受電端の差200 Vより大きくなります。",
      "オ": "5,675 kWなら電流は約175 Aとなります。リアクタンスの寄与を含む1相当たりの係数は約1.71 Ωなので、線間降下は約518 Vに達します。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "遠端で健全相と故障相をつないでループを作り、近端に接続したブリッジの平衡比から故障点までの導体抵抗の割合を求める方法です。",
      "イ": "故障点ではサージインピーダンスが変化し、打ち込んだパルスが反射します。反射が戻るまでの往復時間と伝搬速度から距離が分かります。",
      "ウ": "同じ構造のケーブルなら静電容量は長さに比例します。健全相に対する断線相の容量比から、測定端と断線点の間の長さの割合を求めます。",
      "エ": "ループ法は地絡点を通る回路を、容量法は断線までの容量を利用します。パルスは地絡でも断線でも反射するため両方に適用できます。",
      "オ": "ループ法の平衡で分かるのは抵抗の比です。同じ導体では長さの比に置き換えられますが、距離に直すために実際のこう長が必要です。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "aの架橋ポリエチレンは高圧ケーブルの絶縁体として広く用いられるため、aは誤りに含まれません。",
      "イ": "eの供給用配電箱は開閉器で高圧回路を分岐する設備で、変圧器まで一体とは限りません。一方、bのEPゴムやエポキシ製のがい管は実際に使われます。",
      "ウ": "dと異なり、地中配電の開閉器にもガス絶縁方式が使われます。一方、cの地中変圧器を収める孔の施工に費用がかかる点は正しいです。",
      "エ": "地中配電用の開閉器にもガス絶縁方式があり、供給用配電箱は高圧回路の分岐・開閉用で供給用変圧器を一体に収めるものではありません。よってdとeが誤りです。",
      "オ": "eは高圧の配電箱に変圧器まで収めるとしているため誤りですが、bの樹脂製がい管とcの変圧器孔の設置費に関する記述は正しいです。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "並列給電で電圧降下が減る点は合います。低圧幹線は配電用変圧器ごとに出し、カスケーディング防止には連系側のヒューズを一次側より先に動かします。",
      "イ": "放射状方式の低圧幹線は配電用変圧器から出ます。バンキングで減るのは電流分担による電圧降下で、軽負荷の長い線路で起こるフェランチ効果ではありません。",
      "ウ": "変圧器ごとに低圧幹線を引き出すのが放射状方式です。バンキングでは電圧降下が減り、区分ヒューズを先に動かしてカスケーディングを抑えます。",
      "エ": "配電用変圧器とカスケーディングは合いますが、減らすのは電圧降下です。区分ヒューズは他の変圧器まで過負荷になる前に動作する必要があります。",
      "オ": "配電用変圧器と区分ヒューズの短い動作時間は合います。電流分担で減るのは電圧降下で、ヒューズが連鎖して切れる現象はカスケーディングです。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "往復抵抗で11 Vの降下を立式すると、A経由は(11−0.06×60)/0.30、C経由は(11−0.12×80)/0.30 Aです。Bへは合計約29.3 Aが流れます。",
      "イ": "A経由の24.7 AはBに入りますが、C経由はF–C間で既に0.12×80＝9.6 Vを使うため、残りから約4.7 Aしか供給できません。54.3 Aには届きません。",
      "ウ": "A・Cで先に分岐する負荷は各経路の途中までだけ流れます。Bへ流れる成分は24.7 Aと4.7 Aで、途中の負荷分をBの電流に足すことはできません。",
      "エ": "F–Aだけで分岐負荷60 Aにより3.6 V、F–Cだけで80 Aにより9.6 V降下します。これをともに差し引いた残りでBを給電するため、102.7 Aよりかなり小さくなります。",
      "オ": "どちらの経路も往復の全抵抗が0.30 Ωです。途中の負荷による降下を無視しても各経路は11/0.30 A以下で、合計121.3 Aにはなりません。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "送電線は損失を小さくする高い導電率と、架線時の張力に耐える強さが必要です。軽さや熱膨張の小ささ、耐食性も架線に関係します。",
      "イ": "導電率は材料や温度、加工条件によって変わります。標準軟銅の導電率を100 %として表す比較方法は記述のとおりです。",
      "ウ": "軟銅は硬銅より引張強さが小さい一方、曲げやすく導電率が高いので、引き回して敷設する地中ケーブルに向きます。",
      "エ": "鋼心アルミより線の中心は亜鉛めっき鋼より線ですが、その周囲には硬アルミ線をより合わせます。軟アルミ線とした箇所が誤りです。",
      "オ": "同じ抵抗と長さなら、導電率が銅の2/3のアルミは断面積が3/2倍必要です。密度が約1/3なので質量比は約1/2になります。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "58.4 %を軸出力18 MWから逆算すると、基準となる蒸気の動力は約30.8 MWです。実際のC–Dの比エンタルピー差820 kJ/kgからは約22.8 MWです。",
      "イ": "66.8 %なら蒸気の動力が約26.9 MW必要になります。100 t/hを約27.8 kg/sに直し、タービン前後の差820 kJ/kgを掛けると約22.8 MWです。",
      "ウ": "蒸気100 t/hは約27.8 kg/sです。タービン前後の比エンタルピー差820 kJ/kgに掛けると約22.8 MWなので、軸出力18 MWとの比は約79.0 %です。",
      "エ": "95.3 %とすると基準の蒸気動力は約18.9 MWで、C–Dの落差820 kJ/kgと流量で得る22.8 MWを過小評価しています。",
      "オ": "96.7 %では軸出力と蒸気の動力がほぼ等しい計算です。図のC–Dと蒸気流量から求めた22.8 MWと軸出力の差は約4.8 MWあります。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "84.7 %は発電機出力を約15.2 MWとした値で、送電端の16 MWよりも小さくなります。所内電力を引く前の発電機出力は約16.84 MWです。",
      "イ": "88.6 %は送電端電力をそのまま使った場合よりも小さい値です。発電機出力に戻すには16 MWを0.95で割る必要があります。",
      "ウ": "16/18×100≒88.9 %は送電端まで含めた比です。発電機効率では、送電前に所内に分かれた電力を出力に含めます。",
      "エ": "89.2 %は発電機出力を約16.06 MWとした値です。所内電力が発電機出力の5 %なら、出力と送電端との差は約0.84 MWです。",
      "オ": "所内で5 %使うので発電機出力の95 %が16 MWです。発電機出力16/0.95 MWを軸出力18 MWで割ると約93.6 %です。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "地絡ループには事故点100 Ωと中性点300 Ωが直列に入ります。相電圧66,000/√3 Vを400 Ωで割ると約95 Aです。",
      "イ": "約127 Aは相電圧を300 Ωだけで割った値です。事故点でも100 Ωを通るため、抵抗は合計400 Ωになります。",
      "ウ": "165 Aは線間電圧66,000 Vを400 Ωで割った値です。一線地絡を駆動するのは1相の対地電圧66,000/√3 Vです。",
      "エ": "約381 Aは相電圧を100 Ωだけで割った値です。地絡電流は変圧器の中性点接地抵抗300 Ωを通って戻ります。",
      "オ": "508 Aを相電圧から逆算するとループ抵抗は約75 Ωです。二つの抵抗を並列にした値ですが、事故点から大地、中性点へ直列に流れます。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "33 Aは基準電流87.5 Aに0.40を掛けた値に近く、求める短絡電流は相電圧を合成リアクタンスで割るため、基準電流を0.40で割ります。",
      "イ": "発電機・変圧器・送電線のリアクタンスは同一容量ベースで合計40 %です。A点の66 kV側の基準電流約87.5 Aを0.40で割ると約219 Aです。",
      "ウ": "約379 Aは基準電流の計算で線間電圧と相電圧を混同すると出る値です。三相容量10,000 kV·Aを√3×66 kVで割った基準電流を使います。",
      "エ": "656 Aは正しい1線当たりの電流の約3倍です。三相短絡電流は各相の電流の大きさを指し、3相分を足して答える量ではありません。",
      "オ": "3,019 Aは66 kV側の基準電流約87.5 Aに対して大きすぎます。A点と同じ電圧側を基準に、合計0.40 puを使います。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "外線の電流はどちらも負荷電流の平均25 Aになります。30 Aの負荷の不足分をバランサのa′–b′巻線から受けるので、巻線の電流は5 Aです。",
      "イ": "10 Aは二つの負荷電流の差です。バランサで両外線が25 Aにそろうと、上側巻線が負担するのは差の半分の5 Aです。",
      "ウ": "20 Aは下側に接続された負荷の電流です。問われている上側の巻線には、30 Aの負荷電流と外線の25 Aとの差だけが流れます。",
      "エ": "25 Aはバランサをつないだ後の外線電流です。外線と負荷の電流差30−25 Aが、図のa′–b′間の電流です。",
      "オ": "30 Aは上側負荷の全電流です。外線から既に25 Aが流れ込むので、バランサの巻線が供給するのは残りの5 Aです。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "接続前の損失は外線の90＋40 Wと中性線の15 Wで計145 Wです。接続後は25 Aの外線2本で125 Wとなり、20 W減ります。",
      "イ": "65 Wは接続後の損失を80 Wと仮定したときの差です。接続後の外線には両方とも25 Aが流れ、損失は合計125 Wです。",
      "ウ": "80 Wを減少量とすると接続後の損失は65 Wですが、接続後は外線2本に各25 Aが流れるため、各線だけでも62.5 Wずつ生じます。",
      "エ": "125 Wはバランサ接続後の外線2本の損失そのものです。変化量は接続前の145 Wからこの値を引きます。",
      "オ": "145 Wはバランサを接続する前の損失そのものです。接続した後も二本の外線で125 Wを失うため、減少量は20 Wです。"
    },
    "explanationCoverage": "full",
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
