import type { Question } from "@/lib/questions/types";

export const DENKEN3_2020_KIKAI_QUESTIONS: Question[] = [
  {
    "id": "denken3-2020-annual-machinery-q01",
    "exam": "denken3",
    "session": "kikai",
    "year": 2020,
    "season": "annual",
    "qNumber": 1,
    "type": "multiple-choice",
    "category": "電気機器",
    "topicTags": [
      "直流他励電動機の速度制御"
    ],
    "difficulty": 3,
    "question": "直流他励電動機の速度制御",
    "choices": {
      "ア": "原本の選択肢 (1)",
      "イ": "原本の選択肢 (2)",
      "ウ": "原本の選択肢 (3)",
      "エ": "原本の選択肢 (4)",
      "オ": "原本の選択肢 (5)"
    },
    "answer": "ア",
    "explanation": "他励電動機では、磁界を作る界磁巻線と、回転する電機子を別々の電源で動かします。磁束は界磁電流で決まり、磁束を一定にすると回す力であるトルクは電機子電流に比例します。電機子抵抗の電圧降下を無視すると回転速度は電機子電圧に比例し、磁束に反比例します。このため電圧を一定にしたまま界磁電流を弱めると回転数が上昇します。四つの語がそろう原本の(1)が正解です。(2)は界磁と電機子の電流を、(3)(5)は界磁電流と電機子電圧を、(4)は電機子の電流と電圧を取り違えています。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_q03.pdf#page=4",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2020年度 第三種電気主任技術者試験 一次・機械。",
    "license": "ECEE-educational-reuse",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2020-annual-kikai/p04.webp",
      "/questions/denken3/2020-annual-kikai/p05.webp"
    ],
    "imageAltTexts": [
      "2020年度 問1 直流他励電動機の速度制御の本文・図表・選択肢（公式PDF 4ページ）",
      "2020年度 問1 直流他励電動機の速度制御の本文・図表・選択肢（公式PDF 5ページ）"
    ],
    "fiscalYear": 2020,
    "examDate": "2020-09-13",
    "subject": "machinery",
    "officialAnswerNumber": "1",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denken3-2020-annual-machinery-q02",
    "exam": "denken3",
    "session": "kikai",
    "year": 2020,
    "season": "annual",
    "qNumber": 2,
    "type": "multiple-choice",
    "category": "電気機器",
    "topicTags": [
      "小形直流発電機の端子電圧"
    ],
    "difficulty": 3,
    "question": "小形直流発電機の端子電圧",
    "choices": {
      "ア": "原本の選択肢 (1)",
      "イ": "原本の選択肢 (2)",
      "ウ": "原本の選択肢 (3)",
      "エ": "原本の選択肢 (4)",
      "オ": "原本の選択肢 (5)"
    },
    "answer": "ウ",
    "explanation": "軸を固定すると回転による電圧が生じません。端子に3 Vを加えて1 Aが流れたことから、電機子巻線の抵抗は3÷1＝3 Ωです。定格回転時に内部で生じる電圧は開放時の測定から15 Vです。定格電流1 Aを取り出すと巻線で3×1＝3 V下がり、端子は12 Vになります。内部で生む15×1＝15 Wのうち端子から出るのは12×1＝12 Wなので、効率は12÷15×100＝80％、原本の(3)です。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_q03.pdf#page=6",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2020年度 第三種電気主任技術者試験 一次・機械。",
    "license": "ECEE-educational-reuse",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2020-annual-kikai/p06.webp"
    ],
    "imageAltTexts": [
      "2020年度 問2 小形直流発電機の端子電圧の本文・図表・選択肢（公式PDF 6ページ）"
    ],
    "fiscalYear": 2020,
    "examDate": "2020-09-13",
    "subject": "machinery",
    "officialAnswerNumber": "3",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denken3-2020-annual-machinery-q03",
    "exam": "denken3",
    "session": "kikai",
    "year": 2020,
    "season": "annual",
    "qNumber": 3,
    "type": "multiple-choice",
    "category": "電気機器",
    "topicTags": [
      "三相かご形誘導電動機の試験"
    ],
    "difficulty": 3,
    "question": "三相かご形誘導電動機の試験",
    "choices": {
      "ア": "原本の選択肢 (1)",
      "イ": "原本の選択肢 (2)",
      "ウ": "原本の選択肢 (3)",
      "エ": "原本の選択肢 (4)",
      "オ": "原本の選択肢 (5)"
    },
    "answer": "エ",
    "explanation": "誘導電動機の等価回路は、電動機の働きを抵抗やコイルで表したものです。(1)(2)は停止中に直流で一次巻線の抵抗を測り、測った値を基準温度に換算する方法です。(3)は定格電圧・定格周波数で負荷をつながずに運転する無負荷試験です。(5)の励磁回路は無負荷試験、巻線の漏れリアクタンスや二次抵抗は拘束試験から推定できます。回転子を止めると巻線に大きな電流が流れやすくなるため、拘束試験は定格周波数の低い電圧から調整して定格電流を流します。定格一次電圧を加えるとした(4)が誤りです。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_q03.pdf#page=7",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2020年度 第三種電気主任技術者試験 一次・機械。",
    "license": "ECEE-educational-reuse",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2020-annual-kikai/p07.webp"
    ],
    "imageAltTexts": [
      "2020年度 問3 三相かご形誘導電動機の試験の本文・図表・選択肢（公式PDF 7ページ）"
    ],
    "fiscalYear": 2020,
    "examDate": "2020-09-13",
    "subject": "machinery",
    "officialAnswerNumber": "4",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denken3-2020-annual-machinery-q04",
    "exam": "denken3",
    "session": "kikai",
    "year": 2020,
    "season": "annual",
    "qNumber": 4,
    "type": "multiple-choice",
    "category": "電気機器",
    "topicTags": [
      "三相同期発電機の無負荷誘導起電力"
    ],
    "difficulty": 3,
    "question": "三相同期発電機の無負荷誘導起電力",
    "choices": {
      "ア": "原本の選択肢 (1)",
      "イ": "原本の選択肢 (2)",
      "ウ": "原本の選択肢 (3)",
      "エ": "原本の選択肢 (4)",
      "オ": "原本の選択肢 (5)"
    },
    "answer": "ウ",
    "explanation": "磁極の間隔をτとすると、N極とS極の1組が通る距離は2τです。毎秒f周期なら周速は2τfなので、導体1本の起電力の最大値は2τf×Bₘ×lです。正弦波の1極分の磁束を求めるために使う磁束密度は1極内の平均値で、最大値の2/π倍です。導体1本の実効値が2.22fΦで、1巻には直列に働く導体が2本あるため、N巻では4.44fΦNとなります。短節巻と分布巻の両方の影響は巻線係数k_wで補正します。(1)は1本分の係数、(2)(4)は周速と平均値、(5)は平均値と実効値を取り違えており、原本の(3)です。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_q03.pdf#page=8",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2020年度 第三種電気主任技術者試験 一次・機械。",
    "license": "ECEE-educational-reuse",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2020-annual-kikai/p08.webp",
      "/questions/denken3/2020-annual-kikai/p09.webp"
    ],
    "imageAltTexts": [
      "2020年度 問4 三相同期発電機の無負荷誘導起電力の本文・図表・選択肢（公式PDF 8ページ）",
      "2020年度 問4 三相同期発電機の無負荷誘導起電力の本文・図表・選択肢（公式PDF 9ページ）"
    ],
    "fiscalYear": 2020,
    "examDate": "2020-09-13",
    "subject": "machinery",
    "officialAnswerNumber": "3",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denken3-2020-annual-machinery-q05",
    "exam": "denken3",
    "session": "kikai",
    "year": 2020,
    "season": "annual",
    "qNumber": 5,
    "type": "multiple-choice",
    "category": "電気機器",
    "topicTags": [
      "三相同期電動機の力率と界磁"
    ],
    "difficulty": 3,
    "question": "三相同期電動機の力率と界磁",
    "choices": {
      "ア": "原本の選択肢 (1)",
      "イ": "原本の選択肢 (2)",
      "ウ": "原本の選択肢 (3)",
      "エ": "原本の選択肢 (4)",
      "オ": "原本の選択肢 (5)"
    },
    "answer": "エ",
    "explanation": "力率1では、端子の相電圧Vと電流Iが同じタイミングで変わります。コイルに相当する同期リアクタンスでの電圧降下は8×10＝80 Vで、電流に対して90°進みます。内部の誘導起電力は、端子電圧200 Vからこの直角方向の80 Vを引いたベクトルです。長さは直角三角形で√(200²＋80²)≒215 Vとなるので原本の(4)です。120 Vや280 Vは、90°ずれた二つの電圧を同じ向きの数として引いたり足したりした値です。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_q03.pdf#page=10",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2020年度 第三種電気主任技術者試験 一次・機械。",
    "license": "ECEE-educational-reuse",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2020-annual-kikai/p10.webp"
    ],
    "imageAltTexts": [
      "2020年度 問5 三相同期電動機の力率と界磁の本文・図表・選択肢（公式PDF 10ページ）"
    ],
    "fiscalYear": 2020,
    "examDate": "2020-09-13",
    "subject": "machinery",
    "officialAnswerNumber": "4",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denken3-2020-annual-machinery-q06",
    "exam": "denken3",
    "session": "kikai",
    "year": 2020,
    "season": "annual",
    "qNumber": 6,
    "type": "multiple-choice",
    "category": "電気機器",
    "topicTags": [
      "交流整流子モータの原理"
    ],
    "difficulty": 3,
    "question": "次の文章は，交流整流子モータの特徴に関する記述である。\n交流整流子モータは，直流直巻電動機に類似した構造となっている。直流直巻電動機では，加える直流電圧の極性を逆にしても，磁束と電機子電流の向きが共に（ア）ので，トルクの向きは変わらない。交流整流子モータは，この原理に基づき回転力を得ている。\n交流整流子モータは，一般に始動トルクが（イ），回転速度が（ウ）なので，電気ドリル，電気掃除機，小型ミキサなどのモータとして用いられている。なお，小容量のものでは，交流と直流の両方に使用できるものもあり，（エ）と呼ばれる。\n上記の記述中の空白箇所（ア）～（エ）に当てはまる組合せとして，正しいものを次の（1）～（5）のうちから一つ選べ。",
    "choices": {
      "ア": "（ア） 逆になる　（イ） 大きく　（ウ） 低速　（エ） ユニバーサルモータ",
      "イ": "（ア） 変わらない　（イ） 小さく　（ウ） 低速　（エ） ユニバーサルモータ",
      "ウ": "（ア） 変わらない　（イ） 大きく　（ウ） 高速　（エ） ブラシレスDCモータ",
      "エ": "（ア） 逆になる　（イ） 小さく　（ウ） 低速　（エ） ブラシレスDCモータ",
      "オ": "（ア） 逆になる　（イ） 大きく　（ウ） 高速　（エ） ユニバーサルモータ"
    },
    "answer": "オ",
    "explanation": "交流整流子モータでは、磁界を作る界磁巻線と回転する電機子が直列です。電源の極性が変わると、磁束と電機子電流の向きが一緒に逆になります。二つを掛けたトルクの向きは変わらないので、交流でも同じ向きに回り続けます。始動トルクが大きく、高速で回るため電動ドリルなどに使われます。交流・直流の両方で使える小容量のものがユニバーサルモータです。低速とする(1)、向きが変わらないとする(2)(3)、始動トルクが小さいとする(4)は条件に合わず、原本の(5)です。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_q03.pdf#page=11",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2020年度 第三種電気主任技術者試験 一次・機械。",
    "license": "ECEE-educational-reuse",
    "hasImage": false,
    "fiscalYear": 2020,
    "examDate": "2020-09-13",
    "subject": "machinery",
    "officialAnswerNumber": "5",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denken3-2020-annual-machinery-q07",
    "exam": "denken3",
    "session": "kikai",
    "year": 2020,
    "season": "annual",
    "qNumber": 7,
    "type": "multiple-choice",
    "category": "電気機器",
    "topicTags": [
      "電動機と負荷の安定な運転点"
    ],
    "difficulty": 3,
    "question": "電動機と負荷の安定な運転点",
    "choices": {
      "ア": "原本の選択肢 (1)",
      "イ": "原本の選択肢 (2)",
      "ウ": "原本の選択肢 (3)",
      "エ": "原本の選択肢 (4)",
      "オ": "原本の選択肢 (5)"
    },
    "answer": "エ",
    "explanation": "電動機が負荷より強いトルクを出せば加速し、負荷の方が強ければ減速するので、両者が等しい点が運転点です。速度が少し増すと電動機側が弱くなり、少し下がると電動機側が強くなる交点なら、元に戻るので安定します。定トルク負荷と二つの交点があるときは、最大トルクを過ぎた高速側が安定で、低速側はずれを広げるため不安定です。加速時と減速時で安定な交点が変わるとした(4)が誤りです。(2)(3)(5)では運転点の付近で負荷のトルクが増え、電動機が出せるトルクが減る組合せです。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_q03.pdf#page=12",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2020年度 第三種電気主任技術者試験 一次・機械。",
    "license": "ECEE-educational-reuse",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2020-annual-kikai/p12.webp"
    ],
    "imageAltTexts": [
      "2020年度 問7 電動機と負荷の安定な運転点の本文・図表・選択肢（公式PDF 12ページ）"
    ],
    "fiscalYear": 2020,
    "examDate": "2020-09-13",
    "subject": "machinery",
    "officialAnswerNumber": "4",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denken3-2020-annual-machinery-q08",
    "exam": "denken3",
    "session": "kikai",
    "year": 2020,
    "season": "annual",
    "qNumber": 8,
    "type": "multiple-choice",
    "category": "電気機器",
    "topicTags": [
      "変圧器の鉄心・巻線・冷却構造"
    ],
    "difficulty": 3,
    "question": "変圧器の鉄心・巻線・冷却構造",
    "choices": {
      "ア": "原本の選択肢 (1)",
      "イ": "原本の選択肢 (2)",
      "ウ": "原本の選択肢 (3)",
      "エ": "原本の選択肢 (4)",
      "オ": "原本の選択肢 (5)"
    },
    "answer": "イ",
    "explanation": "変圧器の鉄心では、何度も磁化するヒステリシス損と、鉄心の中を誘導電流が回る渦電流損を減らす必要があります。けい素を含む電磁鋼板は磁化の性質などを改善し、鋼板を一枚ずつ絶縁して積む構造は渦電流が何枚もの板をまたいで流れるのを抑えます。絶縁皮膜をヒステリシス損の低減用とした(2)が誤りです。(1)は巻線の材料・形状、(3)(4)は冷却・絶縁、(5)は油の膨張で湿った空気が入り油が劣化するのを抑える装置の説明です。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_q03.pdf#page=13",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2020年度 第三種電気主任技術者試験 一次・機械。",
    "license": "ECEE-educational-reuse",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2020-annual-kikai/p13.webp"
    ],
    "imageAltTexts": [
      "2020年度 問8 変圧器の鉄心・巻線・冷却構造の本文・図表・選択肢（公式PDF 13ページ）"
    ],
    "fiscalYear": 2020,
    "examDate": "2020-09-13",
    "subject": "machinery",
    "officialAnswerNumber": "2",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denken3-2020-annual-machinery-q09",
    "exam": "denken3",
    "session": "kikai",
    "year": 2020,
    "season": "annual",
    "qNumber": 9,
    "type": "multiple-choice",
    "category": "電気機器",
    "topicTags": [
      "三相三巻線変圧器の負荷"
    ],
    "difficulty": 3,
    "question": "一次線間電圧が66 kV，二次線間電圧が6.6 kV，三次線間電圧が3.3 kVの三相三巻線変圧器がある。一次巻線には線間電圧66 kVの三相交流電源が接続されている。二次巻線に力率0.8，8 000 kV・Aの三相誘導性負荷を接続し，三次巻線に4 800 kV・Aの三相コンデンサを接続した。一次電流の値［A］として，最も近いものを次の（1）～（5）のうちから一つ選べ。ただし，変圧器の漏れインピーダンス，励磁電流及び損失は無視できるほど小さいものとする。",
    "choices": {
      "ア": "42.0",
      "イ": "56.0",
      "ウ": "70.0",
      "エ": "700.0",
      "オ": "840.0"
    },
    "answer": "イ",
    "explanation": "8,000 kVAは電圧と電流の大きさから求める皮相電力です。二次負荷が実際に消費する有効電力は8,000×0.8＝6,400 kWです。残りの遅れ無効電力は8,000×√(1−0.8²)＝4,800 kvarです。三次側のコンデンサが同じ4,800 kvarの進み無効電力を出すため、一次側から見ると相殺されます。一次側の皮相電力は6,400 kVAとなり、三相の式から電流は6,400÷(√3×66)≒56.0 Aです。原本の(2)で、(3)の約70 Aは二次負荷の8,000 kVAだけを使った場合です。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_q03.pdf#page=14",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2020年度 第三種電気主任技術者試験 一次・機械。",
    "license": "ECEE-educational-reuse",
    "hasImage": false,
    "fiscalYear": 2020,
    "examDate": "2020-09-13",
    "subject": "machinery",
    "officialAnswerNumber": "2",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denken3-2020-annual-machinery-q10",
    "exam": "denken3",
    "session": "kikai",
    "year": 2020,
    "season": "annual",
    "qNumber": 10,
    "type": "multiple-choice",
    "category": "パワーエレクトロニクス",
    "topicTags": [
      "IGBTとパワーMOSFETの比較"
    ],
    "difficulty": 3,
    "question": "IGBTとパワーMOSFETの比較",
    "choices": {
      "ア": "原本の選択肢 (1)",
      "イ": "原本の選択肢 (2)",
      "ウ": "原本の選択肢 (3)",
      "エ": "原本の選択肢 (4)",
      "オ": "原本の選択肢 (5)"
    },
    "answer": "イ",
    "explanation": "IGBTとパワーMOSFETはともに、絶縁されたゲートに加える電圧でオン・オフを制御します。パワーMOSFETは主に一種類の電荷の担い手で動くユニポーラ形です。電荷がたまり切るのが遅れるバイポーラ形に比べて、高速で切り替えやすい特徴があります。電流駆動形で蓄積による損失が大きいとした(2)が誤りです。(1)はIGBTの制御、(3)はオン時の抵抗の比較、(4)は両方式を組み合わせたIGBTの特徴、(5)はSiCを使うと高い電圧に耐えつつオン抵抗を下げられる利点です。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_q03.pdf#page=15",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2020年度 第三種電気主任技術者試験 一次・機械。",
    "license": "ECEE-educational-reuse",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2020-annual-kikai/p15.webp"
    ],
    "imageAltTexts": [
      "2020年度 問10 IGBTとパワーMOSFETの比較の本文・図表・選択肢（公式PDF 15ページ）"
    ],
    "fiscalYear": 2020,
    "examDate": "2020-09-13",
    "subject": "machinery",
    "officialAnswerNumber": "2",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denken3-2020-annual-machinery-q11",
    "exam": "denken3",
    "session": "kikai",
    "year": 2020,
    "season": "annual",
    "qNumber": 11,
    "type": "multiple-choice",
    "category": "電気機器",
    "topicTags": [
      "はずみ車の放出平均出力"
    ],
    "difficulty": 3,
    "question": "慣性モーメント50 kg・m²のはずみ車が，回転数1 500 min⁻¹で回転している。このはずみ車に負荷が加わり，2秒間で回転数が1 000 min⁻¹まで減速した。この間にはずみ車が放出した平均出力の値［kW］として，最も近いものを次の（1）～（5）のうちから一つ選べ。ただし，軸受の摩擦や空気の抵抗は無視できるものとする。",
    "choices": {
      "ア": "34",
      "イ": "137",
      "ウ": "171",
      "エ": "308",
      "オ": "343"
    },
    "answer": "ウ",
    "explanation": "はずみ車は回転する物体に運動エネルギーを蓄えます。慣性モーメントJは回転の変わりにくさで、角速度ωでのエネルギーはJω²/2です。1回転は2π rad、1分は60秒なので、角速度は初めが1,500×2π/60＝50π rad/s、終わりが1,000×2π/60＝100π/3 rad/sです。減ったエネルギーは50×{(50π)²−(100π/3)²}/2≒343,000 Jです。2秒で割ると約171 kWになり、原本の(3)です。(5)の343は減ったエネルギーをkJで表した数です。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_q03.pdf#page=16",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2020年度 第三種電気主任技術者試験 一次・機械。",
    "license": "ECEE-educational-reuse",
    "hasImage": false,
    "fiscalYear": 2020,
    "examDate": "2020-09-13",
    "subject": "machinery",
    "officialAnswerNumber": "3",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denken3-2020-annual-machinery-q12",
    "exam": "denken3",
    "session": "kikai",
    "year": 2020,
    "season": "annual",
    "qNumber": 12,
    "type": "multiple-choice",
    "category": "照明",
    "topicTags": [
      "教室の平均照度と必要光源数"
    ],
    "difficulty": 3,
    "question": "教室の平均照度と必要光源数",
    "choices": {
      "ア": "原本の選択肢 (1)",
      "イ": "原本の選択肢 (2)",
      "ウ": "原本の選択肢 (3)",
      "エ": "原本の選択肢 (4)",
      "オ": "原本の選択肢 (5)"
    },
    "answer": "ウ",
    "explanation": "照度1 lxは、1 m²につき1 lmの光が届くことを表します。床面積は15×10＝150 m²で、平均500 lxに必要な光は500×150＝75,000 lmです。光源1個の2,400 lmのうち、床面に届く割合60％と、使用中に残る明るさの割合70％を掛けると、見込める光は2,400×0.60×0.70＝1,008 lmです。75,000÷1,008≒74.4個となり、目標以上にするには切り上げて75個なので原本の(3)です。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_q03.pdf#page=17",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2020年度 第三種電気主任技術者試験 一次・機械。",
    "license": "ECEE-educational-reuse",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2020-annual-kikai/p17.webp"
    ],
    "imageAltTexts": [
      "2020年度 問12 教室の平均照度と必要光源数の本文・図表・選択肢（公式PDF 17ページ）"
    ],
    "fiscalYear": 2020,
    "examDate": "2020-09-13",
    "subject": "machinery",
    "officialAnswerNumber": "3",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denken3-2020-annual-machinery-q13",
    "exam": "denken3",
    "session": "kikai",
    "year": 2020,
    "season": "annual",
    "qNumber": 13,
    "type": "multiple-choice",
    "category": "電気機器",
    "topicTags": [
      "電気伝導と熱伝導の対応"
    ],
    "difficulty": 3,
    "question": "熱の伝導は電気の伝導によく似ている。下記は，電気系の量と熱系の量の対応表である。\n\n電気系と熱系の対応表\n\n| 電気系の量 | 熱系の量 |\n| --- | --- |\n| 電圧 V［V］ | （ア）［K］ |\n| 電気量 Q［C］ | 熱量 Q［J］ |\n| 電流 I［A］ | （イ）［W］ |\n| 導電率 σ［S/m］ | 熱伝導率 λ［W/(m・K)］ |\n| 電気抵抗 R［Ω］ | 熱抵抗 Rₜ（ウ） |\n| 静電容量 C［F］ | 熱容量 C（エ） |\n\n上記の記述中の空白箇所（ア）～（エ）に当てはまる組合せとして，正しいものを次の（1）～（5）のうちから一つ選べ。",
    "choices": {
      "ア": "（ア） 熱流 Φ　（イ） 温度差 θ　（ウ） ［J/K］　（エ） ［K/W］",
      "イ": "（ア） 温度差 θ　（イ） 熱流 Φ　（ウ） ［K/W］　（エ） ［J/K］",
      "ウ": "（ア） 温度差 θ　（イ） 熱流 Φ　（ウ） ［K/J］　（エ） ［J/K］",
      "エ": "（ア） 熱流 Φ　（イ） 温度差 θ　（ウ） ［J/K］　（エ） ［J/W］",
      "オ": "（ア） 温度差 θ　（イ） 熱流 Φ　（ウ） ［K/W］　（エ） ［J/W］"
    },
    "answer": "イ",
    "explanation": "電圧の差で電流が流れるのと同じように、温度差があると熱が高温側から低温側へ流れます。電圧に対応する量は温度差[K]、電流に対応する量は1秒当たりに流れる熱量、すなわち熱流[W]です。電気抵抗が電圧÷電流であるように、熱抵抗は温度差÷熱流で単位はK/Wです。熱容量は温度を1 K上げるための熱量なのでJ/Kです。すべてそろう原本の(2)が正解です。(1)(4)は電圧と電流の対応が逆で、(3)(5)は熱抵抗か熱容量の単位が違います。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_q03.pdf#page=18",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2020年度 第三種電気主任技術者試験 一次・機械。",
    "license": "ECEE-educational-reuse",
    "hasImage": false,
    "fiscalYear": 2020,
    "examDate": "2020-09-13",
    "subject": "machinery",
    "officialAnswerNumber": "2",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denken3-2020-annual-machinery-q14",
    "exam": "denken3",
    "session": "kikai",
    "year": 2020,
    "season": "annual",
    "qNumber": 14,
    "type": "multiple-choice",
    "category": "情報",
    "topicTags": [
      "真理値表から論理式を求める"
    ],
    "difficulty": 3,
    "question": "真理値表から論理式を求める",
    "choices": {
      "ア": "原本の選択肢 (1)",
      "イ": "原本の選択肢 (2)",
      "ウ": "原本の選択肢 (3)",
      "エ": "原本の選択肢 (4)",
      "オ": "原本の選択肢 (5)"
    },
    "answer": "オ",
    "explanation": "真理値表は、入力の組合せごとに出力が0か1かを並べた表です。Cが1の4行ではAとBに関係なくXは1です。Cが0の4行ではAとBがともに1のときだけXが1です。したがって「AとBが両方1、またはCが1」で、論理式はA・B＋C、原本の(5)です。(1)はA・Bがともに0でCが1の行、(2)は入力がすべて0の行、(3)はAだけ1の行、(4)はBだけ1の行で表と一致しません。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_q03.pdf#page=19",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2020年度 第三種電気主任技術者試験 一次・機械。",
    "license": "ECEE-educational-reuse",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2020-annual-kikai/p19.webp"
    ],
    "imageAltTexts": [
      "2020年度 問14 真理値表から論理式を求めるの本文・図表・選択肢（公式PDF 19ページ）"
    ],
    "fiscalYear": 2020,
    "examDate": "2020-09-13",
    "subject": "machinery",
    "officialAnswerNumber": "5",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denken3-2020-annual-machinery-q15-a",
    "exam": "denken3",
    "session": "kikai",
    "year": 2020,
    "season": "annual",
    "qNumber": 15,
    "type": "multiple-choice",
    "category": "電気機器",
    "topicTags": [
      "三相誘導電動機の定格運転"
    ],
    "difficulty": 3,
    "question": "三相誘導電動機の定格運転 (a)",
    "choices": {
      "ア": "原本の選択肢 (1)",
      "イ": "原本の選択肢 (2)",
      "ウ": "原本の選択肢 (3)",
      "エ": "原本の選択肢 (4)",
      "オ": "原本の選択肢 (5)"
    },
    "answer": "エ",
    "explanation": "誘導電動機の滑りsは、回転磁界と回転子の速さの差を、回転磁界の速さで割った値です。二次入力P₂のうち滑りに当たるsP₂は回転子の巻線や導体の損失となり、残りの(1−s)P₂が機械出力です。設問の計算では機械損を考えず定格出力45 kWを使うので、P₂＝45÷(1−0.02)＝45÷0.98≒45.92 kWです。これに最も近い46 kWは原本の(4)です。45 kWは損失を引いた後の値です。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_q03.pdf#page=20",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2020年度 第三種電気主任技術者試験 一次・機械。",
    "license": "ECEE-educational-reuse",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2020-annual-kikai/p20.webp",
      "/questions/denken3/2020-annual-kikai/p21.webp"
    ],
    "imageAltTexts": [
      "2020年度 問15 三相誘導電動機の定格運転の本文・図表・選択肢（公式PDF 20ページ）",
      "2020年度 問15 三相誘導電動機の定格運転の本文・図表・選択肢（公式PDF 21ページ）"
    ],
    "fiscalYear": 2020,
    "examDate": "2020-09-13",
    "subject": "machinery",
    "officialAnswerNumber": "4",
    "lastUpdated": "2026-11-19",
    "part": "a"
  },
  {
    "id": "denken3-2020-annual-machinery-q15-b",
    "exam": "denken3",
    "session": "kikai",
    "year": 2020,
    "season": "annual",
    "qNumber": 15,
    "type": "multiple-choice",
    "category": "電気機器",
    "topicTags": [
      "三相誘導電動機の定格運転"
    ],
    "difficulty": 3,
    "question": "三相誘導電動機の定格運転 (b)",
    "choices": {
      "ア": "原本の選択肢 (1)",
      "イ": "原本の選択肢 (2)",
      "ウ": "原本の選択肢 (3)",
      "エ": "原本の選択肢 (4)",
      "オ": "原本の選択肢 (5)"
    },
    "answer": "ア",
    "explanation": "出力は軸を回す力であるトルクと、回転の速さの積です。同じトルクなら出力の比は回転速度の比になります。4極の回転磁界は60 Hzで120×60÷4＝1,800 min⁻¹、50 Hzで1,500 min⁻¹です。回転子は滑りを引いて、それぞれ1,800×0.98＝1,764 min⁻¹と1,500×0.95＝1,425 min⁻¹です。出力は45×1,425÷1,764≒36.35 kWで、原本の(1)の36 kWが最も近い値です。周波数の比だけで求めると、滑りが増えた分を含められません。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_q03.pdf#page=20",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2020年度 第三種電気主任技術者試験 一次・機械。",
    "license": "ECEE-educational-reuse",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2020-annual-kikai/p20.webp",
      "/questions/denken3/2020-annual-kikai/p21.webp"
    ],
    "imageAltTexts": [
      "2020年度 問15 三相誘導電動機の定格運転の本文・図表・選択肢（公式PDF 20ページ）",
      "2020年度 問15 三相誘導電動機の定格運転の本文・図表・選択肢（公式PDF 21ページ）"
    ],
    "fiscalYear": 2020,
    "examDate": "2020-09-13",
    "subject": "machinery",
    "officialAnswerNumber": "1",
    "lastUpdated": "2026-11-19",
    "part": "b"
  },
  {
    "id": "denken3-2020-annual-machinery-q16-a",
    "exam": "denken3",
    "session": "kikai",
    "year": 2020,
    "season": "annual",
    "qNumber": 16,
    "type": "multiple-choice",
    "category": "パワーエレクトロニクス",
    "topicTags": [
      "単相インバータと誘導性負荷"
    ],
    "difficulty": 3,
    "question": "単相インバータと誘導性負荷 (a)",
    "choices": {
      "ア": "原本の選択肢 (1)",
      "イ": "原本の選択肢 (2)",
      "ウ": "原本の選択肢 (3)",
      "エ": "原本の選択肢 (4)",
      "オ": "原本の選択肢 (5)"
    },
    "answer": "エ",
    "explanation": "実効値は、同じ抵抗をつないだときに同じ発熱を起こす直流電圧の大きさです。発熱は電圧の二乗に比例するので、電圧を二乗して1周期で平均し、平方根を取ります。図2は、前半にS₁・S₄で＋E、後半にS₂・S₃で−Eとなる方形波です。両側とも二乗するとE²で、0 Vの区間がありません。√{(E²＋E²)/2}＝Eなので④です。①～③のようにEより下がったり、⑤のようにどの瞬間の大きさより上がったりはしません。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_q03.pdf#page=22",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2020年度 第三種電気主任技術者試験 一次・機械。",
    "license": "ECEE-educational-reuse",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2020-annual-kikai/p22.webp",
      "/questions/denken3/2020-annual-kikai/p23.webp"
    ],
    "imageAltTexts": [
      "2020年度 問16 単相インバータと誘導性負荷の本文・図表・選択肢（公式PDF 22ページ）",
      "2020年度 問16 単相インバータと誘導性負荷の本文・図表・選択肢（公式PDF 23ページ）"
    ],
    "fiscalYear": 2020,
    "examDate": "2020-09-13",
    "subject": "machinery",
    "officialAnswerNumber": "4",
    "lastUpdated": "2026-11-19",
    "part": "a"
  },
  {
    "id": "denken3-2020-annual-machinery-q16-b",
    "exam": "denken3",
    "session": "kikai",
    "year": 2020,
    "season": "annual",
    "qNumber": 16,
    "type": "multiple-choice",
    "category": "パワーエレクトロニクス",
    "topicTags": [
      "単相インバータと誘導性負荷"
    ],
    "difficulty": 3,
    "question": "単相インバータと誘導性負荷 (b)",
    "choices": {
      "ア": "原本の選択肢 (1)",
      "イ": "原本の選択肢 (2)",
      "ウ": "原本の選択肢 (3)",
      "エ": "原本の選択肢 (4)",
      "オ": "原本の選択肢 (5)"
    },
    "answer": "ア",
    "explanation": "コイルには電流の急な変化を妨げる性質があります。前半に負荷電圧が＋Eになると、負荷電流は初めの負の値から連続して増え、後半の−Eでは正の値から連続して減ります。したがって負荷電流は図の(ア)です。直流側から見ると、前半は負荷電流と同じ向き、後半はスイッチの組が変わって逆向きです。切換え直後に負となって電源へエネルギーを戻し、その後は正に増える波形が(エ)です。原本の(1)が一致します。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_q03.pdf#page=22",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2020年度 第三種電気主任技術者試験 一次・機械。",
    "license": "ECEE-educational-reuse",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2020-annual-kikai/p22.webp",
      "/questions/denken3/2020-annual-kikai/p23.webp"
    ],
    "imageAltTexts": [
      "2020年度 問16 単相インバータと誘導性負荷の本文・図表・選択肢（公式PDF 22ページ）",
      "2020年度 問16 単相インバータと誘導性負荷の本文・図表・選択肢（公式PDF 23ページ）"
    ],
    "fiscalYear": 2020,
    "examDate": "2020-09-13",
    "subject": "machinery",
    "officialAnswerNumber": "1",
    "lastUpdated": "2026-11-19",
    "part": "b"
  },
  {
    "id": "denken3-2020-annual-machinery-q17-a",
    "exam": "denken3",
    "session": "kikai",
    "year": 2020,
    "season": "annual",
    "qNumber": 17,
    "type": "multiple-choice",
    "category": "情報",
    "topicTags": [
      "ボード線図のゲイン特性"
    ],
    "difficulty": 3,
    "question": "ボード線図のゲイン特性 (a)",
    "choices": {
      "ア": "原本の選択肢 (1)",
      "イ": "原本の選択肢 (2)",
      "ウ": "原本の選択肢 (3)",
      "エ": "原本の選択肢 (4)",
      "オ": "原本の選択肢 (5)"
    },
    "answer": "オ",
    "explanation": "ボード線図は、周波数を変えたときに入力が何倍になって出るかを示す図です。低周波での40 dBを倍率に直すと10^(40/20)＝100です。角周波数2 rad/sで折れ、その先で周波数が10倍になるごとに20 dB下がるため、分母は一次の1＋jω/2です。よって100/(1＋j0.5ω)の原本の(5)です。(1)(2)は低周波の倍率が40で、(3)は折れ点が1 rad/s、(4)は折れ点が200 rad/sになってしまいます。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_q03.pdf#page=24",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2020年度 第三種電気主任技術者試験 一次・機械。",
    "license": "ECEE-educational-reuse",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2020-annual-kikai/p24.webp",
      "/questions/denken3/2020-annual-kikai/p25.webp"
    ],
    "imageAltTexts": [
      "2020年度 問17 ボード線図のゲイン特性の本文・図表・選択肢（公式PDF 24ページ）",
      "2020年度 問17 ボード線図のゲイン特性の本文・図表・選択肢（公式PDF 25ページ）"
    ],
    "fiscalYear": 2020,
    "examDate": "2020-09-13",
    "subject": "machinery",
    "officialAnswerNumber": "5",
    "lastUpdated": "2026-11-19",
    "part": "a"
  },
  {
    "id": "denken3-2020-annual-machinery-q17-b",
    "exam": "denken3",
    "session": "kikai",
    "year": 2020,
    "season": "annual",
    "qNumber": 17,
    "type": "multiple-choice",
    "category": "情報",
    "topicTags": [
      "ボード線図のゲイン特性"
    ],
    "difficulty": 3,
    "question": "ボード線図のゲイン特性 (b)",
    "choices": {
      "ア": "原本の選択肢 (1)",
      "イ": "原本の選択肢 (2)",
      "ウ": "原本の選択肢 (3)",
      "エ": "原本の選択肢 (4)",
      "オ": "原本の選択肢 (5)"
    },
    "answer": "エ",
    "explanation": "積分器を通った直後の信号をXとします。原本の(4)では、入力Rから折り返した2Xを引いて積分器に入れるので、X＝(R−2X)/(jω)です。整理するとX/R＝1/(2＋jω)で、その後に200倍するため、C/R＝200/(2＋jω)＝100/(1＋j0.5ω)です。低周波で100倍、折れ点2 rad/sと図に一致します。(1)は倍率40、(2)(3)は折れ点が1、200 rad/s、(5)は倍率400で折れ点0.5 rad/sです。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_q03.pdf#page=24",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2020年度 第三種電気主任技術者試験 一次・機械。",
    "license": "ECEE-educational-reuse",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2020-annual-kikai/p24.webp",
      "/questions/denken3/2020-annual-kikai/p25.webp"
    ],
    "imageAltTexts": [
      "2020年度 問17 ボード線図のゲイン特性の本文・図表・選択肢（公式PDF 24ページ）",
      "2020年度 問17 ボード線図のゲイン特性の本文・図表・選択肢（公式PDF 25ページ）"
    ],
    "fiscalYear": 2020,
    "examDate": "2020-09-13",
    "subject": "machinery",
    "officialAnswerNumber": "4",
    "lastUpdated": "2026-11-19",
    "part": "b"
  },
  {
    "id": "denken3-2020-annual-machinery-q18-a",
    "exam": "denken3",
    "session": "kikai",
    "year": 2020,
    "season": "annual",
    "qNumber": 18,
    "type": "multiple-choice",
    "category": "情報",
    "topicTags": [
      "配列を降順に整列する処理"
    ],
    "difficulty": 3,
    "question": "配列を降順に整列する処理 (a)",
    "choices": {
      "ア": "原本の選択肢 (1)",
      "イ": "原本の選択肢 (2)",
      "ウ": "原本の選択肢 (3)",
      "エ": "原本の選択肢 (4)",
      "オ": "原本の選択肢 (5)"
    },
    "answer": "オ",
    "explanation": "降順とは、大きい値を前から並べる順番です。i番目の値a[i]より後ろのj番目の値a[j]が大きい、つまりa[i]＜a[j]のときに交換します。まず古いa[i]を一時変数mに保存し、a[i]へa[j]を入れ、最後にa[j]へmを入れると二つの値が失われずに入れ替わります。この順は原本の(5)です。(1)(2)は大小の条件が逆で、(3)(4)は先にa[j]を上書きしてしまいます。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_q03.pdf#page=26",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2020年度 第三種電気主任技術者試験 一次・機械。",
    "license": "ECEE-educational-reuse",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2020-annual-kikai/p26.webp",
      "/questions/denken3/2020-annual-kikai/p27.webp"
    ],
    "imageAltTexts": [
      "2020年度 問18 配列を降順に整列する処理の本文・図表・選択肢（公式PDF 26ページ）",
      "2020年度 問18 配列を降順に整列する処理の本文・図表・選択肢（公式PDF 27ページ）"
    ],
    "fiscalYear": 2020,
    "examDate": "2020-09-13",
    "subject": "machinery",
    "officialAnswerNumber": "5",
    "lastUpdated": "2026-11-19",
    "part": "a"
  },
  {
    "id": "denken3-2020-annual-machinery-q18-b",
    "exam": "denken3",
    "session": "kikai",
    "year": 2020,
    "season": "annual",
    "qNumber": 18,
    "type": "multiple-choice",
    "category": "情報",
    "topicTags": [
      "配列を降順に整列する処理"
    ],
    "difficulty": 3,
    "question": "配列を降順に整列する処理 (b)",
    "choices": {
      "ア": "原本の選択肢 (1)",
      "イ": "原本の選択肢 (2)",
      "ウ": "原本の選択肢 (3)",
      "エ": "原本の選択肢 (4)",
      "オ": "原本の選択肢 (5)"
    },
    "answer": "ウ",
    "explanation": "Xは値を比べるたびに通るのではなく、前の値より後ろの値が大きく、交換するときだけ通ります。初めは[3, 1, 2, 5, 4]です。i＝1では5を先頭に置く1回、i＝2では1を2、3、4と交換する3回、i＝3では1を2、3と交換する2回、i＝4では1を2と交換する1回です。合計1＋3＋2＋1＝7回なので原本の(3)です。10回は交換をしない場合も含めた比較の回数です。",
    "explanationCoverage": "official-summary",
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_q03.pdf#page=26",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20200913_ch_third_a01.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 2020年度 第三種電気主任技術者試験 一次・機械。",
    "license": "ECEE-educational-reuse",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2020-annual-kikai/p26.webp",
      "/questions/denken3/2020-annual-kikai/p27.webp"
    ],
    "imageAltTexts": [
      "2020年度 問18 配列を降順に整列する処理の本文・図表・選択肢（公式PDF 26ページ）",
      "2020年度 問18 配列を降順に整列する処理の本文・図表・選択肢（公式PDF 27ページ）"
    ],
    "fiscalYear": 2020,
    "examDate": "2020-09-13",
    "subject": "machinery",
    "officialAnswerNumber": "3",
    "lastUpdated": "2026-11-19",
    "part": "b"
  }
];
