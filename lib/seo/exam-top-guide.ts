import { PLAN_OFFER } from "@/lib/billing/plan-offer";
import { getMockConfig } from "@/lib/mock-exam/config";
import type { ExamCode } from "@/lib/questions/types";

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
