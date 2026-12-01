import type { Question } from "@/lib/questions/types";

export const FE_QUESTIONS_2018_AUTUMN_PM: Question[] = [
  {
    "id": "fe-2018a-pm-q1",
    "exam": "fe",
    "year": 2018,
    "season": "autumn",
    "session": "pm",
    "qNumber": 1,
    "type": "descriptive",
    "category": "午後記述",
    "topicTags": [
      "情報セキュリティ事故と対策"
    ],
    "difficulty": 4,
    "question": "問1　情報セキュリティ事故と対策",
    "answer": "問1   設問1     ウ\n     設問2  ａ  エ\n         ｂ  ア\n         ｃ  エ\n     設問3     イ\n\n問１\n                       出題趣旨\n  情報セキュリティ事故発生時には，被害の拡大を防止するとともに，原因を速やかに特定して適切な再発防\n 止策を施す必要がある。中でも，外部からの攻撃によるセキュリティ事故の場合は，事故の原因となり得る脆\n 弱性の内容や攻撃の手口を理解しておくことは，攻撃からの防御，原因の特定及び再発防止策の実施において\n 重要である。\n  本問は，インターネットを経由した攻撃を題材に，公開しているWeb サイトで情報セキュリティ事故が発生\n した場合の，原因の特定と適切な対策の立案を主題としている。\n  本問では，Web サイトへの攻撃手法の理解及び事故を踏まえたシステム面での適切な対策を立案する能力を\n 評価する。",
    "explanation": "**設問1**　Webアプリが受け取った入力をSQL文の一部として処理してしまい、データベースが意図しない操作を行うのがウのSQLインジェクションです。アは接続先の誘導、イはDBへの直接ログイン、エは通信の盗聴を説明しています。\n\n**設問2**　aはエです。文字列連結を行う場合、入力値がSQLの構文として解釈されないようにします。表にあるプレースホルダはSQL文と入力値を分ける対策です。ファイル名の制限、メモリ安全性、HTML出力のエスケープはSQL文の組立てに対する対策とは異なります。bはアです。合意した保管期間を過ぎたデータを削除すると、流出し得る情報を減らせます。即時削除は適切な保管期間を考慮せず、署名やバックアップでも保管量は減りません。cはエです。DBのアクセスログがあれば、どのデータにいつアクセスされたかを事後に調べられます。端末の起動制限、ミドルウェアの削減、ディスク整理からはその履歴を得られません。\n\n**設問3**　イのWAFはWebアプリへの不正なリクエストを検知・遮断するための対策です。DBをDMZへ移す方法、Webサーバの冗長化、保守PCのパスワード強化は、判明したWebアプリの弱点を狙うリクエストを遮断しません。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa/fe/2018-autumn-pm/page-06.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-07.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-08.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-09.webp"
    ],
    "imageAltTexts": [
      "基本情報技術者 2018年度秋期 午後 問1　情報セキュリティ事故と対策（公式問題PDF 6ページ）",
      "基本情報技術者 2018年度秋期 午後 問1　情報セキュリティ事故と対策（公式問題PDF 7ページ）",
      "基本情報技術者 2018年度秋期 午後 問1　情報セキュリティ事故と対策（公式問題PDF 8ページ）",
      "基本情報技術者 2018年度秋期 午後 問1　情報セキュリティ事故と対策（公式問題PDF 9ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa/fe/2018-autumn-pm/answer-q1-p01.webp",
      "/questions/ipa/fe/2018-autumn-pm/answer-q1-p02.webp"
    ],
    "answerImageAltTexts": [
      "基本情報技術者 2018年度秋期 午後 問1　情報セキュリティ事故と対策 公式解答例（公式PDF 1ページ）",
      "基本情報技術者 2018年度秋期 午後 問1　情報セキュリティ事故と対策 公式解答例（公式PDF 2ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_fe_pm_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_fe_pm_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）基本情報技術者 2018年度秋期 午後",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "fe-2018a-pm-q2",
    "exam": "fe",
    "year": 2018,
    "season": "autumn",
    "session": "pm",
    "qNumber": 2,
    "type": "descriptive",
    "category": "午後記述",
    "topicTags": [
      "プロセスのスケジューリング"
    ],
    "difficulty": 4,
    "question": "問2　プロセスのスケジューリング",
    "answer": "問2   設問1     オ\n     設問2  ａ  イ\n         ｂ  イ\n         ｃ  キ\n\n問２\n                       出題趣旨\n  ソフトウェアに関する技術として，OS の機能の一つである，プロセスをCPU に割り当てる順序を決定する\n 方式（プロセスのスケジューリング）を理解しておくことは重要である。\n  本問は，プロセスの状態遷移，代表的なプロセスのスケジューリングであるラウンドロビン方式及び優先度\n 順方式についての理解を主題としている。\n  本問では，入出力処理を含んだプロセスの状態遷移や，優先度順方式における優先度の推移やプロセスの実\n 行順序を理解する能力を評価する。",
    "explanation": "**設問1**　20ミリ秒ずつ区切ると、CPU処理は順に30＝20＋10、50＝20＋20＋10、10ミリ秒です。実行可能から実行への遷移①は2＋3＋1＝6回、入出力開始②と完了③は各2回、割当て時間の経過による中断④は1＋2＝3回なのでオです。①を3回とする案は再開を数えておらず、④の0回や4回は分割の回数に合いません。\n\n**設問2**　初期優先度は3で、時間切れのたびに1段下げ、入出力完了時に5へ上げます。処理1で3→2、最初の入出力後に5、処理2で5→4→3、次の入出力後に5なのでaはイです。時間切れで上げる案や、入出力完了時に5へ戻さない案は規則に反します。Aは0〜20、Bは20〜40、Cは40〜60ミリ秒に実行されます。Bは生成時刻10ではAを中断しないのでbは20（イ）です。Cが入出力待ちになる60から同じ優先度で先に待っていたAが残り10ミリ秒を処理し、70（cのキ）で処理1を終えます。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa/fe/2018-autumn-pm/page-10.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-11.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-12.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-13.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-14.webp"
    ],
    "imageAltTexts": [
      "基本情報技術者 2018年度秋期 午後 問2　プロセスのスケジューリング（公式問題PDF 10ページ）",
      "基本情報技術者 2018年度秋期 午後 問2　プロセスのスケジューリング（公式問題PDF 11ページ）",
      "基本情報技術者 2018年度秋期 午後 問2　プロセスのスケジューリング（公式問題PDF 12ページ）",
      "基本情報技術者 2018年度秋期 午後 問2　プロセスのスケジューリング（公式問題PDF 13ページ）",
      "基本情報技術者 2018年度秋期 午後 問2　プロセスのスケジューリング（公式問題PDF 14ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa/fe/2018-autumn-pm/answer-q2-p01.webp",
      "/questions/ipa/fe/2018-autumn-pm/answer-q2-p02.webp"
    ],
    "answerImageAltTexts": [
      "基本情報技術者 2018年度秋期 午後 問2　プロセスのスケジューリング 公式解答例（公式PDF 1ページ）",
      "基本情報技術者 2018年度秋期 午後 問2　プロセスのスケジューリング 公式解答例（公式PDF 2ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_fe_pm_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_fe_pm_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）基本情報技術者 2018年度秋期 午後",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "fe-2018a-pm-q3",
    "exam": "fe",
    "year": 2018,
    "season": "autumn",
    "session": "pm",
    "qNumber": 3,
    "type": "descriptive",
    "category": "午後記述",
    "topicTags": [
      "コンサートチケット販売サイトの関係データベースの設計及び運用"
    ],
    "difficulty": 4,
    "question": "問3　コンサートチケット販売サイトの関係データベースの設計及び運用",
    "answer": "問3   設問1     ア\n     設問2  ａ  エ\n     設問3  ｂ  ア\n     設問4     ウ\n\n問３\n                       出題趣旨\n   Web 上の販売サイトでBtoC サービスを提供する場合，サイトの構築に当たっては関係データベースを用いる\n ことが多く，関係データベースの設計，運用を理解することは重要である。\n  本問は，コンサートチケット販売サイトを題材に，関係データベースからの必要な情報の抽出と，新たなサ\n ービスの導入に伴って修正した表の利用を主題としている。\n  本問では，表の制約，表の結合を用いた情報の抽出，及び表の更新処理を問うことによって，関係データベ\n ースの設計，運用に関する能力を評価する。",
    "explanation": "**設問1**　決済額は取消しを表す－1または0以上に制限するため、アの検査制約を使います。決済日は取消し時にNULLになり、席種のS・A・Bの制限は値の検査であり、表への参照とは別です。会員IDは販売表の複数行で同じ値を取り得ます。\n\n**設問2**　販売表を左外部結合で残し、決済額がNULL（支払待ち）または0以上（決済済み）の席数を足すのでaはエです。取消しの－1は再び販売できます。内部結合や決済表を残す右外部結合は、決済行がない支払待ちを落とします。－1を含める条件も不要です。\n\n**設問3**　決済期限日－今日＝3日となる販売を会員IDで会員表に結び、決済表に販売IDがないものを選ぶのでbはアです。他の案は決済表に行があることを求め、未決済の申込みを取れません。\n\n**設問4**　前日決済分の既存行をUPDATEし、CASE WHENで金額の高い方から条件を照合します。例えば19,999円ならfloor(19,999×0.02)＝399ポイントです。この指定のウが適切です。INSERTは別行を作り、CASE直後に条件式を書く案やIFを直接置く案はここで必要なCASE式の構文に合いません。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa/fe/2018-autumn-pm/page-15.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-16.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-17.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-18.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-19.webp"
    ],
    "imageAltTexts": [
      "基本情報技術者 2018年度秋期 午後 問3　コンサートチケット販売サイトの関係データベースの設計及び運用（公式問題PDF 15ページ）",
      "基本情報技術者 2018年度秋期 午後 問3　コンサートチケット販売サイトの関係データベースの設計及び運用（公式問題PDF 16ページ）",
      "基本情報技術者 2018年度秋期 午後 問3　コンサートチケット販売サイトの関係データベースの設計及び運用（公式問題PDF 17ページ）",
      "基本情報技術者 2018年度秋期 午後 問3　コンサートチケット販売サイトの関係データベースの設計及び運用（公式問題PDF 18ページ）",
      "基本情報技術者 2018年度秋期 午後 問3　コンサートチケット販売サイトの関係データベースの設計及び運用（公式問題PDF 19ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa/fe/2018-autumn-pm/answer-q3-p01.webp",
      "/questions/ipa/fe/2018-autumn-pm/answer-q3-p02.webp"
    ],
    "answerImageAltTexts": [
      "基本情報技術者 2018年度秋期 午後 問3　コンサートチケット販売サイトの関係データベースの設計及び運用 公式解答例（公式PDF 1ページ）",
      "基本情報技術者 2018年度秋期 午後 問3　コンサートチケット販売サイトの関係データベースの設計及び運用 公式解答例（公式PDF 2ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_fe_pm_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_fe_pm_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）基本情報技術者 2018年度秋期 午後",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "fe-2018a-pm-q4",
    "exam": "fe",
    "year": 2018,
    "season": "autumn",
    "session": "pm",
    "qNumber": 4,
    "type": "descriptive",
    "category": "午後記述",
    "topicTags": [
      "ネットワークの障害分析と対策"
    ],
    "difficulty": 4,
    "question": "問4　ネットワークの障害分析と対策",
    "answer": "問4       ａ  イ\n               順不同\n         ｂ  オ\n         ｃ  ウ\n         ｄ  ア\n               順不同\n         ｅ  カ\n\n問４\n                       出題趣旨\n  ネットワークの運用業務では，障害が発生したときの原因の特定や，障害発生の予防のための対策を施すこ\n とは重要である。\n  本問は，社内ネットワークの運用を題材に，障害の原因の切り分けと，障害発生の予防策の検討を主題とし\n ている。\n  本問では，障害の内容と，その後に実施した障害箇所特定のための切り分け作業の結果から，障害の原因と\n して考えられる箇所を絞り込む能力や，障害発生の予防を目的とした機器の増設において，機器構成による効\n 果の違いを検証する能力などを評価する。",
    "explanation": "B-2からも失敗するので、B-1だけの不具合では説明できません。B-1からPC1-2へのSSHが通り、同じ開発セグメントのPC1-2からPC1-1へのpingも通ります。従って、PC1-1のリモートデスクトップ機能やルータBのフィルタ設定が原因として残ります。a・bはイとオで、LANポートやスイッチの全面的な故障なら成功した通信も説明できません。\n\ncはウです。追加ルールは3件とも事務側から開発11側への通信です。SSHとリモートデスクトップの向きは合いますが、ファイルサーバへの要求は開発11側から事務側へ向かうため、追加された445番の許可では通りません。\n\n構成案1は両ルータが各セグメントにつながり、故障時に代替できるため可用性が上がります。セグメントごとの担当を変更でき、負荷を調整できます。従ってd・eはアとカです。機密性や原因の切分けは冗長化だけでは改善せず、接続先を増やす構成なのでケーブルの削減も理由になりません。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa/fe/2018-autumn-pm/page-20.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-21.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-22.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-23.webp"
    ],
    "imageAltTexts": [
      "基本情報技術者 2018年度秋期 午後 問4　ネットワークの障害分析と対策（公式問題PDF 20ページ）",
      "基本情報技術者 2018年度秋期 午後 問4　ネットワークの障害分析と対策（公式問題PDF 21ページ）",
      "基本情報技術者 2018年度秋期 午後 問4　ネットワークの障害分析と対策（公式問題PDF 22ページ）",
      "基本情報技術者 2018年度秋期 午後 問4　ネットワークの障害分析と対策（公式問題PDF 23ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa/fe/2018-autumn-pm/answer-q4-p01.webp",
      "/questions/ipa/fe/2018-autumn-pm/answer-q4-p02.webp"
    ],
    "answerImageAltTexts": [
      "基本情報技術者 2018年度秋期 午後 問4　ネットワークの障害分析と対策 公式解答例（公式PDF 1ページ）",
      "基本情報技術者 2018年度秋期 午後 問4　ネットワークの障害分析と対策 公式解答例（公式PDF 2ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_fe_pm_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_fe_pm_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）基本情報技術者 2018年度秋期 午後",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "fe-2018a-pm-q5",
    "exam": "fe",
    "year": 2018,
    "season": "autumn",
    "session": "pm",
    "qNumber": 5,
    "type": "descriptive",
    "category": "午後記述",
    "topicTags": [
      "購買管理システムで行う処理"
    ],
    "difficulty": 4,
    "question": "問5　購買管理システムで行う処理",
    "answer": "問5   設問1  ａ  ア\n     設問2  ｂ  ア\n         ｃ  オ\n     設問3  ｄ  イ\n         ｅ  ア\n\n問５\n                       出題趣旨\n  ソフトウェアの設計に際しては，処理における判定条件とそれに伴う動作を明確に示しておくことが求めら\n れる。\n  本問は，購買管理システムにおける購買ファイル更新可否チェック処理を題材に，チェック処理の設計とテ\n ストケースの設計を主題としている。\n  本問では，求められる処理の要件に基づいた流れ図を作成する能力と，出力するファイルに着目して決定表\n を作成する能力を評価する。\n\n\n                                                 2/4\n\n                                                                   ©2018 独立行政法人情報処理推進機構",
    "explanation": "**設問1**　一致する依頼IDがなければ新規の登録だけを通し、一致して購買受付または見積り中なら変更または削除を通します。図では既存レコードの変更が先に判定され、残りの削除をa2で判定するので、a1＝登録、a2＝削除のアです。等号を否定したり登録を変更に置き換えたりすると、許可と対象外が逆になります。\n\n**設問2**　bは見積り中の変更なので、変更行をY、更新用依頼ファイルをXとするアです。cは納品済みの削除なので、削除行をY、更新対象外ファイルをXとするオです。同じ依頼でも発注前と納品後では出力先が変わります。\n\n**設問3**　破線内で、ID 10000004は見積り中ですが同じIDを登録しようとするので対象外（dのイ）です。10000003は購買受付の削除、10000005は見積り中の変更なので、どちらも更新用（eのア）になります。10000006は発注済み、10000007と10000008は一致するIDがなく、いずれもこの破線内の分岐に入りません。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa/fe/2018-autumn-pm/page-24.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-25.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-26.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-27.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-28.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-29.webp"
    ],
    "imageAltTexts": [
      "基本情報技術者 2018年度秋期 午後 問5　購買管理システムで行う処理（公式問題PDF 24ページ）",
      "基本情報技術者 2018年度秋期 午後 問5　購買管理システムで行う処理（公式問題PDF 25ページ）",
      "基本情報技術者 2018年度秋期 午後 問5　購買管理システムで行う処理（公式問題PDF 26ページ）",
      "基本情報技術者 2018年度秋期 午後 問5　購買管理システムで行う処理（公式問題PDF 27ページ）",
      "基本情報技術者 2018年度秋期 午後 問5　購買管理システムで行う処理（公式問題PDF 28ページ）",
      "基本情報技術者 2018年度秋期 午後 問5　購買管理システムで行う処理（公式問題PDF 29ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa/fe/2018-autumn-pm/answer-q5-p01.webp",
      "/questions/ipa/fe/2018-autumn-pm/answer-q5-p02.webp"
    ],
    "answerImageAltTexts": [
      "基本情報技術者 2018年度秋期 午後 問5　購買管理システムで行う処理 公式解答例（公式PDF 1ページ）",
      "基本情報技術者 2018年度秋期 午後 問5　購買管理システムで行う処理 公式解答例（公式PDF 2ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_fe_pm_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_fe_pm_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）基本情報技術者 2018年度秋期 午後",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "fe-2018a-pm-q6",
    "exam": "fe",
    "year": 2018,
    "season": "autumn",
    "session": "pm",
    "qNumber": 6,
    "type": "descriptive",
    "category": "午後記述",
    "topicTags": [
      "プロジェクトのスケジュール作成"
    ],
    "difficulty": 4,
    "question": "問6　プロジェクトのスケジュール作成",
    "answer": "問6   設問1  ａ  ウ\n         ｂ  エ\n         ｃ  オ\n         ｄ  エ\n     設問2  ｅ  ウ\n               順不同\n         ｆ  ク\n         ｇ  オ\n\n問６\n                       出題趣旨\n  プロジェクトを円滑に進めるためには，スケジュール作成が重要である。\n  本問は，りん議書電子化プロジェクトを題材に，アローダイアグラムを用いたスケジュールの作成を主題と\n している。\n  本問では，アローダイアグラムを用いて，作業全体及び作業間の依存関係を把握し，整合性のあるスケジュ\n ールを作成する能力を評価する。",
    "explanation": "**設問1**　結合点3はAの1日とBの2日を待つのでmax(1, 2)＝2日です。結合点6はC・G経由の2＋3＋2＝7日、D経由の2＋4＝6日、結合点5経由の4日の最大で7日です。そこからI・Kで2＋3日掛かるので、最長はB→C→G→I→K（aのウ）、合計12日（bのエ）です。Jは最早7日、最遅12－2＝10日（cのオ）に開始でき、余裕は10－7＝3日（dのエ）です。他の経路や開始日の組合せは、合流で遅い作業を待つ条件を満たしません。\n\n**設問2**　GはFとCの完了を待つので4→5のダミー（ウ）が、EはDと外部設計Iの完了を待つので7→9のダミー（ク）が必要です。2→9や3→9では外部設計の完了を表せず、6からのダミーではGの開始にCを反映できません。Gの開始はmax(20＋30＋10, 20＋30＋20)＝70日で、G・H経由で結合点10に70＋40＋40＝150日に着きます。D・Eは130日、I・J・Kは140日で終わります。最後にL・M・Nの20＋20＋10日を足し、150＋50＝200日（gのオ）です。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa/fe/2018-autumn-pm/page-30.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-31.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-32.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-33.webp"
    ],
    "imageAltTexts": [
      "基本情報技術者 2018年度秋期 午後 問6　プロジェクトのスケジュール作成（公式問題PDF 30ページ）",
      "基本情報技術者 2018年度秋期 午後 問6　プロジェクトのスケジュール作成（公式問題PDF 31ページ）",
      "基本情報技術者 2018年度秋期 午後 問6　プロジェクトのスケジュール作成（公式問題PDF 32ページ）",
      "基本情報技術者 2018年度秋期 午後 問6　プロジェクトのスケジュール作成（公式問題PDF 33ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa/fe/2018-autumn-pm/answer-q6-p01.webp",
      "/questions/ipa/fe/2018-autumn-pm/answer-q6-p03.webp"
    ],
    "answerImageAltTexts": [
      "基本情報技術者 2018年度秋期 午後 問6　プロジェクトのスケジュール作成 公式解答例（公式PDF 1ページ）",
      "基本情報技術者 2018年度秋期 午後 問6　プロジェクトのスケジュール作成 公式解答例（公式PDF 3ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_fe_pm_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_fe_pm_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）基本情報技術者 2018年度秋期 午後",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "fe-2018a-pm-q7",
    "exam": "fe",
    "year": 2018,
    "season": "autumn",
    "session": "pm",
    "qNumber": 7,
    "type": "descriptive",
    "category": "午後記述",
    "topicTags": [
      "広告制作業務の現状把握と改善"
    ],
    "difficulty": 4,
    "question": "問7　広告制作業務の現状把握と改善",
    "answer": "問7   設問1     ア\n     設問2    イウ\n     設問3  ａ  イ\n         ｂ  エ\n\n問７\n                       出題趣旨\n  企業にとって，業務の問題点を追及し，改善を図ることは重要であり，そのために業務の現状を把握し，継\n 続的に改善していくことが求められる。\n  本問は，広告制作会社の制作部門における作業の流れを題材に，広告原稿や作成済広告などの受渡し及び保\n 管時における現状の問題点の分析，さらに電子化による改善効果の算出に関する理解を主題としている。\n  本問では，作業の流れを正確に把握し，問題点を摘出する能力や，改善効果の算出を的確に行える能力など\n を評価する。",
    "explanation": "**設問1**　通番6はWeb原稿だけで、形式点検後に担当者を割り当てた段階です。返却日と返却事由は空欄、紙広告の担当者は「―」、審査とWebの担当者は記入済みになるアです。イはWeb担当を省き、ウ・エは原稿不備として返却した扱いです。\n\n**設問2**　作業2では作成担当者が手を空けるまで、作業3では必要な原稿と完成品が全部そろうまで管理グループが原稿を保管します。従ってイ・ウです。作業1と審査では受渡し待ちが発生しません。\n\n**設問3**　9件のうち、原稿の受渡しは営業との間で各1件、制作部門内で審査と作成への往復各2件の計6件です。作成済広告の受渡し2件と審査票の受取1件は残ります。営業出口で電子化すると9－6＝3件（aのイ）、制作入口で電子化すると社内4件だけ減り9－4＝5件（bのエ）です。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa/fe/2018-autumn-pm/page-34.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-35.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-36.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-37.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-38.webp"
    ],
    "imageAltTexts": [
      "基本情報技術者 2018年度秋期 午後 問7　広告制作業務の現状把握と改善（公式問題PDF 34ページ）",
      "基本情報技術者 2018年度秋期 午後 問7　広告制作業務の現状把握と改善（公式問題PDF 35ページ）",
      "基本情報技術者 2018年度秋期 午後 問7　広告制作業務の現状把握と改善（公式問題PDF 36ページ）",
      "基本情報技術者 2018年度秋期 午後 問7　広告制作業務の現状把握と改善（公式問題PDF 37ページ）",
      "基本情報技術者 2018年度秋期 午後 問7　広告制作業務の現状把握と改善（公式問題PDF 38ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa/fe/2018-autumn-pm/answer-q7-p01.webp",
      "/questions/ipa/fe/2018-autumn-pm/answer-q7-p03.webp"
    ],
    "answerImageAltTexts": [
      "基本情報技術者 2018年度秋期 午後 問7　広告制作業務の現状把握と改善 公式解答例（公式PDF 1ページ）",
      "基本情報技術者 2018年度秋期 午後 問7　広告制作業務の現状把握と改善 公式解答例（公式PDF 3ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_fe_pm_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_fe_pm_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）基本情報技術者 2018年度秋期 午後",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "fe-2018a-pm-q8",
    "exam": "fe",
    "year": 2018,
    "season": "autumn",
    "session": "pm",
    "qNumber": 8,
    "type": "descriptive",
    "category": "午後記述",
    "topicTags": [
      "整数式を評価するプログラム"
    ],
    "difficulty": 4,
    "question": "問8　整数式を評価するプログラム",
    "answer": "問8   設問1  ａ  イ\n         ｂ  エ\n     設問2  ｃ  エ\n         ｄ  ア\n     設問3  ｅ  エ\n         ｆ  イ\n         ｇ  エ\n\n問８\n                       出題趣旨\n  データ構造のうち，配列は最も基本的なものであり利用範囲が広い。\n  本問は，整数式を受け取って，その値を返すプログラムを題材に，配列を用いた基本的な文字処理及び数値\n 処理を主題としている。\n  本問では，プログラムの処理内容の理解に加えて，プログラム中の定数のより一般的な表現への拡張，四則\n 演算の基本的な理解と演算の実行順序が計算結果に及ぼす影響，符号付き整定数の扱いなどに関して，プログ\n ラムの読解力と論理的な思考力を評価する。",
    "explanation": "**設問1**　括弧内で最も低い加減算の優先度も、外側で最も高い乗除算の優先度を超える必要があります。元の値1と2では増分kに対し1＋k＞2、すなわちk≧2なのでaはイです。一般形はpriLow＋k＞priHighなのでbはエのpriHigh－priLow＋1以上です。同じ優先度になる境界では、外側の演算子が先に選ばれる場合があります。\n\n**設問2**　⑦の比較を厳密な＜にすると左から見て最初の最大値を、≦にすると最後の最大値を選びます。cはエです。初期位置だけを変える方法や、走査範囲の端を外す方法では、同じ優先度を左右両方向から正しく選べません。ケース1はどちらも16×8＝128です。ケース2は左から2、右から8、ケース3は64と80、ケース4は1と5になるので、dはケース1だけのアです。\n\n**設問3**　符号の前の値は0なので、2×(－1)は内部で2×(0－1)として扱われます。読み取り直後はValue[1]＝0（fのイ）、演算子は×と－の2個（gのエ）です。括弧内の0－1が先に評価され、結果は－2なのでeはエです。符号が式の先頭にあるか、負号か、複数あるかで一律に失敗するわけではありません。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa/fe/2018-autumn-pm/page-39.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-40.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-41.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-42.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-43.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-44.webp"
    ],
    "imageAltTexts": [
      "基本情報技術者 2018年度秋期 午後 問8　整数式を評価するプログラム（公式問題PDF 39ページ）",
      "基本情報技術者 2018年度秋期 午後 問8　整数式を評価するプログラム（公式問題PDF 40ページ）",
      "基本情報技術者 2018年度秋期 午後 問8　整数式を評価するプログラム（公式問題PDF 41ページ）",
      "基本情報技術者 2018年度秋期 午後 問8　整数式を評価するプログラム（公式問題PDF 42ページ）",
      "基本情報技術者 2018年度秋期 午後 問8　整数式を評価するプログラム（公式問題PDF 43ページ）",
      "基本情報技術者 2018年度秋期 午後 問8　整数式を評価するプログラム（公式問題PDF 44ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa/fe/2018-autumn-pm/answer-q8-p01.webp",
      "/questions/ipa/fe/2018-autumn-pm/answer-q8-p03.webp"
    ],
    "answerImageAltTexts": [
      "基本情報技術者 2018年度秋期 午後 問8　整数式を評価するプログラム 公式解答例（公式PDF 1ページ）",
      "基本情報技術者 2018年度秋期 午後 問8　整数式を評価するプログラム 公式解答例（公式PDF 3ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_fe_pm_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_fe_pm_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）基本情報技術者 2018年度秋期 午後",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "fe-2018a-pm-q9",
    "exam": "fe",
    "year": 2018,
    "season": "autumn",
    "session": "pm",
    "qNumber": 9,
    "type": "descriptive",
    "category": "午後記述",
    "topicTags": [
      "列車の運行をシミュレートするCプログラム"
    ],
    "difficulty": 4,
    "question": "問9　列車の運行をシミュレートするCプログラム",
    "answer": "問9   設問1  ａ  カ\n     設問2  ｂ  ウ\n         ｃ  ア\n         ｄ  オ\n     設問3  ｅ  イ\n         ｆ  ア\n\n問９\n                       出題趣旨\n  構造体は，C プログラム内で，複数のデータを関連性の観点でまとめる場合によく用いられる。\n  本問は，鉄道模型における列車の運行シミュレーションを題材に，構造体を用いた基本的な処理の理解を主\n 題としている。\n  本問では，鉄道模型の路線を構成する区間の情報及び区間内にいる列車の情報を，構造体で表現する。これ\n らの構造体を扱うプログラムを通して，鉄道模型とこれらのデータ構造を正しく結び付ける能力や，構造体を\n 操作するプログラムの作成能力を評価する。また，プログラムを実行したときの状態を問うことによって，プ\n ログラムの動作を追跡する能力を評価する。",
    "explanation": "**設問1**　空き区間を緑にするのでaは現在区間のtrainがNULLかを調べるカです。次区間の状態や信号の古い値からは現在区間が空いているか分からず、NULLでないときは赤です。\n\n**設問2**　列車の現在区間が目的地と一致すれば取り除くのでbはウです。目的地が設定済みかだけを調べても到着は分かりません。移動した後は元の区間のtrainをNULLにするので、候補を調べる内側ループをbreakで抜けるcのアが必要です。continueでは同じ列車を再び参照し、returnでは他の区間の処理も止まります。再帰では探索位置だけを次区間に進め、目的地は固定するのでdはオです。引数を逆にしたり現在区間を渡し続けたりすると探索できません。\n\n**設問3**　1回目に列車3が区間2を先に取ります。2回目も区間3に列車2が残っていたため、開始時点の赤信号で列車3は区間2に留まります。3回目に列車3は区間3へ進みますが、区間2の信号が緑になるのはその回の最後です。4回目に列車4は区間0から区間2へ、列車3は区間3から区間4へ進みます。区間2（eのイ）の次区間は3だけで、処理後は空いているので緑（fのア）です。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa/fe/2018-autumn-pm/page-45.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-46.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-47.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-48.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-49.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-50.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-51.webp"
    ],
    "imageAltTexts": [
      "基本情報技術者 2018年度秋期 午後 問9　列車の運行をシミュレートするCプログラム（公式問題PDF 45ページ）",
      "基本情報技術者 2018年度秋期 午後 問9　列車の運行をシミュレートするCプログラム（公式問題PDF 46ページ）",
      "基本情報技術者 2018年度秋期 午後 問9　列車の運行をシミュレートするCプログラム（公式問題PDF 47ページ）",
      "基本情報技術者 2018年度秋期 午後 問9　列車の運行をシミュレートするCプログラム（公式問題PDF 48ページ）",
      "基本情報技術者 2018年度秋期 午後 問9　列車の運行をシミュレートするCプログラム（公式問題PDF 49ページ）",
      "基本情報技術者 2018年度秋期 午後 問9　列車の運行をシミュレートするCプログラム（公式問題PDF 50ページ）",
      "基本情報技術者 2018年度秋期 午後 問9　列車の運行をシミュレートするCプログラム（公式問題PDF 51ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa/fe/2018-autumn-pm/answer-q9-p01.webp",
      "/questions/ipa/fe/2018-autumn-pm/answer-q9-p03.webp"
    ],
    "answerImageAltTexts": [
      "基本情報技術者 2018年度秋期 午後 問9　列車の運行をシミュレートするCプログラム 公式解答例（公式PDF 1ページ）",
      "基本情報技術者 2018年度秋期 午後 問9　列車の運行をシミュレートするCプログラム 公式解答例（公式PDF 3ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_fe_pm_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_fe_pm_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）基本情報技術者 2018年度秋期 午後",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "fe-2018a-pm-q10",
    "exam": "fe",
    "year": 2018,
    "season": "autumn",
    "session": "pm",
    "qNumber": 10,
    "type": "descriptive",
    "category": "午後記述",
    "topicTags": [
      "COBOLプログラム"
    ],
    "difficulty": 4,
    "question": "問10　COBOLプログラム",
    "answer": "問10  設問1  ａ  ウ\n         ｂ  エ\n         ｃ  イ\n     設問2  ｄ  エ\n         ｅ  エ\n     設問3     ア\n\n問10\n                       出題趣旨\n  順ファイルに格納したトランザクションデータを，索引ファイルに格納してあるマスタデータに反映する処\n 理は，COBOL で記述された業務プログラムで多用される。\n  本問は，従業員が取得した社内資格の管理を題材に，新たに取得した資格をマスタデータに反映する処理を\n 主題としている。\n  本問では，ファイル入出力の基本操作に加えて，整列，添字付けなどの実装を問うことによって，COBOL プ\n ログラムの作成能力を評価する。また，追加した処理の内容を把握する能力を評価する。\n\n\n\n\n\n                                                 3/4\n\n                                                                   ©2018 独立行政法人情報処理推進機構",
    "explanation": "**設問1**　aは最後の従業員の変更を書き戻すPERFORM WRI-PROC（ウ）です。ここで次の従業員を読む処理は不要で、直接REWRITEすると初回や空ファイルを判定する共通処理を通りません。bは並べ替えたレコードの従業員番号が直前と異なるSRT-NO NOT = CR-NO（エ）です。同じ番号なら既存の作業領域に反映を続けます。cは合格日SRT-DATEを資格コードの枠に入れるイです。隣の資格へ移したり、従業員番号や0で置き換えたりはしません。\n\n**設問2**　dは46〜47行の間（エ）です。更新した保有資格レコードを印字・書込みする段階で、同じ従業員の当期合格を反映し終えています。読込み前や反映途中では全資格を取得したか確定しません。未取得なら日付0で途中終了し、全4枠が埋まっていればW-CNTが5になるので、eはW-CNT＞4（エ）です。日付0の判定は未取得を検出する条件です。\n\n**設問3**　当期上期の合格ファイルを読むたび、該当資格の件数を1加えます。従って結果は当期上期に合格した人数（ア）です。受験だけの人や以前の合格者のレコードは加算対象になりません。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa/fe/2018-autumn-pm/page-52.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-53.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-54.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-55.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-56.webp"
    ],
    "imageAltTexts": [
      "基本情報技術者 2018年度秋期 午後 問10　COBOLプログラム（公式問題PDF 52ページ）",
      "基本情報技術者 2018年度秋期 午後 問10　COBOLプログラム（公式問題PDF 53ページ）",
      "基本情報技術者 2018年度秋期 午後 問10　COBOLプログラム（公式問題PDF 54ページ）",
      "基本情報技術者 2018年度秋期 午後 問10　COBOLプログラム（公式問題PDF 55ページ）",
      "基本情報技術者 2018年度秋期 午後 問10　COBOLプログラム（公式問題PDF 56ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa/fe/2018-autumn-pm/answer-q10-p01.webp",
      "/questions/ipa/fe/2018-autumn-pm/answer-q10-p03.webp"
    ],
    "answerImageAltTexts": [
      "基本情報技術者 2018年度秋期 午後 問10　COBOLプログラム 公式解答例（公式PDF 1ページ）",
      "基本情報技術者 2018年度秋期 午後 問10　COBOLプログラム 公式解答例（公式PDF 3ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_fe_pm_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_fe_pm_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）基本情報技術者 2018年度秋期 午後",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "fe-2018a-pm-q11",
    "exam": "fe",
    "year": 2018,
    "season": "autumn",
    "session": "pm",
    "qNumber": 11,
    "type": "descriptive",
    "category": "午後記述",
    "topicTags": [
      "Javaプログラム"
    ],
    "difficulty": 4,
    "question": "問11　Javaプログラム",
    "answer": "問11  設問1  ａ  ウ\n         ｂ  ウ\n         ｃ  オ\n         ｄ  ウ\n         ｅ  エ\n     設問2  ｆ  オ\n\n問11\n                       出題趣旨\n  文書の書式を表すひな形を用意しておき，これに任意の情報を埋め込むことによって，電子メールで送信す\n る文書やHTML 文書などを完成させるプログラムは，テンプレートエンジンとして広く利用されている。\n  本問は，ひな形に置換表を適用して出力文書を得るプログラムを題材に，ひな形を解析するプログラムと，\n ひな形に置換表を適用するプログラムの完成を主題としている。\n  本問では，Java プログラム作成においてのインスタンスの生成や同じインタフェースを実装した複数のクラ\n スの利用についての理解，メソッドに渡す引数を適切に選択する能力などを評価する。",
    "explanation": "**設問1**　Fragmentはインタフェースなのでaはimplements（ウ）です。extendsはクラス継承などに使い、throwsは例外宣言です。開き括弧の直前までのbufはそのまま出力するのでbはPassThrough(buf)（ウ）、閉じ括弧までのbufは置換キーなのでcはReplacer(buf)（オ）です。cという読込み変数には区切り1文字しかありません。完成した断片一覧をTemplateのコンストラクタへ渡すのでdはウです。断片を処理するときはキーを引く置換表tableをreplaceへ渡すのでeはエです。断片一覧や出力用sbには対応する値がありません。\n\n**設問2**　バックスラッシュの次の文字をreader.read()で1文字取り出してbufへ加え、breakでswitchを抜けるオです。cを加える案ではバックスラッシュ自体が残ります。読まずにbreakすると次の括弧が区切りとして処理され、breakを省くと後続の分岐まで実行されます。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa/fe/2018-autumn-pm/page-57.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-58.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-59.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-60.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-61.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-62.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-75.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-76.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-77.webp"
    ],
    "imageAltTexts": [
      "基本情報技術者 2018年度秋期 午後 問11　Javaプログラム（公式問題PDF 57ページ）",
      "基本情報技術者 2018年度秋期 午後 問11　Javaプログラム（公式問題PDF 58ページ）",
      "基本情報技術者 2018年度秋期 午後 問11　Javaプログラム（公式問題PDF 59ページ）",
      "基本情報技術者 2018年度秋期 午後 問11　Javaプログラム（公式問題PDF 60ページ）",
      "基本情報技術者 2018年度秋期 午後 問11　Javaプログラム（公式問題PDF 61ページ）",
      "基本情報技術者 2018年度秋期 午後 問11　Javaプログラム（公式問題PDF 62ページ）",
      "基本情報技術者 2018年度秋期 午後 問11　Javaプログラム（公式問題PDF 75ページ）",
      "基本情報技術者 2018年度秋期 午後 問11　Javaプログラム（公式問題PDF 76ページ）",
      "基本情報技術者 2018年度秋期 午後 問11　Javaプログラム（公式問題PDF 77ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa/fe/2018-autumn-pm/answer-q11-p01.webp",
      "/questions/ipa/fe/2018-autumn-pm/answer-q11-p04.webp"
    ],
    "answerImageAltTexts": [
      "基本情報技術者 2018年度秋期 午後 問11　Javaプログラム 公式解答例（公式PDF 1ページ）",
      "基本情報技術者 2018年度秋期 午後 問11　Javaプログラム 公式解答例（公式PDF 4ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_fe_pm_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_fe_pm_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）基本情報技術者 2018年度秋期 午後",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "fe-2018a-pm-q12",
    "exam": "fe",
    "year": 2018,
    "season": "autumn",
    "session": "pm",
    "qNumber": 12,
    "type": "descriptive",
    "category": "午後記述",
    "topicTags": [
      "アセンブラプログラム"
    ],
    "difficulty": 4,
    "question": "問12　アセンブラプログラム",
    "answer": "問12  設問1  ａ  イ\n         ｂ  カ\n         ｃ  イ\n         ｄ  カ\n     設問2  ｅ  エ\n         ｆ  ウ\n\n問12\n                       出題趣旨\n  多くのOS や言語処理系では，1970 年1 月1 日を基準日として日付や時刻の計算を行っている。\n  本問は，基準日から指定された日付までの日数を求めるプログラムを完成させることを主題としている。\n  本問では，うるう年を判定する方法，日数のデータを保持するテーブルを参照する方法に関わるアセンブラ\n プログラムの作成能力，さらに，あふれを処理する能力などを評価する。",
    "explanation": "**設問1**　aはLADでACCMDAYSの先頭に月GR3を加えたアドレスを作るイです。次の行がそのアドレスから1引いて1月を先頭要素に対応させるので、例えば3月は表から59日を加えます。LDでは値を読み出してしまい、年GR5で索引しても月の位置は得られません。bのJZE（カ）は処理中の年が指定年に達したところで止めます。その年の経過日数は既に月日から加えており、さらに1年分を足しません。cは年の下位2ビットをANDで調べた結果が非0なら平年のまま返すJNZ（イ）です。dは100で割り切れるかの結果GR6をGR0へ取り込んで1ビット反転するXOR＝1（カ）です。100で割り切れなければ1で終了し、割り切れれば400で再判定します。ANDやORでは0と1を両方向に反転できません。\n\n**設問2**　19行目では既に求めた経過日数に365日または366日を加えます。この16ビット符号なし加算で65535を超えた直後に分岐するのがeのエ・fのウ（JOV）です。18行目は1年分の計算、20行目は年の更新であり、累積日数のあふれは検出できません。符号・ゼロ・非ゼロの分岐もOFの代わりにはなりません。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa/fe/2018-autumn-pm/page-63.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-64.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-65.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-66.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-78.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-79.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-80.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-81.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-82.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-83.webp"
    ],
    "imageAltTexts": [
      "基本情報技術者 2018年度秋期 午後 問12　アセンブラプログラム（公式問題PDF 63ページ）",
      "基本情報技術者 2018年度秋期 午後 問12　アセンブラプログラム（公式問題PDF 64ページ）",
      "基本情報技術者 2018年度秋期 午後 問12　アセンブラプログラム（公式問題PDF 65ページ）",
      "基本情報技術者 2018年度秋期 午後 問12　アセンブラプログラム（公式問題PDF 66ページ）",
      "基本情報技術者 2018年度秋期 午後 問12　アセンブラプログラム（公式問題PDF 78ページ）",
      "基本情報技術者 2018年度秋期 午後 問12　アセンブラプログラム（公式問題PDF 79ページ）",
      "基本情報技術者 2018年度秋期 午後 問12　アセンブラプログラム（公式問題PDF 80ページ）",
      "基本情報技術者 2018年度秋期 午後 問12　アセンブラプログラム（公式問題PDF 81ページ）",
      "基本情報技術者 2018年度秋期 午後 問12　アセンブラプログラム（公式問題PDF 82ページ）",
      "基本情報技術者 2018年度秋期 午後 問12　アセンブラプログラム（公式問題PDF 83ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa/fe/2018-autumn-pm/answer-q12-p01.webp",
      "/questions/ipa/fe/2018-autumn-pm/answer-q12-p04.webp"
    ],
    "answerImageAltTexts": [
      "基本情報技術者 2018年度秋期 午後 問12　アセンブラプログラム 公式解答例（公式PDF 1ページ）",
      "基本情報技術者 2018年度秋期 午後 問12　アセンブラプログラム 公式解答例（公式PDF 4ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_fe_pm_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_fe_pm_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）基本情報技術者 2018年度秋期 午後",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "fe-2018a-pm-q13",
    "exam": "fe",
    "year": 2018,
    "season": "autumn",
    "session": "pm",
    "qNumber": 13,
    "type": "descriptive",
    "category": "午後記述",
    "topicTags": [
      "表計算のワークシート及びマクロ"
    ],
    "difficulty": 4,
    "question": "問13　表計算のワークシート及びマクロ",
    "answer": "問13  設問1 ａ正解なし\n     設問2  ｂ  オ\n         ｃ  イ\n         ｄ  イ\n     設問3  ｅ  エ\n         ｆ  エ\n         ｇ  ウ\n\n問13\n                       出題趣旨\n  現状の分析に必要なデータを得ることや，条件を変えたときの変化をシミュレーションして業務改善に生か\n すなどの実用的な用途に，表計算ソフトが利用できる。\n  本問は，サービス窓口の待ち行列を題材に，来店状況を示すワークシート，来店状況を分析するためのワー\n クシート及び待ち時間の短縮を検討するためのマクロの作成を主題としている。\n  本問では，表計算ソフトの関数を利用して，平均値や度数分布などを適切に求める能力，条件に応じてデー\n タを加工する能力，検索によって必要なデータを求める能力などを評価する。また，処理手順の記述や配列の\n 利用に関する基礎的な知識の理解と，設定された条件を理解してマクロを作成する能力を評価する。\n\n\n\n\n\n                                                 4/4\n\n                                                                   ©2018 独立行政法人情報処理推進機構",
    "explanation": "**設問1**　IPAはこの枝問を問題の誤りとして、問13を選択した受験者全員を正解としました。待ち人数の定義では、現在行より前の受付番号だけを対象に、開始時刻が現在行の受付時刻より後の人を数えます。現在行を含む範囲では本人が待った場合に1人多く、終了時刻で数えると既にサービスを受けている人も入ります。\n\n**設問2**　bは受付時刻が終了時刻B4以下の件数から開始時刻A4未満の件数を引くオです。両端ちょうどの来店も入ります。等号だけでは時間帯の途中を落とし、引く順序を逆にすると負になります。cはC列でサービス種別を選び、対応するF列の所要時間の合計をその種別の件数G4で割るイです。全種別の件数や構成比を使うと対象の平均になりません。dは順位F10をJ列で見つけ、同じ行のA列の受付番号を返すイです。検索と戻り値の列を逆にしたり、待ち時間そのものを検索したりはしません。\n\n**設問3**　窓口を小さい番号から調べ、より早い終了時刻だけで更新するのでeはmin_time＞end_time[i]（エ）です。遅い方を選ぶ比較では待ち時間が増え、同値まで更新すると小さい窓口番号を維持できません。処理行の窓口番号はmin_no（fのエ）です。選んだ窓口が次に空くのは当該利用者のサービス終了時刻なので、列Gの値をend_time[min_no]へ入れるgのウです。開始時刻や行番号で更新しては次の利用者の待ちを計算できません。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa/fe/2018-autumn-pm/page-67.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-68.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-69.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-70.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-71.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-72.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-73.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-74.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-84.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-85.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-86.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-87.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-88.webp",
      "/questions/ipa/fe/2018-autumn-pm/page-89.webp"
    ],
    "imageAltTexts": [
      "基本情報技術者 2018年度秋期 午後 問13　表計算のワークシート及びマクロ（公式問題PDF 67ページ）",
      "基本情報技術者 2018年度秋期 午後 問13　表計算のワークシート及びマクロ（公式問題PDF 68ページ）",
      "基本情報技術者 2018年度秋期 午後 問13　表計算のワークシート及びマクロ（公式問題PDF 69ページ）",
      "基本情報技術者 2018年度秋期 午後 問13　表計算のワークシート及びマクロ（公式問題PDF 70ページ）",
      "基本情報技術者 2018年度秋期 午後 問13　表計算のワークシート及びマクロ（公式問題PDF 71ページ）",
      "基本情報技術者 2018年度秋期 午後 問13　表計算のワークシート及びマクロ（公式問題PDF 72ページ）",
      "基本情報技術者 2018年度秋期 午後 問13　表計算のワークシート及びマクロ（公式問題PDF 73ページ）",
      "基本情報技術者 2018年度秋期 午後 問13　表計算のワークシート及びマクロ（公式問題PDF 74ページ）",
      "基本情報技術者 2018年度秋期 午後 問13　表計算のワークシート及びマクロ（公式問題PDF 84ページ）",
      "基本情報技術者 2018年度秋期 午後 問13　表計算のワークシート及びマクロ（公式問題PDF 85ページ）",
      "基本情報技術者 2018年度秋期 午後 問13　表計算のワークシート及びマクロ（公式問題PDF 86ページ）",
      "基本情報技術者 2018年度秋期 午後 問13　表計算のワークシート及びマクロ（公式問題PDF 87ページ）",
      "基本情報技術者 2018年度秋期 午後 問13　表計算のワークシート及びマクロ（公式問題PDF 88ページ）",
      "基本情報技術者 2018年度秋期 午後 問13　表計算のワークシート及びマクロ（公式問題PDF 89ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa/fe/2018-autumn-pm/answer-q13-p01.webp",
      "/questions/ipa/fe/2018-autumn-pm/answer-q13-p04.webp"
    ],
    "answerImageAltTexts": [
      "基本情報技術者 2018年度秋期 午後 問13　表計算のワークシート及びマクロ 公式解答例（公式PDF 1ページ）",
      "基本情報技術者 2018年度秋期 午後 問13　表計算のワークシート及びマクロ 公式解答例（公式PDF 4ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_fe_pm_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_fe_pm_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）基本情報技術者 2018年度秋期 午後",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  }
];
