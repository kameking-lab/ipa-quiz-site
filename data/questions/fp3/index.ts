import type { Question } from "@/lib/questions/types";
import published2026 from "./academic-2026-05.json";

// Generated from official Japan FP Association 2024/2025 published sets.
// Run scripts/fp3_official_ingest.py and scripts/fp3_build_academic.py to reproduce.
export const FP3_QUESTIONS: Question[] = [
  {
    "id": "fp3-2024-published-gakka-q1",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 1,
    "type": "multiple-choice",
    "category": "ライフプランニングと資金計画",
    "topicTags": [
      "ライフプランニングと資金計画"
    ],
    "difficulty": 2,
    "question": "ファイナンシャル・プランナーは、職業倫理上、顧客情報に関する守秘義務を厳守し\nなければならない。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "ア",
    "explanation": "FPは相談を通じて知った収入、資産、家族構成などの情報を適切に管理し、本人の同意や法令に基づく場合などの正当な理由なく第三者へ明かしてはいけません。この職業倫理上の守秘義務があるため、本文は正しいです。\n\n判断の鍵は、情報を聞いた経緯です。顧客が自分から話した場合でも、相談に使うことと第三者への開示を認めることは別です。「相談で聞いたら、共有前に同意を確認」と覚えましょう。",
    "choiceExplanations": {
      "ア": "FPは正当な理由なく顧客情報を第三者に開示してはならず、守秘義務を負うため、本文は正しくアが正解。",
      "イ": "FPが相談で知った顧客の個人情報は守秘義務の対象です。本人の同意などの正当な理由がない限り、第三者に開示できません。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/415AC0000000057?occasion_date=20230401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q2",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 2,
    "type": "multiple-choice",
    "category": "ライフプランニングと資金計画",
    "topicTags": [
      "ライフプランニングと資金計画"
    ],
    "difficulty": 2,
    "question": "正当な理由がなく自己の都合により退職した者に対する雇用保険の基本手当は、待期\n期間の満了後4カ月間は支給されない。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "イ",
    "explanation": "2023年4月1日の出題基準では、正当な理由のない自己都合退職の給付制限は、7日間の待期が終わってから原則2カ月でした。過去5年に同様の離職が2回以上ある場合は原則3カ月で、本文の4カ月はいずれの期間とも一致しません。\n\n「待期は受給資格の決定後、給付制限は待期の後」と時系列で整理します。両者をまとめて退職日から数えると、支給開始の判断を誤ります。",
    "choiceExplanations": {
      "ア": "給付制限期間は原則2カ月(5年間で3回目以降は3カ月)であり4カ月ではないため、アは誤りで不正解。",
      "イ": "2020年10月の改正で制限期間は原則2カ月に短縮されており、本文の4カ月は誤りなのでイが正解。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/349AC0000000116?occasion_date=20230401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q3",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 3,
    "type": "multiple-choice",
    "category": "ライフプランニングと資金計画",
    "topicTags": [
      "ライフプランニングと資金計画"
    ],
    "difficulty": 2,
    "question": "国民年金の第1号被保険者とは、日本国内に住所を有する20歳以上65歳未満の者であっ\nて、国民年金の第2号被保険者および第3号被保険者のいずれにも該当しない者をいう。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "イ",
    "explanation": "国民年金の第1号被保険者は、原則として国内に住所がある20歳以上60歳未満で、第2号・第3号に該当しない人です。60歳以降の任意加入と、第1号被保険者として加入が義務付けられる年齢の上限は別です。\n\n「本人の年齢を確認してから、勤務先の年金と扶養関係を調べる」のが順序です。老齢基礎年金の原則的な受給開始年齢を、そのまま強制加入の上限に使わないようにしましょう。",
    "choiceExplanations": {
      "ア": "第1号被保険者は20歳以上60歳未満の者と定義され、本文の65歳未満は誤りのため、アは不正解。",
      "イ": "正しくは20歳以上60歳未満であり、本文が65歳未満としている点が誤りなので、イが正解。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/334AC0000000141?occasion_date=20230401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q4",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 4,
    "type": "multiple-choice",
    "category": "ライフプランニングと資金計画",
    "topicTags": [
      "ライフプランニングと資金計画"
    ],
    "difficulty": 2,
    "question": "国民年金の第2号被保険者である公務員が確定拠出年金の個人型年金に加入する場合、\n掛金の拠出限度額は年額14万4,000円である。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "ア",
    "explanation": "出題基準日の公務員のiDeCo掛金の上限は月1万2,000円でした。1万2,000円×12カ月＝14万4,000円なので、本文の年額は正しいです。年間の上限は、出題時の月額を基に計算します。",
    "choiceExplanations": {
      "ア": "公務員のiDeCo拠出限度額は月額1万2,000円(年額14万4,000円)であり、本文の記述は正しいためアが正解。",
      "イ": "本文の年額14万4,000円は基準日時点の公務員の限度額と一致し正しいため、誤りとするイは不正解。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/334AC0000000141?occasion_date=20230401",
      "https://laws.e-gov.go.jp/law/413AC0000000088?occasion_date=20230401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q5",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 5,
    "type": "multiple-choice",
    "category": "ライフプランニングと資金計画",
    "topicTags": [
      "ライフプランニングと資金計画"
    ],
    "difficulty": 2,
    "question": "国民年金基金の給付には、老齢年金と遺族一時金がある。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "ア",
    "explanation": "国民年金基金は老齢基礎年金に上乗せする老齢年金を支給します。また、加入者や受給者が死亡した場合は、加入していた年金の型などの要件に応じて遺族一時金が支給されます。両方を給付に挙げる本文は正しいです。",
    "choiceExplanations": {
      "ア": "国民年金基金の給付には老齢年金と遺族一時金があり、本文はこれと一致するため、アが正解。",
      "イ": "国民年金基金は老齢年金に加え、加入した年金の型などに応じて遺族一時金も支給します。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/334AC0000000141?occasion_date=20230401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q6",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 6,
    "type": "multiple-choice",
    "category": "リスク管理",
    "topicTags": [
      "リスク管理"
    ],
    "difficulty": 2,
    "question": "払済保険とは、一般に、現在契約している生命保険の保険料の払込みを中止し、その\n時点での解約返戻金相当額を基に、元の契約の保険金額を変えずに一時払いの定期保険\nに変更する制度である。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "イ",
    "explanation": "払済保険は以後の保険料の支払いをやめ、解約返戻金相当額を使って、元の保障期間のまま通常は保険金額を小さくします。元の死亡保険金額を維持したまま定期保険に変更するのは延長保険なので、本文は誤りです。\n\n迷ったら、変えずに残すものに線を引きましょう。「払済は期間を残す、延長は金額を残す」と対にすると区別できます。",
    "choiceExplanations": {
      "ア": "本文は延長(定期)保険の説明であり、払済保険は保険金額を減らし元の保険種類に近い保険に変更するため、アは誤り。",
      "イ": "払済保険は保険金額を減額して一時払い保険に変更するものであり、保険金額を変えないとする本文は誤りなのでイが正解。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q7",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 7,
    "type": "multiple-choice",
    "category": "リスク管理",
    "topicTags": [
      "リスク管理"
    ],
    "difficulty": 2,
    "question": "定期保険は、被保険者が保険期間満了まで生存した場合、死亡保険金と同額の満期保\n険金が支払われる保険である。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "イ",
    "explanation": "定期保険は一定期間の死亡を保障しますが、満了まで生存しても満期保険金はありません。死亡保険金と同額の満期保険金を受け取れるという説明は、一般に養老保険に当てはまります。\n\n「満期まで生きていたら何が出るか」で見分けます。死亡時と満期時に同額を受け取れる典型例は養老保険です。",
    "choiceExplanations": {
      "ア": "定期保険には満期保険金の支払いがなく、死亡保険金と同額の満期保険金が出るとする本文は誤りのため、アは不正解。",
      "イ": "定期保険は保険期間満了時に生存していても給付はなく、満期保険金があるとする本文は誤りなのでイが正解。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q8",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 8,
    "type": "multiple-choice",
    "category": "リスク管理",
    "topicTags": [
      "リスク管理"
    ],
    "difficulty": 2,
    "question": "変額個人年金保険では、特別勘定の運用実績に基づいて、将来受け取る年金額が変動\nする。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "ア",
    "explanation": "変額個人年金保険では、保険料のうち運用に回る部分を特別勘定で管理し、株式や債券などに投資します。その運用実績が年金原資に反映され、受取額が増減するリスクを契約者側が負います。払込額が同じでも受取額は変動します。",
    "choiceExplanations": {
      "ア": "変額個人年金保険は特別勘定の運用実績に応じて年金額が増減する仕組みであり、本文は正しいためアが正解。",
      "イ": "将来の年金額を固定する仕組みなら×になりますが、この保険では特別勘定の運用成果に応じて額が増減します。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q9",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 9,
    "type": "multiple-choice",
    "category": "リスク管理",
    "topicTags": [
      "リスク管理"
    ],
    "difficulty": 2,
    "question": "普通傷害保険の保険料は、被保険者の性別や加入時の年齢によって異なる。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "イ",
    "explanation": "普通傷害保険の保険料は、一般に被保険者の職業・職種による事故の起こりやすさを反映します。性別や加入時の年齢で保険料が異なるとする本文は、普通傷害保険の一般的な料率の説明として誤りです。\n\nけがの起こりやすさを考えると、同じ年齢でも事務作業と高所作業では危険の程度が違います。「普通傷害は仕事の危険度」と結び付けましょう。",
    "choiceExplanations": {
      "ア": "誤り。性別や加入年齢によって保険料が変わることはない。",
      "イ": "正しい。保険料は被保険者の職業・職種の危険度で決まり、性別・年齢では差がない。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q10",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 10,
    "type": "multiple-choice",
    "category": "リスク管理",
    "topicTags": [
      "リスク管理"
    ],
    "difficulty": 2,
    "question": "自動車保険の対人賠償保険では、被保険者が被保険自動車を運転中に誤って起こした\n事故により他人を死傷させ、法律上の損害賠償責任を負った場合、自動車損害賠償責任\n保険(自賠責保険)から支払われる限度額を超える損害賠償額に対して保険金が支払わ\nれる。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "ア",
    "explanation": "自賠責保険は他人を死傷させた損害に対し、法定の限度額まで支払います。被保険者が法律上の賠償責任を負う場合、その限度額を超える損害を任意保険の対人賠償保険が補うので、本文は正しいです。\n\n損害額を下から積み上げると、まず自賠責、その上に任意の対人賠償が乗ります。同じ損害の全額を両方から重ねて受け取る仕組みではありません。",
    "choiceExplanations": {
      "ア": "正しい。対人賠償保険は自賠責保険の上乗せ補償であり、限度額超過分を補償する。",
      "イ": "自賠責保険の限度額を超えた人身損害について、法律上の賠償責任を負う運転者を補償するのが対人賠償保険です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q11",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 11,
    "type": "multiple-choice",
    "category": "金融資産運用",
    "topicTags": [
      "金融資産運用"
    ],
    "difficulty": 2,
    "question": "国内総生産(GDP)は、国内で一定期間内に生産されたモノやサービスの付加価値の合\n計額を示すものである。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "ア",
    "explanation": "GDPは、一定期間に国内で生まれた付加価値を合計したものです。例えば、材料を100円で仕入れて200円の製品を作った工程の付加価値は200円－100円＝100円です。売上高を工程ごとにそのまま足すと、材料の価値が重複します。",
    "choiceExplanations": {
      "ア": "一定期間に国内で新しく生み出された付加価値を合計するため、本文は正しいです。",
      "イ": "GDPの「国内」は生産場所を指します。国内で生産した財やサービスの付加価値は、生産者の国籍を問わず含まれます。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q12",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 12,
    "type": "multiple-choice",
    "category": "金融資産運用",
    "topicTags": [
      "金融資産運用"
    ],
    "difficulty": 2,
    "question": "投資信託を購入する際には、購入時手数料とあわせて、1カ月分の運用管理費用(信託\n報酬)を支払う必要がある。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "イ",
    "explanation": "信託報酬は、投資信託を保有している間、信託財産から日々差し引かれて基準価額に反映されます。購入時手数料とは差し引かれる時点も仕組みも異なり、購入時に1カ月分の信託報酬をまとめて払う必要はありません。\n\n「買う時の手数料、持つ間の信託報酬」と区別します。保有者が別途まとめて前払いしなくても、差し引いた後の金額が基準価額に反映されます。",
    "choiceExplanations": {
      "ア": "誤り。信託報酬は購入時に別途支払うのではなく、保有期間中に信託財産から日々控除される。",
      "イ": "正しい。信託報酬は保有期間を通じ信託財産から継続的に差し引かれる費用であり、購入時1カ月分の支払いは不要。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q13",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 13,
    "type": "multiple-choice",
    "category": "金融資産運用",
    "topicTags": [
      "金融資産運用"
    ],
    "difficulty": 2,
    "question": "残存期間や表面利率(クーポンレート)等の他の条件が同一であれば、一般に、格付の\n高い債券ほど利回りが高く、格付の低い債券ほど利回りが低い。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "イ",
    "explanation": "格付が低い債券は元本や利子が支払われない信用リスクが高く、他の条件が同じなら投資家はその分だけ高い利回りを求めます。格付の高い方が一般に低利回りになるため、二つの関係を逆にした本文は誤りです。\n\n約束された利息が同じなら、返済に不安のある債券ほど安くなければ買い手がつきにくくなります。「信用リスクが高いほど、価格は低く、要求利回りは高く」とたどりましょう。",
    "choiceExplanations": {
      "ア": "誤り。格付が高いほど信用リスクが低いため利回りは低くなる。",
      "イ": "正しい。設問は格付と利回りの関係が逆であり、格付の高い債券ほど利回りは低い。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q14",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 14,
    "type": "multiple-choice",
    "category": "金融資産運用",
    "topicTags": [
      "金融資産運用"
    ],
    "difficulty": 2,
    "question": "国内の証券取引所に上場している内国株式を普通取引により売買する場合、売買成立\n日の翌営業日に決済が行われる。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "イ",
    "explanation": "国内上場株式の普通取引は、売買成立日の2営業日後に受渡しを行うT＋2が原則です。例えば祝日のない週の月曜日に約定すれば、決済は水曜日です。約定日の翌営業日とする本文は誤りです。",
    "choiceExplanations": {
      "ア": "誤り。決済は約定日の翌営業日ではなく、約定日を含めて3営業日目に行われる。",
      "イ": "正しい。普通取引の決済は約定日を含め3営業日目(T+2)であり、翌営業日決済という設問は誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q15",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 15,
    "type": "multiple-choice",
    "category": "金融資産運用",
    "topicTags": [
      "金融資産運用"
    ],
    "difficulty": 2,
    "question": "金融商品取引法によれば、金融商品取引業者等は、金融商品取引行為について、顧客\n(特定投資家を除く)の知識、経験、財産の状況および金融商品取引契約を締結する目的\nに照らして、投資者の保護に欠けるおそれがある不適当な勧誘を行ってはならないとさ\nれている。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "ア",
    "explanation": "金融商品取引業者などは、一般の顧客の知識・経験・財産の状況・契約目的に照らして適切な勧誘を行う必要があります。たとえば、元本の安全を重視する顧客への高リスク商品の勧誘では、その適否を顧客ごとに判断します。これが適合性の原則です。",
    "choiceExplanations": {
      "ア": "正しい。金融商品取引業者等には適合性の原則に基づく勧誘規制が課されている。",
      "イ": "金融商品そのものの性質だけでなく、勧誘を受ける顧客の知識や資産、取引目的なども考慮する必要があるため、本文は正しいです。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/323AC0000000025?occasion_date=20230401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q16",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 16,
    "type": "multiple-choice",
    "category": "タックスプランニング",
    "topicTags": [
      "タックスプランニング"
    ],
    "difficulty": 2,
    "question": "所得税や住民税は国税であり、固定資産税や登録免許税は地方税である。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "イ",
    "explanation": "所得税と、登記を受ける際の登録免許税は国税です。住民税と、市町村が土地・家屋などに課す固定資産税は地方税です。本文は住民税を国税に、登録免許税を地方税に分類している点が誤りです。",
    "choiceExplanations": {
      "ア": "誤り。住民税は地方税、登録免許税は国税であり、設問の国税・地方税の分類が逆になっている。",
      "イ": "正しい。住民税は地方税、登録免許税は国税であるため、設問の記述は誤りとなる。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/340AC0000000033?occasion_date=20230401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q17",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 17,
    "type": "multiple-choice",
    "category": "タックスプランニング",
    "topicTags": [
      "タックスプランニング"
    ],
    "difficulty": 2,
    "question": "個人が受け取った非上場株式の配当については、その金額の多寡にかかわらず、所得\n税の確定申告不要制度を選択することができる。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "イ",
    "explanation": "非上場株式の配当は原則として総合課税で申告しますが、1回の配当額が10万円×配当計算期間の月数÷12以下なら、所得税では申告不要を選べます。例えば計算期間が6カ月なら5万円以下です。金額に関係なく選べるとする本文は誤りです。",
    "choiceExplanations": {
      "ア": "誤り。非上場株式配当の申告不要制度は少額配当(10万円×配当計算期間の月数/12以下等)に限られ、金額にかかわらず選択可ではない。",
      "イ": "正しい。非上場株式配当は一定の少額配当のみ確定申告不要制度を選択できるため、本文は誤りでイが正解。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q18",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 18,
    "type": "multiple-choice",
    "category": "タックスプランニング",
    "topicTags": [
      "タックスプランニング"
    ],
    "difficulty": 2,
    "question": "所得税において、賃貸アパートの貸付による所得は、その貸付が事業的規模で行われ\nていたとしても、不動産所得となる。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "ア",
    "explanation": "土地や建物を貸して得る賃料は不動産所得です。貸付けが事業的規模に達すると必要経費などの扱いが変わる場合がありますが、所得の種類は変わりません。アパートの貸付けだけで事業所得に切り替わるわけではありません。",
    "choiceExplanations": {
      "ア": "正しい。不動産貸付業は事業的規模であっても所得区分は不動産所得のままであり、事業所得には該当しない。",
      "イ": "誤り。アパートの賃料は不動産の貸付けによる所得です。貸付けの規模を理由に、この所得を事業所得に区分し直すことはありません。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/340AC0000000033?occasion_date=20230401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q19",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 19,
    "type": "multiple-choice",
    "category": "タックスプランニング",
    "topicTags": [
      "タックスプランニング"
    ],
    "difficulty": 2,
    "question": "所得税において、不動産所得、事業所得、山林所得、譲渡所得の金額の計算上生じた\n損失の金額は、一定のものを除き、他の所得金額と損益通算することができる。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "ア",
    "explanation": "不動産・事業・山林・譲渡所得の損失は、原則として他の所得と損益通算できます。例えば事業所得の赤字は給与所得との通算が可能です。一方、不動産所得の赤字のうち土地取得の借入利子に相当する部分などは除かれます。",
    "choiceExplanations": {
      "ア": "正しい。損益通算の対象は不動産・事業・山林・譲渡所得(いわゆる「ふじさん」)の損失であり、記述のとおり通算可能。",
      "イ": "誤り。不動産・事業・山林・譲渡所得の損失は一定のものを除き他の所得と損益通算できるため、本文は正しい。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/340AC0000000033?occasion_date=20230401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q20",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 20,
    "type": "multiple-choice",
    "category": "タックスプランニング",
    "topicTags": [
      "タックスプランニング"
    ],
    "difficulty": 2,
    "question": "夫が生計を一にする妻に係る医療費を支払った場合に、妻の合計所得金額が48万円を\n超えるときは、その支払った医療費は夫に係る所得税の医療費控除の対象とならない。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "イ",
    "explanation": "医療費控除には、納税者が生計を一にする配偶者や親族のために実際に支払った医療費も含まれます。対象者に48万円の所得上限はないため、生計を一にする妻の所得が48万円を超えても、夫が支払った分は対象になり得ます。\n\n「誰の治療か」と「誰が払ったか」を分けます。妻に収入があっても、夫婦が生計を一にし、夫が負担した分なら、配偶者控除の所得要件で除外しません。",
    "choiceExplanations": {
      "ア": "誤り。医療費控除は生計を一にする親族の医療費を支払えば対象となり、その親族の所得金額による制限はない。",
      "イ": "正しい。妻の合計所得金額にかかわらず、生計を一にする妻の医療費を夫が支払えば医療費控除の対象となる。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/340AC0000000033?occasion_date=20230401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q21",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 21,
    "type": "multiple-choice",
    "category": "不動産",
    "topicTags": [
      "不動産"
    ],
    "difficulty": 2,
    "question": "不動産の登記事項証明書の交付を請求することができる者は、当該不動産に利害関係\nを有する者に限られる。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "イ",
    "explanation": "不動産の登記事項証明書は、手数料を納めれば所有者や利害関係人以外でも交付を請求できます。売買を検討している段階でも、所有者の名義や抵当権の登記を確認できるため、請求を利害関係人に限る本文は誤りです。\n\n登記は、これから取引する人も権利関係を確認できるようにする公示の仕組みです。「買う前でも調べられる」と考えれば、現在の利害関係を条件にする誤りに気付けます。",
    "choiceExplanations": {
      "ア": "誤り。登記事項証明書の交付請求は利害関係の有無にかかわらず、何人でも行うことができる。",
      "イ": "正しい。登記事項証明書は利害関係人に限らず誰でも請求可能であり、限られるとする本文は誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/416AC0000000123?occasion_date=20230401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q22",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 22,
    "type": "multiple-choice",
    "category": "不動産",
    "topicTags": [
      "不動産"
    ],
    "difficulty": 2,
    "question": "借地借家法によれば、建物の賃貸借契約(定期建物賃貸借等を除く)において、賃貸\n借期間として1年未満の期間を定めた場合、期間の定めのない賃貸借契約とみなされる。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "ア",
    "explanation": "普通建物賃貸借で定めた期間が1年未満なら、契約は期間の定めがないものとして扱われます。例えば6カ月と書いていても、6カ月で自動的に終わるわけではありません。1年未満でも期間を定められる定期建物賃貸借とは扱いが異なります。",
    "choiceExplanations": {
      "ア": "正しい。定期建物賃貸借等を除く普通建物賃貸借で期間を1年未満とした場合、期間の定めのない賃貸借とみなされる。",
      "イ": "誤り。借地借家法上、1年未満の期間を定めた普通建物賃貸借は期間の定めのない契約とみなされるため本文は正しい。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/403AC0000000090?occasion_date=20230401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q23",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 23,
    "type": "multiple-choice",
    "category": "不動産",
    "topicTags": [
      "不動産"
    ],
    "difficulty": 2,
    "question": "都市計画法によれば、市街化区域は、既に市街地を形成している区域およびおおむね\n10年以内に優先的かつ計画的に市街化を図るべき区域とされている。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "ア",
    "explanation": "市街化区域には、すでに市街地になっている区域に加え、おおむね10年以内に優先して計画的に市街化する区域も入ります。現在建物が少ない土地でも後者に該当し得るため、本文の両方を含む説明は正しいです。\n\n「既に街」と「これから計画的に街にする場所」の両方を含みます。まだ建物が少ないというだけで、市街化を抑制する区域と決めつけないようにしましょう。",
    "choiceExplanations": {
      "ア": "正しい。都市計画法上、市街化区域は既に市街地を形成している区域及び概ね10年以内に市街化を図る区域と定義される。",
      "イ": "市街化区域は、すでに市街地となった土地に限りません。おおむね10年以内に優先して市街化を図る場所も含まれます。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/343AC0000000100?occasion_date=20230401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q24",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 24,
    "type": "multiple-choice",
    "category": "不動産",
    "topicTags": [
      "不動産"
    ],
    "difficulty": 2,
    "question": "贈与や相続により不動産を取得した場合、不動産取得税は課されない。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "イ",
    "explanation": "相続による土地や家屋の取得には不動産取得税が課されません。一方、贈与による取得は売買と同じく原則として課税の対象です。無償で取得したことだけでは非課税にならないため、贈与も一律に非課税とする本文は誤りです。",
    "choiceExplanations": {
      "ア": "誤り。相続による不動産取得は非課税だが、贈与による取得には不動産取得税が課されるため本文は誤り。",
      "イ": "正しい。贈与による不動産取得には不動産取得税が課税される(相続は非課税)ため、本文は誤りでイが正解。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q25",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 25,
    "type": "multiple-choice",
    "category": "不動産",
    "topicTags": [
      "不動産"
    ],
    "difficulty": 2,
    "question": "土地の有効活用において、一般に、土地所有者が土地の全部または一部を拠出し、デ\nベロッパーが建設資金を負担してマンション等を建設し、それぞれの出資割合に応じて\n土地・建物に係る権利を取得する方式を、建設協力金方式という。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "イ",
    "explanation": "土地所有者が土地を、開発業者が建設資金を出し、出資割合に応じて土地や建物の権利を取得する仕組みは等価交換方式です。建設協力金方式では、入居予定のテナントが建設費を貸し付け、土地所有者が賃料との相殺などで返済します。\n\n完成後に何を受け取るかが鍵です。「権利を分けるなら等価交換、建設資金を借りて貸すなら建設協力金」と整理します。",
    "choiceExplanations": {
      "ア": "この記述は等価交換方式の説明であり、建設協力金方式の説明ではないため誤り。",
      "イ": "建設協力金方式では、入居予定のテナントが土地所有者に建設費を貸し付けます。出資割合に応じて土地や建物の権利を取得する本文の方式は、等価交換方式です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q26",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 26,
    "type": "multiple-choice",
    "category": "相続・事業承継",
    "topicTags": [
      "相続・事業承継"
    ],
    "difficulty": 2,
    "question": "「直系尊属から住宅取得等資金の贈与を受けた場合の贈与税の非課税」による非課税限\n度額は、受贈者ごとに、取得等した家屋が省エネ等住宅である場合は2,000万円、それ以\n外の住宅である場合は1,000万円である。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "イ",
    "explanation": "出題時の非課税枠は受贈者1人につき、省エネ等住宅では1,000万円、その他の住宅では500万円です。省エネ等住宅かどうかで上限が異なる点は合っていますが、本文の2,000万円と1,000万円はどちらも出題時の上限を上回ります。\n\n「住宅の性能で枠を選び、受け取る人ごとに判定」と覚えましょう。父母の両方から贈与されても、贈与者の人数分だけ枠が増えるわけではありません。",
    "choiceExplanations": {
      "ア": "限度額は省エネ等住宅1,000万円、一般住宅500万円であり、問題文の2,000万円・1,000万円は誤りのため本肢は誤り。",
      "イ": "正しい限度額は省エネ等住宅1,000万円、一般住宅500万円であるため、問題文の記述は誤りであり本肢が正しい。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/325AC0000000073?occasion_date=20230401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q27",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 27,
    "type": "multiple-choice",
    "category": "相続・事業承継",
    "topicTags": [
      "相続・事業承継"
    ],
    "difficulty": 2,
    "question": "自筆証書遺言の作成において、自筆証書に添付する財産目録については、自書によ\nらずにパソコンで作成しても差し支えない。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "ア",
    "explanation": "自筆証書遺言は本文などを自書しますが、添付する財産目録はパソコンで作ったり、通帳の写しを付けたりできます。目録を自書しない場合は、両面に記載があれば両面を含め、各ページに遺言者本人の署名と押印が必要です。\n\n「本文は手書き、目録は作り方と署名押印を別に確認」と覚えます。目録に認められた例外を遺言本文にまで広げることはできません。",
    "choiceExplanations": {
      "ア": "財産目録は自書不要とされ、パソコンで作成しても差し支えないとされているため正しい。",
      "イ": "財産目録はパソコン作成等が認められているため、誤っているとする本肢は誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q28",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 28,
    "type": "multiple-choice",
    "category": "相続・事業承継",
    "topicTags": [
      "相続・事業承継"
    ],
    "difficulty": 2,
    "question": "被相続人の葬式後に相続人が負担した香典返戻費用は、相続税額の計算上、葬式費用\nとして債務控除の対象となる。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "イ",
    "explanation": "相続税の計算では、葬儀や火葬などにかかった所定の費用を遺産の価額から控除できます。香典返しは香典への返礼に当たり、控除対象となる葬式費用には含まれないため、本文は誤りです。\n\n「葬送のためか、お礼のためか」で判断します。香典返しは参列者などへの返礼なので、葬儀をきっかけに支出しても控除対象には入りません。",
    "choiceExplanations": {
      "ア": "香典返戻費用は葬式費用として債務控除の対象とならないとされているため、正しいとする本肢は誤り。",
      "イ": "香典返しの費用は葬式費用に含まれず債務控除の対象外とされているため、本肢が正しい。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/325AC0000000073?occasion_date=20230401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q29",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 29,
    "type": "multiple-choice",
    "category": "相続・事業承継",
    "topicTags": [
      "相続・事業承継"
    ],
    "difficulty": 2,
    "question": "相続税額の計算上、遺産に係る基礎控除額は、\n「3,000万円+600万円×法定相続人の数」\nの算式により計算する。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "ア",
    "explanation": "相続税の基礎控除額は3,000万円に法定相続人1人当たり600万円を加えた額です。法定相続人が2人なら3,000万円＋600万円×2＝4,200万円です。実際に財産を受け取った人数ではなく、税法上の法定相続人の数を使います。",
    "choiceExplanations": {
      "ア": "基礎控除額の算式は「3,000万円+600万円×法定相続人の数」であり、記述のとおり正しい。",
      "イ": "3,000万円の定額分に、法定相続人1人当たり600万円を加える算式なので、本問の記述は正しいです。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/325AC0000000073?occasion_date=20230401",
      "https://laws.e-gov.go.jp/law/129AC0000000089?occasion_date=20230401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q30",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 30,
    "type": "multiple-choice",
    "category": "相続・事業承継",
    "topicTags": [
      "相続・事業承継"
    ],
    "difficulty": 2,
    "question": "相続税の申告書の提出先は、原則として、被相続人の死亡の時における住所地の所轄\n税務署長である。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "ア",
    "explanation": "相続税の申告先は、原則として亡くなった人の死亡時の住所を管轄する税務署長です。相続人が別の自治体に住んでいたり、主な相続財産が別の場所にあったりしても、それらの所在地で申告先は決まりません。\n\n「誰の、いつの住所か」を先に決めます。相続人が別々の地域に住んでいても、各人の住所や相続した土地の所在地で提出先を分けません。",
    "choiceExplanations": {
      "ア": "申告書の提出先は原則、被相続人死亡時の住所地の所轄税務署長であり、記述は正しい。",
      "イ": "提出先は被相続人の死亡時の住所地所轄税務署長であるため、誤っているとする本肢は誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/325AC0000000073?occasion_date=20230401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q31",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 31,
    "type": "multiple-choice",
    "category": "ライフプランニングと資金計画",
    "topicTags": [
      "ライフプランニングと資金計画"
    ],
    "difficulty": 2,
    "question": "一定の利率で複利運用しながら一定期間経過後に目標とする額を得るために必要な毎\n年の積立額を試算する際、目標とする額に乗じる係数は、( )である。",
    "choices": {
      "ア": "現価係数",
      "イ": "資本回収係数",
      "ウ": "減債基金係数"
    },
    "answer": "ウ",
    "explanation": "目標となる将来額から毎年の積立額を求めるには、目標額に減債基金係数を掛けます。現価係数は将来の一時金を現在価値に換算し、資本回収係数は今ある元本から毎年取り崩せる金額を求める際に使います。\n\n「ゴールから毎年の積立へ」と矢印を書きます。現価係数では答えが一時金になり、資本回収係数では出発点が現在の元本になってしまいます。",
    "choiceExplanations": {
      "ア": "現価係数は将来の目標額から現在必要な元本を求める係数であり、本問の用途とは異なるため誤り。",
      "イ": "資本回収係数は元本から毎年の取崩し(年金)額を求める係数であり、積立額算定には用いないため誤り。",
      "ウ": "減債基金係数は目標額を得るために必要な毎年の積立額を求める際に用いる係数であり、正しい。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q32",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 32,
    "type": "multiple-choice",
    "category": "ライフプランニングと資金計画",
    "topicTags": [
      "ライフプランニングと資金計画"
    ],
    "difficulty": 2,
    "question": "全国健康保険協会管掌健康保険の傷病手当金の支給期間は、同一の傷病に関して、そ\nの支給開始日から通算して最長で( )である。",
    "choices": {
      "ア": "1年",
      "イ": "1年6カ月",
      "ウ": "2年"
    },
    "answer": "イ",
    "explanation": "同一の傷病による傷病手当金は、支給開始日から通算して最長1年6カ月です。出勤などで支給されなかった期間を除いて数えるので、支給開始から暦の上で一律に1年6カ月が経てば終わるという意味ではありません。\n\n「支給された期間だけ時計が進む」と覚えます。短い方の選択肢は半年不足し、長い方は半年超過します。",
    "choiceExplanations": {
      "ア": "支給期間は1年ではなく通算して最長1年6カ月であるため誤り。",
      "イ": "傷病手当金は支給開始日から通算して最長1年6カ月支給されるため正しい。",
      "ウ": "支給期間は2年ではなく通算して最長1年6カ月であるため誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/211AC0000000070?occasion_date=20230401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q33",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 33,
    "type": "multiple-choice",
    "category": "ライフプランニングと資金計画",
    "topicTags": [
      "ライフプランニングと資金計画"
    ],
    "difficulty": 2,
    "question": "60歳0カ月で老齢基礎年金の繰上げ支給の請求をし、支給開始を60カ月繰り上げた場\n合、老齢基礎年金の減額率は( )となる。",
    "choices": {
      "ア": "24%",
      "イ": "42%",
      "ウ": "60%"
    },
    "answer": "ア",
    "explanation": "設問で想定する1962年4月2日以降生まれの人は、繰上げ1カ月につき0.4％減額されます。60カ月なら0.4％×60＝24％減額で、受給額は本来の76％です。減額は65歳以降も続きます。1962年4月1日以前生まれの人には月0.5％が適用されます。",
    "choiceExplanations": {
      "ア": "設問が想定する月0.4％の対象者は、支給開始を60カ月早めると0.4％×60＝24％減額されます。",
      "イ": "42％は出題当時の繰下げ増額率0.7％を60カ月分掛けた値です。ここでは繰上げの減額率を使います。",
      "ウ": "60は繰り上げた月数です。月数に設問で想定する1カ月当たりの減額率0.4％を掛けると24％です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/334AC0000000141?occasion_date=20230401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q34",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 34,
    "type": "multiple-choice",
    "category": "ライフプランニングと資金計画",
    "topicTags": [
      "ライフプランニングと資金計画"
    ],
    "difficulty": 2,
    "question": "遺族基礎年金を受給することができる遺族の範囲は、国民年金の被保険者等の死亡の\n当時、その者によって生計を維持され、かつ、所定の要件を満たす( )とされる。",
    "choices": {
      "ア": "子のある配偶者、子",
      "イ": "子のある妻、子",
      "ウ": "子のある配偶者、子、父母"
    },
    "answer": "ア",
    "explanation": "遺族基礎年金の受給対象は、死亡した人に生計を維持されていた、所定の要件を満たす子のある配偶者または子です。配偶者は妻に限らず夫も含みますが、父母は含まれません。\n\n「基礎は子を中心に」と覚えます。夫を除くと範囲が狭すぎ、上の世代まで加えると遺族厚生年金の範囲と混同します。",
    "choiceExplanations": {
      "ア": "「子のある配偶者、子」が現行(基準日時点)の受給対象要件どおりで正しい。",
      "イ": "「子のある妻、子」は2014年改正前の旧要件であり、基準日時点では誤り。",
      "ウ": "父母は遺族基礎年金の受給対象に含まれないため誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/334AC0000000141?occasion_date=20230401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q35",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 35,
    "type": "multiple-choice",
    "category": "ライフプランニングと資金計画",
    "topicTags": [
      "ライフプランニングと資金計画"
    ],
    "difficulty": 2,
    "question": "住宅ローンの元利均等返済方式と元金均等返済方式を比較した場合、借入額、金利、借\n入期間等の条件が同一であれば、通常、総返済額は( )。",
    "choices": {
      "ア": "元利均等返済方式のほうが多くなる",
      "イ": "元金均等返済方式のほうが多くなる",
      "ウ": "同じである"
    },
    "answer": "ア",
    "explanation": "元利均等返済は毎回の元利合計額を一定にするので、当初は利息の割合が大きく、元金の減り方が遅くなります。元金均等返済は毎回一定の元金を返し、残高が速く減ります。同じ借入条件なら、利息の累計が大きい元利均等返済の方が総返済額が多くなります。",
    "choiceExplanations": {
      "ア": "元金均等より利息総額が多くなり、総返済額も多くなるため正しい。",
      "イ": "実際は逆で、元金均等の総返済額は元利均等より少なくなるため誤り。",
      "ウ": "返済方式が異なれば利息総額も異なり、総返済額が同一にはならないため誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q36",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 36,
    "type": "multiple-choice",
    "category": "リスク管理",
    "topicTags": [
      "リスク管理"
    ],
    "difficulty": 2,
    "question": "国内で事業を行う生命保険会社が破綻した場合、生命保険契約者保護機構による補償\nの対象となる保険契約については、高予定利率契約を除き、破綻時の( )の90%\nまで補償される。",
    "choices": {
      "ア": "解約返戻金相当額",
      "イ": "責任準備金等",
      "ウ": "既払込保険料相当額"
    },
    "answer": "イ",
    "explanation": "高予定利率契約を除く対象契約では、破綻時に将来の保険金などの支払いに備えて積み立てている責任準備金等の90％までが補償されます。解約返戻金やそれまでに支払った保険料の90％が補償される仕組みではありません。\n\n「破綻時に会社が将来に備えている額」と考えます。契約者が今やめたら戻る額とも、過去に払い込んだ総額とも区別しましょう。",
    "choiceExplanations": {
      "ア": "補償基準は解約返戻金相当額ではなく責任準備金等であるため誤り。",
      "イ": "責任準備金等の90%が補償基準であり正しい。",
      "ウ": "既払込保険料相当額は補償基準ではないため誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q37",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 37,
    "type": "multiple-choice",
    "category": "リスク管理",
    "topicTags": [
      "リスク管理"
    ],
    "difficulty": 2,
    "question": "生命保険の保険料は、( 1 )および収支相等の原則に基づき、予定死亡率、( 2 )、予\n定事業費率の3つの予定基礎率を用いて計算される。",
    "choices": {
      "ア": "1 大数の法則 2 予定利率",
      "イ": "1 適合性の原則 2 予定利率",
      "ウ": "1 大数の法則 2 予定損害率"
    },
    "answer": "ア",
    "explanation": "大数の法則により、多数の契約を集めると死亡率の見通しが立てやすくなります。収支相等の原則の下で、保険金支払の見込みを表す予定死亡率、運用収益を見込む予定利率、事業費を見込む予定事業費率を用いるため、アの組合せです。\n\n「大勢から確率、運用から利率」とたどります。適合性の原則は顧客に合う商品を勧める際の考え方で、予定損害率も資金運用の収益を示す率ではありません。",
    "choiceExplanations": {
      "ア": "大数の法則と予定利率の組み合わせが保険料算定の基本原則・基礎率として正しい。",
      "イ": "適合性の原則は販売勧誘上の原則であり、保険料算定原則ではないため誤り。",
      "ウ": "予定損害率は損害保険の概念であり、生命保険の3予定基礎率に含まれないため誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/323AC0000000025?occasion_date=20230401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q38",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 38,
    "type": "multiple-choice",
    "category": "リスク管理",
    "topicTags": [
      "リスク管理"
    ],
    "difficulty": 2,
    "question": "地震保険の保険金額は、火災保険の保険金額の30%から50%までの範囲内で設定する\nが、居住用建物については( 1 )、生活用動産(家財)については( 2 )が上限\nとなる。",
    "choices": {
      "ア": "1 1,000万円 2 200万円",
      "イ": "1 3,000万円 2 500万円",
      "ウ": "1 5,000万円 2 1,000万円"
    },
    "answer": "ウ",
    "explanation": "地震保険の設定額は二段階で決まります。まず火災保険金額の30〜50％の範囲を求め、次に建物5,000万円、家財1,000万円の上限をそれぞれ適用します。例えば建物の火災保険金額が1億2,000万円の場合、50％の6,000万円に達する前に建物の上限がかかります。",
    "choiceExplanations": {
      "ア": "出題当時の建物の上限は5,000万円、家財は1,000万円です。この組合せでは両方とも上限の5分の1です。",
      "イ": "建物3,000万円、家財500万円は個々の契約ではあり得ますが、問われている法定上限より両方とも低い額です。",
      "ウ": "居住用建物5,000万円・家財1,000万円が正しい上限額。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q39",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 39,
    "type": "multiple-choice",
    "category": "リスク管理",
    "topicTags": [
      "リスク管理"
    ],
    "difficulty": 2,
    "question": "がん保険では、一般に、( )程度の免責期間が設けられており、この期間中に\nがんと診断確定されたとしても、がん診断給付金は支払われない。",
    "choices": {
      "ア": "30日間",
      "イ": "60日間",
      "ウ": "90日間"
    },
    "answer": "ウ",
    "explanation": "一般的ながん保険では、契約当初に約90日間の免責期間が設けられます。この間にがんと診断が確定しても診断給付金の対象になりません。アの30日間とイの60日間は、いずれも設問が尋ねる一般的な期間より短いです。",
    "choiceExplanations": {
      "ア": "30日間は約1カ月です。一般的ながん保険では契約当初の約3カ月は診断給付金の保障が始まりません。",
      "イ": "一般的な免責期間は約90日間なので、60日が経過した時点ではまだ免責期間中です。",
      "ウ": "90日間が一般的ながん保険の免責期間として正しい。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q40",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 40,
    "type": "multiple-choice",
    "category": "リスク管理",
    "topicTags": [
      "リスク管理"
    ],
    "difficulty": 2,
    "question": "生命保険契約において、契約者(=保険料負担者)および死亡保険金受取人がAさん、\n被保険者がAさんの父親である場合、Aさんの父親の死亡によりAさんが受け取る死亡\n保険金は、( )の課税対象となる。",
    "choices": {
      "ア": "贈与税",
      "イ": "相続税",
      "ウ": "所得税"
    },
    "answer": "ウ",
    "explanation": "保険料を負担したAさんが自分で死亡保険金を受け取るため、所得税の対象です。一時金なら原則として一時所得に当たります。父が保険料を負担していた場合は相続税、父とAさんのどちらでもない第三者が負担していた場合は贈与税の対象になります。",
    "choiceExplanations": {
      "ア": "保険料負担者・被保険者・受取人がそれぞれ別であれば贈与税の対象です。本問ではAさんが保険料を負担し、自分で受け取ります。",
      "イ": "相続税は契約者と被保険者が同一の場合に課税されるが、本問は異なるため誤り。",
      "ウ": "契約者=受取人のため、受け取る保険金は一時所得として所得税の対象となり正しい。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/340AC0000000033?occasion_date=20230401",
      "https://laws.e-gov.go.jp/law/325AC0000000073?occasion_date=20230401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q41",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 41,
    "type": "multiple-choice",
    "category": "金融資産運用",
    "topicTags": [
      "金融資産運用"
    ],
    "difficulty": 2,
    "question": "株式投資信託の運用において、企業の売上高や利益の伸び率が市場平均よりも高いな\nど、企業の成長性に着目して選定した銘柄に投資する手法を、( )という。",
    "choices": {
      "ア": "グロース運用",
      "イ": "バリュー運用",
      "ウ": "トップダウン・アプローチ"
    },
    "answer": "ア",
    "explanation": "企業の売上高や利益が将来どれだけ伸びるかを重視して銘柄を選ぶため、アのグロース運用です。バリュー運用は企業価値に比べた株価の割安さを見ます。トップダウンは経済や業界の動向から個別銘柄へ絞り込む手順です。",
    "choiceExplanations": {
      "ア": "売上高や利益の伸び率など企業の成長性に着目して投資する手法で、設問の説明と一致するため正しい。",
      "イ": "割安株(株価が資産価値等より低い銘柄)に着目する運用手法であり、成長性重視ではないため誤り。",
      "ウ": "マクロ経済や産業動向から個別銘柄へ絞り込む分析手順を指す用語で、成長性への着目とは無関係のため誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q42",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 42,
    "type": "multiple-choice",
    "category": "金融資産運用",
    "topicTags": [
      "金融資産運用"
    ],
    "difficulty": 2,
    "question": "株式の投資指標のうち、( )は、株価を1株当たり純資産で除して算出される。",
    "choices": {
      "ア": "PBR",
      "イ": "PER",
      "ウ": "ROE"
    },
    "answer": "ア",
    "explanation": "株価が1株当たり純資産の何倍かを示す指標はPBRです。例えば株価1,500円、1株当たり純資産1,000円なら、PBRは1,500円÷1,000円＝1.5倍です。PERの分母は1株当たり純利益で、ROEは純利益を自己資本で割った収益率です。",
    "choiceExplanations": {
      "ア": "株価を1株当たり純資産(BPS)で除して算出する指標であり、設問の説明と一致するため正しい。",
      "イ": "PERは株価を1株当たり純利益(EPS)で除して算出する指標であり、純資産ではないため誤り。",
      "ウ": "ROEは純利益を自己資本で除して算出する収益性指標であり、株価を用いる指標ではないため誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q43",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 43,
    "type": "multiple-choice",
    "category": "金融資産運用",
    "topicTags": [
      "金融資産運用"
    ],
    "difficulty": 2,
    "question": "A資産の期待収益率が2.0%、B資産の期待収益率が5.0%の場合に、A資産を40%、B\n資産を60%の割合で組み入れたポートフォリオの期待収益率は、( )である。",
    "choices": {
      "ア": "3.5%",
      "イ": "3.8%",
      "ウ": "7.0%"
    },
    "answer": "イ",
    "explanation": "資産ごとの期待収益率に組入比率を掛けて足します。Aの寄与は2.0％×0.40＝0.8％、Bは5.0％×0.60＝3.0％なので、合計は3.8％です。3.5％は両資産を半分ずつ持つ場合の平均で、7.0％は比率を掛けずに足した値です。",
    "choiceExplanations": {
      "ア": "2.0%×40%+5.0%×60%=3.8%であり、3.5%は計算結果と一致しないため誤り。",
      "イ": "各資産の期待収益率を組入比率で加重平均すると2.0%×0.4+5.0%×0.6=3.8%となり正しい。",
      "ウ": "7.0％は2.0％と5.0％を組入比率で調整せずにそのまま加えた値です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q44",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 44,
    "type": "multiple-choice",
    "category": "金融資産運用",
    "topicTags": [
      "金融資産運用"
    ],
    "difficulty": 2,
    "question": "2024年中にNISAの「成長投資枠」を利用して上場株式を購入することができる限度額\n(年間投資枠)は、年間( )である。",
    "choices": {
      "ア": "102万円",
      "イ": "120万円",
      "ウ": "240万円"
    },
    "answer": "ウ",
    "explanation": "設問で尋ねているのは、2024年に上場株式を購入できる成長投資枠の年間上限です。年240万円で、つみたて投資枠の年120万円の2倍です。102万円は、ほかに買付けがなければ成長投資枠に収まる金額ですが、その上限ではありません。",
    "choiceExplanations": {
      "ア": "2024年の成長投資枠は年間240万円です。102万円を購入しても、ほかに利用がなければ138万円分残ります。",
      "イ": "年間120万円は、対象の投資信託などを積み立てるつみたて投資枠の上限です。設問の上場株式の購入に使う枠とは異なります。",
      "ウ": "2024年開始の新NISAにおける成長投資枠の年間投資枠は240万円であり、設問と一致するため正しい。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q45",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 45,
    "type": "multiple-choice",
    "category": "金融資産運用",
    "topicTags": [
      "金融資産運用"
    ],
    "difficulty": 2,
    "question": "預金保険制度の対象金融機関に預け入れた( )は、預入金額の多寡にかかわら\nず、その全額が預金保険制度による保護の対象となる。",
    "choices": {
      "ア": "定期積金",
      "イ": "決済用預金",
      "ウ": "定期預金"
    },
    "answer": "イ",
    "explanation": "無利息で、いつでも払い戻しができ、振込などの決済に使える決済用預金は全額保護されます。定期積金と定期預金は一般預金等に当たり、預金者1人につき1金融機関ごとに、他の一般預金等と合算した元本1,000万円までとその利息等が保護されます。\n\n「すぐ払える決済用だけ全額」と覚えます。満期を設けて積み立てたり預けたりする残りの二つは、どちらも合算する側です。",
    "choiceExplanations": {
      "ア": "定期積金は一般預金等に区分され、保護は他の一般預金等と合算して1,000万円までとその利息が対象のため誤り。",
      "イ": "無利息・要求払い・決済サービス提供の要件を満たす決済用預金は、金額の多寡にかかわらず全額保護されるため正しい。",
      "ウ": "定期預金は一般預金等に区分され、保護は他の一般預金等と合算して1,000万円までとその利息が対象のため誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q46",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 46,
    "type": "multiple-choice",
    "category": "タックスプランニング",
    "topicTags": [
      "タックスプランニング"
    ],
    "difficulty": 2,
    "question": "所得税において、国債や地方債などの特定公社債の利子は、原則として、( 1 )課\n税の対象となるが、確定申告不要制度を選択すること( 2 )。",
    "choices": {
      "ア": "1 総合 2 ができる",
      "イ": "1 源泉分離 2 はできない",
      "ウ": "1 申告分離 2 ができる"
    },
    "answer": "ウ",
    "explanation": "特定公社債の利子を申告する場合は、給与などと合算する総合課税ではなく、申告分離課税になります。源泉徴収された金額で納税を済ませる確定申告不要制度も選択できるため、ウの組合せが適切です。\n\n判断は「申告したらどう課税されるか」「申告を省けるか」の順です。源泉徴収されていても、申告して精算できるので源泉分離課税とは区別します。",
    "choiceExplanations": {
      "ア": "特定公社債の利子は総合課税の対象ではなく、申告分離課税(または申告不要)の対象であるため誤り。",
      "イ": "特定公社債の利子は源泉分離課税の対象ではなく、確定申告不要制度を選択することもできるため誤り。",
      "ウ": "特定公社債の利子は原則として申告分離課税の対象となり、確定申告不要制度を選択することもできるため正しい。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/340AC0000000033?occasion_date=20230401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q47",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 47,
    "type": "multiple-choice",
    "category": "タックスプランニング",
    "topicTags": [
      "タックスプランニング"
    ],
    "difficulty": 2,
    "question": "所得税において、( )は、所得控除に該当する。",
    "choices": {
      "ア": "配当控除",
      "イ": "雑損控除",
      "ウ": "住宅借入金等特別控除"
    },
    "answer": "イ",
    "explanation": "災害や盗難などで生じた一定の損失に対する雑損控除は、税率を掛ける前の所得から差し引きます。配当控除と住宅借入金等特別控除は、税率を掛けた後の所得税額から差し引く税額控除です。\n\n計算の順番を「所得から雑損を引く、税率を掛ける、税額から配当・住宅分を引く」と覚えれば、名前にすべて「控除」が付いていても区別できます。",
    "choiceExplanations": {
      "ア": "配当控除は所得税額から直接差し引く税額控除であり、所得控除には該当しないため誤り。",
      "イ": "雑損控除は災害等による損失に係る所得控除の一つであり、設問の内容に該当するため正しい。",
      "ウ": "住宅借入金等特別控除(住宅ローン控除)は税額控除であり、所得控除には該当しないため誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/340AC0000000033?occasion_date=20230401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q48",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 48,
    "type": "multiple-choice",
    "category": "タックスプランニング",
    "topicTags": [
      "タックスプランニング"
    ],
    "difficulty": 2,
    "question": "納税者が2012年1月1日以後に締結した生命保険契約により、一般の生命保険料控除\nの対象となる保険料、個人年金保険料控除の対象となる保険料および介護医療保険料控\n除の対象となる保険料をそれぞれ年間10万円支払った場合、所得税において、支払った\n年分の生命保険料控除の控除額は、( )となる。",
    "choices": {
      "ア": "12万円",
      "イ": "15万円",
      "ウ": "30万円"
    },
    "answer": "ア",
    "explanation": "出題時の新制度では、一般・個人年金・介護医療の各区分で、年間保険料が8万円を超えると控除額は4万円です。いずれも10万円を支払っているので、4万円×3区分＝12万円です。支払保険料の合計30万円をそのまま控除することはできません。",
    "choiceExplanations": {
      "ア": "新制度の生命保険料控除は各区分の控除額が最高4万円で、3区分合計の適用限度額は12万円となるため正しい。",
      "イ": "新制度の合計適用限度額である12万円と一致しない金額であり、控除額として誤り。",
      "ウ": "各区分の支払保険料10万円をそのまま合計した金額であり、各区分の控除上限4万円を超えるため誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/340AC0000000033?occasion_date=20230401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q49",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 49,
    "type": "multiple-choice",
    "category": "タックスプランニング",
    "topicTags": [
      "タックスプランニング"
    ],
    "difficulty": 2,
    "question": "住宅ローンを利用してマンションを取得し、新たに所得税における住宅借入金等特別\n控除の適用を受ける場合、住宅借入金の償還期間は( )以上でなければならない。",
    "choices": {
      "ア": "10年",
      "イ": "13年",
      "ウ": "15年"
    },
    "answer": "ア",
    "explanation": "住宅ローン控除を受ける借入金は、契約上の返済期間が10年以上であることが要件です。13年という数字は一定の住宅の控除の適用期間に関係するもので、借入金の最低返済期間は13年でも15年でもありません。\n\n問われているのは「何年借りるか」です。「何年分の税金が軽くなるか」とは別に、返済予定表の最初と最後の返済時期に注目しましょう。",
    "choiceExplanations": {
      "ア": "正しい。住宅借入金等特別控除の適用には償還期間10年以上が要件。",
      "イ": "誤り。13年という要件はなく、控除の適用要件は10年以上である。",
      "ウ": "誤り。15年という要件はなく、控除の適用要件は10年以上である。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/340AC0000000033?occasion_date=20230401",
      "https://laws.e-gov.go.jp/law/332AC0000000026?occasion_date=20230401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q50",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 50,
    "type": "multiple-choice",
    "category": "タックスプランニング",
    "topicTags": [
      "タックスプランニング"
    ],
    "difficulty": 2,
    "question": "年末調整の対象となる給与所得者のうち、( )は、所得税の確定申告をする必要\nがある。",
    "choices": {
      "ア": "給与の年間収入金額が1,000万円を超える者",
      "イ": "初めて住宅借入金等特別控除の適用を受けようとする者",
      "ウ": "生命保険料控除の適用を受けようとする者"
    },
    "answer": "イ",
    "explanation": "給与所得者が初めて住宅ローン控除を受ける年は、確定申告で適用を受けます。生命保険料控除は年末調整で処理でき、給与収入が1,000万円を超えることだけで確定申告が必要になるわけではありません。給与収入による年末調整の対象外の基準は2,000万円超です。",
    "choiceExplanations": {
      "ア": "誤り。年末調整の対象外となるのは給与収入2,000万円超の者であり、1,000万円超は該当しない。",
      "イ": "正しい。住宅借入金等特別控除は初年度のみ確定申告が必要で、2年目以降は年末調整で対応できる。",
      "ウ": "誤り。生命保険料控除は年末調整の対象となる控除であり、これのみでは確定申告は不要。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/340AC0000000033?occasion_date=20230401",
      "https://laws.e-gov.go.jp/law/332AC0000000026?occasion_date=20230401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q51",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 51,
    "type": "multiple-choice",
    "category": "不動産",
    "topicTags": [
      "不動産"
    ],
    "difficulty": 2,
    "question": "宅地建物取引業法上の媒介契約のうち、( 1 )では、依頼者は他の宅地建物取引業\n者に重ねて媒介の依頼をすることができるが、( 2 )では、依頼者は他の宅地建物取\n引業者に重ねて媒介の依頼をすることが禁じられている。",
    "choices": {
      "ア": "1 一般媒介契約 2 専任媒介契約",
      "イ": "1 専任媒介契約 2 一般媒介契約",
      "ウ": "1 専任媒介契約 2 専属専任媒介契約"
    },
    "answer": "ア",
    "explanation": "一般媒介契約では同じ物件を他の業者にも依頼できますが、専任媒介契約では重ねて依頼できません。専属専任媒介契約でも他社への依頼は禁止されるため、最初の空欄を専任媒介契約とするイ・ウは適切ではありません。\n\n「専」の字が付けば依頼先を絞ると覚えます。さらに専属専任では、自分で見つけた相手と直接契約することにも制限があります。",
    "choiceExplanations": {
      "ア": "正しい。1は重複依頼可能な一般媒介契約、2は重複依頼禁止の専任媒介契約で問題文と一致する。",
      "イ": "誤り。1,2が逆であり、重複可能な一般媒介契約が1、重複禁止の専任媒介契約が2であるべき。",
      "ウ": "空欄（2）の専属専任媒介契約でも重複依頼は禁止されますが、空欄（1）の専任媒介契約でも重複依頼はできないため、この組合せは誤りです。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/327AC1000000176?occasion_date=20230401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q52",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 52,
    "type": "multiple-choice",
    "category": "不動産",
    "topicTags": [
      "不動産"
    ],
    "difficulty": 2,
    "question": "建築基準法によれば、都市計画区域および準都市計画区域内にある建築物の敷地は、原\n則として、幅員( 1 )以上の道路に( 2 )以上接していなければならない。",
    "choices": {
      "ア": "1 2m 2 4m",
      "イ": "1 4m 2 2m",
      "ウ": "1 6m 2 3m"
    },
    "answer": "イ",
    "explanation": "道路そのものの幅が原則4m以上で、敷地がその道路に接する部分は2m以上必要です。道路の幅員と敷地の接道長さは別の寸法です。アは順序が逆で、ウの6m・3mはいずれも一般的な要件とは異なります。",
    "choiceExplanations": {
      "ア": "誤り。数値が逆で、幅員は4m以上、接道は2m以上とするのが正しい要件である。",
      "イ": "正しい。幅員4m以上の道路に2m以上接するという接道義務の内容と一致する。",
      "ウ": "誤り。幅員6m、接道3mという数値の接道義務規定は存在しない。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/325AC0000000201?occasion_date=20230401",
      "https://laws.e-gov.go.jp/law/343AC0000000100?occasion_date=20230401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q53",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 53,
    "type": "multiple-choice",
    "category": "不動産",
    "topicTags": [
      "不動産"
    ],
    "difficulty": 2,
    "question": "建物の区分所有等に関する法律(区分所有法)によれば、区分所有者および議決権の\n各( )以上の多数による集会の決議により、規約の変更をすることができる。",
    "choices": {
      "ア": "3分の2",
      "イ": "4分の3",
      "ウ": "5分の4"
    },
    "answer": "イ",
    "explanation": "出題時の区分所有法では、規約変更の決議には区分所有者の人数と議決権数の両方で各4分の3以上が必要です。3分の2では規約変更の要件を満たさず、5分の4は当時の建替え決議の原則的な基準です。\n\n「頭数と票数に同じ基準」と覚えます。持分の大きい人だけで議決権の要件を満たしても、人数の不足は補えません。",
    "choiceExplanations": {
      "ア": "誤り。3分の2以上は規約変更の要件ではなく、他の決議事項に用いられる要件である。",
      "イ": "正しい。規約の変更は区分所有者及び議決権の各4分の3以上の集会決議によって行うことができる。",
      "ウ": "誤り。5分の4以上は建替え決議等、規約変更より重い決議の要件である。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/337AC0000000069?occasion_date=20230401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q54",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 54,
    "type": "multiple-choice",
    "category": "不動産",
    "topicTags": [
      "不動産"
    ],
    "difficulty": 2,
    "question": "個人が土地を譲渡した場合の所得税額の計算において、当該譲渡に係る所得が長期譲\n渡所得に区分されるためには、土地を譲渡した年の1月1日において所有期間が( )\nを超えていなければならない。",
    "choices": {
      "ア": "5年",
      "イ": "10年",
      "ウ": "15年"
    },
    "answer": "ア",
    "explanation": "土地の長期譲渡所得は、売った日ではなく譲渡年の1月1日時点で所有期間が5年を超えているかで判定します。ちょうど5年は含みません。10年は一定の居住用財産の軽減税率に関係する基準で、長期・短期の区分には10年や15年の保有を要しません。",
    "choiceExplanations": {
      "ア": "正しい。譲渡した年の1月1日において所有期間が5年を超えれば長期譲渡所得に区分される。",
      "イ": "誤り。10年超という要件はなく、長期譲渡所得の判定基準は5年超である。",
      "ウ": "誤り。15年超という要件はなく、長期譲渡所得の判定基準は5年超である。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/340AC0000000033?occasion_date=20230401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q55",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 55,
    "type": "multiple-choice",
    "category": "不動産",
    "topicTags": [
      "不動産"
    ],
    "difficulty": 2,
    "question": "自己が居住していた家屋を譲渡する場合、その家屋に自己が居住しなくなった日から\n( 1 )を経過する日の属する年の( 2 )までの間に譲渡しなければ、「居住用財\n産を譲渡した場合の3,000万円の特別控除」の適用を受けることができない。",
    "choices": {
      "ア": "1 1年 2 12月31日",
      "イ": "1 3年 2 3月15日",
      "ウ": "1 3年 2 12月31日"
    },
    "answer": "ウ",
    "explanation": "以前住んでいた家屋の譲渡期限は、居住をやめた日から3年を経過する日の属する年の12月31日です。例えば2021年6月に転居したなら、3年後の2024年の年末が期限です。3月15日はこの譲渡期限ではありません。",
    "choiceExplanations": {
      "ア": "誤り。期間要件は1年ではなく3年であり、1年では期間要件を満たさない。",
      "イ": "誤り。期間は3年で正しいが、期限は3月15日ではなく12月31日までである。",
      "ウ": "正しい。居住しなくなった日から3年を経過する日の属する年の12月31日までの譲渡という要件と一致する。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q56",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 56,
    "type": "multiple-choice",
    "category": "相続・事業承継",
    "topicTags": [
      "相続・事業承継"
    ],
    "difficulty": 2,
    "question": "父母のそれぞれから同一年中に暦年課税による贈与を受けた場合、贈与税額の計算上、\n贈与税の課税価格から基礎控除額として最高で( )を控除することができる。",
    "choices": {
      "ア": "80万円",
      "イ": "110万円",
      "ウ": "220万円"
    },
    "answer": "イ",
    "explanation": "暦年課税の基礎控除は、受贈者1人につき1年当たり110万円です。父から受けた額と母から受けた額を足し、そこから110万円を一度だけ差し引きます。贈与者ごとに差し引いて220万円を控除することはできません。",
    "choiceExplanations": {
      "ア": "誤り。基礎控除額は80万円ではなく110万円である。",
      "イ": "正しい。基礎控除は受贈者ごとに年間110万円が上限であり、父母複数からの贈与でも合計110万円までとなる。",
      "ウ": "誤り。父母それぞれから110万円ずつ計220万円を控除できるわけではなく、受贈者ごとの上限は110万円である。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/325AC0000000073?occasion_date=20230401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q57",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 57,
    "type": "multiple-choice",
    "category": "相続・事業承継",
    "topicTags": [
      "相続・事業承継"
    ],
    "difficulty": 2,
    "question": "下記の〈親族関係図〉において、Aさんの相続における子Cさんの法定相続分は、\n( )\nである。なお、AさんとBさんは、Aさんの相続開始前に離婚している。\n\n〈親族関係図〉\n父Eさん 母Fさん\n\n元夫Bさん\n\n子Cさん 子Dさん",
    "choices": {
      "ア": "2分の1",
      "イ": "3分の1",
      "ウ": "4分の1"
    },
    "answer": "ア",
    "explanation": "離婚した元夫Bさんは配偶者として相続せず、第1順位の子CさんとDさんがいるため、父母Eさん・Fさんも相続しません。子2人が遺産を均等に分けるので、Cさんの法定相続分は1÷2＝2分の1です。\n\n「配偶者を確定し、次に血族の順位を確認」と進めます。元夫を含めて三等分したり、元夫に半分を残してから子で分けたりする必要はありません。",
    "choiceExplanations": {
      "ア": "離婚した元夫Bは相続人とならず、相続人は子CとDの2人のみ。均等按分のため子Cの相続分は2分の1で正しい。",
      "イ": "子が3人以上で均等按分する場合の数値。本問の子はCとDの2人のみなので3分の1は誤り。",
      "ウ": "配偶者と子が共同相続する場合の子の取り分に近い数値だが、Bは離婚済みで相続人でないため誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/129AC0000000089?occasion_date=20230401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q58",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 58,
    "type": "multiple-choice",
    "category": "相続・事業承継",
    "topicTags": [
      "相続・事業承継"
    ],
    "difficulty": 2,
    "question": "死亡したAさんが所有していた上場株式Xを相続により取得した場合の1株当たりの\n相続税評価額は、下記の〈資料〉によれば、( )である。\n\n〈資料〉上場株式Xの価格\nAさんが死亡した月の前々月の毎日の最終価格の月平均額 : 540円\nAさんが死亡した月の前月の毎日の最終価格の月平均額 : 600円\nAさんが死亡した月の毎日の最終価格の月平均額 : 620円\nAさんが死亡した日の最終価格 : 600円",
    "choices": {
      "ア": "540円",
      "イ": "600円",
      "ウ": "620円"
    },
    "answer": "ア",
    "explanation": "相続による上場株式の評価では、死亡日の最終価格600円と、死亡月からさかのぼる3カ月の月平均額620円・600円・540円を比較します。最も低いのは前々月の540円で、4つの値の平均を取る必要はありません。\n\n「当日と、当月・前月・前々月を並べて最安値」と覚えます。当日だけで決めたり、最も高い月平均額を選んだりしないのがポイントです。",
    "choiceExplanations": {
      "ア": "比較対象4値(600,620,600,540)のうち前々月の月平均額540円が最も低く、これが評価額となるため正しい。",
      "イ": "死亡日終値・前月の月平均額と同じ600円だが、より低い前々月540円があるため評価額に採用されず誤り。",
      "ウ": "死亡月の月平均額で4値中最も高く、評価には最も低い価額を採用するルールに反するため誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/325AC0000000073?occasion_date=20230401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q59",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 59,
    "type": "multiple-choice",
    "category": "相続・事業承継",
    "topicTags": [
      "相続・事業承継"
    ],
    "difficulty": 2,
    "question": "貸家建付地の相続税評価額は、その自用地としての価額が1億5,000万円、借地権割合\nが60%、借家権割合が30%、賃貸割合が100%である場合、( )となる。",
    "choices": {
      "ア": "6,000万円",
      "イ": "9,000万円",
      "ウ": "1億2,300万円"
    },
    "answer": "ウ",
    "explanation": "貸家建付地では、自用地価額から借地権割合・借家権割合・賃貸割合をすべて掛けた分を控除します。減額割合は0.60×0.30×1.00＝0.18です。1億5,000万円×0.18＝2,700万円を差し引くと、評価額は1億2,300万円です。",
    "choiceExplanations": {
      "ア": "自用地価額に借地権割合60%のみを乗じた数値で、貸家建付地の減額計算式とは異なるため誤り。",
      "イ": "自用地価額の60%に相当する金額だが、賃貸割合を考慮した正しい減額計算に基づかないため誤り。",
      "ウ": "1.5億円×(1-0.6×0.3×1.0)=1.5億円×0.82=1億2,300万円と一致し正しい。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/325AC0000000073?occasion_date=20230401",
      "https://laws.e-gov.go.jp/law/403AC0000000090?occasion_date=20230401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2024-published-gakka-q60",
    "exam": "fp3",
    "session": "gakka",
    "year": 2024,
    "season": "published",
    "qNumber": 60,
    "type": "multiple-choice",
    "category": "相続・事業承継",
    "topicTags": [
      "相続・事業承継"
    ],
    "difficulty": 2,
    "question": "相続人が相続により取得した宅地が「小規模宅地等についての相続税の課税価格の計\n算の特例」における特定居住用宅地等に該当する場合、その宅地のうち( 1 )まで\nを限度面積として、評価額の( 2 )相当額を減額した金額を、相続税の課税価格に\n算入すべき価額とすることができる。",
    "choices": {
      "ア": "1 200m2 2 50%",
      "イ": "1 330m2 2 80%",
      "ウ": "1 400m2 2 80%"
    },
    "answer": "イ",
    "explanation": "特定居住用宅地等では330㎡までの部分を80％減額し、その部分の評価額の20％を相続税の課税価格に算入します。200㎡・50％は貸付事業用宅地等、400㎡・80％は特定事業用宅地等の基準です。\n\n「自宅は居住用」と用途を先に決めます。事業用と減額割合が同じなので、割合だけで選ばず、面積まで照合しましょう。",
    "choiceExplanations": {
      "ア": "限度面積200m2・減額50%は貸付事業用宅地等の数値であり、特定居住用宅地等には該当しないため誤り。",
      "イ": "特定居住用宅地等の限度面積330m2・減額割合80%と一致し、指定法令基準日時点でも正しい内容である。",
      "ウ": "限度面積400m2は特定事業用宅地等の数値であり、特定居住用宅地等の330m2とは異なるため誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202405_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2024年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/325AC0000000073?occasion_date=20230401",
      "https://laws.e-gov.go.jp/law/332AC0000000026?occasion_date=20230401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2023-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q1",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 1,
    "type": "multiple-choice",
    "category": "ライフプランニングと資金計画",
    "topicTags": [
      "ライフプランニングと資金計画"
    ],
    "difficulty": 2,
    "question": "税理士の登録を受けていないファイナンシャル・プランナーが、顧客のために反復継\n続して確定申告書を作成しても、その行為が無償であれば税理士法に抵触しない。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "イ",
    "explanation": "確定申告書などの税務書類を他人の依頼で反復継続して作る行為は、税理士の独占業務に当たります。報酬を受け取らなくても「業として」の作成に当たり得るため、無償なら抵触しないとする本文は誤りです。\n\n「無料ならよい」と考えず、誰の申告書を作るのかに注目します。架空の事例で書き方を教える場合と、実際に顧客の申告書を作成する場合を区別しましょう。",
    "choiceExplanations": {
      "ア": "無償なら抵触しないとする内容。税理士法は有償無償を問わず業として反復継続する税務書類作成等を禁止しており誤り。",
      "イ": "税理士でない者が無償でも業として反復継続して確定申告書を作成すれば税理士法の独占業務に抵触するため、本肢が正しい。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q2",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 2,
    "type": "multiple-choice",
    "category": "ライフプランニングと資金計画",
    "topicTags": [
      "ライフプランニングと資金計画"
    ],
    "difficulty": 2,
    "question": "雇用保険の高年齢雇用継続基本給付金は、原則として、60歳以上65歳未満の被保険者\nが、60歳到達時点に比べて賃金月額が85%未満に低下した状態で就労している場合に支\n給される。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "イ",
    "explanation": "高年齢雇用継続基本給付金は、一定の加入要件を満たす60歳以上65歳未満の人の各月の賃金が、60歳到達時等の賃金の75％未満まで低下した場合に支給されます。例えば基準額が月30万円なら、22万5,000円未満が基準です。\n\n「元の賃金の四分の三を下回ったか」と考えます。設問の割合を使うと、まだ基準まで下がっていない人まで含めてしまいます。",
    "choiceExplanations": {
      "ア": "支給要件の賃金低下水準を85%未満とする内容だが、正しい基準は75%未満であり誤り。",
      "イ": "実際の支給基準は60歳到達時賃金の75%未満への低下であり、本肢の「85%未満」との記述は誤りのため、本肢(誤りとする判定)が正しい。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/349AC0000000116?occasion_date=20240401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q3",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 3,
    "type": "multiple-choice",
    "category": "ライフプランニングと資金計画",
    "topicTags": [
      "ライフプランニングと資金計画"
    ],
    "difficulty": 2,
    "question": "国民年金の第1号被保険者の収入により生計を維持している配偶者で、20歳以上60歳\n未満の者は、国民年金の第3号被保険者となる。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "イ",
    "explanation": "第3号被保険者となるのは、原則として厚生年金に加入する第2号被保険者に扶養される20歳以上60歳未満の配偶者です。第1号被保険者に扶養されている配偶者は、この要件を満たさないため、本文は誤りです。\n\n最初に、扶養する側が会社員などの第2号かを確認します。自営業者に扶養されているというだけでは、配偶者の年齢が条件に合っても第3号にはなりません。",
    "choiceExplanations": {
      "ア": "第1号被保険者の配偶者が第3号になるとする内容だが、第3号は第2号被保険者の被扶養配偶者のみが対象であり誤り。",
      "イ": "第1号被保険者に扶養される配偶者は第3号被保険者にならず自ら第1号被保険者となるため、本肢の記述は正しい。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/334AC0000000141?occasion_date=20240401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q4",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 4,
    "type": "multiple-choice",
    "category": "ライフプランニングと資金計画",
    "topicTags": [
      "ライフプランニングと資金計画"
    ],
    "difficulty": 2,
    "question": "国民年金の第3号被保険者は、確定拠出年金の個人型年金に加入することができる。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "ア",
    "explanation": "第3号被保険者に当たる被扶養配偶者も、個人型確定拠出年金（iDeCo）に加入して自分で掛金を拠出できます。国民年金で第3号の本人が保険料を個別に納めないことは、iDeCoへの加入を妨げません。\n\n国民年金の保険料を本人が直接納めないことと、自分で老後資金を積み立てられるかは別です。「基礎年金の上に任意で積む」と整理しましょう。",
    "choiceExplanations": {
      "ア": "第3号被保険者もiDeCoに加入できるため、本肢の記述は正しい。",
      "イ": "第3号被保険者がiDeCoに加入できないとする内容だが、実際には加入可能であり誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/334AC0000000141?occasion_date=20240401",
      "https://laws.e-gov.go.jp/law/413AC0000000088?occasion_date=20240401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q5",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 5,
    "type": "multiple-choice",
    "category": "ライフプランニングと資金計画",
    "topicTags": [
      "ライフプランニングと資金計画"
    ],
    "difficulty": 2,
    "question": "小規模企業共済の掛金月額は、1,000円から7万円までの範囲内で500円単位で選択す\nることができる。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "ア",
    "explanation": "小規模企業共済の掛金は、出題基準日では月1,000円から7万円までの範囲で、500円刻みで設定できます。下限と刻み幅は別の条件なので、下限の次は月2,000円ではなく1,500円です。500円は下限を下回り、1,250円は刻み幅に合いません。",
    "choiceExplanations": {
      "ア": "掛金月額1,000円~70,000円、500円単位という内容は小規模企業共済制度の定めと一致し正しい。",
      "イ": "掛金は1,000円単位で増やす必要がなく、例えば下限の1,000円に500円を足した1,500円も選べます。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q6",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 6,
    "type": "multiple-choice",
    "category": "リスク管理",
    "topicTags": [
      "リスク管理"
    ],
    "difficulty": 2,
    "question": "契約転換制度を利用して、現在契約している生命保険を新たな契約に転換する場合、\n転換後契約の保険料は、転換前契約の加入時の年齢に応じた保険料率により算出される。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "イ",
    "explanation": "契約転換後の保険料は、転換後の契約内容と転換時の年齢に応じた保険料率で計算します。例えば30歳で加入し45歳で転換したら、基準になるのは45歳です。最初の加入時の年齢を使うとする本文は誤りです。",
    "choiceExplanations": {
      "ア": "転換前契約の加入時年齢の保険料率で算出するとの内容だが、実際は転換時の年齢の保険料率で算出するため誤り。",
      "イ": "転換後の保険料は転換前加入時ではなく転換時の年齢の保険料率で算出され、転換前加入時の年齢ではないため誤りで、本肢(誤りとする判定)が正しい。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q7",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 7,
    "type": "multiple-choice",
    "category": "リスク管理",
    "topicTags": [
      "リスク管理"
    ],
    "difficulty": 2,
    "question": "定期保険特約付終身保険(更新型)は、定期保険特約の更新の都度、告知が必要であ\nり、被保険者の健康状態によっては定期保険特約を更新することができない。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "イ",
    "explanation": "更新型の定期保険特約では、契約で定められた更新可能な範囲内なら、通常は更新時の告知や医師の診査をせずに保障を続けられます。更新後の保険料は更新時の年齢で計算されますが、健康状態だけで更新できなくなるとする本文は誤りです。\n\n「更新は今の保障を続ける手続」と覚えます。保障額を増やす申込みや新たな加入の際に求められる告知と混同しないようにしましょう。",
    "choiceExplanations": {
      "ア": "更新の都度告知が必要で健康状態により更新できない場合があるとする内容だが、実際は無告知・無診査で自動更新されるため誤り。",
      "イ": "更新型は告知や診査なしに自動更新される仕組みのため、健康状態によって更新できないとする本肢の記述は誤りであり、本肢(誤りとする判定)が正しい。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q8",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 8,
    "type": "multiple-choice",
    "category": "リスク管理",
    "topicTags": [
      "リスク管理"
    ],
    "difficulty": 2,
    "question": "個人年金保険(終身年金)の保険料は、他の契約条件が同一であれば、被保険者が女\n性のほうが男性よりも高くなる。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "ア",
    "explanation": "終身年金は、被保険者が生きている間は支払いが続きます。平均余命が長い方は受取期間が長いと見込まれるので、同じ年金額などの条件で比べると、一般に女性の保険料は男性より高くなります。\n\n「長生きすると支払いが長く続くのはどちらか」と考えます。死亡時に一度だけ支払う死亡保険の感覚で保険料の高低を判断すると逆になります。",
    "choiceExplanations": {
      "ア": "女性は平均余命が男性より長く、終身年金は生存中受け取り続けるため保険料が高くなり、本肢の記述は正しい。",
      "イ": "女性の保険料が男性より高くならないとする内容だが、平均余命の差により実際は女性の方が高くなるため誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q9",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 9,
    "type": "multiple-choice",
    "category": "リスク管理",
    "topicTags": [
      "リスク管理"
    ],
    "difficulty": 2,
    "question": "国内旅行傷害保険では、一般に、被保険者が国内旅行中にかかった細菌性食中毒は、\n補償の対象となる。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "ア",
    "explanation": "国内旅行傷害保険では、国内旅行中のけがに加え、一般に細菌性食中毒も対象です。けがを中心とする普通傷害保険の扱いをそのまま当てはめず、国内旅行傷害保険で追加的に補償される範囲を確認します。\n\n「旅行中の食事も旅のリスク」と覚えます。普通傷害保険の基本補償で細菌性食中毒が対象外になることを、そのまま国内旅行傷害保険に当てはめないようにしましょう。",
    "choiceExplanations": {
      "ア": "国内旅行傷害保険は特約不要で細菌性食中毒による損害も基本補償に含まれるため正しい。",
      "イ": "細菌性食中毒は特約なしで補償対象に含まれるため、対象外とするのは誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q10",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 10,
    "type": "multiple-choice",
    "category": "リスク管理",
    "topicTags": [
      "リスク管理"
    ],
    "difficulty": 2,
    "question": "自動車保険の人身傷害保険では、記名被保険者が被保険自動車を運転中に自動車同士\nの衝突事故により負傷した場合、自己の過失割合にかかわらず、保険金額を限度として\n損害額が補償される。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "ア",
    "explanation": "人身傷害保険は、契約で定めた基準に従って算定した自分のけがの損害額を、保険金額を上限に補償します。事故で自分にも過失があることだけを理由に、その過失割合の分を差し引いて支払う仕組みではありません。\n\n「相手に請求する賠償」と「自分の契約から受ける補償」を分けます。自分に過失があっても、その割合だけ人身傷害保険の補償額が必ず減るわけではありません。",
    "choiceExplanations": {
      "ア": "人身傷害保険は過失割合を問わず、保険金額の範囲内で実際の損害額が支払われる仕組みのため正しい。",
      "イ": "過失相殺なく実損てん補されるのが人身傷害保険の特徴であり、補償されないとするのは誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q11",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 11,
    "type": "multiple-choice",
    "category": "金融資産運用",
    "topicTags": [
      "金融資産運用"
    ],
    "difficulty": 2,
    "question": "米国の市場金利が上昇し、日本と米国の金利差が拡大することは、一般に、米ドル高/\n円安の要因となる。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "ア",
    "explanation": "米国の市場金利が上がって日米金利差が広がると、他の条件が同じなら、より高い金利を求めて円を売って米ドルを買う動きが起こりやすくなります。米ドルへの需要が増えるため、一般に米ドル高・円安の要因になります。\n\n円で米ドル建て資産を買う場面を想像しましょう。まず円を売ってドルを買うので、ドルの需要が増えます。為替には他の要因もあるため、方向はあくまで一般的な傾向です。",
    "choiceExplanations": {
      "ア": "金利が高い通貨に資金が向かいやすく、日米金利差拡大はドル高円安要因となるため正しい。",
      "イ": "金利差拡大はドル高円安に働く要因となるため、要因とならないとするのは誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q12",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 12,
    "type": "multiple-choice",
    "category": "金融資産運用",
    "topicTags": [
      "金融資産運用"
    ],
    "difficulty": 2,
    "question": "公社債投資信託は、信託財産に株式をいっさい組み入れることができない。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "ア",
    "explanation": "公社債投資信託は、信託約款上、国債・社債などを運用対象とし、株式は組み入れられません。株式を一部でも組み入れられる投資信託は、実際の保有状況にかかわらず、この区分には入りません。\n\n判断するのは現在の保有銘柄よりも、約款上の投資可能範囲です。株式を組み入れられる商品は、たまたま株式の保有がゼロでも公社債投資信託にはなりません。",
    "choiceExplanations": {
      "ア": "公社債投資信託は株式を組み入れない投資信託として定義されているため正しい。",
      "イ": "公社債投資信託は株式組入れが認められない商品であり、組入れ可能とするのは誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q13",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 13,
    "type": "multiple-choice",
    "category": "金融資産運用",
    "topicTags": [
      "金融資産運用"
    ],
    "difficulty": 2,
    "question": "一般に、市場金利が上昇すると債券価格は上昇し、市場金利が低下すると債券価格は\n下落する。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "イ",
    "explanation": "市場金利が上がると、新たに発行される債券に比べ、固定された利子を支払う既発債の魅力が低くなって価格が下がります。市場金利が下がれば逆に既発債の価格は上がりやすくなるので、本文の関係は逆です。\n\n同じ利息を受け取るなら、安く買うほど利回りは上がります。新しい債券の利回りに近づくように既発債の値段が動くので、「金利と価格はシーソー」と覚えましょう。",
    "choiceExplanations": {
      "ア": "実際は金利上昇で債券価格は下落、金利低下で上昇する逆の関係のため、この記述は誤り。",
      "イ": "金利上昇時に債券価格は下落し、金利低下時に上昇するのが正しく、設問の記述は反対のため誤りで正しい。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q14",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 14,
    "type": "multiple-choice",
    "category": "金融資産運用",
    "topicTags": [
      "金融資産運用"
    ],
    "difficulty": 2,
    "question": "国内の証券取引所に上場している内国株式を普通取引により売買する場合、指値注文\nは成行注文に優先して売買が成立する。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "イ",
    "explanation": "上場株式の普通取引では、売買価格を指定しない成行注文が、価格を指定する指値注文に優先します。価格優先や時間優先は、指値注文同士などの優先順位を決めるときのルールです。\n\n「値段を問わない注文が先」と覚えます。先に出した指値注文でも、受付時刻だけを理由に成行注文より優先されるわけではありません。",
    "choiceExplanations": {
      "ア": "実際は成行注文優先の原則により成行が指値に優先して成立するため、この記述は誤り。",
      "イ": "証券取引所の売買では成行注文が指値注文に優先する原則があり、設問は反対のため誤りで正しい。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q15",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 15,
    "type": "multiple-choice",
    "category": "金融資産運用",
    "topicTags": [
      "金融資産運用"
    ],
    "difficulty": 2,
    "question": "犯罪による収益の移転防止に関する法律(犯罪収益移転防止法)によれば、金融機関\n等の特定事業者が顧客と特定業務に係る取引を行った場合、特定事業者は、原則として、\n直ちに当該取引に関する記録を作成し、当該取引の行われた日から7年間保存しなけれ\nばならないとされている。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "ア",
    "explanation": "金融機関等の特定事業者は、特定業務に係る取引をしたとき、原則として直ちに取引記録を作り、取引の日から7年間保存します。保存期間の起点は口座開設日や契約終了日ではなく、その取引が行われた日です。\n\n「取引記録は取引日から」と、記録の名前と起算日を結び付けます。口座を解約するまで保存期間の計算を待つわけではありません。",
    "choiceExplanations": {
      "ア": "特定事業者は特定業務に係る取引記録を作成し、取引日から7年間保存する義務があるため正しい。",
      "イ": "同法は7年間の記録保存を義務付けており、保存不要または期間が異なるとするのは誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q16",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 16,
    "type": "multiple-choice",
    "category": "タックスプランニング",
    "topicTags": [
      "タックスプランニング"
    ],
    "difficulty": 2,
    "question": "所得税において、病気で入院したことにより医療保険の被保険者が受け取った入院給\n付金は、非課税である。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "ア",
    "explanation": "病気で入院し、被保険者本人が医療保険から受け取る入院給付金は、疾病による身体の損害に基づく給付なので所得税は非課税です。満期保険金など、病気やけがを支払事由としない給付とは取扱いが異なります。\n\n「病気やけがを原因とする本人への給付」と覚えます。契約が満期を迎えて受け取る保険金とは、支払われる理由が異なります。",
    "choiceExplanations": {
      "ア": "医療保険の入院給付金は身体の傷害に基因する保険金として所得税法上非課税とされるため正しい。",
      "イ": "入院給付金は非課税所得に該当するため、課税されるとするのは誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/340AC0000000033?occasion_date=20240401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q17",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 17,
    "type": "multiple-choice",
    "category": "タックスプランニング",
    "topicTags": [
      "タックスプランニング"
    ],
    "difficulty": 2,
    "question": "所得税において、その年中の給与等の収入金額が103万円以下である場合、給与所得の\n金額は0(ゼロ)となる。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "イ",
    "explanation": "出題時の給与所得控除の最低額は55万円です。給与収入が103万円なら、給与所得の金額は103万円－55万円＝48万円です。さらに基礎控除48万円を適用すると課税所得は0円ですが、給与所得そのものは0円ではありません。",
    "choiceExplanations": {
      "ア": "給与所得は収入から給与所得控除(最低55万円)を控除して算出するため、103万円でも0円にはならず、本肢(正しいとする)は誤り。",
      "イ": "給与所得控除の最低額55万円を控除すると給与所得は48万円となり0円にはならないため、誤っているとする本肢が正しい。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/340AC0000000033?occasion_date=20240401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q18",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 18,
    "type": "multiple-choice",
    "category": "タックスプランニング",
    "topicTags": [
      "タックスプランニング"
    ],
    "difficulty": 2,
    "question": "所得税において、物品販売業を営む個人事業主による事業所得の金額の計算上、商品の\n売上原価は、「期末商品棚卸高+仕入金額-期首商品棚卸高」の算式により計算する。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "イ",
    "explanation": "売上原価は、その年に売った商品の取得原価です。期首在庫に当年の仕入れを足し、売れずに期末に残った在庫を引きます。例えば期首20万円、仕入れ80万円、期末30万円なら、20万円＋80万円－30万円＝70万円です。",
    "choiceExplanations": {
      "ア": "正しい売上原価算式は期首棚卸高+仕入高-期末棚卸高であり、問題文の算式(期末+仕入-期首)は逆であるため本肢は誤り。",
      "イ": "問題文の算式は期首棚卸高と期末棚卸高の順序が逆であり、正しい算式ではないため誤っているとする本肢が正しい。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/340AC0000000033?occasion_date=20240401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q19",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 19,
    "type": "multiple-choice",
    "category": "タックスプランニング",
    "topicTags": [
      "タックスプランニング"
    ],
    "difficulty": 2,
    "question": "所得税において、賃貸アパートの土地および建物を譲渡したことによる譲渡所得の金\n額の計算上生じた損失の金額は、他の所得金額と損益通算することができない。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "ア",
    "explanation": "賃貸アパートの土地・建物を売った損失は、土地・建物の譲渡所得として扱います。給与所得や事業所得などとの損益通算は原則できません。一定のマイホームの譲渡損失に認められる例外は、この賃貸物件には適用されません。",
    "choiceExplanations": {
      "ア": "土地・建物の譲渡損失は原則として他の所得と損益通算できず、賃貸アパートは居住用財産の特例対象外のため本肢は正しい。",
      "イ": "賃貸アパートの譲渡損失は居住用財産の特例が適用されず損益通算できないため、誤っているとする本肢は誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/340AC0000000033?occasion_date=20240401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q20",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 20,
    "type": "multiple-choice",
    "category": "タックスプランニング",
    "topicTags": [
      "タックスプランニング"
    ],
    "difficulty": 2,
    "question": "所得税において、納税者の合計所得金額が1,000万円を超えている場合、配偶者の合計\n所得金額の多寡にかかわらず、納税者は配偶者控除の適用を受けることはできない。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "ア",
    "explanation": "配偶者控除は配偶者だけでなく、控除を受ける納税者本人の合計所得金額も確認します。本人の合計所得金額が1,000万円を超えると、配偶者の所得が0円でも配偶者控除を受けられません。\n\n「まず本人、次に配偶者」の順に所得を確認しましょう。本人が上限を超えていれば、配偶者に収入がなくても控除を受けられません。",
    "choiceExplanations": {
      "ア": "配偶者控除の適用には納税者本人の合計所得金額1,000万円以下が要件で、超えると配偶者の所得にかかわらず不可のため正しい。",
      "イ": "本人の合計所得金額が1,000万円を超える場合は配偶者の所得額を問わず配偶者控除は適用されないため、誤っているとする本肢は誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/340AC0000000033?occasion_date=20240401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q21",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 21,
    "type": "multiple-choice",
    "category": "不動産",
    "topicTags": [
      "不動産"
    ],
    "difficulty": 2,
    "question": "不動産の登記記録において、所有権に関する登記事項は、権利部の甲区に記録される。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "ア",
    "explanation": "権利部の甲区には、所有権保存・移転など、誰が所有しているかに関する事項を記録します。抵当権など所有権以外の権利は乙区、所在・面積など不動産の物理的状況は表題部を確認します。\n\n「表題部はどんな物件、甲区は誰のもの、乙区はその他の権利」と整理します。抵当権を設定しても所有者が変わるわけではないので、抵当権は乙区で確認します。",
    "choiceExplanations": {
      "ア": "不動産登記の権利部は甲区(所有権)と乙区(所有権以外の権利)に分かれ、所有権事項は甲区に記録されるため正しい。",
      "イ": "所有権に関する登記事項は権利部甲区に記録されるのが正しく、誤っているとする本肢は誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/416AC0000000123?occasion_date=20240401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q22",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 22,
    "type": "multiple-choice",
    "category": "不動産",
    "topicTags": [
      "不動産"
    ],
    "difficulty": 2,
    "question": "借地借家法によれば、定期借地権の設定を目的とする契約は、定期借地権の種類にか\nかわらず、公正証書によってしなければならない。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "イ",
    "explanation": "事業用定期借地権等の契約は公正証書で行いますが、一般定期借地権の更新排除等の特約は、公正証書に限らず書面や電磁的記録によることもできます。定期借地権の種類によって方式が異なるので、本文は誤りです。\n\n「事業用は公正証書」と限定して覚えましょう。一般定期借地権でも公正証書を使えることと、必ず使うことは別です。",
    "choiceExplanations": {
      "ア": "事業用定期借地権は公正証書が必要だが、一般定期借地権等は書面であれば足りるため、正しいとする本肢は誤り。",
      "イ": "公正証書が必須なのは事業用定期借地権のみで、一般定期借地権等は書面で足りるため、誤っているとする本肢が正しい。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/403AC0000000090?occasion_date=20240401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q23",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 23,
    "type": "multiple-choice",
    "category": "不動産",
    "topicTags": [
      "不動産"
    ],
    "difficulty": 2,
    "question": "都市計画法によれば、市街化区域内において行う開発行為は、その規模にかかわらず、\n都道府県知事等の許可を受けなければならない。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "イ",
    "explanation": "市街化区域でも、条例に別の定めがなければ、原則として1,000㎡未満の開発は許可が不要です。三大都市圏の一定区域では基準が500㎡未満になるなど例外があるため、規模にかかわらず許可が必要という本文は誤りです。\n\n「区域を見てから、面積と条例を確認」の順です。小規模な開発の例外があるため、「規模にかかわらず」という断定が誤りです。",
    "choiceExplanations": {
      "ア": "市街化区域内の開発行為は一定規模未満であれば許可不要であり、「規模にかかわらず」とする本肢は誤り。",
      "イ": "都市計画法上、市街化区域内でも一定規模未満の開発行為は都道府県知事等の許可が不要であるため本肢は正しい。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/343AC0000000100?occasion_date=20240401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q24",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 24,
    "type": "multiple-choice",
    "category": "不動産",
    "topicTags": [
      "不動産"
    ],
    "difficulty": 2,
    "question": "土地や建物を取得し、所有権の移転登記を行う際に課される税金は、登録免許税であ\nる。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "ア",
    "explanation": "土地や建物を取得したときと、その所有権を登記したときでは課税のきっかけが異なります。取得自体には都道府県の不動産取得税が課され、所有権の移転登記を受ける際には国に登録免許税を納めます。この設問は登記の手続に伴う税を尋ねています。",
    "choiceExplanations": {
      "ア": "不動産の所有権移転登記の際に課される国税は登録免許税であり、本肢の記述は正しい。",
      "イ": "不動産取得税の課税のきっかけは取得自体です。登記簿上の所有者を変更する手続に対する国税を問う本文は正しいです。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q25",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 25,
    "type": "multiple-choice",
    "category": "不動産",
    "topicTags": [
      "不動産"
    ],
    "difficulty": 2,
    "question": "土地の有効活用において、一般に、土地所有者が入居予定の事業会社から建設資金を\n借り受けて、事業会社の要望に沿った建物を建設し、その建物を事業会社に賃貸する方\n式を、事業受託方式という。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "イ",
    "explanation": "入居予定の会社から建設資金を借り、その要望に沿って建てた建物をその会社に貸すのは建設協力金方式です。事業受託方式では、企画や管理などを開発業者に任せても、建設資金は基本的に土地所有者が調達します。\n\n「将来の借主が建設に協力」と覚えれば、資金の出し手から方式を特定できます。所有者が事業の企画や運営などを専門業者に任せる事業受託方式と区別しましょう。",
    "choiceExplanations": {
      "ア": "誤り。本文は建設協力金方式の説明であり、事業受託方式ではない。",
      "イ": "正しい。事業受託方式ではなく建設協力金方式の内容のため誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q26",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 26,
    "type": "multiple-choice",
    "category": "相続・事業承継",
    "topicTags": [
      "相続・事業承継"
    ],
    "difficulty": 2,
    "question": "「直系尊属から教育資金の一括贈与を受けた場合の贈与税の非課税」による非課税限度\n額は、受贈者ごとに2,000万円(そのうち学校等以外の者に支払われる金銭は1,000万円)\nである。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "イ",
    "explanation": "出題時の教育資金の一括贈与の特例では、受贈者1人につき非課税枠は1,500万円で、そのうち学校等以外への支払いは500万円までです。500万円は総枠の内数なので、1,500万円に加算する枠でもありません。\n\n「大きな枠の中に小さな枠」と図にして、総枠と学校等以外の上限を別々に照合します。設問は両方とも過大です。",
    "choiceExplanations": {
      "ア": "誤り。正しい限度額は1,500万円・学校等以外500万円で本文の金額は誤り。",
      "イ": "正しい。実際は1,500万円（学校等以外500万円）で本文の金額は誤りのため。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/325AC0000000073?occasion_date=20240401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q27",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 27,
    "type": "multiple-choice",
    "category": "相続・事業承継",
    "topicTags": [
      "相続・事業承継"
    ],
    "difficulty": 2,
    "question": "公正証書遺言の作成においては、証人2人以上の立会いが必要であるが、遺言者の推\n定相続人はその証人となることができない。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "ア",
    "explanation": "公正証書遺言の作成には、出題時の民法で証人2人以上の立会いが必要です。遺言の利益を受け得る推定相続人や受遺者などは、証人になれません。したがって証人が2人そろっていても、推定相続人をその人数には数えられません。",
    "choiceExplanations": {
      "ア": "正しい。証人2人以上必要で、推定相続人・受遺者等は証人になれないと民法で規定。",
      "イ": "推定相続人は遺言の内容で利害が生じ得るため、証人の資格がありません。立会いには別の適格な証人が2人以上必要です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q28",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 28,
    "type": "multiple-choice",
    "category": "相続・事業承継",
    "topicTags": [
      "相続・事業承継"
    ],
    "difficulty": 2,
    "question": "相続税額の計算上、死亡保険金の非課税金額の規定による非課税限度額は、「1,000万\n円×法定相続人の数」の算式により計算する。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "イ",
    "explanation": "相続人が受け取る対象の死亡保険金の非課税限度額は、500万円×法定相続人の数です。例えば法定相続人が3人なら500万円×3＝1,500万円です。1人当たり1,000万円を掛ける本文の式だと、限度額を2倍にしてしまいます。",
    "choiceExplanations": {
      "ア": "誤り。正しい算式は500万円×法定相続人の数で1,000万円ではない。",
      "イ": "正しい。実際は500万円×法定相続人の数で本文の1,000万円は誤りのため。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/325AC0000000073?occasion_date=20240401",
      "https://laws.e-gov.go.jp/law/129AC0000000089?occasion_date=20240401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q29",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 29,
    "type": "multiple-choice",
    "category": "相続・事業承継",
    "topicTags": [
      "相続・事業承継"
    ],
    "difficulty": 2,
    "question": "被相続人の配偶者が「配偶者に対する相続税額の軽減」の適用を受けた場合、配偶者\nの相続税の課税価格が、相続税の課税価格の合計額に対する配偶者の法定相続分相当額\nまたは2億円のいずれか多い金額までであれば、原則として、配偶者が納付すべき相続\n税額は算出されない。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "イ",
    "explanation": "配偶者の税額軽減では、配偶者が実際に取得した正味の遺産額について、1億6,000万円と法定相続分相当額の多い方までが基準です。例えば法定相続分相当額が1億2,000万円なら基準は1億6,000万円であり、本文の2億円は誤りです。\n\n「固定額と法定相続分を並べて、大きい方」と覚えます。比較の方法は合っているので、誤りを探すときは固定額に注目しましょう。",
    "choiceExplanations": {
      "ア": "誤り。正しい金額は1億6,000万円であり2億円という記述は誤り。",
      "イ": "正しい。実際の基準額は1億6,000万円で本文の2億円は誤りのため。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/325AC0000000073?occasion_date=20240401",
      "https://laws.e-gov.go.jp/law/129AC0000000089?occasion_date=20240401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q30",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 30,
    "type": "multiple-choice",
    "category": "相続・事業承継",
    "topicTags": [
      "相続・事業承継"
    ],
    "difficulty": 2,
    "question": "贈与税の申告書は、受贈者が贈与者の住所地の所轄税務署長に提出しなければならな\nい。",
    "choices": {
      "ア": "正しい（○）",
      "イ": "誤っている（×）"
    },
    "answer": "イ",
    "explanation": "贈与税を申告するのは財産を受け取った受贈者です。提出先も、原則として受贈者の住所を管轄する税務署長です。財産を渡した贈与者が別の地域に住んでいても、贈与者の住所を基準に提出先は決まりません。",
    "choiceExplanations": {
      "ア": "誤り。提出先は受贈者の住所地の所轄税務署長で贈与者の住所地ではない。",
      "イ": "正しい。申告先は受贈者の住所地の税務署で本文の贈与者の住所地は誤りのため。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/325AC0000000073?occasion_date=20240401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q31",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 31,
    "type": "multiple-choice",
    "category": "ライフプランニングと資金計画",
    "topicTags": [
      "ライフプランニングと資金計画"
    ],
    "difficulty": 2,
    "question": "Aさんの可処分所得(年間)の金額は、下記の〈資料〉によれば、( )である。\n\n〈資料〉Aさんの年間収入等\n給与収入 : 800万円(給与所得 : 610万円)\n所得税・住民税 : 60万円\n社会保険料 : 100万円\n生命保険料 : 10万円",
    "choices": {
      "ア": "450万円",
      "イ": "630万円",
      "ウ": "640万円"
    },
    "answer": "ウ",
    "explanation": "可処分所得は、実際の給与収入800万円から所得税・住民税60万円と社会保険料100万円を引いた、800万円－60万円－100万円＝640万円です。450万円は給与所得610万円から差し引いた値です。生命保険料10万円まで引くと630万円になりますが、可処分所得の計算には含めません。",
    "choiceExplanations": {
      "ア": "450万円は給与所得控除後の610万円から税と社会保険料を引いた値です。可処分所得の出発点は給与収入800万円です。",
      "イ": "630万円は生命保険料10万円まで引いた値です。任意の保険料は可処分所得から支出するもので、ここでは差し引きません。",
      "ウ": "正しい。800万円－(60万円＋100万円)＝640万円で可処分所得の定義通り。生命保険料は非控除。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/340AC0000000033?occasion_date=20240401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q32",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 32,
    "type": "multiple-choice",
    "category": "ライフプランニングと資金計画",
    "topicTags": [
      "ライフプランニングと資金計画"
    ],
    "difficulty": 2,
    "question": "全国健康保険協会管掌健康保険に任意継続被保険者として加入することができる期間\nは、任意継続被保険者となった日から最長で( )である。",
    "choices": {
      "ア": "1年",
      "イ": "2年",
      "ウ": "5年"
    },
    "answer": "イ",
    "explanation": "協会けんぽの任意継続は、退職などで被保険者資格を失った後、所定の手続で引き続き加入する制度です。任意継続被保険者となった日からの上限は2年です。1年で必ず終わるということも、5年間継続できるということもありません。",
    "choiceExplanations": {
      "ア": "誤り。任意継続被保険者の期間は1年ではなく最長2年。",
      "イ": "正しい。健康保険法上、加入期間は最長2年間と定められている。",
      "ウ": "誤り。5年という期間はなく、正しくは最長2年間。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/211AC0000000070?occasion_date=20240401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q33",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 33,
    "type": "multiple-choice",
    "category": "ライフプランニングと資金計画",
    "topicTags": [
      "ライフプランニングと資金計画"
    ],
    "difficulty": 2,
    "question": "65歳到達時に老齢基礎年金の受給資格期間を満たしている者が、70歳0カ月で老齢基\n礎年金の繰下げ支給の申出をし、支給開始を60カ月繰り下げた場合、老齢基礎年金の増\n額率は( )となる。",
    "choices": {
      "ア": "30%",
      "イ": "36%",
      "ウ": "42%"
    },
    "answer": "ウ",
    "explanation": "老齢基礎年金の繰下げによる増額率は1カ月当たり0.7％です。70歳0カ月までの60カ月を掛けると、0.7％×60＝42％です。したがって、元の年金額の142％を受け取ります。",
    "choiceExplanations": {
      "ア": "30%は0.5%×60カ月相当の誤った計算であり、現行の増額率0.7%を用いていないため誤り。",
      "イ": "36%は0.6%×60カ月相当の誤った計算であり、正しい増額率0.7%と異なるため誤り。",
      "ウ": "0.7%×60カ月=42%が正しい増額率であり、70歳0カ月まで60カ月繰下げた場合に一致する。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/334AC0000000141?occasion_date=20240401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q34",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 34,
    "type": "multiple-choice",
    "category": "ライフプランニングと資金計画",
    "topicTags": [
      "ライフプランニングと資金計画"
    ],
    "difficulty": 2,
    "question": "遺族厚生年金を受給することができる遺族の範囲は、厚生年金保険の被保険者等の死\n亡の当時、その者によって生計を維持され、かつ、所定の要件を満たす( )とさ\nれ、そのうち最も優先順位の高い者に遺族厚生年金が支給される。",
    "choices": {
      "ア": "配偶者、子、父母",
      "イ": "配偶者、子、父母、孫、祖父母",
      "ウ": "配偶者、子、父母、孫、祖父母、兄弟姉妹"
    },
    "answer": "イ",
    "explanation": "遺族厚生年金では、生計維持関係などの要件を満たす配偶者・子・父母・孫・祖父母のうち、最優先の遺族に支給します。アは孫と祖父母が抜けており、ウは対象外の兄弟姉妹を含めています。\n\n「配偶者と子、親、孫、祖父母」と家系図を上下にたどります。横に枝分かれする兄弟姉妹まで含める民法の相続順位とは区別します。",
    "choiceExplanations": {
      "ア": "配偶者・子・父母のみで、遺族厚生年金の対象に含まれる孫・祖父母が抜けているため誤り。",
      "イ": "配偶者・子・父母・孫・祖父母が遺族厚生年金の受給対象範囲であり、正しい。",
      "ウ": "兄弟姉妹は遺族厚生年金の受給対象に含まれないため誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/329AC0000000115?occasion_date=20240401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q35",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 35,
    "type": "multiple-choice",
    "category": "ライフプランニングと資金計画",
    "topicTags": [
      "ライフプランニングと資金計画"
    ],
    "difficulty": 2,
    "question": "住宅金融支援機構と民間金融機関が提携した住宅ローンであるフラット35(買取型)\nの融資金利は( 1 )であり、借入れをする際には、保証人が( 2 )である。",
    "choices": {
      "ア": "1 固定金利 2 不要",
      "イ": "1 固定金利 2 必要",
      "ウ": "1 変動金利 2 必要"
    },
    "answer": "ア",
    "explanation": "フラット35の買取型は全期間固定金利で、保証人を立てる必要がないためアです。返済中の市場金利の変化で借入金利が変わる商品ではありません。保証人が必要とするイとウは制度の説明と異なります。",
    "choiceExplanations": {
      "ア": "フラット35(買取型)は固定金利で保証人不要であり、正しい。",
      "イ": "固定金利である点は正しいが、保証人は不要であり「必要」とする点が誤り。",
      "ウ": "フラット35は固定金利であり、変動金利とする点が誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q36",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 36,
    "type": "multiple-choice",
    "category": "リスク管理",
    "topicTags": [
      "リスク管理"
    ],
    "difficulty": 2,
    "question": "国内で事業を行う損害保険会社が破綻した場合、自動車損害賠償責任保険(自賠責保\n険)について、損害保険契約者保護機構による補償割合は( )である。",
    "choices": {
      "ア": "80%",
      "イ": "90%",
      "ウ": "100%"
    },
    "answer": "ウ",
    "explanation": "損害保険会社が破綻した場合、自賠責保険は損害保険契約者保護機構により100％補償されます。保護の割合は保険の種類ごとに決まるため、他の損害保険に用いられる割合をそのまま当てはめることはできません。\n\n「強制加入の自賠責は全額」と結び付けましょう。どちらの低い割合も、破綻を理由に自賠責の補償の一部を削る計算になるため不適切です。",
    "choiceExplanations": {
      "ア": "自賠責保険の補償割合は100%であり、80%は誤り。",
      "イ": "自賠責保険の補償割合は100%であり、90%は誤り。",
      "ウ": "自賠責保険は法令上100%補償されるため正しい。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q37",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 37,
    "type": "multiple-choice",
    "category": "リスク管理",
    "topicTags": [
      "リスク管理"
    ],
    "difficulty": 2,
    "question": "生命保険会社が( )を引き下げた場合、通常、その後の終身保険の新規契約\nの保険料は高くなる。",
    "choices": {
      "ア": "予定利率",
      "イ": "予定死亡率",
      "ウ": "予定事業費率"
    },
    "answer": "ア",
    "explanation": "予定利率を引き下げると、集めた保険料から得られる運用収益の見込みが減ります。その分、新規契約から集める保険料が通常は高くなります。予定死亡率や予定事業費率の引下げは、見込む保険金の支払いや事業費を減らす方向に働きます。",
    "choiceExplanations": {
      "ア": "予定利率引下げは想定運用収益の減少を意味し、その分保険料が高くなるため正しい。",
      "イ": "予定死亡率は死亡保険料に影響するが、設問の保険料上昇要因は予定利率であり誤り。",
      "ウ": "予定事業費率の引下げは保険料を下げる方向に働くため誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q38",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 38,
    "type": "multiple-choice",
    "category": "リスク管理",
    "topicTags": [
      "リスク管理"
    ],
    "difficulty": 2,
    "question": "自動車損害賠償責任保険(自賠責保険)の保険金の支払限度額は、加害車両が1台の\n場合、被害者1人につき、死亡による損害については( 1 )、傷害による損害につい\nては( 2 )、後遺障害による損害については障害の程度に応じて75万円から4,000万\n円である。",
    "choices": {
      "ア": "1 3,000万円 2 120万円",
      "イ": "1 4,000万円 2 150万円",
      "ウ": "1 5,000万円 2 200万円"
    },
    "answer": "ア",
    "explanation": "加害車両が1台の自賠責保険では、被害者1人につき死亡は3,000万円、傷害は120万円が上限です。4,000万円は重い後遺障害で支払われ得る上限で、死亡時の限度額ではありません。\n\n「死亡・傷害・後遺障害」を別の欄に書き出しましょう。イとウは傷害の上限も高すぎるため、傷害の欄だけでも両方を除外できます。",
    "choiceExplanations": {
      "ア": "死亡3,000万円、傷害120万円は自賠責保険の法定支払限度額と一致し正しい。",
      "イ": "4,000万円・150万円は自賠責保険の限度額と異なり誤り。",
      "ウ": "5,000万円・200万円は自賠責保険の限度額と異なり誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q39",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 39,
    "type": "multiple-choice",
    "category": "リスク管理",
    "topicTags": [
      "リスク管理"
    ],
    "difficulty": 2,
    "question": "先進医療特約では、( )時点において厚生労働大臣により定められている先進医\n療が先進医療給付金の対象となる。",
    "choices": {
      "ア": "申込日",
      "イ": "責任開始日",
      "ウ": "療養を受けた日"
    },
    "answer": "ウ",
    "explanation": "先進医療の対象となる技術は時期により変わります。給付の対象かどうかは、実際に治療を受けた日に、その技術が厚生労働大臣の定める先進医療に該当するかで判断します。申込日や責任開始日で固定されるものではありません。",
    "choiceExplanations": {
      "ア": "申込日時点の先進医療を基準とする規定ではないため誤り。",
      "イ": "責任開始日時点を基準とする規定ではないため誤り。",
      "ウ": "先進医療給付金は療養を受けた時点で定められている先進医療が対象であり正しい。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q40",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 40,
    "type": "multiple-choice",
    "category": "リスク管理",
    "topicTags": [
      "リスク管理"
    ],
    "difficulty": 2,
    "question": "個人年金保険(保証期間付終身年金)において、契約者(=保険料負担者)、被保険者\nおよび年金受取人がAさんの父親である場合、保証期間内にAさんの父親が死亡し、残\nりの保証期間についてAさんが受け取る年金の年金受給権は、( )の課税対象とな\nる。",
    "choices": {
      "ア": "贈与税",
      "イ": "相続税",
      "ウ": "所得税"
    },
    "answer": "イ",
    "explanation": "父が保険料を負担し、Aさんは父の死亡により残りの保証期間に対応する年金受給権を取得します。この受給権は相続税の対象です。毎年受け取る年金の所得税上の取扱いと、父の死亡時に取得した受給権にかかる税を区別します。",
    "choiceExplanations": {
      "ア": "年金受給権の取得は死亡を起因とする権利移転であり、贈与税ではなく相続税の対象となるため誤り。",
      "イ": "契約者=被保険者である父の死亡により発生する残存保証期間の年金受給権は相続税の対象であり正しい。",
      "ウ": "この年金受給権は父の死亡を原因とする取得であり、所得税ではなく相続税の対象となるため誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/340AC0000000033?occasion_date=20240401",
      "https://laws.e-gov.go.jp/law/325AC0000000073?occasion_date=20240401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q41",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 41,
    "type": "multiple-choice",
    "category": "金融資産運用",
    "topicTags": [
      "金融資産運用"
    ],
    "difficulty": 2,
    "question": "追加型株式投資信託を基準価額11,500円(1万口当たり)で1万口購入した後、最初の\n決算時に1万口当たり700円の収益分配金が支払われ、分配落ち後の基準価額が11,200円\n(1万口当たり)となった場合、その収益分配金のうち、普通分配金は( 1 )であり、\n元本払戻金(特別分配金)は( 2 )である。",
    "choices": {
      "ア": "1 300円 2 400円",
      "イ": "1 400円 2 300円",
      "ウ": "1 500円 2 200円"
    },
    "answer": "イ",
    "explanation": "1万口当たり、分配後の基準価額11,200円は個別元本11,500円を300円下回っています。この300円が元本の払戻しで、分配金700円－300円＝400円が普通分配金です。分配前の価額11,200円＋700円＝11,900円を使っても、個別元本を超える分は400円になります。",
    "choiceExplanations": {
      "ア": "普通分配金400円・元本払戻金300円が正しく、本肢は数値が逆で誤り。",
      "イ": "分配前基準価額11,900円と取得価額11,500円の差400円が普通分配金、残り300円が元本払戻金で正しい。",
      "ウ": "分配後の基準価額11,200円は個別元本11,500円を300円下回ります。この差が元本払戻金なので200円では不足します。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q42",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 42,
    "type": "multiple-choice",
    "category": "金融資産運用",
    "topicTags": [
      "金融資産運用"
    ],
    "difficulty": 2,
    "question": "X社の株価が1,500円、1株当たり純利益が100円、1株当たり純資産(自己資本)が\n1,000円である場合、X社のROEは、( )である。",
    "choices": {
      "ア": "1.5%",
      "イ": "10%",
      "ウ": "15%"
    },
    "answer": "イ",
    "explanation": "ROEは自己資本に対する利益の割合です。1株当たりの数値を使うと、100円÷1,000円×100＝10％になります。株価1,500円はROEには使いません。株価÷純資産の1.5はPBRの倍率、株価÷純利益の15はPERの倍率です。",
    "choiceExplanations": {
      "ア": "株価1,500円を1株当たり純資産1,000円で割った1.5はPBRの倍率です。ROEの分子は純利益です。",
      "イ": "純利益100円を純資産1,000円で除すと10%となりROEの定義と一致し正しい。",
      "ウ": "株価1,500円÷1株当たり純利益100円＝15倍はPERです。ROEは純利益を自己資本で割った割合です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q43",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 43,
    "type": "multiple-choice",
    "category": "金融資産運用",
    "topicTags": [
      "金融資産運用"
    ],
    "difficulty": 2,
    "question": "異なる2資産からなるポートフォリオにおいて、2資産間の相関係数が( )であ\nる場合、分散投資によるリスクの低減効果は最大となる。",
    "choices": {
      "ア": "-1",
      "イ": "0",
      "ウ": "+1"
    },
    "answer": "ア",
    "explanation": "相関係数が－1なら、2資産の値動きは完全に逆向きで、組合せによるリスクの相殺効果が最も大きくなります。0は直線的な相関がない状態、＋1は同方向に完全に連動する状態です。\n\n「逆向きほど打ち消し合う」と覚えます。無相関でも分散効果はありますが、一方の上昇と他方の下落がきれいに対応する場合ほど強くありません。",
    "choiceExplanations": {
      "ア": "相関係数-1は完全な逆相関でリスク低減効果が最大となるため正しい。",
      "イ": "相関係数0は無相関で一定の低減効果はあるが最大ではなく誤り。",
      "ウ": "相関係数+1は完全な正相関で値動きが同一方向となりリスク低減効果はなく誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q44",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 44,
    "type": "multiple-choice",
    "category": "金融資産運用",
    "topicTags": [
      "金融資産運用"
    ],
    "difficulty": 2,
    "question": "NISAの「成長投資枠」と「つみたて投資枠」を利用して株式投資信託等を保有するこ\nとができる上限額(非課税保有限度額)は( 1 )であり、このうち「成長投資枠」\nでの保有は( 2 )が上限となる。",
    "choices": {
      "ア": "1 1,500万円 2 1,000万円",
      "イ": "1 1,800万円 2 1,200万円",
      "ウ": "1 2,000万円 2 1,500万円"
    },
    "answer": "イ",
    "explanation": "NISAの非課税保有限度額は、取得額ベースで両枠を合計して1,800万円です。そのうち成長投資枠で保有できるのは1,200万円までで、1,200万円を総枠に追加するわけではありません。年間の投資枠とは別の上限です。",
    "choiceExplanations": {
      "ア": "出題当時の保有限度額は全体で1,800万円、その内枠の成長投資枠は1,200万円です。いずれもこれより少ない額です。",
      "イ": "非課税保有限度額1,800万円、成長投資枠上限1,200万円は制度どおりで正しい。",
      "ウ": "成長投資枠は出題当時の総枠1,800万円のうち1,200万円までです。総枠も内枠も上限を超えています。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q45",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 45,
    "type": "multiple-choice",
    "category": "金融資産運用",
    "topicTags": [
      "金融資産運用"
    ],
    "difficulty": 2,
    "question": "預金保険制度による保護の対象となる預金等のうち、定期預金などの一般預金等につ\nいては、原則として、1金融機関ごとに預金者1人当たり元本( )までとその利\n息等が保護される。",
    "choices": {
      "ア": "500万円",
      "イ": "1,000万円",
      "ウ": "1,500万円"
    },
    "answer": "イ",
    "explanation": "定期預金などの一般預金等は、同じ金融機関にある残高を預金者ごとに合算し、元本1,000万円までとその利息等を保護します。例えば同じ銀行の2支店に元本600万円ずつ預けても、元本の保護上限は合計で1,000万円です。\n\n「支店をまとめてから上限を一度だけ適用」と覚えます。低い方の金額では保護される元本を過小に見積もり、高い方では上限を超えた部分まで含めてしまいます。",
    "choiceExplanations": {
      "ア": "保護限度額は1,000万円であり500万円は誤り。",
      "イ": "一般預金等の保護限度額は元本1,000万円とその利息等で制度どおり正しい。",
      "ウ": "保護限度額は1,000万円であり1,500万円は誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q46",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 46,
    "type": "multiple-choice",
    "category": "タックスプランニング",
    "topicTags": [
      "タックスプランニング"
    ],
    "difficulty": 2,
    "question": "所得税における一時所得に係る総収入金額が300万円で、その収入を得るために支出し\nた金額が100万円である場合、一時所得の金額は( 1 )となり、そのうち総所得金額\nに算入される金額は( 2 )となる。",
    "choices": {
      "ア": "1 150万円 2 50万円",
      "イ": "1 150万円 2 75万円",
      "ウ": "1 200万円 2 150万円"
    },
    "answer": "イ",
    "explanation": "一時所得は収入から直接必要な支出と特別控除を引くので、300万円－100万円－50万円＝150万円です。総所得金額に算入するのはその2分の1で、150万円×1/2＝75万円です。50万円は特別控除額であり、200万円は控除前の差額です。",
    "choiceExplanations": {
      "ア": "一時所得150万円は正しいが、総所得金額算入額は1/2の75万円であり50万円は誤り。",
      "イ": "特別控除後の一時所得150万円と、その1/2である75万円の総所得金額算入額が制度どおり正しい。",
      "ウ": "特別控除50万円を差し引いておらず200万円は誤り。総所得金額算入額150万円も誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/340AC0000000033?occasion_date=20240401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q47",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 47,
    "type": "multiple-choice",
    "category": "タックスプランニング",
    "topicTags": [
      "タックスプランニング"
    ],
    "difficulty": 2,
    "question": "所得税において、国民年金基金に加入して支払った掛金は、( )の対象となる。",
    "choices": {
      "ア": "生命保険料控除",
      "イ": "社会保険料控除",
      "ウ": "小規模企業共済等掛金控除"
    },
    "answer": "イ",
    "explanation": "国民年金基金に支払った掛金は、所得から差し引ける社会保険料控除の対象です。国民年金基金とiDeCoはどちらも老後資金の制度ですが、iDeCoの掛金に適用される小規模企業共済等掛金控除とは区分が異なります。\n\n「基金は国民年金と同じ控除」と覚えます。民間保険会社と結ぶ個人年金保険の保険料とも区別しましょう。",
    "choiceExplanations": {
      "ア": "国民年金基金の掛金は生命保険料ではなく、生命保険料控除の対象ではなく誤り。",
      "イ": "国民年金基金の掛金は社会保険料控除の対象となり制度どおり正しい。",
      "ウ": "小規模企業共済等掛金控除はiDeCo等の掛金が対象であり国民年金基金の掛金には該当せず誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/334AC0000000141?occasion_date=20240401",
      "https://laws.e-gov.go.jp/law/340AC0000000033?occasion_date=20240401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q48",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 48,
    "type": "multiple-choice",
    "category": "タックスプランニング",
    "topicTags": [
      "タックスプランニング"
    ],
    "difficulty": 2,
    "question": "所得税において、個人が支払う地震保険の保険料に係る地震保険料控除は、原則とし\nて、( 1 )を限度として年間支払保険料の( 2 )が控除額となる。",
    "choices": {
      "ア": "1 5万円 2 全額",
      "イ": "1 5万円 2 2分の1相当額",
      "ウ": "1 10万円 2 2分の1相当額"
    },
    "answer": "ア",
    "explanation": "所得税の地震保険料控除は、年間に支払った対象保険料の全額を、5万円まで所得から差し引きます。年間3万円を支払えば控除額は3万円で、7万円を支払っても5万円です。半額とする選択肢は所得税の計算と異なります。",
    "choiceExplanations": {
      "ア": "地震保険料控除は年間支払保険料の全額が対象で上限5万円となり制度どおり正しい。",
      "イ": "控除額は全額が対象であり2分の1相当額とする本肢は誤り。",
      "ウ": "限度額は5万円であり10万円、また2分の1相当額とする点もいずれも誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/340AC0000000033?occasion_date=20240401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q49",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 49,
    "type": "multiple-choice",
    "category": "タックスプランニング",
    "topicTags": [
      "タックスプランニング"
    ],
    "difficulty": 2,
    "question": "住宅ローンを利用して認定長期優良住宅を新築し、新たに所得税における住宅借入金\n等特別控除の適用を受ける場合、控除期間は最長で( )である。",
    "choices": {
      "ア": "10年",
      "イ": "13年",
      "ウ": "15年"
    },
    "answer": "イ",
    "explanation": "出題時、認定長期優良住宅を新築して要件を満たす場合、住宅ローン控除の期間は最長13年です。借入金の返済期間の要件や、別の住宅区分での控除期間と区別します。10年や15年は本問の控除期間ではありません。",
    "choiceExplanations": {
      "ア": "10年は既存住宅の取得等に適用される期間であり、認定長期優良住宅の新築には該当しない。誤り。",
      "イ": "認定長期優良住宅等を新築し2024年に居住した場合、控除期間は最長13年とされる。正しい。",
      "ウ": "住宅ローン控除に15年という区分は設けられていない。誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/340AC0000000033?occasion_date=20240401",
      "https://laws.e-gov.go.jp/law/332AC0000000026?occasion_date=20240401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q50",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 50,
    "type": "multiple-choice",
    "category": "タックスプランニング",
    "topicTags": [
      "タックスプランニング"
    ],
    "difficulty": 2,
    "question": "その年の1月16日以後に新たに事業所得を生ずべき業務を開始した者が、その年分か\nら所得税の青色申告の承認を受けようとする場合、原則として、その業務を開始した日\nから( )以内に、青色申告承認申請書を納税地の所轄税務署長に提出しなければ\nならない。",
    "choices": {
      "ア": "2カ月",
      "イ": "3カ月",
      "ウ": "6カ月"
    },
    "answer": "ア",
    "explanation": "1月16日以降に開業してその年から青色申告をするには、開業日から2カ月以内に承認申請書を提出します。既に事業を営んでいる場合などの原則的な提出期限はその年の3月15日で、本問は年の途中で開業した場合の期限を尋ねています。\n\n「途中開業は開業日から」と覚えます。通常の申請期限の月をそのまま月数に読み替えたり、半年間の猶予があると考えたりすると期限に遅れます。",
    "choiceExplanations": {
      "ア": "1月16日以後に開業した場合の青色申告承認申請期限は、業務開始日から2カ月以内である。正しい。",
      "イ": "3カ月以内という提出期限の規定はなく、正しい期限は2カ月である。誤り。",
      "ウ": "6カ月以内という提出期限の規定はなく、正しい期限は2カ月である。誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/340AC0000000033?occasion_date=20240401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q51",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 51,
    "type": "multiple-choice",
    "category": "不動産",
    "topicTags": [
      "不動産"
    ],
    "difficulty": 2,
    "question": "宅地建物取引業法によれば、宅地建物取引業者は、自ら売主となる宅地または建物の\n売買契約の締結に際して、取引の相手方が宅地建物取引業者でない場合、代金の額の\n( )を超える額の手付金を受領することができない。",
    "choices": {
      "ア": "5%",
      "イ": "10%",
      "ウ": "20%"
    },
    "answer": "ウ",
    "explanation": "宅建業者が自ら売主となり、宅建業者でない買主から受け取れる手付金は売買代金の20％以下です。5％・10％は手付金等の保全措置が不要になるかを判断する際の割合で、手付金を受け取れる上限とは別です。\n\n「受け取れるか」と「預かったお金を守る措置が要るか」を分けます。まず代金の五分の一を超えないか確認し、その後で保全措置の要否を検討します。",
    "choiceExplanations": {
      "ア": "5%という手付金の上限規定はなく、正しい上限は代金の20%である。誤り。",
      "イ": "10%という手付金の上限規定はなく、正しい上限は代金の20%である。誤り。",
      "ウ": "宅建業法により、自ら売主の宅建業者は代金の20%を超える手付金を受領できない。正しい。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/327AC1000000176?occasion_date=20240401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q52",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 52,
    "type": "multiple-choice",
    "category": "不動産",
    "topicTags": [
      "不動産"
    ],
    "difficulty": 2,
    "question": "下記の200m2の土地に建築面積100m2、延べ面積150m2の2階建ての住宅を建築した場合、\n当該建物の建蔽率は、( )である。",
    "choices": {
      "ア": "50%",
      "イ": "75%",
      "ウ": "100%"
    },
    "answer": "ア",
    "explanation": "建蔽率は建物が敷地を覆う割合です。建築面積100㎡÷敷地面積200㎡×100＝50％になります。延べ面積150㎡を敷地面積で割った75％は容積率で、建蔽率の計算に各階の面積の合計は使いません。",
    "choiceExplanations": {
      "ア": "建築面積100m2を敷地面積200m2で除すと50%となり、設問の数値と一致する。正しい。",
      "イ": "100m2÷200m2の計算結果は50%であり、75%にはならない。誤り。",
      "ウ": "建築面積が敷地面積と同一の場合に生じる値であり、本問の数値とは異なる。誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/325AC0000000201?occasion_date=20240401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q53",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 53,
    "type": "multiple-choice",
    "category": "不動産",
    "topicTags": [
      "不動産"
    ],
    "difficulty": 2,
    "question": "建物の区分所有等に関する法律(区分所有法)によれば、共用部分に対する各区分所\n有者の共有持分は、各共有者が有する( 1 )によるものとされており、当該規定は\n規約で別段の定めをすることが( 2 )。",
    "choices": {
      "ア": "1 戸数の総戸数に占める割合 2 できる",
      "イ": "1 専有部分の床面積の割合 2 できない",
      "ウ": "1 専有部分の床面積の割合 2 できる"
    },
    "answer": "ウ",
    "explanation": "区分所有建物では、共用部分の持分は原則として各区分所有者の専有部分の床面積の割合で決まります。規約で異なる割合を定めることも可能です。戸数の割合で決まるとするアも、規約で変更できないとするイも誤りです。",
    "choiceExplanations": {
      "ア": "共有持分は専有部分の床面積の割合によるとされ、総戸数に占める割合を基準とする規定ではない。誤り。",
      "イ": "床面積割合による点は正しいが、規約による別段の定めは認められており「できない」は誤り。",
      "ウ": "共有持分は専有部分の床面積の割合によるが、規約で異なる割合を定めることができる。正しい。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/337AC0000000069?occasion_date=20240401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q54",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 54,
    "type": "multiple-choice",
    "category": "不動産",
    "topicTags": [
      "不動産"
    ],
    "difficulty": 2,
    "question": "個人が土地を譲渡したことによる譲渡所得の金額の計算において、譲渡した土地の取\n得費が不明である場合には、譲渡収入金額の( )相当額を取得費とすることがで\nきる。",
    "choices": {
      "ア": "5%",
      "イ": "10%",
      "ウ": "15%"
    },
    "answer": "ア",
    "explanation": "土地の実際の取得費が分からない場合、売却代金の5％を概算取得費として譲渡収入から差し引けます。例えば2,000万円で売った土地なら2,000万円×5％＝100万円です。10％・15％を使う規定ではありません。",
    "choiceExplanations": {
      "ア": "取得費不明の場合、譲渡収入金額の5%を概算取得費とすることが認められている。正しい。",
      "イ": "10%という概算取得費の規定はなく、正しい割合は譲渡収入金額の5%である。誤り。",
      "ウ": "15%という概算取得費の規定はなく、正しい割合は譲渡収入金額の5%である。誤り。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/340AC0000000033?occasion_date=20240401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q55",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 55,
    "type": "multiple-choice",
    "category": "不動産",
    "topicTags": [
      "不動産"
    ],
    "difficulty": 2,
    "question": "被相続人の居住用家屋およびその敷地を単独で相続した被相続人の子が、当該家屋お\nよびその敷地を譲渡し、「被相続人の居住用財産(空き家)に係る譲渡所得の特別控除の\n特例」の適用を受けた場合、譲渡所得の金額の計算上、最高で( )を控除するこ\nとができる。",
    "choices": {
      "ア": "1,000万円",
      "イ": "2,000万円",
      "ウ": "3,000万円"
    },
    "answer": "ウ",
    "explanation": "亡くなった親の居住用家屋と敷地を子が単独で相続し、所定の要件を満たして譲渡した場合、空き家の特例で譲渡所得から最高3,000万円を控除できます。2024年以降の譲渡で控除上限が2,000万円になるのは、対象の家屋や敷地などを取得した相続人が3人以上いる場合です。\n\n「誰が対象物件を取得したか」を確認します。単独取得の設例では人数による上限の引下げはなく、控除枠を他の親族に割り振って小さくする必要もありません。",
    "choiceExplanations": {
      "ア": "1,000万円という控除額の規定はなく、単独相続時の正しい上限は3,000万円である。誤り。",
      "イ": "2,000万円は相続人等が3人以上いる場合の上限額であり、単独相続の本問には当たらない。誤り。",
      "ウ": "被相続人居住用財産の譲渡特例により、要件を満たせば最高3,000万円を控除できる。正しい。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/340AC0000000033?occasion_date=20240401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q56",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 56,
    "type": "multiple-choice",
    "category": "相続・事業承継",
    "topicTags": [
      "相続・事業承継"
    ],
    "difficulty": 2,
    "question": "贈与税の配偶者控除は、婚姻期間が( 1 )以上である配偶者から居住用不動産の\n贈与または居住用不動産を取得するための金銭の贈与を受け、所定の要件を満たす場合、\n贈与税の課税価格から基礎控除額のほかに最高で( 2 )を控除することができる特\n例である。",
    "choices": {
      "ア": "1 10年 2 2,500万円",
      "イ": "1 10年 2 2,000万円",
      "ウ": "1 20年 2 2,000万円"
    },
    "answer": "ウ",
    "explanation": "居住用不動産やその取得資金を配偶者から贈与された場合、婚姻期間20年以上などの要件を満たせば、贈与税の基礎控除とは別に最高2,000万円を控除できます。婚姻期間10年では足りず、上限は2,500万円でもありません。\n\n「婚姻は二十年、控除は二千万円」と対にして覚えます。先に婚姻期間を確認すれば、控除額だけが合っている選択肢にも惑わされません。",
    "choiceExplanations": {
      "ア": "婚姻期間は20年以上が要件であり10年ではなく、控除額も2,500万円ではないため誤り。",
      "イ": "婚姻期間は20年以上が要件であり、10年とする点が誤りである。",
      "ウ": "婚姻期間20年以上の配偶者への居住用不動産等の贈与で、最高2,000万円を控除できる。正しい。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/325AC0000000073?occasion_date=20240401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q57",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 57,
    "type": "multiple-choice",
    "category": "相続・事業承継",
    "topicTags": [
      "相続・事業承継"
    ],
    "difficulty": 2,
    "question": "下記の〈親族関係図〉において、Aさんの相続における父Cさんの法定相続分は、\n( )\nである。なお、母Dさんは、Aさんの相続開始前に死亡している。\n\n〈親族関係図〉\n父Cさん 母Dさん\n\n妻Bさん 妹Eさん",
    "choices": {
      "ア": "2分の1",
      "イ": "3分の1",
      "ウ": "4分の1"
    },
    "answer": "イ",
    "explanation": "子がいない設例で相続人になるのは配偶者Bさんと第2順位の直系尊属です。母Dさんは先に死亡しているため、直系尊属に配分される3分の1を父Cさんが一人で受けます。残る3分の2は妻Bさんで、妹Eさんは相続人になりません。",
    "choiceExplanations": {
      "ア": "誤り。配偶者と直系尊属が相続人のとき、直系尊属全体の法定相続分は3分の1であり、2分の1にはならない。",
      "イ": "正しい。配偶者3分の2・直系尊属3分の1のうち、母Dは既に死亡しているため、父Cが直系尊属分3分の1を単独で取得する。",
      "ウ": "誤り。直系尊属分3分の1をさらに按分した数値だが、母Dは死亡済みで按分は生じないため4分の1にはならない。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/129AC0000000089?occasion_date=20240401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q58",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 58,
    "type": "multiple-choice",
    "category": "相続・事業承継",
    "topicTags": [
      "相続・事業承継"
    ],
    "difficulty": 2,
    "question": "同族株主のいる会社において、同族株主以外の株主等が取得した取引相場のない株式\nの相続税評価額は、原則として、特例的評価方式である( )により評価する。",
    "choices": {
      "ア": "配当還元方式",
      "イ": "類似業種比準方式",
      "ウ": "純資産価額方式"
    },
    "answer": "ア",
    "explanation": "同族株主以外の少数株主などが取得した非上場株式は、原則として、その株式の配当から価額を求める配当還元方式で評価します。類似業種比準方式と純資産価額方式は、会社の支配に関わる株主などについて用いる原則的評価方式です。\n\n「経営に関与しにくい株主の関心は配当」と考えます。同業他社との比較や会社財産の評価から始めず、まず取得者の立場を確認しましょう。",
    "choiceExplanations": {
      "ア": "正しい。同族株主以外の少数株主等が取得した株式は、特例的評価方式である配当還元方式で評価するのが原則である。",
      "イ": "誤り。類似業種比準方式は同族株主等が取得する場合に適用される原則的評価方式の一つで、少数株主等には用いない。",
      "ウ": "誤り。純資産価額方式も原則的評価方式に含まれる方式であり、少数株主等の特例的評価には該当しない。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/325AC0000000073?occasion_date=20240401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q59",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 59,
    "type": "multiple-choice",
    "category": "相続・事業承継",
    "topicTags": [
      "相続・事業承継"
    ],
    "difficulty": 2,
    "question": "貸家の相続税評価額は、その家屋の固定資産税評価額が8,000万円、借地権割合が60%、\n借家権割合が30%、賃貸割合が100%である場合、原則として、( )となる。",
    "choices": {
      "ア": "2,400万円",
      "イ": "5,600万円",
      "ウ": "6,560万円"
    },
    "answer": "イ",
    "explanation": "評価するのは敷地ではなく貸家です。借家権割合30％×賃貸割合100％＝30％を減額し、家屋の固定資産税評価額8,000万円×（1－0.30）＝5,600万円です。借地権割合60％も掛けて6,560万円になるのは、貸家建付地の減額の考え方を混ぜた結果です。",
    "choiceExplanations": {
      "ア": "誤り。8,000万円×30%の計算値であり、貸家の評価算式(1-借家権割合×賃貸割合)を用いた金額ではない。",
      "イ": "正しい。8,000万円×(1-借家権割合30%×賃貸割合100%)=8,000万円×70%=5,600万円である。",
      "ウ": "誤り。借地権割合を用いた金額と考えられるが、貸家(建物)自体の評価に借地権割合は使用しない。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/325AC0000000073?occasion_date=20240401",
      "https://laws.e-gov.go.jp/law/403AC0000000090?occasion_date=20240401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  {
    "id": "fp3-2025-published-gakka-q60",
    "exam": "fp3",
    "session": "gakka",
    "year": 2025,
    "season": "published",
    "qNumber": 60,
    "type": "multiple-choice",
    "category": "相続・事業承継",
    "topicTags": [
      "相続・事業承継"
    ],
    "difficulty": 2,
    "question": "相続人が相続により取得した宅地が「小規模宅地等についての相続税の課税価格の計\n算の特例」における特定事業用宅地等に該当する場合、その宅地のうち( 1 )まで\nを限度面積として、評価額の( 2 )相当額を減額した金額を、相続税の課税価格に\n算入すべき価額とすることができる。",
    "choices": {
      "ア": "1 200m2 2 50%",
      "イ": "1 330m2 2 80%",
      "ウ": "1 400m2 2 80%"
    },
    "answer": "ウ",
    "explanation": "特定事業用宅地等は400㎡までの部分の評価額を80％減額します。330㎡・80％は特定居住用宅地等、200㎡・50％は貸付事業用宅地等の基準です。宅地の用途で面積の上限や減額割合を見分けます。",
    "choiceExplanations": {
      "ア": "誤り。200㎡・50%減額は貸付事業用宅地等の限度面積・減額割合であり、特定事業用宅地等の数値ではない。",
      "イ": "誤り。330㎡・80%減額は特定居住用宅地等の限度面積・減額割合であり、特定事業用宅地等の数値ではない。",
      "ウ": "正しい。特定事業用宅地等の限度面積は400㎡であり、評価額の80%相当額を減額できる。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAnswerUrl": "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf",
    "sourceAttribution": "出典：日本FP協会 3級ファイナンシャル・プランニング技能検定 学科試験（2025年5月公表分）。改行・空白と選択肢記号をWeb表示向けに整えています。",
    "officialReferenceUrls": [
      "https://laws.e-gov.go.jp/law/325AC0000000073?occasion_date=20240401",
      "https://laws.e-gov.go.jp/law/332AC0000000026?occasion_date=20240401"
    ],
    "license": "JAFP-reuse-with-attribution",
    "needsReview": false,
    "lastUpdated": "2026-09-23",
    "lawReferenceDate": "2024-04-01"
  },
  ...(published2026 as Question[]),
];
