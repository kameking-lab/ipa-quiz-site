import { PLAN_OFFER } from "@/lib/billing/plan-offer";
import { getMockConfig } from "@/lib/mock-exam/config";
import type { ExamCode } from "@/lib/questions/types";
import { EXAM_OFFICIAL_LINKS } from "@/lib/seo/exam-resources";

interface GuideLink {
  label: string;
  href: string;
}

interface ExamTopGuide {
  searchTitle: string;
  coverage: string;
  snippet: string;
  overview: string;
  scoring: string;
  study: string;
  studyLink: GuideLink;
  reviewTopics?: readonly { category: string; tip: string }[];
  faq: readonly { question: string; answer: string; link?: GuideLink; requiresQuestions?: boolean }[];
  sources: readonly GuideLink[];
}

const ipaSyllabus = { label: "IPA 試験要綱・出題範囲と配点", href: "https://www.ipa.go.jp/shiken/syllabus/gaiyou.html" };
const ipaSchedule = { label: "IPA 試験スケジュール", href: "https://www.ipa.go.jp/shiken/mousikomi/schedule.html" };
const freePractice = `演習は1日${PLAN_OFFER.freeDaily}問まで無料です。`;
const nwMock = getMockConfig("nw");
const nwShortMinutes = Math.ceil(nwMock.minutes * PLAN_OFFER.freeDaily / nwMock.questions);
const kankoji2SecondStage = {
  label: "全国建設研修センターの令和8年度 第二次検定の問題（PDF）",
  href: "https://www.jctc.jp/wjctcp/wp-content/uploads/2026/11/20261116k_mondaib.pdf",
};

