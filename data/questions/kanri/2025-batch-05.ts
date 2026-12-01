import type { Question } from "@/lib/questions/types";

const examUrl = "https://www.kanrikyo.or.jp/kanri/mondaiseikai/pdf/r07.pdf";
const standardRulesUrl = "https://www.mansion-info.mlit.go.jp/wp-content/uploads/2025/03/01_%E7%AE%A1%E7%90%86%E8%A6%8F%E7%B4%84%EF%BC%88%E5%8D%98%E6%A3%9F%E5%9E%8B%EF%BC%89.pdf";

/** 試験時点の令和6年6月改正版マンション標準管理規約と公式正答を照合した3問。 */
export const KANRI_BATCH_05: Question[] = [
  {
    id: "kanri-2025-annual-gakka-q29", exam: "kanri", session: "gakka", year: 2025,
    season: "annual", qNumber: 29, officialAnswerNumber: "2", type: "multiple-choice",
    category: "標準管理規約", topicTags: ["所在不明区分所有者", "管理費", "探索費用"], difficulty: 3,
    question: "区分所有者Aへ管理費の請求書が届かず、所在が不明になった。標準管理規約（単棟型）による次の説明のうち、不適切なものはいくつあるか。\nア　理事長は、理事会の決議を経ずに区分所有者の所在等を探索できる。\nイ　探索で所有者がBに変更されていたと判明したが、Bは取得届出書を出すまで組合員ではない。\nウ　探索のため取得した登記事項証明書の交付費用は、管理費とともにBへ請求できる。\nエ　Bが払わないため理事長が管理組合を代表して訴訟を起こすには、理事会の決議が必要である。",
    choices: { ア: "一つ", イ: "二つ", ウ: "三つ", エ: "四つ" },
    answer: "イ", explanation: "マンションの組合員になるのは、部屋の所有権を得た時です。取得届は、その事実を組合に伝える手続きです。また、届出のない所有者を探すには理事会で決議します。このため、アの決議不要と、イの届出まで非組合員が不適切です。",
    choiceExplanations: {
      ア: "「不適切なのは1つ」とあります。理事会の決議なしに探索するアと、Ｂの組合員資格を届出まで認めないイの2つが誤りです。",
      イ: "「不適切なのは2つ」です。探索は理事長の判断だけでは行えません。Ｂは所有権を取得した時点で組合員になります。",
      ウ: "「不適切なのは3つ」とあります。登記事項証明書の交付費用は、所有者を確かめるために必要な探索費用として請求できるので、ウは適切です。",
      エ: "「不適切なのは4つ」とあります。理事長が組合を代表して管理費を請求する訴えを起こすには、理事会決議を経るので、エは適切です。",
    },
    explanationCoverage: "full", hasImage: false, sourcePdfUrl: examUrl, sourceAnswerUrl: examUrl,
    sourceAttribution: "出典：令和7年度 管理業務主任者試験問題 問29を改題（一般社団法人マンション管理業協会）",
    officialReferenceUrls: [standardRulesUrl], license: "KANRIKYO-educational-reuse", needsReview: false,
    lastUpdated: "2026-09-27", lawReferenceDate: "2025-04-01",
  },
  {
    id: "kanri-2025-annual-gakka-q30", exam: "kanri", session: "gakka", year: 2025,
    season: "annual", qNumber: 30, officialAnswerNumber: "3", type: "multiple-choice",
    category: "標準管理規約", topicTags: ["組合員名簿", "居住者名簿", "個人情報"], difficulty: 2,
    question: "組合員等の情報に関する次の記述のうち、標準管理規約（単棟型）によれば、最も不適切なものはどれか。",
    choices: {
      ア: "専有部分を第三者に譲渡した場合のみならず、相続によって区分所有権を取得した場合においても、当該包括承継人は、その旨の届出を管理組合に提出する必要がある。",
      イ: "理事長は、組合員から届け出られた内容について、毎年1回以上、届出事項や名簿記載内容等に変更が生じた場合は届け出る必要があることを周知する等して、名簿記載内容が最新の情報となっていることを確認しなければならない。",
      ウ: "理事長は、組合員名簿を作成、保管すれば足り、その他に、賃借人を含む現にマンションに居住している者の居住者名簿は作成、保管する必要はない。",
      エ: "理事長は、組合員から相当の理由を付した書面による請求があったときでも、組合員名簿等に記載されている内容のうち、閲覧等の請求の理由に照らして不要と思われる項目については、開示しないことも可能である。",
    },
    answer: "ウ", explanation: "マンションでは、住戸を持つ組合員と、実際に住む人が同じとは限りません。貸していると、所有者と借り手が別になります。標準管理規約では、理事長は組合員名簿と、借り手なども載せる居住者名簿の両方を作って保管します。",
    choiceExplanations: {
      ア: "「相続で住戸を取得した人も管理組合に届け出る」とあります。売買で取得した場合と同じく組合員になるので、その変更を知らせます。",
      イ: "「理事長は毎年1回以上、名簿の内容が最新か確認する」とあります。変更時の届出が必要だと周知するなどして、名簿を最新に保ちます。",
      ウ: "「組合員名簿だけで足り、現に住む借り手などの名簿は要らない」とあります。連絡先を正しく把握するため、組合員名簿と居住者名簿の両方が必要です。",
      エ: "「閲覧の理由に関係ない項目は開示しないこともできる」とあります。請求に相当の理由があっても、目的に不要な個人情報まで出す必要はありません。",
    },
    explanationCoverage: "full", hasImage: false, sourcePdfUrl: examUrl, sourceAnswerUrl: examUrl,
    sourceAttribution: "出典：令和7年度 管理業務主任者試験問題 問30（一般社団法人マンション管理業協会）",
    officialReferenceUrls: [standardRulesUrl], license: "KANRIKYO-educational-reuse", needsReview: false,
    lastUpdated: "2026-09-27", lawReferenceDate: "2025-04-01",
  },
  {
    id: "kanri-2025-annual-gakka-q31", exam: "kanri", session: "gakka", year: 2025,
    season: "annual", qNumber: 31, officialAnswerNumber: "1", type: "multiple-choice",
    category: "標準管理規約", topicTags: ["収支予算", "通常総会", "理事会"], difficulty: 3,
    question: "会計年度が5月1日から翌年4月30日までの管理組合における理事長の行為について、標準管理規約（単棟型）によれば、不適切なものはいくつあるか。\nア　通常総会の期日を新会計年度開始後の6月17日として招集した。\nイ　監事の会計監査を経ずに通常総会へ収支予算案を提出し、承認を得た。\nウ　予算承認前に理事会の承認を得て、5月10日に経常的な管理員人件費を支払った。\nエ　通常総会で承認済みの収支予算を、理事会の承認で変更し、次年度の通常総会で報告した。",
    choices: { ア: "一つ", イ: "二つ", ウ: "三つ", エ: "四つ" },
    answer: "ア", explanation: "収支予算は、管理組合がその年度に何にいくら使うかを決めるものです。総会で承認した予算を変えるときは、変更案を臨時総会に出して承認を受けます。理事会で変え、後から総会へ報告しただけのエが不適切です。",
    choiceExplanations: {
      ア: "「不適切なのは1つ」です。アの6月17日は5月1日から2カ月以内です。イの予算案には決算のような監査は不要です。ウの経常費は理事会承認で支払え、エだけが不適切です。",
      イ: "「不適切なのは2つ」とあります。イにある監事の会計監査が必要なのは決算の報告です。将来の支出を見積もる予算案には、この監査は求められません。",
      ウ: "「不適切なのは3つ」とあります。アの総会は期限内です。ウの管理員人件費は日々の運営に必要な費用なので、予算承認前でも理事会の承認があれば支払えます。",
      エ: "「不適切なのは4つ」とあります。アからウは要件を満たしています。エの予算変更には、理事会だけでなく臨時総会の承認が必要です。",
    },
    explanationCoverage: "full", hasImage: false, sourcePdfUrl: examUrl, sourceAnswerUrl: examUrl,
    sourceAttribution: "出典：令和7年度 管理業務主任者試験問題 問31を改題（一般社団法人マンション管理業協会）",
    officialReferenceUrls: [standardRulesUrl], license: "KANRIKYO-educational-reuse", needsReview: false,
    lastUpdated: "2026-09-27", lawReferenceDate: "2025-04-01",
  },
];
