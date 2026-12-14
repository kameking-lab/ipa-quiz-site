// 令和7年度 ITパスポート試験 公開問題。本文・図表は公式原本画像、解説は独自作成。
import type { Question } from "@/lib/questions/types";

export const IP_QUESTIONS_2025_CBT_AM: Question[] = [
  {
    "id": "ip-2025cbt-am-q1",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 1,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "偽装請負"
    ],
    "difficulty": 3,
    "question": "A社がB社に作業の一部を請負契約で委託している。作業形態a～cのうち，いわゆる偽装請負とみなされる状態だけを全て挙げたものはどれか。",
    "choices": {
      "ア": "a",
      "イ": "a，b",
      "ウ": "a，c",
      "エ": "b，c"
    },
    "answer": "ウ",
    "explanation": "請負では、作業者への指示を請負側のB社が行います。aとcでは発注側のA社がB社の作業者に直接指示しており、作業場所にかかわらず偽装請負に当たるためウです。アはcが抜けています。イとエに含まれるbでは、B社が自社の作業者に指示しています。\n\n請負かどうかは契約の表題だけでなく、誰が作業者の作業方法や配置などを指示しているかという実態で判断します。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=2)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q001.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問1：偽装請負。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "aでは発注者のA社が直接指示するため該当しますが、同じくA社が直接指示するcが抜けています。",
      "イ": "aは該当しますが、bでは請負側のB社の責任者が自社の作業者に指示するため該当しません。",
      "ウ": "aとcはいずれも発注者のA社がB社の作業者に直接指示します。作業場所が違っても判断は同じです。",
      "エ": "cは該当しますが、bでは請負側のB社が自社の作業者に指示するため該当しません。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q2",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 2,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "クラウドサービスの情報セキュリティ規格"
    ],
    "difficulty": 3,
    "question": "従来の情報セキュリティマネジメントシステム規格を基礎に追加で制定されたもので，クラウドサービスに対応した情報セキュリティ管理体制を構築するためのガイドライン規格として，最も適切なものはどれか。",
    "choices": {
      "ア": "ISO 14001",
      "イ": "JIS Q 15001",
      "ウ": "ISO/IEC 27017",
      "エ": "ISO 9001"
    },
    "answer": "ウ",
    "explanation": "ウのISO/IEC 27017は、クラウドサービスの提供者と利用者に向けた情報セキュリティ管理策の指針です。例えば、クラウドでの双方の責任分担を扱います。アのISO 14001は環境、イのJIS Q 15001は個人情報保護、エのISO 9001は品質のマネジメントシステムを規定します。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=2)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q002.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問2：クラウドサービスの情報セキュリティ規格。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "環境への影響を調べ、改善するための仕組みを扱います。",
      "イ": "個人情報を適切に扱うための管理の仕組みを扱います。",
      "ウ": "例えばクラウドに置いたデータについて、運営する会社と利用者がどの安全対策を分担するかを検討する指針です。",
      "エ": "製品やサービスの品質を一定に保つための管理を扱います。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q3",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 3,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "官民データを所有する組織"
    ],
    "difficulty": 3,
    "question": "政府は，官民データ活用推進基本法に定められた“官民データ活用推進基本計画”を策定し，官民データの公開や活用の促進に取り組んでいる。次の組織体のうち，官民データを所有しているものだけを全て挙げたものはどれか。",
    "choices": {
      "ア": "a，b，c",
      "イ": "a，b，c，d",
      "ウ": "a，b，d",
      "エ": "a，c，d"
    },
    "answer": "イ",
    "explanation": "官民データ活用推進基本法の対象には、国や地方公共団体だけでなく、独立行政法人や事業者などが管理・利用・提供するデータも含まれます。県庁a、大学b、電力事業者c、独立行政法人dをすべて含むイが適切です。アはd、ウはc、エはbが抜けています。\n\n法第2条第1項は、電磁的記録に記録された情報を、国・地方公共団体・独立行政法人・その他の事業者が管理、利用または提供する場合を対象にしています。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=3)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q003.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問3：官民データを所有する組織。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "県庁、大学、電力事業者だけでなく、独立行政法人dのデータも対象です。",
      "イ": "a〜dはいずれも、官民データを管理、利用または提供する主体に含まれます。",
      "ウ": "電力事業者cのような民間の事業者が扱うデータも対象です。",
      "エ": "大学bが管理・利用・提供するデータも対象から外れません。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q4",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 4,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "経営資源の分析"
    ],
    "difficulty": 3,
    "question": "投資の優先度などの経営の戦略を策定するために，経済価値，希少性，模倣困難性及び組織の四つの要素で評価することによって，自社のもつ資源を分析する手法として，最も適切なものはどれか。",
    "choices": {
      "ア": "4P",
      "イ": "PPM",
      "ウ": "SWOT分析",
      "エ": "VRIO分析"
    },
    "answer": "エ",
    "explanation": "エのVRIO分析は、価値、希少性、模倣困難性、組織の四つの観点で、自社の経営資源が競争優位につながるかを評価します。アの4Pは製品・価格・流通・販促の施策、イのPPMは複数事業への資源配分、ウのSWOTは内部と外部の環境を整理する分析です。\n\n経営資源とは、仕事に使う技術や人などです。その資源に価値があるか、珍しいか、まねされにくいかを見ます。最後に、その強みを生かす組織があるかを確かめます。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=3)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q004.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問4：経営資源の分析。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "商品、価格、流通、宣伝を組み合わせて、どう売るかを考えます。",
      "イ": "市場の成長率と自社の市場での割合を使って、事業にお金や人をどう配るか考えます。",
      "ウ": "自社の強みと弱み、外部の機会と脅威を整理します。",
      "エ": "経営資源とは、仕事に使う技術や人などです。その資源に価値があるか、珍しいか、まねされにくいかを見ます。最後に、その強みを生かす組織があるかを確かめます。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q5",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 5,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "棚卸高と売上原価"
    ],
    "difficulty": 3,
    "question": "A社ではB商品の仕入れと販売を行っている。ある期のB商品の仕入単価は期首から上昇し続け，期末が最も高くなった。当該期の売上原価を“期首棚卸高＋当期商品仕入高－期末棚卸高”で計算するとき，期末棚卸高の計算に期末の仕入単価を用いると，B商品の期末棚卸高及び売上原価は，期中の仕入単価の平均値を用いる場合に比べてどのようになるか。",
    "choices": {
      "ア": "期末棚卸高，売上原価ともに上がる。",
      "イ": "期末棚卸高，売上原価ともに変わらない。",
      "ウ": "期末棚卸高は上がり，売上原価は下がる。",
      "エ": "期末棚卸高は下がり，売上原価は上がる。"
    },
    "answer": "ウ",
    "explanation": "仕入単価は期末が最も高いので、期末在庫の数量に期末単価を掛けると、平均単価で評価するより期末棚卸高は上がります。売上原価＝期首棚卸高＋当期仕入高－期末棚卸高なので、売上原価は下がり、ウです。アは売上原価の増減が逆、イは単価差を反映せず、エは棚卸高と売上原価の増減がともに逆です。\n\n例えば在庫が100個で期末単価が平均単価より10円高ければ、期末棚卸高は1,000円増え、売上原価は同額減ります。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=3)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q005.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問5：棚卸高と売上原価。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "isCalculation": true,
    "choiceExplanations": {
      "ア": "期末棚卸高は上がりますが、売上原価の計算では差し引く項なので、売上原価は下がります。",
      "イ": "同じ期末在庫数に高い単価を掛けるので、評価額は変わります。",
      "ウ": "高い期末単価で在庫を評価すると期末棚卸高が増え、売上原価から差し引く額が大きくなります。",
      "エ": "平均より高い単価に変えるので棚卸高は下がりません。売上原価の方向も逆です。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q6",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 6,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "特定電子メール法"
    ],
    "difficulty": 3,
    "question": "特定電子メール法は，電子メールによる一方的な広告宣伝メールの送信を規制する法律である。企業担当者が行った次の電子メールの送信事例のうち，特定電子メール法の規制対象となり得るものはどれか。",
    "choices": {
      "ア": "広告宣伝メールの受信を拒否する旨の意思表示がないことを確認したのち，公表されている企業のメールアドレス宛てに広告宣伝メールを送信した。",
      "イ": "受信者から拒否通知があった場合には，それ以降の送信を禁止すればよいと考え，広告宣伝メールを送信した。",
      "ウ": "内容は事務連絡と料金請求なので問題ないと考え，受信者本人の同意なく，メールを送信した。",
      "エ": "長年の取引関係にある企業担当者に対して，これまで納入してきた製品の新バージョンが完成したので，その製品に関する広告宣伝メールを送信した。"
    },
    "answer": "イ",
    "explanation": "広告宣伝メールは送信前に同意を得るのが原則です。受信拒否が届いた後だけ止めればよいと考えて送ったイは、この原則に反します。アの広告受信を拒否していない公表済みの業務用アドレスと、エの既存取引先には、事前同意の例外があります。ウは事務連絡と請求だけで広告宣伝が目的ではありません。\n\n特定電子メール法第3条では、広告宣伝メールは事前同意を得るオプトインが原則で、既存取引や特定の公表アドレスなどに例外があります。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=4)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q006.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問6：特定電子メール法。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "拒否表示のない公表された事業者のアドレスに対する送信は、事前同意の例外に当たり得ます。",
      "イ": "送ってから拒否された場合にだけ止めるという考え方は、原則の事前同意を満たしません。",
      "ウ": "単なる事務連絡と料金請求は、広告宣伝の目的で送るメールではありません。",
      "エ": "既に取引関係のある相手への送信は、一定の場合に事前同意を要しない例外があります。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q7",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 7,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "開発前の概念実証"
    ],
    "difficulty": 3,
    "question": "新しい概念やアイディアの実証を目的とした，開発の前段階における検証を表す用語はどれか。",
    "choices": {
      "ア": "CRM",
      "イ": "PoC",
      "ウ": "RAS",
      "エ": "SLA"
    },
    "answer": "イ",
    "explanation": "イのPoCは、実際の開発の前に小規模な試行を行い、技術や発想が実現できるかを確かめる概念実証です。アのCRMは顧客との関係管理、ウのRASは信頼性・可用性・保守性の観点、エのSLAはサービス品質についての合意です。\n\n概念実証という意味です。例えば教室の空き状況をセンサーで調べたいとき、まず一部屋だけで人の出入りを把握できるか試します。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=4)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q007.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問7：開発前の概念実証。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "顧客の情報を使って、関係を維持したり深めたりする方法です。",
      "イ": "概念実証という意味です。例えば教室の空き状況をセンサーで調べたいとき、まず一部屋だけで人の出入りを把握できるか試します。",
      "ウ": "機器が故障しにくいか、必要なとき使えるか、直しやすいかを表す考え方です。",
      "エ": "サービスの提供者と利用者が、稼働率などの水準を合意することです。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q8",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 8,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "機械学習データの品質"
    ],
    "difficulty": 3,
    "question": "AIの機械学習で利用するデータの取扱いに関する記述のうち，バイアスの低減やデータの品質を確保するために考えられる対策として，適切なものだけを全て挙げたものはどれか。",
    "choices": {
      "ア": "a，b",
      "イ": "a，b，c，d",
      "ウ": "a，d",
      "エ": "b，c，d"
    },
    "answer": "イ",
    "explanation": "aで目的への適合性、bで入手元と来歴、cで付けるラベルの妥当性を確認します。dも、人間が同定しにくい画像に誤ったラベルが付くのを避ける策なので、四つを含むイです。アはcとd、ウはbとc、エはaが抜けています。\n\nデータの偏りは、対象の選び方だけでなく、入手元やラベルの誤りにも生じます。学習前にそれぞれを点検します。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=5)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q008.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問8：機械学習データの品質。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "aとbに加え、ラベルcの妥当性や、同定が難しい画像dの扱いも確認します。",
      "イ": "目的との適合、入手元、ラベル、判別しにくいデータの扱いをすべて点検します。",
      "ウ": "aとdだけでは、入手元の確認bと、ラベルの妥当性の確認cが抜けます。",
      "エ": "b〜dに加え、収集したデータが利用目的に合うかを確かめるaも必要です。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q9",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 9,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "ハッカソン"
    ],
    "difficulty": 3,
    "question": "ハッカソンに関する記述として，最も適切なものはどれか。",
    "choices": {
      "ア": "定められたルールの下，ある主題について，肯定派と否定派といった異なる立場に分かれて議論する。",
      "イ": "情報セキュリティ分野で活躍したいという意志をもった若者が，合宿形式で情報セキュリティに関する実践的な知識を学ぶ。",
      "ウ": "プログラマーやデザイナーなどから成る複数の参加チームが，与えられたテーマに関するプロトタイプを短期間で作成し，その成果を発表して競い合う。",
      "エ": "問題解決や利用者獲得などゲーム的な要素のない分野に，デジタル技術を活用したゲームの要素を取り入れることによって，利用者の参加を動機づける。"
    },
    "answer": "ウ",
    "explanation": "ウは複数のチームが短期間に試作品を開発し、成果を発表して競うハッカソンです。アは異なる立場で討論するディベート、イは合宿によるセキュリティの人材育成、エはゲームの要素を取り入れて参加を促すゲーミフィケーションです。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=5)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q009.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問9：ハッカソン。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "ディベートでは、異なる立場に分かれて論点を検討し、討論します。",
      "イ": "学ぶことが主な目的の研修です。",
      "ウ": "限られた時間の中で、考えたことを実際に動く形にするのが特徴です。",
      "エ": "ゲーミフィケーションは、得点や報酬などのゲームの要素を使って参加を促す方法です。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q10",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 10,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "生成AIの誤った出力"
    ],
    "difficulty": 3,
    "question": "生成AIにおいて，もっともらしいが事実とは異なる内容が出力されることを表す用語として，最も適切なものはどれか。",
    "choices": {
      "ア": "エコーチェンバー",
      "イ": "シンギュラリティ",
      "ウ": "ディープフェイク",
      "エ": "ハルシネーション"
    },
    "answer": "エ",
    "explanation": "エのハルシネーションは、生成AIが事実に反する内容をもっともらしく出力する現象です。アは同じ意見が集まって増幅されるエコーチェンバー、イはAIなどの発展による技術的特異点、ウは画像や音声などの精巧な偽造を指します。\n\n例えば、引用元として実際には存在しない本を挙げることです。文章が自然でも、事実が確認されたとは限りません。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=6)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q010.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問10：生成AIの誤った出力。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "似た考えの人同士が意見を繰り返し、自分たちの考えが強まる現象です。",
      "イ": "技術が大きく変わる節目を指し、出力の誤りを表す言葉ではありません。",
      "ウ": "実在する人が話しているように見える映像などを、加工して作る技術です。",
      "エ": "例えば、引用元として実際には存在しない本を挙げることです。文章が自然でも、事実が確認されたとは限りません。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q11",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 11,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "FMS"
    ],
    "difficulty": 3,
    "question": "スマートファクトリーにおいても使用されている，FMS（Flexible Manufacturing System）に関する記述として，最も適切なものはどれか。",
    "choices": {
      "ア": "技術革新を効果的に自社の経営に取り入れることによって，企業の成長を図る。",
      "イ": "生産工程の各段階で，原材料から完成製品までの資材の流れを適時・適量に管理する。",
      "ウ": "生産時に必要となる部品などを必要な分だけ供給することによって，生産リードタイムを短縮する。",
      "エ": "複数の工作機械や産業用ロボットなどを有機的に結合し，生産プロセス全体を統括的に制御・管理する。"
    },
    "answer": "エ",
    "explanation": "エのFMSでは、工作機械やロボットなどを統合して制御し、品種や生産量の変化に対応します。アは技術革新を経営に生かす取組、イは各工程での資材の流れの管理、ウは必要な部品を必要な分だけ供給するジャストインタイムの考え方です。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=6)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q011.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問11：FMS。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "技術の開発や活用を経営に結び付けるMOTの説明です。",
      "イ": "製造工程を流れる資材の量や時期を管理する説明です。",
      "ウ": "ジャストインタイムの考え方です。",
      "エ": "FMSでは工作機械などをまとめて制御し、同じ設備の組合せで製造品種や数量の変更に対応します。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q12",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 12,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "サービスマーク"
    ],
    "difficulty": 3,
    "question": "商標法におけるサービスマークを説明したものはどれか。",
    "choices": {
      "ア": "企業が，企業そのものを他社と区別するために表示する商標である。",
      "イ": "製造業者，販売業者が提供する商品を，他社の商品と区別するために表示する商標である。",
      "ウ": "大規模小売業者が開発したプライベートブランドの商品を，他社の商品と区別するために表示する商標である。",
      "エ": "輸送業者，金融業者などが提供する役務を，他社の役務と区別するために表示する商標である。"
    },
    "answer": "エ",
    "explanation": "エのように、輸送や金融といった役務を他社の役務と区別するために使う標章がサービスマークです。アは企業そのものの識別に着目しています。イは製造業者などの商品を、ウは小売業者のプライベートブランドの商品を区別する商標です。\n\n商標法の「役務」は提供されるサービスを指します。例えば宅配サービスの名称やロゴは、同業者のサービスと区別する標識になります。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=6)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q012.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問12：サービスマーク。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "企業そのものを識別する説明です。設問は、企業が提供する役務を識別する標識を尋ねています。",
      "イ": "製造業者や販売業者の商品がどこから来たかを区別する商品商標の説明です。",
      "ウ": "小売業者のプライベートブランドを識別する標識です。小売業者のブランドでも識別する対象は商品です。",
      "エ": "輸送や金融などの役務の提供元を他社と区別する標識をサービスマークと呼びます。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q13",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 13,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "情報提供依頼書"
    ],
    "difficulty": 3,
    "question": "新しいITソリューションの活用の是非を判断するために，そのITソリューションの提供者に，活用事例や技術情報などの提供を依頼する文書として，最も適切なものはどれか。",
    "choices": {
      "ア": "EDI",
      "イ": "KPI",
      "ウ": "RFI",
      "エ": "RFP"
    },
    "answer": "ウ",
    "explanation": "ウのRFIは、調達の検討に必要な製品情報や技術、導入事例などを提供者に求める情報提供依頼書です。アのEDIは取引データの電子交換、イのKPIは目標に対する進捗を測る業績指標です。エのRFPでは、具体的な条件を示して提案を求めます。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=7)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q013.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問13：情報提供依頼書。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "注文書などの取引データを、企業同士で電子的に交換する仕組みです。",
      "イ": "目標への進み具合を確かめるための指標です。",
      "ウ": "まだ採用するか決めていないので、どこで使われ、どんな技術を使うかといった判断の材料を求めます。",
      "エ": "やりたいことを示し、それをどう実現するかの具体的な提案を求めます。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q14",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 14,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "知財情報と事業戦略"
    ],
    "difficulty": 3,
    "question": "事業，経営情報に知財情報を組み込んで分析し，現状の俯瞰や将来展望などの分析結果を事業責任者，経営者と共有し，事業戦略又は経営戦略に反映させることを表す用語として，最も適切なものはどれか。",
    "choices": {
      "ア": "CVC（Corporate Venture Capital）",
      "イ": "IPランドスケープ（Intellectual Property Landscape）",
      "ウ": "MOT（Management of Technology）",
      "エ": "SWOT分析"
    },
    "answer": "イ",
    "explanation": "イのIPランドスケープは、特許などの知財情報を市場や事業の情報と組み合わせて分析し、経営・事業戦略に生かします。アのCVCは事業会社によるベンチャー投資、ウのMOTは技術を経営に生かす取組全般、エのSWOTは強み・弱みと機会・脅威を整理する分析です。\n\n知財とは、発明や商標などです。売上や市場の情報と特許の情報を合わせ、今の立ち位置や今後の可能性を経営者と共有します。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=7)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q014.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問14：知財情報と事業戦略。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "企業が主に新しい事業会社へ投資し、連携などを目指します。",
      "イ": "知財とは、発明や商標などです。売上や市場の情報と特許の情報を合わせ、今の立ち位置や今後の可能性を経営者と共有します。",
      "ウ": "企業の成長に向けて、技術の開発や活用を経営に結び付けます。",
      "エ": "強みと弱み、機会と脅威を整理する枠組みです。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q15",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 15,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "独立採算の組織形態"
    ],
    "difficulty": 3,
    "question": "事業運営における意思決定の迅速化，組織の独立採算の推進を目的とし，一つの企業の中に事業領域ごとに独立した組織を設置する組織形態はどれか。",
    "choices": {
      "ア": "カンパニー制組織",
      "イ": "機能別組織",
      "ウ": "プロジェクト組織",
      "エ": "マトリックス組織"
    },
    "answer": "ア",
    "explanation": "アのカンパニー制では、事業単位を社内の独立した会社のように扱い、権限と採算責任を持たせます。イは営業や開発などの機能別、ウは特定の目標のための時限的な編成、エは職能と事業など二つの軸を組み合わせる編成です。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=7)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q015.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問15：独立採算の組織形態。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "一つの会社の中でも事業を別々の会社のように運営し、事業ごとの収支や意思決定に責任を持たせます。",
      "イ": "製造、販売、経理など、仕事の種類で組織を分けます。",
      "ウ": "特定の目的のために人を集める組織です。",
      "エ": "所属部署とプロジェクトなど、二つの軸で管理します。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q16",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 16,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "不正アクセス禁止法"
    ],
    "difficulty": 3,
    "question": "他人の電子メールの利用者IDとパスワードの取扱いに関する記述のうち，不正アクセス禁止法で規制されている行為だけを全て挙げたものはどれか。",
    "choices": {
      "ア": "a，b，c",
      "イ": "a，c",
      "ウ": "b",
      "エ": "c"
    },
    "answer": "イ",
    "explanation": "aの他人の識別符号の無断提供と、cの識別符号を無断で使うアクセスが規制の対象なのでイです。bのマルウェアの作成は、設問の不正アクセス禁止法で問われる行為とは異なります。アはbまで含み、ウはbだけ、エは規制対象のaを欠きます。\n\n設問の事例では、他人の識別符号を扱う行為と、その符号を使った無断アクセスを区別します。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=8)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q016.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問16：不正アクセス禁止法。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "aとcは該当しますが、bのマルウェア作成は設問が問う法律の規制行為には当たりません。",
      "イ": "aは他人の識別符号の無断提供、cはその符号を使う無断アクセスで、どちらも規制対象です。",
      "ウ": "bの作成行為はこの法律が問う行為と別で、aとcを落としています。",
      "エ": "cだけでは、他人の識別符号を無断で提供するaが抜けています。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q17",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 17,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "プロセスマイニング"
    ],
    "difficulty": 3,
    "question": "プロセスマイニングに関する記述として，最も適切なものはどれか。",
    "choices": {
      "ア": "一連の業務で実際に遂行したシステムの操作ログなどを収集し，現行の業務プロセスの可視化，分析，モニタリングによって業務の課題を特定して改善を図る手法やツールである。",
      "イ": "業務プロセスをそれまでの習慣などにとらわれず，抜本的に再構築して業務効率の改善を図る手法である。",
      "ウ": "コンタクトセンターへの問合せ内容やSNSの投稿内容の分析などの業務プロセスで用いられる，膨大な文章データから必要な情報を抽出して分析する手法である。",
      "エ": "大量の計算処理で正しい値を算出する一連のプロセスを通じて，暗号資産を取得する手段である。"
    },
    "answer": "ア",
    "explanation": "アは実際の操作ログなどをたどって業務の流れを再現し、停滞や手戻りから改善点を見つけるプロセスマイニングです。イは業務を抜本的に再設計するBPR、ウは文章を対象にするテキストマイニング、エは暗号資産のマイニングです。\n\nログは、いつどんな操作をしたかの記録です。例えば、どの手順で作業が長く止まったかを調べられます。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=8)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q017.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問17：プロセスマイニング。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "ログは、いつどんな操作をしたかの記録です。例えば、どの手順で作業が長く止まったかを調べられます。",
      "イ": "業務を抜本的に作り直すBPRの説明です。",
      "ウ": "文章を分析するテキストマイニングです。",
      "エ": "暗号資産のマイニングは、取引記録の検証などに関わる処理を指します。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q18",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 18,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "アクセシビリティ"
    ],
    "difficulty": 3,
    "question": "ITにおけるアクセシビリティに関する記述として，最も適切なものはどれか。",
    "choices": {
      "ア": "高齢者や障害者などを含め，様々な能力や特性をもつ幅広い層の人が等しく利用できるように配慮したソフトウェア製品の設計",
      "イ": "顧客データを基に顧客を識別し，コールセンターやインターネットなどの様々なチャネルを用いて顧客との関係を深める手法",
      "ウ": "製品，システム，サービスなどにおいて，それらを使用する場面をイメージしたり実際に利用したりすることで得られる人の感じ方や反応",
      "エ": "特定のファイルやデータベースなどの情報資産に対し，参照や更新などの権限の認可や制限を確実にする手段"
    },
    "answer": "ア",
    "explanation": "アは年齢や障害などの特性にかかわらず利用できるようにするアクセシビリティの考え方です。イは顧客との関係を深めるCRM、ウは使う前後を含む利用者体験、エは情報資産への参照や更新の権限を管理するアクセス制御です。\n\n例えば、画像に説明を付けると、画面を読み上げる仕組みでも内容を理解できます。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=9)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q018.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問18：アクセシビリティ。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "例えば、画像に説明を付けると、画面を読み上げる仕組みでも内容を理解できます。",
      "イ": "顧客とのやり取りや履歴を管理し、関係を維持するCRMの説明です。",
      "ウ": "利用したときの体験を指します。",
      "エ": "データや機能を使える人を権限で限定するアクセス制御です。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q19",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 19,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "VRの活用事例"
    ],
    "difficulty": 3,
    "question": "仮想環境を用いた技術であるAR又はVRの活用事例のうち，VRの活用事例として，最も適切なものはどれか。",
    "choices": {
      "ア": "顔を覆うように頭部にゴーグルを装着し，そのゴーグル内に投影された仮想空間に広がる火災や地震の映像を見ながら避難方法をイメージすることによって，防災訓練が行える。",
      "イ": "家具をオンラインで購入するときに，スマートフォンのカメラを通して画面に映っている現実の自分の部屋に，購入したい家具をリアルタイムに重ねて試し置きできる。",
      "ウ": "史跡などにスマートフォンを向けることによって，昔あった建物の画像や説明情報が現実の風景と重なって画面に表示される。",
      "エ": "図鑑にスマートフォンをかざすことによって，図鑑の絵や写真に重なって生物の動画が見られる。"
    },
    "answer": "ア",
    "explanation": "アの防災訓練では、ゴーグルの中に作られた仮想の災害現場を体験するのでVRです。イは実際の部屋に家具、ウは現地の風景に過去の建物や説明、エは目の前の図鑑に動画を重ねます。いずれも現実の環境に情報を加えるARの例です。\n\n現実の映像を土台に情報を重ねるのがARで、作られた空間を体験するのがVRです。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=9)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q019.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問19：VRの活用事例。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "ゴーグル内で仮想の災害現場を体験するためVRです。",
      "イ": "現実の部屋の映像を残し、家具画像を上に重ねるのでARです。",
      "ウ": "現地の風景に過去の建物や説明を重ねるのでARです。",
      "エ": "実物の図鑑に映像を重ねて表示するのでARです。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q20",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 20,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "システム化構想の情報収集"
    ],
    "difficulty": 3,
    "question": "ソフトウェアライフサイクルを企画プロセス，要件定義プロセス，開発プロセス，保守プロセスに分けたとき，企画プロセスのシステム化構想の立案時にベンダー企業から収集する情報として，最も適切なものはどれか。",
    "choices": {
      "ア": "システム化計画に基づいた開発コストの見積り",
      "イ": "システム化する業務の分野に関する情報技術動向",
      "ウ": "システム構築を進めるに当たっての発注元企業の役割",
      "エ": "ベンダー企業の技術者が保有している技術資格"
    },
    "answer": "イ",
    "explanation": "イの技術動向を調べると、対象業務にどのような技術を適用できるかを比較し、システム化の方向を検討できます。アの費用の具体化は計画段階、ウの発注元の役割は構築体制の検討、エの保有資格は委託先や要員の評価に関わります。\n\n構想立案では、業務課題に適用できる技術や実現の方向を探ります。その後に具体的な構築費用や体制を検討します。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=10)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q020.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問20：システム化構想の情報収集。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "システム化計画に基づく見積りは、構想から計画へ具体化した後の情報です。",
      "イ": "対象業務でどのような技術が利用可能かを調べると、システム化の方向や実現手段を比較できます。",
      "ウ": "発注者側の役割分担は構築を進める体制の情報です。",
      "エ": "技術者の資格は委託先や要員を評価する材料で、対象分野の技術動向ではありません。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q21",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 21,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "基本機能の無償提供と追加機能の有償提供"
    ],
    "difficulty": 3,
    "question": "基本的な機能やサービスは無償で提供し，追加の機能やサービスを有償で提供することで利益を上げるビジネスモデルを表す用語として，最も適切なものはどれか。",
    "choices": {
      "ア": "フリーウェア",
      "イ": "フリーミアム",
      "ウ": "フリーライド",
      "エ": "フリーランス"
    },
    "answer": "イ",
    "explanation": "基本機能は無料で提供し、追加機能に料金を設定するイのフリーミアムは、無料利用者の一部が有料に移行することで収益を得ます。アは無料のソフトウェア、ウは費用などを負担せず便益にあずかること、エは組織に雇用されず独立して働く形態です。\n\n例えば基本の保存容量は無料で使え、もっと保存したい人だけが料金を払うサービスです。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=10)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q021.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問21：基本機能の無償提供と追加機能の有償提供。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "無料で使えるソフトウェアを指し、有料の追加機能を組み合わせる商売の方法とは別です。",
      "イ": "例えば基本の保存容量は無料で使え、もっと保存したい人だけが料金を払うサービスです。",
      "ウ": "ほかの人が費用や手間を負担して得た利益に、負担せず乗ることです。",
      "エ": "特定の会社に雇われず、仕事を請ける働き方です。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q22",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 22,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "営業成績の集計とグラフ化"
    ],
    "difficulty": 3,
    "question": "営業部のAさんは，営業担当者10人の営業成績が一目で分かるように，各営業担当者が提出する営業見込みと実績を毎月集約してグラフ化したいと考えている。この問題を解決するために適用する技術やツールとして，最も適切なものはどれか。",
    "choices": {
      "ア": "データを学習し，分析するAI",
      "イ": "データを自動収集し，データベースに蓄積するIoT",
      "ウ": "入力したデータを，加工して見せるオフィスツール",
      "エ": "ビッグデータを，様々な手法で分析するデータサイエンス"
    },
    "answer": "ウ",
    "explanation": "入力済みの見込みと実績を月ごとに集計し、グラフにするなら、集計・可視化機能を持つウのオフィスツールで対応できます。アのAIには学習、イのIoTには機器からのデータ収集、エのデータサイエンスには大規模な分析という、この用途では不要な作業が含まれます。\n\n例えば表計算ソフトで担当者・月別に見込みと実績を集計し、同じグラフで比較できます。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=10)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q022.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問22：営業成績の集計とグラフ化。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "提出済みの数値の集計と可視化には、モデルに学習させて予測する処理は不要です。",
      "イ": "IoTの自動収集はセンサーなどの機器のデータに向きます。ここでは営業担当者が数値を提出します。",
      "ウ": "オフィスツールの集計・グラフ機能で、月ごとの見込みと実績を比較できます。",
      "エ": "大量で多様なデータを分析する用途を想定した選択肢で、十人分の月次集計には当てはまりません。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q23",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 23,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "コーポレートガバナンス"
    ],
    "difficulty": 3,
    "question": "コーポレートガバナンスの強化に有効な施策だけを全て挙げたものはどれか。",
    "choices": {
      "ア": "a，b",
      "イ": "a，b，c",
      "ウ": "b，c",
      "エ": "c"
    },
    "answer": "ウ",
    "explanation": "bの経営と業務執行の分離は監督と実行の役割を分け、cの社外取締役は社外の立場で経営を監督します。両方を含むウが適切です。アとイに含まれるaの株式公開買付けは株式の取得方法です。エはbが抜けています。\n\nここでいうガバナンスは、経営者だけで判断が閉じないよう監督の仕組みを整えることです。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=11)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q023.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問23：コーポレートガバナンス。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "bは有効ですが、株式の取得方法を示す公開買付けaは監督体制の強化策ではありません。",
      "イ": "bとcが適切でも、株式公開買付けのaを加えると該当するものだけにはなりません。",
      "ウ": "執行と監督を分けるbと、社外取締役が社外の立場から監督するcはいずれも有効です。",
      "エ": "cだけでは、経営の監督と業務の執行を分けるbが抜けます。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q24",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 24,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "RPA"
    ],
    "difficulty": 3,
    "question": "RPAに関する記述として，最も適切なものはどれか。",
    "choices": {
      "ア": "企業の一部の業務を外部の組織に委託することによって，自社のリソースを重要な領域に集中したり，コストの最適化や業務の高効率化などを実現したりする。",
      "イ": "組立てや搬送などにハードウェアのロボットを用いることによって，工場の生産活動の自動化を実現する。",
      "ウ": "システムの利用者が，主体的にシステム管理や運用を行うことによって，利用者のITリテラシーの向上や，システムベンダーへの依存の軽減などを実現する。",
      "エ": "ホワイトカラーの定型的な事務作業を，ソフトウェアのロボットに代替させることによって，自動化や効率化を図る。"
    },
    "answer": "エ",
    "explanation": "エのRPAは、定型的な事務の画面操作などをソフトウェアで代行します。アは業務を外部に委託するアウトソーシング、イは物理的なロボットを用いる工場の自動化、ウは利用者自身によるシステムの管理・運用です。\n\n例えば毎日、表の決まった欄を別の画面へ転記する作業を任せます。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=11)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q024.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問24：RPA。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "業務を外部の事業者に任せるアウトソーシングです。",
      "イ": "物理的な製造工程をロボットで自動化する例です。",
      "ウ": "利用部門が自分たちで情報システムを管理・運用する例です。",
      "エ": "例えば毎日、表の決まった欄を別の画面へ転記する作業を任せます。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q25",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 25,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "ブロックチェーン"
    ],
    "difficulty": 3,
    "question": "ブロックチェーンを適用した事例として，最も適切なものはどれか。",
    "choices": {
      "ア": "証券会社が，取引の改ざんや不整合の発生を防止することを目的として，従来の社債に代わり電子的手段を用いたデジタル社債を発行した。",
      "イ": "商品先物取引所を運営する認可法人が，取引量を拡大することを目的として，現在およそ1秒以上要している注文受付の応答時間を，1秒未満に改善した。",
      "ウ": "ビジネス路線を中心に運航する航空会社が，顧客の利便性向上と競合他社に対する競争力強化を目的として，出発1時間前まで何回でも予約の変更を可能とする新しいサービスを開始した。",
      "エ": "服飾雑貨製造会社が，自社の商品企画に活用することを目的として，過去の全ての自社商品に関する大量の画像及び社内会議の音声データをデータベースに保存し，従業員がいつでも検索できるようにした。"
    },
    "answer": "ア",
    "explanation": "取引記録をつないで複数の参加者が共有・検証できるブロックチェーンは、アのデジタル社債の取引履歴の改ざんや不整合を防ぐ用途に適しています。イは応答時間の短縮、ウは予約変更の利便性、エは社内データの保存と検索が目的です。\n\nブロックチェーンでは取引記録のまとまりを前の記録とつなげるため、途中を改変すると後続の記録との不整合を検出しやすくなります。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=12)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q025.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問25：ブロックチェーン。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "デジタル社債の取引履歴を複数の参加者が照合できる形で共有する用途です。",
      "イ": "注文受付を高速化する例です。履歴を共有して改ざんを検知するという課題は示されていません。",
      "ウ": "予約変更の条件を緩和したサービスで、取引記録の整合を検証する仕組みではありません。",
      "エ": "大量の画像や音声を保管して検索するのは、データベースで扱える用途です。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q26",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 26,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "売掛金の計算"
    ],
    "difficulty": 3,
    "question": "4月1日から5月31日までに，取引①から取引⑤があった。各取引の受注，売上計上，現金回収の状況が表のとおりであるとき，この取引先に対する5月31日時点の売掛金は何万円か。ここで，4月1日時点で売掛金残高はないものとする。",
    "choices": {
      "ア": "1,000",
      "イ": "1,400",
      "ウ": "2,300",
      "エ": "2,700"
    },
    "answer": "ウ",
    "explanation": "5月31日までに売上を計上し、まだ回収していないのは③の1,300万円と④の1,000万円です。残高は1,300＋1,000＝2,300万円でウです。①②は4月30日に回収済みです。アの1,000万円は③が抜け、イの1,400万円は④に未計上の⑤を足した額です。エは受注だけで売上未計上の⑤の400万円まで含めています。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=12)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q026.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問26：売掛金の計算。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "isCalculation": true,
    "choiceExplanations": {
      "ア": "1,000万円は未回収の④だけです。売上計上済みの③が抜けています。",
      "イ": "④の1,000万円に⑤の400万円を加えた値です。⑤はまだ売上未計上で、③は加える必要があります。",
      "ウ": "5月末に売上を計上済みで回収していない③の1,300万円と④の1,000万円を足すと2,300万円です。",
      "エ": "2,700万円には受注だけで売上未計上の⑤の400万円が含まれています。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q27",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 27,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "業務と情報システムの最適化"
    ],
    "difficulty": 3,
    "question": "業務と情報システムを最適にすることを目的として，業務と情報システムの現状の把握と目標とする理想像の設定から現状と理想との乖離を明確にし，目標に向けた改善活動を移行計画として定義したい。このときに用いられる手法として，最も適切なものはどれか。",
    "choices": {
      "ア": "BI（Business Intelligence）",
      "イ": "EA（Enterprise Architecture）",
      "ウ": "MOT（Management of Technology）",
      "エ": "SOA（Service Oriented Architecture）"
    },
    "answer": "イ",
    "explanation": "イのEAでは、業務と情報システムを組織全体で整理し、現状から目標とする姿への移行を計画します。アのBIは意思決定のためのデータ分析、ウのMOTは技術を生かす経営、エのSOAは機能を独立したサービスとして組み合わせる設計です。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=13)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q027.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問27：業務と情報システムの最適化。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "売上などのデータを分析し、意思決定に役立てます。",
      "イ": "エンタープライズアーキテクチャは、会社全体の業務と情報システムの構造を整理します。今のやり方と目標を描き、何をどう変えるかを計画します。",
      "ウ": "技術の開発や活用を経営に結び付けます。",
      "エ": "業務の機能を、互いに組み合わせやすいサービスに分けます。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q28",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 28,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "生成AI"
    ],
    "difficulty": 3,
    "question": "生成AIに関する記述として，最も適切なものはどれか。",
    "choices": {
      "ア": "一切の学習を必要とせずに，新しいコンテンツを生成する。",
      "イ": "過去のデータから項目間の相関などを学習したモデルを用いて，現在のデータから将来の値を予測して出力する。",
      "ウ": "作成したシナリオに基づいて動作するソフトウェアロボットによって，業務を自動化する。",
      "エ": "自然言語で指示された内容に従って，事前に学習したデータを基に，新しいコンテンツを生成する。"
    },
    "answer": "エ",
    "explanation": "学習済みモデルが自然言語での指示に応じて文章や画像などを作るエが生成AIです。アはモデルの事前学習を見落としています。イは将来の値を求める予測、ウは定められた手順で業務操作を自動化するRPAを説明しています。\n\n利用時に入力する自然言語の指示をプロンプトと呼びます。文章や画像を作成する場面では、学習済みのモデルがプロンプトに応じた内容を出力します。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=13)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q028.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問28：生成AI。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "使うたびに再学習するとは限りませんが、通常は既に学習したモデルが生成を行います。",
      "イ": "過去の関係から将来値を推定する予測の説明です。",
      "ウ": "定型手順をソフトウェアロボットで代行するRPAの説明です。",
      "エ": "事前学習したモデルが自然言語の指示に応じて新しい文章や画像などを生成します。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q29",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 29,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "ミッション・ビジョン・バリュー"
    ],
    "difficulty": 3,
    "question": "企業経営の中核となる考え方を，ミッション，ビジョン，バリューの三つに分けて示す場合，ビジョンとして示すものとして，最も適切なものはどれか。",
    "choices": {
      "ア": "企業の存在意義や使命",
      "イ": "企業の存在意義や使命をふまえた，ある時点でのありたい姿",
      "ウ": "戦略を実現するために重要となる業績管理指標",
      "エ": "戦略を実現するために重要となる成功要因"
    },
    "answer": "イ",
    "explanation": "イのビジョンは企業の使命を踏まえて、将来のある時点で実現したい姿を示します。アは存在意義や使命そのものを表すミッション、ウは達成度を測るKPI、エは戦略を実現するための重要成功要因であるKSFです。\n\n例えば地域の移動を支える会社が、数年後に誰もが移動しやすい地域を目指すと示すことです。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=13)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q029.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問29：ミッション・ビジョン・バリュー。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "企業が何のために存在するかを表すミッションです。",
      "イ": "例えば地域の移動を支える会社が、数年後に誰もが移動しやすい地域を目指すと示すことです。",
      "ウ": "目標に近付いているかを数や割合で測ります。",
      "エ": "目指す姿を実現するための条件を挙げます。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q30",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 30,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "著作権の保護対象"
    ],
    "difficulty": 3,
    "question": "著作権に関して，次の記述中のa，bに入れる字句の適切な組合せはどれか。",
    "choices": {
      "ア": "a：アルゴリズム，b：操作マニュアル",
      "イ": "a：アルゴリズム，b：通信プロトコル",
      "ウ": "a：ソースプログラム，b：操作マニュアル",
      "エ": "a：ソースプログラム，b：通信プロトコル"
    },
    "answer": "エ",
    "explanation": "ソースプログラムは具体的な表現として著作権法の保護対象になります。通信プロトコルは通信の規約なので、組合せはエです。アとイにあるアルゴリズムは解法そのもので、aには入りません。アとウにある操作マニュアルは創作的な文章や図であれば保護対象になるため、bには入りません。\n\n著作権法第10条第3項は、プログラムの著作物の保護が、その作成に用いるプログラム言語、規約、解法には及ばないと定めています。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=14)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q030.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問30：著作権の保護対象。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "アルゴリズムは解法です。操作マニュアルは文や図に創作性があれば保護され得ます。",
      "イ": "通信プロトコルを規約とする点は合いますが、aのアルゴリズムは具体的表現ではなく解法です。",
      "ウ": "ソースプログラムは具体的な表現ですが、操作マニュアルも創作的な表現なら保護され得ます。",
      "エ": "具体的に記述したソースプログラムは著作物になり得ます。通信プロトコルは通信の規約です。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q31",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 31,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "ERPシステム"
    ],
    "difficulty": 3,
    "question": "ERPシステムの説明として，適切なものはどれか。",
    "choices": {
      "ア": "企業内の個人がもつ営業に関する知識やノウハウを収集し，共有することによって，効率的，効果的な営業活動を支援するシステム",
      "イ": "経理や人事，生産，販売などの基幹業務と関連する情報を一元管理し，経営資源を最適配分することによって，効率的な経営の実現を支援するシステム",
      "ウ": "原材料の調達から生産，販売に関する情報を，企業間で共有・管理することによって，ビジネスプロセスの全体最適を目指すシステム",
      "エ": "個々の顧客に関する情報や対応履歴などを管理することによって，きめ細かい顧客対応を実施し，顧客満足度の向上を支援するシステム"
    },
    "answer": "イ",
    "explanation": "イのERPは、経理、人事、生産、販売などのデータを一元化し、企業内の経営資源を横断的に管理します。アのSFAは営業活動の支援、ウのSCMは調達から販売までの供給網の管理、エのCRMは顧客との関係を管理します。\n\n例えば、注文が入ると在庫や会計にも同じ情報が届くようにします。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=14)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q031.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問31：ERPシステム。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "主に営業活動を助ける機能です。",
      "イ": "例えば、注文が入ると在庫や会計にも同じ情報が届くようにします。",
      "ウ": "供給網を全体で管理する考え方です。",
      "エ": "顧客に合わせた対応に使います。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q32",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 32,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "個人の活動記録"
    ],
    "difficulty": 3,
    "question": "公共交通機関での移動履歴，Webサイトでの商品検索履歴，SNSやブログで発信したデータなど，個人の活動を記録する技術，又は記録そのものを表す用語として，最も適切なものはどれか。",
    "choices": {
      "ア": "アクティビティ",
      "イ": "トランザクション",
      "ウ": "ライフログ",
      "エ": "レコードキーピング"
    },
    "answer": "ウ",
    "explanation": "ウのライフログは、移動、検索、投稿など、個人の日々の行動を時間に沿って記録したものです。アのアクティビティは活動そのもの、イのトランザクションは取引や一まとまりの処理、エのレコードキーピングは記録の保管・管理を指します。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=15)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q032.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問32：個人の活動記録。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "活動そのものを表す一般的な言葉です。",
      "イ": "購入などの取引や、一まとまりの処理を指します。",
      "ウ": "例えば、交通機関での移動や商品を探した履歴など、その人の生活で行ったことを記録します。",
      "エ": "記録を作って保管することを広く表します。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q33",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 33,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "レベル3の自動運転"
    ],
    "difficulty": 3,
    "question": "自動運転の水準は，一般的に“レベル1”から“レベル5”に分けられている。“条件付運転自動化”と呼ばれる“レベル3”が示す自動運転の水準に関する記述として，最も適切なものはどれか。",
    "choices": {
      "ア": "運転の主体はシステムであり，人間が運転する必要はないが，システムによる自動運転の継続が難しい場合は，人間が運転しなければならない。",
      "イ": "運転の主体はシステムであり，人間が運転する必要はないので，ハンドルやペダルなどの運転装置は不要だが，自動運転できる地域は限られる。",
      "ウ": "運転の主体は人間であり，高速道路で車線を維持しながら前の自動車に付いて走る機能のように，ハンドルと加減速の操作をシステムが支援する。",
      "エ": "運転の主体は人間であり，自動ブレーキや急発進防止システムのように，前方又は後方の状況によって，システムが運転の一部を支援する。"
    },
    "answer": "ア",
    "explanation": "アのレベル3では、決められた条件の下ではシステムが運転を担い、続行が困難で引継ぎを求められた場合は人が運転します。イは限られた条件内で人の対応を前提としない自動運転の説明です。ウは操舵と加減速の両方を支援し、エは運転の一部を支援しますが、どちらも主体は人です。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=15)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q033.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問33：レベル3の自動運転。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "レベル3では、決められた条件ではシステムが運転します。条件を外れるなどして引継ぎを求められたら、人が対応します。",
      "イ": "人の引継ぎを前提にしない、レベル4の考え方です。",
      "ウ": "操舵と加減速の両方を支援しますが、監視と運転の主体は人です。",
      "エ": "操舵か加減速の一方を支援するレベル1に当たります。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q34",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 34,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "目標利益に必要な追加販売数"
    ],
    "difficulty": 3,
    "question": "ある商品を5,000個販売したところ，売上げが6,000万円，利益が400万円となった。商品1個当たりの変動費が7,000円であるとき，利益を1,000万円以上にするためには，少なくともあと何個販売すればよいか。",
    "choices": {
      "ア": "500",
      "イ": "1,200",
      "ウ": "6,200",
      "エ": "7,500"
    },
    "answer": "イ",
    "explanation": "単価は6,000万円÷5,000個＝12,000円です。変動費7,000円を引くと追加販売1個につき利益は5,000円増えます。目標までの差は1,000－400＝600万円なので、必要なのは600万円÷5,000円＝1,200個でイです。アの500個では250万円しか増えません。ウの6,200個は既に売った5,000個を含む累計で、エの7,500個は追加数として必要数を超えます。\n\n固定費が変わらないので、追加の販売では単価から変動費を引いた1個当たりの5,000円が、そのまま利益の増分になります。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=15)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q034.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問34：目標利益に必要な追加販売数。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "isCalculation": true,
    "choiceExplanations": {
      "ア": "500個では5,000円×500＝250万円しか増えず、利益は650万円です。",
      "イ": "利益を600万円増やすには、600万円÷5,000円/個＝1,200個が必要です。",
      "ウ": "6,200個は既に売った5,000個を加えた累計です。問われているのは追加分です。",
      "エ": "7,500個を追加すると必要な600万円を超えて利益が増えるので、最小の個数ではありません。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q35",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 35,
    "type": "multiple-choice",
    "category": "ストラテジ",
    "topicTags": [
      "マーケティング戦略"
    ],
    "difficulty": 3,
    "question": "マーケティング戦略の策定プロセスのうち，自社製品の差別化ポイントを明確化するものはどれか。",
    "choices": {
      "ア": "セグメンテーション",
      "イ": "ターゲティング",
      "ウ": "プロモーション",
      "エ": "ポジショニング"
    },
    "answer": "エ",
    "explanation": "エのポジショニングでは、顧客から見て競合とどこが異なるかを明確にし、市場での位置付けを決めます。アのセグメンテーションは市場を分けること、イのターゲティングは狙う市場を選ぶこと、ウのプロモーションは認知や購買を促す活動です。\n\n例えば、安さを売りにするか、長く使えることを売りにするかなど、他社にはないと感じてもらいたい価値を決めます。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=16)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q035.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問35：マーケティング戦略。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "年齢や利用目的などで、顧客の集団を分けます。",
      "イ": "分けた顧客の中で、主にどの集団を狙うか決めます。",
      "ウ": "広告などで商品のことを知ってもらう活動です。",
      "エ": "例えば、安さを売りにするか、長く使えることを売りにするかなど、他社にはないと感じてもらいたい価値を決めます。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q36",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 36,
    "type": "multiple-choice",
    "category": "マネジメント",
    "topicTags": [
      "ITサービスを利用できた時間の割合"
    ],
    "difficulty": 3,
    "question": "合意したサービス提供時間帯のうち，実際に顧客がITサービスを利用できた時間の割合で表されるものはどれか。",
    "choices": {
      "ア": "可用性",
      "イ": "機能性",
      "ウ": "効率性",
      "エ": "使用性"
    },
    "answer": "ア",
    "explanation": "合意したサービス時間のうち、利用できた時間が占める割合は、アの可用性を測る指標です。イの機能性は必要な機能が備わるか、ウの効率性は性能と資源の使用量、エの使用性は利用者にとっての使いやすさを見ます。\n\n例えば営業時間の中で、障害で使えない時間があると、この割合は下がります。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=17)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q036.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問36：ITサービスを利用できた時間の割合。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "例えば営業時間の中で、障害で使えない時間があると、この割合は下がります。",
      "イ": "利用者が必要な機能を備えているかという観点です。",
      "ウ": "処理に使う時間や機器の資源が適切かという観点です。",
      "エ": "利用者が操作を覚えやすく、使いやすいかという観点です。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q37",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 37,
    "type": "multiple-choice",
    "category": "マネジメント",
    "topicTags": [
      "ITサービスの品質に関する合意と管理活動"
    ],
    "difficulty": 3,
    "question": "ITサービスマネジメントに関して，次の記述中のa，bに入れる字句の適切な組合せはどれか。",
    "choices": {
      "ア": "a：NDA，b：SCM",
      "イ": "a：NDA，b：SLM",
      "ウ": "a：SLA，b：SCM",
      "エ": "a：SLA，b：SLM"
    },
    "answer": "エ",
    "explanation": "サービス品質について利用者と提供者が結ぶ合意書aはSLAです。その達成状況を測り、維持・改善する活動bはSLMなのでエです。アとイのNDAは秘密保持の契約であり、アとウのSCMは供給網を管理する活動です。\n\n例えばSLAで稼働率の水準を合意し、SLMで実績を測って未達の原因を確認し、サービスを改善します。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=17)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q037.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問37：ITサービスの品質に関する合意と管理活動。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "NDAは秘密保持契約、SCMは供給網の管理で、合意書とサービス管理活動の双方が別です。",
      "イ": "維持改善を指すSLMは合っていますが、NDAは利用者とのサービス水準の合意ではありません。",
      "ウ": "合意書はSLAですが、SCMは調達や物流などの供給網管理です。",
      "エ": "SLAでサービス水準を合意し、SLMで測定・報告しながらその水準を維持・改善します。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q38",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 38,
    "type": "multiple-choice",
    "category": "マネジメント",
    "topicTags": [
      "情報セキュリティ監査"
    ],
    "difficulty": 3,
    "question": "情報セキュリティ監査の説明として，最も適切なものはどれか。",
    "choices": {
      "ア": "一定の基準に基づいてITシステムの利活用に係る検証・評価を行い，ガバナンスの適切性などに対する保証や改善のための助言を行うもの",
      "イ": "コンピュータの盗難や不正な持出しを物理的に防止し，情報セキュリティを確保するためのツール",
      "ウ": "組織体の価値及び組織体への信頼を向上させるために，組織体におけるITシステムの利活用のあるべき姿を示すIT戦略と方針の策定及びその実現のための活動",
      "エ": "組織の情報資産に関わるリスクマネジメントが効果的に実施されているかどうかの検証又は評価"
    },
    "answer": "エ",
    "explanation": "エは情報資産に関するリスクへの対策が有効に行われているかを検証する情報セキュリティ監査です。アはITの利活用やガバナンスを対象とするシステム監査、イは物理的な盗難防止策、ウは経営としてIT戦略・方針を策定し実行する活動です。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=18)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q038.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問38：情報セキュリティ監査。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "情報セキュリティに限らない、幅広いシステム監査です。",
      "イ": "盗難を防止する物理的な対策を実施する活動です。",
      "ウ": "企業全体のITの方針を決め、実行する経営上の活動です。",
      "エ": "情報資産には、例えば顧客の記録があります。対策を決め、実行し、問題を見直しているかを証拠から確認します。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q39",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 39,
    "type": "multiple-choice",
    "category": "マネジメント",
    "topicTags": [
      "アジャイルモデル"
    ],
    "difficulty": 3,
    "question": "ソフトウェア開発モデルであるアジャイルモデルの特徴に関して，次の記述中のa，bに入れる字句の適切な組合せはどれか。",
    "choices": {
      "ア": "a：課題を改善，b：開発工程で生じる種々の変更に迅速に対応",
      "イ": "a：課題を改善，b：開発工程を順に実施",
      "ウ": "a：特徴を継承，b：開発工程で生じる種々の変更に迅速に対応",
      "エ": "a：特徴を継承，b：開発工程を順に実施"
    },
    "answer": "ア",
    "explanation": "アジャイルは短い周期で作って確認し、途中の変更に迅速に対応することで従来の方式の課題を改善するため、アです。イとエの「開発工程を順に実施」はウォーターフォールの特徴です。ウとエの「特徴を継承」は、短い周期で変更を取り込む狙いと合いません。\n\n短い周期で動くものを作り、利用者からの反応を次の周期の優先順位や設計に反映します。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=18)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q039.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問39：アジャイルモデル。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "従来方式で変更しにくかった課題を、短い反復と素早いフィードバックで改善します。",
      "イ": "課題の改善は合いますが、工程を一方向に順番に進めるのはウォーターフォール型の説明です。",
      "ウ": "変更への迅速な対応は合いますが、従来方式の特徴をそのまま継承する考え方ではありません。",
      "エ": "工程を順番に実施して特徴を継承するという組合せでは、反復で変更を取り込む特徴を表せません。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q40",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 40,
    "type": "multiple-choice",
    "category": "マネジメント",
    "topicTags": [
      "変更管理委員会"
    ],
    "difficulty": 3,
    "question": "変更管理委員会が設置されているプロジェクトで変更要求が発生した場合の記述として，最も適切なものはどれか。",
    "choices": {
      "ア": "変更管理委員会では，プロジェクトに関わるステークホルダ以外の第三者によって変更要求が審議される。",
      "イ": "変更管理委員会は，コストの増加や期日の延期を理由に変更要求を却下してよい。",
      "ウ": "変更管理委員会は，スコープに変更が発生しない範囲で変更要求を受け付けなければならない。",
      "エ": "変更要求は，全てプロジェクトマネージャが承認した後に変更管理委員会で審議される。"
    },
    "answer": "イ",
    "explanation": "変更管理委員会は費用や日程などへの影響を評価し、許容できない場合は却下できるのでイです。アのように審議者が第三者に限られるわけではなく、ウのようにスコープ変更を伴わないものだけを扱うわけでもありません。エは全件の事前承認をプロジェクトマネージャに求めている点が誤りです。\n\n例えば小さな機能の追加でも、多くの費用が必要なら、期待する効果と比べて見送ることができます。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=19)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q040.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問40：変更管理委員会。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "関係者も委員会で変更の影響を検討できます。",
      "イ": "例えば小さな機能の追加でも、多くの費用が必要なら、期待する効果と比べて見送ることができます。",
      "ウ": "作業の範囲に影響する要求も審議の対象になります。",
      "エ": "決められた手続で、委員会に承認や却下を判断する役割があります。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q41",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 41,
    "type": "multiple-choice",
    "category": "マネジメント",
    "topicTags": [
      "スケジュール作成の技法"
    ],
    "difficulty": 3,
    "question": "システム開発プロジェクトで使用される技法のうち，スケジュール作成に用いる技法として，適切なものだけを全て挙げたものはどれか。",
    "choices": {
      "ア": "a，b",
      "イ": "a，d",
      "ウ": "b，c",
      "エ": "c，d"
    },
    "answer": "エ",
    "explanation": "cのクリティカルパス法は全体日程を決める作業の経路を求め、dのプレシデンスダイアグラム法は作業の前後関係を表します。どちらも日程作成に使うのでエです。アとイに含まれるaのDFDはデータの流れを表します。アとウに含まれるbの回帰分析は変数の関係を推定します。\n\n作業の依存関係を図にした上で、最も所要時間の長い経路を求めると、プロジェクト全体の日程を判断できます。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=19)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q041.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問41：スケジュール作成の技法。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "DFDはデータの流れを示し、回帰分析は変数同士の関係を推定します。",
      "イ": "dは作業の前後関係を表す技法ですが、aのDFDは日程を表す技法ではありません。",
      "ウ": "cは全体の日程を決める経路を特定しますが、bの回帰分析はスケジュール作成技法ではありません。",
      "エ": "cで全体日程を決める経路を求め、dで作業間の依存関係を図にできます。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q42",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 42,
    "type": "multiple-choice",
    "category": "マネジメント",
    "topicTags": [
      "配線用空間を設けた床"
    ],
    "difficulty": 3,
    "question": "床下にネットワーク配線などのために一定の高さの空間をとり，容易に取り外しが可能なパネルを床板として並べたものはどれか。",
    "choices": {
      "ア": "フリーアクセスフロア",
      "イ": "フリーアドレス",
      "ウ": "フリースペース",
      "エ": "フリースポット"
    },
    "answer": "ア",
    "explanation": "アのフリーアクセスフロアは床を二重にし、その下に配線を通す空間を確保します。イのフリーアドレスは座席を固定しない運用、ウのフリースペースは用途を固定しない空間、エのフリースポットは利用者に無線LAN接続を提供する場所などを指します。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=19)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q042.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問42：配線用空間を設けた床。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "床を二重にして、間を通る電源や通信の線を、必要な場所の床板を外して管理できます。",
      "イ": "作業する人が固定の席を持たず、空いている席を使います。",
      "ウ": "使い道を固定せずに使える空間を指します。",
      "エ": "無線LANを使える場所などを指します。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q43",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 43,
    "type": "multiple-choice",
    "category": "マネジメント",
    "topicTags": [
      "組織間のけん制"
    ],
    "difficulty": 3,
    "question": "営業部門の営業員が出張する際の出張旅費の手続に関して，組織間でけん制を日常的に実施している状況の記述として，最も適切なものはどれか。",
    "choices": {
      "ア": "営業員が出張後に経理部門に提出した旅費精算の書類と証票類について，経理担当者が適切な内容であることを審査し，経理課長が承認する。",
      "イ": "営業員が出張後に旅費の精算を行い，上長が承認を行う。経理部門では承認済みであるので支払を行う。",
      "ウ": "営業員は出張の事前申請を行って上長の承認を得た後に，切符や宿泊施設の手配を旅行会社に依頼する。",
      "エ": "会計年度における営業部門の旅費精算の書類と証票類から，監査人がサンプリングして，営業員の処理内容の適切性を確認する。"
    },
    "answer": "ア",
    "explanation": "アでは営業員が申請した旅費の根拠を別部門の経理が審査・承認するため、精算のたびに組織間のけん制が働きます。イでは経理が内容を独立に確認せず、ウの旅行会社は予約の手配をするだけです。エは後から抽出して行う監査です。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=20)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q043.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問43：組織間のけん制。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "営業部門から出た申請を、別の経理部門で審査することが、組織間のけん制です。",
      "イ": "経理部門に申請内容を独立して審査する手順がありません。",
      "ウ": "旅費の内容を別の部門が審査する例ではありません。",
      "エ": "監査の点検で、日々の精算に組み込まれたけん制とは異なります。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q44",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 44,
    "type": "multiple-choice",
    "category": "マネジメント",
    "topicTags": [
      "早い段階で要求を確認する開発モデル"
    ],
    "difficulty": 3,
    "question": "システム開発の早い段階で，目に見える形で利用者の要求が確認できるように確認用のソフトウェアを作成するソフトウェア開発モデルとして，最も適切なものはどれか。",
    "choices": {
      "ア": "アジャイル",
      "イ": "ウォーターフォール",
      "ウ": "スパイラル",
      "エ": "プロトタイピング"
    },
    "answer": "エ",
    "explanation": "エのプロトタイピングでは、完成前に試作品を利用者に触ってもらい、要求の不足や認識のずれを見つけます。アは短い周期で動く製品を改善する開発、イは工程を順に進める開発、ウはリスクを評価しながら開発を反復するモデルです。\n\n試作品を用意して使ってもらうと、例えばボタンの位置や、入力に必要な項目の不足を早めに確かめられます。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=20)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q044.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問44：早い段階で要求を確認する開発モデル。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "小さい単位で開発と確認を繰り返し、変更を取り込みやすくします。",
      "イ": "要件を決め、設計などの工程を順番に進めます。",
      "ウ": "開発を何周かに分け、各周で危険や課題を見ながら進めます。",
      "エ": "試作品を用意して使ってもらうと、例えばボタンの位置や、入力に必要な項目の不足を早めに確かめられます。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q45",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 45,
    "type": "multiple-choice",
    "category": "マネジメント",
    "topicTags": [
      "プロジェクト指標の計算"
    ],
    "difficulty": 3,
    "question": "計画時の予算が2,000万円で，40日間で100本のプログラムを作成するプロジェクトがある。プロジェクトが20日経過した時点で全体の40%である40本のプログラムが完成し，1,000万円のコストが掛かった。プロジェクトの指標を次の評価式で算出する場合，プロジェクトの指標として適切な組合せはどれか。ここで，各プログラムの作成に必要な日数及びコストは全て同一で，プロジェクト期間中は常に同じ量の作業が実施されるものとする。",
    "choices": {
      "ア": "スケジュール：80%，コスト：125%",
      "イ": "スケジュール：80%，コスト：100%",
      "ウ": "スケジュール：90%，コスト：125%",
      "エ": "スケジュール：90%，コスト：100%"
    },
    "answer": "ア",
    "explanation": "20日目の完成見込みは100×20÷40＝50本で、実績40本からスケジュール指標は40÷50×100＝80%です。40本分の計画費用は2,000万円×40÷100＝800万円なので、コスト指標は1,000÷800×100＝125%です。よってアです。イとエの100%は実績が計画より200万円多いことを反映せず、ウとエの90%は50本に対する40本の割合ではありません。\n\nこのコスト指標の分母は「20日目までの予定額」ではなく「実際に完了した40本分の予算額」です。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=21)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q045.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問45：プロジェクト指標の計算。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "isCalculation": true,
    "choiceExplanations": {
      "ア": "スケジュールは40÷50＝80％です。コストは1,000万円÷800万円＝125％です。",
      "イ": "80％は合っていますが、同じ40本分で費用を比べると800万円に対して1,000万円なので100％にはなりません。",
      "ウ": "125％は合っていますが、40本は予定50本の80％です。",
      "エ": "90％では実績40本と予定50本が合いません。また40本の予算は800万円なのでコストも100％ではありません。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q46",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 46,
    "type": "multiple-choice",
    "category": "マネジメント",
    "topicTags": [
      "本番環境へのインストールを行う工程"
    ],
    "difficulty": 3,
    "question": "開発が完了したソフトウェアを本番環境にインストールする手順を明確にし，それを実施する工程として，適切なものはどれか。",
    "choices": {
      "ア": "ソフトウェア統合",
      "イ": "ソフトウェア導入",
      "ウ": "妥当性確認",
      "エ": "利用者教育"
    },
    "answer": "イ",
    "explanation": "イのソフトウェア導入では、完成したものを本番環境に配置して使える状態にします。アの統合は開発した構成要素を組み合わせる作業、ウの妥当性確認は利用目的に合うことを確かめる作業、エの利用者教育は操作などを利用者に教える活動です。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=21)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q046.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問46：本番環境へのインストールを行う工程。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "作った部品を組み合わせて、一つのものとして動かす工程です。",
      "イ": "開発が終わったものを、現在の利用者が実際に使う環境に設置します。",
      "ウ": "実際の利用目的に合っているかを確かめます。",
      "エ": "導入した仕組みの使い方を利用者が学ぶための活動です。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q47",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 47,
    "type": "multiple-choice",
    "category": "マネジメント",
    "topicTags": [
      "使用性を考慮するインタフェース"
    ],
    "difficulty": 3,
    "question": "利用者が銀行のATMのパネルを操作して入金処理を行う。この操作の要件を定義するときに，ソフトウェア開発の品質特性である使用性を考慮すべきインタフェースとして，最も適切なものはどれか。",
    "choices": {
      "ア": "OSとパネルのインタフェース",
      "イ": "ソフトウェア間のインタフェース",
      "ウ": "ハードウェアとOSのインタフェース",
      "エ": "利用者とパネルのインタフェース"
    },
    "answer": "エ",
    "explanation": "使用性を考える対象は、利用者が表示を読み、操作して目的を達成するエの利用者とパネルの接点です。アはOSとパネルの接続、イはソフトウェア間の通信など、ウはハードウェアとOSのやり取りを扱い、利用者が直接操作する部分ではありません。\n\n操作の理解しやすさは、ボタンの文言や入金手順、エラー時の案内など、利用者に見える部分で確かめます。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=22)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q047.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問47：使用性を考慮するインタフェース。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "OSとパネルは画面や入力信号を処理する内部の接点です。",
      "イ": "プログラム同士の連携は、利用者が画面を理解して操作する場面とは別です。",
      "ウ": "ハードウェアとOSの接続は装置の制御に関わります。",
      "エ": "利用者が直接触れるパネルの表示や操作順を決める場面なので、使用性を考慮します。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q48",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 48,
    "type": "multiple-choice",
    "category": "マネジメント",
    "topicTags": [
      "プロジェクトのスコープ"
    ],
    "difficulty": 3,
    "question": "顧客から委託されたシステム開発プロジェクトのスコープの対象として，適切なものだけを全て挙げたものはどれか。",
    "choices": {
      "ア": "a",
      "イ": "a，b",
      "ウ": "b，c",
      "エ": "c"
    },
    "answer": "ア",
    "explanation": "プロジェクトのスコープは、作る成果物や、そのために必要な作業の範囲です。aが直接該当するのでアです。イとウに含まれるbの市販ツールは作業に使う道具です。ウとエに含まれるcは顧客が作った文書で、スコープを決める際の入力資料です。\n\nスコープの定義によって、プロジェクトが責任を持つ納品物と作業を明確にします。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=22)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q048.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問48：プロジェクトのスコープ。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "aは作成する成果物や、それを完成させるための作業の範囲に当たります。",
      "イ": "bの市販ツールは、作業に用いる手段です。",
      "ウ": "bは作業用の道具、cは顧客からの入力資料で、aのようなプロジェクトの成果物や作業ではありません。",
      "エ": "cの顧客作成文書は、スコープを検討するための資料です。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q49",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 49,
    "type": "multiple-choice",
    "category": "マネジメント",
    "topicTags": [
      "チャットボット導入の効果"
    ],
    "difficulty": 3,
    "question": "クラウドサービスを提供するA社では，操作に関する質問に対して，サービスデスクのオペレーターが電話で対応するだけでなく，ホームページ上にFAQを公開している。サービスデスクの受付時間は午前9時から午後6時までである。このたびサービスデスクのサービスレベルを向上させるために，顧客向けのチャットボットを導入することにした。チャットボット導入の効果として，最も適切なものはどれか。",
    "choices": {
      "ア": "オペレーターのチャットのスキルが向上する。",
      "イ": "オペレーターの電話対応のスキルが向上する。",
      "ウ": "問合せの受付時間を拡大することが可能になる。",
      "エ": "ホームページ上に掲載しているFAQの内容が充実する。"
    },
    "answer": "ウ",
    "explanation": "チャットボットは人が勤務していない時間帯にも自動で応答できるため、ウのように受付時間を広げられます。アのチャット対応力とイの電話対応力は人の技能に関わり、エのFAQの充実には掲載情報の見直しが必要です。\n\n自動対応で基本的な問い合わせを受け付け、オペレーターが必要な案件は勤務時間中の対応に引き継げます。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=23)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q049.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問49：チャットボット導入の効果。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "ボットが自動応答するだけでは、オペレーター本人のチャット技能が上がるとは限りません。",
      "イ": "自動応答の導入と、オペレーターの電話対応の訓練は別の施策です。",
      "ウ": "人が対応していない夜間などにも自動で受け付けられるので、受付時間を拡大できます。",
      "エ": "FAQの内容を充実させるには、質問の分析や回答の追記といった別の作業が必要です。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q50",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 50,
    "type": "multiple-choice",
    "category": "マネジメント",
    "topicTags": [
      "チャットボット"
    ],
    "difficulty": 3,
    "question": "チャットボットの説明として，最も適切なものはどれか。",
    "choices": {
      "ア": "質問に対して，ソフトウェアがリアルタイムで自動応答する仕組み",
      "イ": "センサーを搭載した機器や制御装置が直接インターネットにつながり，お互いに情報をやり取りする仕組み",
      "ウ": "人間に代わって荷物を運ぶなどの作業を行う機械的な仕組み",
      "エ": "ルール化された定型的な操作を人間の代わりにソフトウェアが自動で行う仕組み"
    },
    "answer": "ア",
    "explanation": "アは質問を受けたソフトウェアが会話形式で応答するチャットボットです。イは機器がネットワークでデータをやり取りするIoT、ウは物を運ぶなど物理的に動作するロボット、エは定型操作を自動化するRPAです。\n\n例えば窓口の営業時間を入力すると、その質問に対する返事が画面に表示されます。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=23)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q050.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問50：チャットボット。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "例えば窓口の営業時間を入力すると、その質問に対する返事が画面に表示されます。",
      "イ": "機器がネットにつながるIoTです。",
      "ウ": "荷物の運搬など物理的な作業を担うロボットの説明です。",
      "エ": "作業の手順を任せるRPAです。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q51",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 51,
    "type": "multiple-choice",
    "category": "マネジメント",
    "topicTags": [
      "システム監査人の独立性"
    ],
    "difficulty": 3,
    "question": "社内で開発及び運用を行っている経理システムの内部監査を実施するとき，システム監査人として，最も適切なものはどれか。",
    "choices": {
      "ア": "経理システムの運用担当者",
      "イ": "経理システムの開発を担当した委託会社の従業員",
      "ウ": "経理システムの利用者である経理担当者",
      "エ": "経理とITの知識を有する経営者直轄組織の従業員"
    },
    "answer": "エ",
    "explanation": "エは経理とITの知識があり、監査対象から独立した経営者直轄の組織に所属しているため適切です。アは監査するシステムを運用し、イはそのシステムを開発した委託会社に所属し、ウは業務でそのシステムを利用しています。\n\n監査人には知識・技能と独立性の両方が必要です。対象に詳しいという理由だけで選ぶと、自分の仕事を評価する関係になり得ます。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=23)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q051.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問51：システム監査人の独立性。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "運用担当者は、自ら行った管理を評価する立場になり独立性を確保しにくくなります。",
      "イ": "その会社は対象システムを開発した当事者です。",
      "ウ": "日常的にそのシステムを使う経理担当者は、監査対象業務から独立していません。",
      "エ": "対象の経理業務とITの知識があり、監査対象部門から独立した経営者直轄組織に所属します。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q52",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 52,
    "type": "multiple-choice",
    "category": "マネジメント",
    "topicTags": [
      "品質管理のシステム監査"
    ],
    "difficulty": 3,
    "question": "A社は会計システムの再構築のプロジェクトを立ち上げ，システム開発をB社に外部委託している。B社から納品される成果物の検収において，プロジェクトの品質管理に係る手続を遵守しているかどうかのシステム監査を行う監査人として，適切な者は誰か。",
    "choices": {
      "ア": "会計システムの再構築に関与しないA社の管理部門のリーダー",
      "イ": "会計システムの再構築を担当するA社のプロジェクトマネージャ",
      "ウ": "会計システムの再構築を担当するB社のシステム開発リーダー",
      "エ": "会計システムの再構築を担当するB社の品質管理責任者"
    },
    "answer": "ア",
    "explanation": "品質管理の手続を客観的に検証するには、再構築プロジェクトに関与していないアが適切です。イは発注側の管理責任者、ウは委託先の開発責任者、エは委託先の品質管理の責任者です。いずれも監査対象のプロジェクトに関わっています。\n\nこの監査で調べるのは、納品に至るまでに所定の品質管理手続が守られたかです。手続の実施に関与していない人が証拠を調べます。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=24)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q052.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問52：品質管理のシステム監査。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "再構築に関与していない管理部門のリーダーなら、発注側でも監査対象から独立しています。",
      "イ": "プロジェクトマネージャは発注者側の管理当事者です。",
      "ウ": "開発リーダーは納品するシステムを作ったチームを指揮する当事者です。",
      "エ": "品質管理責任者は、監査で遵守を確認する手続の運用に関わっています。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q53",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 53,
    "type": "multiple-choice",
    "category": "マネジメント",
    "topicTags": [
      "内部統制におけるITへの対応"
    ],
    "difficulty": 3,
    "question": "内部統制の基本的要素の一つである“ITへの対応”に関する記述として，最も適切なものはどれか。",
    "choices": {
      "ア": "ITを活用すると業務処理を迅速化でき，不注意によるミスを全て防止できる。",
      "イ": "既存のITの利用者の拡大や，使い方の変更などで組織目標を達成できるのであれば，新たなITシステムの導入やITシステムの更新を強いるものではない。",
      "ウ": "全ての業務プロセスをITで自動化することによって，業務プロセスを大幅に修正することが容易になる。",
      "エ": "組織の業務がITに大きく依存すると，内部統制の目的を達成することが難しくなる。"
    },
    "answer": "イ",
    "explanation": "イのように、既存のITの用途や利用範囲を変えて組織の目的を達成できるなら、新規導入や更新が必須とは限りません。アのように全てのミスを防げるわけではなく、ウのように自動化で変更が容易になる保証もありません。エのようにITへの依存だけで内部統制の目的を達成しにくいとは判断できず、依存に応じて統制を設計します。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=24)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q053.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問53：内部統制におけるITへの対応。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "入力の間違いや設定の誤りは起こり得ます。",
      "イ": "既存の仕組みの使い方を変えるだけで、統制の目的を満たせる場合があります。",
      "ウ": "仕組みの変更が必要になるので、必ずしも簡単にはなりません。",
      "エ": "適切な管理の下では、記録や確認を充実させることもできます。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q54",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 54,
    "type": "multiple-choice",
    "category": "マネジメント",
    "topicTags": [
      "AIによる対応時間の短縮"
    ],
    "difficulty": 3,
    "question": "あるコールセンターでは，顧客からの電話による問合せに対応するオペレーターを支援するシステムに，顧客とオペレーターの会話の音声を認識し，顧客の問合せに対する回答の候補をオペレーターのPCの画面に表示するAIを導入した。1日の対応件数は1,000件であり，問合せ内容によって二つのグループA，Bに分けた。AI導入前後の各グループの対応件数，対応時間が表のとおりであるとき，AI導入後に，1,000件の問合せに対応する時間は何%短縮できたか。",
    "choices": {
      "ア": "30",
      "イ": "40",
      "ウ": "50",
      "エ": "60"
    },
    "answer": "ア",
    "explanation": "導入前の時間を100とするとAが60、Bが40です。導入後はAが60×(1－0.50)＝30、Bは40のままなので、全体で70です。短縮率は(100－70)÷100×100＝30%でアです。イの40%はAの件数割合80%を使った値、ウの50%はAだけの短縮率、エの60%は導入前にAが占める時間の割合です。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=25)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q054.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問54：AIによる対応時間の短縮。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "isCalculation": true,
    "choiceExplanations": {
      "ア": "導入前の総時間の60％を占めるAの時間が半分になり、Bは変わりません。全体では60％×50％＝30％短縮です。",
      "イ": "件数の割合80％に半減率50％を掛けた値です。全体時間の基準には対応時間の割合60％を使います。",
      "ウ": "50％はAの時間の短縮率です。時間が変わらないBも合わせると全体の短縮率は小さくなります。",
      "エ": "60％は導入前にAが占める時間の割合であり、Aの時間が全てなくなったわけではありません。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q55",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 55,
    "type": "multiple-choice",
    "category": "マネジメント",
    "topicTags": [
      "人的資源の計画"
    ],
    "difficulty": 3,
    "question": "システム開発プロジェクトの開始に当たり，人的資源に関する計画書を作成することにした。この計画において，要員を適切に配置し，より良いパフォーマンスを得るために考慮すべき事項として，適切なものだけを全て挙げたものはどれか。",
    "choices": {
      "ア": "a",
      "イ": "a，b，c",
      "ウ": "a，c",
      "エ": "c"
    },
    "answer": "ア",
    "explanation": "必要な技能を持たない要員には教育・訓練を計画するaが適切なのでアです。bは人数を常に優先して必要な技能を確保できないおそれがあり、cは着手前に決めるべき役割と責任の確定を先送りします。イはbとc、ウはcを含み、エは不適切なcだけです。\n\n役割ごとに必要な技能を洗い出せば、着手前に、要員を交代するか訓練で補うかを判断できます。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=26)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q055.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問55：人的資源の計画。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "要員の不足技能を教育・訓練で補う計画は、必要な能力を配置することにつながります。",
      "イ": "bでは人数を技能より常に優先し、cでは役割・責任の決定を先送りしています。",
      "ウ": "aは適切ですが、cの役割・責任は着手前に決めておくべきです。",
      "エ": "開始時に役割や責任を明らかにする必要があり、後回しにするcだけでは不適切です。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q56",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 56,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "Bluetoothの省電力仕様"
    ],
    "difficulty": 3,
    "question": "Bluetoothに追加された仕様の一つであり，省電力性に優れているので，IoTシステムを長期間運用でき，送受信デバイス間の距離を知ることにも使われているものはどれか。",
    "choices": {
      "ア": "BLE",
      "イ": "IrDA",
      "ウ": "NFC",
      "エ": "PLC"
    },
    "answer": "ア",
    "explanation": "アのBLEはBluetooth Low Energyの略で、センサーなどが少ない電力で通信するためのBluetoothの仕様です。イのIrDAは赤外線、ウのNFCはごく近距離の無線通信、エのPLCは電力線を使う通信方式です。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=27)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q056.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問56：Bluetoothの省電力仕様。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "BLEはBluetooth Low Energyの略で、少ない電力で通信するBluetoothの仕様です。",
      "イ": "赤外線でデータを伝える通信です。",
      "ウ": "端末を読み取り機に近付けて使う近距離の通信です。",
      "エ": "電気を送る電力線を通信にも使います。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q57",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 57,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "HTTPプロキシサーバ"
    ],
    "difficulty": 3,
    "question": "HTTPプロキシサーバの機能に関する記述として，適切なものはどれか。",
    "choices": {
      "ア": "IPアドレス割当て要求をPCから受け付けて，割り当てるグローバルIPアドレスを返す。",
      "イ": "PCから，インターネット上のWebサーバへの接続要求を中継役として受けて，PCに代わって当該のWebサーバに接続し，送受信データを中継する。",
      "ウ": "WebサーバのURLに対応するIPアドレスを求める要求をPCから受け付けて，そのIPアドレスを返す。",
      "エ": "Webサーバのコンテンツが検索結果の上位に表示されるように，そのWebサーバが管理するコンテンツを書き換える。"
    },
    "answer": "イ",
    "explanation": "イのHTTPプロキシは、クライアントに代わってWebサーバに接続し、HTTPの要求と応答を中継します。アはIPアドレスの割当て、ウはURLに含まれる名前からIPアドレスを調べる名前解決、エは検索順位を意識したWebコンテンツの調整です。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=27)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q057.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問57：HTTPプロキシサーバ。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "端末が自分のIPアドレスなどを受け取るのはDHCPの役割です。この時点では、閲覧先のWebサーバに対するHTTP要求を中継していません。",
      "イ": "クライアントの代わりにWebサーバへ要求を送り、受け取った応答をクライアントへ返します。",
      "ウ": "ホスト名に対応するIPアドレスを調べるDNSの役割です。",
      "エ": "検索順位を意識した掲載内容の変更は、サイト運営側が行う施策です。HTTPプロキシの役割は、PCと閲覧先のWebサーバの間で要求と応答を中継することです。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q58",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 58,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "DNS"
    ],
    "difficulty": 3,
    "question": "DNSの説明として，適切なものはどれか。",
    "choices": {
      "ア": "IPネットワークに接続しようとするコンピュータに，IPアドレスなどを自動的に割り当てるプロトコルである。",
      "イ": "ブラウザとWebサーバ間の通信を暗号化して，セキュリティを高めるために利用されるプロトコルである。",
      "ウ": "ホスト名やドメイン名と，IPアドレスを対応付ける仕組みである。",
      "エ": "ホスト名やドメイン名と，MACアドレスを対応付ける仕組みである。"
    },
    "answer": "ウ",
    "explanation": "ウのDNSは、ホスト名やドメイン名をIPアドレスなどの情報に対応付けます。アのIPアドレスなどの自動割当てはDHCPです。イはHTTPSによるWeb通信の保護で、エのMACアドレスは設問のDNSが名前に対応付けるIPアドレスとは異なります。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=28)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q058.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問58：DNS。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "ネットワークの機器にIPアドレスなどの設定を配るDHCPの役割です。",
      "イ": "ブラウザがHTTPSでWebサーバとやり取りするとき、通信の保護を担うのはTLSです。DNSが担当するのは、接続先の名前に対応する情報の参照です。",
      "ウ": "ブラウザはURLから接続先のホスト名を取り出し、DNSに問い合わせてIPアドレスを得ます。そのIPアドレスを使ってWebサーバに接続します。",
      "エ": "たとえばIPv4の同じリンク上でIPアドレスに対応するMACアドレスを調べるのはARPです。設問のDNSはホスト名をIPアドレスに対応付けます。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q59",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 59,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "ISMSの内部監査"
    ],
    "difficulty": 3,
    "question": "ISMSにおける内部監査に関する記述のうち，適切なものはどれか。",
    "choices": {
      "ア": "JIS Q 27001の要求事項及び組織自体が規定した要求事項によって定める監査基準への適合性だけでなく，ISMS活動の組織に対する有効性も判定する。",
      "イ": "JIS Q 27001の要求事項ではなく，組織自体が規定した要求事項を監査基準とする。",
      "ウ": "内部監査の実施のためのプログラムを確立するときには，前回の内部監査の結果は考慮しない。",
      "エ": "不定期かつ抜き打ちでの実施を原則とする。"
    },
    "answer": "ア",
    "explanation": "アの内部監査では、JIS Q 27001と組織自身の要求事項への適合性を確認し、ISMSが有効に運用されているかも評価します。イは規格の要求を除外しており、ウは監査計画で前回の結果を利用しない点が誤りです。エの抜き打ち監査だけを原則とするのではなく、計画した間隔で行います。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=28)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q059.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問59：ISMSの内部監査。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "規格と組織自身の要求を満たすかという適合性に加え、手順が実際に機能しているかも確かめます。例えばアクセス権の点検手順と、その実施記録の両方を確認します。",
      "イ": "組織が独自に設定した要求事項も監査しますが、ISMSが準拠すべきJIS Q 27001の要求事項も監査基準に含まれます。",
      "ウ": "前回の監査で判明した不適合や改善点は、次回の重点や監査頻度を決める材料になります。過去の指摘を外すと、是正が機能しているかを追えません。",
      "エ": "監査プログラムで実施時期と頻度を定め、計画した間隔で監査します。抜き打ちの有無で内部監査を定義するわけではありません。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q60",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 60,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "FTP"
    ],
    "difficulty": 3,
    "question": "TCP/IPネットワークで用いられるプロトコルであるFTPの役割として，適切なものはどれか。",
    "choices": {
      "ア": "正確な現在時刻を取得する。",
      "イ": "電子メールを転送する。",
      "ウ": "ネットワーク接続に必要なIPアドレスなどの情報を自動的に割り当てる。",
      "エ": "ファイルをPC間で転送する。"
    },
    "answer": "エ",
    "explanation": "エのFTPはFile Transfer Protocolの略で、ネットワークを通じてファイルを送受信します。アの時刻同期にはNTP、イの電子メールの転送にはSMTP、ウのIPアドレスなどの自動割当てにはDHCPを使います。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=28)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q060.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問60：FTP。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "ネットワークで時刻を合わせるにはNTPなどを使います。",
      "イ": "メールを届ける通信ではSMTPが代表的です。",
      "ウ": "DHCPはIPアドレスなどを機器に自動で割り当てます。",
      "エ": "FTPはネットワーク上の機器同士でファイルを送受信するプロトコルです。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q61",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 61,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "トランザクション"
    ],
    "difficulty": 3,
    "question": "DBMSのトランザクションに関する記述として，適切なものはどれか。",
    "choices": {
      "ア": "あるデータベースの内容を他のデータベースに複製し，内容の同期をとる。",
      "イ": "データベースに対して行った操作を，順次記録する。",
      "ウ": "データベースに対する一連の処理が全て成功したら変更結果を確定し，途中で失敗したら処理前の状態に戻す。",
      "エ": "データベースの表の索引を作成し，検索時には索引を使用する。"
    },
    "answer": "ウ",
    "explanation": "ウのトランザクションは、一連の処理をひとまとまりとして扱い、すべて成功すれば確定し、途中で失敗すれば巻き戻します。アはレプリケーション、イは操作のログ記録、エは検索を高速化するインデックスの利用です。\n\n例えば送金は、片方から引く操作と、相手の残高に足す操作の組です。どちらか一方だけが残らないよう、一まとまりで扱います。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=29)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q061.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問61：トランザクション。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "同じデータを複数の機器に置き、更新を同期するレプリケーションです。",
      "イ": "操作や出来事を後から追えるよう記録するログの説明です。",
      "ウ": "例えば送金は、片方から引く操作と、相手の残高に足す操作の組です。どちらか一方だけが残らないよう、一まとまりで扱います。",
      "エ": "インデックスは検索を速くする索引で、一連の更新をまとめる仕組みではありません。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q62",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 62,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "仮想記憶方式"
    ],
    "difficulty": 3,
    "question": "OSの仮想記憶方式に関する次の記述中のa～cに入れる字句の適切な組合せはどれか。",
    "choices": {
      "ア": "a：主記憶，b：物理的，c：論理的",
      "イ": "a：主記憶，b：論理的，c：物理的",
      "ウ": "a：補助記憶，b：物理的，c：論理的",
      "エ": "a：補助記憶，b：論理的，c：物理的"
    },
    "answer": "ア",
    "explanation": "仮想記憶は、搭載された主記憶の物理的な容量に直接制約されない論理的なアドレス空間を、プログラムに提供します。よってアです。イとエは物理的な容量と論理的な空間の関係を逆にしています。ウとエの補助記憶装置は、主記憶に収まりきらない内容を退避させる先などに使います。\n\nプログラムの論理アドレスと実際の主記憶の位置は、ページ表などを使って対応付けます。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=29)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q062.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問62：仮想記憶方式。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "物理的な主記憶容量に直接制約されない論理アドレス空間を、プログラムに提供します。",
      "イ": "実装された主記憶の容量が物理的で、プログラムが見る空間が論理的です。",
      "ウ": "補助記憶は、使用していないページを退避する場所です。制約を緩める対象は主記憶の物理容量です。",
      "エ": "補助記憶を指定している上に、物理的な容量と論理アドレス空間の関係も逆です。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q63",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 63,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "データの尺度"
    ],
    "difficulty": 3,
    "question": "データの尺度を名義尺度，順序尺度，間隔尺度，比例尺度の四つに分類したとき，間隔尺度に該当するものはどれか。",
    "choices": {
      "ア": "学年",
      "イ": "血液型",
      "ウ": "時刻",
      "エ": "睡眠時間"
    },
    "answer": "ウ",
    "explanation": "同じ日の時刻なら10時と12時の差は2時間と読めますが、12時が6時の2倍という意味はありません。ウの時刻は間隔尺度です。アの学年は順序尺度、イの血液型は名義尺度、エの睡眠時間は0時間を基準に比を考えられる比例尺度です。\n\n5時と10時の差は5時間です。ただし10時を5時の2倍とは言いません。基準の0時は、時間が存在しないという意味ではないためです。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=30)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q063.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問63：データの尺度。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "設問では、低学年から高学年までの順序を表す尺度として扱います。",
      "イ": "名前で分類していて、大小の順序はありません。",
      "ウ": "5時と10時の差は5時間です。ただし10時を5時の2倍とは言いません。基準の0時は、時間が存在しないという意味ではないためです。",
      "エ": "0時間は眠らなかったことを表し、8時間は4時間の2倍です。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q64",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 64,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "RSS"
    ],
    "difficulty": 3,
    "question": "WebサイトなどでRSSの表記を見かけることがある。このRSSの説明として，適切なものはどれか。",
    "choices": {
      "ア": "Webページの統一的なデザインやレイアウトを定義するための規格",
      "イ": "Webページの見出しやリンク，要約などを記述するフォーマット",
      "ウ": "ネットワーク上にブックマークを登録することによって，利用価値の高いWebサイト情報を他の利用者と共有するサービス",
      "エ": "ブラウザとWebサーバ間で，データを暗号化して安全に送受信するためのプロトコル"
    },
    "answer": "イ",
    "explanation": "イのRSSは、Webページの更新情報を見出し、リンク、要約などの形で配信する書式です。アは表示の体裁を指定するCSS、ウはブックマークを他者と共有するサービス、エはHTTPSなどで通信を保護する説明です。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=30)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q064.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問64：RSS。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "画面の装飾や配置に使うものです。",
      "イ": "RSSを使うと、記事が更新されたかを別のアプリなどでまとめて確認できます。",
      "ウ": "利用者が選んだリンクを共有するサービスです。",
      "エ": "HTTPSは通信を保護する方式で、Webページの更新情報を配信する書式とは役割が違います。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q65",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 65,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "データ検索の高速化"
    ],
    "difficulty": 3,
    "question": "DBMSにおいて，データの検索を高速に行う目的で，必要に応じて設定して利用する情報はどれか。",
    "choices": {
      "ア": "インデックス",
      "イ": "外部キー",
      "ウ": "主キー",
      "エ": "スキーマ"
    },
    "answer": "ア",
    "explanation": "アのインデックスは、列の値をもとに該当する行の位置を探せるようにした索引で、検索の負担を減らします。イの外部キーは他の表との参照関係、ウの主キーは行の一意な識別、エのスキーマは表や列などの構造を定義します。\n\n例えば本の最後の索引で、語句からページを知るように、データベースでも値から保存された行を探しやすくします。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=30)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q065.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問65：データ検索の高速化。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "例えば本の最後の索引で、語句からページを知るように、データベースでも値から保存された行を探しやすくします。",
      "イ": "別の表の行などを参照し、表同士の関係を保ちます。",
      "ウ": "一つの表にある各行を一意に区別する値です。",
      "エ": "表の列やデータ型など、データベースの構造を定義したものです。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q66",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 66,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "関係データベースの検索"
    ],
    "difficulty": 3,
    "question": "関係データベースで管理している次の“ログイン記録”表及び“部署”表において，ログイン結果が失敗となったことのある，又は，2022年4月10日09:00:00以前にログイン結果が成功となったことのある従業員が所属する部署名だけを全て挙げたものはどれか。",
    "choices": {
      "ア": "営業部，システム部",
      "イ": "営業部，システム部，人事部",
      "ウ": "営業部，人事部",
      "エ": "システム部，人事部"
    },
    "answer": "イ",
    "explanation": "失敗は時刻を問わないので、10:00:02の001（営業部）と08:50:42などの003（人事部）が該当します。09:00:00以前の成功には、08:55:48の002（システム部）と08:53:15の003が該当します。重複を除くと三部署のイです。アは人事部、ウはシステム部、エは営業部が抜けています。\n\n「又は」なので、失敗した記録か、時刻条件を満たす成功記録が一つでもあれば、その従業員の部署を含めます。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=31)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q066.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問66：関係データベースの検索。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "営業部・システム部に加え、003は失敗や時刻条件内の成功があるので、人事部も含めます。",
      "イ": "001と003は失敗、002は08:55:48の成功で該当し、対応する三部署すべてを含めます。",
      "ウ": "002は09:00以前に成功しているので、システム部が必要です。",
      "エ": "001は時刻が条件外でも失敗の条件は満たすので、営業部も該当します。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q67",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 67,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "描画処理用のハードウェア"
    ],
    "difficulty": 3,
    "question": "3次元画像処理の高速化や，動画をなめらかにするなどの機能をもつ，描画処理のためのハードウェアはどれか。",
    "choices": {
      "ア": "CGI",
      "イ": "GPU",
      "ウ": "GUI",
      "エ": "UPS"
    },
    "answer": "イ",
    "explanation": "イのGPUは多数の計算を並行して処理でき、画像を描画するための演算を担います。アのCGIはWebサーバと外部プログラムの連携、ウのGUIは画面上の部品を使う操作方式、エのUPSは停電時の電力供給を担う装置です。\n\n画面に立体を映すには、細かい点の色や位置をたくさん計算します。この種の計算をまとめて進める装置です。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=32)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q067.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問67：描画処理用のハードウェア。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "ウェブサーバーが外部のプログラムを呼び出す仕組みです。",
      "イ": "画面に立体を映すには、細かい点の色や位置をたくさん計算します。この種の計算をまとめて進める装置です。",
      "ウ": "絵やボタンなどを使ってコンピューターを操作する方法です。",
      "エ": "停電などの際に電気を供給する装置です。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q68",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 68,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "CSIRTの活動"
    ],
    "difficulty": 3,
    "question": "CSIRTとして行う活動の例として，最も適切なものはどれか。",
    "choices": {
      "ア": "OSやアプリケーションソフトウェアのセキュリティパッチを定期的に適用する。",
      "イ": "地震や洪水などの自然災害を想定し，情報資産を守るために全社的な事業継続計画を策定する。",
      "ウ": "セキュリティ事故の発生時に影響範囲を調査して，被害拡大を防止するための対策実施を支援する。",
      "エ": "保守業者がサーバ室で作業した日に，作業員の入退出が適切に記録されていたことを監査する。"
    },
    "answer": "ウ",
    "explanation": "ウのように、セキュリティ事故が起きたときに影響範囲を調べ、被害の拡大防止を支援するのがCSIRTの活動です。アは日常のシステム保守、イは組織全体の事業継続計画、エは入退室管理に関する独立した監査です。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=32)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q068.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問68：CSIRTの活動。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "更新や保守を通じて弱点を減らす日常の運用です。",
      "イ": "事故対応も含め、重要業務の継続や復旧を組織全体で計画する活動です。",
      "ウ": "CSIRTはセキュリティ事故の影響を調べ、被害が広がらないよう関係者と連携します。",
      "エ": "決めたやり方が守られたかを確かめる監査です。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q69",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 69,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "生体認証の精度"
    ],
    "difficulty": 3,
    "question": "バイオメトリクス認証の他人受入率と本人拒否率に関する次の記述中のa，bに入れる字句の適切な組合せはどれか。",
    "choices": {
      "ア": "a：安全性，b：可用性",
      "イ": "a：安全性，b：利便性",
      "ウ": "a：利便性，b：安全性",
      "エ": "a：利便性，b：可用性"
    },
    "answer": "イ",
    "explanation": "他人受入率が低いと他人を本人と誤認することが減り、安全性が高まります。本人拒否率が低いと本人が拒否されにくく、利便性が高まるのでイです。アは誤って拒否されにくいことを可用性とし、ウは二つの効果を逆にしています。エはその両方を取り違えています。\n\n照合の基準を厳しくすると他人を誤って通しにくくなりますが、本人も拒否されやすくなるため、二つの指標を分けて考えます。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=32)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q069.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問69：生体認証の精度。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "他人受入率は安全性に関係しますが、本人の再試行などの負担は利便性の問題です。",
      "イ": "他人を通しにくいほど安全性が高まり、本人を拒否しにくいほど利便性が高まります。",
      "ウ": "他人を通す誤りは安全性に、本人を拒否する誤りは利便性に関わるので、対応が逆です。",
      "エ": "他人受入率は安全性、本人拒否率は利便性に関係します。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q70",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 70,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "パッチが有効な脅威"
    ],
    "difficulty": 3,
    "question": "情報セキュリティにおける脅威のうち，脆弱性を是正するセキュリティパッチをソフトウェアに適用することが最も有効な対策になるものはどれか。",
    "choices": {
      "ア": "総当たり攻撃",
      "イ": "ソーシャルエンジニアリング",
      "ウ": "パスワードリスト攻撃",
      "エ": "バッファオーバーフロー"
    },
    "answer": "エ",
    "explanation": "エのバッファオーバーフローは、ソフトウェアが用意した領域を超えるデータを適切に扱えない欠陥に関わるため、修正パッチの適用で対処できます。アの総当たりとウのパスワードリスト攻撃は認証を保護する対策、イのソーシャルエンジニアリングは人へのなりすましなどへの対策が必要です。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=33)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q070.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問70：パッチが有効な脅威。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "パスワードなどの照合を繰り返される問題には、試行回数を制限するなどの方法を使います。",
      "イ": "人がだまされて情報を渡す危険への対策には、別の方法で相手を確かめるなどの手続が必要です。",
      "ウ": "漏れた認証情報による被害は、サービスごとに異なるパスワードと、多要素認証で抑えます。",
      "エ": "バッファは、データを一時的に入れておく記憶の場所です。入る量を正しく確かめない欠陥があると、周囲の領域にも影響します。修正プログラムで原因の欠陥を直せます。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q71",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 71,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "携帯電話の周波数帯"
    ],
    "difficulty": 3,
    "question": "携帯電話で用いられる電波に関する次の記述中のa，bに入れる字句の適切な組合せはどれか。",
    "choices": {
      "ア": "a：高い，b：GHz",
      "イ": "a：高い，b：MHz",
      "ウ": "a：低い，b：GHz",
      "エ": "a：低い，b：MHz"
    },
    "answer": "エ",
    "explanation": "周波数が低いほど障害物の裏に回り込みやすく、設問のプラチナバンドは700～900MHz帯なのでエです。アとイの「高い」は周波数と回り込みの関係が逆です。アとウのGHzでは700～900MHzを1,000倍した範囲になってしまいます。\n\n700～900 MHzは0.7～0.9 GHzです。低い周波数では波長が長く、建物の陰などにも回り込みやすくなります。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=33)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q071.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問71：携帯電話の周波数帯。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "回り込みやすいのは低い周波数で、設問の数字の単位はMHzです。",
      "イ": "700～900 MHzの単位は合っていますが、回り込みやすいのは低い周波数です。",
      "ウ": "低い周波数の方が回り込みやすい点は合います。700～900 GHzでは桁が1,000倍違います。",
      "エ": "回り込みやすいのは周波数の低い側で、設問のプラチナバンドは700～900 MHz帯です。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q72",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 72,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "デザインの四原則"
    ],
    "difficulty": 3,
    "question": "見る人に意図が伝わりやすいデザインにするための四つの原則に関する次の記述中のa，bに入れる字句の適切な組合せはどれか。",
    "choices": {
      "ア": "a：整列，b：価値",
      "イ": "a：整列，b：対比",
      "ウ": "a：操作，b：価値",
      "エ": "a：操作，b：対比"
    },
    "answer": "イ",
    "explanation": "一定のルールに沿って要素をそろえるaは整列、大小や強弱の違いを際立たせるbは対比なのでイです。アとウの「価値」は強弱を付ける原則の名称ではなく、ウとエの「操作」は要素を規則的に配置する原則を表していません。\n\n例えば左端をそろえれば項目のまとまりが分かり、見出しだけ太く大きくすれば本文との違いが伝わります。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=34)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q072.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問72：デザインの四原則。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "配置をそろえる整列は合いますが、強弱を付ける原則は対比です。",
      "イ": "要素を一定の位置関係にそろえる整列と、差を強調する対比の組合せです。",
      "ウ": "操作は要素をそろえる原則の名前ではなく、価値も強弱を付ける原則ではありません。",
      "エ": "対比は合っていますが、一定の規則で要素を並べるのは整列です。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q73",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 73,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "Webサービスへの攻撃"
    ],
    "difficulty": 3,
    "question": "Webサービスを狙った攻撃に関する記述と攻撃の名称の適切な組合せはどれか。",
    "choices": {
      "ア": "a：DDoS攻撃，b：ゼロデイ攻撃，c：ブルートフォース攻撃",
      "イ": "a：DDoS攻撃，b：ブルートフォース攻撃，c：ゼロデイ攻撃",
      "ウ": "a：ゼロデイ攻撃，b：DDoS攻撃，c：ブルートフォース攻撃",
      "エ": "a：ゼロデイ攻撃，b：ブルートフォース攻撃，c：DDoS攻撃"
    },
    "answer": "ウ",
    "explanation": "aの修正前の脆弱性を狙う攻撃はゼロデイ、bの大量通信で提供を妨げる攻撃はDDoS、cの候補を網羅する攻撃はブルートフォースなのでウです。アとイはaをDDoSとしています。イとエはbをパスワードの試行であるブルートフォースと取り違えています。\n\n被害の種類を見分けます。修正が間に合わない脆弱性、サービスの可用性低下、認証の試行はそれぞれ異なる問題です。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=35)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q073.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問73：Webサービスへの攻撃。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "cの対応は合います。aは未修正の脆弱性、bはサービスへの大量通信に関するため、aとbが逆です。",
      "イ": "集中する通信に関するのはbです。cはパスワード候補の試行に当たります。",
      "ウ": "aは修正前の脆弱性を狙うゼロデイ、bは分散した通信によるDDoS、cは候補を試行するブルートフォースです。",
      "エ": "aは合っていますが、bは通信によるサービス妨害、cは認証に関する総当たりです。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q74",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 74,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "デジタルフォレンジックス"
    ],
    "difficulty": 3,
    "question": "デジタルフォレンジックスの説明として，適切なものはどれか。",
    "choices": {
      "ア": "コンピュータに関する犯罪や法的紛争が生じた際に，コンピュータから削除された電子メールを復元するなどして，証拠を収集し保全すること",
      "イ": "システムを実際に攻撃して脆弱性の有無を調べること",
      "ウ": "通信経路を暗号化するなどして，公衆回線をあたかも専用回線であるかのように利用すること",
      "エ": "電子メールやファイルなどのハッシュデータを本人の秘密鍵で暗号化すること"
    },
    "answer": "ア",
    "explanation": "アのデジタルフォレンジックスは、事件や紛争に備え、削除された記録などの電子的な証拠を収集・保全して分析します。イは脆弱性を検証する侵入テスト、ウは公衆回線を使う仮想専用網、エはデジタル署名に関する説明です。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=35)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q074.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問74：デジタルフォレンジックス。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "保全とは、後から確認できるように、証拠の内容や状態を適切に保存することです。",
      "イ": "危険な点があるかを調べる診断で、すでに起きたことの証拠を保つ活動とは別です。",
      "ウ": "VPNは公衆回線上に仮想的な専用網を構成する仕組みです。",
      "エ": "デジタル署名は署名者とデータの改変の有無を検証するために使います。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q75",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 75,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "半導体メモリの記憶媒体"
    ],
    "difficulty": 3,
    "question": "次の記憶媒体のうち，記憶素子として半導体メモリを用いているものだけを全て挙げたものはどれか。",
    "choices": {
      "ア": "a，b，c",
      "イ": "a，b，e",
      "ウ": "c，d，e",
      "エ": "c，e"
    },
    "answer": "ウ",
    "explanation": "半導体の記憶素子を使うのはRAM（c）、SSD（d）、USBメモリ（e）なのでウです。アとイに含まれるCD-ROM（a）とDVD-RAM（b）はディスクを光学的に読み取る記憶媒体です。エは半導体メモリを使うSSDが抜けています。\n\n揮発性のRAMと、不揮発性フラッシュを用いるSSDやUSBメモリは、どちらも半導体素子に情報を記憶します。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=36)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q075.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問75：半導体メモリの記憶媒体。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "cのRAMは該当しますが、aのCD-ROMとbのDVD-RAMはディスクを光で読み取ります。",
      "イ": "eのUSBメモリは該当しますが、CD-ROMとDVD-RAMは光ディスクです。",
      "ウ": "cのRAM、dのSSD、eのUSBメモリはすべて半導体の記憶素子を用います。",
      "エ": "RAMとUSBメモリに加え、通常フラッシュメモリを使うSSDも半導体メモリです。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q76",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 76,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "表計算の複写と参照"
    ],
    "difficulty": 3,
    "question": "商品の税込価格を計算する表計算のワークシートがある。セルB1には消費税率が入力されており，セルB4～B6には税抜価格が入力されている。セルC4～C6に税込価格を表示するために，セルC4に式を入力し，セルC5，C6に複写する。セルC4に入力する式はどれか。ここで，セルB1は，パーセント形式で表示している。",
    "choices": {
      "ア": "B$4＊(1＋B$1)",
      "イ": "B$4＊(1＋B1)",
      "ウ": "B4＊(1＋B$1)",
      "エ": "B4＊(1＋B1)"
    },
    "answer": "ウ",
    "explanation": "税込価格は税抜価格×(1＋税率)です。C4から下へ複写するとき、価格のB4はB5、B6と移動し、税率のB$1は1行目のままである必要があるのでウです。アとイは価格の行を4に固定しており、イとエは複写すると税率の参照先も移動します。\n\n縦に複写するときは、行番号の前にあるドル記号だけが行を固定します。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=36)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q076.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問76：表計算の複写と参照。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "isCalculation": true,
    "choiceExplanations": {
      "ア": "税率の行は固定できますが、B$4も固定されるので、C5・C6で同じ商品の価格を参照します。",
      "イ": "税抜価格の行は固定され、税率はC5でB2へずれます。",
      "ウ": "C5ではB5、C6ではB6を参照します。税率はB$1なので1行目に固定されます。",
      "エ": "価格は各行へずれますが、税率もB2、B3へずれてしまいます。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q77",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 77,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "不正アクセスの検知"
    ],
    "difficulty": 3,
    "question": "ネットワークやホストを監視することによって，不正アクセスや不審な通信を発見し，報告する仕組みはどれか。",
    "choices": {
      "ア": "DMZ",
      "イ": "IDS",
      "ウ": "アンチパスバック",
      "エ": "ボット"
    },
    "answer": "イ",
    "explanation": "イのIDSはネットワーク通信などを監視し、侵入の兆候を検知して通知します。アのDMZはインターネットと内部ネットワークの間に置く領域、ウのアンチパスバックは入退室の権限の使い回しを抑える仕組み、エのボットは自動で処理を実行するプログラムです。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=37)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q077.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問77：不正アクセスの検知。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "外に公開するサーバーを内部のネットワークと分けて置く領域です。",
      "イ": "組織の通信や機器の動きを見て、普段と違う動きや不正の兆候があれば知らせる仕組みです。",
      "ウ": "入室と退室の記録が対応するようにし、建物での不正な通行を防ぎます。",
      "エ": "人に代わって自動で動くプログラムなどを指します。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q78",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 78,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "擬似言語の繰返し処理"
    ],
    "difficulty": 3,
    "question": "手続calcMod3を呼び出したときの出力はどれか。",
    "choices": {
      "ア": "2",
      "イ": "3",
      "ウ": "7",
      "エ": "9"
    },
    "answer": "エ",
    "explanation": "iを1から7まで増やし、3で割った余りが0のときだけ加えます。加えるのはi＝3とi＝6で、0＋3＋6＝9を最後に出力するためエです。アの2は条件を満たす回数、イの3は途中の合計です。ウの7は最後に調べる値ですが、3で割り切れません。\n\n条件式に合う回数ではなく、条件に合うiそのものを累積する処理です。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=37)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q078.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問78：擬似言語の繰返し処理。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "isCalculation": true,
    "choiceExplanations": {
      "ア": "2はi＝3、6の2回を数えた値です。手続は回数を出力しません。",
      "イ": "3はi＝3を加えた直後の途中結果で、後で6も加えます。",
      "ウ": "7は最後のiですが、3で割ると余りが1なので加算しません。",
      "エ": "i＝3とi＝6だけが3の倍数で、合計3＋6＝9を出力します。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q79",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 79,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "サムネイル"
    ],
    "difficulty": 3,
    "question": "サムネイルの説明として，適切なものはどれか。",
    "choices": {
      "ア": "画像や文書ファイルの内容を縮小して表示したもの",
      "イ": "処理の内容や対象が分かる小さな絵や記号のこと",
      "ウ": "ネット上で利用者の分身として動作するキャラクターのこと",
      "エ": "複数のファイルを一つのファイルにまとめたもの"
    },
    "answer": "ア",
    "explanation": "アのサムネイルは、画像や文書の中身を縮小した見本です。イのアイコンはファイルや機能を示す記号、ウのアバターは利用者の分身となるキャラクター、エのアーカイブは複数のファイルを一つにまとめたものです。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=37)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q079.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問79：サムネイル。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "例えば写真を一覧で選ぶとき、写真そのものを小さく並べます。",
      "イ": "保存を示す記号のようなアイコンです。",
      "ウ": "利用者の分身として画面に出るキャラクターがアバターです。",
      "エ": "複数のファイルを保管や配布のためにまとめたアーカイブです。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q80",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 80,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "幅広い用途に適応できるAIモデル"
    ],
    "difficulty": 3,
    "question": "AIにおいて，広範囲かつ大量のデータで訓練されたものであり，ファインチューニングなどによって文章生成AIのような様々な用途に適応できる特徴をもつものを何というか。",
    "choices": {
      "ア": "アノテーション",
      "イ": "エキスパートシステム",
      "ウ": "基盤モデル",
      "エ": "畳み込みニューラルネットワーク"
    },
    "answer": "ウ",
    "explanation": "ウの基盤モデルは、大規模かつ幅広いデータで事前に学習し、指示や追加学習などで複数の用途に適応できます。アはデータへの注釈付け、イは専門家の知識などを用いて特定分野で判断するシステム、エは画像処理などに使われるニューラルネットワークの構造です。\n\n最初に多くの種類の情報で訓練し、広い用途に使える土台を作ります。その後、例えば文章の要約といった仕事に合わせて調整できます。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=38)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q080.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問80：幅広い用途に適応できるAIモデル。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "写真に名前を付けるように、学習に使うデータに説明や正解を付けます。",
      "イ": "専門家の知識や判断の決まりを利用し、特定の仕事を助けます。",
      "ウ": "最初に多くの種類の情報で訓練し、広い用途に使える土台を作ります。その後、例えば文章の要約といった仕事に合わせて調整できます。",
      "エ": "画像の近くにある点などの関係から特徴を取り出すモデルの作り方です。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q81",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 81,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "画像からの文字認識"
    ],
    "difficulty": 3,
    "question": "イメージスキャナーで読み取った紙の書類の画像から，印刷文字や手書きの文字を読み取り，テキストデータに変換する技術を何と呼ぶか。",
    "choices": {
      "ア": "CCD",
      "イ": "DVI",
      "ウ": "GPU",
      "エ": "OCR"
    },
    "answer": "エ",
    "explanation": "エのOCRは、画像中の文字を認識し、編集や検索ができる文字データに変換します。アのCCDは光を受けて画像を取り込む撮像素子、イのDVIは映像を接続する規格、ウのGPUは画像処理などのための演算装置です。\n\n紙の画像を見て、印刷や手書きの形がどの文字かを識別します。結果は検索や編集ができる文字データになります。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=38)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q081.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問81：画像からの文字認識。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "光を電気信号にして画像を得るための部品に使われます。",
      "イ": "映像信号を伝える接続の決まりです。",
      "ウ": "画像などに必要な多くの計算を処理する装置です。",
      "エ": "紙の画像を見て、印刷や手書きの形がどの文字かを識別します。結果は検索や編集ができる文字データになります。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q82",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 82,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "データベースの複製と同期"
    ],
    "difficulty": 3,
    "question": "あるコンピュータのデータベースの内容を他のコンピュータのデータベースに複製して，両者の内容が一致するように同期させるDBMSの機能はどれか。",
    "choices": {
      "ア": "アーカイブ",
      "イ": "バックアップ",
      "ウ": "レプリケーション",
      "エ": "ロールバック"
    },
    "answer": "ウ",
    "explanation": "ウのレプリケーションは、別のデータベースに複製し、その後の更新も反映して内容を同期します。アのアーカイブはデータの長期保管、イのバックアップは障害時に復元するための保存、エのロールバックは処理前の状態への巻戻しです。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=38)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q082.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問82：データベースの複製と同期。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "使う頻度の低いデータを、長く残せるように保管します。",
      "イ": "消えたり壊れたりしたデータを復元できるように、別に保存します。",
      "ウ": "データの複製を別のコンピューターに持ち、変更を続けて反映します。",
      "エ": "処理に失敗したときなどに、その変更を取り消して元の状態に戻します。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q83",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 83,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "ISMSとPDCA"
    ],
    "difficulty": 3,
    "question": "ISMSの運用にPDCAモデルを採用している組織において，サーバ監視に関する次の作業を実施する。各作業とPDCAモデルの各フェーズの組合せとして，適切なものはどれか。",
    "choices": {
      "ア": "P：(1)，D：(2)，C：(3)，A：(4)",
      "イ": "P：(1)，D：(2)，C：(4)，A：(3)",
      "ウ": "P：(1)，D：(3)，C：(2)，A：(4)",
      "エ": "P：(1)，D：(3)，C：(4)，A：(2)"
    },
    "answer": "ウ",
    "explanation": "目的と手順を定める(1)がPlan、それに従って監視する(3)がDo、結果を客観的に評価する(2)がCheck、問題を是正して監視方法を変える(4)がActなのでウです。アとイは評価を実行段階に置き、イとエは是正を評価段階に置いています。\n\n監視の結果を評価する段階と、評価で分かった問題を是正する段階とを分けます。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=39)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q083.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問83：ISMSとPDCA。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "客観的評価の(2)はCheckで、実際に監視する(3)がDoです。",
      "イ": "Doには監視そのものの(3)が入ります。手順を変える(4)は評価ではなくActです。",
      "ウ": "(1)で方針と手順を定め、(3)で実行し、(2)で評価し、(4)で是正します。",
      "エ": "PlanとDoは合っていますが、(2)の評価がCheckで、(4)の是正がActです。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q84",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 84,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "情報セキュリティ方針"
    ],
    "difficulty": 3,
    "question": "ISMSにおける情報セキュリティ方針に関する記述として，適切なものはどれか。",
    "choices": {
      "ア": "機密事項が記載されているので，伝達する範囲を社内に限定する必要がある。",
      "イ": "情報セキュリティ対策は一度実施したら終わりではないので，ISMSを継続的に改善するコミットメントを含める必要がある。",
      "ウ": "部門の特性に応じて最適化するので，ISMSを適用する組織全体ではなく，部門ごとに定める必要がある。",
      "エ": "ボトムアップを前提としているので，各職場の管理者によって承認される必要がある。"
    },
    "answer": "イ",
    "explanation": "イのように情報セキュリティ方針には、ISMSを継続的に改善するという約束を含めます。アは必要な外部の利害関係者への伝達を除外しています。ウは適用する組織全体に対する方針を部門だけに限定し、エは経営層が定める方針を現場だけで承認するとしています。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=39)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q084.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問84：情報セキュリティ方針。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "必要に応じて社外の関係者にも利用できるようにします。",
      "イ": "情報を守る仕組みを作った後も、仕事や危険の変化に合わせて、より安全に使えるように見直します。",
      "ウ": "適用する組織全体の方針を定め、各部門はそれに沿った対策を行います。",
      "エ": "全体の方針は、組織の経営を担う人が定めます。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q85",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 85,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "学習による誤り率の低下"
    ],
    "difficulty": 3,
    "question": "問題を解いて解答群の中から正解を選ぶ，あるAIシステムがある。このシステムは，1回の学習の過程を経るごとに，学習の過程の前後の比較において，誤り率が5%低下する（前回の誤り率の95%になる）。現在の正解率が30%であるとき，正解率が35%を超えるためには，少なくともあと何回の学習の過程が必要か。",
    "choices": {
      "ア": "1",
      "イ": "2",
      "ウ": "3",
      "エ": "4"
    },
    "answer": "イ",
    "explanation": "初期の誤り率は100%－30%＝70%です。1回後は70%×0.95＝66.5%で正解率33.5%なので、アの1回では不足します。2回後は66.5%×0.95＝63.175%で正解率36.825%となり、35%を超えるのでイです。ウの3回とエの4回は最少回数を超えます。\n\n低下するのは正解率ではなく誤り率です。前回の誤り率に毎回0.95を掛けてから、100％との差を取ります。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=40)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q085.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問85：学習による誤り率の低下。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "isCalculation": true,
    "choiceExplanations": {
      "ア": "1回後の誤り率は66.5％なので、正解率33.5％では35％に届きません。",
      "イ": "2回後の正解率は100％−70％×0.95²＝36.825％で、初めて35％を超えます。",
      "ウ": "3回でも35％は超えますが、2回で既に達成しています。",
      "エ": "4回まで学習する必要はなく、2回目で目標を超えます。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q86",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 86,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "画像の特徴を自動抽出する学習"
    ],
    "difficulty": 3,
    "question": "動物が写っている大量の画像から犬や猫などの特徴を自動的に抽出して，動物の種類を識別できるようにするAIの技術はどれか。",
    "choices": {
      "ア": "ラーニング",
      "イ": "アクティブラーニング",
      "ウ": "アダプティブラーニング",
      "エ": "ディープラーニング"
    },
    "answer": "エ",
    "explanation": "エのディープラーニングは、多層のニューラルネットワークを用い、画像の識別に役立つ特徴も学習します。アのラーニングは学習一般を表します。イのアクティブラーニングとウのアダプティブラーニングは、設問の多層モデルによる特徴抽出を指す名称ではありません。\n\nたくさんの画像から、色の境目や形のような特徴を学びます。それらを組み合わせ、犬か猫かを見分けるのに使います。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=40)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q086.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問86：画像の特徴を自動抽出する学習。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "eラーニングは、インターネットなどを使って人が学習する方法です。",
      "イ": "ここでのアクティブラーニングは、学習者が考えたり話し合ったりする学び方です。",
      "ウ": "人の学習の進み具合に合わせて、出す教材や問題を変えます。",
      "エ": "たくさんの画像から、色の境目や形のような特徴を学びます。それらを組み合わせ、犬か猫かを見分けるのに使います。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q87",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 87,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "CRLへの掲載条件"
    ],
    "difficulty": 3,
    "question": "PKIにおいて，ある条件に当てはまるデジタル証明書の情報が公開されているリストとしてCRLがある。このリストに掲載される条件として，適切なものはどれか。",
    "choices": {
      "ア": "有効期間が満了している。",
      "イ": "有効期間が無期限である。",
      "ウ": "有効期間内に失効している。",
      "エ": "有効期間を延長している。"
    },
    "answer": "ウ",
    "explanation": "ウのように有効期限が残っていても失効させた証明書が、CRLに載ります。例えば対応する秘密鍵の漏えいが判明した場合です。アの有効期限切れは証明書の記載で確認でき、イの有効期間が無期限であることやエの有効期間の延長は失効リストへの掲載条件ではありません。\n\nCRL（Certificate Revocation List）は、認証局が証明書の有効期間途中での失効を通知するための一覧です。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=40)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q087.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問87：CRLへの掲載条件。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "満了日は証明書自体から確認できるため、満了したことだけでCRLに載るわけではありません。",
      "イ": "有効期間が無期限かどうかは、途中失効を知らせるリストへの掲載条件ではありません。",
      "ウ": "秘密鍵の漏えいなどで満了前に失効した証明書を掲載します。",
      "エ": "有効期間の延長は、証明書を失効として知らせる事由ではありません。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q88",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 88,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "物理的セキュリティ対策"
    ],
    "difficulty": 3,
    "question": "情報セキュリティ対策を，“技術的セキュリティ対策”，“人的セキュリティ対策”及び“物理的セキュリティ対策”に分類したとき，“物理的セキュリティ対策”の例として，適切なものはどれか。",
    "choices": {
      "ア": "業務に関係のない掲示板やSNSなどへの従業員による書込み，閲覧を防止するために，Webサーバへのアクセスログを取得し，必要に応じて通信を遮断する。",
      "イ": "サーバ室，執務室などの場所ごとにセキュリティレベルを設定し，従業員ごとのアクセス権が付与されたICカードで入退室管理を行う。",
      "ウ": "従業員の採用時には，守秘義務に関する契約書を取り交わし，在籍中は機密情報の取扱いに関する教育，啓発を実施する。",
      "エ": "退職者が，在籍中のアカウントを用いた不正アクセスを行わないように，従業員の退職時にアカウントを削除する。"
    },
    "answer": "イ",
    "explanation": "イはICカードで部屋に入れる人を制御するため、場所への接近を制限する物理的対策です。アは通信の監視や遮断、エはアカウントの削除という技術的対策です。ウは守秘契約や教育による人的対策です。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=41)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q088.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問88：物理的セキュリティ対策。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "通信を仕組みで制御する技術的対策です。",
      "イ": "カードは電子機器ですが、守る対象は部屋への出入りです。",
      "ウ": "人の行動に働き掛ける対策です。",
      "エ": "システムを使える権限を制限する技術的対策です。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q89",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 89,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "暗号化したメッセージの復号"
    ],
    "difficulty": 3,
    "question": "Aさんは，Bさんから次の4種類のメッセージを受け取った。Aさんが，受け取ったメッセージを復号して読むことができるものだけを全て挙げたものはどれか。",
    "choices": {
      "ア": "a，b，d",
      "イ": "a，c，d",
      "ウ": "b，d",
      "エ": "c，d"
    },
    "answer": "ア",
    "explanation": "設問の鍵の対応では、aはAさんも持つ共通鍵、bはAさん自身の秘密鍵、dはBさんの公開鍵で処理できるのでアです。イとエに含まれるcにはBさんの秘密鍵が必要で、Aさんは持っていません。ウは処理できるaを落としています。dのような鍵の向きは署名の検証に対応し、内容を秘密にするものではありません。\n\n設問では、各メッセージに対してAが対応する鍵を持っているかを確かめます。dの処理は、現実の署名方式では内容の秘匿とは別の目的です。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=41)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q089.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問89：暗号化したメッセージの復号。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "aの共通鍵、bに対応するAの秘密鍵、dに対応するBの公開鍵は、いずれもAが使えます。",
      "イ": "cを処理するにはBの秘密鍵が要ります。Aが共通鍵で処理できるaは含められますが、cは含められません。",
      "ウ": "bとdだけでは、Aも共通鍵を持つaが抜けます。",
      "エ": "dは処理できますが、cはBの秘密鍵が必要です。aとbもAが処理できます。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q90",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 90,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "無線LANのセキュリティ"
    ],
    "difficulty": 3,
    "question": "無線LANのセキュリティ対策に関する記述として，適切なものはどれか。",
    "choices": {
      "ア": "APIは，複数のアクセスポイントをグループ化して管理するIDである。",
      "イ": "SSHは，アクセスポイントをステルス化することで無線LANネットワークを隠蔽する機能である。",
      "ウ": "VPNは，アクセスポイントに登録したMACアドレスをもつ機器以外からの接続を拒否する機能である。",
      "エ": "WPA2は，WEPよりも高い信頼性をもつ，無線通信の暗号化技術である。"
    },
    "answer": "エ",
    "explanation": "エのWPA2は無線通信を暗号化し、WEPより強い保護を提供します。アのAPIはソフトウェア間のインタフェースで、無線LANの識別名はSSIDです。イのSSHは遠隔操作などの通信を保護する仕組みです。ウの接続制限はMACアドレスフィルタリングで、VPNは仮想専用網を構成します。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=42)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q090.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問90：無線LANのセキュリティ。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "APIは、ほかのプログラムの機能を使うための接点です。",
      "イ": "SSHは、安全に離れた機器を操作する通信などで使います。",
      "ウ": "機器のMACアドレスで通す相手を選ぶ仕組みとは別で、VPNは仮想の専用回線を作ります。",
      "エ": "無線の電波で送る内容を、第三者に簡単に読まれないよう保護します。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q91",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 91,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "リスク対応の選択"
    ],
    "difficulty": 3,
    "question": "情報セキュリティのリスクマネジメントにおけるリスク対応を，リスク移転，リスク回避，リスク低減及びリスク保有の四つに分けて実施することにしたとき，これらに関する記述として，適切なものはどれか。",
    "choices": {
      "ア": "リスク対応の実施手順であり，リスク回避，リスク移転，リスク低減，リスク保有の順番で進める。",
      "イ": "リスク対応の実施手順であり，リスク保有，リスク低減，リスク移転，リスク回避の順番で進める。",
      "ウ": "リスク対応の選択肢であり，管理対象としたリスクの顕在化に備えて保険を掛けておくことは，リスク回避に該当する。",
      "エ": "リスク対応の選択肢であり，ノートPCの紛失や盗難に備えて社外への持出しをより厳重に管理することは，リスク低減に該当する。"
    },
    "answer": "エ",
    "explanation": "PCの持出しを厳しく管理して紛失や盗難の可能性を下げるエは、リスク低減です。アとイの四つの対応は状況に応じて選ぶもので、決まった順序はありません。ウの保険は、損失の負担を保険会社に移すリスク移転です。\n\n同じPC紛失のリスクでも、持出しを禁止すれば回避、持出し管理を強化すれば低減、損失を保険で補えば移転です。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=42)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q091.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問91：リスク対応の選択。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "回避・移転・低減・保有は選択肢であり、決められた順に実施する手順ではありません。",
      "イ": "保有から始めるという順序も定められていません。状況に応じて手段を選びます。",
      "ウ": "保険は被害が出た場合の金銭的な負担を移すもので、リスク移転です。",
      "エ": "持出しの管理で紛失や盗難が起きる可能性を下げるため、リスク低減です。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q92",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 92,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "ランサムウェアの損害軽減"
    ],
    "difficulty": 3,
    "question": "従業員が使用するPCがランサムウェアに感染した場合の損害を軽減する対策例として，適切なものはどれか。",
    "choices": {
      "ア": "PCが接続するファイルサーバのHDDのバックアップデータを定期的に取得し，ネットワークから切り離して保管する。",
      "イ": "PCに多要素認証の仕組みを導入する。",
      "ウ": "PCのHDDを暗号化する。",
      "エ": "PCへのログイン時に，パスワードを複数回間違えたら，当該IDをロックする。"
    },
    "answer": "ア",
    "explanation": "アではネットワークから切り離したバックアップを確保するため、被害を受けたファイルサーバを復元できます。イの多要素認証とエのログイン失敗時のロックは認証の保護、ウのディスク暗号化はデータの機密性を高める対策で、使えなくなったファイルの復元には使えません。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=43)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q092.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問92：ランサムウェアの損害軽減。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "ネットワークから切り離したバックアップは、感染が広がってもファイルの復元に使えます。",
      "イ": "ログインを守るために本人確認の方法を組み合わせます。",
      "ウ": "盗難時などに内容を読まれにくくする対策です。",
      "エ": "ログインの試行を制限する仕組みです。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q93",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 93,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "情報セキュリティの脅威"
    ],
    "difficulty": 3,
    "question": "情報セキュリティにおける脅威の説明として，適切なものはどれか。",
    "choices": {
      "ア": "攻撃者が付け込むことのできる情報システムの弱点",
      "イ": "情報資産が被害に遭う確率と被害規模の組合せ",
      "ウ": "情報資産に損害を与える原因となるもの",
      "エ": "情報システムの弱点を利用した攻撃によって被害を受ける可能性"
    },
    "answer": "ウ",
    "explanation": "ウの脅威は、情報資産に損害をもたらす原因となるものです。アの攻撃者が付け込む弱点は脆弱性です。イは被害の確率と規模で捉えるリスク、エは攻撃によって損害が生じる可能性に着目した記述です。\n\n例えば、火災は機器や保存した記録を失う原因になるので、脅威です。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=43)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q093.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問93：情報セキュリティの脅威。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "攻撃者などに悪用され得る弱点を表す脆弱性の説明です。",
      "イ": "損害が起こる可能性と影響の大きさで捉えるリスクの説明です。",
      "ウ": "例えば、火災は機器や保存した記録を失う原因になるので、脅威です。",
      "エ": "どれほど危険かに着目しており、被害を起こす原因そのものとは違います。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q94",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 94,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "並列システムの稼働率"
    ],
    "difficulty": 3,
    "question": "稼働率0.9の装置で並列システムを構成したい。このシステムの稼働率を0.999とするためには，最低何台の装置で並列システムを構成する必要があるか。ここで，並列システムを構成したときに，少なくとも1台の装置が稼働していればシステムは正常に稼働しているものとする。",
    "choices": {
      "ア": "2",
      "イ": "3",
      "ウ": "4",
      "エ": "5"
    },
    "answer": "イ",
    "explanation": "各装置の故障が独立なら、1台が止まる確率は1－0.9＝0.1で、n台並列の稼働率は1－0.1のn乗です。アの2台では1－0.01＝0.99、イの3台では1－0.001＝0.999です。ウの4台とエの5台は目標を上回りますが、必要な最少台数は3台です。\n\n稼働率の和を取るのではなく、全台が同時に停止する確率を計算して1から引きます。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=43)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q094.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問94：並列システムの稼働率。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "isCalculation": true,
    "choiceExplanations": {
      "ア": "2台では1−0.1²＝0.99で、0.999に届きません。",
      "イ": "3台では1−0.1³＝0.999で、2台では不足するため最小です。",
      "ウ": "4台では0.9999ですが、3台で条件を満たします。",
      "エ": "5台では0.99999で、最小の台数を問う条件に合いません。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q95",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 95,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "データベース設計のデータ分析"
    ],
    "difficulty": 3,
    "question": "データベース設計におけるデータ分析で行うこととして，適切なものはどれか。",
    "choices": {
      "ア": "データウェアハウスから業務ごとに必要な情報を抽出する。",
      "イ": "データ項目の内容が，指定された条件を満足する行だけを抽出する。",
      "ウ": "必要なデータ項目を洗い出し，項目間の関連を整理する。",
      "エ": "膨大な情報から統計的手法などを用いて，ビジネスに活用できる情報を探索する。"
    },
    "answer": "ウ",
    "explanation": "ウは業務に必要なデータ項目とその関連を整理するため、データベースの設計におけるデータ分析です。アは蓄積済みのデータからの情報抽出、イは条件に合う行を選ぶ検索、エは大量のデータから知見を発見する分析です。\n\n例えば、注文と商品をどの番号で結び付けるかを考えます。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=44)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q095.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問95：データベース設計のデータ分析。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "すでにあるデータを活用する作業です。",
      "イ": "出来上がった表から必要な行を探します。",
      "ウ": "例えば、注文と商品をどの番号で結び付けるかを考えます。",
      "エ": "蓄積したデータを分析して新しい知識を得る作業です。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q96",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 96,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "OSS"
    ],
    "difficulty": 3,
    "question": "OSS（Open Source Software）に関する次の記述のうち，適切なものだけを全て挙げたものはどれか。",
    "choices": {
      "ア": "a，b",
      "イ": "a，b，c",
      "ウ": "a，c",
      "エ": "b，c"
    },
    "answer": "ウ",
    "explanation": "企業や団体が開発したOSSもあるaと、ライセンス条件に従い再配布できるcが適切なのでウです。著作権者がライセンスで利用や再配布を許諾しており、著作権を放棄するbは誤りです。ア、イ、エにはいずれもbが含まれます。\n\nライセンスが使用・改変・再配布を認めることと、権利者が著作権を手放すことは別です。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=44)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q096.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問96：OSS。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "企業が開発するaは適切ですが、著作権を放棄するというbは誤りです。",
      "イ": "aとcのほかにbを含んでいます。OSSにも著作権があり、配布はライセンスに従います。",
      "ウ": "開発元は企業や団体でもよく、OSSライセンスの条件に従えば再配布できます。",
      "エ": "再配布に関わるcは合っていますが、著作権の放棄を条件とするbは誤りです。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q97",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 97,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "可用性が損なわれた事象"
    ],
    "difficulty": 3,
    "question": "情報セキュリティにおいて，可用性が損なわれた事象だけを全て挙げたものはどれか。",
    "choices": {
      "ア": "a",
      "イ": "a，b",
      "ウ": "b，c",
      "エ": "c"
    },
    "answer": "ア",
    "explanation": "aは決済システムが使えなくなっており、利用できることを指す可用性が損なわれています。aだけのアが適切です。イとウのbは誤ったデータによる完全性の問題、ウとエのcは社外秘の漏えいによる機密性の問題です。\n\n可用性では、権限のある利用者が必要な時に情報やサービスを利用できるかを見ます。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=44)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q097.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問97：可用性が損なわれた事象。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "決済システムを利用できなくなったaは、可用性の低下です。",
      "イ": "aは該当しますが、bのデータの誤りは情報の完全性の問題です。",
      "ウ": "bは完全性、cの社外秘情報漏えいは機密性に関わります。",
      "エ": "非公開の情報を無断で見られるcは、機密性が損なわれた事象です。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q98",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 98,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "整列手順の実行回数"
    ],
    "difficulty": 3,
    "question": "4個の要素から成るデータの並びを，次の手順を繰り返して昇順に整列するとき，整列が終了するまでに(1)から(3)の一連の手順は，何回実行されるか。ここで，最初はデータの並び全体を整列対象とする。",
    "choices": {
      "ア": "2",
      "イ": "3",
      "ウ": "4",
      "エ": "5"
    },
    "answer": "ウ",
    "explanation": "最大値を対象の末尾に移すと、並びは1回目に[27, 12, 33, 42]、2回目は33が既に末尾なので同じ並び、3回目に[12, 27, 33, 42]となります。1個残っていても実行する条件なので4回目を行い、ウです。アの2回とイの3回では対象が残り、エの5回目に入る時点では対象がありません。\n\n手順の終了条件は未処理の対象がなくなることです。見た目が昇順になった時点とは区別します。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=45)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q098.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問98：整列手順の実行回数。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "isCalculation": true,
    "choiceExplanations": {
      "ア": "2回で末尾の2要素は確定しますが、先頭側にはまだ2要素が残ります。",
      "イ": "3回で昇順に並びますが、未処理の要素が1個あるので、手順をもう一度行います。",
      "ウ": "各回で対象が一つずつ減り、4個目の処理後に対象がなくなります。",
      "エ": "4回で未処理の要素がなくなるため、5回目は実行されません。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q99",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 99,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "擬似言語の条件分岐"
    ],
    "difficulty": 3,
    "question": "関数calculateAmountOfPrizeは，業務改善の効果における改善額と短縮期間を，それぞれimprovementとperiodで受け取り，賞金額を戻り値とする。改善額が20万円で短縮期間が3日の業務改善と，改善額が5万円で短縮期間が14日の業務改善があった。この二つの賞金額の合計は何円か。ここで，改善額と短縮期間の値はそれぞれ0以上とする。",
    "choices": {
      "ア": "1,000",
      "イ": "1,500",
      "ウ": "3,000",
      "エ": "5,500"
    },
    "answer": "ウ",
    "explanation": "20万円は10万円以上で、3日は7日未満なので2,000円です。5万円は10万円未満で、14日は7日以上なので1,000円です。合計は2,000＋1,000＝3,000円でウです。アは後者だけ、イは20万円側を10万円未満と誤って判定し500円にした場合で、エは2件の短縮期間を逆に判定したときの合計です。\n\n各案件で改善額と短縮期間を独立に判定し、当てはまる一つの金額を求めてから合計します。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=46)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q099.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問99：擬似言語の条件分岐。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "isCalculation": true,
    "choiceExplanations": {
      "ア": "1,000円は短縮が14日の案件だけの金額です。改善額20万円の案件の2,000円も加えます。",
      "イ": "20万円は10万円以上なので500円にはなりません。その案件の金額は2,000円です。",
      "ウ": "20万円・3日は2,000円、5万円・14日は1,000円で、合計3,000円です。",
      "エ": "短縮期間を交換するとこのような計算になりますが、3日と14日はそれぞれ元の案件の条件で用います。"
    },
    "explanationCoverage": "full"
  },
  {
    "id": "ip-2025cbt-am-q100",
    "exam": "ip",
    "session": "am",
    "year": 2025,
    "season": "cbt",
    "qNumber": 100,
    "type": "multiple-choice",
    "category": "テクノロジ",
    "topicTags": [
      "所有物による認証"
    ],
    "difficulty": 3,
    "question": "個人の認証に用いる要素を，知識，所有物及びバイオメトリクスの三つに分類したとき，所有物を要素として用いた認証の例はどれか。",
    "choices": {
      "ア": "SMSを用いた認証",
      "イ": "虹彩の特徴を用いた認証",
      "ウ": "筆跡や筆圧，スピードなど，文字を書くときの特徴を用いた認証",
      "エ": "本人が事前に設定した質問とそれに対する答えを用いた認証"
    },
    "answer": "ア",
    "explanation": "アのSMS認証では、登録した電話番号宛てのコードを受け取れる機器の所持を確認します。イの虹彩は身体的特徴、ウの筆跡や筆圧は行動的特徴を使う生体認証です。エは利用者が覚えている答えを使う知識による認証です。\n\n出典：[IPA公式問題](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf#page=47)／[IPA公式解答例](https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf)",
    "hasImage": true,
    "imageUrls": [
      "/questions/ip/2025-cbt-am/q100.webp"
    ],
    "imageAltTexts": [
      "令和7年度 ITパスポート試験 公開問題 問100：所有物による認証。問題本文・図表・選択肢。"
    ],
    "sourcePdfUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_qs.pdf",
    "sourceAnswerUrl": "https://www3.jitec.ipa.go.jp/JitesCbt/html/openinfo/pdf/questions/2025r07_ip_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA） 令和7年度 ITパスポート試験 公開問題",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18",
    "choiceExplanations": {
      "ア": "登録した電話番号宛てに送ったコードを受け取れる端末の所持を確認します。",
      "イ": "身体にある特徴を使う生体認証です。",
      "ウ": "人の行動の特徴を使う生体認証です。",
      "エ": "本人が知っている内容を使う認証です。"
    },
    "explanationCoverage": "full"
  }
];
