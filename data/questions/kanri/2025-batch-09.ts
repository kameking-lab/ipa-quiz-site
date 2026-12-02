import type { Question } from "@/lib/questions/types";

const examUrl = "https://www.kanrikyo.or.jp/kanri/mondaiseikai/pdf/r07.pdf";

/** 公式問題・正答、排水設備の国交省告示・国立研究所資料、試験時点の区分所有法を全肢照合。 */
export const KANRI_BATCH_09: Question[] = [
  {
    id: "kanri-2025-annual-gakka-q18", exam: "kanri", session: "gakka", year: 2025,
    season: "annual", qNumber: 18, officialAnswerNumber: "1", type: "multiple-choice",
    category: "排水設備", topicTags: ["排水横管", "勾配", "排水トラップ"], difficulty: 3,
    question: "排水設備について、最も不適切なものはどれか。",
    choices: {
      ア: "排水横管の最小勾配は、管径が大きくなるほど大きくとる。",
      イ: "雨水排水立て管を除く雨水排水管を汚水配管へ連結するときは、雨水排水管にトラップを設ける。",
      ウ: "特殊継手排水システムは通気性能と許容排水流量を高め、別の通気立て管を要しない方式である。",
      エ: "吸気だけを行う排水用通気弁は、排水通気管内が負圧になる位置に設置する。",
    },
    answer: "ア", explanation: "排水の横管には、水が自然に流れるよう傾きを付けます。管が太くなるほど最小の傾きは小さくできます。例えば管径65mm以下は1/50、125mmなら1/150です。同じ距離なら、125mmの方が必要な高低差は小さくなります。",
    choiceExplanations: {
      ア: "「排水横管は、太いほど最小勾配を大きくする」とあります。管が太い場合ほど、必要な最小勾配は緩やかになります。",
      イ: "「雨水立て管を除く雨水管を汚水管につなぐとき、雨水管にトラップを設ける」とあります。トラップは水などで管をふさぎ、汚水側の臭いが上がるのを防ぎます。",
      ウ: "「特殊継手なら別の通気立て管を使わない方式がある」とあります。つなぎ目の形を工夫し、同じ管の中で水を流しながら空気の通り道を保ちます。",
      エ: "「吸気だけを行う弁は管内の圧力が下がる場所に置く」とあります。外の空気を取り入れ、圧力が下がり過ぎるのを防ぐ弁です。",
    },
    explanationCoverage: "full", hasImage: false, sourcePdfUrl: examUrl, sourceAnswerUrl: examUrl,
    sourceAttribution: "出典：令和7年度 管理業務主任者試験問題 問18を改題（一般社団法人マンション管理業協会）",
    officialReferenceUrls: ["https://www.nilim.go.jp/lab/bcg/siryou/tnn/tnn0615pdf/ks0615.pdf", "https://www.mlit.go.jp/notice/noticedata/pdf/201703/00006620.pdf", "https://www.mlit.go.jp/common/001064901.pdf"],
    license: "KANRIKYO-educational-reuse", needsReview: false, lastUpdated: "2026-09-27", lawReferenceDate: "2025-04-01",
  },
  {
    id: "kanri-2025-annual-gakka-q28", exam: "kanri", session: "gakka", year: 2025,
    season: "annual", qNumber: 28, officialAnswerNumber: "3", type: "multiple-choice",
    category: "区分所有法", topicTags: ["過料", "管理組合法人", "区分所有者名簿"], difficulty: 4,
    question: "2025年の試験時点に適用される区分所有法71条の過料について、最も不適切なものはどれか。",
    choices: {
      ア: "規約の保管者が、利害関係人の適法な閲覧請求を正当な理由なく拒んだ場合は過料の対象となる。",
      イ: "議長が、議事の結果だけで議事の経過の要領を記載・記録しない議事録を作った場合は過料の対象となる。",
      ウ: "管理組合法人の理事が区分所有者名簿の変更を怠った場合は、71条の過料の対象となる。",
      エ: "監事が集会で理事の業務執行状況の監査報告を怠っても、71条の過料の対象とはならない。",
    },
    answer: "ウ", explanation: "過料は、法律で定めた義務などに違反したときに科す金銭上の制裁です。ある行為が義務違反でも、過料の規定に挙がっていなければ、その条文では過料を科せません。出題時の区分所有法71条は、名簿の変更忘れを対象にしていません。",
    choiceExplanations: {
      ア: "「規約の閲覧請求を正当な理由なく拒むと過料になる」とあります。規約を預かる人が適法な請求を拒むことは、過料の対象に挙がっています。",
      イ: "「議事録に結果だけを書き、議事の経過を書かないと過料になる」とあります。決定した内容に加え、話合いの経過の要点も記録する義務があります。",
      ウ: "「理事が区分所有者名簿を変更しなければ、71条の過料になる」とあります。更新義務はありますが、試験時点の過料規定が対象としたのは名簿に関する別の項です。",
      エ: "「監事が監査結果を報告しなくても、71条の過料の対象にはならない」とあります。その報告をしなかったこと自体は、この条文の対象に挙がっていません。",
    },
    explanationCoverage: "full", hasImage: false, sourcePdfUrl: examUrl, sourceAnswerUrl: examUrl,
    sourceAttribution: "出典：令和7年度 管理業務主任者試験問題 問28を改題（一般社団法人マンション管理業協会）",
    officialReferenceUrls: ["https://laws.e-gov.go.jp/law/337AC0000000069?occasion_date=20250401"],
    license: "KANRIKYO-educational-reuse", needsReview: false, lastUpdated: "2026-09-27", lawReferenceDate: "2025-04-01",
  },
];
