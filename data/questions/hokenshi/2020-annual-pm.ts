import type { Question } from "@/lib/questions/types";

export const HOKENSHI_2020_PM_QUESTIONS: Question[] = [
  {
    "id": "hokenshi-2020-annual-pm-q1",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 1,
    "type": "multiple-choice",
    "category": "地域診断",
    "topicTags": [
      "地域診断"
    ],
    "difficulty": 3,
    "question": "A市の世帯構造別にみた世帯の割合を図に示す。\n平成28年（2016年）の国民生活基礎調査に基づく全国の割合と比較して、A市が高いのはどれか。",
    "explanation": "A市と全国の値を同じ世帯構造で比べます。公式正答は、図に示されたA市の割合が全国より高い単独世帯です。",
    "explanationCoverage": "official-summary",
    "hasImage": true,
    "officialAnswerNumber": "1",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=7",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "単独世帯",
      "イ": "夫婦のみの世帯",
      "ウ": "夫婦と未婚の子のみの世帯",
      "エ": "三世代世帯"
    },
    "answer": "ア",
    "imageUrls": [
      "/questions/hokenshi/transcribed/2020-annual-pm-q1-household.webp"
    ],
    "imageAltTexts": [
      "A市の世帯構造。単独世帯35％、夫婦のみ22％、夫婦と未婚の子のみ28％、ひとり親と未婚の子のみ6％、三世代4％、その他5％。"
    ],
    "choiceExplanations": {
      "ア": "単独世帯は図のA市で35％、平成28年の全国では26.9％である。A市が全国より8.1ポイント高く、四つの選択肢で唯一A市の値が上回る。",
      "イ": "夫婦のみの世帯はA市で22％、全国で23.7％である。構成割合を同じ区分で差し引くと、A市の方が1.7ポイント低い。",
      "ウ": "夫婦と未婚の子のみの世帯はA市の28％に対し、全国では29.5％である。A市でも大きな割合を占めるが、全国と比べると1.5ポイント低い。",
      "エ": "三世代世帯はA市では4％、全国では5.9％である。A市が全国を上回る区分を探す設問なので、全国より1.9ポイント低いこの区分は該当しない。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q2",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 2,
    "type": "multiple-choice",
    "category": "国際保健",
    "topicTags": [
      "国際保健"
    ],
    "difficulty": 3,
    "question": "感染症を含む国際的な公衆衛生上の緊急事態を構成する恐れのある事象が発生した場合、世界保健機関〈WHO〉に報告することを参加国に義務づけているのはどれか。",
    "explanation": "WHOへの事象の報告義務を定める枠組みは国際保健規則です。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "3",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=7",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "パリ協定",
      "イ": "バンコク憲章",
      "ウ": "国際保健規則",
      "エ": "ニュルンベルク綱領"
    },
    "answer": "ウ",
    "choiceExplanations": {
      "ア": "パリ協定は気候変動対策の国際的な枠組みで、温室効果ガスの削減目標などを扱う。各国が感染症等の事象をWHOに通知する規則とは異なる。",
      "イ": "バンコク憲章はグローバル化した世界におけるヘルスプロモーションを推進するための憲章である。緊急事態に関する締約国の通報義務を定める文書ではない。",
      "ウ": "国際保健規則（IHR）は、公衆衛生上の緊急事態となり得る事象について、所定の基準で評価しWHOに通報することを締約国に求める。国境を越える影響に対応する枠組みである。",
      "エ": "ニュルンベルク綱領は、人を対象にする実験での自発的な同意など研究倫理の原則を示す。国際的な公衆衛生の監視やWHOへの通知は扱わない。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q3",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 3,
    "type": "multiple-choice",
    "category": "感染症予防",
    "topicTags": [
      "感染症予防"
    ],
    "difficulty": 3,
    "question": "結核に対する特異的予防はどれか。",
    "explanation": "BCG接種は、結核という特定の感染症に向けた予防です。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "3",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=8",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "栄養改善",
      "イ": "再発予防",
      "ウ": "BCG 接種",
      "エ": "重症化予防"
    },
    "answer": "ウ",
    "choiceExplanations": {
      "ア": "栄養状態を改善することは多くの疾病に共通する健康増進策である。結核に対して免疫をつけるなど、特定の疾病を狙った発症前の予防ではない。",
      "イ": "再発予防は、いったん結核を発症した人の治療を完遂し、その後の再発を防ぐ取組である。発症する前に結核を防ぐ特異的予防とは段階が異なる。",
      "ウ": "BCGワクチンは結核を対象とする予防接種で、特に乳幼児の重症結核の予防に役立つ。特定の感染症について、発症前に免疫を備える方法に当たる。",
      "エ": "既に発症した人の重症化を防ぐという意味では、病状の早期把握や適切な治療を行う段階である。設問の「特異的予防」に対応する具体策は結核を対象とした接種である。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q4",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 4,
    "type": "multiple-choice",
    "category": "保健行動",
    "topicTags": [
      "保健行動"
    ],
    "difficulty": 3,
    "question": "キャッスル〈Kasl,S.V.〉とコブ〈Cobb,S.〉による保健行動の3分類に基づく、病気対処行動はどれか。",
    "explanation": "体調不良を自覚して家族に相談するのは、症状に対処するための行動です。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "3",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=8",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "禁煙する。",
      "イ": "がん検診を受ける。",
      "ウ": "家族に体調不良を相談する。",
      "エ": "スイミングスクールに通う。"
    },
    "answer": "ウ",
    "choiceExplanations": {
      "ア": "症状がない段階で、将来の病気を予防するために禁煙することは健康行動に当たる。本問の病気対処行動は、体調不良などを自覚した後に始まる。",
      "イ": "がん検診を受けるのは、自覚症状がなくても病気を早期に発見しようとする健康行動である。自覚症状をどう扱うかを相談する段階とは異なる。",
      "ウ": "体調不良を自覚した人が、その意味やどう対応するかを家族に相談している。自分を不調と捉え、症状の確認や対処法を探す病気対処行動である。",
      "エ": "健康の維持や運動習慣づくりとして水泳教室に通うことは健康行動に当たる。設問には症状の自覚や、診断された病気から回復する目的は示されていない。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q5",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 5,
    "type": "multiple-choice",
    "category": "個別相談",
    "topicTags": [
      "個別相談"
    ],
    "difficulty": 3,
    "question": "Aさん（68歳、女性）。市の健康課の窓口に来庁した。Aさんは「隣人が毎日、自宅にやってきて同じ話を繰り返しています。同居する娘さんからは認知症の薬を飲んでいると聞いています。隣人のことが気になり眠れないことがあります」と話した。\nAさんへの保健師の最初の声かけで正しいのはどれか。",
    "explanation": "相談者本人の困りごとに焦点を当て、どの程度眠れず生活に影響しているかを尋ねます。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "4",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=8",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "「認知症サポーター養成講座を受けてください」",
      "イ": "「ご家族以外の方からの相談は受けられません」",
      "ウ": "「地域包括支援センターで相談してください」",
      "エ": "「睡眠の状況を教えていただけますか」"
    },
    "answer": "エ",
    "choiceExplanations": {
      "ア": "認知症サポーター養成講座は認知症への理解を深める機会だが、目の前の相談者の不眠を把握する手段ではない。最初は本人が訴えた生活への影響を聞く。",
      "イ": "相談を受けたのは、近隣住民であるAさん本人の悩みである。隣人の診療情報を家族以外に伝えることと、Aさんの話を行政の窓口で聞くことは別である。",
      "ウ": "地域包括支援センターが関わることはあり得るが、別窓口を案内するだけではAさんの具体的な困りごとが見えない。まず現在の睡眠や負担を確認する。",
      "エ": "睡眠の状況を聞くことで、隣人への心配が本人の休息や日常生活にどの程度影響しているかを把握できる。受け止めたうえで、必要な支援を検討する出発点となる。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q6",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 6,
    "type": "multiple-choice",
    "category": "住民組織活動",
    "topicTags": [
      "住民組織活動"
    ],
    "difficulty": 3,
    "question": "市では母子保健推進員が未就学児を対象とした遊びの会を実施している。参加している数名の母親から「自主グループとして活動したいがどうすればよいのか」と相談があった。\n母親への保健師の助言で適切なのはどれか。",
    "explanation": "自分たちで活動を続けられるように、まず参加希望者が目標を話し合います。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "4",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=9",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "「最初に会則を決定してください」",
      "イ": "「自主グループ参加希望者の名簿を提出してください」",
      "ウ": "「自主グループの代表者は母子保健推進員にしてください」",
      "エ": "「自主グループ参加希望者でグループの目標を話し合ってください」"
    },
    "answer": "エ",
    "choiceExplanations": {
      "ア": "会則を先に決めると、何を目的に誰が参加するかを話し合う前に運営方法が固定される。自分たちで活動する集団では、参加者が目標を共有することを優先する。",
      "イ": "名簿は連絡や運営のための資料であり、提出すれば活動が成立するわけではない。希望者同士がどのような活動をしたいか話すことが立ち上げの第一歩となる。",
      "ウ": "既存の会に関わる母子保健推進員は支援者になり得るが、保健師が代表者を指定すると参加者が自ら運営する機会を狭める。代表は必要になった段階で参加者が検討する。",
      "エ": "自主グループの目標を希望者が話し合えば、なぜ集まるのか、どのような活動を続けるのかを共有できる。その目標をもとに、運営の方法を参加者自身が決められる。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q7",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 7,
    "type": "multiple-choice",
    "category": "健康教育",
    "topicTags": [
      "健康教育"
    ],
    "difficulty": 3,
    "question": "生活習慣病予防の栄養教室の運営方法で適切なのはどれか。",
    "explanation": "グループワークでは参加者が自身の食習慣を振り返り、実践方法を互いに考えられます。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "1",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=9",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "グループワークを用いて運営する。",
      "イ": "参加者がお互い競争するよう促す。",
      "ウ": "参加者に連絡先の交換をするように促す。",
      "エ": "発言の多い参加者をリーダーに指名する。"
    },
    "answer": "ア",
    "choiceExplanations": {
      "ア": "グループワークでは、生活習慣や食事の工夫を参加者が持ち寄って検討できる。講義を聞くだけの場合より、各自の生活に合う行動を考える機会になる。",
      "イ": "競争を前面に出すと、病状や家庭環境が異なる参加者が同じ成果を求められ、取り組みにくくなる。栄養教室では参加者が互いの工夫を共有できる方法が適する。",
      "ウ": "連絡先の交換は本人同士が希望して行う事項であり、教室の運営として一律に促す必要はない。教室内の活動でも、安心して話し合える関係を作ることができる。",
      "エ": "発言の多さだけでリーダーを指名すると、一部の参加者に役割や発言が偏る。多様な人が意見を出し、互いの食生活から学べるよう進行する方が適している。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q8",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 8,
    "type": "multiple-choice",
    "category": "人口統計",
    "topicTags": [
      "人口統計"
    ],
    "difficulty": 3,
    "question": "A地区の人口静態をアセスメントする方法で、適切なのはどれか。",
    "explanation": "人口静態は一定時点の人口の規模や構成です。既存の統計資料を二次利用して確認します。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "1",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=9",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "統計資料の二次活用",
      "イ": "社会調査",
      "ウ": "地区踏査",
      "エ": "分析疫学"
    },
    "answer": "ア",
    "choiceExplanations": {
      "ア": "国勢調査や住民基本台帳など、既に集計されている資料を使えば、ある時点の地区の人口、年齢構成、世帯構成を確認できる。この人口静態の把握には統計資料の二次活用が適する。",
      "イ": "社会調査は住民の意識や生活上の困りごとなど、新たに必要な情報を質問紙や聞き取りで集める方法である。地区の人口・世帯構成は既存の統計で先に把握できる。",
      "ウ": "地区踏査は地域を歩き、交通や坂道、施設の位置など、現地で観察できる環境を知る方法である。人口や年齢構成を正確な数として集計する方法ではない。",
      "エ": "分析疫学は曝露と疾病などの関連を比較し、要因について仮説を検討する。本問では原因との関連ではなく、一定時点の人口の構成を記述することが目的である。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q9",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 9,
    "type": "multiple-choice",
    "category": "地域診断",
    "topicTags": [
      "地域診断"
    ],
    "difficulty": 3,
    "question": "地域保健活動におけるソーシャルキャピタルの説明で正しいのはどれか。",
    "explanation": "ソーシャルキャピタルは、信頼やつながりといった地域住民の社会的な結び付きに着目する概念です。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "3",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=9",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "集団全体の広いリスクを対象とした支援対策である。",
      "イ": "住民が主体的に活動できるよう支援することである。",
      "ウ": "地域の人々の社会的な結びつきに関する資本である。",
      "エ": "個人の認識に働きかけて行動変容を促すモデルである。"
    },
    "answer": "ウ",
    "choiceExplanations": {
      "ア": "集団全体を対象にリスクの分布を改善する方法はポピュレーションアプローチである。中程度以下のリスク層も含めて働きかける手法で、地域のつながりそのものを指さない。",
      "イ": "住民が自ら課題を解決できるよう支援するのはエンパワメントに当たる。住民同士の信頼や支え合いはそれを促す資源になり得るが、支援の行為とは区別される。",
      "ウ": "人と人のつながり、相互信頼や互酬性は、地域で協力して課題に取り組むための資源になる。この蓄積をソーシャルキャピタルと呼ぶ。",
      "エ": "個人が病気の危険や対策の効果をどう認識したかによって健康行動を説明するのは、ヘルスビリーフモデルなどの考え方である。地域の人々の関係に着目する概念とは異なる。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q10",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 10,
    "type": "multiple-choice",
    "category": "事業評価",
    "topicTags": [
      "事業評価"
    ],
    "difficulty": 3,
    "question": "A市の介護保険計画は、現在3年計画のうち2年目に入ったところである。\n今年度担当になった保健師が最初に行う活動として適切なのはどれか。",
    "explanation": "計画の途中で担当になったので、まず前年度の活動をどう評価したかを確認してから今年度の対応を考えます。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "2",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=10",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "A市の高齢者にニーズ調査を行う。",
      "イ": "前年度の活動の評価結果を確認する。",
      "ウ": "実施する事業のマニュアルを作成する。",
      "エ": "介護保険計画のパブリックコメントを募集する。"
    },
    "answer": "イ",
    "choiceExplanations": {
      "ア": "ニーズ調査は次の計画策定や現状把握に役立つが、既に三年計画の二年目に入っている。まず前年度に何を行い、どのような成果や課題があったかを確かめる。",
      "イ": "前年度の事業の評価を読めば、計画に沿って進んだ点と、二年目に改善すべき点が分かる。担当者が変わっても、目標とこれまでの経過をつなげて事業を進められる。",
      "ウ": "マニュアルには実施する内容や手順を落とし込む。前年度の実績や課題を知らずに作ると、既に判明している改善点を反映できない。",
      "エ": "パブリックコメントは計画案を策定または改定するときに住民の意見を求める方法である。施行中の計画の二年目に着任して最初に行う業務とは異なる。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q11",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 11,
    "type": "multiple-choice",
    "category": "難病保健",
    "topicTags": [
      "難病保健"
    ],
    "difficulty": 3,
    "question": "難病相談・支援センターの説明で正しいのはどれか。",
    "explanation": "相談・支援センターの支援には、難病患者同士の交流活動を支えることが含まれます。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "3",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=10",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "設置主体は市町村である。",
      "イ": "難病医療提供体制の整備を図る。",
      "ウ": "難病患者の交流活動を支援する。",
      "エ": "難病医療費助成制度の申請窓口である。"
    },
    "answer": "ウ",
    "choiceExplanations": {
      "ア": "難病相談・支援センターは都道府県や指定都市などを単位として設けられる相談拠点である。個々の市町村が一律の設置主体という制度ではない。",
      "イ": "難病医療の提供体制は、都道府県が拠点病院などを中心に整備する。相談・支援センターは、患者や家族を医療・生活支援につなぐ役割を担う。",
      "ウ": "センターは患者や家族への相談に加え、交流会や患者会などを通じて地域で交流する活動を支援する。孤立を防ぎ、生活上の情報を分かち合う機会になる。",
      "エ": "医療費助成の申請は、都道府県などが定める保健所等の窓口に行う。相談・支援センターが申請先を案内することと、制度上の申請を受理することは別である。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q12",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 12,
    "type": "multiple-choice",
    "category": "感染症対策",
    "topicTags": [
      "感染症対策"
    ],
    "difficulty": 3,
    "question": "Aさん（21歳、女性）の腸管出血性大腸菌感染症の発生届が病院から保健所に提出された。Aさんは食品調理に従事しており、保健所は就業制限を行った。\n感染症の予防及び感染症の患者に対する医療に関する法律〈感染症法〉に基づき、保健所による就業制限で適切なのはどれか。",
    "explanation": "設問での就業制限は食品に触れる業務が対象です。食品に触れない業務に従事できるかを区別して考えます。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "2",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=10",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "Aさんは自宅からの外出が制限される。",
      "イ": "Aさんは食品に触れない業務には従事できる。",
      "ウ": "症状消失後、直ちにAさんは調理業務に復帰できる。",
      "エ": "就業制限は、Aさんの勤務先の事業主に対して発せられる。"
    },
    "answer": "イ",
    "choiceExplanations": {
      "ア": "就業制限は、食品を扱うなど感染を広げるおそれがある特定の業務への従事を制限する措置である。自宅からの外出を一律に禁止する措置とは異なる。",
      "イ": "食品に直接触れる調理業務は就業制限の対象になるが、食品に触れない事務等への従事までは一律に禁じられない。感染を広げるおそれがある業務の範囲で判断する。",
      "ウ": "症状が消失しても菌が排出される場合がある。職場復帰の可否は症状が治まったことだけで決めず、病原体を保有しなくなったことなど所定の条件を確認する。",
      "エ": "制限の通知はその業務に就く患者や無症状病原体保有者本人を対象とする。職場の調整に事業主が関わる場合も、本人への通知を事業主への命令に置き換えない。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q13",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 13,
    "type": "multiple-choice",
    "category": "母子保健",
    "topicTags": [
      "母子保健"
    ],
    "difficulty": 3,
    "question": "Aさん（22歳、女性）。会社員の夫と長女の3人家族。長女の3歳児健康診査のために来所した。受付の職員がAさんの顔と腕にうっすらと出血斑があり、うつむいて、髪の毛で出血斑を隠しているのに気付いた。長女が話しかけてもAさんに笑顔は見られなかった。連絡を受けた問診担当の保健師はドメスティックバイオレンス〈DV〉を疑った。長女は、身体計測では問題となる所見はなかった。\nこのときの保健師の対応で適切なのはどれか。",
    "explanation": "個別に話せる場で子どもの発達や心理面を確認し、親子の状況を把握します。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "3",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=11",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "警察に通報する。",
      "イ": "民生委員にAさん家族の様子を尋ねる。",
      "ウ": "長女の心理発達状況を個別相談で確認する。",
      "エ": "DV スクリーニングの自記式調査票を郵送する。"
    },
    "answer": "ウ",
    "choiceExplanations": {
      "ア": "出血斑などからDVを疑った段階で、目前の危険や本人の希望を確認せず直ちに警察通報を選ぶのは、本事例での最初の対応として早い。安全に話せる場で母子の状態を把握する。",
      "イ": "関係者から情報を得ることは後の連携に役立つが、本人に知らせず民生委員へ相談すると家庭の問題が周囲に伝わるおそれがある。まず健診の場で母子と個別に話す。",
      "ウ": "子どもはDVを目撃するだけでも影響を受け得る。心理発達を個別に確認することで、計測値だけでは分からない長女の状態と、家庭での様子や安全について母親と話す機会が得られる。",
      "エ": "自宅への郵送物を加害者が目にすると、DVを疑われていることが知られ、母子への危険を高めるおそれがある。本人が安心して話せる場で確認する方が適切である。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q14",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 14,
    "type": "multiple-choice",
    "category": "危機管理",
    "topicTags": [
      "危機管理"
    ],
    "difficulty": 3,
    "question": "事業継続計画〈Business Continuity Plan：BCP〉について適切なのはどれか。",
    "explanation": "BCPでは緊急事態でも継続すべき業務を明確にし、社会機能を維持するための対応を計画します。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "4",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=11",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "労働者災害補償保険の記載が必須である。",
      "イ": "災害対策基本法に策定義務が明記されている。",
      "ウ": "策定した計画は5年ごとに改定しなければならない。",
      "エ": "緊急事態発生時に、社会機能をできる限り維持するための業務続行の計画である。"
    },
    "answer": "エ",
    "choiceExplanations": {
      "ア": "労災補償は業務上の負傷などが発生した場合の給付制度である。人員や設備を確保して優先業務を続けるBCPに、労災保険の記載が必須という一般ルールはない。",
      "イ": "災害対策基本法が定める地域防災計画と、組織が自らの優先業務を継続するためのBCPは目的が違う。同法にBCPの一律の策定義務が明記されているわけではない。",
      "ウ": "策定後は訓練で明らかになった課題や、人員・設備の変化に応じて見直す。5年という一律の改定間隔を待つ計画ではない。",
      "エ": "災害など緊急事態で人員・設備が制約されても、住民生活に欠かせない業務を続け、停止した業務を早期に再開するための計画である。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q16",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 16,
    "type": "multiple-choice",
    "category": "看護管理",
    "topicTags": [
      "看護管理"
    ],
    "difficulty": 3,
    "question": "公衆衛生看護管理で人材管理に当てはまるのはどれか。",
    "explanation": "キャリアに応じて研修を計画することは、保健師の能力を育てる人材管理です。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "3",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=12",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "報道機関への対応は事業担当者が行う。",
      "イ": "地域住民に必要なサービスの開発を行う。",
      "ウ": "保健師のキャリアに応じた研修を計画的に実施する。",
      "エ": "地域診断に基づいた地区活動計画を立案する。"
    },
    "answer": "ウ",
    "choiceExplanations": {
      "ア": "報道対応は事業の周知や広報体制の課題である。職員にどのような専門性を身につけてもらい、どのように配置・育成するかという人材管理とは着目点が異なる。",
      "イ": "住民の健康課題に合う新サービスを作る活動は、地区のアセスメントを受けた事業開発や事業管理である。保健師自身を育成する人材管理とは区別する。",
      "ウ": "経験年数や担当する役割に応じて、必要な技能を見極めて研修を計画する。職員の能力を段階的に高め、組織として支援の質を保つ人材管理である。",
      "エ": "地域診断をもとに地区活動計画を立てるのは、地区の健康課題に対する支援と事業を組み立てる地区管理である。職員の研修や能力の開発ではない。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q17",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 17,
    "type": "multiple-choice",
    "category": "地域保健活動",
    "topicTags": [
      "地域保健活動"
    ],
    "difficulty": 3,
    "question": "「地域における保健師の保健活動に関する指針」に基づく保健師の保健活動の基本的な方向性の10 項目に該当するのはどれか。",
    "explanation": "指針は、部署をまたいだ保健活動の連携・協働を基本的な方向性に位置付けています。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "4",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=12",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "業務分担制の推進",
      "イ": "予算の適切な執行管理",
      "ウ": "顕在化している課題への介入重視",
      "エ": "部署横断的な保健活動の連携・協働"
    },
    "answer": "エ",
    "choiceExplanations": {
      "ア": "出題時の指針には地区担当制の推進があり、保健師が担当地区の世帯や健康課題に横断的に関わることを掲げる。業務分担制の推進という項目は示されていない。",
      "イ": "予算を適切に執行することは行政実務上重要だが、指針の基本的な方向性10項目の一つとして列挙された内容ではない。",
      "ウ": "指針は既に見えている問題への支援だけに限らず、虐待などの潜在的な課題を予見し、情報提供や早期介入を行うことも求める。",
      "エ": "保健、福祉、介護などの部署を越えて地域の健康課題や情報を共有し、協働で解決に当たることは、指針に示された活動の基本的な方向性である。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q18",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 18,
    "type": "multiple-choice",
    "category": "事業管理",
    "topicTags": [
      "事業管理"
    ],
    "difficulty": 3,
    "question": "A市の保健師が現在担当している子育て支援事業の次年度予算を作成することになった。\nこの保健師が行う予算管理として適切なのはどれか。",
    "explanation": "予算要求では、子育て事業の内容と市の基本計画との対応を確認します。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "1",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=12",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "予算要求には市の基本計画との整合性を重視する。",
      "イ": "1月1日から12月31日までの予算を作成する。",
      "ウ": "予算の執行権は予算案を作成した保健師にある。",
      "エ": "補正予算で作成する。"
    },
    "answer": "ア",
    "choiceExplanations": {
      "ア": "市の基本計画と事業の目的が対応していれば、子育て支援事業に何のための予算が必要か説明できる。事業の優先順位や手段を検討する際にも整合性が必要である。",
      "イ": "地方公共団体の会計年度は4月1日から翌年3月31日までである。1月から12月までの暦年で次年度の予算案を作るわけではない。",
      "ウ": "事業担当の保健師は積算や予算要求に関わるが、予算を執行する権限は自治体の長や委任を受けた職にある。予算案を作成した保健師に自動的に付く権限ではない。",
      "エ": "次年度の事業経費は原則として次年度の当初予算に盛り込む。補正予算は、既に成立した予算について年度途中に新たな必要が生じた場合に用いる。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q19",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 19,
    "type": "multiple-choice",
    "category": "疫学",
    "topicTags": [
      "疫学"
    ],
    "difficulty": 3,
    "question": "同じ集団における同一のスクリーニング検査で、基準値を変えて敏感度を上げた場合に上昇するのはどれか。",
    "explanation": "判定基準を動かしてより多くの対象者を陽性とする条件では、偽陽性率も上昇します。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "2",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=13",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "特異度",
      "イ": "偽陽性率",
      "ウ": "偽陰性率",
      "エ": "陰性者数"
    },
    "answer": "イ",
    "choiceExplanations": {
      "ア": "特異度は病気がない人のうち陰性と出た人の割合である。陽性と判定する範囲を広げると、病気がない人にも陽性が増え、特異度は上がらない。",
      "イ": "敏感度を上げるため陽性判定の範囲を広げると、病気がない人まで陽性に含まれやすい。病気がない人に占める陽性者の割合である偽陽性率が上がる。",
      "ウ": "偽陰性率は、病気がある人を陰性と判定する割合であり、1から敏感度を引いた値である。敏感度が上がると見逃しが減るため、偽陰性率は下がる。",
      "エ": "陽性の判定範囲が広がると、従来陰性だった人の一部が陽性になる。同じ集団では、陰性と判定される人数が増える方向にはならない。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q20",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 20,
    "type": "multiple-choice",
    "category": "保健統計",
    "topicTags": [
      "保健統計"
    ],
    "difficulty": 3,
    "question": "国民健康・栄養調査について正しいのはどれか。",
    "explanation": "設問の調査項目に含まれる身体状況の指標は血圧値です。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "1",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=13",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "血圧値は調査項目である。",
      "イ": "3日間の食事調査が行われる。",
      "ウ": "調査日の食費は調査項目である。",
      "エ": "栄養素等摂取量が市区町村別に比較される。"
    },
    "answer": "ア",
    "choiceExplanations": {
      "ア": "国民健康・栄養調査は栄養摂取状況や生活習慣に加えて身体状況も調べる。血圧測定は、国民の循環器の健康状態を把握する身体状況調査の項目に含まれる。",
      "イ": "栄養摂取状況は、指定された調査日の1日分の飲食を記録して把握する。3日間の食事内容を調べるという記載は、本調査の方法と異なる。",
      "ウ": "栄養摂取状況調査は、食べた食品とその量などから栄養素の摂取量を把握する。支出した食費を集計する家計調査とは目的が違う。",
      "エ": "抽出した調査地区の結果から全国や一定の地域区分の状態を推計する調査である。全国全ての市区町村について、栄養素摂取量を個別に比較する設計ではない。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q21",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 21,
    "type": "multiple-choice",
    "category": "医療制度",
    "topicTags": [
      "医療制度"
    ],
    "difficulty": 3,
    "question": "地域における医療及び介護の総合的な確保を推進するための関係法律の整備等に関する法律〈医療介護総合確保推進法〉で規定されたのはどれか。",
    "explanation": "出題された整備法で導入された、病床が担う機能を報告する制度が該当します。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "1",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=13",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "病床機能報告制度",
      "イ": "医療安全支援センターの設置義務",
      "ウ": "医療計画への在宅医療の達成目標の記載",
      "エ": "重症心身障害児（者）への日中の活動の場の確保"
    },
    "answer": "ア",
    "choiceExplanations": {
      "ア": "病床機能報告制度は、病院などが担う高度急性期、急性期、回復期、慢性期といった機能を都道府県へ報告する仕組みであり、この法による医療法改正で導入された。",
      "イ": "医療安全支援センターは患者や住民からの相談を受け、医療安全の情報提供などを行う。設置に関する医療法の規定は、本問が対象とする改正以前から存在する。",
      "ウ": "在宅医療の提供体制や目標は、医療法に基づく医療計画の策定・見直しで扱われる。本問が問う平成26年の法整備で導入された制度は、病床機能の報告である。",
      "エ": "重症心身障害児者の日中の活動場所は、障害福祉サービスの生活介護などの仕組みで確保する事項である。地域の病床機能を報告し調整する制度とは根拠が異なる。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q22",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 22,
    "type": "multiple-choice",
    "category": "医療費助成",
    "topicTags": [
      "医療費助成"
    ],
    "difficulty": 3,
    "question": "医療費の助成と根拠法令の組合せで正しいのはどれか。",
    "explanation": "自立支援医療のうち更生医療の根拠法令として、障害者総合支援法が対応します。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "3",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=14",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "医療扶助 — 社会福祉法",
      "イ": "療育医療 — 障害者基本法",
      "ウ": "自立支援医療（更生医療） — 障害者の日常生活及び社会生活を総合的に支援するための法律〈障害者総合支援法〉",
      "エ": "小児慢性特定疾病医療費助成制度 — 難病の患者に対する医療等に関する法律〈難病法〉"
    },
    "answer": "ウ",
    "choiceExplanations": {
      "ア": "医療扶助は生活保護の扶助の一つで、診察や薬剤、治療などを保障する。根拠は生活保護法であり、社会福祉事業の基本を規定する社会福祉法ではない。",
      "イ": "療育医療は、結核にかかっている児童に長期の入院医療や学習上の支援などを行う制度である。根拠は児童福祉法で、障害者基本法との組合せは誤りである。",
      "ウ": "更生医療は身体障害を除去・軽減するための自立支援医療の一つである。障害者総合支援法が対象となる費用の給付を定めるため、組合せが正しい。",
      "エ": "小児慢性特定疾病医療費助成の根拠は児童福祉法である。難病法に基づく指定難病の医療費助成とは、対象疾病と制度上の根拠を区別する。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q23",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 23,
    "type": "multiple-choice",
    "category": "成人保健",
    "topicTags": [
      "成人保健"
    ],
    "difficulty": 3,
    "question": "慢性閉塞性肺疾患〈COPD〉について正しいのはどれか。",
    "explanation": "COPDは非感染性疾患（NCDs）に含まれます。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "3",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=14",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "病状の進行に伴い肺は縮小する。",
      "イ": "患者の多くは60歳までに診断されている。",
      "ウ": "非感染性疾患〈Non-Communicable Diseases：NCDs〉の一つである。",
      "エ": "健康日本21（第二次）では新規患者発生数の半減が目標に設定されている。"
    },
    "answer": "ウ",
    "choiceExplanations": {
      "ア": "COPDでは気道が狭くなり、特に息を吐き出しにくくなる。肺気腫を伴う場合は空気が残って肺が過膨張するため、進行すると肺が一律に縮小するという説明は誤りである。",
      "イ": "COPDは長期の喫煙などを背景に中高年以降でみられ、徐々に進行するため未診断の人も多い。患者の多くが60歳までに診断されるとする説明は適切でない。",
      "ウ": "COPDは喫煙などの長期の曝露による慢性の呼吸器疾患で、人から人へ感染して起こる病気ではない。がんや循環器病などと同じ非感染性疾患に含まれる。",
      "エ": "健康日本21（第二次）でCOPDについて設定した指標は認知度の向上である。出題時の計画が新規患者数を半減させる目標を掲げたという記述は当たらない。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q24",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 24,
    "type": "multiple-choice",
    "category": "歯科保健",
    "topicTags": [
      "歯科保健"
    ],
    "difficulty": 3,
    "question": "平成28年（2016年）の歯科疾患実態調査の結果をグラフに示す。\nこのグラフが表しているのはどれか。",
    "explanation": "各年齢階級で一定本数以上の歯を持つ人の割合に着目し、設問のグラフが示す指標を確認します。",
    "explanationCoverage": "official-summary",
    "hasImage": true,
    "officialAnswerNumber": "3",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=15",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "う歯を持つ者の割合",
      "イ": "顎関節の異常がある者の割合",
      "ウ": "20 歯以上の歯を有する者の割合",
      "エ": "4mm 以上の歯周ポケットを有する者の割合"
    },
    "answer": "ウ",
    "imageUrls": [
      "/questions/hokenshi/transcribed/2020-annual-pm-q24-dental-survey.webp"
    ],
    "imageAltTexts": [
      "平成28年歯科疾患実態調査の棒グラフ。横軸は40～44歳から85歳以上までの年齢階級、縦軸は割合（％）。"
    ],
    "choiceExplanations": {
      "ア": "平成28年歯科疾患実態調査の表10では、永久歯にう歯を持つ者の割合は35～44歳で99.3％、45～54歳で99.5％である。85歳以上でも72.1％で、設問の図が示す同年齢階級の25.7％と一致しない。",
      "イ": "同調査の表31・32では、40～44歳で顎関節の雑音を自覚する割合は男性25.8％、女性25.5％、痛みを自覚する割合は男性6.2％、女性5.7％である。図の40～44歳は98.8％で、これらの値とは大きく異なる。",
      "ウ": "同調査の表17では、20歯以上を有する者の割合は40～44歳で98.8％、45～49歳で99.0％、85歳以上で25.7％である。これらの値と年齢階級ごとの推移が設問の図に一致する。",
      "エ": "同調査の表20では、4 mm以上の歯周ポケットを有する者は40～44歳で44.9％、65～69歳で60.5％である。図は同じ年齢階級で98.8％から73.0％に下がっており、水準も変化の方向も異なる。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q25",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 25,
    "type": "multiple-choice",
    "category": "災害保健",
    "topicTags": [
      "災害保健"
    ],
    "difficulty": 3,
    "question": "災害救助法で定められているのはどれか。",
    "explanation": "災害救助法による救助の内容には、避難所や応急仮設住宅の供与があります。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "3",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=15",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "自主防災組織の促進",
      "イ": "地域防災計画の作成",
      "ウ": "避難所及び応急仮設住宅の供与",
      "エ": "広域災害救急医療情報システム〈EMIS〉の運用",
      "オ": "災害時健康危機管理支援チーム〈DHEAT〉の派遣"
    },
    "answer": "ウ",
    "choiceExplanations": {
      "ア": "自主防災組織の育成や住民の自発的な防災活動の促進は、地域で平時から備える災害対策基本法の領域である。被災者に供与する災害救助法上の救助の種類とは異なる。",
      "イ": "地域防災計画は、地方公共団体の防災対策や役割分担を定める計画で、根拠は災害対策基本法である。災害救助法は発災後に行う具体的な救助を扱う。",
      "ウ": "災害救助法では、住宅を失った人などの生活を確保するため、避難所及び応急仮設住宅の供与を救助の種類として定めている。",
      "エ": "EMISは、災害時の医療機関の稼働や被害などの情報を共有する仕組みである。住宅の供与や医療の提供といった災害救助法の救助の種類に挙げられる事業ではない。",
      "オ": "DHEATは、被災自治体で公衆衛生活動の調整や指揮を支援する派遣チームである。災害救助法に列挙された被災者への救助の種類とは異なる。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q26",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 26,
    "type": "multiple-choice",
    "category": "災害時の要支援者",
    "topicTags": [
      "災害時の要支援者"
    ],
    "difficulty": 3,
    "question": "A市では、避難行動要支援者名簿の見直しをすることになった。まず、医療依存度の高い難病患者の現在の状況を確認することにした。\n協力を求めるのに最も適切なのはどれか。",
    "explanation": "療養者の自宅での状況を継続して把握している訪問看護ステーションに協力を求めます。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "4",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=16",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "消防機関",
      "イ": "自主防災組織",
      "ウ": "地域包括支援センター",
      "エ": "訪問看護ステーション",
      "オ": "民生委員児童委員協議会"
    },
    "answer": "エ",
    "choiceExplanations": {
      "ア": "消防機関は避難や救出に必要な情報を活用できるが、個々の難病患者が自宅で使う医療機器やケアの変化を日常的に把握する立場ではない。",
      "イ": "自主防災組織は近隣の避難支援の担い手になり得るが、医療的ケアの内容や依存度の評価まで日頃から行う組織とは限らない。まず療養を支援する機関に確認する。",
      "ウ": "地域包括支援センターは高齢者の総合相談や介護予防の支援を担う。年齢を問わず医療依存度が高い難病患者の具体的な療養状況は、直接訪問して看護する機関が把握しやすい。",
      "エ": "訪問看護ステーションは自宅での症状や必要な処置、電源を要する機器の使用、介護者の状況を把握している。名簿を見直すための、避難に必要な支援の情報を得やすい。",
      "オ": "民生委員は日常の見守りや生活上の困りごとを把握するが、医療機器や処置の必要性を専門的に評価する立場ではない。今回の最初の照会では医療的ケアに関わる機関を優先する。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q27",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 27,
    "type": "multiple-choice",
    "category": "成人保健",
    "topicTags": [
      "成人保健"
    ],
    "difficulty": 3,
    "question": "健康日本21（第二次）で生活習慣病のリスクを高める1日の飲酒量の定義はどれか。\nただし、日本酒換算で、日本酒1合は純エタノール20 g 相当とする。",
    "explanation": "出題時の健康日本21（第二次）における男女別の純アルコール量を、設問が指定する日本酒1合当たりの量で換算します。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "2",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=16",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "男性1合以上、女性0.5 合以上",
      "イ": "男性2合以上、女性1合以上",
      "ウ": "男性2合以上、女性1.5 合以上",
      "エ": "男性3合以上、女性1.5 合以上",
      "オ": "男性3合以上、女性2合以上"
    },
    "answer": "イ",
    "choiceExplanations": {
      "ア": "1合を20gとして換算すると、男性20g、女性10gである。いずれも健康日本21（第二次）の評価指標で用いる男性40g、女性20gより低い。",
      "イ": "男性2合は40g、女性1合は20gに当たる。これが計画において「生活習慣病のリスクを高める量を飲酒している者」の割合を集計するときの基準である。",
      "ウ": "男性2合は40gで基準に合うが、女性1.5合は30gになる。女性の評価基準は20g以上なので、女性の設定が高すぎる。",
      "エ": "男性3合は60g、女性1.5合は30gである。男性40g、女性20gのどちらの基準よりも高く、この設定だと基準以上の人を一部見逃す。",
      "オ": "男性3合を60g、女性2合を40gと換算すると、いずれも評価に用いる基準を超える。設問は飲酒による危険が生じ得る上限の助言ではなく、計画上の集計区分を問う。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q28",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 28,
    "type": "multiple-choice",
    "category": "人口統計",
    "topicTags": [
      "人口統計"
    ],
    "difficulty": 3,
    "question": "従属人口指数はどれか。",
    "explanation": "従属人口指数は、年少人口と老年人口の合計を生産年齢人口で割って100を掛けます。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "4",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=16",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "老年人口 ÷ 総人口 × 100",
      "イ": "老年人口 ÷ 生産年齢人口 × 100",
      "ウ": "（年少人口＋老年人口） ÷ 総人口 × 100",
      "エ": "（年少人口＋老年人口） ÷ 生産年齢人口 × 100",
      "オ": "老年人口 ÷（年少人口＋生産年齢人口）× 100"
    },
    "answer": "エ",
    "choiceExplanations": {
      "ア": "老年人口を総人口で割った値は高齢化率である。高齢者が全住民の何％かを示し、年少者と高齢者の両方を生産年齢人口と対比する従属人口指数とは違う。",
      "イ": "老年人口を生産年齢人口で割ると老年人口指数になる。従属人口指数では、これに年少人口を分子として加える。",
      "ウ": "この式は総人口のうち年少者と高齢者が占める構成割合である。指数では、分子に含まない15～64歳の生産年齢人口だけを分母にする。",
      "エ": "従属人口は0～14歳の年少人口と65歳以上の老年人口を合わせた人数である。これを15～64歳の生産年齢人口で割り、100人当たりに換算する。",
      "オ": "老年人口だけを分子にして、分母に年少人口と生産年齢人口を入れている。従属人口指数では年少人口は高齢者と共に分子に置き、生産年齢人口を分母にする。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q29",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 29,
    "type": "multiple-choice",
    "category": "母子保健",
    "topicTags": [
      "母子保健"
    ],
    "difficulty": 3,
    "question": "子育て世代包括支援センターで正しいのはどれか。",
    "explanation": "妊娠期から子育て期まで支援が途切れないようにする点が、このセンターの役割です。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "4",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=17",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "要保護児童対策地域協議会を設置する。",
      "イ": "母子保健推進員の配置が定められている。",
      "ウ": "児童福祉法において設置が定められている。",
      "エ": "妊娠期から子育て期にわたるまでの切れ目のない支援を行う。",
      "オ": "市町村は子育て世代包括支援センターを設置しなければならない。"
    },
    "answer": "エ",
    "choiceExplanations": {
      "ア": "要保護児童対策地域協議会は、要保護児童などへの支援を関係機関で調整するために自治体が設ける仕組みである。子育て世代包括支援センターが設置する機関ではない。",
      "イ": "母子保健推進員は地域活動で連携することがあるが、同センターに一律に置く職員として定められてはいない。保健師等が相談や関係支援機関との調整を担う。",
      "ウ": "出題当時の子育て世代包括支援センターは、母子保健法上の母子健康包括支援センターに当たる。児童福祉法を設置根拠とする記述は出題当時の制度と異なる。",
      "エ": "妊娠届出や母子保健相談から出産後、子育て期まで支援が途切れないよう、相談を受け、必要に応じて医療や子育て支援を調整する。",
      "オ": "出題当時、母子保健法では市町村は母子健康包括支援センターを設置するよう努める位置づけだった。「設置しなければならない」という義務の規定とは異なる。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q30",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 30,
    "type": "multiple-choice",
    "category": "事業評価",
    "topicTags": [
      "事業評価"
    ],
    "difficulty": 3,
    "question": "特定保健指導の事業評価に用いる項目で正しいのはどれか。2つ選べ。",
    "explanation": "中断者数は事業の実施経過を、対象者の満足度は指導を受けた人の評価を捉える指標です。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "24",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=17",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "動機づけ支援の対象者数",
      "イ": "特定保健指導の中断者数",
      "ウ": "特定健康診査の未受診者数",
      "エ": "特定保健指導対象者の指導への満足度",
      "オ": "特定健康診査結果における要医療者の割合"
    },
    "answer": [
      "イ",
      "エ"
    ],
    "requiredSelections": 2,
    "choiceExplanations": {
      "ア": "動機づけ支援の対象者数は、健診結果などから支援の対象として選ばれた人数である。事業規模を見積もる資料だが、それだけで指導を実施し継続できたかは評価できない。",
      "イ": "中断者数を把握すると、支援開始後に途中でやめた人の規模が分かる。連絡方法や日程、支援内容など、事業を継続しやすくする改善の検討に使える。",
      "ウ": "特定健康診査の未受診者数は、まず健診事業が対象者に届いたかをみる指標である。健診後に行う特定保健指導そのものの実施過程をみる指標とは対象が異なる。",
      "エ": "参加者の満足度を聞けば、説明が理解しやすかったか、支援方法が生活に合ったかを知ることができる。サービスを受けた対象者からみた事業の質を評価できる。",
      "オ": "健診で要医療と判定された割合は、健診受診者の健康状態や受診勧奨の必要性を表す。特定保健指導を実施した対象者の反応や継続状況を直接示さない。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q31",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 31,
    "type": "multiple-choice",
    "category": "学校保健",
    "topicTags": [
      "学校保健"
    ],
    "difficulty": 3,
    "question": "学校保健安全法に基づく児童生徒の定期健康診断で正しいのはどれか。2つ選べ。",
    "explanation": "定期健康診断は教育活動として行い、その結果に応じて必要な事後措置を行います。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "15",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=17",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "学校行事に位置づく教育活動として行われる。",
      "イ": "毎学年5月末日までの間に実施する。",
      "ウ": "座高は小学校低学年で測定する。",
      "エ": "実施主体は教育委員会である。",
      "オ": "結果に基づき事後措置を行う。"
    },
    "answer": [
      "ア",
      "オ"
    ],
    "requiredSelections": 2,
    "choiceExplanations": {
      "ア": "定期健康診断は学校保健上の検査であり、学校行事では健康安全・体育的行事として位置づけられる。健康状態への理解や関心につなげる教育的な機会でもある。",
      "イ": "学校保健安全法施行規則では、原則として毎学年6月30日までに実施する。5月末日までという期限との違いを確認する。",
      "ウ": "座高の測定は出題当時の学校定期健康診断の項目から既に削除されている。身長や体重を計測することと、小学校低学年で座高を測ることは区別する。",
      "エ": "法令で児童生徒等に対する健康診断の実施を求められるのは学校である。教育委員会が学校を所管する場合があっても、本問で問う学校での実施主体とは異なる。",
      "オ": "学校は検査を実施して終わりではなく、結果に基づき必要な受診を勧めるなどの事後措置を行う。健康上の問題を見つけ、必要な対応につなぐまでが手続に含まれる。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q32",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 32,
    "type": "multiple-choice",
    "category": "学校保健",
    "topicTags": [
      "学校保健"
    ],
    "difficulty": 3,
    "question": "学校における保健教育で適切なのはどれか。2つ選べ。",
    "explanation": "学校の保健教育では生涯にわたる健康の力を育成します。養護教諭が保健指導で果たす役割も確認します。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "34",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=18",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "小学校の保健の授業は5年生から行う。",
      "イ": "教育基本法に指導内容が規定されている。",
      "ウ": "保健指導は養護教諭が中心となって行う。",
      "エ": "生涯にわたって健康に生きるための能力の育成を目標にする。",
      "オ": "養護教諭は1年以上勤務する場合に保健の授業を担当できる。"
    },
    "answer": [
      "ウ",
      "エ"
    ],
    "requiredSelections": 2,
    "choiceExplanations": {
      "ア": "小学校の体育科の保健領域では、3年生から健康な生活などを学ぶ。5年生から初めて保健を扱うという記述は、学年の範囲が異なる。",
      "イ": "教育基本法は教育の目的や基本理念を定める。学校段階や学年ごとの保健の指導内容は、学習指導要領などで具体化されている。",
      "ウ": "保健指導では、養護教諭が健康課題の把握や個別指導などに専門性を生かし、学級担任などと連携する。学校の保健指導の中心的な役割を担う。",
      "エ": "保健教育は、学んだ知識を学校生活だけでなく将来の生活でも使い、自ら健康上の課題を判断して行動できるようにすることを目標とする。",
      "オ": "養護教諭が専科などで保健の授業を担当する制度には、3年以上の勤務経験などの要件がある。1年以上勤務すれば担当できるという記述は年数が異なる。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q33",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 33,
    "type": "multiple-choice",
    "category": "産業保健",
    "topicTags": [
      "産業保健"
    ],
    "difficulty": 3,
    "question": "事業者が実施する一般健康診断の定期健康診断で正しいのはどれか。2つ選べ。",
    "explanation": "定期健康診断の記録の保存と、異常所見がある労働者に必要な就業上の措置を区別して確認します。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "34",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=18",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "基本検査項目に検便を含める。",
      "イ": "6か月以内ごとに1回実施する。",
      "ウ": "一般健康診断の結果は5年間保存する。",
      "エ": "異常所見のある場合は必要に応じて就業上の措置を講ずる。",
      "オ": "常時20人以上の労働者を使用する事業者は所管労働基準監督署長に結果を報告する。"
    },
    "answer": [
      "ウ",
      "エ"
    ],
    "requiredSelections": 2,
    "choiceExplanations": {
      "ア": "一般の定期健康診断では尿検査などを行うが、検便は法令上の基本検査項目に含まれない。特定の業務で別に検査をする場合と区別する。",
      "イ": "一般の定期健康診断は原則として1年以内ごとに1回実施する。特定業務従事者などに行う6か月ごとの健診と間隔を混同しない。",
      "ウ": "事業者は一般健康診断の結果に基づき、健康診断個人票を作成して5年間保存する。就業上の措置を検討し、経年の変化を確認する資料になる。",
      "エ": "異常所見がある労働者については、事業者が医師等の意見を聴き、必要に応じて労働時間の短縮や作業の転換などの措置を行う。検査だけで終わらせない。",
      "オ": "定期健診の結果を所轄労働基準監督署長へ報告する事業場の規模は、常時50人以上である。20人以上という人数の基準が異なる。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q34",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 34,
    "type": "multiple-choice",
    "category": "精神保健",
    "topicTags": [
      "精神保健"
    ],
    "difficulty": 3,
    "question": "平成29年（2017年）における精神疾患の患者に関する動向について適切なのはどれか。2つ選べ。",
    "explanation": "平成29年の資料を前提として、入院患者と外来患者の比較、入院患者に占める措置入院患者の割合を確認します。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "12",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=18",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "入院患者は外来患者より少ない。",
      "イ": "措置入院患者は、入院患者の0.6 % である。",
      "ウ": "精神病床における平均在院日数は300日以上である。",
      "エ": "平成20年（2008年）と比較して患者数は減少している。",
      "オ": "入院患者の5割以上がAlzheimer〈アルツハイマー〉病である。"
    },
    "answer": [
      "ア",
      "イ"
    ],
    "requiredSelections": 2,
    "choiceExplanations": {
      "ア": "平成29年の患者調査では、精神疾患のある患者は入院よりも外来で治療を継続している人が多い。統計上の患者数を比較するときは入院と外来の区分を確認する。",
      "イ": "措置入院は定められた要件に基づき都道府県知事などの権限で行う入院である。平成29年の入院形態別の集計では、精神科の入院患者に占める割合は約0.6％である。",
      "ウ": "平成29年の病院報告では精神病床の平均在院日数は267.7日で、300日を下回る。他の年次の長い平均在院日数をこの年に当てはめない。",
      "エ": "患者数全体は外来患者の増加などにより、平成20年から平成29年にかけて増加した。入院患者だけが減る傾向と、外来を含めた総患者数は別である。",
      "オ": "精神科の入院患者には統合失調症や気分障害など、さまざまな傷病が含まれる。平成29年の疾患別の分布で、アルツハイマー病が入院の半数以上を占めるわけではない。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q35",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 35,
    "type": "multiple-choice",
    "category": "疫学",
    "topicTags": [
      "疫学"
    ],
    "difficulty": 3,
    "question": "計算するときに人年法を用いるのはどれか。2つ選べ。",
    "explanation": "追跡期間が参加者ごとに異なるときは、人年を分母として死亡率や罹患率を算出します。罹患率同士の比にもこの計算が関係します。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "15",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=19",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "死亡率",
      "イ": "有病率",
      "ウ": "被患率",
      "エ": "有訴率",
      "オ": "罹患率比"
    },
    "answer": [
      "ア",
      "オ"
    ],
    "requiredSelections": 2,
    "choiceExplanations": {
      "ア": "死亡数を、各対象者の観察期間を合計した人年で割れば、単位時間当たりの死亡の発生を表せる。追跡期間が人によって異なる場合にも率を計算できる。",
      "イ": "有病率は、ある時点に疾病を持つ人数を同じ時点の対象人口で割る。現に病気を持つ人の割合なので、各人の観察時間を加算した人年を分母にしない。",
      "ウ": "被患率は学校保健統計などで、調査対象者に占める疾病・異常のある者の割合を把握するために用いられる。このような調査時の割合では、人年を分母にしない。",
      "エ": "有訴率は自覚症状があると答えた人の割合であり、たとえば人口1,000人当たりに換算して表す。追跡時間当たりに何人が発症したかを測る指標ではない。",
      "オ": "曝露群と非曝露群で、新規発症数をそれぞれの人年で割って罹患率を求める。その二つの率を割れば、観察時間の違いを考慮した罹患率比になる。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q36",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 36,
    "type": "multiple-choice",
    "category": "保健行動",
    "topicTags": [
      "保健行動"
    ],
    "difficulty": 3,
    "question": "次の文を読み36～38の問いに答えよ。\nAさん（45歳、男性、営業職）。妻（44歳）と長男（高校生）の3人家族。事業所の定期健康診断の結果、BMI 30、血圧値145/88 mmHg で、医師から体重減少と塩分制限を指導された。Aさんは保健師の指導を受けた時「帰宅が遅いので夕食の時間は遅くなり、お腹が空いているので早食いになる。昼食は職場の食堂で食べているが定食よりもラーメン大盛りが多い。まだ若いので少しくらい血圧が高くても大丈夫。しかし、妻からは『あなたの体重が増えてきたので心配。一緒に痩せよう』と言われている」と語った。\n\nAさんの話した内容からプリシード・プロシードモデルで確認できるのはどれか。",
    "explanation": "行動を支える周囲の反応や支援は、プリシード・プロシードモデルの強化要因として捉えます。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "2",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=20",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "遺伝",
      "イ": "強化要因",
      "ウ": "実現要因",
      "エ": "前提要因"
    },
    "answer": "イ",
    "choiceExplanations": {
      "ア": "家族の病歴や遺伝的な特徴は示されていない。妻の発言が示すのは、本人の行動に影響する家族からの支援である。",
      "イ": "妻が心配を伝え、一緒に取り組もうと声をかけている。このような周囲の反応や協力は、減量行動を後押しする強化要因に当たる。",
      "ウ": "実現要因は、行動に必要な技能や利用できるサービスなどである。例えば、職場の食堂に減塩の献立があり、本人が選べると分かれば実現要因を評価できる。",
      "エ": "前提要因は本人の知識や信念など、行動に先立つ動機づけに関わる。血圧を軽くみる発言は本人の認識を示す一方、この設問の公式正答は妻からの支援に着目している。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q37",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 37,
    "type": "multiple-choice",
    "category": "健康相談",
    "topicTags": [
      "健康相談"
    ],
    "difficulty": 3,
    "question": "次の文を読み36～38の問いに答えよ。\nAさん（45歳、男性、営業職）。妻（44歳）と長男（高校生）の3人家族。事業所の定期健康診断の結果、BMI 30、血圧値145/88 mmHg で、医師から体重減少と塩分制限を指導された。Aさんは保健師の指導を受けた時「帰宅が遅いので夕食の時間は遅くなり、お腹が空いているので早食いになる。昼食は職場の食堂で食べているが定食よりもラーメン大盛りが多い。まだ若いので少しくらい血圧が高くても大丈夫。しかし、妻からは『あなたの体重が増えてきたので心配。一緒に痩せよう』と言われている」と語った。\n\n事業所の保健師はAさんに2回目の面接を行った。自分の健康をどう思っているのかを尋ねると「太っている自覚がある。スポーツジムに入会したことがあるが3日しか通わずにやめてしまった。妻も心配しているので、ラーメンは大盛りから並にした」という答えが返ってきた。\nAさんの自己効力感を高めるための支援はどれか。",
    "explanation": "本人が既に変えた行動を具体的に認め、自分で取り組みを続けられるように支えます。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "4",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=20",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "昼食は定食にするよう指導する。",
      "イ": "今後起こりうる病気について説明する。",
      "ウ": "スポーツジムを3日でやめた理由を聞く。",
      "エ": "ラーメンを大盛りから並にしたことを支持する。"
    },
    "answer": "エ",
    "choiceExplanations": {
      "ア": "昼食を定食にする指導は新しい行動を提案するものである。自己効力感を高めるには、まず本人が既に実行できた変化を自分の力として認識できるようにする。",
      "イ": "病気の可能性の説明は、変化が必要だと思う動機にはなり得る。しかし、本人が自分にも実行できると感じる根拠としては、実際にできた行動を確認する方が直接的である。",
      "ウ": "ジムをやめた理由を確認すると障壁を把握できるが、それだけでは本人ができるという自信を支えにくい。今回は既に続けられた食行動の変化を認めて伝える。",
      "エ": "量を大盛りから並にできたことは本人自身の達成経験である。具体的に認めることで、次の小さな目標も自分で実行できそうだという自己効力感を支える。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q38",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 38,
    "type": "multiple-choice",
    "category": "健康相談",
    "topicTags": [
      "健康相談"
    ],
    "difficulty": 3,
    "question": "次の文を読み36～38の問いに答えよ。\nAさん（45歳、男性、営業職）。妻（44歳）と長男（高校生）の3人家族。事業所の定期健康診断の結果、BMI 30、血圧値145/88 mmHg で、医師から体重減少と塩分制限を指導された。Aさんは保健師の指導を受けた時「帰宅が遅いので夕食の時間は遅くなり、お腹が空いているので早食いになる。昼食は職場の食堂で食べているが定食よりもラーメン大盛りが多い。まだ若いので少しくらい血圧が高くても大丈夫。しかし、妻からは『あなたの体重が増えてきたので心配。一緒に痩せよう』と言われている」と語った。\n\n3か月後、事業所の保健師は3回目の面接を行った。Aさんは「通勤手段を自転車に替え、土日も1時間のウォーキングを行い体重が3kg 減少した。体調も良い」と嬉しそうに語った。しかし、血圧値は改善しなかったため、保健師はAさんの食事内容を確認しながら、血圧値と体重、減塩食との関係を具体的に説明した。\nAさんが血圧を下げる更なる生活改善に取り組むためのコーチングの手法を用いた保健師の声かけはどれか。",
    "explanation": "本人に生活を振り返ってもらい、面接を踏まえて実行できる行動を自分で考えられるようにします。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "4",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=20",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "「運動強度を上げてみましょう」",
      "イ": "「家族と一緒に減塩食を食べましょう」",
      "ウ": "「塩分摂取量を1日7g 以下にしましょう」",
      "エ": "「面接を踏まえて何ができると思いますか」"
    },
    "answer": "エ",
    "choiceExplanations": {
      "ア": "運動強度を上げるように勧めると、保健師が次の手段を先に指定することになる。コーチングでは本人が面接で得た情報を使い、実施できる手段を自分で選ぶ。",
      "イ": "家族と減塩食を食べる方法は一案だが、本人にとってのやりやすさを尋ねず具体策を与えている。本人がどのような工夫を実行できるかを引き出す問いの方が合う。",
      "ウ": "塩分量の数値を指示する対応は、達成すべき基準を専門職が提示する方法である。本問は、本人が生活に取り入れられる対策を考えることを促す声かけを問う。",
      "エ": "何ができると思うかを開かれた形で尋ねると、本人が自分の生活と照らし合わせて、次に実行できる方法を言葉にできる。答えを引き出すコーチングの手法である。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q39",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 39,
    "type": "multiple-choice",
    "category": "高齢者保健",
    "topicTags": [
      "高齢者保健"
    ],
    "difficulty": 3,
    "question": "次の文を読み39～41の問いに答えよ。\nAさん（80歳、男性）。1人暮らし。自宅で転倒し、腰椎圧迫骨折の治療のために1か月間入院し、自宅に退院した。退院後は整形外科に定期的に通院している。要介護認定を申請し要支援1と認定されたが、介護保険サービスは利用していない。自宅は団地で4階建ての3階に居住しておりエレベーターはない。Aさんの退院から1か月後、団地の担当民生委員からAさんの状態について、地域包括支援センターの保健師に相談があった。入院前、Aさんは団地の集会所で行われている高齢者サロンによく参加していたが、退院後は来ることが少なくなったという。高齢者サロンの参加者に聞くと「Aさんが、病院には通っているがサロンに行くのは億劫だ、と言っていた」とのことであった。\n\n保健師はAさんの状況を把握するため、民生委員と一緒に家庭訪問を行うことにした。\n家庭訪問時に収集する情報として優先度が高いのはどれか。",
    "explanation": "自宅での生活がどの程度続けられているかを把握するため、日常生活動作を優先して確認します。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "5",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=22",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "生活史",
      "イ": "家族関係",
      "ウ": "経済状況",
      "エ": "通院頻度",
      "オ": "日常生活動作〈ADL〉"
    },
    "answer": "オ",
    "choiceExplanations": {
      "ア": "生活史は本人の価値観や長期的な支援を考えるときに役立つ。退院後にサロンへ来なくなった直近の変化を理解するには、まず現在の移動などの生活動作を確認する。",
      "イ": "家族の関与の有無は支援体制の検討に役立つが、現在の困難を直接示す情報ではない。骨折後に一人で階段を使って暮らせているかなど、生活動作を優先して見る。",
      "ウ": "経済状況は利用できるサービスを検討する段階で必要になることがある。今回の訪問は退院後の外出減少の背景を知る目的があり、移動や身の回りの動作の確認を先に行う。",
      "エ": "通院していることは既に把握されている。通院頻度を聞くだけでは、昇降時にどの程度介助を要するか、疲れで外出が減っているかを判断できない。",
      "オ": "骨折後のADLを確認すると、室内移動や階段の昇り降りなど、どこに困難がありサロンへの参加を妨げているかを把握できる。初回の家庭訪問で直接観察もできる。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q40",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 40,
    "type": "multiple-choice",
    "category": "介護予防",
    "topicTags": [
      "介護予防"
    ],
    "difficulty": 3,
    "question": "次の文を読み39～41の問いに答えよ。\nAさん（80歳、男性）。1人暮らし。自宅で転倒し、腰椎圧迫骨折の治療のために1か月間入院し、自宅に退院した。退院後は整形外科に定期的に通院している。要介護認定を申請し要支援1と認定されたが、介護保険サービスは利用していない。自宅は団地で4階建ての3階に居住しておりエレベーターはない。Aさんの退院から1か月後、団地の担当民生委員からAさんの状態について、地域包括支援センターの保健師に相談があった。入院前、Aさんは団地の集会所で行われている高齢者サロンによく参加していたが、退院後は来ることが少なくなったという。高齢者サロンの参加者に聞くと「Aさんが、病院には通っているがサロンに行くのは億劫だ、と言っていた」とのことであった。\n\nAさんは「退院してから家では普通に過ごしているが、外に出ると疲れがたまる。買い物には行くが、荷物を持って階段を昇るのがつらい」と話した。\n保健師がAさんに利用を提案するサービスで適切なのはどれか。",
    "explanation": "生活上の困りごとを整理し、必要な支援につなげる介護予防ケアマネジメントが適しています。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "1",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=22",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "介護予防ケアマネジメント",
      "イ": "介護予防居宅療養管理指導",
      "ウ": "通所リハビリテーション",
      "エ": "地域密着型通所介護"
    },
    "answer": "ア",
    "choiceExplanations": {
      "ア": "生活状況と本人の希望を確認して目標を立て、介護予防のサービスにつなぐ介護予防ケアマネジメントが適する。買い物はできても階段昇降に困難があるという課題を計画に反映できる。",
      "イ": "介護予防居宅療養管理指導は、通院が困難な要支援者に医師などが療養生活上の管理や指導を行う。Aさんは通院を続けており、主な相談内容は日常の活動と移動の困難である。",
      "ウ": "通所リハビリテーションはリハビリを提供する具体的なサービスである。要支援のAさんではまず本人に合う介護予防の目標と支援計画を検討し、必要なサービスを選ぶ。",
      "エ": "地域密着型通所介護は主に要介護者が日中の介護などを受けるサービスである。要支援1のAさんにはまず、介護予防のサービスを選ぶためのアセスメントと計画が合う。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q41",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 41,
    "type": "multiple-choice",
    "category": "介護予防",
    "topicTags": [
      "介護予防"
    ],
    "difficulty": 3,
    "question": "次の文を読み39～41の問いに答えよ。\nAさん（80歳、男性）。1人暮らし。自宅で転倒し、腰椎圧迫骨折の治療のために1か月間入院し、自宅に退院した。退院後は整形外科に定期的に通院している。要介護認定を申請し要支援1と認定されたが、介護保険サービスは利用していない。自宅は団地で4階建ての3階に居住しておりエレベーターはない。Aさんの退院から1か月後、団地の担当民生委員からAさんの状態について、地域包括支援センターの保健師に相談があった。入院前、Aさんは団地の集会所で行われている高齢者サロンによく参加していたが、退院後は来ることが少なくなったという。高齢者サロンの参加者に聞くと「Aさんが、病院には通っているがサロンに行くのは億劫だ、と言っていた」とのことであった。\n\n保健師は団地の民生委員から「団地の高齢者は、Aさん以外にも転倒をきっかけに、階段昇降が困難になる高齢者が多い」との相談を受け、集会所で行われている高齢者サロンの場で転倒予防の取り組みを行うこととした。\nこの取り組みに活用できる事業で適切なのはどれか。",
    "explanation": "サロンの参加者を対象とする転倒予防には、地域の場に専門的支援を届ける地域リハビリテーション活動支援事業が対応します。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "4",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=22",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "地域生活支援事業",
      "イ": "日常生活自立支援事業",
      "ウ": "在宅医療・介護連携推進事業",
      "エ": "地域リハビリテーション活動支援事業"
    },
    "answer": "エ",
    "choiceExplanations": {
      "ア": "地域生活支援事業は障害者などの地域生活を支える施策で、移動や意思疎通などの支援を含む。団地の高齢者全体を対象とする転倒予防には、介護予防の枠組みが適している。",
      "イ": "日常生活自立支援事業は、判断能力が十分でない人が福祉サービスを利用したり日常の金銭管理をしたりする際の援助である。運動機能を維持する集団活動とは目的が異なる。",
      "ウ": "在宅医療・介護連携推進事業は、在宅支援を提供する医療・介護の関係者が連携できる体制を整える事業である。サロンで転倒予防の活動を進めるための専門職支援とは区分が違う。",
      "エ": "地域リハビリテーション活動支援事業では、リハビリテーション専門職が通いの場などの取組を支援できる。団地のサロンで行う転倒予防に、運動や住環境の知識を生かせる。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q43",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 43,
    "type": "multiple-choice",
    "category": "障害児支援",
    "topicTags": [
      "障害児支援"
    ],
    "difficulty": 3,
    "question": "次の文を読み42～44の問いに答えよ。\nAちゃん（2歳、男児）。出生体重2,800 g。先天性疾患により出生直後から呼吸管理、経管栄養が必要であったが、成長とともに状態が安定し、2週後に退院することとなった。現在、呼吸状態は問題ないが、経管栄養は今後も継続して行うため、両親は必要な手技を習得中である。発語は1、2語あり、最近自立歩行を始めたところである。\n家族は両親と兄（5歳）である。両親は共働きで、母親は自宅近くでパートタイムの仕事をしており、兄は市の保育所に通っている。退院にあたり、今後の生活について母親から市の障害福祉課に相談があり、担当保健師が家庭訪問を行った。\n\n母親は「兄が保育所で毎日とても楽しく過ごしているので、A にも同じように他の子どもたちと一緒にいろいろな経験をさせたいと思っています。A を保育所に入所させることはできるでしょうか」と話した。\nこの母親の思いを支援する上で基盤となる概念として適切なのはどれか。",
    "explanation": "他の子どもと同じ場で経験できるよう、必要な支援や環境を整える考え方がインクルージョンです。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "4",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=24",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "コミュニティオーガニゼーション",
      "イ": "ピアエデュケーション",
      "ウ": "グローバリゼーション",
      "エ": "インクルージョン"
    },
    "answer": "エ",
    "choiceExplanations": {
      "ア": "コミュニティオーガニゼーションは、地域の人や組織が協力して課題に取り組む体制を作る考え方である。この母親の希望の中心は、医療的ケアがあっても他児と同じ場に参加することにある。",
      "イ": "ピアエデュケーションは同じ年代や経験を持つ仲間が互いに学びを支える方法を指す。本問は仲間が教育する手法よりも、参加できる場を保障する考え方を問う。",
      "ウ": "グローバリゼーションは社会や経済などのつながりが国境を越えて広がることを指す。地域の保育所で子どもの医療的ケアに配慮し、共に生活する機会を保障する考え方とは異なる。",
      "エ": "インクルージョンは、障害や医療的ケアの有無にかかわらず、必要な支援を受けながら同じ社会の場に参加できるようにすることを指す。母親が望む保育所での経験に合う。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q44",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 44,
    "type": "multiple-choice",
    "category": "障害児支援",
    "topicTags": [
      "障害児支援"
    ],
    "difficulty": 3,
    "question": "次の文を読み42～44の問いに答えよ。\nAちゃん（2歳、男児）。出生体重2,800 g。先天性疾患により出生直後から呼吸管理、経管栄養が必要であったが、成長とともに状態が安定し、2週後に退院することとなった。現在、呼吸状態は問題ないが、経管栄養は今後も継続して行うため、両親は必要な手技を習得中である。発語は1、2語あり、最近自立歩行を始めたところである。\n家族は両親と兄（5歳）である。両親は共働きで、母親は自宅近くでパートタイムの仕事をしており、兄は市の保育所に通っている。退院にあたり、今後の生活について母親から市の障害福祉課に相談があり、担当保健師が家庭訪問を行った。\n\n保育所への入所を希望している母親に対する保健師の説明で適切なのはどれか。",
    "explanation": "保育所での経管栄養を含め、必要な医療的ケアを担う看護師の配置を市で検討します。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "1",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=24",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "「経管栄養を行う看護師の配置を市で検討します」",
      "イ": "「身体障害者手帳を取得していることが必要です」",
      "ウ": "「保護者が保育所に付き添うことが必要です」",
      "エ": "「障害児福祉施設の通所が適しています」"
    },
    "answer": "ア",
    "choiceExplanations": {
      "ア": "経管栄養を続ける必要があるため、保育中のケアを安全に担える看護師の配置を市が検討する。希望する保育の場を前提に、必要な受入体制を調整する説明である。",
      "イ": "身体障害者手帳の取得は、経管栄養の必要性の判断や保育所の利用と一律には結び付かない。児のケア内容に応じ、受入れに必要な人員や手順を検討する。",
      "ウ": "保護者が常時付き添うことを一律の条件とすると、保育を利用して子どもが集団で経験することや保護者の就労が難しくなる。市と施設で必要なケアを提供できる体制を先に考える。",
      "エ": "障害児の通所施設も支援の選択肢になり得るが、母親は他の園児と過ごせる保育所を希望している。希望を置き換える前に、保育所で医療的ケアを行えるかを検討する。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q45",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 45,
    "type": "multiple-choice",
    "category": "産業保健",
    "topicTags": [
      "産業保健"
    ],
    "difficulty": 3,
    "question": "次の文を読み45～47の問いに答えよ。\n建設業のA 社は、毎年ストレスチェックを従業員に実施している。会社全体の健康リスクの評価において、多くの従業員が高ストレスに該当した。A 社の保健師が部門ごとに分析したところ、設計部は他の部署より高ストレスの該当者の割合が高かった。\n\n高ストレスの該当者への保健師の対応で適切なのはどれか。",
    "explanation": "高ストレス該当者が医師による面接を利用できるよう、案内を本人に届けます。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "1",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=26",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "医師との面接の案内を送付する。",
      "イ": "職務上の配慮を人事部に提案する。",
      "ウ": "該当者を集めてセルフケア研修を開催する。",
      "エ": "管理者に、該当者が記入したストレスチェック票を渡す。"
    },
    "answer": "ア",
    "choiceExplanations": {
      "ア": "高ストレスと分かった本人に、医師による面接指導の申出方法を知らせる。本人が希望に応じて申出を行い、医師が状態や就業上の配慮の必要性を判断する手順である。",
      "イ": "就業上の措置は、本人の申出による医師の面接指導と、その意見などを踏まえて検討する。保健師が個人の結果だけから先に人事部へ提案するのは適切な順序ではない。",
      "ウ": "セルフケア教育は一般の従業員にも役立つが、高ストレス者だけを集めると本人の結果が周囲に分かるおそれがある。まず個別に医師面接への案内を行う。",
      "エ": "ストレスチェックの個人結果は本人に通知される。本人の同意なく管理者に記入票を渡すと、健康情報の取扱いの原則に反する。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q46",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 46,
    "type": "multiple-choice",
    "category": "産業保健",
    "topicTags": [
      "産業保健"
    ],
    "difficulty": 3,
    "question": "次の文を読み45～47の問いに答えよ。\n建設業のA 社は、毎年ストレスチェックを従業員に実施している。会社全体の健康リスクの評価において、多くの従業員が高ストレスに該当した。A 社の保健師が部門ごとに分析したところ、設計部は他の部署より高ストレスの該当者の割合が高かった。\n\n設計部のストレスチェックの集団分析を行った結果、同僚からの支援が少ないことが分かった。\n保健師として、設計部に関して優先的に取り組むのはどれか。",
    "explanation": "集団分析で課題が見つかった部署について、対策を決める前に管理者から職場の状況を聞き取ります。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "3",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=26",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "人事課長に結果を報告する。",
      "イ": "産業医による職場巡視を行う。",
      "ウ": "設計部管理者から職場の状況について情報収集をする。",
      "エ": "高ストレスの該当者から職場環境改善の要望を募る。",
      "オ": "職場内の人間関係に関するアンケート調査を従業員に実施する。"
    },
    "answer": "ウ",
    "choiceExplanations": {
      "ア": "人事に集団分析の結果を伝えることは後の改善に必要な場合があるが、数字の報告だけでは同僚の支援が少ない理由が分からない。まず現場の状況を把握する。",
      "イ": "産業医の職場巡視は作業や職場環境の把握に役立つが、今回の課題は設計部での業務分担や同僚の支援である。現場管理者が知る日常の業務の進め方を先に確認する。",
      "ウ": "設計部の管理者から、繁忙、担当の偏り、チーム内で助けを求める経路などを聞けば、集団分析の結果の背景を確かめられる。職場に合う改善策を考えるための情報になる。",
      "エ": "高ストレスの個人だけに要望を募ると、結果が知られたと受け止められやすく、部署全体の問題が一部の人の問題になる。まず集団の職場環境を把握する。",
      "オ": "従業員への追加調査は詳細な情報を得る手段だが、まだ管理者に業務実態を確認していない段階では負担が大きい。既存の集団結果をもとに現場から情報を得ることを優先する。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q47",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 47,
    "type": "multiple-choice",
    "category": "産業保健",
    "topicTags": [
      "産業保健"
    ],
    "difficulty": 3,
    "question": "次の文を読み45～47の問いに答えよ。\n建設業のA 社は、毎年ストレスチェックを従業員に実施している。会社全体の健康リスクの評価において、多くの従業員が高ストレスに該当した。A 社の保健師が部門ごとに分析したところ、設計部は他の部署より高ストレスの該当者の割合が高かった。\n\n保健師は、A 社全体の集団分析結果を利用して、管理監督者が職場環境改善に積極的に関与する必要があると考えた。\n高ストレスの該当者が多いことへの保健師の取り組みとして最も効果的なのはどれか。",
    "explanation": "管理監督者が職場環境を改善するために必要な知識や進め方を身に付けられるよう、研修を行います。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "3",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=26",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "健康相談日を増やす。",
      "イ": "職場巡視の回数を増やす。",
      "ウ": "管理監督者への研修を実施する。",
      "エ": "産業保健総合支援センターへ連絡する。",
      "オ": "心の相談窓口の案内ポスターを掲示する。"
    },
    "answer": "ウ",
    "choiceExplanations": {
      "ア": "健康相談日の追加は、個人が不調について相談する機会を増やす。管理監督者に職場の業務分担やコミュニケーションを改善してもらう働きかけとは異なる。",
      "イ": "職場巡視を増やすと状態を把握しやすくなるが、観察の回数を増やすだけでは管理監督者による業務の見直しや部下への支援は進まない。",
      "ウ": "管理監督者が集団分析の読み方と職場改善の手順を学ぶと、部下の支援体制や作業配分を自分たちで調整できる。管理監督者の積極的な関与という設問の目的に直接つながる。",
      "エ": "産業保健総合支援センターは研修や助言の資源として使えるが、連絡するだけでは社内の管理監督者の行動は変わらない。まず改善を担う人に学習の機会を提供する。",
      "オ": "相談窓口を周知すると本人が助けを求めやすくなる。一方、設計部などでストレスの要因を減らすためには、部下を支援し職場を改善する管理監督者への働きかけが必要である。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q48",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 48,
    "type": "multiple-choice",
    "category": "感染症対策",
    "topicTags": [
      "感染症対策"
    ],
    "difficulty": 3,
    "question": "次の文を読み48～50の問いに答えよ。\nAさん（81歳、女性）。認知症と診断され、症状緩和のための服薬調整を目的として、B病院認知症治療病棟に入院した。入院前から軽い咳嗽はあったが、喘息の既往歴によるものとされていた。入院後2週、39 ℃台の発熱があり、胸部エックス線写真で肺炎像を認めたので、誤嚥性肺炎の診断のもとに抗菌薬の投与を行った。しかし、解熱しないため、C病院に転院し、喀痰塗抹菌検査陰性、結核菌PCR 陽性となり、肺結核と診断されC病院の結核病棟で治療が開始された。診断した医師から保健所に結核発生の届出があった。B病院認知症治療病棟では、4人部屋に入院しており、Aさんの近所に住む長女は2日に1回は面会に来ていた。感染症の予防及び感染症の患者に対する医療に関する法律〈感染症法〉第17 条に基づき早期発見のために長女に初回面接を行うことにした。\n\n自宅でのAさんの結核初期症状で長女への初回面接で確認すべき事項はどれか。",
    "explanation": "結核と診断される前の家庭での症状を把握するため、咳の状態がどう変化したかを確認します。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "4",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=28",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "体温の変化",
      "イ": "体重減少の有無",
      "ウ": "倦怠感の訴えの有無",
      "エ": "咳嗽の状態変化の有無"
    },
    "answer": "エ",
    "choiceExplanations": {
      "ア": "発熱は結核でもみられるが、他の感染症でも起こる全身症状である。入院前に咳があったという情報から、呼吸器症状の変化と時期を先に確かめる。",
      "イ": "体重の減少は結核が進行するとみられる場合があるが、食事摂取など他の要因でも起きる。本例では、既に認められた咳の経過が感染し得た時期の検討に直接役立つ。",
      "ウ": "倦怠感は原因がさまざまで、認知症の本人からの訴えを家族が把握しにくい場合もある。家族が観察しやすく、入院前からあった咳の変化を確認する。",
      "エ": "入院前の咳は喘息とされていたため、長引いたか、程度や性質が変わったのはいつかを尋ねる。肺結核による呼吸器症状の始まりと、接触者の調査範囲を検討する手掛かりになる。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q49",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 49,
    "type": "multiple-choice",
    "category": "感染症対策",
    "topicTags": [
      "感染症対策"
    ],
    "difficulty": 3,
    "question": "次の文を読み48～50の問いに答えよ。\nAさん（81歳、女性）。認知症と診断され、症状緩和のための服薬調整を目的として、B病院認知症治療病棟に入院した。入院前から軽い咳嗽はあったが、喘息の既往歴によるものとされていた。入院後2週、39 ℃台の発熱があり、胸部エックス線写真で肺炎像を認めたので、誤嚥性肺炎の診断のもとに抗菌薬の投与を行った。しかし、解熱しないため、C病院に転院し、喀痰塗抹菌検査陰性、結核菌PCR 陽性となり、肺結核と診断されC病院の結核病棟で治療が開始された。診断した医師から保健所に結核発生の届出があった。B病院認知症治療病棟では、4人部屋に入院しており、Aさんの近所に住む長女は2日に1回は面会に来ていた。感染症の予防及び感染症の患者に対する医療に関する法律〈感染症法〉第17 条に基づき早期発見のために長女に初回面接を行うことにした。\n\nその後、喀痰塗抹菌検査は3回連続で陰性、胸部エックス線写真上も空洞はなかったが培養検査結果は陽性だった。\nAさんの感染性の評価に基づいて行う接触者健康診断の対象者で適切なのはどれか。",
    "explanation": "接触者健診の範囲は感染性と接触者側の発病しやすさを踏まえて決めます。設定された事例では免疫力が低下した接触者を対象にします。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "3",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=28",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "接触者全員",
      "イ": "C病院の結核病棟の患者",
      "ウ": "接触者で免疫力が低下している人",
      "エ": "B病院認知症治療病棟の全ての患者と職員"
    },
    "answer": "ウ",
    "choiceExplanations": {
      "ア": "培養は陽性でも塗抹陰性で空洞がないという情報から、感染性の強さを考慮して接触者を選ぶ。接触状況にかかわらず全員を一律に健診する場面ではない。",
      "イ": "C病院の結核病棟に入院したことだけでは、他患者がAさんと密接に接触したことを意味しない。各人の実際の接触状況や発病リスクを評価する必要がある。",
      "ウ": "免疫力が低下している接触者は、感染した場合に発病する危険が高い。感染源の感染性が高くない場合でも、こうした個別のリスクがある人を優先して健診対象とする。",
      "エ": "同じ病棟にいた患者・職員の全員について接触の程度が同じではない。同室だったか、接触時間が長いか、発病リスクが高いかなどをもとに優先度を決める。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q50",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 50,
    "type": "multiple-choice",
    "category": "感染症対策",
    "topicTags": [
      "感染症対策"
    ],
    "difficulty": 3,
    "question": "次の文を読み48～50の問いに答えよ。\nAさん（81歳、女性）。認知症と診断され、症状緩和のための服薬調整を目的として、B病院認知症治療病棟に入院した。入院前から軽い咳嗽はあったが、喘息の既往歴によるものとされていた。入院後2週、39 ℃台の発熱があり、胸部エックス線写真で肺炎像を認めたので、誤嚥性肺炎の診断のもとに抗菌薬の投与を行った。しかし、解熱しないため、C病院に転院し、喀痰塗抹菌検査陰性、結核菌PCR 陽性となり、肺結核と診断されC病院の結核病棟で治療が開始された。診断した医師から保健所に結核発生の届出があった。B病院認知症治療病棟では、4人部屋に入院しており、Aさんの近所に住む長女は2日に1回は面会に来ていた。感染症の予防及び感染症の患者に対する医療に関する法律〈感染症法〉第17 条に基づき早期発見のために長女に初回面接を行うことにした。\n\nAさんは、低感染性の結核であると診断され、接触者健康診断を実施することになった。\n最優先に接触者健康診断を行うことが望ましい接触者はどれか。",
    "explanation": "曝露を受けた状況と接触者の健康状態を考慮して優先順位を付けます。この事例では同室の入院患者を優先します。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "2",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=28",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "長女",
      "イ": "B病院で同室者であった入院患者",
      "ウ": "B病院認知症治療病棟に配膳車を運ぶ栄養課職員",
      "エ": "Aさんの自宅へ週1回生活援助に訪れていた訪問介護員"
    },
    "answer": "イ",
    "choiceExplanations": {
      "ア": "長女は2日に1回面会しており、接触者として状況を調べる意義がある。ただし継続して同じ室内に滞在していた入院患者の方が、共有した時間が長い。",
      "イ": "B病院の同室患者は、Aさんと閉鎖された病室内で長時間過ごしている。感染性が低くても、他の候補より接触時間が長いことから最優先になる。",
      "ウ": "配膳車を運ぶ職員は病棟に出入りするが、Aさんと同じ病室で継続して過ごしたとは示されていない。勤務場所が近いだけで同室患者より優先とはならない。",
      "エ": "訪問介護員は週1回自宅で接触しており、時間や換気などを確認する必要はある。頻度と滞在時間を比較すると、同室の入院患者を先に検討する。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q51",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 51,
    "type": "multiple-choice",
    "category": "疫学",
    "topicTags": [
      "疫学"
    ],
    "difficulty": 3,
    "question": "次の文を読み51～53の問いに答えよ。\n肥満の既往の有無と大腸癌との関連を検証するための疫学研究を行うこととした。A病院において大腸癌と診断された患者100人を登録した。また、同院で人間ドックを受検し大腸癌が無いことを確認できた100人を選定し登録することとした。次に、これらの対象者の肥満の既往を確認することとした。\n\nこの研究デザインはどれか。",
    "explanation": "疾患のある群と疾患のない群を設け、過去の曝露歴を比較する症例対照研究です。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "3",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=30",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "介入研究",
      "イ": "横断研究",
      "ウ": "症例対照研究",
      "エ": "生態学的研究",
      "オ": "コホート研究"
    },
    "answer": "ウ",
    "choiceExplanations": {
      "ア": "介入研究では研究者が介入の内容を割り付け、後の結果を比較する。本例では対象者の肥満歴を調べるだけで、食事や体重に関する介入は行っていない。",
      "イ": "横断研究はある時点の集団で、曝露と疾病の有無を同時に測る。本例では大腸癌の症例と対照を先に選び、過去の曝露である肥満歴を後から調べる。",
      "ウ": "大腸癌の有無で症例群と対照群を選び、過去の肥満歴を比較する。結果を基準に対象者を選んで曝露をさかのぼる症例対照研究である。",
      "エ": "生態学的研究では地域や集団を分析単位にして、肥満率と大腸癌罹患率などを比較する。本研究の観察単位は地域ではなく、登録した一人一人である。",
      "オ": "コホート研究では通常、肥満歴などの曝露で群を分け、各群における疾病発生を比較する。本例は選定の出発点が大腸癌という結果の有無である。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q52",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 52,
    "type": "multiple-choice",
    "category": "疫学",
    "topicTags": [
      "疫学"
    ],
    "difficulty": 3,
    "question": "次の文を読み51～53の問いに答えよ。\n肥満の既往の有無と大腸癌との関連を検証するための疫学研究を行うこととした。A病院において大腸癌と診断された患者100人を登録した。また、同院で人間ドックを受検し大腸癌が無いことを確認できた100人を選定し登録することとした。次に、これらの対象者の肥満の既往を確認することとした。\n\n大腸癌の発症には性別や年齢の影響が知られている。そのためこれらの要因を調整する必要があると考えた。登録された大腸癌患者1人に対して性別および年齢を対応させた人間ドック受検者1人を選定することとした。\nこの方法はどれか。",
    "explanation": "性別と年齢が対応する患者と対照を組み合わせる方法がマッチングです。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "4",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=30",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "層化",
      "イ": "標準化",
      "ウ": "無作為化",
      "エ": "マッチング",
      "オ": "多変量解析"
    },
    "answer": "エ",
    "choiceExplanations": {
      "ア": "層化は、例えば同じ性別・年齢帯の人だけの層を作り、その中で曝露と疾患の関連を推定する解析法である。症例に対応する対照を一人ずつ選ぶ手続とは違う。",
      "イ": "標準化は年齢などの構成が異なる集団を比べるため、共通の基準人口などで率を調整する方法である。対照者を個別に組み合わせる本例の方法には当たらない。",
      "ウ": "無作為化は偶然の仕組みを使って参加者を群に割り付ける方法である。設問では性別・年齢を条件として意図的に対応する対照を選んでいる。",
      "エ": "症例と同じ性別・年齢の対照者を一人ずつ選んで組にする方法が個別マッチングである。事前に両群の交絡要因の分布がそろうように設計する。",
      "オ": "多変量解析は、集めたデータについて複数の要因を統計モデルに入れて調整する方法である。本例は解析に入る前の、対象者の選定段階での調整である。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q53",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 53,
    "type": "numeric",
    "category": "疫学",
    "topicTags": [
      "疫学"
    ],
    "difficulty": 3,
    "question": "次の文を読み51～53の問いに答えよ。\n肥満の既往の有無と大腸癌との関連を検証するための疫学研究を行うこととした。A病院において大腸癌と診断された患者100人を登録した。また、同院で人間ドックを受検し大腸癌が無いことを確認できた100人を選定し登録することとした。次に、これらの対象者の肥満の既往を確認することとした。\n\n大腸癌患者100人と大腸癌が無いことを確認できた人間ドック受検者100人の肥満の既往の調査結果を以下に示す。\n\n肥満の既往\n\n| 区分 | 大腸癌患者 | 人間ドック受検者（大腸癌なし） |\n| --- | --- | --- |\n| あり（人） | 25 | 20 |\n| なし（人） | 75 | 80 |\n\n肥満の既往ありの肥満の既往なしに対する大腸癌ありのオッズ比を求めよ。\nただし、小数点以下第2位を四捨五入すること。\n解答：①.②",
    "explanation": "症例群と対照群で肥満既往のオッズを求め、（25÷75）÷（20÷80）でオッズ比を計算します。指定の丸め方で1.3です。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "13",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=30",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "answer": "1.3",
    "numericAnswer": {
      "format": "decimal",
      "precision": 1,
      "unit": "オッズ比"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q54",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 54,
    "type": "multiple-choice",
    "category": "学校保健",
    "topicTags": [
      "学校保健"
    ],
    "difficulty": 3,
    "question": "次の文を読み54、55の問いに答えよ。\nA 君（中学1年生）は、母親と養父、最近生まれた妹と4人家族である。学校には休まず通っており、クラスでは無口だが暴力的になることがあった。ある日の朝、A君の顔に片目全体を覆うようなあざがあることに気づいて学級担任や複数の教員が声をかけたところ、A 君は「自転車に乗っていてぶつけた」と答えた。昼休みに、掃除当番で保健室にきたA 君に、養護教諭がそれとなく「どんなふうにけがをしたの？」と尋ねた。すると、A 君は養父からよく殴られることを打ち明けて「このことは誰にも言わないでほしい」と言った。養護教諭は虐待の可能性があると考えて、A 君が打ち明けてくれたことを肯定しながらA 君の目の周りや心身の状態を観察しつつ、話を聴いた。\n\n話を聴いた後のA 君への養護教諭の対応で、適切なのはどれか。",
    "explanation": "事情を聴いた後は、発見時点のあざの状態を記録して関係機関との連携に備えます。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "2",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=32",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "殴られていることを母親に話すよう促す。",
      "イ": "あざの写真を記録として撮らせてもらう。",
      "ウ": "虐待にあたることを告知する。",
      "エ": "学級担任に話すよう勧める。"
    },
    "answer": "イ",
    "choiceExplanations": {
      "ア": "母親に話すことを本人に任せると、本人が望まない形で養父にも知られるおそれがある。まず学校が事実を記録し、組織として児の安全を確保する。",
      "イ": "時間が経つとあざの色や範囲が変化する。本人に撮影の目的を説明して了解を得たうえで、傷の状態を客観的に記録し、学校や支援機関での判断に使えるようにする。",
      "ウ": "その場で虐待という分類を告げることより、まず本人の話と観察されたけがを客観的に記録して安全確保につなぐ。本人だけに今後の判断を負わせないよう学校が対応する。",
      "エ": "本人にもう一度担任へ説明するよう求めると、打ち明ける負担を繰り返させる。養護教諭が記録し、安全確保のための組織内の共有を進める方が適切である。"
    }
  },
  {
    "id": "hokenshi-2020-annual-pm-q55",
    "exam": "hokenshi",
    "year": 2020,
    "season": "annual",
    "session": "pm",
    "qNumber": 55,
    "type": "multiple-choice",
    "category": "学校保健",
    "topicTags": [
      "学校保健"
    ],
    "difficulty": 3,
    "question": "次の文を読み54、55の問いに答えよ。\nA 君（中学1年生）は、母親と養父、最近生まれた妹と4人家族である。学校には休まず通っており、クラスでは無口だが暴力的になることがあった。ある日の朝、A君の顔に片目全体を覆うようなあざがあることに気づいて学級担任や複数の教員が声をかけたところ、A 君は「自転車に乗っていてぶつけた」と答えた。昼休みに、掃除当番で保健室にきたA 君に、養護教諭がそれとなく「どんなふうにけがをしたの？」と尋ねた。すると、A 君は養父からよく殴られることを打ち明けて「このことは誰にも言わないでほしい」と言った。養護教諭は虐待の可能性があると考えて、A 君が打ち明けてくれたことを肯定しながらA 君の目の周りや心身の状態を観察しつつ、話を聴いた。\n\n養護教諭は、A 君の状況を校長に伝え、その日の午後に開かれた校内委員会で共有した。これまでのA 君の家庭に関する情報を集約した結果、虐待の疑いが強まり、児童相談所に通告することになった。また、養護教諭から母親に電話し、A君の目の周りのあざについて眼科医療機関の受診を勧めた。\n翌日、A 君は普段通りに登校し学級担任に受診報告があった。その後、養父から学校に電話があり、学級担任に「A は家の中でケガをしただけだ。なにか家のことを話したのではないか。話した内容を教えるように」と威圧的な態度で要求してきた。\nこの後、養護教諭や教職員が行う学校の対応で、最も優先されるのはどれか。",
    "explanation": "家庭内の状況を示す新たな情報として、養父の言動を通告先の児童相談所と共有します。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "officialAnswerNumber": "2",
    "sourcePdfUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03b_01.pdf#page=32",
    "sourceAnswerUrl": "https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-03seitou.pdf",
    "sourceAttribution": "出典：厚生労働省「第107回保健師国家試験」午後問題・正答値表。",
    "license": "MHLW-attributed",
    "needsReview": false,
    "choices": {
      "ア": "A 君に眼科受診後の養父の様子を聞く。",
      "イ": "養父の言動を児童相談所と情報共有する。",
      "ウ": "目の周りのあざの経過観察を両親に依頼する。",
      "エ": "養父に学校に来てもらいA 君の学校生活について話をする。"
    },
    "answer": "イ",
    "choiceExplanations": {
      "ア": "本人にその後の様子を聞くことは必要になり得るが、威圧的な連絡により家庭での危険が高まる可能性がある。まず既に通告している児童相談所へ新しい情報を伝える。",
      "イ": "養父が本人の話した内容を強い態度で求めた事実は、児の安全を判断する追加情報になる。児童相談所と速やかに共有し、学校だけで判断せず今後の保護対応を調整する。",
      "ウ": "加害が疑われる家庭に経過観察を任せても、新たな危険や再発を把握できない。傷の治癒だけでなく、本人が安全に過ごせるかの評価が優先される。",
      "エ": "養父と直接話すことを先行すると、学校が聞いた内容が伝わり、児がさらに危険にさらされるおそれがある。まず児童相談所と連携し、安全を確かめた上で対応を決める。"
    }
  }
];
