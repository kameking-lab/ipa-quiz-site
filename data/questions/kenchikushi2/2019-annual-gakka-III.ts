import type { Question } from "@/lib/questions/types";

export const KENCHIKUSHI2_2019_GAKKA_III: Question[] = [
  {
    "id": "kenchikushi2-2019-annual-gakka-III-q01",
    "exam": "kenchikushi2",
    "year": 2019,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 1,
    "type": "multiple-choice",
    "category": "断面の図心",
    "topicTags": [
      "構造",
      "断面の図心"
    ],
    "difficulty": 3,
    "question": "断面の図心（公式問題の問1）",
    "choices": {
      "ア": "原本の選択肢 1",
      "イ": "原本の選択肢 2",
      "ウ": "原本の選択肢 3",
      "エ": "原本の選択肢 4",
      "オ": "原本の選択肢 5"
    },
    "answer": "イ",
    "officialAnswerNumber": "2",
    "explanation": "断面を上の40×20 mmと下の20×40 mmの長方形に分けると、どちらも面積は800 mm²です。図心は各部分の図心座標を面積で重み付けして求めます。この断面では面積が等しいため、(20, 50) と (10, 20) の平均をとり、(15, 35) mmとなります。",
    "choiceExplanations": {
      "ア": "20 mmは下の20×40の長方形だけの図心高さで、上部を加えると上がる。",
      "イ": "下部20×40と上部40×20の面積は等しく、図心（10,20）と（20,50）を平均して（15,35）mmになる。",
      "ウ": "高さ40 mmは二つの長方形の境目で、等面積の図心高さ20と50の平均は35 mmになる。",
      "エ": "下部の図心は左端から10 mmなので全体の図心は上部の20 mmより左に寄る。",
      "オ": "下側の長方形は図心のx座標が10 mmで、上側の図心は20 mmです。全体の図心はその中間のx＝15 mm、yも20 mmと50 mmの中間の35 mmです。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/kenchikushi2/2019-annual-gakka-III/q01.webp"
    ],
    "imageAltTexts": [
      "公式問題の構造 問1の本文・図表・選択肢"
    ],
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gakka3_4.pdf#page=2",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人 建築技術教育普及センター 令和元年二級建築士試験 学科（建築構造）。",
    "license": "JAEIC-owner-approved-staging",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "kenchikushi2-2019-annual-gakka-III-q02",
    "exam": "kenchikushi2",
    "year": 2019,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 2,
    "type": "multiple-choice",
    "category": "単純梁の最大曲げ応力度",
    "topicTags": [
      "構造",
      "単純梁の最大曲げ応力度"
    ],
    "difficulty": 3,
    "question": "単純梁の最大曲げ応力度（公式問題の問2）",
    "choices": {
      "ア": "原本の選択肢 1",
      "イ": "原本の選択肢 2",
      "ウ": "原本の選択肢 3",
      "エ": "原本の選択肢 4",
      "オ": "原本の選択肢 5"
    },
    "answer": "ア",
    "officialAnswerNumber": "1",
    "explanation": "集中荷重位置の曲げモーメントは20 kN·m。断面係数100×200²÷6 mm³で割ると30 N/mm²となる。モーメントを20×10⁶ N・mmに換算して断面係数の長さの単位とそろえる。",
    "choiceExplanations": {
      "ア": "左反力は15×２÷６＝５kN、最大曲げは５×４＝20 kN・mで断面係数で割ると30 N/㎟。",
      "イ": "45 N/㎟には30 kN・mが必要だが、右反力10 kNの腕は２mしかない。",
      "ウ": "60 N/㎟は幅とせいを入れ替え、断面係数を半分にした値である。",
      "エ": "75 N/㎟なら50 kN・mを要し、両支点から荷重点までのどちら側で求めても20 kN・mを超えない。",
      "オ": "15 kNに４mを掛けると60 kN・mになるが４mの腕を掛けるのは左反力５kNである。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/kenchikushi2/2019-annual-gakka-III/q02.webp"
    ],
    "imageAltTexts": [
      "公式問題の構造 問2の本文・図表・選択肢"
    ],
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gakka3_4.pdf#page=2",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人 建築技術教育普及センター 令和元年二級建築士試験 学科（建築構造）。",
    "license": "JAEIC-owner-approved-staging",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "kenchikushi2-2019-annual-gakka-III-q03",
    "exam": "kenchikushi2",
    "year": 2019,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 3,
    "type": "multiple-choice",
    "category": "曲げモーメント図と荷重",
    "topicTags": [
      "構造",
      "曲げモーメント図と荷重"
    ],
    "difficulty": 3,
    "question": "曲げモーメント図と荷重（公式問題の問3）",
    "choices": {
      "ア": "原本の選択肢 1",
      "イ": "原本の選択肢 2",
      "ウ": "原本の選択肢 3",
      "エ": "原本の選択肢 4",
      "オ": "原本の選択肢 5"
    },
    "answer": "イ",
    "officialAnswerNumber": "2",
    "explanation": "左端区間と右端区間の曲げモーメント図の傾きから反力は8/3 kN、10/3 kN。合計6 kNがP+2Pに等しいのでP=2 kN。支点反力の和と下向き荷重の和を等しくする鉛直方向のつり合いを用いる。",
    "choiceExplanations": {
      "ア": "Ｐ＝１なら鉛直荷重は１＋２＝３kNで支点反力の和に３kN不足する。",
      "イ": "左右の端部の傾きから求めた反力の和は（８＋10）÷３＝６kNなので３Ｐ＝６からＰ＝２kNとなる。",
      "ウ": "Ｐ＝３なら合計９kNとなり反力の和を３kN超える。",
      "エ": "Ｐ＝４なら合計12 kNで、曲げモーメント図から得る反力合計の２倍になる。",
      "オ": "Ｐ＝５なら合計15 kNで６kNの反力とはつり合わない。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/kenchikushi2/2019-annual-gakka-III/q03.webp"
    ],
    "imageAltTexts": [
      "公式問題の構造 問3の本文・図表・選択肢"
    ],
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gakka3_4.pdf#page=3",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人 建築技術教育普及センター 令和元年二級建築士試験 学科（建築構造）。",
    "license": "JAEIC-owner-approved-staging",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "kenchikushi2-2019-annual-gakka-III-q04",
    "exam": "kenchikushi2",
    "year": 2019,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 4,
    "type": "multiple-choice",
    "category": "静定ラーメンの反力とせん断力",
    "topicTags": [
      "構造",
      "静定ラーメンの反力とせん断力"
    ],
    "difficulty": 3,
    "question": "静定ラーメンの反力とせん断力（公式問題の問4）",
    "choices": {
      "ア": "原本の選択肢 1",
      "イ": "原本の選択肢 2",
      "ウ": "原本の選択肢 3",
      "エ": "原本の選択肢 4",
      "オ": "原本の選択肢 5"
    },
    "answer": "イ",
    "officialAnswerNumber": "2",
    "explanation": "水平力によるモーメント60×6を支点間距離8 mで割る。Aは下向き、Bは上向きに45 kNで、Cのせん断力の絶対値は45 kN。二つの反力が作る偶力45×８が水平力による転倒モーメントを打ち消す。",
    "choiceExplanations": {
      "ア": "Ｃで切って右側を取り出すとＢの上向き反力が残るのでせん断力を０にできない。",
      "イ": "Ａ回りのつり合いでＢは60×６÷８＝45 kN上向き、Ａは同量下向きで、Ｃのせん断力の大きさは45 kNとなる。",
      "ウ": "右向き荷重の転倒を止めるにはＢが上向きで、Ｃでもその反力を伝える必要がある。",
      "エ": "Ａ上向き、Ｂ下向きでは水平力と同じ時計回りのモーメントが生じる。",
      "オ": "両支点とも上向きでは鉛直力の合計が90 kNになり下向きの外力がないのでつり合わない。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/kenchikushi2/2019-annual-gakka-III/q04.webp"
    ],
    "imageAltTexts": [
      "公式問題の構造 問4の本文・図表・選択肢"
    ],
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gakka3_4.pdf#page=4",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人 建築技術教育普及センター 令和元年二級建築士試験 学科（建築構造）。",
    "license": "JAEIC-owner-approved-staging",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "kenchikushi2-2019-annual-gakka-III-q05",
    "exam": "kenchikushi2",
    "year": 2019,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 5,
    "type": "multiple-choice",
    "category": "静定トラスの零部材",
    "topicTags": [
      "構造",
      "静定トラスの零部材"
    ],
    "difficulty": 3,
    "question": "静定トラスの零部材（公式問題の問5）",
    "choices": {
      "ア": "原本の選択肢 1",
      "イ": "原本の選択肢 2",
      "ウ": "原本の選択肢 3",
      "エ": "原本の選択肢 4",
      "オ": "原本の選択肢 5"
    },
    "answer": "エ",
    "officialAnswerNumber": "4",
    "explanation": "外力のかからない節点に、一直線上にない2本だけが集まる場合、力のつり合いから両方の軸力は0です。AとCの左下の2本がこれに当たり、Aはさらに上弦材の途中の節点で中央の縦材が0になります。Bは左上で荷重と縦材がともに鉛直なので、そこにつながる水平材の軸力が0です。よって順に3本、1本、2本です。",
    "choiceExplanations": {
      "ア": "Ａは左下節点に外力がなく直交する縦材と横材だけでも２本が零部材である。",
      "イ": "Ｂの左上の荷重と縦材は鉛直なので、水平な上弦材には軸力が生じない。",
      "ウ": "Ａでは左下の２本に加え上中央の縦材も０で、Ｃでも左下の２本が０になる。",
      "エ": "Ａは左下の２本と中央縦材、Ｂは左上の水平材、Ｃは左下の２本で順に３、１、２本となる。",
      "オ": "Ｂは左下に斜材があるため縦材の力を受けて下弦材にも軸力が生じ、零部材は左上の１本だけである。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/kenchikushi2/2019-annual-gakka-III/q05.webp"
    ],
    "imageAltTexts": [
      "公式問題の構造 問5の本文・図表・選択肢"
    ],
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gakka3_4.pdf#page=5",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人 建築技術教育普及センター 令和元年二級建築士試験 学科（建築構造）。",
    "license": "JAEIC-owner-approved-staging",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "kenchikushi2-2019-annual-gakka-III-q06",
    "exam": "kenchikushi2",
    "year": 2019,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 6,
    "type": "multiple-choice",
    "category": "柱の座屈長さ",
    "topicTags": [
      "構造",
      "柱の座屈長さ"
    ],
    "difficulty": 3,
    "question": "柱の座屈長さ（公式問題の問6）",
    "choices": {
      "ア": "原本の選択肢 1",
      "イ": "原本の選択肢 2",
      "ウ": "原本の選択肢 3",
      "エ": "原本の選択肢 4",
      "オ": "原本の選択肢 5"
    },
    "answer": "ア",
    "officialAnswerNumber": "1",
    "explanation": "両端ピン、ピン・固定、途中に水平支持のある両端ピンについて、支持条件に応じた有効長さを比較するとA、B、Cの順。Ａは1.5l、Ｂは両端の拘束から約0.7×２l＝1.4l、Ｃは中間で横移動を止めるためlとなる。",
    "choiceExplanations": {
      "ア": "水平移動を拘束したＡは1.5l、Ｂは約0.7×２l、Ｃは中央で分けたlなのでＡ＞Ｂ＞Ｃ。",
      "イ": "Ｂは一端固定により２lの約７割が有効でＡの1.5lより短い。",
      "ウ": "実長だけではＢが長いが一端の回転拘束により約1.4lとなる。",
      "エ": "Ａは両端ピンで全長が座屈長さとなり、中央を支えたＣより長い。",
      "オ": "Ｃは中央の横移動が止まるので座屈長さはlとなりＢの約1.4lに届かない。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/kenchikushi2/2019-annual-gakka-III/q06.webp"
    ],
    "imageAltTexts": [
      "公式問題の構造 問6の本文・図表・選択肢"
    ],
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gakka3_4.pdf#page=5",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人 建築技術教育普及センター 令和元年二級建築士試験 学科（建築構造）。",
    "license": "JAEIC-owner-approved-staging",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "kenchikushi2-2019-annual-gakka-III-q07",
    "exam": "kenchikushi2",
    "year": 2019,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 7,
    "type": "multiple-choice",
    "category": "地上部分の地震力",
    "topicTags": [
      "構造",
      "地上部分の地震力"
    ],
    "difficulty": 3,
    "question": "地上部分の地震力（公式問題の問7）",
    "choices": {
      "ア": "原本の選択肢 1",
      "イ": "原本の選択肢 2",
      "ウ": "原本の選択肢 3",
      "エ": "原本の選択肢 4",
      "オ": "原本の選択肢 5"
    },
    "answer": "オ",
    "officialAnswerNumber": "5",
    "explanation": "地表面粗度区分は風速の高さ方向の分布に関係する。地震力では重さや振動特性、地盤条件を確認する。地表近くの建物や樹木が風を弱める影響を表す区分なので、地震動を左右する地盤種別とは用途が異なる。",
    "choiceExplanations": {
      "ア": "高さが変わると設計用の一次固有周期が変わり、振動特性係数にも影響し得る。",
      "イ": "地震力は建物に作用する慣性力なので地震用の積載荷重も重量に含める。",
      "ウ": "同じ高さでも構造種別で剛性が異なり、固有周期の略算に反映する。",
      "エ": "地盤の特性周期と建物の固有周期の関係から振動特性係数を決める。",
      "オ": "地表面粗度は地表の障害物による風速の低下を扱う区分で、地震力算定の地盤種別とは別である。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/kenchikushi2/2019-annual-gakka-III/q07.webp"
    ],
    "imageAltTexts": [
      "公式問題の構造 問7の本文・図表・選択肢"
    ],
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gakka3_4.pdf#page=6",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人 建築技術教育普及センター 令和元年二級建築士試験 学科（建築構造）。",
    "license": "JAEIC-owner-approved-staging",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "kenchikushi2-2019-annual-gakka-III-q08",
    "exam": "kenchikushi2",
    "year": 2019,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 8,
    "type": "multiple-choice",
    "category": "積雪荷重と風圧力",
    "topicTags": [
      "構造",
      "積雪荷重と風圧力"
    ],
    "difficulty": 3,
    "question": "積雪荷重と風圧力（公式問題の問8）",
    "choices": {
      "ア": "原本の選択肢 1",
      "イ": "原本の選択肢 2",
      "ウ": "原本の選択肢 3",
      "エ": "原本の選択肢 4",
      "オ": "原本の選択肢 5"
    },
    "answer": "ウ",
    "officialAnswerNumber": "3",
    "explanation": "公式正答は3。多雪区域の積雪荷重を組み合わせる場合は、長期計算用と地震時用で係数を区別する。出題当時の基準では長期の積雪時は積雪荷重の0.7倍、地震時は0.35倍を固定荷重・積載荷重に加える。",
    "choiceExplanations": {
      "ア": "出題当時の倉庫業用倉庫の床では実際の値が小さくても3900 N/㎡を下限とする。",
      "イ": "吹きだまりで一部の部材に荷重が集中するので平均的な積雪だけでは危険側になる。",
      "ウ": "出題当時の地震時の組合せは積雪荷重の0.35倍で、0.7倍は長期積雪時に使う。",
      "エ": "屋根ふき材に作用する局部的な風の吸引も考えるため構造体とは個別に算定する。",
      "オ": "風上の開口から風が吹き込み室内の圧力が外の静圧より高くなる。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/kenchikushi2/2019-annual-gakka-III/q08.webp"
    ],
    "imageAltTexts": [
      "公式問題の構造 問8の本文・図表・選択肢"
    ],
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gakka3_4.pdf#page=6",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人 建築技術教育普及センター 令和元年二級建築士試験 学科（建築構造）。",
    "license": "JAEIC-owner-approved-staging",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "kenchikushi2-2019-annual-gakka-III-q09",
    "exam": "kenchikushi2",
    "year": 2019,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 9,
    "type": "multiple-choice",
    "category": "地盤と基礎の用語",
    "topicTags": [
      "構造",
      "地盤と基礎の用語"
    ],
    "difficulty": 3,
    "question": "地盤と基礎の用語（公式問題の問9）",
    "choices": {
      "ア": "原本の選択肢 1",
      "イ": "原本の選択肢 2",
      "ウ": "原本の選択肢 3",
      "エ": "原本の選択肢 4",
      "オ": "原本の選択肢 5"
    },
    "answer": "イ",
    "officialAnswerNumber": "2",
    "explanation": "砂質地盤で上向きの浸透流により砂粒が噴き上がる現象はボイリング。ヒービングは掘削底などの地盤の盛り上がりをいう。軟弱粘土で掘削外側の土の重さにより底面が押し上げられるのが後者の例である。",
    "choiceExplanations": {
      "ア": "杭より周囲の土が大きく沈むと杭を下向きに引く負の摩擦力が働く。",
      "イ": "上向きの水流が砂の水中重量を支え粒子を浮かせるのがボイリングである。",
      "ウ": "粘土は水を通しにくいため載荷後も少しずつ間隙水が抜けて圧密する。",
      "エ": "繰返しの揺れで間隙水圧が上がり砂粒間の力が失われるのが液状化である。",
      "オ": "直接基礎は杭を介さず基礎底面で直下の地盤に荷重を分散する。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/kenchikushi2/2019-annual-gakka-III/q09.webp"
    ],
    "imageAltTexts": [
      "公式問題の構造 問9の本文・図表・選択肢"
    ],
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gakka3_4.pdf#page=6",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人 建築技術教育普及センター 令和元年二級建築士試験 学科（建築構造）。",
    "license": "JAEIC-owner-approved-staging",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "kenchikushi2-2019-annual-gakka-III-q10",
    "exam": "kenchikushi2",
    "year": 2019,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 10,
    "type": "multiple-choice",
    "category": "木造の開口部材",
    "topicTags": [
      "構造",
      "木造の開口部材"
    ],
    "difficulty": 3,
    "question": "木造の開口部材（公式問題の問10）",
    "choices": {
      "ア": "原本の選択肢 1",
      "イ": "原本の選択肢 2",
      "ウ": "原本の選択肢 3",
      "エ": "原本の選択肢 4",
      "オ": "原本の選択肢 5"
    },
    "answer": "エ",
    "officialAnswerNumber": "4",
    "explanation": "まぐさは開口上部を支える水平材。襖や障子の上端を案内する溝がある水平材は鴨居。上部の壁の重さを左右の柱へ伝えるのがまぐさで、建具を動かすための鴨居は足元の敷居と対になる。",
    "choiceExplanations": {
      "ア": "切妻の端で屋根勾配に沿い下地の端を覆うのが破風板である。",
      "イ": "無目は鴨居や敷居に似た位置に付けるが建具を走らせる溝がない。",
      "ウ": "両側の屋根の勾配が違うと隅木が平面の角を二等分せず振れ隅木になる。",
      "エ": "溝で襖や障子の上を案内するのは鴨居で、まぐさは開口上の荷重を左右に伝える。",
      "オ": "玄関の土間から床へ上がる段差の前面を化粧材で納めるのが上がり框である。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/kenchikushi2/2019-annual-gakka-III/q10.webp"
    ],
    "imageAltTexts": [
      "公式問題の構造 問10の本文・図表・選択肢"
    ],
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gakka3_4.pdf#page=7",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人 建築技術教育普及センター 令和元年二級建築士試験 学科（建築構造）。",
    "license": "JAEIC-owner-approved-staging",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "kenchikushi2-2019-annual-gakka-III-q11",
    "exam": "kenchikushi2",
    "year": 2019,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 11,
    "type": "multiple-choice",
    "category": "木質構造のボルト接合",
    "topicTags": [
      "構造",
      "木質構造のボルト接合"
    ],
    "difficulty": 3,
    "question": "木質構造のボルト接合（公式問題の問11）",
    "choices": {
      "ア": "原本の選択肢 1",
      "イ": "原本の選択肢 2",
      "ウ": "原本の選択肢 3",
      "エ": "原本の選択肢 4",
      "オ": "原本の選択肢 5"
    },
    "answer": "エ",
    "officialAnswerNumber": "4",
    "explanation": "ボルトの間隔は繊維方向に対する荷重方向に応じて取る。割裂などの破壊を防ぐため、加力方向を無視できない。木材は繊維に沿って割れやすいため、ボルト孔から材端や縁までの距離も確保する。",
    "choiceExplanations": {
      "ア": "先に木が割れるとボルトの曲げ変形を利用できず急激に耐力を失う。",
      "イ": "釘頭が深く入ると頭の下に残る合板が薄くなり抜け落ちやすい。",
      "ウ": "ドリフトピンにはナットや座金がなく降伏後に引き寄せる効果を見込めない。",
      "エ": "繊維に沿って割れやすい木材では荷重が繊維と平行か直角かで必要なボルト間隔が変わる。",
      "オ": "ねじの谷で断面が小さくなるため釘のような大きな曲げ変形を期待しにくい。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/kenchikushi2/2019-annual-gakka-III/q11.webp"
    ],
    "imageAltTexts": [
      "公式問題の構造 問11の本文・図表・選択肢"
    ],
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gakka3_4.pdf#page=7",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人 建築技術教育普及センター 令和元年二級建築士試験 学科（建築構造）。",
    "license": "JAEIC-owner-approved-staging",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "kenchikushi2-2019-annual-gakka-III-q12",
    "exam": "kenchikushi2",
    "year": 2019,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 12,
    "type": "multiple-choice",
    "category": "木材の曲げと横座屈",
    "topicTags": [
      "構造",
      "木材の曲げと横座屈"
    ],
    "difficulty": 3,
    "question": "木材の曲げと横座屈（公式問題の問12）",
    "choices": {
      "ア": "原本の選択肢 1",
      "イ": "原本の選択肢 2",
      "ウ": "原本の選択肢 3",
      "エ": "原本の選択肢 4",
      "オ": "原本の選択肢 5"
    },
    "answer": "ア",
    "officialAnswerNumber": "1",
    "explanation": "幅が狭く、せいが大きい曲げ材では横方向への変形やねじりが起きやすい。材幅が大きいほど横座屈しやすいという記述は逆。圧縮側が横に逃げるのを補剛材で拘束すれば横座屈を抑えられる。",
    "choiceExplanations": {
      "ア": "幅が狭くせいが高い梁は横方向に曲がりやすく圧縮縁が横に逃げやすい。",
      "イ": "支点近くの引張縁の切欠きは繊維に沿う割裂を招くため深さを材せいの３分の１以下に抑える。",
      "ウ": "実際のトラスでは接合部の変形や荷重位置のずれで軸力のほか曲げも生じる。",
      "エ": "継手は断面が欠けて力を伝えにくいので大きな応力を避ける。",
      "オ": "床が大きくゆがむと離れた耐力壁まで水平力を伝えにくい。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/kenchikushi2/2019-annual-gakka-III/q12.webp"
    ],
    "imageAltTexts": [
      "公式問題の構造 問12の本文・図表・選択肢"
    ],
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gakka3_4.pdf#page=7",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人 建築技術教育普及センター 令和元年二級建築士試験 学科（建築構造）。",
    "license": "JAEIC-owner-approved-staging",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "kenchikushi2-2019-annual-gakka-III-q13",
    "exam": "kenchikushi2",
    "year": 2019,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 13,
    "type": "multiple-choice",
    "category": "壁式鉄筋コンクリート造の耐力壁",
    "topicTags": [
      "構造",
      "壁式鉄筋コンクリート造の耐力壁"
    ],
    "difficulty": 3,
    "question": "壁式鉄筋コンクリート造の耐力壁（公式問題の問13）",
    "choices": {
      "ア": "原本の選択肢 1",
      "イ": "原本の選択肢 2",
      "ウ": "原本の選択肢 3",
      "エ": "原本の選択肢 4",
      "オ": "原本の選択肢 5"
    },
    "answer": "ウ",
    "officialAnswerNumber": "3",
    "explanation": "壁量に算入する壁には長さだけでなく高さに対する長さの要件もある。高さ200 cmに対して長さ45 cmの壁を算入する扱いが不適当。高さの４分の１は50 cmなので45 cmでは５cm足りない。",
    "choiceExplanations": {
      "ア": "設問の２階建ての構造部分に18 N/㎟の設計基準強度を確保している。",
      "イ": "階高３mの20分の１は15 cmとなり設問の壁厚はこの割合を満たす。",
      "ウ": "高さ200 cmの４分の１は50 cmで、幅45 cmでは高さに対する壁長が足りない。",
      "エ": "プレキャスト部材同士を緊結すれば接合部を通じて基礎梁が一体で働く。",
      "オ": "安全性を構造計算で確認した条件なので仕様のみで梁せいの不足とはいえない。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/kenchikushi2/2019-annual-gakka-III/q13.webp"
    ],
    "imageAltTexts": [
      "公式問題の構造 問13の本文・図表・選択肢"
    ],
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gakka3_4.pdf#page=8",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人 建築技術教育普及センター 令和元年二級建築士試験 学科（建築構造）。",
    "license": "JAEIC-owner-approved-staging",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "kenchikushi2-2019-annual-gakka-III-q14",
    "exam": "kenchikushi2",
    "year": 2019,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 14,
    "type": "multiple-choice",
    "category": "鉄筋の定着と付着",
    "topicTags": [
      "構造",
      "鉄筋の定着と付着"
    ],
    "difficulty": 3,
    "question": "鉄筋の定着と付着（公式問題の問14）",
    "choices": {
      "ア": "原本の選択肢 1",
      "イ": "原本の選択肢 2",
      "ウ": "原本の選択肢 3",
      "エ": "原本の選択肢 4",
      "オ": "原本の選択肢 5"
    },
    "answer": "ウ",
    "officialAnswerNumber": "3",
    "explanation": "梁主筋と梁のコンクリートの間の力の伝達が付着。主筋端部が柱から引き抜けないようにするのが定着。例えば主筋の端を折り曲げてフックを設けるのは、端部の抜出しを防ぐための定着の工夫である。",
    "choiceExplanations": {
      "ア": "大きい軸圧縮力は圧縮縁の圧壊を早め曲げ変形の余裕を減らす。",
      "イ": "スラブの一部が梁と一体で曲げに抵抗するので有効幅をフランジとみなす。",
      "ウ": "梁内で主筋の力を周囲に伝えるのが付着、柱内で梁主筋の引抜きに抵抗するのが定着である。",
      "エ": "別途たわみ等を確かめない場合は有効長さの10分の１を超えるせいで剛性を確保する。",
      "オ": "引張側では早期にひび割れが入るため引張力は原則として鉄筋に負担させる。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/kenchikushi2/2019-annual-gakka-III/q14.webp"
    ],
    "imageAltTexts": [
      "公式問題の構造 問14の本文・図表・選択肢"
    ],
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gakka3_4.pdf#page=8",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人 建築技術教育普及センター 令和元年二級建築士試験 学科（建築構造）。",
    "license": "JAEIC-owner-approved-staging",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "kenchikushi2-2019-annual-gakka-III-q15",
    "exam": "kenchikushi2",
    "year": 2019,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 15,
    "type": "multiple-choice",
    "category": "柱梁接合部の帯筋",
    "topicTags": [
      "構造",
      "柱梁接合部の帯筋"
    ],
    "difficulty": 3,
    "question": "柱梁接合部の帯筋（公式問題の問15）",
    "choices": {
      "ア": "原本の選択肢 1",
      "イ": "原本の選択肢 2",
      "ウ": "原本の選択肢 3",
      "エ": "原本の選択肢 4",
      "オ": "原本の選択肢 5"
    },
    "answer": "ア",
    "officialAnswerNumber": "1",
    "explanation": "柱梁接合部内の帯筋は、柱の隣接部分との間隔の関係だけでなく、接合部に適用される間隔の上限も満たす必要がある。出題当時の原則では150 mm以下かつ隣接部の２倍以下なので200 mmまで広げられない。",
    "choiceExplanations": {
      "ア": "柱梁接合部は隣接する柱の帯筋間隔の２倍以下でも出題当時の上限150 mmを超えられない。",
      "イ": "短辺方向の方が支点間が短く荷重を多く負担するので鉄筋量も増える。",
      "ウ": "D35以上は継手で伝える力が大きく付着に頼る重ね継手を原則避ける。",
      "エ": "圧縮鉄筋はコンクリートのクリープ変形を抑え地震で曲げが反転したときも役立つ。",
      "オ": "鉄筋径の差が大きいと均一な加熱と加圧が難しくなる。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/kenchikushi2/2019-annual-gakka-III/q15.webp"
    ],
    "imageAltTexts": [
      "公式問題の構造 問15の本文・図表・選択肢"
    ],
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gakka3_4.pdf#page=8",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人 建築技術教育普及センター 令和元年二級建築士試験 学科（建築構造）。",
    "license": "JAEIC-owner-approved-staging",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "kenchikushi2-2019-annual-gakka-III-q16",
    "exam": "kenchikushi2",
    "year": 2019,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 16,
    "type": "multiple-choice",
    "category": "鉄骨部材の局部座屈",
    "topicTags": [
      "構造",
      "鉄骨部材の局部座屈"
    ],
    "difficulty": 3,
    "question": "鉄骨部材の局部座屈（公式問題の問16）",
    "choices": {
      "ア": "原本の選択肢 1",
      "イ": "原本の選択肢 2",
      "ウ": "原本の選択肢 3",
      "エ": "原本の選択肢 4",
      "オ": "原本の選択肢 5"
    },
    "answer": "エ",
    "officialAnswerNumber": "4",
    "explanation": "板が幅に比べて薄いほど局部座屈しやすい。幅厚比や径厚比が大きいと座屈しにくいという説明は逆。柱全体が曲がる場合と異なり、断面を構成するフランジやウェブの一部が波打つように変形する。",
    "choiceExplanations": {
      "ア": "柱せいの2.5倍以上の根巻き高さを取ると支圧で曲げを伝える距離を確保できる。",
      "イ": "引張側のボルト孔部分は引張力を伝えられず有効な断面が減る。",
      "ウ": "柱の有効細長比を200以下に制限するのは圧縮による全体座屈を抑えるためである。",
      "エ": "同じ幅なら板が薄いほど幅厚比が増し面外にたわみやすいため局部座屈しやすい。",
      "オ": "集中荷重でウェブがつぶれないようスチフナと周囲の有効部分を合わせて圧縮を検討する。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/kenchikushi2/2019-annual-gakka-III/q16.webp"
    ],
    "imageAltTexts": [
      "公式問題の構造 問16の本文・図表・選択肢"
    ],
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gakka3_4.pdf#page=9",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人 建築技術教育普及センター 令和元年二級建築士試験 学科（建築構造）。",
    "license": "JAEIC-owner-approved-staging",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "kenchikushi2-2019-annual-gakka-III-q17",
    "exam": "kenchikushi2",
    "year": 2019,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 17,
    "type": "multiple-choice",
    "category": "鉄骨接合と隅肉溶接",
    "topicTags": [
      "構造",
      "鉄骨接合と隅肉溶接"
    ],
    "difficulty": 3,
    "question": "鉄骨接合と隅肉溶接（公式問題の問17）",
    "choices": {
      "ア": "原本の選択肢 1",
      "イ": "原本の選択肢 2",
      "ウ": "原本の選択肢 3",
      "エ": "原本の選択肢 4",
      "オ": "原本の選択肢 5"
    },
    "answer": "エ",
    "officialAnswerNumber": "4",
    "explanation": "等脚の隅肉溶接ののど厚は、直角二等辺三角形の斜辺までの高さに相当する。一般に隅肉サイズの約0.707倍。脚長をsとすれば斜辺は√２sであり、三角形の面積から高さはs÷√２と求められる。",
    "choiceExplanations": {
      "ア": "作用曲げが小さくても梁の降伏曲げの半分を設計の下限にして継手の余力を保つ。",
      "イ": "溶接で部材が拘束される前に高力ボルトで摩擦面を締め付ける場合は両者の耐力を加算できる。",
      "ウ": "角で溶接を止めずサイズの２倍回して隅に終端の欠陥が集中するのを避ける。",
      "エ": "等脚なら脚長を√２で割るのでのど厚はサイズの約７割で半分より大きい。",
      "オ": "浮き錆を取り除いて粗い赤錆面を残すことで出題当時のすべり係数0.45を見込む。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/kenchikushi2/2019-annual-gakka-III/q17.webp"
    ],
    "imageAltTexts": [
      "公式問題の構造 問17の本文・図表・選択肢"
    ],
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gakka3_4.pdf#page=9",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人 建築技術教育普及センター 令和元年二級建築士試験 学科（建築構造）。",
    "license": "JAEIC-owner-approved-staging",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "kenchikushi2-2019-annual-gakka-III-q18",
    "exam": "kenchikushi2",
    "year": 2019,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 18,
    "type": "multiple-choice",
    "category": "木造の火打材と構造計画",
    "topicTags": [
      "構造",
      "木造の火打材と構造計画"
    ],
    "difficulty": 3,
    "question": "木造の火打材と構造計画（公式問題の問18）",
    "choices": {
      "ア": "原本の選択肢 1",
      "イ": "原本の選択肢 2",
      "ウ": "原本の選択肢 3",
      "エ": "原本の選択肢 4",
      "オ": "原本の選択肢 5"
    },
    "answer": "ウ",
    "officialAnswerNumber": "3",
    "explanation": "火打材は床組・小屋梁組の平面内の変形を抑え、水平力の伝達を助ける。鉛直荷重による曲げたわみの抑制を目的とする記述が不適当。隅に三角形を作るため床が平行四辺形にゆがみにくくなる。",
    "choiceExplanations": {
      "ア": "小梁のたわみを抑えるとスラブの支持位置が下がりにくくひび割れを防げる。",
      "イ": "ピロティ階に変形が集中しやすいので急なせん断破壊を避け床で力を分配する。",
      "ウ": "隅を斜めに結ぶ火打材は床の平面形を保ち、梁の鉛直曲げ剛性を直接増す部材ではない。",
      "エ": "壁が耐力を発揮する前に接合部が壊れると水平力を基礎に伝えられない。",
      "オ": "筋かいの軸部が先に降伏すれば伸びによって地震エネルギーを吸収できる。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/kenchikushi2/2019-annual-gakka-III/q18.webp"
    ],
    "imageAltTexts": [
      "公式問題の構造 問18の本文・図表・選択肢"
    ],
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gakka3_4.pdf#page=10",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人 建築技術教育普及センター 令和元年二級建築士試験 学科（建築構造）。",
    "license": "JAEIC-owner-approved-staging",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "kenchikushi2-2019-annual-gakka-III-q19",
    "exam": "kenchikushi2",
    "year": 2019,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 19,
    "type": "multiple-choice",
    "category": "耐震設計の剛性率",
    "topicTags": [
      "構造",
      "耐震設計の剛性率"
    ],
    "difficulty": 3,
    "question": "耐震設計の剛性率（公式問題の問19）",
    "choices": {
      "ア": "原本の選択肢 1",
      "イ": "原本の選択肢 2",
      "ウ": "原本の選択肢 3",
      "エ": "原本の選択肢 4",
      "オ": "原本の選択肢 5"
    },
    "answer": "オ",
    "officialAnswerNumber": "5",
    "explanation": "剛性率が小さい階は他の階に比べて変形しやすく、損傷が集中しやすい。大きいほど損傷しやすいとする点が誤り。層間変形角の逆数を全階のその平均で割るので、変形角の大きい階ほど値が下がる。",
    "choiceExplanations": {
      "ア": "地震力に強さで対抗するほか塑性変形でエネルギーを吸収する設計がある。",
      "イ": "大地震では部材の損傷を許しても倒壊を防ぎ人命を守ることが目標となる。",
      "ウ": "周期は質量と剛性の比の平方根に比例し剛性が同じなら重いほど長い。",
      "エ": "重心と剛心が離れるほど同じ水平力でもねじりモーメントが増す。",
      "オ": "剛性率は層間変形角の逆数を用いるので値が小さい階に変形が集中する。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/kenchikushi2/2019-annual-gakka-III/q19.webp"
    ],
    "imageAltTexts": [
      "公式問題の構造 問19の本文・図表・選択肢"
    ],
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gakka3_4.pdf#page=10",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人 建築技術教育普及センター 令和元年二級建築士試験 学科（建築構造）。",
    "license": "JAEIC-owner-approved-staging",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "kenchikushi2-2019-annual-gakka-III-q20",
    "exam": "kenchikushi2",
    "year": 2019,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 20,
    "type": "multiple-choice",
    "category": "木材の木裏と木表",
    "topicTags": [
      "構造",
      "木材の木裏と木表"
    ],
    "difficulty": 3,
    "question": "木材の木裏と木表（公式問題の問20）",
    "choices": {
      "ア": "原本の選択肢 1",
      "イ": "原本の選択肢 2",
      "ウ": "原本の選択肢 3",
      "エ": "原本の選択肢 4",
      "オ": "原本の選択肢 5"
    },
    "answer": "ア",
    "officialAnswerNumber": "1",
    "explanation": "板の面は丸太のどちらに向いていたかで呼び、樹皮側が木表、樹心側が木裏です。木表・木裏は面の向き、辺材は丸太の外側の材の部分、丸身は製材後の縁に残った丸太の曲面を指します。",
    "choiceExplanations": {
      "ア": "板目や追柾の板の樹皮に近い面は木表で、樹心に近い面が木裏です。樹皮側の面を木裏とした対応が逆です。",
      "イ": "繊維が材の長手方向に平行でないと、材の途中で繊維が側面などに抜け、木目が途切れて見えます。この状態を目切れといいます。",
      "ウ": "丸太から角材や板を取るとき、縁の一部を削り切らず元の曲面や樹皮が残った部分が丸身です。仕上げられた矩形断面の角が欠けた形に見えます。",
      "エ": "枯れた枝が幹に取り込まれた死節は、周りの組織と連続していません。乾燥などで抜けやすく、木材の欠点となります。",
      "オ": "樹幹の外側で樹心を囲む辺材は、生きた樹木で水を通す役割を持ちます。心材のような着色は一般に見られず、立木では含水率が高い部分です。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/kenchikushi2/2019-annual-gakka-III/q20.webp"
    ],
    "imageAltTexts": [
      "公式問題の構造 問20の本文・図表・選択肢"
    ],
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gakka3_4.pdf#page=11",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人 建築技術教育普及センター 令和元年二級建築士試験 学科（建築構造）。",
    "license": "JAEIC-owner-approved-staging",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "kenchikushi2-2019-annual-gakka-III-q21",
    "exam": "kenchikushi2",
    "year": 2019,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 21,
    "type": "multiple-choice",
    "category": "コンクリートの各種強度",
    "topicTags": [
      "構造",
      "コンクリートの各種強度"
    ],
    "difficulty": 3,
    "question": "コンクリートの各種強度（公式問題の問21）",
    "choices": {
      "ア": "原本の選択肢 1",
      "イ": "原本の選択肢 2",
      "ウ": "原本の選択肢 3",
      "エ": "原本の選択肢 4",
      "オ": "原本の選択肢 5"
    },
    "answer": "イ",
    "officialAnswerNumber": "2",
    "explanation": "品質基準強度は設計基準強度と耐久設計基準強度を比較して設定する。設計基準強度が品質基準強度より大きいという記述が不適当。両方の要求を満たすには二つの値のうち大きい方を採用するからである。",
    "choiceExplanations": {
      "ア": "製造時のばらつきで強度が下振れしても所要強度を満たすよう割増しする。",
      "イ": "品質基準強度は設計と耐久の基準の大きい方なので設計基準強度未満にはならない。",
      "ウ": "供用期間が長いほど中性化などが進む期間も長く緻密な組織が必要となる。",
      "エ": "同じ種類の骨材など同条件なら高強度のコンクリートは同じ応力に対してひずみが小さい。",
      "オ": "曲げでは引張側のひび割れが支配するため圧縮ほど大きな応力度に耐えられない。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/kenchikushi2/2019-annual-gakka-III/q21.webp"
    ],
    "imageAltTexts": [
      "公式問題の構造 問21の本文・図表・選択肢"
    ],
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gakka3_4.pdf#page=11",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人 建築技術教育普及センター 令和元年二級建築士試験 学科（建築構造）。",
    "license": "JAEIC-owner-approved-staging",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "kenchikushi2-2019-annual-gakka-III-q22",
    "exam": "kenchikushi2",
    "year": 2019,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 22,
    "type": "multiple-choice",
    "category": "コンクリートの細骨材率",
    "topicTags": [
      "構造",
      "コンクリートの細骨材率"
    ],
    "difficulty": 3,
    "question": "コンクリートの細骨材率（公式問題の問22）",
    "choices": {
      "ア": "原本の選択肢 1",
      "イ": "原本の選択肢 2",
      "ウ": "原本の選択肢 3",
      "エ": "原本の選択肢 4",
      "オ": "原本の選択肢 5"
    },
    "answer": "オ",
    "officialAnswerNumber": "5",
    "explanation": "細骨材率は全骨材の絶対容積に占める細骨材の絶対容積の比。表から290÷(290+390)×100で約42.6％となる。分母は細骨材と粗骨材の合計だけで水やセメントの体積は含めない。",
    "choiceExplanations": {
      "ア": "細骨材の表乾質量740 kgを290 Lで割ると約2.55 kg/Lで数値はg/㎤と同じになる。",
      "イ": "水セメント比は質量比で180÷300×100＝60％である。",
      "ウ": "合計955 Lと１㎥との差45 Lが空気なので体積の4.5％である。",
      "エ": "１㎥に含む水、セメント、細骨材、粗骨材の質量を加えると2280 kgになる。",
      "オ": "細骨材率の分母は全骨材の絶対容積680 L、分子は290 Lなので質量による41.1％は使えない。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/kenchikushi2/2019-annual-gakka-III/q22.webp"
    ],
    "imageAltTexts": [
      "公式問題の構造 問22の本文・図表・選択肢"
    ],
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gakka3_4.pdf#page=12",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人 建築技術教育普及センター 令和元年二級建築士試験 学科（建築構造）。",
    "license": "JAEIC-owner-approved-staging",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "kenchikushi2-2019-annual-gakka-III-q23",
    "exam": "kenchikushi2",
    "year": 2019,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 23,
    "type": "multiple-choice",
    "category": "鋼材の比重と弾性",
    "topicTags": [
      "構造",
      "鋼材の比重と弾性"
    ],
    "difficulty": 3,
    "question": "鋼材の比重と弾性（公式問題の問23）",
    "choices": {
      "ア": "原本の選択肢 1",
      "イ": "原本の選択肢 2",
      "ウ": "原本の選択肢 3",
      "エ": "原本の選択肢 4",
      "オ": "原本の選択肢 5"
    },
    "answer": "ア",
    "officialAnswerNumber": "1",
    "explanation": "鋼材の密度はおよそ7.85 g/cm³、アルミニウム材はおよそ2.7 g/cm³。比は約3であり、1.5ではない。同体積の部材を作ると質量も密度に比例して鋼材が約2.9倍になる。",
    "choiceExplanations": {
      "ア": "同じ体積なら鋼はアルミニウムの7.85÷2.7≒2.9倍の重さである。",
      "イ": "ひずみは約100÷205000なので長さ10000 mmを掛けると伸びは約4.9 mmとなる。",
      "ウ": "熱間圧延時に表面が酸化し緻密な皮膜が残ると鋼面と外気を隔てる。",
      "エ": "SD345の数字は引張強さでなく降伏点又は耐力の下限345 N/㎟を示す。",
      "オ": "普通鋼では種類が変わっても弾性域の応力とひずみの比例定数はほぼ共通である。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/kenchikushi2/2019-annual-gakka-III/q23.webp"
    ],
    "imageAltTexts": [
      "公式問題の構造 問23の本文・図表・選択肢"
    ],
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gakka3_4.pdf#page=12",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人 建築技術教育普及センター 令和元年二級建築士試験 学科（建築構造）。",
    "license": "JAEIC-owner-approved-staging",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "kenchikushi2-2019-annual-gakka-III-q24",
    "exam": "kenchikushi2",
    "year": 2019,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 24,
    "type": "multiple-choice",
    "category": "建築用の高分子材料",
    "topicTags": [
      "構造",
      "建築用の高分子材料"
    ],
    "difficulty": 3,
    "question": "建築用の高分子材料（公式問題の問24）",
    "choices": {
      "ア": "原本の選択肢 1",
      "イ": "原本の選択肢 2",
      "ウ": "原本の選択肢 3",
      "エ": "原本の選択肢 4",
      "オ": "原本の選択肢 5"
    },
    "answer": "エ",
    "officialAnswerNumber": "4",
    "explanation": "押出法ポリスチレンフォームの主な利点は断熱性。耐火性が高いことを採用理由とする記述が不適当。内部の細かな独立気泡が熱の移動を抑える一方、火災時に形状や強度を維持する性能は別に評価する。",
    "choiceExplanations": {
      "ア": "ゴムの間に鋼板を挟むと鉛直に縮みにくく水平方向にはせん断変形できる。",
      "イ": "硬質塩化ビニルは水でさびず軽いため雨樋や配管に向く。",
      "ウ": "エポキシ樹脂は硬化時に収縮しにくく補修した隙間で接着を保ちやすい。",
      "エ": "発泡した内部の気体が熱を伝えにくくするが樹脂そのものは高熱で変形する。",
      "オ": "瞬間接着剤は被着面の微量の水分が重合開始のきっかけになる。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/kenchikushi2/2019-annual-gakka-III/q24.webp"
    ],
    "imageAltTexts": [
      "公式問題の構造 問24の本文・図表・選択肢"
    ],
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gakka3_4.pdf#page=13",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人 建築技術教育普及センター 令和元年二級建築士試験 学科（建築構造）。",
    "license": "JAEIC-owner-approved-staging",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "kenchikushi2-2019-annual-gakka-III-q25",
    "exam": "kenchikushi2",
    "year": 2019,
    "season": "annual",
    "session": "gakka-III",
    "qNumber": 25,
    "type": "multiple-choice",
    "category": "建築材料とガラス",
    "topicTags": [
      "構造",
      "建築材料とガラス"
    ],
    "difficulty": 3,
    "question": "建築材料とガラス（公式問題の問25）",
    "choices": {
      "ア": "原本の選択肢 1",
      "イ": "原本の選択肢 2",
      "ウ": "原本の選択肢 3",
      "エ": "原本の選択肢 4",
      "オ": "原本の選択肢 5"
    },
    "answer": "オ",
    "officialAnswerNumber": "5",
    "explanation": "合わせガラスはガラスの間に中間膜を挟む。中空層に面した低放射膜で断熱性を高める説明はLow-E複層ガラスに対応する。中間膜は破損時もガラス片を保持し飛散や脱落を抑える役割を持つ。",
    "choiceExplanations": {
      "ア": "水分があると銅よりイオン化しやすい鉄が溶け出して電食が生じる。",
      "イ": "ALCは無機質で燃えにくく多数の気泡が熱の移動を抑える。",
      "ウ": "せっこうの結晶水は加熱時に熱を奪うが一般品は吸湿や局部衝撃に弱い。",
      "エ": "しっくいの消石灰は空気中の二酸化炭素と反応して硬化する。",
      "オ": "中空層側の膜で放射を抑えるのはLow-E複層ガラスで、合わせガラスは中間膜で板を接着する。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/kenchikushi2/2019-annual-gakka-III/q25.webp"
    ],
    "imageAltTexts": [
      "公式問題の構造 問25の本文・図表・選択肢"
    ],
    "sourcePdfUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gakka3_4.pdf#page=13",
    "sourceAnswerUrl": "https://www.jaeic.or.jp/assets/pdf/shiken/2k/2k-mondai/2k-2019-1st-gokakukijun.pdf",
    "sourceAttribution": "出典：公益財団法人 建築技術教育普及センター 令和元年二級建築士試験 学科（建築構造）。",
    "license": "JAEIC-owner-approved-staging",
    "lastUpdated": "2026-11-19"
  }
];
