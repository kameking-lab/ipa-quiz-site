import type { Question } from "@/lib/questions/types";

export const DB_QUESTIONS_2023_AUTUMN_PM1: Question[] = [
  {
    "id": "db-2023a-pm1-q1",
    "exam": "db",
    "year": 2023,
    "season": "autumn",
    "session": "pm1",
    "qNumber": 1,
    "type": "descriptive",
    "category": "午後記述",
    "topicTags": [
      "候補キー",
      "正規化",
      "概念データモデル"
    ],
    "difficulty": 4,
    "question": "問1　調達システムのデータベース設計\n\n次の記述を読んで、設問に答えよ。",
    "answer": "設問１(1) {社員コード，社員所属組織コード}\n       {社員コード，社員所属組織名}\n         (2) 正規形 第1正規形\n\n       根拠  ・全ての属性が単一値をとり，候補キーの一部である“社員コー\n            ド”に関数従属する“社員氏名”があるから\n           ・全ての属性が単一値をとり，候補キーの一部である“社員所属組\n            織コード”に関数従属する“社員所属上位組織コード”があるか\n            ら\n           ・全ての属性が単一値をとり，候補キーの一部である“社員所属組\n            織名”に関数従属する“社員所属上位組織名”があるから\n       関係  社員（社員コード，社員氏名）\n      スキーマ 組織（組織コード，組織名，上位組織コード）\n           社員所属（社員コード，所属組織コード，役職コード，\n                報告先社員コード）\n           役職（役職コード，役職名）\n\n 設問２(1) 概念データモデル：公式解答図参照。\n(2)  a 試作案件番号\n\n              b 得意先支給数量，必要調達数量\n\n              c 取引先コード，試作案件番号\n\n              d 見積依頼番号，メーカー型式番号，ロットサイズ，提案理由\n\n              e 見積依頼番号，見積回答明細番号，発注ロット数\n\n\n\n\n設問３(1) (a) ・品目分類に自己参照型のリレーションシップを追加する。\n        ・品目分類に再帰リレーションシップを追加する。\n        ・品目分類から自分自身へ１対多のリレーションシップを追加する。\n\n           (b) 関係名 品目分類\n\n        属性名 上位品目分類コード\n\n       (2) (a) 発注明細と入荷明細との間のリレーションシップを，１対１から１対多へ\n        変更する。\n\n           (b) ① 関係名 発注明細\n\n          属性名 発注残ロット数\n                                          ①と②は順不同\n        ② 関係名 入荷明細\n\n          属性名 入荷ロット数",
    "modelAnswer": "```text\n設問１(1) {社員コード，社員所属組織コード}\n       {社員コード，社員所属組織名}\n         (2) 正規形 第1正規形\n\n       根拠  ・全ての属性が単一値をとり，候補キーの一部である“社員コー\n            ド”に関数従属する“社員氏名”があるから\n           ・全ての属性が単一値をとり，候補キーの一部である“社員所属組\n            織コード”に関数従属する“社員所属上位組織コード”があるか\n            ら\n           ・全ての属性が単一値をとり，候補キーの一部である“社員所属組\n            織名”に関数従属する“社員所属上位組織名”があるから\n       関係  社員（社員コード，社員氏名）\n      スキーマ 組織（組織コード，組織名，上位組織コード）\n           社員所属（社員コード，所属組織コード，役職コード，\n                報告先社員コード）\n           役職（役職コード，役職名）\n\n 設問２(1) 概念データモデル：公式解答図参照。\n(2)  a 試作案件番号\n\n              b 得意先支給数量，必要調達数量\n\n              c 取引先コード，試作案件番号\n\n              d 見積依頼番号，メーカー型式番号，ロットサイズ，提案理由\n\n              e 見積依頼番号，見積回答明細番号，発注ロット数\n\n\n\n\n設問３(1) (a) ・品目分類に自己参照型のリレーションシップを追加する。\n        ・品目分類に再帰リレーションシップを追加する。\n        ・品目分類から自分自身へ１対多のリレーションシップを追加する。\n\n           (b) 関係名 品目分類\n\n        属性名 上位品目分類コード\n\n       (2) (a) 発注明細と入荷明細との間のリレーションシップを，１対１から１対多へ\n        変更する。\n\n           (b) ① 関係名 発注明細\n\n          属性名 発注残ロット数\n                                          ①と②は順不同\n        ② 関係名 入荷明細\n\n          属性名 入荷ロット数\n```",
    "scoringCriteria": "設問番号、空欄記号、指定文字数を原問と対応させて、IPA公式解答例と照合する。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-plan5-qb9/db-2023a-pm1/question-page-07.webp",
      "/questions/ipa-plan5-qb9/db-2023a-pm1/question-page-08.webp",
      "/questions/ipa-plan5-qb9/db-2023a-pm1/question-page-09.webp",
      "/questions/ipa-plan5-qb9/db-2023a-pm1/question-page-10.webp",
      "/questions/ipa-plan5-qb9/db-2023a-pm1/question-page-11.webp",
      "/questions/ipa-plan5-qb9/db-2023a-pm1/question-page-12.webp"
    ],
    "imageAltTexts": [
      "データベーススペシャリスト 2023年秋期 午後I 問1 本文・図表・設問（公式問題PDF 7ページ）",
      "データベーススペシャリスト 2023年秋期 午後I 問1 本文・図表・設問（公式問題PDF 8ページ）",
      "データベーススペシャリスト 2023年秋期 午後I 問1 本文・図表・設問（公式問題PDF 9ページ）",
      "データベーススペシャリスト 2023年秋期 午後I 問1 本文・図表・設問（公式問題PDF 10ページ）",
      "データベーススペシャリスト 2023年秋期 午後I 問1 本文・図表・設問（公式問題PDF 11ページ）",
      "データベーススペシャリスト 2023年秋期 午後I 問1 本文・図表・設問（公式問題PDF 12ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-plan5-qb9/db-2023a-pm1/answer-page-01.webp",
      "/questions/ipa-plan5-qb9/db-2023a-pm1/answer-page-02.webp"
    ],
    "answerImageAltTexts": [
      "IPA公式解答例 問1（公式PDF 1ページ）",
      "IPA公式解答例 問1（公式PDF 2ページ）"
    ],
    "explanation": "**設問1　どの値で行を見分けるか**\n同じ社員が複数の組織に所属するので、社員番号だけでは所属の行を見分けられません。社員コードと所属組織コード、または社員コードと所属組織名の組が候補キーです。各欄に値は1つなので第1正規形です。ただし氏名は所属先に関係なく社員コードだけで決まります。上位組織も組織だけで決まるため、社員・組織・所属・役職に分けます。\n\n**設問2・3　分類の階層と分納**\n案件、見積り、発注は別々の段階です。発注するロット数は採用した見積回答の明細に結び付けます。分類に上位分類を記録するには、同じ品目分類表を指す上位分類コードを持たせます。分納とは、発注した品を何回かに分けて受け取ることです。発注明細1件に入荷明細が複数対応します。残りのロット数は発注側に、その回に届いた数は入荷側に記録します。\n\n[公式問題](https://www.ipa.go.jp/shiken/mondai-kaiotu/ps6vr70000010d6y-att/2023r05a_db_pm1_qs.pdf) / [公式解答例](https://www.ipa.go.jp/shiken/mondai-kaiotu/ps6vr70000010d6y-att/2023r05a_db_pm1_ans.pdf)",
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ps6vr70000010d6y-att/2023r05a_db_pm1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ps6vr70000010d6y-att/2023r05a_db_pm1_ans.pdf",
    "sourceAttribution": "出典：IPA（独立行政法人情報処理推進機構）2023年秋期 データベーススペシャリスト 午後I",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18"
  },
  {
    "id": "db-2023a-pm1-q2",
    "exam": "db",
    "year": 2023,
    "season": "autumn",
    "session": "pm1",
    "qNumber": 2,
    "type": "descriptive",
    "category": "午後記述",
    "topicTags": [
      "概念データモデル",
      "SQL",
      "ポイント管理"
    ],
    "difficulty": 4,
    "question": "問2　ホテルの予約システムの再構築\n\n次の記述を読んで、設問に答えよ。",
    "answer": "設問１(1) 概念データモデル：公式解答図参照。\n(2) ア 客室タイプコード\nイ ホテルコード，客室タイプコード，旅行会社コード，宿泊割引券番号\nウ ホテルコード，客室番号，宿泊割引券番号，館内施設割引券番号\nエ 予約番号\n\n設問２(1) a 宿泊、b 会員番号\nc 予約区分、d 自社サイト予約（又は c 旅行会社コード、d NULL）\n(2) e 割引券ステータス、f 未利用、g 割引券区分、h 宿泊割引券\n（又は e 割引券区分、f 宿泊割引券、g 割引券ステータス、h 未利用）\ni 会員番号、j 会員番号\n\n設問３(1) 概念データモデル：公式解答図参照。\n(2) オ 必要累計泊数，ポイント付与率\nカ 商品名，ポイント数\nキ ポイント増減区分，ポイント増減数，ポイント増減時刻\nク 有効期限年月日，未利用ポイント数\nケ 失効後メール送付日時\nコ 支払充当区分\nサ 商品コード，個数\n(3) (a) 未利用ポイント数が0より大きい。\n(b) 有効期限年月日が近い順",
    "modelAnswer": "```text\n設問１(1) 概念データモデル：公式解答図参照。\n(2) ア 客室タイプコード\nイ ホテルコード，客室タイプコード，旅行会社コード，宿泊割引券番号\nウ ホテルコード，客室番号，宿泊割引券番号，館内施設割引券番号\nエ 予約番号\n\n設問２(1) a 宿泊、b 会員番号\nc 予約区分、d 自社サイト予約（又は c 旅行会社コード、d NULL）\n(2) e 割引券ステータス、f 未利用、g 割引券区分、h 宿泊割引券\n（又は e 割引券区分、f 宿泊割引券、g 割引券ステータス、h 未利用）\ni 会員番号、j 会員番号\n\n設問３(1) 概念データモデル：公式解答図参照。\n(2) オ 必要累計泊数，ポイント付与率\nカ 商品名，ポイント数\nキ ポイント増減区分，ポイント増減数，ポイント増減時刻\nク 有効期限年月日，未利用ポイント数\nケ 失効後メール送付日時\nコ 支払充当区分\nサ 商品コード，個数\n(3) (a) 未利用ポイント数が0より大きい。\n(b) 有効期限年月日が近い順\n```",
    "scoringCriteria": "設問番号、空欄記号、指定文字数を原問と対応させて、IPA公式解答例と照合する。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-plan5-qb9/db-2023a-pm1/question-page-13.webp",
      "/questions/ipa-plan5-qb9/db-2023a-pm1/question-page-14.webp",
      "/questions/ipa-plan5-qb9/db-2023a-pm1/question-page-15.webp",
      "/questions/ipa-plan5-qb9/db-2023a-pm1/question-page-16.webp",
      "/questions/ipa-plan5-qb9/db-2023a-pm1/question-page-17.webp",
      "/questions/ipa-plan5-qb9/db-2023a-pm1/question-page-18.webp",
      "/questions/ipa-plan5-qb9/db-2023a-pm1/question-page-19.webp"
    ],
    "imageAltTexts": [
      "データベーススペシャリスト 2023年秋期 午後I 問2 本文・図表・設問（公式問題PDF 13ページ）",
      "データベーススペシャリスト 2023年秋期 午後I 問2 本文・図表・設問（公式問題PDF 14ページ）",
      "データベーススペシャリスト 2023年秋期 午後I 問2 本文・図表・設問（公式問題PDF 15ページ）",
      "データベーススペシャリスト 2023年秋期 午後I 問2 本文・図表・設問（公式問題PDF 16ページ）",
      "データベーススペシャリスト 2023年秋期 午後I 問2 本文・図表・設問（公式問題PDF 17ページ）",
      "データベーススペシャリスト 2023年秋期 午後I 問2 本文・図表・設問（公式問題PDF 18ページ）",
      "データベーススペシャリスト 2023年秋期 午後I 問2 本文・図表・設問（公式問題PDF 19ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-plan5-qb9/db-2023a-pm1/answer-page-03.webp",
      "/questions/ipa-plan5-qb9/db-2023a-pm1/answer-page-04.webp"
    ],
    "answerImageAltTexts": [
      "IPA公式解答例 問2（公式PDF 3ページ）",
      "IPA公式解答例 問2（公式PDF 4ページ）"
    ],
    "explanation": "**設問1・2　予約と割引券の条件を絞る**\n予約番号は、1回の予約を区別します。同じホテルでも客室の種類や部屋番号で対象が違います。会員が自社サイトで取った宿泊予約を探すときは、宿泊であること、会員番号、予約経路を条件にします。使える割引券を探す際は、その会員の未利用の宿泊割引券だけを選びます。施設向けの券や使用済みの券も混ぜないよう、種類と状態の両方を条件にします。\n\n**設問3　ポイントが増減した記録と、使える残りを分ける**\nポイントの履歴は、いつ、何ポイント増減したかを記録します。残りは期限ごとに管理すれば、何ポイントがいつ消えるか分かります。支払いに使う際は、残りが0より多いものの中から、期限の近い順に使います。遠い期限の分を先に消費して、近い期限の分を失うことを防げます。\n\n[公式問題](https://www.ipa.go.jp/shiken/mondai-kaiotu/ps6vr70000010d6y-att/2023r05a_db_pm1_qs.pdf) / [公式解答例](https://www.ipa.go.jp/shiken/mondai-kaiotu/ps6vr70000010d6y-att/2023r05a_db_pm1_ans.pdf)",
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ps6vr70000010d6y-att/2023r05a_db_pm1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ps6vr70000010d6y-att/2023r05a_db_pm1_ans.pdf",
    "sourceAttribution": "出典：IPA（独立行政法人情報処理推進機構）2023年秋期 データベーススペシャリスト 午後I",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18"
  },
  {
    "id": "db-2023a-pm1-q3",
    "exam": "db",
    "year": 2023,
    "season": "autumn",
    "session": "pm1",
    "qNumber": 3,
    "type": "descriptive",
    "category": "午後記述",
    "topicTags": [
      "ウィンドウ関数",
      "表領域",
      "性能見積り"
    ],
    "difficulty": 4,
    "question": "問3　観測データ分析システム\n\n次の記述を読んで、設問に答えよ。",
    "answer": "設問１(1)  a 圃場ID, 農事日付, AVG(分平均温度)\n              b 圃場ID, 農事日付\n         (2) ・日出時刻が日々異なり1 日の分数が同じとは限らないから\n       ・農事日付の1 日は1,440 分とは限らないから\n         (3)  c  14.0\n              d  15.0\n              e  16.0\n         (4)  f 日平均温度\n              g 圃場ID\n              h ・農事日付\n         ・圃場ID，農事日付\n 設問２(1) ・区分を追加する都度，全体の行の再分配が必要になるから\n      ・同じ圃場に異なる圃場の観測データが混在する可能性があるから\n      ・レンジ区分でも区分の行数をほぼ同じにする利点が得られるから\n         (2) ア  9,000\n         (3) 同じ圃場の行は，1 ページに1 行しか格納できないから\n         (4) 元日の日出時刻までのデータは前日の農事日付に含まれるから\n         (5) イ ①\n       ウ ④\n       エ ⑤\n       オ ①\n       カ ②",
    "modelAnswer": "```text\n設問１(1)  a 圃場ID, 農事日付, AVG(分平均温度)\n              b 圃場ID, 農事日付\n         (2) ・日出時刻が日々異なり1 日の分数が同じとは限らないから\n       ・農事日付の1 日は1,440 分とは限らないから\n         (3)  c  14.0\n              d  15.0\n              e  16.0\n         (4)  f 日平均温度\n              g 圃場ID\n              h ・農事日付\n         ・圃場ID，農事日付\n 設問２(1) ・区分を追加する都度，全体の行の再分配が必要になるから\n      ・同じ圃場に異なる圃場の観測データが混在する可能性があるから\n      ・レンジ区分でも区分の行数をほぼ同じにする利点が得られるから\n         (2) ア  9,000\n         (3) 同じ圃場の行は，1 ページに1 行しか格納できないから\n         (4) 元日の日出時刻までのデータは前日の農事日付に含まれるから\n         (5) イ ①\n       ウ ④\n       エ ⑤\n       オ ①\n       カ ②\n```",
    "scoringCriteria": "設問番号、空欄記号、指定文字数を原問と対応させて、IPA公式解答例と照合する。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-plan5-qb9/db-2023a-pm1/question-page-20.webp",
      "/questions/ipa-plan5-qb9/db-2023a-pm1/question-page-21.webp",
      "/questions/ipa-plan5-qb9/db-2023a-pm1/question-page-22.webp",
      "/questions/ipa-plan5-qb9/db-2023a-pm1/question-page-23.webp",
      "/questions/ipa-plan5-qb9/db-2023a-pm1/question-page-24.webp",
      "/questions/ipa-plan5-qb9/db-2023a-pm1/question-page-25.webp",
      "/questions/ipa-plan5-qb9/db-2023a-pm1/question-page-26.webp"
    ],
    "imageAltTexts": [
      "データベーススペシャリスト 2023年秋期 午後I 問3 本文・図表・設問（公式問題PDF 20ページ）",
      "データベーススペシャリスト 2023年秋期 午後I 問3 本文・図表・設問（公式問題PDF 21ページ）",
      "データベーススペシャリスト 2023年秋期 午後I 問3 本文・図表・設問（公式問題PDF 22ページ）",
      "データベーススペシャリスト 2023年秋期 午後I 問3 本文・図表・設問（公式問題PDF 23ページ）",
      "データベーススペシャリスト 2023年秋期 午後I 問3 本文・図表・設問（公式問題PDF 24ページ）",
      "データベーススペシャリスト 2023年秋期 午後I 問3 本文・図表・設問（公式問題PDF 25ページ）",
      "データベーススペシャリスト 2023年秋期 午後I 問3 本文・図表・設問（公式問題PDF 26ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-plan5-qb9/db-2023a-pm1/answer-page-04.webp"
    ],
    "answerImageAltTexts": [
      "IPA公式解答例 問3（公式PDF 4ページ）"
    ],
    "explanation": "日出を境界とする農事日付は常に1,440分とは限らないため、平均値の集計単位とウィンドウの並びを確認する。圃場ごとの区分化では、データ追加時の再分配、ページ内の格納行数、日付境界を含めて容量と運用を見積もる。\n\n設問2(1)の公式解答例には「同じ圃場に」とあります。本文のハッシュ区分では、同じ区分に異なる圃場の観測データが入り得ます。\n\n[公式問題](https://www.ipa.go.jp/shiken/mondai-kaiotu/ps6vr70000010d6y-att/2023r05a_db_pm1_qs.pdf) / [公式解答例](https://www.ipa.go.jp/shiken/mondai-kaiotu/ps6vr70000010d6y-att/2023r05a_db_pm1_ans.pdf)",
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ps6vr70000010d6y-att/2023r05a_db_pm1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ps6vr70000010d6y-att/2023r05a_db_pm1_ans.pdf",
    "sourceAttribution": "出典：IPA（独立行政法人情報処理推進機構）2023年秋期 データベーススペシャリスト 午後I",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18"
  }
];