export const EXAM_REVIEW_GUIDES: Partial<Record<ExamCode, ExamTopGuide>> = {
  ip: {
    searchTitle: "ITパスポート 過去問 3分野",
    coverage: "ITパスポート（iパス）の過去問",
    snippet: "経営・IT管理・技術の出題数を確認し、認証やネットワークを分野別に復習できます。",
    overview: "仕事でITを使う人に必要な知識を問う国家試験です。CBTで四肢択一100問を120分で解答します。総合評価点が1,000点満点で600点以上、かつ3分野それぞれの評価点が300点以上で合格です。",
    scoring: "2025年度のIPA公開問題はストラテジ系35問（問1〜35）、マネジメント系20問（問36〜55）、テクノロジ系45問（問56〜100）でした。経営戦略や法務、開発・運用管理、セキュリティやネットワークまで問われます。",
    study: "まず公開問題を年度別に解いて、3分野ごとに誤答を数えます。次に分野別で、経営指標は式に入れる数値、システム管理は作業を行う工程、技術用語は使う場面を説明できるようにします。最後に別年度を120分で通し、3分野すべての取りこぼしを確認しましょう。",
    studyLink: { label: "ITパスポートの年度別過去問を見る", href: "#years" },
    reviewTopics: [
      { category: "セキュリティ", tip: "本人確認、利用権限、データの暗号化をそれぞれ何のために行うか整理する。" },
      { category: "ネットワーク", tip: "通信を届ける役割と、名前からIPアドレスを調べる役割を区別する。" },
      { category: "ストラテジ", tip: "損益分岐点の計算では、売上とともに増える変動費と固定費を分ける。" },
    ],
    faq: [
      { question: "総合評価点が600点に達すれば合格ですか？", answer: "総合評価点に加えて、ストラテジ・マネジメント・テクノロジの各分野で300点以上が必要です。" },
    ],
    sources: [
      { label: "IPA ITパスポート試験の概要", href: "https://www.ipa.go.jp/shiken/kubun/ip.html" },
      { label: "IPA 試験要綱・シラバス", href: ipaSyllabus.href },
      { label: "IPA ITパスポート試験の公開問題・解答例", href: EXAM_OFFICIAL_LINKS.ip.pastQuestions },
    ],
  },
  takken: {
    searchTitle: "宅建 過去問（宅建業法・権利関係）",
    coverage: "宅地建物取引士（宅建）の過去問",
    snippet: "宅建業法・民法・法令上の制限を復習し、2026年度の法令基準日を確認できます。",
    overview: "宅地建物取引士資格試験は、土地や建物の取引に関わる法律・実務を問う試験です。通常は四肢択一50問を120分で解きます。登録講習修了者は問46〜50が免除され、45問を110分で解答します。",
    scoring: "2026年度の問題冊子では、権利関係14問（問1〜14）、法令上の制限8問（問15〜22）、税・価格評定3問（問23〜25）、宅建業法20問（問26〜45）、住宅金融支援機構・統計・土地建物などの登録講習修了者免除分5問（問46〜50）でした。",
    study: "まず20問を占める宅建業法を固めます。重要事項説明と契約成立後の書面は、誰が、いつ、相手の誰に交付するかを表にしましょう。次に法令上の制限を区域と手続の組合せで覚え、最後に権利関係の登場人物を図にして、誰が誰に権利を主張できるかを追います。",
    studyLink: { label: "宅建の年度別過去問を見る", href: "#years" },
    reviewTopics: [
      { category: "宅建業法", tip: "重要事項の説明と契約成立後の書面について、時点と宅建士の役割を整理する。" },
      { category: "権利関係", tip: "売主・買主・第三者の関係を図にして、登記や通知が誰への主張に必要かを確認する。" },
      { category: "法令上の制限", tip: "区域・規模・手続の3点を拾い、似た許可と届出の要件を見比べる。" },
    ],
    faq: [
      { question: "古い過去問の法令はいつのものですか？", answer: "試験案内は年度ごとに出題の基準日を指定しています。2026年度は同年4月1日です。古い年度を解いた後は、受験する年度の法令基準日を確認してください。" },
    ],
    sources: [
      { label: "不動産適正取引推進機構 宅建試験の概要", href: "https://www.retio.or.jp/exam/exam/" },
      { label: "不動産適正取引推進機構 宅建試験の問題・正解番号表", href: "https://www.retio.or.jp/exam/other/" },
    ],
  },
  "kikenbutsu-otsu4": {
    searchTitle: "危険物乙4 公開問題 法令・物化・性消",
    coverage: "危険物取扱者 乙種第4類（乙4）の公式公開問題",
    snippet: "指定数量、燃焼の基礎、第4類の引火点や消火方法を科目別に復習できます。",
    overview: "乙4は、ガソリンや灯油など、第4類の引火性液体を扱うための危険物取扱者試験です。科目免除のない場合は五肢択一35問を120分で解き、3科目それぞれで60%以上の正答が必要です。",
    scoring: "本試験の内訳は法令15問、基礎的な物理学・化学10問、危険物の性質・火災予防・消火10問です。消防試験研究センターの2026年6月公表版は、2025年度以前の問題から抜粋した35問です。",
    study: "第4類の品名を引火点と水への溶けやすさで整理し、次に物理・化学で引火点と発火点の違いを確認します。法令では品名ごとの指定数量を押さえ、複数品目を扱う設問で指定数量の倍数を合算する練習をします。演習後は3科目をそれぞれ採点しましょう。",
    studyLink: { label: "乙4の公表版から解く問題を選ぶ", href: "#years" },
    reviewTopics: [
      { category: "危険物に関する法令", tip: "貯蔵量をそれぞれの指定数量で割り、倍数を合計する。" },
      { category: "基礎的な物理学・化学", tip: "引火点・発火点・燃焼範囲がどの条件を指すか整理する。" },
      { category: "危険物の性質・火災予防・消火", tip: "第4類の品名を分類し、水に溶ける性質が問われているかを確認する。" },
    ],
    faq: [
      { question: "公式公開問題は特定の試験日の問題ですか？", answer: "消防試験研究センターは過去に出題した問題の一部をまとめて公開しています。2026年6月は資料の更新時期です。" },
    ],
    sources: [
      { label: "消防試験研究センター 試験科目と問題数", href: "https://www.shoubo-shiken.or.jp/kikenbutsu/annai/subject.html" },
      { label: "消防試験研究センター 受験方式・合格基準", href: "https://www.shoubo-shiken.or.jp/kikenbutsu/annai/way.html" },
      { label: "消防試験研究センター 乙4の公式公開問題", href: "https://www.shoubo-shiken.or.jp/kikenbutsu/exercise.html" },
    ],
  },
  fe: {
    searchTitle: "基本情報技術者 過去問（科目A・B、旧午前・午後）",
    coverage: "基本情報技術者試験（FE）の過去問",
    snippet: "科目Aの基礎知識と科目Bの擬似言語・情報セキュリティを復習できます。",
    overview: "ITエンジニアの基礎知識と技能を問う国家試験です。CBTの科目Aは四肢択一60問・90分、科目Bは解答群から選ぶ20問・100分です。両科目で基準点を満たす必要があります。",
    scoring: "科目Aはテクノロジ・マネジメント・ストラテジから出題されます。科目Bは擬似言語を使うアルゴリズム・プログラミングを約8割、情報セキュリティを約2割と想定しています。IPAの2026年度公開分は科目Aが20問、科目Bが6問です。",
    study: "まず科目Aで基数変換・論理演算、データ構造、データベースの基礎を確認します。次に科目Bで配列の添字と変数の値を1行ずつ書き、ループの終了条件を手で追います。セキュリティの事例問題では、守るべき情報・想定される事故・対策を対応づけます。",
    studyLink: { label: "科目A・Bの2026年度公開問題を見る", href: "/fe/2026-cbt" },
    reviewTopics: [
      { category: "アルゴリズムとプログラミング", tip: "添字の始点と終点を書き、条件式を判定した時点での変数を記録する。" },
      { category: "データベース", tip: "表を結合してから、どの行が抽出や集計の対象になるか追う。" },
      { category: "セキュリティ", tip: "事例の条件を拾い、どのリスクにどの対策が効くか照合する。" },
    ],
    faq: [
      { question: "旧過去問の午前・午後はどの科目で使えますか？", answer: "旧午前は科目Aの知識の確認に使えます。科目Bの出題形式を練習するときは、2023年度以降の科目B公開問題とIPAのサンプル問題から始めましょう。" },
    ],
    sources: [
      { label: "IPA 基本情報技術者試験の概要", href: "https://www.ipa.go.jp/shiken/kubun/fe.html" },
      { label: "IPA 科目Bの出題割合とサンプル問題（PDF）", href: "https://www.ipa.go.jp/shiken/syllabus/ps6vr7000000oett-att/fe_kamoku_b_sample.pdf" },
      { label: "IPA 2026年度の公開問題・解答例", href: "https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/2026r08.html" },
    ],
  },
  denko2: {
    searchTitle: "第二種電気工事士 過去問（学科）",
    coverage: "第二種電気工事士（電工二種）の学科過去問",
    snippet: "電気理論・器具と材料・配線図を演習。技能試験の候補問題も確認できます。",
    overview: "第二種電気工事士試験は学科と技能の2段階です。学科はCBT方式または筆記方式の四肢択一50問・120分。技能は公表された候補の中から出題され、指定された条件に沿って作品を作ります。",
    scoring: "2026年度下期の筆記学科は一般問題30問（問1〜30）と配線図20問（問31〜50）。一般問題は電気理論、配電、機器・材料・工具、施工方法、検査、法令などを扱います。2026年度の技能候補は13課題で、試験時間は40分です。",
    study: "最初に配線図の記号と器具の用途を結び付け、続けて図中の施工箇所を特定する練習をします。計算は電圧・電流・抵抗の関係から始め、電圧降下では電線の距離をどこまで数えるか確認します。技能では候補ごとに複線図を描き、公式の完成例と欠陥判断基準で仕上がりを点検しましょう。",
    studyLink: { label: "技能試験の候補問題と完成例を見る", href: "/denko2/skill" },
    reviewTopics: [
      { category: "配線図", tip: "図記号を先に確認し、同じ図でも設問が指す番号や区間を毎回たどる。" },
      { category: "電気理論・配電", tip: "計算前に片道と往復、線間電圧と相電圧のどちらを使うか確認する。" },
      { category: "施工・法規・検査", tip: "測定器の用途を、何を確かめる検査かと組にして覚える。" },
    ],
    faq: [
      { question: "学科のCBT方式でも筆記の過去問を使えますか？", answer: "学科で問われる科目は共通です。公開されている筆記試験を使えば、配線図や計算の出題形式を確認できます。" },
    ],
    sources: [
      { label: "電気技術者試験センター 第二種電気工事士試験", href: "https://www.shiken.or.jp/construction/second/" },
      { label: "電気技術者試験センター 2026年度下期 学科問題（PDF）", href: "https://www.shiken.or.jp/construction/upload/20261025_co_second_q01.pdf" },
      { label: "電気技術者試験センター 2026年度 技能候補問題（PDF）", href: "https://www.shiken.or.jp/construction/upload/K_R08K.pdf" },
    ],
  },
};

