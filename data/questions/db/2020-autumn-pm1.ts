import type { Question } from "@/lib/questions/types";

export const DB_2020_AUTUMN_PM1_QUESTIONS: Question[] = [
  {
    "id": "db-2020a-pm1-q1",
    "exam": "db",
    "year": 2020,
    "season": "autumn",
    "session": "pm1",
    "qNumber": 1,
    "type": "descriptive",
    "category": "データベース",
    "topicTags": [
      "概念データモデル",
      "関係スキーマ"
    ],
    "difficulty": 4,
    "question": "データベース設計",
    "answer": "公式解答例は画像で確認できます。",
    "modelAnswer": "公式解答例は画像で確認できます。",
    "explanation": "**設問1　注文全体と商品の行を分ける**\n店舗は一度の発注で複数の商品を頼めます。店や登録日時、配送予定日時は発注全体に共通なので「発注」に置きます。品目、数量、その品目をどの生産と配送に割り当てたかは「発注明細」に置きます。同じ発注に明細が何行もあるので、明細は発注番号と明細番号の組で区別します。ルート上の順番も、ルート番号と配送順序を組にして区別します。\n\n**設問2　工場からセンタまでの区間を加える**\n物流センタが加わるので、工場からセンタへの「納入ルート」と、センタから店舗への「配送ルート」を区別します。どちらも出発地と到着地を持ちますが、センタは前者では到着地、後者では出発地です。個数の上限を線に書き込むときは、同じ納入でも自社工場の場合は1、委託工場の場合は3という異なる条件を適用します。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-official/db/2020-autumn-pm1/p03.webp",
      "/questions/ipa-official/db/2020-autumn-pm1/p04.webp",
      "/questions/ipa-official/db/2020-autumn-pm1/p05.webp",
      "/questions/ipa-official/db/2020-autumn-pm1/p06.webp",
      "/questions/ipa-official/db/2020-autumn-pm1/p07.webp",
      "/questions/ipa-official/db/2020-autumn-pm1/p08.webp",
      "/questions/ipa-official/db/2020-autumn-pm1/p09.webp",
      "/questions/ipa-official/db/2020-autumn-pm1/p10.webp",
      "/questions/ipa-official/db/2020-autumn-pm1/p11.webp",
      "/questions/ipa-official/db/2020-autumn-pm1/p12.webp"
    ],
    "imageAltTexts": [
      "2020年度秋期 データベーススペシャリスト 午後I 共通事項（公式問題PDF 3ページ）",
      "2020年度秋期 データベーススペシャリスト 午後I 共通事項（公式問題PDF 4ページ）",
      "2020年度秋期 データベーススペシャリスト 午後I 共通事項（公式問題PDF 5ページ）",
      "2020年度秋期 データベーススペシャリスト 午後I 問1 データベース設計（公式問題PDF 6ページ）",
      "2020年度秋期 データベーススペシャリスト 午後I 問1 データベース設計（公式問題PDF 7ページ）",
      "2020年度秋期 データベーススペシャリスト 午後I 問1 データベース設計（公式問題PDF 8ページ）",
      "2020年度秋期 データベーススペシャリスト 午後I 問1 データベース設計（公式問題PDF 9ページ）",
      "2020年度秋期 データベーススペシャリスト 午後I 問1 データベース設計（公式問題PDF 10ページ）",
      "2020年度秋期 データベーススペシャリスト 午後I 問1 データベース設計（公式問題PDF 11ページ）",
      "2020年度秋期 データベーススペシャリスト 午後I 問1 データベース設計（公式問題PDF 12ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-official/db/2020-autumn-pm1/q1-answer-p01.webp",
      "/questions/ipa-official/db/2020-autumn-pm1/q1-answer-p02.webp"
    ],
    "answerImageAltTexts": [
      "問1の公式解答例（1ページ）",
      "問1の公式解答例（2ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000d05l-att/2020r02o_db_pm1_qs.pdf#page=6",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000d05l-att/2020r02o_db_pm1_ans.pdf#page=1",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）「2020年度秋期 データベーススペシャリスト 午後I」",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "db-2020a-pm1-q2",
    "exam": "db",
    "year": 2020,
    "season": "autumn",
    "session": "pm1",
    "qNumber": 2,
    "type": "descriptive",
    "category": "データベース",
    "topicTags": [
      "レプリケーション",
      "トランザクション"
    ],
    "difficulty": 4,
    "question": "データベースの実装",
    "answer": "設問１     a  CASE WHEN\n              b  IS NULL\n              c  LEFT [OUTER] JOIN\n              d  BETWEEN\n              e  AND\n              f  ORDER BY\n              g  DESC\n 設問２  (1) あ 同じ座席 又は 同じチケット\n       い 購入できない\n       う 購入番号\n       え NULL\n       お コミット\n         (2)  ISOLATION レベル ②\n       理由 同時実行した他者が同じ座席を仮予約できないようにするため\n 設問３  (1) ア 席種在庫\n                                          順不同\n       イ 座席状況\n       ウ  1 か所のデータを複数か所に複製\n         (2) エ キャンセルされた座席が空席として表示されない。\n         (3)\n            レプリケーション元テーブル     レプリケーション対象列\n\n           座席状況             空席フラグ\n\n           席種在庫             空席数",
    "modelAnswer": "```text\n設問１     a  CASE WHEN\n              b  IS NULL\n              c  LEFT [OUTER] JOIN\n              d  BETWEEN\n              e  AND\n              f  ORDER BY\n              g  DESC\n 設問２  (1) あ 同じ座席 又は 同じチケット\n       い 購入できない\n       う 購入番号\n       え NULL\n       お コミット\n         (2)  ISOLATION レベル ②\n       理由 同時実行した他者が同じ座席を仮予約できないようにするため\n 設問３  (1) ア 席種在庫\n                                          順不同\n       イ 座席状況\n       ウ  1 か所のデータを複数か所に複製\n         (2) エ キャンセルされた座席が空席として表示されない。\n         (3)\n            レプリケーション元テーブル     レプリケーション対象列\n\n           座席状況             空席フラグ\n\n           席種在庫             空席数\n```",
    "explanation": "**設問1　予約が入っていない席も一覧に残す**\n外部結合（LEFT JOIN）は、右側に対応する行がなくても、左側の行を残す結合です。座席を左側に置けば、購入情報がまだない席も表示対象にできます。その行では購入側の値がNULL（値がない）になるので、CASE WHENとIS NULLで表示を出し分けます。BETWEENとANDで範囲を指定し、ORDER BYとDESCで指定した値が大きい順に並べます。\n\n**設問2・3　二重予約と空席表示の遅れを分ける**\n空席を確認してから仮予約する間に別の会員も同じ席を選べると、両方が空席だと判断します。分離レベル②によって、先の処理が確定するまで同じ席を別の処理で仮予約できないようにします。レプリケーションはデータの複製です。複製側に取消しが反映されるまで、その席は空席と表示されません。表示に必要な「座席状況」の空席フラグと「席種在庫」の空席数を複製することで、どの席が空き、同じ席種に何席残っているかの両方を示せます。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-official/db/2020-autumn-pm1/p03.webp",
      "/questions/ipa-official/db/2020-autumn-pm1/p04.webp",
      "/questions/ipa-official/db/2020-autumn-pm1/p05.webp",
      "/questions/ipa-official/db/2020-autumn-pm1/p13.webp",
      "/questions/ipa-official/db/2020-autumn-pm1/p14.webp",
      "/questions/ipa-official/db/2020-autumn-pm1/p15.webp",
      "/questions/ipa-official/db/2020-autumn-pm1/p16.webp",
      "/questions/ipa-official/db/2020-autumn-pm1/p17.webp",
      "/questions/ipa-official/db/2020-autumn-pm1/p18.webp",
      "/questions/ipa-official/db/2020-autumn-pm1/p19.webp"
    ],
    "imageAltTexts": [
      "2020年度秋期 データベーススペシャリスト 午後I 共通事項（公式問題PDF 3ページ）",
      "2020年度秋期 データベーススペシャリスト 午後I 共通事項（公式問題PDF 4ページ）",
      "2020年度秋期 データベーススペシャリスト 午後I 共通事項（公式問題PDF 5ページ）",
      "2020年度秋期 データベーススペシャリスト 午後I 問2 データベースの実装（公式問題PDF 13ページ）",
      "2020年度秋期 データベーススペシャリスト 午後I 問2 データベースの実装（公式問題PDF 14ページ）",
      "2020年度秋期 データベーススペシャリスト 午後I 問2 データベースの実装（公式問題PDF 15ページ）",
      "2020年度秋期 データベーススペシャリスト 午後I 問2 データベースの実装（公式問題PDF 16ページ）",
      "2020年度秋期 データベーススペシャリスト 午後I 問2 データベースの実装（公式問題PDF 17ページ）",
      "2020年度秋期 データベーススペシャリスト 午後I 問2 データベースの実装（公式問題PDF 18ページ）",
      "2020年度秋期 データベーススペシャリスト 午後I 問2 データベースの実装（公式問題PDF 19ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-official/db/2020-autumn-pm1/q2-answer-p03.webp"
    ],
    "answerImageAltTexts": [
      "問2の公式解答例（3ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000d05l-att/2020r02o_db_pm1_qs.pdf#page=13",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000d05l-att/2020r02o_db_pm1_ans.pdf#page=3",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）「2020年度秋期 データベーススペシャリスト 午後I」",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "db-2020a-pm1-q3",
    "exam": "db",
    "year": 2020,
    "season": "autumn",
    "session": "pm1",
    "qNumber": 3,
    "type": "descriptive",
    "category": "データベース",
    "topicTags": [
      "外部キー",
      "集計"
    ],
    "difficulty": 4,
    "question": "データウェアハウス",
    "answer": "設問１  (1)  a 地域(地域コード)\n              b 社員(社員ID)\n         (2) 場合 個人会員番号と法人会員番号が重複する場合\n       不都合 会員番号の登録が主キー重複違反で失敗する\n         (3)  c  Y\n              d  Y\n              e  N\n              f  N\n              g  N\n              h  RESTRICT\n              i  SET NULL\n              j 性別 IN (‘M’,‘F’)\n              k 年代 IS NOT NULL                         順不同\n              l 担当社員ID IS NULL\n              m 年代 IS NULL\n 設問２  (1) あ ②\n       い ①\n       う ⑥\n                                          順不同\n       え ④\n       お ⑧\n       か ⑨                                 順不同\n       き ⑩\n       く ⑫\n         (2)  販売額  分析対象の商品が全く売れなかった店舗の場合\n       クーポン額 分析対象の商品にクーポンを適用しなかった場合\n 設問３  (1) イ  200\n       ロ  36,000\n       ハ  4,200\n         (2)  A 性別，年代，小分類コード",
    "modelAnswer": "```text\n設問１  (1)  a 地域(地域コード)\n              b 社員(社員ID)\n         (2) 場合 個人会員番号と法人会員番号が重複する場合\n       不都合 会員番号の登録が主キー重複違反で失敗する\n         (3)  c  Y\n              d  Y\n              e  N\n              f  N\n              g  N\n              h  RESTRICT\n              i  SET NULL\n              j 性別 IN (‘M’,‘F’)\n              k 年代 IS NOT NULL                         順不同\n              l 担当社員ID IS NULL\n              m 年代 IS NULL\n 設問２  (1) あ ②\n       い ①\n       う ⑥\n                                          順不同\n       え ④\n       お ⑧\n       か ⑨                                 順不同\n       き ⑩\n       く ⑫\n         (2)  販売額  分析対象の商品が全く売れなかった店舗の場合\n       クーポン額 分析対象の商品にクーポンを適用しなかった場合\n 設問３  (1) イ  200\n       ロ  36,000\n       ハ  4,200\n         (2)  A 性別，年代，小分類コード\n```",
    "explanation": "**設問1　統合する表で重複と空欄を防ぐ**\n主キーは、表の中の1行を指定する番号です。個人用と法人用の会員番号を別々に発行していたとき、両方に同じ番号があると、統合した表に2行目を登録できません。会員の種類によって必須の項目は違います。個人の場合は性別・年代の条件を満たし、担当社員IDを空欄にします。法人には個人の年代を入れません。参照先を消したときのRESTRICTは削除を止め、SET NULLは残った行の参照を空欄にします。\n\n**設問2・3　売上を集計できない場合も意味を残す**\n分析する商品が全く売れない店舗も表示するには、店舗と売上を結び付けるときに店舗側を残します。クーポン額に値がない場合は、その商品にクーポンを適用した記録がない可能性があります。集計用の小さな表を設計するときは、性別・年代・小分類コードを集計の軸とし、どこまで細かく結果を残すかを決めます。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-official/db/2020-autumn-pm1/p03.webp",
      "/questions/ipa-official/db/2020-autumn-pm1/p04.webp",
      "/questions/ipa-official/db/2020-autumn-pm1/p05.webp",
      "/questions/ipa-official/db/2020-autumn-pm1/p20.webp",
      "/questions/ipa-official/db/2020-autumn-pm1/p21.webp",
      "/questions/ipa-official/db/2020-autumn-pm1/p22.webp",
      "/questions/ipa-official/db/2020-autumn-pm1/p23.webp",
      "/questions/ipa-official/db/2020-autumn-pm1/p24.webp",
      "/questions/ipa-official/db/2020-autumn-pm1/p25.webp"
    ],
    "imageAltTexts": [
      "2020年度秋期 データベーススペシャリスト 午後I 共通事項（公式問題PDF 3ページ）",
      "2020年度秋期 データベーススペシャリスト 午後I 共通事項（公式問題PDF 4ページ）",
      "2020年度秋期 データベーススペシャリスト 午後I 共通事項（公式問題PDF 5ページ）",
      "2020年度秋期 データベーススペシャリスト 午後I 問3 データウェアハウス（公式問題PDF 20ページ）",
      "2020年度秋期 データベーススペシャリスト 午後I 問3 データウェアハウス（公式問題PDF 21ページ）",
      "2020年度秋期 データベーススペシャリスト 午後I 問3 データウェアハウス（公式問題PDF 22ページ）",
      "2020年度秋期 データベーススペシャリスト 午後I 問3 データウェアハウス（公式問題PDF 23ページ）",
      "2020年度秋期 データベーススペシャリスト 午後I 問3 データウェアハウス（公式問題PDF 24ページ）",
      "2020年度秋期 データベーススペシャリスト 午後I 問3 データウェアハウス（公式問題PDF 25ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-official/db/2020-autumn-pm1/q3-answer-p04.webp"
    ],
    "answerImageAltTexts": [
      "問3の公式解答例（4ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000d05l-att/2020r02o_db_pm1_qs.pdf#page=20",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000d05l-att/2020r02o_db_pm1_ans.pdf#page=4",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）「2020年度秋期 データベーススペシャリスト 午後I」",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  }
];
