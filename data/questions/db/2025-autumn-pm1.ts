import type { Question } from "@/lib/questions/types";

/** Full official originals and answer figures, with independently authored explanations. */
export const DB_2025_AUTUMN_PM1_QUESTIONS: Question[] = [
  {
    "id": "db-2025a-pm1-q1",
    "exam": "db",
    "year": 2025,
    "season": "autumn",
    "session": "pm1",
    "qNumber": 1,
    "type": "descriptive",
    "category": "データベース",
    "topicTags": [
      "概念データモデル",
      "関係スキーマ",
      "汎化",
      "講義受講管理"
    ],
    "difficulty": 5,
    "question": "問1 大学の学習管理システムの概念データモデリングに関する次の記述を読んで，設問に答えよ。",
    "answer": "| 設問 | 解答例・解答の要点 |\n| --- | --- |\n| 設問1(1) a | 教員講義補助 |\n| 設問1(2) | リレーションシップは公式解答例の原本画像を参照 |\n| 設問1(3) ア | 接続先URL，担当教員番号 |\n| イ | 開講年月日，[開講形態区分] |\n| ウ | [開講形態区分] |\n| エ | 開講場所 |\n| オ | オンライン教室ID |\n| カ | 動画視聴ファイル名，公開開始年月日時分，公開終了年月日時分 |\n| キ | 学科コード，科目ID，年度，学期，講義番号 |\n| ク | 公開開始年月日，公開終了年月日 |\n| ケ | 解答期限時刻，解答入力ページURL |\n| コ | 学科コード，科目ID，年度，学期，学籍番号，成績 |\n| サ | 受講年月日 |\n| シ | 遅刻フラグ，早退フラグ |\n| ス | 受講完了年月日 |\n| 設問2 セ | 課題観点記述 |\n| ソ | レポート提出先URL，提出開始年月日，提出終了年月日 |\n| タ | 評価年月日 |\n| チ | 得点 |\n| ツ | レポート評価 |\n\nリレーションシップと実線・破線の下線は、以下の公式解答例の原本画像で確認できる。",
    "modelAnswer": "| 設問 | 解答例・解答の要点 |\n| --- | --- |\n| 設問1(1) a | 教員講義補助 |\n| 設問1(2) | リレーションシップは公式解答例の原本画像を参照 |\n| 設問1(3) ア | 接続先URL，担当教員番号 |\n| イ | 開講年月日，[開講形態区分] |\n| ウ | [開講形態区分] |\n| エ | 開講場所 |\n| オ | オンライン教室ID |\n| カ | 動画視聴ファイル名，公開開始年月日時分，公開終了年月日時分 |\n| キ | 学科コード，科目ID，年度，学期，講義番号 |\n| ク | 公開開始年月日，公開終了年月日 |\n| ケ | 解答期限時刻，解答入力ページURL |\n| コ | 学科コード，科目ID，年度，学期，学籍番号，成績 |\n| サ | 受講年月日 |\n| シ | 遅刻フラグ，早退フラグ |\n| ス | 受講完了年月日 |\n| 設問2 セ | 課題観点記述 |\n| ソ | レポート提出先URL，提出開始年月日，提出終了年月日 |\n| タ | 評価年月日 |\n| チ | 得点 |\n| ツ | レポート評価 |\n\nリレーションシップと実線・破線の下線は、以下の公式解答例の原本画像で確認できる。",
    "explanation": "**設問1　どの表が何を1件として記録するか**\n学生が科目を取る「履修登録」と、特定の回に出席する「受講」を分けます。科目は学科と科目IDで、いつ開かれたかは年度・学期で区別します。設問1(3)のキで個々の講義を指定するときは、さらに講義番号が要ります。コは学生による履修登録なので、年度・学期までの科目の識別情報に学籍番号を加え、結果として成績を持ちます。教員も、主担当と講義補助とでは講義との結び付きが違います。\n\n共通する項目は上のまとまりに置き、各方式だけの項目は下に置きます。たとえば教室で開く講義では開講場所、オンライン教室なら教室ID、動画ならファイル名と公開期間が要ります。決まった時刻に参加する方式なら、遅刻・早退を記録できます。動画を都合のよいときに見る方式では、受講完了日を記録します。\n\n**設問2　課題と提出結果**\n課題の評価観点と提出先・提出期間は、学生が提出する前に定まります。得点や評価年月日は、学生の提出物を評価して初めて定まります。この違いから、課題の説明と個別の評価結果を別の記録に置きます。\n\n出典：[IPAの公式問題PDF](https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_db_pm1_qs.pdf)・[公式解答例](https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_db_pm1_ans.pdf)。",
    "hasImage": true,
    "imageUrls": [
      "/questions/db/2025-autumn-pm1/original-p03.jpeg",
      "/questions/db/2025-autumn-pm1/original-p04.jpeg",
      "/questions/db/2025-autumn-pm1/original-p05.jpeg",
      "/questions/db/2025-autumn-pm1/original-p06.jpeg",
      "/questions/db/2025-autumn-pm1/original-p07.jpeg",
      "/questions/db/2025-autumn-pm1/original-p08.jpeg",
      "/questions/db/2025-autumn-pm1/original-p09.jpeg",
      "/questions/db/2025-autumn-pm1/original-p10.jpeg",
      "/questions/db/2025-autumn-pm1/original-p11.jpeg"
    ],
    "imageAltTexts": [
      "2025年度秋期 DB 午後I 共通の表記ルール（冊子3ページ）",
      "2025年度秋期 DB 午後I 共通の表記ルール（冊子4ページ）",
      "2025年度秋期 DB 午後I 共通の表記ルール（冊子5ページ）",
      "2025年度秋期 DB 午後I 問1の本文・図表・設問（冊子6ページ）",
      "2025年度秋期 DB 午後I 問1の本文・図表・設問（冊子7ページ）",
      "2025年度秋期 DB 午後I 問1の本文・図表・設問（冊子8ページ）",
      "2025年度秋期 DB 午後I 問1の本文・図表・設問（冊子9ページ）",
      "2025年度秋期 DB 午後I 問1の本文・図表・設問（冊子10ページ）",
      "2025年度秋期 DB 午後I 問1の本文・図表・設問（冊子11ページ）"
    ],
    "answerImageUrls": [
      "/questions/db/2025-autumn-pm1/q1-answer-p01.png",
      "/questions/db/2025-autumn-pm1/q1-answer-p02.png"
    ],
    "answerImageAltTexts": [
      "IPA公式解答例 DB 2025年度秋期 午後I 問1（解答例1ページ）",
      "IPA公式解答例 DB 2025年度秋期 午後I 問1（解答例2ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_db_pm1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_db_pm1_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）「2025年度秋期 データベーススペシャリスト試験 午後I 問題・解答例」",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18"
  },
  {
    "id": "db-2025a-pm1-q2",
    "exam": "db",
    "year": 2025,
    "season": "autumn",
    "session": "pm1",
    "qNumber": 2,
    "type": "descriptive",
    "category": "データベース",
    "topicTags": [
      "関数従属性",
      "正規化",
      "データモデル",
      "販売管理"
    ],
    "difficulty": 5,
    "question": "問2 化学メーカーの営業販売管理システムの概念データモデリングに関する次の記述を読んで，設問に答えよ。",
    "answer": "| 設問 | 解答例・解答の要点 |\n| --- | --- |\n| 設問1(1) | {案件コード，従業員コード，商談開始年月日時分} |\n| 設問1(2)(a) | 第1正規形 |\n| 設問1(2)(b) 根拠 | 全ての属性が単一値をとり，候補キーの一部である“従業員コード”に関数従属する“従業員氏名”があるから |\n| 関係スキーマ：従業員 | 従業員（従業員コード，従業員氏名） |\n| 関係スキーマ：案件担当従業員 | 案件担当従業員（案件コード，従業員コード，案件担当開始年月日，案件担当終了年月日，担当業務内容） |\n| 関係スキーマ：商談参加従業員 | 商談参加従業員（案件コード，商談開始年月日時分，従業員コード） |\n| 設問2(1) | リレーションシップは公式解答例の原本画像を参照 |\n| 設問2(2) a | 公表仕様 |\n| b | 得意先コード，製品型番 |\n| c | 案件コード，商談開始年月日時分 |\n| d | 案件コード，合計金額 |\n| 設問3(1) | リレーションシップは公式解答例の原本画像を参照 |\n| 設問3(2) 納期調整 | 納期調整（契約番号，要求番号，納期調整番号，出荷番号，納品可能年月日時分，納品可能数量，確定フラグ） |\n| 設問3(2) 出荷 | 出荷（出荷番号，出荷数量，出荷年月日時分） |\n\nリレーションシップと実線・破線の下線は、以下の公式解答例の原本画像で確認できる。",
    "modelAnswer": "| 設問 | 解答例・解答の要点 |\n| --- | --- |\n| 設問1(1) | {案件コード，従業員コード，商談開始年月日時分} |\n| 設問1(2)(a) | 第1正規形 |\n| 設問1(2)(b) 根拠 | 全ての属性が単一値をとり，候補キーの一部である“従業員コード”に関数従属する“従業員氏名”があるから |\n| 関係スキーマ：従業員 | 従業員（従業員コード，従業員氏名） |\n| 関係スキーマ：案件担当従業員 | 案件担当従業員（案件コード，従業員コード，案件担当開始年月日，案件担当終了年月日，担当業務内容） |\n| 関係スキーマ：商談参加従業員 | 商談参加従業員（案件コード，商談開始年月日時分，従業員コード） |\n| 設問2(1) | リレーションシップは公式解答例の原本画像を参照 |\n| 設問2(2) a | 公表仕様 |\n| b | 得意先コード，製品型番 |\n| c | 案件コード，商談開始年月日時分 |\n| d | 案件コード，合計金額 |\n| 設問3(1) | リレーションシップは公式解答例の原本画像を参照 |\n| 設問3(2) 納期調整 | 納期調整（契約番号，要求番号，納期調整番号，出荷番号，納品可能年月日時分，納品可能数量，確定フラグ） |\n| 設問3(2) 出荷 | 出荷（出荷番号，出荷数量，出荷年月日時分） |\n\nリレーションシップと実線・破線の下線は、以下の公式解答例の原本画像で確認できる。",
    "explanation": "**設問1　キーを探して表を分ける**\n候補キーは、行を他と見分けるために必要な最小の項目の組です。この表では、同じ案件に同じ従業員が何度も商談に出られます。同じ商談にも複数の従業員が出られます。そこで案件コード、従業員コード、商談開始年月日時分の3つで1行を特定します。欄が1つの値だけを持つので第1正規形です。従業員氏名は従業員コードだけで決まるので、キーの全てが必要という第2正規形の条件は満たしません。氏名は従業員の表へ、担当の期間や内容は案件担当の表へ、出席者は商談参加の表へ移します。\n\n**設問2・3　業務の出来事を記録する**\n商談は同じ案件でも繰り返されるので、商談を参照するcには案件コードと開始年月日時分を使います。合計金額は見積りなど金額をまとめる単位に置きます。納品では、得意先からの要求、納品できる日時や数量の調整、実際の出荷を分けます。納期調整番号は契約番号と要求番号の下で調整を見分け、出荷番号は確定した調整を実際の出荷に結びます。出荷数量と出荷日時は出荷側に持ちます。\n\n出典：[IPAの公式問題PDF](https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_db_pm1_qs.pdf)・[公式解答例](https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_db_pm1_ans.pdf)。",
    "hasImage": true,
    "imageUrls": [
      "/questions/db/2025-autumn-pm1/original-p03.jpeg",
      "/questions/db/2025-autumn-pm1/original-p04.jpeg",
      "/questions/db/2025-autumn-pm1/original-p05.jpeg",
      "/questions/db/2025-autumn-pm1/original-p12.jpeg",
      "/questions/db/2025-autumn-pm1/original-p13.jpeg",
      "/questions/db/2025-autumn-pm1/original-p14.jpeg",
      "/questions/db/2025-autumn-pm1/original-p15.jpeg",
      "/questions/db/2025-autumn-pm1/original-p16.jpeg",
      "/questions/db/2025-autumn-pm1/original-p17.jpeg"
    ],
    "imageAltTexts": [
      "2025年度秋期 DB 午後I 共通の表記ルール（冊子3ページ）",
      "2025年度秋期 DB 午後I 共通の表記ルール（冊子4ページ）",
      "2025年度秋期 DB 午後I 共通の表記ルール（冊子5ページ）",
      "2025年度秋期 DB 午後I 問2の本文・図表・設問（冊子12ページ）",
      "2025年度秋期 DB 午後I 問2の本文・図表・設問（冊子13ページ）",
      "2025年度秋期 DB 午後I 問2の本文・図表・設問（冊子14ページ）",
      "2025年度秋期 DB 午後I 問2の本文・図表・設問（冊子15ページ）",
      "2025年度秋期 DB 午後I 問2の本文・図表・設問（冊子16ページ）",
      "2025年度秋期 DB 午後I 問2の本文・図表・設問（冊子17ページ）"
    ],
    "answerImageUrls": [
      "/questions/db/2025-autumn-pm1/q2-answer-p03.png"
    ],
    "answerImageAltTexts": [
      "IPA公式解答例 DB 2025年度秋期 午後I 問2（解答例3ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_db_pm1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_db_pm1_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）「2025年度秋期 データベーススペシャリスト試験 午後I 問題・解答例」",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18"
  },
  {
    "id": "db-2025a-pm1-q3",
    "exam": "db",
    "year": 2025,
    "season": "autumn",
    "session": "pm1",
    "qNumber": 3,
    "type": "descriptive",
    "category": "データベース",
    "topicTags": [
      "SQL",
      "移動平均",
      "排他制御",
      "トランザクション",
      "索引"
    ],
    "difficulty": 5,
    "question": "問3 オフィスじゅう器メーカーの在庫管理システムのデータベース実装に関する次の記述を読んで，設問に答えよ。",
    "answer": "| 設問 | 解答例・解答の要点 |\n| --- | --- |\n| 設問1(1) a | SUM(出庫数量) |\n| b | SUM(入庫数量) |\n| c | 当日出庫数量 |\n| d | 当日入庫数量 |\n| e | AVG(在庫数量) |\n| f | 倉庫コード, 部品番号 |\n| g | 履歴年月日 |\n| h | 3 |\n| i | 3 |\n| 設問1(2) | 計7日間のデータがそろわない期間は対象外だから |\n| 設問2(1) j | ① |\n| k | ② |\n| 設問2(2) l | 最終更新TS列の値も取得 |\n| m | 最終更新TS列が①で取得した値と一致する |\n| n | ① |\n| 設問2(3) o | 出庫可能在庫数量を超過 |\n| 設問2(4) p | FOR UPDATE句を指定 |\n| 設問3(1) q | 出庫 |\n| r | 出庫倉庫コード |\n| s | 部品番号 |\n| t | 更新 |\n| u | ロックの解放待ち |\n| v | 処理状況 |\n| 設問3(2) | 出庫の処理が進むたびに索引キーの値が変わるから |\n\nリレーションシップと実線・破線の下線は、以下の公式解答例の原本画像で確認できる。",
    "modelAnswer": "| 設問 | 解答例・解答の要点 |\n| --- | --- |\n| 設問1(1) a | SUM(出庫数量) |\n| b | SUM(入庫数量) |\n| c | 当日出庫数量 |\n| d | 当日入庫数量 |\n| e | AVG(在庫数量) |\n| f | 倉庫コード, 部品番号 |\n| g | 履歴年月日 |\n| h | 3 |\n| i | 3 |\n| 設問1(2) | 計7日間のデータがそろわない期間は対象外だから |\n| 設問2(1) j | ① |\n| k | ② |\n| 設問2(2) l | 最終更新TS列の値も取得 |\n| m | 最終更新TS列が①で取得した値と一致する |\n| n | ① |\n| 設問2(3) o | 出庫可能在庫数量を超過 |\n| 設問2(4) p | FOR UPDATE句を指定 |\n| 設問3(1) q | 出庫 |\n| r | 出庫倉庫コード |\n| s | 部品番号 |\n| t | 更新 |\n| u | ロックの解放待ち |\n| v | 処理状況 |\n| 設問3(2) | 出庫の処理が進むたびに索引キーの値が変わるから |\n\nリレーションシップと実線・破線の下線は、以下の公式解答例の原本画像で確認できる。",
    "explanation": "**設問1　倉庫と部品ごとの在庫を計算する**\nSUMは数量を足す関数です。当日の入庫・出庫をそれぞれ足します。AVGは平均です。中央移動平均では基準日の前3日、その日、後3日を使うので、3 + 1 + 3 = 7 日分です。倉庫コードと部品番号でグループを分け、履歴年月日順に並べます。表の端で前後の日が足りないと、7日間の平均にならないので除きます。\n\n**設問2　同じ在庫を同時に変更するとき**\n在庫を読んでから出庫数を書き込む間に、別の処理が先に在庫を減らすことがあります。最終更新TSは、最後に変更された時刻の印です。①で値も読み、②では値が一致するときだけ更新します。違えば古い値で引き算せず、①から読み直して出庫可能数を再確認します。先に行を確保する方法では、FOR UPDATEで他の処理による更新を待たせます。\n\n**設問3　処理を待つ理由**\n同じ倉庫・部品の行を更新しようとしても、別の処理が先に行を確保していれば解放まで待ちます。処理状況を索引に入れると、出庫が次の状態へ進むたびに索引の値まで変わります。索引は目的の行を見つけやすくする目次ですが、この場合は書き換えの負荷も生じます。\n\n出典：[IPAの公式問題PDF](https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_db_pm1_qs.pdf)・[公式解答例](https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_db_pm1_ans.pdf)。",
    "hasImage": true,
    "imageUrls": [
      "/questions/db/2025-autumn-pm1/original-p03.jpeg",
      "/questions/db/2025-autumn-pm1/original-p04.jpeg",
      "/questions/db/2025-autumn-pm1/original-p05.jpeg",
      "/questions/db/2025-autumn-pm1/original-p18.jpeg",
      "/questions/db/2025-autumn-pm1/original-p19.jpeg",
      "/questions/db/2025-autumn-pm1/original-p20.jpeg",
      "/questions/db/2025-autumn-pm1/original-p21.jpeg",
      "/questions/db/2025-autumn-pm1/original-p22.jpeg",
      "/questions/db/2025-autumn-pm1/original-p23.jpeg",
      "/questions/db/2025-autumn-pm1/original-p24.jpeg"
    ],
    "imageAltTexts": [
      "2025年度秋期 DB 午後I 共通の表記ルール（冊子3ページ）",
      "2025年度秋期 DB 午後I 共通の表記ルール（冊子4ページ）",
      "2025年度秋期 DB 午後I 共通の表記ルール（冊子5ページ）",
      "2025年度秋期 DB 午後I 問3の本文・図表・設問（冊子18ページ）",
      "2025年度秋期 DB 午後I 問3の本文・図表・設問（冊子19ページ）",
      "2025年度秋期 DB 午後I 問3の本文・図表・設問（冊子20ページ）",
      "2025年度秋期 DB 午後I 問3の本文・図表・設問（冊子21ページ）",
      "2025年度秋期 DB 午後I 問3の本文・図表・設問（冊子22ページ）",
      "2025年度秋期 DB 午後I 問3の本文・図表・設問（冊子23ページ）",
      "2025年度秋期 DB 午後I 問3の本文・図表・設問（冊子24ページ）"
    ],
    "answerImageUrls": [
      "/questions/db/2025-autumn-pm1/q3-answer-p04.png"
    ],
    "answerImageAltTexts": [
      "IPA公式解答例 DB 2025年度秋期 午後I 問3（解答例4ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_db_pm1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_db_pm1_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）「2025年度秋期 データベーススペシャリスト試験 午後I 問題・解答例」",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18"
  }
];
