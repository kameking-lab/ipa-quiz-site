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
    "choiceExplanations": {
      "ア": "磁束は界磁電流で決まり、一定の磁束ではトルクは電機子電流に比例します。電機子電圧がほぼ誘導起電力なので、電圧一定のまま界磁を弱めると回転数は上がります。",
      "イ": "他励機の磁束は独立の界磁巻線に流す電流で決まります。電機子電流を磁束に比例する量とし、磁束一定でのトルクを界磁電流に比例させた点が逆です。",
      "ウ": "磁束を作るのは界磁電流です。磁束一定の速度制御は電機子電圧を調節して行い、電機子電圧一定の界磁弱めでは速度が低下せず上昇します。",
      "エ": "界磁電流で磁束を決める点は合っています。磁束一定でトルクを制御するのは電機子電流、回転数を制御するのは電機子電圧で、両者が逆です。",
      "オ": "界磁を弱めたときの回転数の上昇は合っていますが、磁束に比例するのは電機子電圧ではなく界磁電流です。磁束一定では回転数は電機子電圧に比例します。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "70％なら15 Wの内部発生電力から4.5 Wを失う計算です。巻線抵抗は静止試験から3 Ωで、1 Aの定格時の銅損は3 Wしかありません。",
      "イ": "75％は15 Wの内部発生電力の4分の1、3.75 Wを失う値です。実際の損失は静止試験から求めた3 Ωに定格電流1 Aの二乗を掛けた3 Wです。",
      "ウ": "巻線抵抗は静止時の3 V÷1 A＝3 Ωです。定格時の端子電圧は15−3×1＝12 Vなので、効率は出力12 Wを内部発生電力15 Wで割った80％です。",
      "エ": "85％なら端子出力12.75 Wが得られることになります。巻線の3 Vの電圧降下を開放時の15 Vから引くと端子電圧は12 Vで、電流1 Aでは12 Wまでです。",
      "オ": "90％は銅損を15 Wの1割である1.5 Wと見積もった値です。定格電流1 Aと巻線抵抗3 Ωによる銅損は3 Wなので、損失割合は20％です。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "停止中に直流で測れば、交流のリアクタンスの影響を入れず巻線抵抗を求められます。抵抗は温度で変わるので、絶縁の耐熱クラスに応じた基準温度に換算します。",
      "イ": "各端子間の測定値を平均してばらつきを抑え、結線による換算と測定温度から基準温度への換算を行い、一相当たりの一次巻線抵抗を求めます。",
      "ウ": "回転子に軸負荷をかけず定格周波数・定格電圧で動かし、一次側の電圧・電流・電力から励磁のための電流などを調べるのが無負荷試験です。",
      "エ": "回転子を拘束すると滑りが1となって低い電圧でも大電流が流れます。定格周波数で、電流が定格値になるまで印加電圧を調整するため、定格一次電圧を加えるとした点が誤りです。",
      "オ": "無負荷試験では励磁枝が支配的で、拘束試験では直列の漏れリアクタンスと巻線抵抗が支配的です。そのため記述のように別々の試験から推定します。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "周速と磁束密度の平均値は合っています。2.22fΦは導体1本の実効起電力です。1巻に2本の有効導体があるので、N巻では2を掛けて4.44fΦNになります。",
      "イ": "2πfは電気角の角速度で、導体に対する磁極の周速は1周期の距離2τを掛けた2τfです。1極の磁束は最大磁束密度ではなく平均磁束密度から求めます。",
      "ウ": "周速は2τfで、1極の磁束には正弦波の半波の平均磁束密度を使います。1巻2導体で係数は4.44となり、短節と分布の両方を巻線係数で補正します。",
      "エ": "周速と角速度を取り違え、導体1本の係数2.22を巻線全体に使っています。短節係数だけでは分布巻による起電力の位相差を補正できません。",
      "オ": "2τfは合っていますが、1極の磁束は磁束密度を面積について積分するため、必要なのは実効値ではなく平均値です。巻数に使う係数も4.44です。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "120 Vは200−80の算術差です。力率1で電流は端子電圧と同相、同期リアクタンスの降下はそれに直角なので、起電力の大きさは算術差で求まりません。",
      "イ": "140 Vは端子電圧200 Vより小さいですが、起電力に残る端子電圧方向の成分だけで200 Vあります。さらに直交方向に80 Vの成分があるため、合成値は200 Vを超えます。",
      "ウ": "183 Vはおおむね√(200²−80²)です。200 Vと80 Vは直角三角形の二辺であり、求める起電力が斜辺になるので、二乗を足します。",
      "エ": "起電力のフェーザはV−jXₛIで、Vを実軸とすると200−j80 Vです。大きさは√(200²＋80²)≒215 Vになります。",
      "オ": "280 Vは200 Vと80 Vを同じ向きに足した値です。同期リアクタンスの降下は電流に90°先行するため、力率1でも端子電圧と同相にはなりません。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "磁束と電機子電流が同時に反転する点は合っています。電動ドリルなどで用いられる交流整流子モータは一般に高速で使われるため、低速という組合せが合いません。",
      "イ": "直巻機では界磁と電機子に同じ電流が流れ、電源の極性を逆にすると両者の向きも逆になります。始動時には電流が大きく、磁束と電流の積で大きなトルクを得られます。",
      "ウ": "大きい始動トルクと高速は合っていますが、極性反転時は電機子電流と磁束がともに反転します。交流と直流の両方に使えるこの整流子付きの機種をユニバーサルモータと呼びます。",
      "エ": "極性反転で磁束と電流がともに逆になる点は適切です。直巻機の始動トルクは大きく、ブラシと整流子を備えることからブラシレスDCモータとは別の機種です。",
      "オ": "界磁と電機子が直列なので、極性反転で磁束と電流が同時に反転してトルク方向は保たれます。大きな始動トルクと高速が特徴で、小容量の交直両用機はユニバーサルモータです。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "同じ軸にかかる電動機と負荷のトルクの差が加減速を決めます。速度を一定に保つにはトルクがつり合い、速度がずれても戻る動作点であることが必要です。",
      "イ": "巻線形では二次抵抗を増すと最大トルクをより低速側へ移せます。交点付近で速度を上げると電動機側トルクが減り、負荷側が増えて減速するので、元に戻る安定点になります。",
      "ウ": "定電圧の直流分巻電動機では回転数が上がると逆起電力が増え、電機子電流とトルクが減ります。送風機の要求トルクは速度とともに増すため、その交点は安定です。",
      "エ": "二つの交点のうち、速度を少し上げると発生トルクが減る高速側だけが安定です。低速側では速度上昇で発生トルクが増し、差を広げるため、加速・減速で安定点が変わるという説明が誤りです。",
      "オ": "最大トルク点より高速側では速度が上がると電動機のトルクは下がり、送風機に必要なトルクは上がります。この差が速度変化を打ち消すので安定します。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "軟銅は導電率が高く、加工しやすいため巻線に使われます。鉄心上に巻く方法も、必要な形に作った巻線を鉄心にはめ込む方法もあります。",
      "イ": "鋼板間の絶縁皮膜は、何枚もの板をまたぐ渦電流の経路を切るためのものです。磁化反転に伴うヒステリシス損を減らす目的とした点が誤りです。",
      "ウ": "油入式では絶縁油が熱を運び、乾式では空気によって冷却します。ほかに絶縁・冷却にガスを用いる形式もあります。",
      "エ": "絶縁油は巻線同士や鉄心との絶縁を助け、循環によって熱を外へ運びます。引火点、流動性、比熱はその安全性と冷却性能に関係します。",
      "オ": "温度で油の体積が変化すると外気を吸い込むことがあります。コンセベータが体積変化を受け持ち、ブリーザが入る空気の水分を除くことで油の劣化を抑えます。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "42.0 Aは4800/(√3×66)で、コンデンサまたは負荷の無効電力成分の大きさに対応します。両者は符号が逆なので、一次側の無効電流としては相殺されます。",
      "イ": "負荷の有効電力は6400 kW、遅れ無効電力は4800 kvarです。コンデンサが進み4800 kvarを補うので一次側は6400 kVAとなり、66 kVで約56.0 Aです。",
      "ウ": "70.0 Aは負荷の皮相電力8000 kVAをそのまま66 kVで割った場合です。コンデンサで無効電力が相殺されるため、一次側の皮相電力には6400 kVAを使います。",
      "エ": "700 Aは8000 kVAを二次側の6.6 kVに対して換算した線電流に近い値です。求めるのは一次側なので、一次の66 kVと補償後の6400 kVAを使います。",
      "オ": "840 Aは4800 kvarを三次側の3.3 kVに対して換算した電流に近い値です。設問はコンデンサ電流ではなく、66 kV側から流入する線電流を問うています。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "IGBTの入力側は絶縁ゲートで、ゲート・エミッタ間の電圧により導通を制御します。ゲートを充放電する瞬間の電流と、電流駆動かどうかは区別します。",
      "イ": "パワーMOSFETはゲート電圧で制御し、主に多数キャリアで導通します。少数キャリアの蓄積に起因するターンオフの遅れを前提とした記述が誤りです。",
      "ウ": "ユニポーラ形では、バイポーラ形のような導電率変調がありません。同じシリコン系の高耐圧素子を比べると、パワーMOSFETでは耐圧を担う層のオン抵抗が大きくなりやすくなります。",
      "エ": "IGBTはMOSゲートによる駆動のしやすさをバイポーラ導通の低いオン時電圧降下と組み合わせ、従来の電力用バイポーラトランジスタに比べて切り替えを改善しています。",
      "オ": "SiCはシリコンに比べ絶縁破壊電界が大きいため、同じ耐圧をより薄い層で確保できます。耐圧を保ちつつオン抵抗を低く設計できる理由です。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "34 kWで2秒間なら約68 kJしか放出しません。角速度を50πと100π/3 rad/sに直し、慣性モーメント50を使うと、回転エネルギーの差は約343 kJになります。",
      "イ": "137 kWは2秒で274 kJに相当します。運動エネルギーを求めるときは角速度そのものの差ではなく、各時点の角速度の二乗の差にJ/2を掛けます。",
      "ウ": "減速前後の回転エネルギー差は(50/2)×{(50π)²−(100π/3)²}≒343 kJです。2秒間で放出したので、平均出力は約171 kWです。",
      "エ": "308 kWなら2秒の放出量は616 kJで、減速前の運動エネルギー約617 kJのほぼ全量です。減速後も1000 min⁻¹で回転しているので、その分のエネルギーを引きます。",
      "オ": "343は減速で失った回転エネルギーをkJで表した値です。平均出力をkWで求めるには、時間2秒で割って約171 kJ/sにします。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "30個では有効光束が30×2400×0.60×0.70＝30,240 lmで、150 m²当たり約202 lxです。目標の500 lxには届きません。",
      "イ": "40個では有効光束40,320 lm、平均約269 lxです。照明率と保守率を考慮すると、光源の総光束をそのまま床面に配れるわけではありません。",
      "ウ": "床面に75,000 lmが必要で、1個から見込める有効光束は1008 lmです。必要数は約74.4個なので、目標照度を下回らないよう切り上げて75個にします。",
      "エ": "115個では床面の平均照度は約773 lxになります。目標は満たしますが、75個ですでに約504 lxを得られるので最小数ではありません。",
      "オ": "150個なら約1008 lxになります。必要数は床面積そのものから決まるのではなく、床面に必要な光束を光源1個の有効光束で割って求めます。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "熱を流す原因となる温度差が電圧に、実際に単位時間当たりに移動する熱が電流に対応します。さらに、この肢では熱抵抗と熱容量の単位も逆です。",
      "イ": "温度差[K]を熱流[W]で割ると熱抵抗[K/W]です。熱容量は蓄える熱量[J]を温度上昇[K]で割るので[J/K]となり、電圧・電流の対応も合っています。",
      "ウ": "温度差と熱流の対応は合っていますが、熱抵抗の分母は熱量[J]ではありません。定常状態の熱の流れは単位時間当たりの量なので分母はWです。",
      "エ": "電圧に対応するのは温度差で、電流に対応するのは熱流です。J/Wは時間の単位になり、1 K当たりに蓄える熱量を表す熱容量の単位にはなりません。",
      "オ": "熱抵抗K/Wは合っています。熱容量は温度上昇に必要なエネルギーなのでJ/Kであり、熱量を熱流で割ったJ/Wではありません。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "A＝B＝0、C＝1を入れるとA・B、A・¬C、B・Cの3項が全部0になります。真理値表ではこの入力でX＝1なので、式が合いません。",
      "イ": "A＝B＝C＝0では¬B・¬Cが1になるので、この式は1を出力します。真理値表では3入力がすべて0の行は出力0です。",
      "ウ": "A＝1、B＝C＝0ではA・¬Bの項だけで出力1になります。真理値表ではCが0のときAとBの両方が1でないとXは1になりません。",
      "エ": "A＝0、B＝1、C＝0ではB・¬Cや¬A・Bが1になります。真理値表の同じ行はX＝0なので、この式ではB単独で不必要に出力が立ちます。",
      "オ": "Cが1なら式A・B＋CはAとBに関係なく1です。Cが0のときはA・Bだけが残り、AとBが両方1の行だけX＝1なので表と一致します。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "43 kWは定格軸出力45 kWを下回ります。回転子に入った電力から滑りに応じた銅損を差し引いて機械出力になるので、二次入力は45 kW以上です。",
      "イ": "44 kWは45×(1−0.02)に近い値です。定格出力は既に銅損を引いた後なので、二次入力に戻すには0.98を掛けずに割ります。",
      "ウ": "45 kWは軸に取り出せる定格出力です。滑り0.02のときは二次入力の2％が二次銅損になるため、入力は出力と同じにはなりません。",
      "エ": "二次入力のうち1−s＝0.98が機械出力になります。機械損を考えない本問では45＝0.98P₂なので、P₂≒45.92 kWに最も近い46 kWです。",
      "オ": "47 kWを二次入力とすると、滑り0.02では機械出力は47×0.98≒46.1 kWです。指定の45 kWより大きく、必要な二次入力は約45.9 kWです。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "同期速度は60 Hzで1800 min⁻¹、50 Hzで1500 min⁻¹です。滑りを反映した速度は1764と1425 min⁻¹で、同じトルクなら45×1425/1764≒36.35 kWです。",
      "イ": "38 kWは滑りの変化を無視して45×50/60＝37.5 kWとした値に近くなります。実際は50 Hzの滑りの方が大きいので、回転速度の比は50/60より小さくなります。",
      "ウ": "45 kWを保つには、トルクが同じなら回転速度も同じ必要があります。50 Hzでは実回転速度が1425 min⁻¹まで下がるため、出力も低下します。",
      "エ": "54 kWは周波数の比を逆にして45×60/50とした値です。50 Hzの方が実回転速度が低いので、同一トルクでの出力は45 kWより小さくなります。",
      "オ": "56 kWは実回転速度の比を逆にした45×1764/1425に近い値です。新しい出力は元の出力に「50 Hz時の速度÷60 Hz時の速度」を掛けて求めます。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "0.5Eとすると発熱に対応する平均二乗値は0.25E²になってしまいます。前半は＋E、後半は−Eで、どちらの区間も電圧の二乗はE²です。",
      "イ": "0.61Eは実効値として小さすぎます。負の半周期でも抵抗に生じる発熱は電圧の二乗で決まり、プラスの半周期と同じE²を平均に加えます。",
      "ウ": "0.86Eには電圧の絶対値が小さい区間が必要です。図2ではスイッチの組が半周期ごとに切り替わり、交流端子にかかる電圧の絶対値は常にEです。",
      "エ": "S₁・S₄がオンの半周期は＋E、S₂・S₃がオンの半周期は−Eです。どちらを二乗してもE²なので、1周期の平均の平方根はEになります。",
      "オ": "1.15Eは瞬間の最大絶対値Eを超えます。電圧の二乗は1周期を通じてE²なので、平均の平方根がEより大きくなることはありません。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "＋Eの区間で負荷電流は負から正へ連続して増え、−Eの区間では減るので、負荷は図の(ア)です。直流側は切替直後に回生で負となり、その後正に向かう(エ)になります。",
      "イ": "直流側の(エ)は合っていますが、負荷の(イ)は＋Eを加えた前半で電流が減ります。負荷の向きの定義に従うと、前半では負の電流が増加へ転じます。",
      "ウ": "負荷の(ウ)は切替時刻より前後で、電圧の正負に対して増減する区間がずれています。直流側の(オ)も切替直後に正となり、電源へ戻る区間の符号が逆です。",
      "エ": "負荷の(ア)は合っています。直流側はスイッチ切替直後も負荷電流が元の向きに残るため回生で負となり、切替直後に正となる(オ)は合いません。",
      "オ": "(イ)では＋Eの区間の負荷電流の増減が逆です。(オ)も切替直後に直流電源へエネルギーが戻る向きを示していません。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "低周波のゲイン40倍は約32 dBです。図の40 dBは100倍で、分母1＋jωの折れ点も図の2 rad/sではなく1 rad/sです。",
      "イ": "分子40では低周波ゲインが約32 dBです。また、分母の係数0.005の逆数200 rad/sは折れ点になり、図では200 rad/sは傾いた線が0 dBを通る位置です。",
      "ウ": "低周波倍率100は40 dBに対応しますが、分母1＋jωの折れ点は1 rad/sです。図では2 rad/sまでゲインの折れ線が水平です。",
      "エ": "分子100は合っていますが、0.005ωが1になるのは200 rad/sです。図は2 rad/sから−20 dB/decで下がっているので、折れ点が二桁違います。",
      "オ": "低周波ゲインは10^(40/20)＝100です。折れ点2 rad/s以後の傾きが−20 dB/decなので一次の分母1＋jω/2となり、100/(1＋j0.5ω)です。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "積分器と単位負帰還で1/(1＋jω)となり、帰還の外で40倍します。低周波ゲインが40倍、折れ点が1 rad/sとなり、図の条件を満たしません。",
      "イ": "単位負帰還のため伝達関数は100/(1＋jω)になります。低周波の40 dBは一致しますが、折れ点は図の2 rad/sではなく1 rad/sになります。",
      "ウ": "積分器の係数と単位帰還から100/(1＋j0.005ω)となります。折れ点は200 rad/sで、図ではその周波数は折れ点ではなく0 dBの交点です。",
      "エ": "積分器直後をXとするとjωX＝R−2X、出力はC＝200Xです。C/R＝200/(2＋jω)なので、低周波100倍、折れ点2 rad/sとなります。",
      "オ": "帰還利得が0.5なのでC/R＝200/(0.5＋jω)です。低周波ゲインは400倍、折れ点は0.5 rad/sとなり、図の100倍と2 rad/sには合いません。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "a[i]＞a[j]で処理すると大きい値が既に前にある場合を選んでしまいます。加えてa[j]を先にa[i]で上書きするので元のa[j]が失われます。",
      "イ": "交換の代入順は二つの値を保存できますが、前の値の方が大きい場合に交換しています。降順にしたいなら後ろの値が大きいときだけ交換します。",
      "ウ": "a[i]＜a[j]は降順に必要な判定です。ただしmが保持するのは古いa[i]で、a[j]を先にa[i]で上書きすると大きい元のa[j]が消えます。",
      "エ": "条件式は合っていますが、a[j]にa[i]を入れた後に同じ古いa[i]を持つmをa[j]に入れるだけです。a[i]は更新されず、交換になりません。",
      "オ": "後ろのa[j]が前のa[i]より大きいときだけ、保存済みのmを使って交換します。a[i]に大きいa[j]を入れてから、a[j]に元のa[i]であるmを入れます。"
    },
    "explanationCoverage": "full",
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
    "choiceExplanations": {
      "ア": "i＝2だけで交換が3回あります。さらにi＝1、3、4でも順序の逆の組が見つかるので、全体の処理回数は3を超えます。",
      "イ": "iが切り替わるたびに配列の内容が更新されています。i＝1、2、3で既に1＋3＋2＝6回交換し、最後のi＝4でも交換します。",
      "ウ": "i＝1から順に交換回数は1、3、2、1です。Xは比較でYESに進んだ場合だけ実行されるため、合計は7回になります。",
      "エ": "8回と数えると、交換不要の比較まで数えていることになります。例えばi＝1で先頭に5が入った後、後続の4を見ても交換しません。",
      "オ": "10回は各iで後ろの全要素を調べる4＋3＋2＋1回です。条件を満たさない比較はNOを通りXを実行しないため、比較回数より交換回数は少なくなります。"
    },
    "explanationCoverage": "full",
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
