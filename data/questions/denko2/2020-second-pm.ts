import type { Question } from "@/lib/questions/types";

export const DENKO2_2020_SECOND_PM: Question[] = [
  {
    "id": "denko2-2020-second-pm-q1",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 1,
    "type": "multiple-choice",
    "category": "電気理論・配電",
    "topicTags": [
      "a−b間の電圧"
    ],
    "difficulty": 3,
    "question": "図のような直流回路で，a–b間の電圧［V］は。",
    "choices": {
      "ア": "10",
      "イ": "20",
      "ウ": "30",
      "エ": "40"
    },
    "answer": "イ",
    "officialAnswerNumber": "ロ",
    "explanation": "aの接地点を0 Vとすると、上端は＋100 V、下端は−100 Vである。二つの抵抗には200 V÷(20 Ω＋30 Ω)＝4 Aが流れる。上端から20 Ωの抵抗で80 V下がるため、bは＋20 Vとなる。したがってa–b間の電圧は20 Vである。",
    "choiceExplanations": {
      "ア": "合計の電源電圧は200 Vで、上側の抵抗で80 V下がるので、100 Vとの差は10 Vにならない。",
      "イ": "aは接地されて0 V。そこから見て上端は100 Vで、bでは80 V下がって20 Vになる。",
      "ウ": "下側の抵抗30 Ωでの電圧降下は4×30＝120 Vであり、端子間の電圧は20 Vとなる。",
      "エ": "a–b間は二つの抵抗にかかる電圧の差ではない。中点aの高さ100 Vからの差で求める。"
    },
    "hasImage": true,
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=5",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19",
    "imageUrls": [
      "/questions/denko2/transcribed/2020-second-pm-q1-1.webp"
    ],
    "imageAltTexts": [
      "左には100 Vの直流電源が二つ直列で、中点aを接地している。右には上から20 Ωと30 Ωが直列で、その中点がb。"
    ]
  },
  {
    "id": "denko2-2020-second-pm-q2",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 2,
    "type": "multiple-choice",
    "category": "電気理論・配電",
    "topicTags": [
      "同材質の銅線の抵抗比"
    ],
    "difficulty": 3,
    "question": "A，B 2本の同材質の銅線がある。Aは直径1.6 mm，長さ100 m，Bは直径3.2 mm，長さ50 mである。Aの抵抗はBの抵抗の何倍か。",
    "choices": {
      "ア": "1",
      "イ": "2",
      "ウ": "4",
      "エ": "8"
    },
    "answer": "エ",
    "officialAnswerNumber": "ニ",
    "explanation": "同じ材質では、電線が長いほど電流が通りにくくなり、断面積が大きいほど通りやすくなります。Aの長さはBの100÷50＝2倍です。Aの直径はBの1.6÷3.2＝1/2で、円の面積は直径の二乗に比例するから断面積はBの1/4です。Aの抵抗は長さで2倍、断面積で4倍になり、2×4＝8倍なのでエです。",
    "choiceExplanations": {
      "ア": "1倍になるのは抵抗が等しいときです。AはBより長くて細く、どちらの違いもAの抵抗を大きくします。",
      "イ": "2倍は長さ100 mと50 mの比だけです。Aの断面積がBより小さいことも計算に入れます。",
      "ウ": "4倍はAの断面積がBの1/4であることだけを反映しています。Aは長さも2倍あります。",
      "エ": "同じ材質では抵抗は長さに比例し、断面積に反比例します。両方を使うと2÷(1/4)＝8倍です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=5",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denko2-2020-second-pm-q3",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 3,
    "type": "multiple-choice",
    "category": "電気理論・配電",
    "topicTags": [
      "接触抵抗で生じる熱量"
    ],
    "difficulty": 3,
    "question": "電線の接続不良により，接続点の接触抵抗が0.2 Ωとなった。この電線に10 Aの電流が流れると，接続点から1時間に発生する熱量［kJ］は。\nただし，接触抵抗の値は変化しないものとする。",
    "choices": {
      "ア": "72",
      "イ": "144",
      "ウ": "288",
      "エ": "576"
    },
    "answer": "ア",
    "officialAnswerNumber": "イ",
    "explanation": "つなぎ目の抵抗に電流が流れると熱が発生します。電流をI、抵抗をRとすると1秒当たりの発熱量はI²Rで、10²×0.2＝20 Wです。1 Wは1秒当たり1 Jなので、1時間を3,600秒に直して20×3,600＝72,000 Jと求めます。1,000 Jが1 kJなので、答えは72 kJのアです。",
    "choiceExplanations": {
      "ア": "接触部の発熱は毎秒20Jで、3600秒では72000Jとなる。",
      "イ": "144kJには同じ抵抗と電流で2時間の通電が必要。",
      "ウ": "288kJは電流を20Aにしたときの値で、10Aなら発熱はその4分の1。",
      "エ": "毎秒20Jで576kJを得るには28800秒、つまり8時間かかる。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=5",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denko2-2020-second-pm-q4",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 4,
    "type": "multiple-choice",
    "category": "電気理論・配電",
    "topicTags": [
      "直列交流回路の力率"
    ],
    "difficulty": 3,
    "question": "図のような交流回路で，電源電圧204 V，抵抗の両端の電圧が180 V，リアクタンスの両端の電圧が96 Vであるとき，負荷の力率［%］は。",
    "choices": {
      "ア": "35",
      "イ": "47",
      "ウ": "65",
      "エ": "88"
    },
    "answer": "エ",
    "officialAnswerNumber": "ニ",
    "explanation": "同じ電流Iが直列の抵抗とコイルに流れます。抵抗の電圧は電流と同じタイミングで変わるため、実際に消費する電力は180×Iです。回路全体の電圧と電流を掛けた皮相電力は204×Iです。力率はこの二つの電力の割合なので、Iを約分して180÷204×100≒88％となり、エです。コイルの96 Vは電流とタイミングが90°ずれているので、180 Vにそのまま足しません。",
    "choiceExplanations": {
      "ア": "力率35％なら抵抗分の電圧は204×0.35＝71.4Vとなり180Vに合わない。",
      "イ": "96÷204はリアクタンス側の電圧比。",
      "ウ": "65％なら同相成分が132.6Vとなり抵抗の180Vに足りない。",
      "エ": "180÷204≒0.882を百分率で表した値。"
    },
    "hasImage": true,
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=5",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19",
    "imageUrls": [
      "/questions/denko2/transcribed/2020-second-pm-q4-1.webp"
    ],
    "imageAltTexts": [
      "204 Vの交流電源に抵抗とコイルが直列につながる。抵抗両端は180 V、誘導性リアクタンス両端は96 V。"
    ]
  },
  {
    "id": "denko2-2020-second-pm-q5",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 5,
    "type": "multiple-choice",
    "category": "電気理論・配電",
    "topicTags": [
      "三相Y結線の線間電圧"
    ],
    "difficulty": 3,
    "question": "図のような三相負荷に三相交流電圧を加えたとき，各線に15 Aの電流が流れた。線間電圧 E［V］は。\n\n【注】本問題の計算で√2，√3及び円周率πを使用する場合の数値は次によること。 √2＝1.41，√3＝1.73，π＝3.14",
    "choices": {
      "ア": "150",
      "イ": "212",
      "ウ": "260",
      "エ": "300"
    },
    "answer": "ウ",
    "officialAnswerNumber": "ハ",
    "explanation": "図では同じ10 Ωの抵抗三つの片端を中心につなぎ、Y結線を作っています。各抵抗に15 Aが流れるので、中心と外側の線の間の相電圧は15×10＝150 Vです。外側の二本の線の電圧は交流の波のタイミングが120°違うため、その差である線間電圧は相電圧の√3倍です。150×√3≒260 Vなのでウです。",
    "choiceExplanations": {
      "ア": "150 Vは抵抗一つの両端、つまり外側の一本と中心との間の相電圧です。",
      "イ": "212 Vは150 Vを√2倍した値です。√2は正弦波の実効値と最大値の換算で、ここは線と線の間を求めます。",
      "ウ": "Y結線では位相が120°ずれた二つの相電圧の差を取るので、150√3≒260 Vです。",
      "エ": "外側の二線の相電圧は180°のずれではありません。150 Vを二倍する計算にはなりません。"
    },
    "hasImage": true,
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=5",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19",
    "imageUrls": [
      "/questions/denko2/transcribed/2020-second-pm-q5-1.webp"
    ],
    "imageAltTexts": [
      "三相3線式で、負荷の各相は10 Ωの星形結線。各線に15 Aが流れ、各線間の電圧をEとする。"
    ]
  },
  {
    "id": "denko2-2020-second-pm-q6",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 6,
    "type": "multiple-choice",
    "category": "電気理論・配電",
    "topicTags": [
      "単相2線式配線の電圧降下"
    ],
    "difficulty": 3,
    "question": "図のように，電線のこう長12 mの配線により，消費電力1 600 Wの抵抗負荷に電力を供給した結果，負荷の両端の電圧は100 Vであった。配線における電圧降下［V］は。\nただし，電線の電気抵抗は長さ1 000 m当たり5.0 Ωとする。",
    "choices": {
      "ア": "1",
      "イ": "2",
      "ウ": "3",
      "エ": "4"
    },
    "answer": "イ",
    "officialAnswerNumber": "ロ",
    "explanation": "負荷電流は1,600÷100=16 A。電線は往復24 mで抵抗は0.12 Ω。電圧降下は16×0.12=1.92 V。負荷までの距離は12mだが、帰りの線にも同じ電流が流れ、同じだけ電圧が下がる。",
    "choiceExplanations": {
      "ア": "片道だけで計算すると約1 Vになる。",
      "イ": "2本の電線を合計すると約2 V。",
      "ウ": "3Vの降下には16Aで約0.19Ωが必要だが、往復の抵抗は0.12Ωしかない。",
      "エ": "往復の降下をさらに2倍する必要はない。"
    },
    "hasImage": true,
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=6",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19",
    "imageUrls": [
      "/questions/denko2/transcribed/2020-second-pm-q6-1.webp"
    ],
    "imageAltTexts": [
      "単相2線式電源から負荷までの往線・復線は各12 m。抵抗負荷の端子間は100 Vで、消費電力は1 600 W。"
    ]
  },
  {
    "id": "denko2-2020-second-pm-q7",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 7,
    "type": "multiple-choice",
    "category": "電気理論・配電",
    "topicTags": [
      "単相3線式の電力損失"
    ],
    "difficulty": 3,
    "question": "図のような単相3線式回路で，電線1線当たりの抵抗が0.1 Ω，抵抗負荷に流れる電流がともに20 Aのとき，この電線路の電力損失［W］は。",
    "choices": {
      "ア": "40",
      "イ": "69",
      "ウ": "80",
      "エ": "120"
    },
    "answer": "ウ",
    "officialAnswerNumber": "ハ",
    "explanation": "単相3線式で二つの負荷に同じ20 Aが流れると、中性線では互いに反対向きの電流が打ち消し合い、20−20＝0 Aです。導線1本で熱として失う電力はI²Rなので、外側の二本は各20²×0.1＝40 W、中性線は0 Wです。線路全体では40＋0＋40＝80 Wとなり、ウが正解です。",
    "choiceExplanations": {
      "ア": "40 Wは20 Aが流れる外側の線一本だけの損失です。反対側の線でも40 Wを失います。",
      "イ": "69 Wは、この線路で損失が生じる二本の値を合計した結果より小さくなります。",
      "ウ": "中性線は電流0 Aで損失も0 Wです。外側二本の40 Wを足すと80 Wになります。",
      "エ": "120 Wは三本全部で40 Wずつ失うとした値です。中性線では負荷電流が打ち消し合います。"
    },
    "hasImage": true,
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=6",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19",
    "imageUrls": [
      "/questions/denko2/transcribed/2020-second-pm-q7-1.webp"
    ],
    "imageAltTexts": [
      "単相3線式の各線の抵抗は0.1 Ω。両外線と中性線の間に抵抗負荷が一つずつあり、いずれの負荷電流も20 A。"
    ]
  },
  {
    "id": "denko2-2020-second-pm-q8",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 8,
    "type": "multiple-choice",
    "category": "電気理論・配電",
    "topicTags": [
      "金属管内の電線の許容電流"
    ],
    "difficulty": 3,
    "question": "金属管内の電線の許容電流",
    "choices": {
      "ア": "原本の（イ）",
      "イ": "原本の（ロ）",
      "ウ": "原本の（ハ）",
      "エ": "原本の（ニ）"
    },
    "answer": "イ",
    "officialAnswerNumber": "ロ",
    "explanation": "許容電流は、電線が熱くなりすぎずに流し続けられる電流です。3.5 mm²の軟銅線の基準値は37 Aですが、同じ金属管の中に4本を収めると熱が逃げにくくなります。設問指定の電流減少係数0.63を基準値に掛けると37×0.63＝23.31 Aです。最も近い23 Aは原本のロ、この画面のイです。",
    "choiceExplanations": {
      "ア": "19 Aは、3.5 mm²の基準値37 Aに指定の係数を掛けた値より小さくなります。",
      "イ": "37 A×0.63＝23.31 Aなので、最も近い23 Aを選びます。",
      "ウ": "31 Aは、断面積5.5 mm²の基準値49 Aに同じ係数を掛けた場合の値に近くなります。",
      "エ": "49 Aは断面積5.5 mm²の基準値です。設問は3.5 mm²で、管に収める条件も反映します。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/denko2/2020-second-pm/q08.webp"
    ],
    "imageAltTexts": [
      "令和2年度下期午後 問8 金属管内の電線の許容電流の原文・選択肢"
    ],
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=6",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denko2-2020-second-pm-q9",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 9,
    "type": "multiple-choice",
    "category": "電気理論・配電",
    "topicTags": [
      "電動機を接続した低圧屋内幹線"
    ],
    "difficulty": 3,
    "question": "電動機を接続した低圧屋内幹線",
    "choices": {
      "ア": "原本の（イ）",
      "イ": "原本の（ロ）",
      "ウ": "原本の（ハ）",
      "エ": "原本の（ニ）"
    },
    "answer": "イ",
    "officialAnswerNumber": "ロ",
    "explanation": "幹線は複数の機器へ電気を送る共通の配線です。電動機5台の定格電流の合計は12×5＝60 Aです。設問の需要率80％を適用すると48 Aになります。この設問では需要率を反映した電動機電流が50 A以下なので、その値に1.25を掛けて幹線に必要な許容電流を求めます。48×1.25＝60 Aとなり、原本のロ、この画面のイです。",
    "choiceExplanations": {
      "ア": "48 Aは需要率まで反映した値です。電動機のための1.25倍の補正が残っています。",
      "イ": "12×5×0.8×1.25＝60 Aです。定格電流の単純合計と同じ数字ですが、需要率と補正の両方を使います。",
      "ウ": "66 Aは、需要率を掛ける前の60 Aを使って1.1倍した値です。",
      "エ": "75 Aは60 Aの1.25倍です。設問の需要率80％が抜けています。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/denko2/2020-second-pm/q09.webp"
    ],
    "imageAltTexts": [
      "令和2年度下期午後 問9 電動機を接続した低圧屋内幹線の原文・選択肢"
    ],
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=6",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denko2-2020-second-pm-q10",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 10,
    "type": "multiple-choice",
    "category": "施工・法規・検査",
    "topicTags": [
      "低圧分岐回路の遮断器・電線・コンセント"
    ],
    "difficulty": 3,
    "question": "低圧分岐回路の遮断器・電線・コンセント",
    "choices": {
      "ア": "原本の（イ）",
      "イ": "原本の（ロ）",
      "ウ": "原本の（ハ）",
      "エ": "原本の（ニ）"
    },
    "answer": "ウ",
    "officialAnswerNumber": "ハ",
    "explanation": "分岐回路を選ぶときは、まず遮断器の定格を見て、電線の太さとコンセントの定格をそれぞれ確認します。設問の40 Aの配線用遮断器には断面積8 mm²の軟銅線を使え、コンセントの定格30 Aは許される30 A以上40 A以下の範囲に入ります。この組合せは原本のハ、この画面のウです。",
    "choiceExplanations": {
      "ア": "遮断器が20 Aで、兼用ではない30 Aのコンセントを使う組合せは定格の範囲を外れます。",
      "イ": "30 Aの配線用遮断器に使う軟銅単線は直径2.6 mm以上が必要です。2.0 mmでは足りません。",
      "ウ": "40 Aの遮断器に対し、8 mm²の電線と30 Aのコンセントはどちらも条件を満たします。",
      "エ": "30 Aの遮断器に、定格15 Aのコンセントを2個付けても各コンセントの必要な定格は満たせません。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/denko2/2020-second-pm/q10.webp"
    ],
    "imageAltTexts": [
      "令和2年度下期午後 問10 低圧分岐回路の遮断器・電線・コンセントの原文・選択肢"
    ],
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=7",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denko2-2020-second-pm-q11",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 11,
    "type": "multiple-choice",
    "category": "電気機器・材料・工具",
    "topicTags": [
      "金属管が集まる場所で通線を助ける器具"
    ],
    "difficulty": 3,
    "question": "金属管が集まる場所で通線を助ける器具",
    "choices": {
      "ア": "原本の（イ）",
      "イ": "原本の（ロ）",
      "ウ": "原本の（ハ）",
      "エ": "原本の（ニ）"
    },
    "answer": "イ",
    "officialAnswerNumber": "ロ",
    "explanation": "長い金属管に電線を通したり、複数の管が集まる所で電線の向きを変えたりするときは、途中で手を入れて電線を引ける箱があると作業しやすくなります。そのために用いる箱がプルボックスです。通線を助ける器具を問うので原本のロ、この画面のイです。",
    "choiceExplanations": {
      "ア": "分電盤は電気を枝分かれさせ、遮断器などで各回路を保護する機器です。",
      "イ": "プルボックスを開けて電線を引き出せるため、長い配管や管が集まる場所で通線しやすくなります。",
      "ウ": "フィクスチュアスタッドは照明のような器具を取り付けるための支持部品です。",
      "エ": "スイッチボックスは壁などにスイッチを収める箱です。多数の管から電線を引くための箱とは役割が異なります。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/denko2/2020-second-pm/q11.webp"
    ],
    "imageAltTexts": [
      "令和2年度下期午後 問11 金属管が集まる場所で通線を助ける器具の原文・選択肢"
    ],
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=7",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denko2-2020-second-pm-q12",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 12,
    "type": "multiple-choice",
    "category": "電気機器・材料・工具",
    "topicTags": [
      "絶縁物の最高許容温度"
    ],
    "difficulty": 3,
    "question": "絶縁物の最高許容温度が最も高いものは。",
    "choices": {
      "ア": "600 V架橋ポリエチレン絶縁ビニルシースケーブル（CV）",
      "イ": "600 V二種ビニル絶縁電線（HIV）",
      "ウ": "600 Vビニル絶縁ビニルシースケーブル丸形（VVR）",
      "エ": "600 Vビニル絶縁電線（IV）"
    },
    "answer": "ア",
    "officialAnswerNumber": "イ",
    "explanation": "電線の絶縁物は、銅線を覆って電気が漏れるのを防ぐ材料です。ケーブル全体を守る外側のシースと区別します。選択肢の絶縁物の最高許容温度は、CVの架橋ポリエチレンが90 ℃、HIVの耐熱ビニルが75 ℃、VVRとIVのビニルが60 ℃です。最も高いCVのアが正解です。",
    "choiceExplanations": {
      "ア": "CVの心線を覆う架橋ポリエチレンの最高許容温度は90 ℃で、四つの中で最も高い値です。",
      "イ": "HIVの耐熱ビニルは75 ℃までで、普通のビニルより高いもののCVには及びません。",
      "ウ": "VVRではビニルが心線を絶縁します。外側のシースと区別し、心線側の60 ℃を比べます。",
      "エ": "IVは普通のビニルで心線を絶縁する電線で、絶縁物の最高許容温度は60 ℃です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=7",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denko2-2020-second-pm-q13",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 13,
    "type": "multiple-choice",
    "category": "電気機器・材料・工具",
    "topicTags": [
      "ねじなし電線管の曲げ加工"
    ],
    "difficulty": 3,
    "question": "ねじなし電線管の曲げ加工",
    "choices": {
      "ア": "原本の（イ）",
      "イ": "原本の（ロ）",
      "ウ": "原本の（ハ）",
      "エ": "原本の（ニ）"
    },
    "answer": "エ",
    "officialAnswerNumber": "ニ",
    "explanation": "ねじなし電線管は金属の管です。管の向きを変えるために曲げるときは、管を受ける溝があるパイプベンダを使います。溝で支えながら曲げるため、管がつぶれにくくなります。切断、研磨、締付け用の工具と区別すると、原本のニ、この画面のエです。",
    "choiceExplanations": {
      "ア": "トーチランプは炎で材料を加熱する道具です。ねじなし電線管を曲げる指定の工具はパイプベンダです。",
      "イ": "ディスクグラインダは円盤を回し、金属などを切ったり削ったりする工具です。",
      "ウ": "パイプレンチは管や継手をつかんで回し、ねじを締めたり緩めたりする工具です。",
      "エ": "パイプベンダは電線管を支え、管がつぶれにくいように曲げる工具です。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/denko2/2020-second-pm/q13.webp"
    ],
    "imageAltTexts": [
      "令和2年度下期午後 問13 ねじなし電線管の曲げ加工の原文・選択肢"
    ],
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=7",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denko2-2020-second-pm-q14",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 14,
    "type": "multiple-choice",
    "category": "電気機器・材料・工具",
    "topicTags": [
      "三相誘導電動機の同期速度"
    ],
    "difficulty": 3,
    "question": "定格周波数60 Hz，極数4の低圧三相かご形誘導電動機の同期速度［min⁻¹］は。",
    "choices": {
      "ア": "1 200",
      "イ": "1 500",
      "ウ": "1 800",
      "エ": "3 000"
    },
    "answer": "ウ",
    "officialAnswerNumber": "ハ",
    "explanation": "同期速度は、モーターの中で電気によってできる磁界が1分間に何回転するかです。4極はN極とS極の組が2組なので、交流が2周期進む間に磁界が1回転します。60 Hzは1秒に60周期で、磁界は60÷2＝30回転毎秒です。1分では30×60＝1,800回転でウです。かご形誘導電動機の実際の回転は負荷をかけると同期速度より少し遅くなります。",
    "choiceExplanations": {
      "ア": "60 Hzで1,200 min⁻¹になるのは6極。",
      "イ": "1,500 min⁻¹は50 Hz・4極の組合せ。",
      "ウ": "120×60÷4=1,800 min⁻¹。",
      "エ": "3,000 min⁻¹は50 Hz・2極の組合せ。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=7",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denko2-2020-second-pm-q15",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 15,
    "type": "multiple-choice",
    "category": "電気機器・材料・工具",
    "topicTags": [
      "漏電遮断器内の零相変流器"
    ],
    "difficulty": 3,
    "question": "漏電遮断器内の零相変流器",
    "choices": {
      "ア": "原本の（イ）",
      "イ": "原本の（ロ）",
      "ウ": "原本の（ハ）",
      "エ": "原本の（ニ）"
    },
    "answer": "エ",
    "officialAnswerNumber": "ニ",
    "explanation": "零相変流器は、漏電遮断器の中で回路を出入りする電線をまとめて囲むセンサーです。普段は出ていく電流と戻る電流が打ち消し合います。一部の電流が大地へ漏れると戻る電流が減り、差が生まれます。この差から地絡電流を検出するので、原本のニ、この画面のエです。",
    "choiceExplanations": {
      "ア": "不足電圧は電圧が下がることです。零相変流器で検出する量は電流の差です。",
      "イ": "電線同士が触れる短絡では大きな電流が流れます。零相変流器が直接見るのは往復の電流の差です。",
      "ウ": "過電圧は電圧が上がりすぎることです。このセンサーは漏れた電流を見つけます。",
      "エ": "大地へ電流が流れると回路の往路と復路に差ができるため、地絡を検出できます。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/denko2/2020-second-pm/q15.webp"
    ],
    "imageAltTexts": [
      "令和2年度下期午後 問15 漏電遮断器内の零相変流器の原文・選択肢"
    ],
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=7",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denko2-2020-second-pm-q16",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 16,
    "type": "multiple-choice",
    "category": "電気機器・材料・工具",
    "topicTags": [
      "曲がった管路材料の識別"
    ],
    "difficulty": 3,
    "question": "写真に示す材料の名称は。",
    "choices": {
      "ア": "ユニバーサル",
      "イ": "ノーマルベンド",
      "ウ": "ベンダ",
      "エ": "カップリング"
    },
    "answer": "イ",
    "officialAnswerNumber": "ロ",
    "explanation": "写真には、金属管が大きな弧を描いて約90°曲がる部材が写っています。配管の向きを変えながら電線を無理なく通すために取り付けるノーマルベンドなのでイです。ユニバーサルはふたを外して通線しやすい曲がり用の部材です。ベンダは管を曲げる工具、カップリングは管同士をつなぐ継手です。",
    "choiceExplanations": {
      "ア": "ユニバーサルは管の向きを変えるときに使う継手で、ふたを開けて中から通線できます。",
      "イ": "管の一部として配管の向きをゆるやかに約90°変える部材なので、ノーマルベンドと分かります。",
      "ウ": "ベンダは直線の管を曲げて加工するための工具です。曲がり部分に取り付けられる材料は写真のノーマルベンドです。",
      "エ": "カップリングは同じ方向に伸びる管の端と端を接続する継手です。写真のような曲がりを持ちません。"
    },
    "hasImage": true,
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=8",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19",
    "imageUrls": [
      "/questions/denko2/transcribed/2020-second-pm-q16-1.webp"
    ],
    "imageAltTexts": [
      "銀色の管が半径の大きな弧を描くように約90度曲がっており、両端に止めねじがある。"
    ]
  },
  {
    "id": "denko2-2020-second-pm-q17",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 17,
    "type": "multiple-choice",
    "category": "電気機器・材料・工具",
    "topicTags": [
      "写真のコンデンサの用途"
    ],
    "difficulty": 3,
    "question": "写真に示す機器の用途は。",
    "choices": {
      "ア": "回路の力率を改善する。",
      "イ": "地絡電流を検出する。",
      "ウ": "ネオン放電灯を点灯させる。",
      "エ": "水銀灯の放電を安定させる。"
    },
    "answer": "ア",
    "officialAnswerNumber": "イ",
    "explanation": "銘板の「40 μF」は、電荷をためる性質を表す静電容量の単位です。三相200 V用のこの機器は進相コンデンサで、モーターなどで電流の変化が電圧より遅れる分を補い、同じ有効電力をより小さい電流で送れるよう力率を改善します。地絡検出や放電灯の点灯・安定に使う器具とは用途が異なるのでアです。",
    "choiceExplanations": {
      "ア": "進相コンデンサは回路の力率改善に用いる。",
      "イ": "地絡電流の検出は零相変流器の役割。",
      "ウ": "ネオン放電灯の点灯に使う機器とは異なる。",
      "エ": "水銀灯の放電を安定させる器具は安定器。"
    },
    "hasImage": true,
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=8",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19",
    "imageUrls": [
      "/questions/denko2/transcribed/2020-second-pm-q17-1.webp"
    ],
    "imageAltTexts": [
      "上部に三つの端子がある灰色の箱形の器具。銘板に三相200 Vと40 μFの記載がある。"
    ]
  },
  {
    "id": "denko2-2020-second-pm-q18",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 18,
    "type": "multiple-choice",
    "category": "電気機器・材料・工具",
    "topicTags": [
      "写真の照度測定器"
    ],
    "difficulty": 3,
    "question": "写真に示す測定器の名称は。",
    "choices": {
      "ア": "周波数計",
      "イ": "検相器",
      "ウ": "照度計",
      "エ": "クランプ形電流計"
    },
    "answer": "ウ",
    "officialAnswerNumber": "ハ",
    "explanation": "写真には光を受ける白い丸形の受光部があり、表示の「lx」はルクスと読みます。ルクスは机や床などに届いた光の明るさを表す照度の単位です。したがってウの照度計です。周波数計はHzを表示し、検相器は三相の順序を調べます。クランプ形電流計は電線を挟む輪があり、Aで電流を測ります。",
    "choiceExplanations": {
      "ア": "周波数計は電気の波が1秒に何回繰り返すかをHzで測ります。写真の表示は光の単位lxです。",
      "イ": "検相器は三相の電線をつなぐ順番を調べる計器です。写真の丸い受光部は光を受けるものです。",
      "ウ": "白く丸い受光部があり、表示に照度の単位lxが出るため、照度計と分かります。",
      "エ": "クランプ形電流計には電線を挟む開閉式の輪があり、その電線に流れる電流を測ります。"
    },
    "hasImage": true,
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=8",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19",
    "imageUrls": [
      "/questions/denko2/transcribed/2020-second-pm-q18-1.webp"
    ],
    "imageAltTexts": [
      "上部に丸く白い受光部があり、液晶画面に630 lxと表示された手持ちの測定器。"
    ]
  },
  {
    "id": "denko2-2020-second-pm-q19",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 19,
    "type": "multiple-choice",
    "category": "施工・法規・検査",
    "topicTags": [
      "電線の終端接続部の絶縁処理"
    ],
    "difficulty": 3,
    "question": "電線の終端接続部の絶縁処理",
    "choices": {
      "ア": "原本の（イ）",
      "イ": "原本の（ロ）",
      "ウ": "原本の（ハ）",
      "エ": "原本の（ニ）"
    },
    "answer": "ア",
    "officialAnswerNumber": "イ",
    "explanation": "リングスリーブで電線をつなぐと接続部分に金属が露出するため、元の被覆と同等以上の絶縁を戻します。自己融着性絶縁テープを使う場合は、テープで絶縁したあとに外側を保護テープで覆います。原本のイは自己融着性テープを2層巻くだけで外側の保護がないため、この画面のアが不適切です。",
    "choiceExplanations": {
      "ア": "自己融着性テープの外側を保護テープで覆う処理が抜けています。",
      "イ": "黒色粘着性ポリエチレン絶縁テープを半幅ずつ重ねて6層にしているので、接続部を絶縁できます。",
      "ウ": "厚さ約0.2 mmのビニルテープを6層重ねると合計約1.2 mmとなり、元の被覆に相当する厚さを確保できます。",
      "エ": "差込形コネクタは接続部を絶縁性の外装で覆うため、所定どおり差し込めばテープを追加しません。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/denko2/2020-second-pm/q19.webp"
    ],
    "imageAltTexts": [
      "令和2年度下期午後 問19 電線の終端接続部の絶縁処理の原文・選択肢"
    ],
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=8",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denko2-2020-second-pm-q20",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 20,
    "type": "multiple-choice",
    "category": "施工・法規・検査",
    "topicTags": [
      "屋内配線の場所と工事の組合せ"
    ],
    "difficulty": 3,
    "question": "屋内配線の場所と工事の組合せ",
    "choices": {
      "ア": "原本の（イ）",
      "イ": "原本の（ロ）",
      "ウ": "原本の（ハ）",
      "エ": "原本の（ニ）"
    },
    "answer": "エ",
    "officialAnswerNumber": "ニ",
    "explanation": "配線方法は、工事後に点検できるか、湿気があるかで使える場所が変わります。展開した場所は配線が見える場所です。乾燥した展開場所には金属ダクト工事を行えるので、原本のニ、この画面のエが適切です。ほかの三つは、点検できないか湿気が多いという条件が、それぞれの工事方法に合いません。",
    "choiceExplanations": {
      "ア": "金属線ぴ工事は乾燥場所でも、隠ぺいするなら点検できる場所に限られます。",
      "イ": "平形保護層工事は乾燥しており、点検できる場所に施設するため、設問の場所は合いません。",
      "ウ": "ライティングダクト工事は乾燥した場所に用います。見える場所でも湿気が多いと施設できません。",
      "エ": "乾燥し、見える位置の屋内配線であれば、金属ダクト工事を行えます。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/denko2/2020-second-pm/q20.webp"
    ],
    "imageAltTexts": [
      "令和2年度下期午後 問20 屋内配線の場所と工事の組合せの原文・選択肢"
    ],
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=8",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denko2-2020-second-pm-q21",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 21,
    "type": "multiple-choice",
    "category": "施工・法規・検査",
    "topicTags": [
      "三相200 Vルームエアコンの屋内配線"
    ],
    "difficulty": 3,
    "question": "三相200 Vルームエアコンの屋内配線",
    "choices": {
      "ア": "原本の（イ）",
      "イ": "原本の（ロ）",
      "ウ": "原本の（ハ）",
      "エ": "原本の（ニ）"
    },
    "answer": "ウ",
    "officialAnswerNumber": "ハ",
    "explanation": "住宅内の三相200 Vのルームエアコンには、出題時の技術基準で専用の電路を設けます。専用とは、そのエアコンだけに電気を送る回路という意味です。他の負荷と一緒の配線用遮断器に接続すると専用にならないので、原本のハ、この画面のウが不適切です。触れにくくする保護、漏電遮断器、配線との直接接続は、この設問で求められる条件です。",
    "choiceExplanations": {
      "ア": "簡易接触防護措置は、電路や機器に人が不用意に触れる危険を減らすための条件です。",
      "イ": "漏電遮断器は、電流が大地などに漏れたときに感電を防ぐため必要です。",
      "ウ": "エアコンには専用電路が必要です。他の負荷と配線用遮断器を共用する案は不適切です。",
      "エ": "出題された住宅内の条件では、コンセントを介さず、エアコンを屋内配線に直接接続します。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/denko2/2020-second-pm/q21.webp"
    ],
    "imageAltTexts": [
      "令和2年度下期午後 問21 三相200 Vルームエアコンの屋内配線の原文・選択肢"
    ],
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=9",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denko2-2020-second-pm-q22",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 22,
    "type": "multiple-choice",
    "category": "施工・法規・検査",
    "topicTags": [
      "金属製外箱のD種接地工事"
    ],
    "difficulty": 3,
    "question": "金属製外箱のD種接地工事",
    "choices": {
      "ア": "原本の（イ）",
      "イ": "原本の（ロ）",
      "ウ": "原本の（ハ）",
      "エ": "原本の（ニ）"
    },
    "answer": "エ",
    "officialAnswerNumber": "ニ",
    "explanation": "機器の金属製外箱を接地すると、漏電したときに外箱に触れて感電する危険を減らせます。感度電流15 mA以下、動作時間0.1秒以下の漏電遮断器によってD種接地を省ける条件からは、水気のある場所が除かれます。原本のニは水気のある場所で接地を省いているので、この画面のエが不適切です。",
    "choiceExplanations": {
      "ア": "二次側が接地されていない絶縁変圧器の二次側へ設問の条件で接続する場合は、接地工事を省略できます。",
      "イ": "200 Vの電動機外箱のD種接地に、直径1.6 mmの軟銅線は使えます。",
      "ウ": "移動式の機器用では、接地線として断面積0.75 mm²の所定の多心コードの1心を使えます。",
      "エ": "漏電遮断器の感度と動作時間が条件を満たしていても、水気のある場所ではこの省略規定を使えません。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/denko2/2020-second-pm/q22.webp"
    ],
    "imageAltTexts": [
      "令和2年度下期午後 問22 金属製外箱のD種接地工事の原文・選択肢"
    ],
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=9",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denko2-2020-second-pm-q23",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 23,
    "type": "multiple-choice",
    "category": "施工・法規・検査",
    "topicTags": [
      "金属管内の電線と電磁的不平衡"
    ],
    "difficulty": 3,
    "question": "金属管内の電線と電磁的不平衡",
    "choices": {
      "ア": "原本の（イ）",
      "イ": "原本の（ロ）",
      "ウ": "原本の（ハ）",
      "エ": "原本の（ニ）"
    },
    "answer": "ア",
    "officialAnswerNumber": "イ",
    "explanation": "交流が金属管の中を流れる電線を通ると、電線の周りに変化する磁界ができます。同じ回路の行きと戻りに当たる線を同じ管に入れると、各線の電流が打ち消し合い、金属管に余分な電流が生じて熱くなるのを抑えられます。原本のイは三相負荷の3線と単相負荷の2線を、それぞれ回路ごとに一つの管に入れるため、この画面のアが適切です。",
    "choiceExplanations": {
      "ア": "上の管には三相負荷の3線、下の管には単相負荷の2線がそろうので、管ごとに電流が打ち消し合います。",
      "イ": "同じ単相負荷へ行く電線と戻る電線が、それぞれ別の管に分かれています。",
      "ウ": "下側の負荷を構成する2本が別々の管に通されています。管ごとに電流を打ち消せません。",
      "エ": "三相負荷の3線を1本ずつ別の管に入れると、管内で3相の電流が打ち消し合いません。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/denko2/2020-second-pm/q23.webp"
    ],
    "imageAltTexts": [
      "令和2年度下期午後 問23 金属管内の電線と電磁的不平衡の原文・選択肢"
    ],
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=9",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denko2-2020-second-pm-q24",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 24,
    "type": "multiple-choice",
    "category": "施工・法規・検査",
    "topicTags": [
      "回路計の測定レンジ"
    ],
    "difficulty": 3,
    "question": "回路計（テスタ）に関する記述として，正しいものは。",
    "choices": {
      "ア": "アナログ式で交流又は直流電圧を測定する場合は，あらかじめ想定される値の直近上位のレンジを選定して使用する。",
      "イ": "抵抗を測定する場合の回路計の端子における出力電圧は，交流電圧である。",
      "ウ": "ディジタル式は電池を内蔵しているが，アナログ式は電池を必要としない。",
      "エ": "電路と大地間の抵抗測定を行った。その測定値は電路の絶縁抵抗値として使用してよい。"
    },
    "answer": "ア",
    "officialAnswerNumber": "イ",
    "explanation": "アナログ式テスタでは、選んだレンジが針で読める最大値を決めます。予想電圧が80 Vなら、例えば上限100 Vのように、予想値のすぐ上のレンジで針の振り切れを防ぎつつ読みやすくできます。抵抗測定にはアナログ式でも電池の直流を使います。電路の絶縁抵抗は、必要な試験電圧を加えられる絶縁抵抗計で測ります。アが正しい記述です。",
    "choiceExplanations": {
      "ア": "想定値の直近上位のレンジなら振り切れを避けやすい。",
      "イ": "抵抗測定は通常、内部電池から直流を流して行う。",
      "ウ": "アナログ式でも抵抗測定には電池が必要。",
      "エ": "絶縁抵抗測定には所定の試験電圧を与える計器を用いる。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=9",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denko2-2020-second-pm-q25",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 25,
    "type": "multiple-choice",
    "category": "施工・法規・検査",
    "topicTags": [
      "単相3線式屋内配線の絶縁抵抗"
    ],
    "difficulty": 3,
    "question": "単相3線式屋内配線の絶縁抵抗",
    "choices": {
      "ア": "原本の（イ）",
      "イ": "原本の（ロ）",
      "ウ": "原本の（ハ）",
      "エ": "原本の（ニ）"
    },
    "answer": "ウ",
    "officialAnswerNumber": "ハ",
    "explanation": "単相3線式100/200 Vでは、両端の電圧線同士は200 Vですが、接地した中性線と各電圧線との間は100 Vです。よって使用電圧300 V以下で、対地電圧150 V以下の区分です。出題時の省令でこの区分の絶縁抵抗の下限は、電路と大地の間も、電線相互の間も0.1 MΩです。原本のハ、この画面のウが該当します。",
    "choiceExplanations": {
      "ア": "0.2 MΩと0.4 MΩは、いずれも設問の対地電圧100 Vの区分で求められる下限より大きい値です。",
      "イ": "0.2 MΩは使用電圧が300 V以下で対地電圧が150 Vを超える区分に対応します。",
      "ウ": "対地電圧は100 Vなので、この電路の大地間・電線相互間とも下限は0.1 MΩです。",
      "エ": "電線同士で測る場合も、区分の判定は電路の対地電圧によります。下限は0.2 MΩではなく0.1 MΩです。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/denko2/2020-second-pm/q25.webp"
    ],
    "imageAltTexts": [
      "令和2年度下期午後 問25 単相3線式屋内配線の絶縁抵抗の原文・選択肢"
    ],
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=9",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denko2-2020-second-pm-q26",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 26,
    "type": "multiple-choice",
    "category": "施工・法規・検査",
    "topicTags": [
      "直読式接地抵抗計の補助接地極"
    ],
    "difficulty": 3,
    "question": "直読式接地抵抗計の補助接地極",
    "choices": {
      "ア": "原本の（イ）",
      "イ": "原本の（ロ）",
      "ウ": "原本の（ハ）",
      "エ": "原本の（ニ）"
    },
    "answer": "ア",
    "officialAnswerNumber": "イ",
    "explanation": "接地抵抗計は、測りたい接地極Eと電流極Cの間に電流を流し、途中の電位極Pで電圧を測って抵抗を求めます。電極が近すぎると、大地に電流が広がる範囲の影響を受けやすくなります。設問ではEを端にし、E・P・Cの順に一直線上で約10 mずつ離す方法が適切なので、原本のイ、この画面のアです。",
    "choiceExplanations": {
      "ア": "被測定接地極Eを端にして、電位極P、電流極Cの順に約10 mずつ離します。",
      "イ": "Eを中央にして両側に極を置くと、EとCを結ぶ測定区間の途中にPが入りません。",
      "ウ": "1 mずつでは補助極が近すぎて、大地へ電流が広がる影響が重なりやすくなります。",
      "エ": "三角形に置く方法は、設問の直読式で使うE・P・Cを一直線に置く配置とは異なります。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/denko2/2020-second-pm/q26.webp"
    ],
    "imageAltTexts": [
      "令和2年度下期午後 問26 直読式接地抵抗計の補助接地極の原文・選択肢"
    ],
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=10",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denko2-2020-second-pm-q27",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 27,
    "type": "multiple-choice",
    "category": "施工・法規・検査",
    "topicTags": [
      "導通試験の目的"
    ],
    "difficulty": 3,
    "question": "導通試験の目的として，誤っているものは。",
    "choices": {
      "ア": "電路の充電の有無を確認する。",
      "イ": "器具への結線の未接続を発見する。",
      "ウ": "電線の断線を発見する。",
      "エ": "回路の接続の正誤を判別する。"
    },
    "answer": "ア",
    "officialAnswerNumber": "イ",
    "explanation": "導通とは、電気が通る道がつながっていることです。導通試験は電源を切った電路で行い、器具の未接続や電線の断線を見つけたり、意図した端子同士がつながっているかを確かめたりします。電路が充電されているかは検電器などで確かめる別の作業なので、アが誤りです。",
    "choiceExplanations": {
      "ア": "電路が充電されているかは適切な検電器などで調べます。導通試験は電気の通り道がつながるかの確認です。",
      "イ": "結線していなければ、つながっているはずの器具の端子まで試験電流が流れず、導通がありません。",
      "ウ": "途中で電線が切れていれば、両端に試験器をつないでも電流が通らないため、断線が分かります。",
      "エ": "配線図でつながっているはずの点の導通を測れば、意図した接続ができているか確認できます。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=10",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denko2-2020-second-pm-q28",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 28,
    "type": "multiple-choice",
    "category": "施工・法規・検査",
    "topicTags": [
      "電気の保安に関する法令の役割"
    ],
    "difficulty": 3,
    "question": "電気の保安に関する法令の役割",
    "choices": {
      "ア": "原本の（イ）",
      "イ": "原本の（ロ）",
      "ウ": "原本の（ハ）",
      "エ": "原本の（ニ）"
    },
    "answer": "イ",
    "officialAnswerNumber": "ロ",
    "explanation": "電気の安全を守る法律にはそれぞれ役割があります。出題時の一般用電気工作物の定義は電気事業法にあり、技術基準を定める省令は設備の安全条件を定めます。定義をその省令によるとした原本のロ、この画面のイが誤りです。工事をする人の資格や義務は電気工事士法、製造・販売や安全表示に関する規制は電気用品安全法の役割です。",
    "choiceExplanations": {
      "ア": "電気工事士法は、工事の欠陥による災害を防ぐため、作業者の資格と義務を定めます。",
      "イ": "一般用電気工作物の定義は出題時の電気事業法にあります。設備の技術基準を定める省令とは役割が異なります。",
      "ウ": "電気用品安全法は、電気用品の製造や販売などを規制し、危険や障害の発生を防ぎます。",
      "エ": "同法に基づく所定の表示がない電気用品を電気工事に使用してはいけません。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/denko2/2020-second-pm/q28.webp"
    ],
    "imageAltTexts": [
      "令和2年度下期午後 問28 電気の保安に関する法令の役割の原文・選択肢"
    ],
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=10",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denko2-2020-second-pm-q29",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 29,
    "type": "multiple-choice",
    "category": "施工・法規・検査",
    "topicTags": [
      "特定電気用品の区分"
    ],
    "difficulty": 3,
    "question": "「電気用品安全法」において，特定電気用品の適用を受けるものは。",
    "choices": {
      "ア": "外径25 mmの金属製電線管",
      "イ": "定格電流60 Aの配線用遮断器",
      "ウ": "ケーブル配線用スイッチボックス",
      "エ": "公称断面積150 mm²の合成樹脂絶縁電線"
    },
    "answer": "イ",
    "officialAnswerNumber": "ロ",
    "explanation": "電気用品安全法施行令の別表で品目と定格範囲を照合する。選択肢では定格電流60 Aの配線用遮断器が該当する。「品目が載っているか、定格が範囲内か」の順に確認する。特定電気用品に該当する場合の表示はひし形のPSEと結び付けて覚える。",
    "choiceExplanations": {
      "ア": "電線を保護する金属管は出題当時の特定電気用品以外の区分に属する。",
      "イ": "60Aの配線用遮断器は出題当時の特定電気用品に該当し、ひし形のPSE表示を用いる。",
      "ウ": "スイッチボックスは器具を収める箱で、内部に付ける開閉器とは区分が異なる。",
      "エ": "絶縁電線でも導体断面積150mm²は出題当時の特定電気用品の対象範囲を超える。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=10",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denko2-2020-second-pm-q30",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 30,
    "type": "multiple-choice",
    "category": "施工・法規・検査",
    "topicTags": [
      "一般用電気工作物の区分"
    ],
    "difficulty": 3,
    "question": "一般用電気工作物の適用を受けるものは。\nただし，発電設備は電圧600 V以下で，同一構内に設置するものとする。",
    "choices": {
      "ア": "低圧受電で，受電電力の容量が40 kW，出力15 kWの非常用内燃力発電設備を備えた映画館",
      "イ": "高圧受電で，受電電力の容量が55 kWの機械工場",
      "ウ": "低圧受電で，受電電力の容量が40 kW，出力15 kWの太陽電池発電設備を備えた幼稚園",
      "エ": "高圧受電で，受電電力の容量が55 kWのコンビニエンスストア"
    },
    "answer": "ウ",
    "officialAnswerNumber": "ハ",
    "explanation": "出題当時の小出力発電設備の基準は、太陽電池発電設備が50 kW未満、内燃力を原動力とする火力発電設備が10 kW未満である。同じ15 kWでも、太陽電池は基準内、非常用内燃力発電設備は基準外になる。設問の電圧と設置条件では、低圧で受電し基準内の太陽電池発電設備を備える幼稚園が一般用電気工作物に該当する。",
    "choiceExplanations": {
      "ア": "低圧受電だが、内燃力発電設備の出力15 kWは10 kW未満の基準を満たさない。",
      "イ": "高圧受電のため本問の一般用電気工作物には当たらない。",
      "ウ": "低圧受電で、太陽電池発電設備の出力15 kWは50 kW未満の基準を満たす。",
      "エ": "受電電力が55 kWでも高圧受電である。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=10",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denko2-2020-second-pm-q31",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 31,
    "type": "multiple-choice",
    "category": "配線図",
    "topicTags": [
      "コンセントの刃受の配置"
    ],
    "difficulty": 3,
    "question": "①で示すコンセントの極配置（刃受）は。\n\n図は，鉄骨軽量コンクリート造店舗平屋建の配線図である。\n【注意】\n1．屋内配線の工事は，特記のある場合を除き600 Vビニル絶縁ビニルシースケーブル平形（VVF）を用いたケーブル工事である。\n2．屋内配線等の電線の本数，電線の太さ，その他，問いに直接関係のない部分等は省略又は簡略化してある。\n3．漏電遮断器は，定格感度電流30 mA，動作時間0.1秒以内のものを使用している。\n4．選択肢（答え）の写真にあるコンセント及び点滅器は，「JIS C 0303：2000 構内電気設備の配線用図記号」で示す「一般形」である。\n5．ジョイントボックスを経由する電線は，すべて接続箇所を設けている。",
    "choices": {
      "ア": "図イ",
      "イ": "図ロ",
      "ウ": "図ハ",
      "エ": "図ニ"
    },
    "answer": "イ",
    "officialAnswerNumber": "ロ",
    "explanation": "①は20 A・250 V、接地極付きのコンセントを示す。対応する刃受は、片側がL字形、反対側が横長で、その下に接地極がある図ロ。接地極の穴を下にして左右の溝を見る。横長の溝で電圧区分を絞り、もう片方の折れ曲がりで電流定格を見分ける。",
    "choiceExplanations": {
      "ア": "横長の差込口が二つ並ぶ図では、指定の20 A用のL字形がない。",
      "イ": "片側がL字形、もう一方が横長で、その下に接地極がある配置が20 A・250 V用と一致する。",
      "ウ": "縦長の差込口が二つある図で、20 A・250 Vの配置とは異なる。",
      "エ": "片側はT字形、もう一方は縦長であり、指定の250 V用の刃受とは異なる。"
    },
    "hasImage": true,
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=11",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19",
    "imageUrls": [
      "/questions/denko2/transcribed/2020-second-pm-q31-1.webp"
    ],
    "imageAltTexts": [
      "鉄骨軽量コンクリート造店舗平屋建の平面図、P-1・L-1の分電盤結線図。回路の電圧区分と①〜⑱の参照箇所を示す。"
    ],
    "choiceImageUrls": {
      "ア": "/questions/denko2/transcribed/2020-second-pm-q31-choice-1.webp",
      "イ": "/questions/denko2/transcribed/2020-second-pm-q31-choice-2.webp",
      "ウ": "/questions/denko2/transcribed/2020-second-pm-q31-choice-3.webp",
      "エ": "/questions/denko2/transcribed/2020-second-pm-q31-choice-4.webp"
    }
  },
  {
    "id": "denko2-2020-second-pm-q32",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 32,
    "type": "multiple-choice",
    "category": "配線図",
    "topicTags": [
      "配線図の器具の取付け面"
    ],
    "difficulty": 3,
    "question": "②で示す図記号の器具の取り付け場所は。\n\n図は，鉄骨軽量コンクリート造店舗平屋建の配線図である。\n【注意】\n1．屋内配線の工事は，特記のある場合を除き600 Vビニル絶縁ビニルシースケーブル平形（VVF）を用いたケーブル工事である。\n2．屋内配線等の電線の本数，電線の太さ，その他，問いに直接関係のない部分等は省略又は簡略化してある。\n3．漏電遮断器は，定格感度電流30 mA，動作時間0.1秒以内のものを使用している。\n4．選択肢（答え）の写真にあるコンセント及び点滅器は，「JIS C 0303：2000 構内電気設備の配線用図記号」で示す「一般形」である。\n5．ジョイントボックスを経由する電線は，すべて接続箇所を設けている。",
    "choices": {
      "ア": "天井面",
      "イ": "壁面",
      "ウ": "床面",
      "エ": "二重床面"
    },
    "answer": "ア",
    "officialAnswerNumber": "イ",
    "explanation": "②の矢印の先には、店舗のカウンターの上方に並ぶコンセントの一つが描かれています。円の中に平行な線が2本通り、黒塗りの半円がない記号は天井面取付けを表します。壁面、床面、二重床面の記号とは塗り分けや形で区別するので、この器具の取付け場所はアの天井面です。",
    "choiceExplanations": {
      "ア": "円の中に二本の線が通り、半分が黒塗りになっていないコンセントの記号は天井面取付けです。",
      "イ": "壁面の一般形コンセントでは記号に黒く塗った半円が付きます。矢印の②にはその印がありません。",
      "ウ": "図の②には床面取付けを表す別の枠がなく、円の中の二本線は天井取付けに対応します。",
      "エ": "二重床の中に収める器具を表す記号とは違い、②では円の二本線が天井取付けを示します。"
    },
    "hasImage": true,
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=11",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19",
    "imageUrls": [
      "/questions/denko2/transcribed/2020-second-pm-q31-1.webp"
    ],
    "imageAltTexts": [
      "鉄骨軽量コンクリート造店舗平屋建の平面図、P-1・L-1の分電盤結線図。回路の電圧区分と①〜⑱の参照箇所を示す。"
    ]
  },
  {
    "id": "denko2-2020-second-pm-q33",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 33,
    "type": "multiple-choice",
    "category": "配線図",
    "topicTags": [
      "破線で示す配線方法"
    ],
    "difficulty": 3,
    "question": "③で示す図記号の配線方法は。\n\n図は，鉄骨軽量コンクリート造店舗平屋建の配線図である。\n【注意】\n1．屋内配線の工事は，特記のある場合を除き600 Vビニル絶縁ビニルシースケーブル平形（VVF）を用いたケーブル工事である。\n2．屋内配線等の電線の本数，電線の太さ，その他，問いに直接関係のない部分等は省略又は簡略化してある。\n3．漏電遮断器は，定格感度電流30 mA，動作時間0.1秒以内のものを使用している。\n4．選択肢（答え）の写真にあるコンセント及び点滅器は，「JIS C 0303：2000 構内電気設備の配線用図記号」で示す「一般形」である。\n5．ジョイントボックスを経由する電線は，すべて接続箇所を設けている。",
    "choices": {
      "ア": "天井隠ぺい配線",
      "イ": "壁隠ぺい配線",
      "ウ": "床隠ぺい配線",
      "エ": "露出配線"
    },
    "answer": "ウ",
    "officialAnswerNumber": "ハ",
    "explanation": "③の矢印は、下側の壁沿いに二つのコンセントを結ぶ長い破線を指しています。配線図で長い破線は床の中に隠して通す床隠ぺい配線を表します。見えている壁の線や、近くの天井内を通す実線と混同しないよう、矢印の先にある配線の線種を見ます。該当するのはウです。",
    "choiceExplanations": {
      "ア": "天井隠ぺい配線の線は途中で切れない実線です。③の線は長い線分が途切れ途切れに並んでいます。",
      "イ": "壁に近い位置に描かれていても、位置だけでは壁の中の配線と判断できません。③の長い破線は床隠ぺいを示します。",
      "ウ": "③の線は長い破線なので、床下などに隠す床隠ぺい配線です。",
      "エ": "露出配線は図で短い破線で表します。③は線分が長く、床隠ぺいの記号です。"
    },
    "hasImage": true,
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=11",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19",
    "imageUrls": [
      "/questions/denko2/transcribed/2020-second-pm-q31-1.webp"
    ],
    "imageAltTexts": [
      "鉄骨軽量コンクリート造店舗平屋建の平面図、P-1・L-1の分電盤結線図。回路の電圧区分と①〜⑱の参照箇所を示す。"
    ]
  },
  {
    "id": "denko2-2020-second-pm-q34",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 34,
    "type": "multiple-choice",
    "category": "配線図",
    "topicTags": [
      "配線図で指定された管の種類"
    ],
    "difficulty": 3,
    "question": "配線図で指定された管の種類",
    "choices": {
      "ア": "原本の（イ）",
      "イ": "原本の（ロ）",
      "ウ": "原本の（ハ）",
      "エ": "原本の（ニ）"
    },
    "answer": "エ",
    "officialAnswerNumber": "ニ",
    "explanation": "④では建物から屋外の照明へ向かう配線に「CV 5.5-2C（FEP）」と書かれています。CVから2Cまでは中に通すケーブルの種類・太さ・心線数、かっこのFEPはそのケーブルを守る管です。FEPは表面が波状の波付硬質合成樹脂管なので、原本のニ、この画面のエです。",
    "choiceExplanations": {
      "ア": "硬質塩化ビニル電線管の略号はVEです。④の管の表示はFEPです。",
      "イ": "耐衝撃性硬質塩化ビニル電線管はHIVEで表します。FEPとは異なる管です。",
      "ウ": "耐衝撃性硬質塩化ビニル管の表示ではありません。④は地中の電線路に用いるFEPです。",
      "エ": "FEPは波付硬質合成樹脂管です。ケーブルはこの管に入れて保護します。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/denko2/2020-second-pm/q34.webp",
      "/questions/denko2/2020-second-pm/wiring.webp",
      "/questions/denko2/2020-second-pm/wiring-conditions.webp"
    ],
    "imageAltTexts": [
      "令和2年度下期午後 問34 配線図で指定された管の種類の原文・選択肢",
      "店舗兼平屋建ての配線図・単線結線図",
      "配線図問題の共通条件"
    ],
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=11",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denko2-2020-second-pm-q35",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 35,
    "type": "multiple-choice",
    "category": "配線図",
    "topicTags": [
      "分電盤のBE記号"
    ],
    "difficulty": 3,
    "question": "⑤で示す図記号の器具の名称は。\n\n図は，鉄骨軽量コンクリート造店舗平屋建の配線図である。\n【注意】\n1．屋内配線の工事は，特記のある場合を除き600 Vビニル絶縁ビニルシースケーブル平形（VVF）を用いたケーブル工事である。\n2．屋内配線等の電線の本数，電線の太さ，その他，問いに直接関係のない部分等は省略又は簡略化してある。\n3．漏電遮断器は，定格感度電流30 mA，動作時間0.1秒以内のものを使用している。\n4．選択肢（答え）の写真にあるコンセント及び点滅器は，「JIS C 0303：2000 構内電気設備の配線用図記号」で示す「一般形」である。\n5．ジョイントボックスを経由する電線は，すべて接続箇所を設けている。",
    "choices": {
      "ア": "配線用遮断器",
      "イ": "漏電遮断器（過負荷保護付）",
      "ウ": "モータブレーカ",
      "エ": "カットアウトスイッチ"
    },
    "answer": "イ",
    "officialAnswerNumber": "ロ",
    "explanation": "⑤の引出し線が指すのは、図のP-1分電盤の四角い枠に「BE」と書いた器具です。これは電流の流れすぎと漏電の両方を検出して電路を切る、過負荷保護付き漏電遮断器です。ひとつ左の「B」は配線用遮断器なので、文字のEの有無で見分けるとイです。",
    "choiceExplanations": {
      "ア": "配線用遮断器は図中でBと区別される。",
      "イ": "BEは過負荷保護付漏電遮断器を示す。",
      "ウ": "電動機用モータブレーカの記号ではない。",
      "エ": "カットアウトスイッチには別の記号を使う。"
    },
    "hasImage": true,
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=11",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19",
    "imageUrls": [
      "/questions/denko2/transcribed/2020-second-pm-q31-1.webp"
    ],
    "imageAltTexts": [
      "鉄骨軽量コンクリート造店舗平屋建の平面図、P-1・L-1の分電盤結線図。回路の電圧区分と①〜⑱の参照箇所を示す。"
    ]
  },
  {
    "id": "denko2-2020-second-pm-q36",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 36,
    "type": "multiple-choice",
    "category": "配線図",
    "topicTags": [
      "三相200 V回路の対地絶縁抵抗"
    ],
    "difficulty": 3,
    "question": "⑥で示す部分の電路と大地間との絶縁抵抗として，許容される最小値［MΩ］は。\n\n図は，鉄骨軽量コンクリート造店舗平屋建の配線図である。\n【注意】\n1．屋内配線の工事は，特記のある場合を除き600 Vビニル絶縁ビニルシースケーブル平形（VVF）を用いたケーブル工事である。\n2．屋内配線等の電線の本数，電線の太さ，その他，問いに直接関係のない部分等は省略又は簡略化してある。\n3．漏電遮断器は，定格感度電流30 mA，動作時間0.1秒以内のものを使用している。\n4．選択肢（答え）の写真にあるコンセント及び点滅器は，「JIS C 0303：2000 構内電気設備の配線用図記号」で示す「一般形」である。\n5．ジョイントボックスを経由する電線は，すべて接続箇所を設けている。",
    "choices": {
      "ア": "0.1",
      "イ": "0.2",
      "ウ": "0.4",
      "エ": "1.0"
    },
    "answer": "イ",
    "officialAnswerNumber": "ロ",
    "explanation": "⑥はP-1分電盤の三相3線式200 Vの分岐回路です。図の凡例でもひし形の回路記号は三相200 Vを表します。この設問での対地電圧は200 Vで、単相3線式100/200 Vの電圧線の対地電圧100 Vとは区分が異なります。使用電圧300 V以下で対地電圧150 Vを超える区分の絶縁抵抗の下限は0.2 MΩなので、イです。",
    "choiceExplanations": {
      "ア": "対地150V以下に使う下限で、図の三相200Vには不足する。",
      "イ": "使用電圧300V以下で対地電圧150V超なので下限は0.2MΩ。",
      "ウ": "使用電圧300V超の電路に適用する下限である。",
      "エ": "この回路の下限0.2MΩの5倍であり、合格するが最小値ではない。"
    },
    "hasImage": true,
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=11",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19",
    "imageUrls": [
      "/questions/denko2/transcribed/2020-second-pm-q31-1.webp"
    ],
    "imageAltTexts": [
      "鉄骨軽量コンクリート造店舗平屋建の平面図、P-1・L-1の分電盤結線図。回路の電圧区分と①〜⑱の参照箇所を示す。"
    ]
  },
  {
    "id": "denko2-2020-second-pm-q37",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 37,
    "type": "multiple-choice",
    "category": "配線図",
    "topicTags": [
      "配線図のR記号"
    ],
    "difficulty": 3,
    "question": "⑦で示す図記号の器具の名称は。\n\n図は，鉄骨軽量コンクリート造店舗平屋建の配線図である。\n【注意】\n1．屋内配線の工事は，特記のある場合を除き600 Vビニル絶縁ビニルシースケーブル平形（VVF）を用いたケーブル工事である。\n2．屋内配線等の電線の本数，電線の太さ，その他，問いに直接関係のない部分等は省略又は簡略化してある。\n3．漏電遮断器は，定格感度電流30 mA，動作時間0.1秒以内のものを使用している。\n4．選択肢（答え）の写真にあるコンセント及び点滅器は，「JIS C 0303：2000 構内電気設備の配線用図記号」で示す「一般形」である。\n5．ジョイントボックスを経由する電線は，すべて接続箇所を設けている。",
    "choices": {
      "ア": "電磁開閉器",
      "イ": "押しボタンスイッチ",
      "ウ": "リモコンリレー",
      "エ": "リモコンセレクタスイッチ"
    },
    "answer": "ウ",
    "officialAnswerNumber": "ハ",
    "explanation": "⑦の引出し線が指すのは、L-1分電盤の結線図で複数並んでいる黒い三角の記号。リモコン操作の信号を受けて照明回路などを開閉するリモコンリレーを示す。手元で操作するスイッチ、操作電圧を作るトランス、盤内で回路を切り替えるリレーの順に役割を整理する。照明回路ごとに並ぶのは最後のリレーである。",
    "choiceExplanations": {
      "ア": "黒い三角形は、L-1の負荷を遠隔で開閉するリモコンリレーを示している。",
      "イ": "黒い三角の記号から追うと負荷回路につながる。操作用の押しボタンスイッチとは役割が異なる。",
      "ウ": "分電盤に並ぶ黒い三角形は、操作信号を受けて負荷回路を開閉するリモコンリレー。",
      "エ": "⑦は照明回路を操作するスイッチ側ではなく、信号に応じてその回路を開閉する側を示している。"
    },
    "hasImage": true,
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=11",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19",
    "imageUrls": [
      "/questions/denko2/transcribed/2020-second-pm-q31-1.webp"
    ],
    "imageAltTexts": [
      "鉄骨軽量コンクリート造店舗平屋建の平面図、P-1・L-1の分電盤結線図。回路の電圧区分と①〜⑱の参照箇所を示す。"
    ]
  },
  {
    "id": "denko2-2020-second-pm-q38",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 38,
    "type": "multiple-choice",
    "category": "配線図",
    "topicTags": [
      "接地工事の種類と接地線"
    ],
    "difficulty": 3,
    "question": "⑧で示す部分の接地工事の種類と接地線の最小太さの組合せで，正しいものは。\n\n図は，鉄骨軽量コンクリート造店舗平屋建の配線図である。\n【注意】\n1．屋内配線の工事は，特記のある場合を除き600 Vビニル絶縁ビニルシースケーブル平形（VVF）を用いたケーブル工事である。\n2．屋内配線等の電線の本数，電線の太さ，その他，問いに直接関係のない部分等は省略又は簡略化してある。\n3．漏電遮断器は，定格感度電流30 mA，動作時間0.1秒以内のものを使用している。\n4．選択肢（答え）の写真にあるコンセント及び点滅器は，「JIS C 0303：2000 構内電気設備の配線用図記号」で示す「一般形」である。\n5．ジョイントボックスを経由する電線は，すべて接続箇所を設けている。",
    "choices": {
      "ア": "A種接地工事　2.6 mm",
      "イ": "A種接地工事　1.6 mm",
      "ウ": "D種接地工事　2.6 mm",
      "エ": "D種接地工事　1.6 mm"
    },
    "answer": "エ",
    "officialAnswerNumber": "ニ",
    "explanation": "⑧の矢印の先は、分電盤L-1の単相100 V回路のコンセントの接地です。低圧で使用電圧300 V以下の金属部を保護するこの接地はD種です。接地線に軟銅の単線を使う場合は直径1.6 mm以上なので、求める最小値は1.6 mmです。A種は高圧・特別高圧機器の金属部などに用いる別の区分で、エが合います。",
    "choiceExplanations": {
      "ア": "100V回路なので高圧機器などのA種は不要で、2.6mmも最小径を超える。",
      "イ": "線径は合うが100VのコンセントはD種の対象。",
      "ウ": "2.6mmでも施工できるが、1.6mmまで細くできる。",
      "エ": "使用電圧300V以下でD種、軟銅単線の下限は直径1.6mmとなる。"
    },
    "hasImage": true,
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=11",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19",
    "imageUrls": [
      "/questions/denko2/transcribed/2020-second-pm-q31-1.webp"
    ],
    "imageAltTexts": [
      "鉄骨軽量コンクリート造店舗平屋建の平面図、P-1・L-1の分電盤結線図。回路の電圧区分と①〜⑱の参照箇所を示す。"
    ]
  },
  {
    "id": "denko2-2020-second-pm-q39",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 39,
    "type": "multiple-choice",
    "category": "配線図",
    "topicTags": [
      "冷蔵庫回路のF付き開閉器"
    ],
    "difficulty": 3,
    "question": "冷蔵庫回路のF付き開閉器",
    "choices": {
      "ア": "原本の（イ）",
      "イ": "原本の（ロ）",
      "ウ": "原本の（ハ）",
      "エ": "原本の（ニ）"
    },
    "answer": "エ",
    "officialAnswerNumber": "ニ",
    "explanation": "⑨は冷蔵庫の回路で、四角の中に「S」、そばに「F40 A」とあります。Sは開閉器、Fはヒューズです。ヒューズは、過負荷や短絡などで大きな電流が流れると中の金属が溶け、回路を切ります。この器具の目的は過電流の遮断なので、原本のニ、この画面のエです。",
    "choiceExplanations": {
      "ア": "三相の各線の電流がそろっているかを比較する機能は示されていません。",
      "イ": "漏れた電流を検出する仕組みではなく、ヒューズに流れる電流が大きくなると動作します。",
      "ウ": "図には漏電遮断器の記号はありません。F付き開閉器が直接遮断する対象は過電流です。",
      "エ": "ヒューズが電流の流れすぎで溶けて開路し、配線などを保護します。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/denko2/2020-second-pm/q39.webp",
      "/questions/denko2/2020-second-pm/wiring.webp",
      "/questions/denko2/2020-second-pm/wiring-conditions.webp"
    ],
    "imageAltTexts": [
      "令和2年度下期午後 問39 冷蔵庫回路のF付き開閉器の原文・選択肢",
      "店舗兼平屋建ての配線図・単線結線図",
      "配線図問題の共通条件"
    ],
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=11",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denko2-2020-second-pm-q40",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 40,
    "type": "multiple-choice",
    "category": "配線図",
    "topicTags": [
      "引込線取付点の高さ"
    ],
    "difficulty": 3,
    "question": "⑩で示す引込線取付点の地表上の高さの最低値［m］は。\nただし，引込線は道路を横断せず，技術上やむを得ない場合で，交通に支障がないものとする。\n\n図は，鉄骨軽量コンクリート造店舗平屋建の配線図である。\n【注意】\n1．屋内配線の工事は，特記のある場合を除き600 Vビニル絶縁ビニルシースケーブル平形（VVF）を用いたケーブル工事である。\n2．屋内配線等の電線の本数，電線の太さ，その他，問いに直接関係のない部分等は省略又は簡略化してある。\n3．漏電遮断器は，定格感度電流30 mA，動作時間0.1秒以内のものを使用している。\n4．選択肢（答え）の写真にあるコンセント及び点滅器は，「JIS C 0303：2000 構内電気設備の配線用図記号」で示す「一般形」である。\n5．ジョイントボックスを経由する電線は，すべて接続箇所を設けている。",
    "choices": {
      "ア": "2.0",
      "イ": "2.5",
      "ウ": "3.0",
      "エ": "3.5"
    },
    "answer": "イ",
    "officialAnswerNumber": "ロ",
    "explanation": "⑩は架空引込線を建物に取り付ける点です。高さはその真下の地面から取付点までで考えます。この問題は道路を横断せず、技術上やむを得ず、交通の支障がない場合を指定しています。出題時のその条件で許される最低の高さは2.5 mです。2.0 mは不足し、3.0 mと3.5 mは最低値より高いのでイです。",
    "choiceExplanations": {
      "ア": "2.0 mは、道路を横断しないなど設問の条件で認められる下限2.5 mを下回ります。",
      "イ": "技術上やむを得ず、交通の支障がなく、道路を横断しない設問の条件では、最小値は2.5 mです。",
      "ウ": "3.0 mなら2.5 m以上ですが、設問で問われる「許される最小値」より高くなります。",
      "エ": "3.5 mも下限は満たしますが、設問の条件では2.5 mまで認められます。"
    },
    "hasImage": true,
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=11",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19",
    "imageUrls": [
      "/questions/denko2/transcribed/2020-second-pm-q31-1.webp"
    ],
    "imageAltTexts": [
      "鉄骨軽量コンクリート造店舗平屋建の平面図、P-1・L-1の分電盤結線図。回路の電圧区分と①〜⑱の参照箇所を示す。"
    ]
  },
  {
    "id": "denko2-2020-second-pm-q41",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 41,
    "type": "multiple-choice",
    "category": "配線図",
    "topicTags": [
      "ライティングダクトの識別"
    ],
    "difficulty": 3,
    "question": "ライティングダクトの識別",
    "choices": {
      "ア": "原本の（イ）",
      "イ": "原本の（ロ）",
      "ウ": "原本の（ハ）",
      "エ": "原本の（ニ）"
    },
    "answer": "ア",
    "officialAnswerNumber": "イ",
    "explanation": "⑪の照明を結ぶ線のそばには「LD」とあります。これは、照明を好きな位置に取り付けられるライティングダクトです。器具に電気を送る導体が溝の内側に入っているので、写真で内側に電極のある原本のイ、この画面のアが該当します。電線を入れて覆うだけの配線部材には、この電極がありません。",
    "choiceExplanations": {
      "ア": "溝の内側に導体があり、取り付けた照明器具へ電気を供給できます。",
      "イ": "合成樹脂製の配線部材で、器具に電気を供給する電極がありません。",
      "ウ": "1種金属線ぴは電線を収める細い金属製のケースです。内側に器具用の電極はありません。",
      "エ": "2種金属線ぴは電線を収める比較的幅広いケースで、照明に直接電力を供給するダクトではありません。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/denko2/2020-second-pm/q41.webp",
      "/questions/denko2/2020-second-pm/wiring.webp",
      "/questions/denko2/2020-second-pm/wiring-conditions.webp"
    ],
    "imageAltTexts": [
      "令和2年度下期午後 問41 ライティングダクトの識別の原文・選択肢",
      "店舗兼平屋建ての配線図・単線結線図",
      "配線図問題の共通条件"
    ],
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=12",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denko2-2020-second-pm-q42",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 42,
    "type": "multiple-choice",
    "category": "配線図",
    "topicTags": [
      "リングスリーブと圧着工具"
    ],
    "difficulty": 3,
    "question": "リングスリーブと圧着工具",
    "choices": {
      "ア": "原本の（イ）",
      "イ": "原本の（ロ）",
      "ウ": "原本の（ハ）",
      "エ": "原本の（ニ）"
    },
    "answer": "ウ",
    "officialAnswerNumber": "ハ",
    "explanation": "⑫には「CV 5.5-3C」と書いた3心ケーブルが3方向から入ります。同じ相の心線を3本ずつ接続するので、1組の導体断面積は5.5×3＝16.5 mm²です。この太さには大のリングスリーブが必要です。工具もリングスリーブE形に対応するものを選ぶので、両方がそろう原本のハ、この画面のウです。",
    "choiceExplanations": {
      "ア": "5.5 mm²の心線3本で合計16.5 mm²になるため、中スリーブでは小さすぎます。",
      "イ": "リングスリーブ用の工具でも、中スリーブは設問の導体の合計断面積に合いません。",
      "ウ": "合計16.5 mm²に合う大スリーブと、E形リングスリーブに対応する圧着工具の組合せです。",
      "エ": "スリーブは大で合いますが、写真下の工具はこのE形リングスリーブの圧着工具とは異なります。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/denko2/2020-second-pm/q42.webp",
      "/questions/denko2/2020-second-pm/wiring.webp",
      "/questions/denko2/2020-second-pm/wiring-conditions.webp"
    ],
    "imageAltTexts": [
      "令和2年度下期午後 問42 リングスリーブと圧着工具の原文・選択肢",
      "店舗兼平屋建ての配線図・単線結線図",
      "配線図問題の共通条件"
    ],
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=12",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denko2-2020-second-pm-q43",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 43,
    "type": "multiple-choice",
    "category": "配線図",
    "topicTags": [
      "自動点滅器の識別"
    ],
    "difficulty": 3,
    "question": "⑬で示す図記号の器具は。\n\n図は，鉄骨軽量コンクリート造店舗平屋建の配線図である。\n【注意】\n1．屋内配線の工事は，特記のある場合を除き600 Vビニル絶縁ビニルシースケーブル平形（VVF）を用いたケーブル工事である。\n2．屋内配線等の電線の本数，電線の太さ，その他，問いに直接関係のない部分等は省略又は簡略化してある。\n3．漏電遮断器は，定格感度電流30 mA，動作時間0.1秒以内のものを使用している。\n4．選択肢（答え）の写真にあるコンセント及び点滅器は，「JIS C 0303：2000 構内電気設備の配線用図記号」で示す「一般形」である。\n5．ジョイントボックスを経由する電線は，すべて接続箇所を設けている。",
    "choices": {
      "ア": "写真イ",
      "イ": "写真ロ",
      "ウ": "写真ハ",
      "エ": "写真ニ"
    },
    "answer": "ア",
    "officialAnswerNumber": "イ",
    "explanation": "⑬の矢印は、分電盤L-1の結線図で屋外の黒丸「A（3 A）」を指しています。これは周囲の明るさを受光部で調べ、暗くなったときなどに照明を切り替える自動点滅器の記号です。写真で受光部を備えたアが該当します。並んだ押しボタンや手で操作する点滅器とは区別します。",
    "choiceExplanations": {
      "ア": "外の明るさを調べる受光部の窓がある自動点滅器です。図のAの記号と対応します。",
      "イ": "カバーに囲まれた手動スイッチです。周囲の明るさを検出して動作する器具ではありません。",
      "ウ": "ONとOFFの二つのボタンで電磁開閉器などを手動操作する器具です。Aで示す自動点滅器とは異なります。",
      "エ": "壁などに埋め込んで手動操作する形です。Aに必要な明るさを検出する受光部がありません。"
    },
    "hasImage": true,
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=12",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19",
    "imageUrls": [
      "/questions/denko2/transcribed/2020-second-pm-q31-1.webp"
    ],
    "imageAltTexts": [
      "鉄骨軽量コンクリート造店舗平屋建の平面図、P-1・L-1の分電盤結線図。回路の電圧区分と①〜⑱の参照箇所を示す。"
    ],
    "choiceImageUrls": {
      "ア": "/questions/denko2/transcribed/2020-second-pm-q43-choice-1.webp",
      "イ": "/questions/denko2/transcribed/2020-second-pm-q43-choice-2.webp",
      "ウ": "/questions/denko2/transcribed/2020-second-pm-q43-choice-3.webp",
      "エ": "/questions/denko2/transcribed/2020-second-pm-q43-choice-4.webp"
    }
  },
  {
    "id": "denko2-2020-second-pm-q44",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 44,
    "type": "multiple-choice",
    "category": "配線図",
    "topicTags": [
      "リモコンリレーの識別"
    ],
    "difficulty": 3,
    "question": "⑭で示す図記号の器具は。\n\n図は，鉄骨軽量コンクリート造店舗平屋建の配線図である。\n【注意】\n1．屋内配線の工事は，特記のある場合を除き600 Vビニル絶縁ビニルシースケーブル平形（VVF）を用いたケーブル工事である。\n2．屋内配線等の電線の本数，電線の太さ，その他，問いに直接関係のない部分等は省略又は簡略化してある。\n3．漏電遮断器は，定格感度電流30 mA，動作時間0.1秒以内のものを使用している。\n4．選択肢（答え）の写真にあるコンセント及び点滅器は，「JIS C 0303：2000 構内電気設備の配線用図記号」で示す「一般形」である。\n5．ジョイントボックスを経由する電線は，すべて接続箇所を設けている。",
    "choices": {
      "ア": "写真イ",
      "イ": "写真ロ",
      "ウ": "写真ハ",
      "エ": "写真ニ"
    },
    "answer": "エ",
    "officialAnswerNumber": "ニ",
    "explanation": "⑭の丸の中にT、右下にRが付く図記号はリモコントランス。原本の写真ニでは一次側の100 Vと二次側の24 Vの表示を確認できる。リモコンの操作回路に電源を供給する。電圧を下げる役割は、照明の主回路を開閉するリレーの役割とは異なる。",
    "choiceExplanations": {
      "ア": "原本の写真イの器具には20 Aの表示があり、一次100 V・二次24 Vの変圧器とは表示が異なる。",
      "イ": "原本の写真ロの銘板にはチャイムトランスとあり、⑭のリモコン操作回路の変圧器とは用途が異なる。",
      "ウ": "原本の写真ハは円形の時刻目盛を備えたタイムスイッチで、リモコン操作回路の電源を供給する器具ではない。",
      "エ": "原本の写真ニには一次側100 Vと二次側24 Vの表示があり、図記号に対応するリモコントランスである。"
    },
    "hasImage": true,
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=12",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19",
    "imageUrls": [
      "/questions/denko2/transcribed/2020-second-pm-q31-1.webp"
    ],
    "imageAltTexts": [
      "鉄骨軽量コンクリート造店舗平屋建の平面図、P-1・L-1の分電盤結線図。回路の電圧区分と①〜⑱の参照箇所を示す。"
    ],
    "choiceImageUrls": {
      "ア": "/questions/denko2/transcribed/2020-second-pm-q44-choice-1.webp",
      "イ": "/questions/denko2/transcribed/2020-second-pm-q44-choice-2.webp",
      "ウ": "/questions/denko2/transcribed/2020-second-pm-q44-choice-3.webp",
      "エ": "/questions/denko2/transcribed/2020-second-pm-q44-choice-4.webp"
    }
  },
  {
    "id": "denko2-2020-second-pm-q45",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 45,
    "type": "multiple-choice",
    "category": "配線図",
    "topicTags": [
      "差込形コネクタの種類と最小個数"
    ],
    "difficulty": 3,
    "question": "差込形コネクタの種類と最小個数",
    "choices": {
      "ア": "原本の（イ）",
      "イ": "原本の（ロ）",
      "ウ": "原本の（ハ）",
      "エ": "原本の（ニ）"
    },
    "answer": "ア",
    "officialAnswerNumber": "イ",
    "explanation": "⑮の箱では、電源側から来る線、スイッチを通る線、照明などへ向かう線を、互いにつながる接続点ごとに分けます。図を1本ずつの心線に直して数えると、2本をまとめる場所が1か所、3本をまとめる場所が2か所です。コネクタはつなぐ本数と同じ口数のものを1か所ごとに使うので、原本のイ、この画面のアです。",
    "choiceExplanations": {
      "ア": "2本用を1個、3本用を2個使えば、3か所の接続を最少の個数で行えます。",
      "イ": "3本を接続する点が2か所あるため、2本用2個と4本用1個では組が合いません。",
      "ウ": "2本用が余り、3本をまとめる接続点に必要な3本用がありません。",
      "エ": "3本用が1個では、3本の心線をまとめる2か所のうち1か所を賄えません。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/denko2/2020-second-pm/q45.webp",
      "/questions/denko2/2020-second-pm/wiring.webp",
      "/questions/denko2/2020-second-pm/wiring-conditions.webp"
    ],
    "imageAltTexts": [
      "令和2年度下期午後 問45 差込形コネクタの種類と最小個数の原文・選択肢",
      "店舗兼平屋建ての配線図・単線結線図",
      "配線図問題の共通条件"
    ],
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=12",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denko2-2020-second-pm-q46",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 46,
    "type": "multiple-choice",
    "category": "配線図",
    "topicTags": [
      "配線に必要なケーブルの最小心線数"
    ],
    "difficulty": 3,
    "question": "配線に必要なケーブルの最小心線数",
    "choices": {
      "ア": "原本の（イ）",
      "イ": "原本の（ロ）",
      "ウ": "原本の（ハ）",
      "エ": "原本の（ニ）"
    },
    "answer": "イ",
    "officialAnswerNumber": "ロ",
    "explanation": "⑯は⑰のボックスから二つの点滅器へ向かう配線です。二つの点滅器へ共通に送る電源の非接地側が1本、各点滅器からそれぞれの照明に戻す線が1本ずつです。合わせて3本の心線が必要なので、最少は3心ケーブル1本の原本のロ、この画面のイです。",
    "choiceExplanations": {
      "ア": "2心ケーブル1本では、共通の電源線と二つの点滅器からの線を全部通せません。",
      "イ": "共通の1本と、点滅器ごとに必要な2本とで計3本です。3心ケーブル1本で足ります。",
      "ウ": "2心ケーブル2本は計4心です。必要な3心より多くなります。",
      "エ": "2心と3心を各1本使うと計5心です。心線数を最少にする条件に合いません。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/denko2/2020-second-pm/q46.webp",
      "/questions/denko2/2020-second-pm/wiring.webp",
      "/questions/denko2/2020-second-pm/wiring-conditions.webp"
    ],
    "imageAltTexts": [
      "令和2年度下期午後 問46 配線に必要なケーブルの最小心線数の原文・選択肢",
      "店舗兼平屋建ての配線図・単線結線図",
      "配線図問題の共通条件"
    ],
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=13",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denko2-2020-second-pm-q47",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 47,
    "type": "multiple-choice",
    "category": "配線図",
    "topicTags": [
      "圧着接続のスリーブと刻印"
    ],
    "difficulty": 3,
    "question": "圧着接続のスリーブと刻印",
    "choices": {
      "ア": "原本の（イ）",
      "イ": "原本の（ロ）",
      "ウ": "原本の（ハ）",
      "エ": "原本の（ニ）"
    },
    "answer": "ウ",
    "officialAnswerNumber": "ハ",
    "explanation": "⑰のボックスでは、図のVVF2.0の2本を別々の電源の組に分けます。一方は2.0 mmが1本と1.6 mmが3本、もう一方は2.0 mmが1本と1.6 mmが4本なので、どちらも中スリーブで刻印は「中」です。点滅器から照明へ戻る線の接続は、1.6 mmが2本の組が2か所で、どちらも小スリーブに「○」です。原本のハ、この画面のウです。",
    "choiceExplanations": {
      "ア": "電源線を分岐する2組には中スリーブが必要なので、小4個では足りません。",
      "イ": "中2個は合っています。小スリーブでつなぐのはどちらも1.6 mmの2本組なので「○」が2個です。",
      "ウ": "中スリーブに「中」が2個、小スリーブに「○」が2個で、4か所の接続に対応します。",
      "エ": "中を使う組は2か所あるため、中1個、小3個では足りません。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/denko2/2020-second-pm/q47.webp",
      "/questions/denko2/2020-second-pm/wiring.webp",
      "/questions/denko2/2020-second-pm/wiring-conditions.webp"
    ],
    "imageAltTexts": [
      "令和2年度下期午後 問47 圧着接続のスリーブと刻印の原文・選択肢",
      "店舗兼平屋建ての配線図・単線結線図",
      "配線図問題の共通条件"
    ],
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=13",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denko2-2020-second-pm-q48",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 48,
    "type": "multiple-choice",
    "category": "配線図",
    "topicTags": [
      "金属製分電盤の穴あけ工具"
    ],
    "difficulty": 3,
    "question": "金属製分電盤の穴あけ工具",
    "choices": {
      "ア": "原本の（イ）",
      "イ": "原本の（ロ）",
      "ウ": "原本の（ハ）",
      "エ": "原本の（ニ）"
    },
    "answer": "エ",
    "officialAnswerNumber": "ニ",
    "explanation": "⑱は金属製の分電盤です。鉄板などに穴をあけるときは、金属用のホールソー、ノックアウトパンチャ、金属用の刃を付けた電動ドリルが使えます。原本のニに写る長いらせんの刃は木材の切りくずを外へ出しながら穴をあける木工用ドリルなので、この画面のエです。",
    "choiceExplanations": {
      "ア": "ホールソーは周囲の刃で金属の板を円形に切り抜けます。",
      "イ": "ノックアウトパンチャは金属製の箱などの板を上下から挟み、打ち抜いて穴をあける工具です。",
      "ウ": "電動ドリルに金属用の刃を取り付ければ、金属製分電盤の穴あけに使えます。",
      "エ": "木工用ドリルは木材の奥へ進みながら切りくずを出す構造で、金属製分電盤に使う刃ではありません。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/denko2/2020-second-pm/q48.webp",
      "/questions/denko2/2020-second-pm/wiring.webp",
      "/questions/denko2/2020-second-pm/wiring-conditions.webp"
    ],
    "imageAltTexts": [
      "令和2年度下期午後 問48 金属製分電盤の穴あけ工具の原文・選択肢",
      "店舗兼平屋建ての配線図・単線結線図",
      "配線図問題の共通条件"
    ],
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=13",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denko2-2020-second-pm-q49",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 49,
    "type": "multiple-choice",
    "category": "配線図",
    "topicTags": [
      "配線図に使われていないコンセント"
    ],
    "difficulty": 3,
    "question": "配線図に使われていないコンセント",
    "choices": {
      "ア": "原本の（イ）",
      "イ": "原本の（ロ）",
      "ウ": "原本の（ハ）",
      "エ": "原本の（ニ）"
    },
    "answer": "エ",
    "officialAnswerNumber": "ニ",
    "explanation": "図中のETは接地線を留める端子のあるコンセント、EETはこれにプラグの接地用の刃を受ける極も付いたコンセントです。回路の電圧や口数も合わせて、写真の刃受と照合します。図にはET、EET、20 A・250 Vの接地極付き1口がありますが、二つの口がともに接地極付きの器具は見当たりません。原本のニ、この画面のエです。",
    "choiceExplanations": {
      "ア": "接地線を留める端子付きの1口です。図のカウンター付近などのETと対応します。",
      "イ": "接地極と接地端子の両方が付いた1口です。図中のEETと対応します。",
      "ウ": "接地極があり、刃受の一方がL形です。①の20 A・250 Vのコンセントに当たります。",
      "エ": "接地極付きの口が上下に二つあります。図中で同じ種類の2口コンセントは使われていません。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/denko2/2020-second-pm/q49.webp",
      "/questions/denko2/2020-second-pm/wiring.webp",
      "/questions/denko2/2020-second-pm/wiring-conditions.webp"
    ],
    "imageAltTexts": [
      "令和2年度下期午後 問49 配線図に使われていないコンセントの原文・選択肢",
      "店舗兼平屋建ての配線図・単線結線図",
      "配線図問題の共通条件"
    ],
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=13",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "denko2-2020-second-pm-q50",
    "exam": "denko2",
    "year": 2020,
    "season": "second",
    "session": "pm",
    "qNumber": 50,
    "type": "multiple-choice",
    "category": "配線図",
    "topicTags": [
      "プルボックスの形状と個数"
    ],
    "difficulty": 3,
    "question": "プルボックスの形状と個数",
    "choices": {
      "ア": "原本の（イ）",
      "イ": "原本の（ロ）",
      "ウ": "原本の（ハ）",
      "エ": "原本の（ニ）"
    },
    "answer": "イ",
    "officialAnswerNumber": "ロ",
    "explanation": "プルボックスは電線管の途中で電線を引き入れたり、配線を分けたりするためにふたを開けられる箱です。平面図で単純な四角の記号を数えると、店舗の⑫と左下の⑰に1個ずつあります。丸いジョイントボックスの記号や、外壁で対角線が入った四角の記号とは区別します。金属製の角形プルボックス2個の原本のロ、この画面のイです。",
    "choiceExplanations": {
      "ア": "写真はアウトレットボックスです。管路に使う角形のプルボックスとは形と用途が異なります。",
      "イ": "金属製の角形プルボックスです。平面図では⑫と⑰の2か所で使います。",
      "ウ": "箱の種類は合いますが、プルボックスの記号は図に2個です。",
      "エ": "写真はVVF用のジョイントボックスです。配線図中の四角いプルボックスとは種類が異なります。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/denko2/2020-second-pm/q50.webp",
      "/questions/denko2/2020-second-pm/wiring.webp",
      "/questions/denko2/2020-second-pm/wiring-conditions.webp"
    ],
    "imageAltTexts": [
      "令和2年度下期午後 問50 プルボックスの形状と個数の原文・選択肢",
      "店舗兼平屋建ての配線図・単線結線図",
      "配線図問題の共通条件"
    ],
    "sourcePdfUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_q02.pdf#page=13",
    "sourceAnswerUrl": "https://www.shiken.or.jp/construction/upload/20201004_co_second_a02.pdf",
    "sourceAttribution": "出典：電気技術者試験センター 令和2年度下期 第二種電気工事士筆記試験（午後）。",
    "sourceExamSession": "下期・午後",
    "license": "ECEE-educational-reuse",
    "lastUpdated": "2026-11-19"
  }
];
