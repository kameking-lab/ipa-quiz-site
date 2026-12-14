import type { Question } from "@/lib/questions/types";

export const AP_2016_AUTUMN_PM_QUESTIONS: Question[] = [
  {
    "id": "ap-2016a-pm-q1",
    "exam": "ap",
    "year": 2016,
    "season": "autumn",
    "session": "pm",
    "qNumber": 1,
    "type": "descriptive",
    "category": "セキュリティ",
    "topicTags": [
      "生体認証",
      "指紋認証"
    ],
    "difficulty": 4,
    "question": "生体認証システムの導入",
    "answer": "設問１(1)  a ウ\n         (2)  b ア，イ\n  設問２     c イ\n 設問３(1) 漏えいしても元の指紋全体を再現できないから\n         (2)  d 個人情報と指紋情報を物理的に分けて管理できる\n                                          順不同\n              e 誤って他人を本人と認識する確率が低い\n              f  B",
    "modelAnswer": "```text\n設問１(1)  a ウ\n         (2)  b ア，イ\n  設問２     c イ\n 設問３(1) 漏えいしても元の指紋全体を再現できないから\n         (2)  d 個人情報と指紋情報を物理的に分けて管理できる\n                                          順不同\n              e 誤って他人を本人と認識する確率が低い\n              f  B\n```",
    "explanation": "設問1・2：生体認証の本人拒否は正しい利用者を拒む誤りで、他人受入れは別人に利用を許す誤りです。認証のしきい値を調整すると両方の発生率は逆方向に変わるため、利用しやすさと不正利用の被害のどちらを重く見るかを考えます。設問3：指紋の一部だけが漏れても、その情報から元の指紋全体を再現できないことが分割保管の利点です。個人情報と指紋情報を物理的に分けて管理でき、他人受入率が低い方式Bなら、漏えいと誤認証の両方のリスクを抑えられます。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-official/ap/2016-autumn-pm/p04.webp",
      "/questions/ipa-official/ap/2016-autumn-pm/p05.webp",
      "/questions/ipa-official/ap/2016-autumn-pm/p06.webp",
      "/questions/ipa-official/ap/2016-autumn-pm/p07.webp"
    ],
    "imageAltTexts": [
      "2016年度秋期 応用情報技術者 午後 問1 生体認証システムの導入（公式問題PDF 4ページ）",
      "2016年度秋期 応用情報技術者 午後 問1 生体認証システムの導入（公式問題PDF 5ページ）",
      "2016年度秋期 応用情報技術者 午後 問1 生体認証システムの導入（公式問題PDF 6ページ）",
      "2016年度秋期 応用情報技術者 午後 問1 生体認証システムの導入（公式問題PDF 7ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-official/ap/2016-autumn-pm/q1-answer-p01.webp"
    ],
    "answerImageAltTexts": [
      "問1の公式解答例（1ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_ap_pm_qs.pdf#page=4",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_ap_pm_ans.pdf#page=1",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）「2016年度秋期 応用情報技術者 午後」",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "ap-2016a-pm-q2",
    "exam": "ap",
    "year": 2016,
    "season": "autumn",
    "session": "pm",
    "qNumber": 2,
    "type": "descriptive",
    "category": "ストラテジ",
    "topicTags": [
      "マーケティング",
      "価格戦略"
    ],
    "difficulty": 4,
    "question": "コンビニエンスストアにおけるマーケティング戦略",
    "answer": "設問１     a 顧客単価を上げる\n 設問２(1) ウ\n         (2) 地域行事の情報を入手し，商品ごとの発注量を修正する。\n         (3) 目に留まる商品をついでに買っていくことによる売上の向上\n 設問３(1) ウ\n         (2) 店舗の既存の人員で宅配が可能か。\n  設問４  中高年者に向けた広告を行う。",
    "modelAnswer": "```text\n設問１     a 顧客単価を上げる\n 設問２(1) ウ\n         (2) 地域行事の情報を入手し，商品ごとの発注量を修正する。\n         (3) 目に留まる商品をついでに買っていくことによる売上の向上\n 設問３(1) ウ\n         (2) 店舗の既存の人員で宅配が可能か。\n  設問４  中高年者に向けた広告を行う。\n```",
    "explanation": "関連する商品を目に付きやすい場所に置くのは、来店客がついでに購入し、1人当たりの購入額を増やすためです。地域行事があれば通常とは需要が変わるため、行事情報から商品別の発注量を修正します。宅配を追加する場合、需要があっても既存の従業員で配達できるかを確認しなければ店舗の運営に支障が出ます。新たに利用してほしい層に施策を届けるには、中高年者に向けて広告を行います。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-official/ap/2016-autumn-pm/p08.webp",
      "/questions/ipa-official/ap/2016-autumn-pm/p09.webp",
      "/questions/ipa-official/ap/2016-autumn-pm/p10.webp",
      "/questions/ipa-official/ap/2016-autumn-pm/p11.webp"
    ],
    "imageAltTexts": [
      "2016年度秋期 応用情報技術者 午後 問2 コンビニエンスストアにおけるマーケティング戦略（公式問題PDF 8ページ）",
      "2016年度秋期 応用情報技術者 午後 問2 コンビニエンスストアにおけるマーケティング戦略（公式問題PDF 9ページ）",
      "2016年度秋期 応用情報技術者 午後 問2 コンビニエンスストアにおけるマーケティング戦略（公式問題PDF 10ページ）",
      "2016年度秋期 応用情報技術者 午後 問2 コンビニエンスストアにおけるマーケティング戦略（公式問題PDF 11ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-official/ap/2016-autumn-pm/q2-answer-p01.webp"
    ],
    "answerImageAltTexts": [
      "問2の公式解答例（1ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_ap_pm_qs.pdf#page=8",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_ap_pm_ans.pdf#page=1",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）「2016年度秋期 応用情報技術者 午後」",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "ap-2016a-pm-q3",
    "exam": "ap",
    "year": 2016,
    "season": "autumn",
    "session": "pm",
    "qNumber": 3,
    "type": "descriptive",
    "category": "アルゴリズム",
    "topicTags": [
      "配列",
      "添字"
    ],
    "difficulty": 4,
    "question": "魔方陣",
    "answer": "設問１  ア N³\n 設問２(1) イ  houjin[y][N＋1]\n       ウ  houjin[N＋1][x]\n       エ  x ← (N＋1)／2\n       オ  N² 未満\n       カ yb－1\n       キ  xb\n         (2) ①  houjin[1][N＋1]\n       ②  houjin[N＋1][1]\n  設問３  ク  N\n       ケ  1",
    "modelAnswer": "```text\n設問１  ア N³\n 設問２(1) イ  houjin[y][N＋1]\n       ウ  houjin[N＋1][x]\n       エ  x ← (N＋1)／2\n       オ  N² 未満\n       カ yb－1\n       キ  xb\n         (2) ①  houjin[1][N＋1]\n       ②  houjin[N＋1][1]\n  設問３  ク  N\n       ケ  1\n```",
    "explanation": "1からN²までの総和をN行で等分すると、1行の和はN²(N²＋1)÷(2N)＝(N³＋N)÷2です。最初の1を最下段の中央に置くので、列番号は(N＋1)÷2です。次の配置先は右下を基本としますが、既に数がある場合は元の列の一つ上に移ります。配列に追加したN＋1行・N＋1列は、下・右・右下の角のどこで枠を越えたかを示す番兵です。右を越えた場合は列を1、下を越えた場合は行を1に折り返します。最初に1を置いた後は、現在の値がN²未満である間だけ次の値を配置します。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-official/ap/2016-autumn-pm/p12.webp",
      "/questions/ipa-official/ap/2016-autumn-pm/p13.webp",
      "/questions/ipa-official/ap/2016-autumn-pm/p14.webp",
      "/questions/ipa-official/ap/2016-autumn-pm/p15.webp"
    ],
    "imageAltTexts": [
      "2016年度秋期 応用情報技術者 午後 問3 魔方陣（公式問題PDF 12ページ）",
      "2016年度秋期 応用情報技術者 午後 問3 魔方陣（公式問題PDF 13ページ）",
      "2016年度秋期 応用情報技術者 午後 問3 魔方陣（公式問題PDF 14ページ）",
      "2016年度秋期 応用情報技術者 午後 問3 魔方陣（公式問題PDF 15ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-official/ap/2016-autumn-pm/q3-answer-p02.webp"
    ],
    "answerImageAltTexts": [
      "問3の公式解答例（2ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_ap_pm_qs.pdf#page=12",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_ap_pm_ans.pdf#page=2",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）「2016年度秋期 応用情報技術者 午後」",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "ap-2016a-pm-q4",
    "exam": "ap",
    "year": 2016,
    "season": "autumn",
    "session": "pm",
    "qNumber": 4,
    "type": "descriptive",
    "category": "システム構成",
    "topicTags": [
      "災害復旧",
      "クラウド",
      "DNS"
    ],
    "difficulty": 4,
    "question": "災害復旧対策（ディザスタリカバリ）",
    "answer": "設問１  いつまでに  10 月11 日10 時30 分\n       いつ時点の  10 月10 日  9 時30 分\n  設問２   Web サーバのイメージファイルをそのまま使用するから\n 設問３(1) セカンダリDNS サーバとして，192.168.20.3 を登録する。\n         (2) イ\n 設問４(1) 10 月10 日17 時00 分\n         (2)  項目    RDATA\n       変更後の値  192.168.20.2",
    "modelAnswer": "```text\n設問１  いつまでに  10 月11 日10 時30 分\n       いつ時点の  10 月10 日  9 時30 分\n  設問２   Web サーバのイメージファイルをそのまま使用するから\n 設問３(1) セカンダリDNS サーバとして，192.168.20.3 を登録する。\n         (2) イ\n 設問４(1) 10 月10 日17 時00 分\n         (2)  項目    RDATA\n       変更後の値  192.168.20.2\n```",
    "explanation": "障害は10月10日10時30分なので、RTOが24時間なら再開の期限は10月11日10時30分です。RPOが1時間なら、少なくとも障害の1時間前の10月10日9時30分時点のデータまで戻します。RTOは作業を終える期限で、RPOはどこまでさかのぼってよいかを示します。クラウド側にWebサーバのイメージをそのまま用いるため、サーバ内の構成を作り直しません。一方、営業店の接続先の切替えはDNSの該当レコードのRDATAを変更し、クラウド側のアドレスを返すようにします。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-official/ap/2016-autumn-pm/p16.webp",
      "/questions/ipa-official/ap/2016-autumn-pm/p17.webp",
      "/questions/ipa-official/ap/2016-autumn-pm/p18.webp",
      "/questions/ipa-official/ap/2016-autumn-pm/p19.webp",
      "/questions/ipa-official/ap/2016-autumn-pm/p20.webp"
    ],
    "imageAltTexts": [
      "2016年度秋期 応用情報技術者 午後 問4 災害復旧対策（ディザスタリカバリ）（公式問題PDF 16ページ）",
      "2016年度秋期 応用情報技術者 午後 問4 災害復旧対策（ディザスタリカバリ）（公式問題PDF 17ページ）",
      "2016年度秋期 応用情報技術者 午後 問4 災害復旧対策（ディザスタリカバリ）（公式問題PDF 18ページ）",
      "2016年度秋期 応用情報技術者 午後 問4 災害復旧対策（ディザスタリカバリ）（公式問題PDF 19ページ）",
      "2016年度秋期 応用情報技術者 午後 問4 災害復旧対策（ディザスタリカバリ）（公式問題PDF 20ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-official/ap/2016-autumn-pm/q4-answer-p02.webp"
    ],
    "answerImageAltTexts": [
      "問4の公式解答例（2ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_ap_pm_qs.pdf#page=16",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_ap_pm_ans.pdf#page=2",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）「2016年度秋期 応用情報技術者 午後」",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "ap-2016a-pm-q5",
    "exam": "ap",
    "year": 2016,
    "season": "autumn",
    "session": "pm",
    "qNumber": 5,
    "type": "descriptive",
    "category": "ネットワーク",
    "topicTags": [
      "VoIP",
      "帯域計算"
    ],
    "difficulty": 4,
    "question": "IP電話の導入",
    "answer": "設問１     a  218\n              b  50\n              c   87.2\n              d  10\n              e  2,872\n              f  3\n 設問２(1) ポート番号は動的に決定されるから\n         (2) 送信元IP アドレス サブネットマスク  宛先IP アドレス サブネットマスク\n               10.21.0.0            255.255.0.0          10.141.0.0           255.255.0.0\n               10.141.0.0           255.255.0.0          10.21.0.0            255.255.0.0\n  設問３     g  IP 電話機間の通信は他の通信の影響を受けない",
    "modelAnswer": "```text\n設問１     a  218\n              b  50\n              c   87.2\n              d  10\n              e  2,872\n              f  3\n 設問２(1) ポート番号は動的に決定されるから\n         (2) 送信元IP アドレス サブネットマスク  宛先IP アドレス サブネットマスク\n               10.21.0.0            255.255.0.0          10.141.0.0           255.255.0.0\n               10.141.0.0           255.255.0.0          10.21.0.0            255.255.0.0\n  設問３     g  IP 電話機間の通信は他の通信の影響を受けない\n```",
    "explanation": "パケットは音声160バイト＋各ヘッダ58バイト＝218バイトです。20ミリ秒ごとに1個なので、1秒当たり1,000÷20＝50個、1通話の帯域は218×8×50＝87,200ビット/秒です。10通話なら872kビット/秒で、ほかの通信2,000kビット/秒と合わせると2,872kビット/秒です。必要なサービス品目は3Mビット/秒です。RTPのポート番号は動的に決まるため、特定の固定番号だけで判定できません。両方向の音声通信を識別して優先し、ファイル転送が集中しても遅延や途切れを起こしにくくします。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-official/ap/2016-autumn-pm/p22.webp",
      "/questions/ipa-official/ap/2016-autumn-pm/p23.webp",
      "/questions/ipa-official/ap/2016-autumn-pm/p24.webp",
      "/questions/ipa-official/ap/2016-autumn-pm/p25.webp"
    ],
    "imageAltTexts": [
      "2016年度秋期 応用情報技術者 午後 問5 IP電話の導入（公式問題PDF 22ページ）",
      "2016年度秋期 応用情報技術者 午後 問5 IP電話の導入（公式問題PDF 23ページ）",
      "2016年度秋期 応用情報技術者 午後 問5 IP電話の導入（公式問題PDF 24ページ）",
      "2016年度秋期 応用情報技術者 午後 問5 IP電話の導入（公式問題PDF 25ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-official/ap/2016-autumn-pm/q5-answer-p03.webp"
    ],
    "answerImageAltTexts": [
      "問5の公式解答例（3ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_ap_pm_qs.pdf#page=22",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_ap_pm_ans.pdf#page=3",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）「2016年度秋期 応用情報技術者 午後」",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "ap-2016a-pm-q6",
    "exam": "ap",
    "year": 2016,
    "season": "autumn",
    "session": "pm",
    "qNumber": 6,
    "type": "descriptive",
    "category": "データベース",
    "topicTags": [
      "SQL",
      "外部結合",
      "バッチ処理"
    ],
    "difficulty": 4,
    "question": "ネットショップの会員管理",
    "answer": "設問１(1)  a イ\n         (2)  b 商品番号\n\n  設問２     c  SUM(t4.商品単価 * t4.個数)\n              d t2.購入日時\n  設問３     e t2.購入ステータス = '完了'\n              f  ORDER BY t2.会員番号, t2.購入日時\n              g  goukei >= 50000\n              h  SET t1.会員種別 = '特別会員'\n 設問４(1) 会員\n         (2) 会員番号，会員種別，適用日時",
    "modelAnswer": "```text\n設問１(1)  a イ\n         (2)  b 商品番号\n\n  設問２     c  SUM(t4.商品単価 * t4.個数)\n              d t2.購入日時\n  設問３     e t2.購入ステータス = '完了'\n              f  ORDER BY t2.会員番号, t2.購入日時\n              g  goukei >= 50000\n              h  SET t1.会員種別 = '特別会員'\n 設問４(1) 会員\n         (2) 会員番号，会員種別，適用日時\n```",
    "explanation": "購入額は明細ごとに購入時点の商品単価×個数を計算し、SUMで合計します。会員判定には購入ステータスが完了の取引だけを使い、会員番号と購入日時順に処理します。累計が50,000円以上になった会員を特別会員に更新します。会員表に現在の種別しか残さない場合、過去の購入時点の種別は分かりません。会員番号、種別、適用日時を持つ履歴で管理すれば、対象日時に有効だった種別を参照できます。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-official/ap/2016-autumn-pm/p26.webp",
      "/questions/ipa-official/ap/2016-autumn-pm/p27.webp",
      "/questions/ipa-official/ap/2016-autumn-pm/p28.webp",
      "/questions/ipa-official/ap/2016-autumn-pm/p29.webp",
      "/questions/ipa-official/ap/2016-autumn-pm/p30.webp"
    ],
    "imageAltTexts": [
      "2016年度秋期 応用情報技術者 午後 問6 ネットショップの会員管理（公式問題PDF 26ページ）",
      "2016年度秋期 応用情報技術者 午後 問6 ネットショップの会員管理（公式問題PDF 27ページ）",
      "2016年度秋期 応用情報技術者 午後 問6 ネットショップの会員管理（公式問題PDF 28ページ）",
      "2016年度秋期 応用情報技術者 午後 問6 ネットショップの会員管理（公式問題PDF 29ページ）",
      "2016年度秋期 応用情報技術者 午後 問6 ネットショップの会員管理（公式問題PDF 30ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-official/ap/2016-autumn-pm/q6-answer-p03.webp"
    ],
    "answerImageAltTexts": [
      "問6の公式解答例（3ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_ap_pm_qs.pdf#page=26",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_ap_pm_ans.pdf#page=3",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）「2016年度秋期 応用情報技術者 午後」",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "ap-2016a-pm-q7",
    "exam": "ap",
    "year": 2016,
    "season": "autumn",
    "session": "pm",
    "qNumber": 7,
    "type": "descriptive",
    "category": "組込みシステム",
    "topicTags": [
      "センサ",
      "状態遷移"
    ],
    "difficulty": 4,
    "question": "腕時計型脈拍計の設計",
    "answer": "設問１  点灯時間設定コマンド   12\n       消灯時間設定コマンド   8\n 設問２(1)  a 輝度設定コマンドを送信\n              b 計測終了コマンドを送信\n         (2) イ\n         (3) 最短所要時間   6\n       最長所要時間   16\n  設問３  輝度補正終了前までのz は適正範囲を外れており，脈拍数算出には不適切だか\n      ら",
    "modelAnswer": "```text\n設問１  点灯時間設定コマンド   12\n       消灯時間設定コマンド   8\n 設問２(1)  a 輝度設定コマンドを送信\n              b 計測終了コマンドを送信\n         (2) イ\n         (3) 最短所要時間   6\n       最長所要時間   16\n  設問３  輝度補正終了前までのz は適正範囲を外れており，脈拍数算出には不適切だか\n      ら\n```",
    "explanation": "点滅周波数50Hzの周期は1÷50＝0.02秒、すなわち20ミリ秒です。点灯と消灯の比は6対4なので、点灯20×6÷10＝12ミリ秒、消灯20×4÷10＝8ミリ秒です。センサの点灯時の値から消灯時の値を引いて外乱光の影響を除きます。脈拍の測定には300周期×0.02＝6秒、輝度補正は最大500周期×0.02＝10秒です。すぐ適正範囲に入る場合は6秒、測定に至るまでの補正を含む最長は16秒です。適正範囲に入る前の値は脈拍を求めるためには使いません。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-official/ap/2016-autumn-pm/p32.webp",
      "/questions/ipa-official/ap/2016-autumn-pm/p33.webp",
      "/questions/ipa-official/ap/2016-autumn-pm/p34.webp",
      "/questions/ipa-official/ap/2016-autumn-pm/p35.webp",
      "/questions/ipa-official/ap/2016-autumn-pm/p36.webp"
    ],
    "imageAltTexts": [
      "2016年度秋期 応用情報技術者 午後 問7 腕時計型脈拍計の設計（公式問題PDF 32ページ）",
      "2016年度秋期 応用情報技術者 午後 問7 腕時計型脈拍計の設計（公式問題PDF 33ページ）",
      "2016年度秋期 応用情報技術者 午後 問7 腕時計型脈拍計の設計（公式問題PDF 34ページ）",
      "2016年度秋期 応用情報技術者 午後 問7 腕時計型脈拍計の設計（公式問題PDF 35ページ）",
      "2016年度秋期 応用情報技術者 午後 問7 腕時計型脈拍計の設計（公式問題PDF 36ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-official/ap/2016-autumn-pm/q7-answer-p04.webp"
    ],
    "answerImageAltTexts": [
      "問7の公式解答例（4ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_ap_pm_qs.pdf#page=32",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_ap_pm_ans.pdf#page=4",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）「2016年度秋期 応用情報技術者 午後」",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "ap-2016a-pm-q8",
    "exam": "ap",
    "year": 2016,
    "season": "autumn",
    "session": "pm",
    "qNumber": 8,
    "type": "descriptive",
    "category": "ソフトウェア設計",
    "topicTags": [
      "モジュール分割",
      "データ構造"
    ],
    "difficulty": 4,
    "question": "モジュール分割",
    "answer": "設問１     a イ\n              b ア\n              c オ\n  設問２     d 施設名\n              e 会員氏名\n  設問３     f 店ごとの施設利用レポート出力処理\n              g 利用者なし表示出力処理\n 設問４(1) ウ\n         (2) 分割 ④\n       理由 データ結合のモジュールに分割でき，再利用やカスタマイズが容易と\n          なるから",
    "modelAnswer": "```text\n設問１     a イ\n              b ア\n              c オ\n  設問２     d 施設名\n              e 会員氏名\n  設問３     f 店ごとの施設利用レポート出力処理\n              g 利用者なし表示出力処理\n 設問４(1) ウ\n         (2) 分割 ④\n       理由 データ結合のモジュールに分割でき，再利用やカスタマイズが容易と\n          なるから\n```",
    "explanation": "設問1・2：データの流れに着目する方法では入力、変換、出力に分けます。ジャクソン法では入力と出力のデータ構造を照合して、繰返しや分岐の単位を設計します。施設名は施設のまとまり、会員氏名は利用者ごとのまとまりに対応します。設問3：店ごとの施設利用レポートと、利用者がいない場合の表示は、開始条件の違う出力処理として分けられます。設問4：分割④では共有領域ではなく必要なデータを引数で受け渡すデータ結合にできるため、別の店向けに再利用したり出力をカスタマイズしたりしやすくなります。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-official/ap/2016-autumn-pm/p38.webp",
      "/questions/ipa-official/ap/2016-autumn-pm/p39.webp",
      "/questions/ipa-official/ap/2016-autumn-pm/p40.webp",
      "/questions/ipa-official/ap/2016-autumn-pm/p41.webp"
    ],
    "imageAltTexts": [
      "2016年度秋期 応用情報技術者 午後 問8 モジュール分割（公式問題PDF 38ページ）",
      "2016年度秋期 応用情報技術者 午後 問8 モジュール分割（公式問題PDF 39ページ）",
      "2016年度秋期 応用情報技術者 午後 問8 モジュール分割（公式問題PDF 40ページ）",
      "2016年度秋期 応用情報技術者 午後 問8 モジュール分割（公式問題PDF 41ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-official/ap/2016-autumn-pm/q8-answer-p04.webp"
    ],
    "answerImageAltTexts": [
      "問8の公式解答例（4ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_ap_pm_qs.pdf#page=38",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_ap_pm_ans.pdf#page=4",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）「2016年度秋期 応用情報技術者 午後」",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "ap-2016a-pm-q9",
    "exam": "ap",
    "year": 2016,
    "season": "autumn",
    "session": "pm",
    "qNumber": 9,
    "type": "descriptive",
    "category": "プロジェクトマネジメント",
    "topicTags": [
      "要件定義",
      "パッケージ選定"
    ],
    "difficulty": 4,
    "question": "ガソリンスタンド事業における料金システムの更新",
    "answer": "設問１(1) A 社の業務に精通しているから\n         (2)  a ウ\n         (3)  b 工数 又は 開発規模\n 設問２(1) ギャップを業務変更で対応したときの影響を正確に把握するため\n         (2) アドオンで対応可能かを正確に判断したいから\n 設問３(1)  c ウ\n         (2)  d 準委任\n         (3) 作業者に直接業務指示をしない。",
    "modelAnswer": "```text\n設問１(1) A 社の業務に精通しているから\n         (2)  a ウ\n         (3)  b 工数 又は 開発規模\n 設問２(1) ギャップを業務変更で対応したときの影響を正確に把握するため\n         (2) アドオンで対応可能かを正確に判断したいから\n 設問３(1)  c ウ\n         (2)  d 準委任\n         (3) 作業者に直接業務指示をしない。\n```",
    "explanation": "設問1：現行業務をよく知るA社側の担当者を加えると、業務で必要な操作や例外を見落としにくくなります。追加開発の量は工数や開発規模で見積もります。設問2：パッケージとの差を業務変更で吸収する場合は現場への影響を確かめ、機能を追加する場合はアドオンで対応可能かを確かめます。調べることを分けると、現行機能との差だけで対応を決めずに済みます。設問3：本件では作業の遂行を委託する準委任を選び、委託先の個々の作業者への直接指示は避け、受託側の責任者と調整します。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-official/ap/2016-autumn-pm/p42.webp",
      "/questions/ipa-official/ap/2016-autumn-pm/p43.webp",
      "/questions/ipa-official/ap/2016-autumn-pm/p44.webp",
      "/questions/ipa-official/ap/2016-autumn-pm/p45.webp"
    ],
    "imageAltTexts": [
      "2016年度秋期 応用情報技術者 午後 問9 ガソリンスタンド事業における料金システムの更新（公式問題PDF 42ページ）",
      "2016年度秋期 応用情報技術者 午後 問9 ガソリンスタンド事業における料金システムの更新（公式問題PDF 43ページ）",
      "2016年度秋期 応用情報技術者 午後 問9 ガソリンスタンド事業における料金システムの更新（公式問題PDF 44ページ）",
      "2016年度秋期 応用情報技術者 午後 問9 ガソリンスタンド事業における料金システムの更新（公式問題PDF 45ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-official/ap/2016-autumn-pm/q9-answer-p05.webp"
    ],
    "answerImageAltTexts": [
      "問9の公式解答例（5ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_ap_pm_qs.pdf#page=42",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_ap_pm_ans.pdf#page=5",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）「2016年度秋期 応用情報技術者 午後」",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "ap-2016a-pm-q10",
    "exam": "ap",
    "year": 2016,
    "season": "autumn",
    "session": "pm",
    "qNumber": 10,
    "type": "descriptive",
    "category": "サービスマネジメント",
    "topicTags": [
      "SLA",
      "切替計画"
    ],
    "difficulty": 4,
    "question": "販売管理サービスの変更",
    "answer": "設問１(1) アプリケーションはL 社が提供するPaaS の範囲外であるから\n         (2) 障害復旧後にK 社が行うアプリケーションの稼働確認の時間が確保できない場\n      合\n  設問２     a キ\n              b イ\n              c ウ\n 設問３(1)  d データの整合性を確保\n         (2)  e ・試行\n        ・移行リハーサル\n         (3) 展開作業中に発生するインシデントに備えた切り戻し作業",
    "modelAnswer": "```text\n設問１(1) アプリケーションはL 社が提供するPaaS の範囲外であるから\n         (2) 障害復旧後にK 社が行うアプリケーションの稼働確認の時間が確保できない場\n      合\n  設問２     a キ\n              b イ\n              c ウ\n 設問３(1)  d データの整合性を確保\n         (2)  e ・試行\n        ・移行リハーサル\n         (3) 展開作業中に発生するインシデントに備えた切り戻し作業\n```",
    "explanation": "設問1：L社のPaaSが提供するのは実行基盤で、K社のアプリケーション自体は範囲外です。基盤の障害復旧からK社が稼働を確認するまでの時間も顧客向けSLAに含め、供給者との合意でその余裕を確保します。設問2・3：変更に関係するプロセスを選び、移行前後で同じ取引データを扱えるよう整合性を確認します。移行リハーサルでは作業順序、所要時間、確認手順を試します。展開中にインシデントが起きた場合に旧構成へ戻せるよう、切り戻しの条件と手順も決めておきます。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-official/ap/2016-autumn-pm/p46.webp",
      "/questions/ipa-official/ap/2016-autumn-pm/p47.webp",
      "/questions/ipa-official/ap/2016-autumn-pm/p48.webp",
      "/questions/ipa-official/ap/2016-autumn-pm/p49.webp"
    ],
    "imageAltTexts": [
      "2016年度秋期 応用情報技術者 午後 問10 販売管理サービスの変更（公式問題PDF 46ページ）",
      "2016年度秋期 応用情報技術者 午後 問10 販売管理サービスの変更（公式問題PDF 47ページ）",
      "2016年度秋期 応用情報技術者 午後 問10 販売管理サービスの変更（公式問題PDF 48ページ）",
      "2016年度秋期 応用情報技術者 午後 問10 販売管理サービスの変更（公式問題PDF 49ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-official/ap/2016-autumn-pm/q10-answer-p05.webp"
    ],
    "answerImageAltTexts": [
      "問10の公式解答例（5ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_ap_pm_qs.pdf#page=46",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_ap_pm_ans.pdf#page=5",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）「2016年度秋期 応用情報技術者 午後」",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "ap-2016a-pm-q11",
    "exam": "ap",
    "year": 2016,
    "season": "autumn",
    "session": "pm",
    "qNumber": 11,
    "type": "descriptive",
    "category": "システム監査",
    "topicTags": [
      "ID管理",
      "ログ監査"
    ],
    "difficulty": 4,
    "question": "ID管理の監査",
    "answer": "設問１  承認済みID 申請書がなく更新される場合\n  設問２     a エ\n  設問３  利用者ID 棚卸を実施した証跡が残らないから\n  設問４     b 権限マスタ\n                                          順不同\n              c  ID 管理台帳\n  設問５     d エ\n  設問６  システム管理者の不正なアクセスが報告されない。",
    "modelAnswer": "```text\n設問１  承認済みID 申請書がなく更新される場合\n  設問２     a エ\n  設問３  利用者ID 棚卸を実施した証跡が残らないから\n  設問４     b 権限マスタ\n                                          順不同\n              c  ID 管理台帳\n  設問５     d エ\n  設問６  システム管理者の不正なアクセスが報告されない。\n```",
    "explanation": "IDを更新するときも、承認済みの申請書と変更内容を照合します。付与時の承認だけでは、後から不必要な権限が追加されても見つけられません。棚卸しの実施を証明するには、処理結果や確認者などが分かる記録を残します。権限マスタとID管理台帳を突き合わせ、実際の権限が業務上必要な範囲に合うか確認します。管理者の操作は本人の確認だけに任せると不正なアクセスが報告されないおそれがあるため、別の担当者が操作記録を確認します。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-official/ap/2016-autumn-pm/p50.webp",
      "/questions/ipa-official/ap/2016-autumn-pm/p51.webp",
      "/questions/ipa-official/ap/2016-autumn-pm/p52.webp",
      "/questions/ipa-official/ap/2016-autumn-pm/p53.webp"
    ],
    "imageAltTexts": [
      "2016年度秋期 応用情報技術者 午後 問11 ID管理の監査（公式問題PDF 50ページ）",
      "2016年度秋期 応用情報技術者 午後 問11 ID管理の監査（公式問題PDF 51ページ）",
      "2016年度秋期 応用情報技術者 午後 問11 ID管理の監査（公式問題PDF 52ページ）",
      "2016年度秋期 応用情報技術者 午後 問11 ID管理の監査（公式問題PDF 53ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-official/ap/2016-autumn-pm/q11-answer-p06.webp"
    ],
    "answerImageAltTexts": [
      "問11の公式解答例（6ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_ap_pm_qs.pdf#page=50",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000g6fw-att/2016h28a_ap_pm_ans.pdf#page=6",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）「2016年度秋期 応用情報技術者 午後」",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  }
];