export function getExamTopGuide(exam: ExamCode) {
  return EXAM_REVIEW_GUIDES[exam] ?? EXAM_TOP_GUIDES[exam];
}

export const EXAM_TOP_GUIDES: Partial<Record<ExamCode, ExamTopGuide>> = {
  ap: {
    searchTitle: "応用情報技術者 過去問",
    coverage: "応用情報技術者試験（AP）の過去問",
    snippet: "科目A（旧午前）で問われる技術・経営戦略を演習し、科目B（旧午後）の記述対策へ。",
    overview: "2026年度は前期（10〜12月）と後期（翌年2〜3月）にCBTで実施。科目Aは四肢択一80問、科目Bは記述11問のうち5問を解答し、試験時間は各150分です。基準点は各科目100点満点で60点です。",
    scoring: "科目Aではテクノロジ・マネジメント・ストラテジの3系統を扱い、1問1.25点です。科目Bは各問20点で、情報セキュリティ1問が必須。残り4問はデータベース、ネットワーク、経営戦略、プロジェクトマネジメントなどから選びます。",
    study: "年度別で旧午前を解き、技術・管理・戦略のどこで失点したかを確かめてから、分野別で誤答を解き直します。旧午後は必須の情報セキュリティから取り組み、選択候補は異なる年度で試します。IPAの解答例を読む前に、要件や制約を示す一文を問題文から拾って答案に反映しましょう。",
    studyLink: { label: "応用情報の年度別過去問を見る", href: "#years" },
    faq: [
      { question: "旧午前・午後の過去問はCBT対策にも使えますか？", answer: "2026年度は出題形式・問題数・試験時間が引き継がれています。旧午前を科目A、旧午後を科目Bの練習に使えます。" },
      { question: "応用情報の過去問は無料で解けますか？", answer: freePractice, requiresQuestions: true },
    ],
    sources: [ipaSchedule, ipaSyllabus],
  },
  sc: {
    searchTitle: "情報処理安全確保支援士 過去問",
    coverage: "情報処理安全確保支援士（SC）の過去問",
    snippet: "旧情報セキュリティスペシャリストを含む。午前IIの認証・暗号から午後の事例対策まで。",
    overview: "2026年度は前期（10〜11月）と後期（翌年2〜3月）にCBTで実施。科目A-1は四肢択一30問・50分、A-2は四肢択一25問・40分です。科目Bは記述4問から2問を選び、150分で解きます。基準点は各科目100点満点で60点です。",
    scoring: "A-1はIT全般の共通知識です。A-2は1問4点で、セキュリティを中心にネットワークやデータベースも扱います。Bは選んだ1問につき50点で、認証や暗号の知識を事例の構成や運用ルールに当てはめて考えます。",
    study: "科目A-2（旧午前II）で認証・暗号を解き、選択肢ごとに誰を確認する仕組みか、何を保護する仕組みかを説明できるようにします。次に年度別の旧午後問題で、保護対象・影響・対策を対応づけます。対応手順を問われたら、事例に示された担当者と作業の順番を答案に入れ、IPAの解答例で確認しましょう。",
    studyLink: { label: "支援士の科目A-2（旧午前II）を解く", href: "/quiz?mode=random&exam=sc&session=am2" },
    faq: [
      { question: "過去問の午後I・午後IIと、2026年度の科目Bはどう違いますか？", answer: "SCでは2023年度秋期から午後I・午後IIが一つの午後試験になりました。2026年度の科目Bの時間配分を練習するなら、統合後の問題を使いましょう。" },
      { question: "支援士試験の合格後はどんな手続きが必要ですか？", answer: "情報処理安全確保支援士を名乗るには、試験合格後にIPAで登録手続きが必要です。" },
    ],
    sources: [
      { label: "IPA 情報処理安全確保支援士試験", href: "https://www.ipa.go.jp/shiken/kubun/sc.html" },
      ipaSchedule,
      ipaSyllabus,
      { label: "IPA 2023年度秋期の午後試験の変更", href: "https://www.ipa.go.jp/archive/press/2022/press20221220.html" },
    ],
  },
  nw: {
    searchTitle: "ネットワークスペシャリスト 過去問",
    coverage: "ネットワークスペシャリストの過去問",
    snippet: "午前IIで経路制御や冗長化を復習し、午後I・IIの構成図を使う記述対策へ。",
    overview: "2026年度は前期（10〜11月）にCBTで実施。科目A-1は四肢択一30問・50分、A-2は四肢択一25問・40分です。記述のB-1は3問から2問を90分、B-2は2問から1問を120分で解きます。基準点は各科目100点満点で60点です。",
    scoring: "A-2は1問4点で、ネットワーク技術を中心にセキュリティなどを扱います。記述のB-1は選んだ各問が50点、B-2は選んだ1問が100点。構成図や設定を読み、設計の理由や障害の影響を説明する力が問われます。",
    study: `科目A-2（旧午前II）でIPアドレスや経路制御を練習し、模試で時間配分を確認します。本番形式は全${nwMock.questions}問・${nwMock.minutes}分です。無料枠が未使用なら${PLAN_OFFER.freeDaily}問・${nwShortMinutes}分の短時間演習を試せます。年度別の記述問題では、構成図で正常時と障害時の通信経路をたどり、経路が変わる装置と根拠となる設定をIPAの解答例で確認しましょう。`,
    studyLink: { label: `科目A-2の短時間演習を試す（${PLAN_OFFER.freeDaily}問・${nwShortMinutes}分）`, href: `/mock-exam?exam=nw&count=${PLAN_OFFER.freeDaily}` },
    faq: [
      { question: "B-1とB-2の時間配分はどう練習しますか？", answer: "旧午後Iは90分で2問、旧午後IIは120分で1問の組み合わせで解きます。問題選びと見直しにかかる時間も含めて計ってみましょう。" },
      { question: "科目A-1が免除の場合は何から始めますか？", answer: "免除の適用をIPAの案内で確認したうえで、科目A-2（旧午前II）と記述の演習に時間を振り分けましょう。" },
    ],
    sources: [ipaSchedule, ipaSyllabus],
  },
  fp3: {
    searchTitle: "FP3級 過去問（学科・実技）",
    coverage: "FP3級の学科ときんざい実技の過去問",
    snippet: "年金・保険・税金などを演習。日本FP協会の実技問題と模範解答は専用ページに掲載。",
    overview: "FP3級は休止期間を除き、会場と日時を選んで受けるCBTです。学科は選択式60問・90分で36点以上（60点満点）が基準。実技は60分で、日本FP協会は選択式20問で60点以上（100点満点）、きんざいは事例5題で30点以上（50点満点）が基準です。",
    scoring: "学科はライフプラン、リスク管理、金融資産運用、タックス、不動産、相続・事業承継の6分野です。日本FP協会の2025年5月公表分は各分野10問で、前半30問が正誤式、後半30問が三答択一式です。実技では家族構成や資産状況などの資料から解答に必要な条件を読み取ります。",
    study: "「学科を解く」から始め、年金と保険は給付の対象者、税金や相続は控除が使える条件を分野別に整理します。実技は、日本FP協会の資産設計提案業務を専用ページで、きんざいの個人資産相談業務と保険顧客資産相談業務を年度別から選べます。計算に使った数値と単位を残して、解説や模範解答と照合しましょう。",
    studyLink: { label: "日本FP協会の実技問題と模範解答を見る", href: "/fp3/practical" },
    faq: [
      { question: "FP3級の学科は無料で解けますか？", answer: freePractice, requiresQuestions: true },
      { question: "古い過去問の税率や控除額はそのまま覚えてよいですか？", answer: "受検日に対応する法令基準日を実施機関の案内で確認してください。過去問は公表回が指定する法令に基づくため、改正された数値や要件は受検時の基準で確認しましょう。" },
    ],
    sources: [
      { label: "日本FP協会 試験要綱", href: "https://www.jafp.or.jp/exam/outline/" },
      { label: "日本FP協会 2025年5月公表問題", href: "https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf" },
      { label: "きんざい FP技能検定3級", href: "https://products.kinzai.or.jp/exam-fp/3kyu/" },
    ],
  },
  kankoji2: {
    searchTitle: "2級管工事施工管理技士 過去問（一次）",
    coverage: "2級管工事施工管理技士の第一次検定の過去問",
    snippet: "空調・給排水、施工管理法、法規を学べます。必須問題と選択問題の対策に。",
    overview: "2026年度の第一次検定は前期（6月）と後期（11月）に、第二次検定は11月に実施。第一次は選択式、第二次は記述を含みます。第一次の前期は40問中24問以上の正解が合格基準です。後期の第一次と第二次の事前想定基準はいずれも得点60％以上です。",
    scoring: "令和8年度後期の第一次検定は52問のうち40問を解答し、各問1点です。一般基礎（問1〜6）、設備機器・材料（問24〜28）、施工管理法の基礎的な能力（問49〜52）は必須です。空調・衛生設備は17問から9問、施工管理法と法規は各10問から8問ずつ解答します。末尾4問は正答を二つとも選ぶと得点になります。",
    study: "年度別では必須15問から始め、選択問題は本番と同じ設問群ごとの指定数で解きます。空調・給排水は機器の用途と施工上の注意点、工程・品質・安全は作業順序と確認項目をセットにして分野別で復習しましょう。",
    studyLink: { label: "第一次検定の年度別過去問を見る", href: "#years" },
    faq: [
      { question: "第一次検定の52問は本番ですべて解くのですか？", answer: "令和8年度後期は必須15問に加え、各設問群の指定に従って選択問題を25問解答します。" },
      { question: "第二次検定の過去問はどこで確認できますか？", answer: "実施機関が公開している試験問題を確認できます。", link: kankoji2SecondStage },
    ],
    sources: [
      { label: "全国建設研修センター 2級管工事施工管理技術検定", href: "https://www.jctc.jp/exam/guide/kkj-2/" },
      { label: "全国建設研修センター 令和8年度後期の問題・正答", href: "https://www.jctc.jp/news/133395/" },
      { label: "全国建設研修センター 試験問題・正答肢一覧", href: "https://www.jctc.jp/mondai/" },
      { label: "国土交通省 令和8年度の実施日程", href: "https://www.mlit.go.jp/tochi_fudousan_kensetsugyo/const/content/001850499.pdf" },
      { label: "国土交通省 令和8年度の合格基準（確定・事前想定）", href: "https://www.mlit.go.jp/tochi_fudousan_kensetsugyo/const/tochi_fudousan_kensetsugyo_const_fr1_000001_00027.html" },
    ],
  },
};
