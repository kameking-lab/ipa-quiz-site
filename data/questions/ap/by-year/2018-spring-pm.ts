import type { Question } from "@/lib/questions/types";

export const AP_QUESTIONS_2018_SPRING_PM: Question[] = [
  {
    "id": "ap-2018s-pm-q1",
    "exam": "ap",
    "year": 2018,
    "season": "spring",
    "session": "pm",
    "qNumber": 1,
    "type": "descriptive",
    "category": "午後記述",
    "topicTags": [
      "マルウェア感染への対応"
    ],
    "difficulty": 4,
    "question": "問1　マルウェア感染への対応",
    "answer": "問１\n                       出題趣旨\n 昨今，ランサムウェアと呼ばれるPC などに特定の制限をかけ，その制限解除と引き換えに金銭（身代金）を\n要求するマルウェアによる被害が急増している。\n 本問では，ランサムウェアを題材に，マルウェアの脅威に関する基本的な理解，感染した場合に被害を最小\n限に抑えるための対策の理解について問う。\n\n\n  設問                解答例・解答の要点                備考\n  設問１     a ア\n              b ク\n              c サ\n              d オ\n  設問２  ・特定の文字列に変更された拡張子のファイルが他のPC やサーバにないこと\n      ・最新のウイルス定義ファイルで，当該マルウェアが他に検出されないこと\n       ・他のPC やサーバでマルウェアによる警告メッセージが表示されないこと\n 設問３(1) ・ウイルス定義ファイルのバージョンが最新であること\n      ・ウイルス定義ファイルの更新日時が最新であること\n       ・社内LAN に接続し，手動でウイルス定義ファイルを更新したこと\n         (2) ウ\n 設問４(1) ウ\n         (2) ・バックアップの時だけ共有ディスク装置を接続する。\n       ・バックアップ時以外は社内LAN から切り離す。",
    "explanation": "感染端末を切り離した後、他のPCやサーバにも同じ拡張子のファイルや警告がないか調べ、最新の定義ファイルで検査します。定義ファイルの版や更新日時も確かめます。古い定義で検出されなかったという結果だけでは、感染範囲を判断できません。共有ディスクを常時接続していると、通常のファイルと一緒にバックアップまで影響を受けます。バックアップ時だけ接続し、それ以外はネットワークから切り離せば、復旧に使える世代を残しやすくなります。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa/ap/2018-spring-pm/page-04.webp",
      "/questions/ipa/ap/2018-spring-pm/page-05.webp",
      "/questions/ipa/ap/2018-spring-pm/page-06.webp",
      "/questions/ipa/ap/2018-spring-pm/page-07.webp",
      "/questions/ipa/ap/2018-spring-pm/page-08.webp"
    ],
    "imageAltTexts": [
      "応用情報技術者 2018年度春期 午後 問1　マルウェア感染への対応（公式問題PDF 4ページ）",
      "応用情報技術者 2018年度春期 午後 問1　マルウェア感染への対応（公式問題PDF 5ページ）",
      "応用情報技術者 2018年度春期 午後 問1　マルウェア感染への対応（公式問題PDF 6ページ）",
      "応用情報技術者 2018年度春期 午後 問1　マルウェア感染への対応（公式問題PDF 7ページ）",
      "応用情報技術者 2018年度春期 午後 問1　マルウェア感染への対応（公式問題PDF 8ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa/ap/2018-spring-pm/answer-q1-p01.webp"
    ],
    "answerImageAltTexts": [
      "応用情報技術者 2018年度春期 午後 問1　マルウェア感染への対応 公式解答例（公式PDF 1ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_ap_pm_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_ap_pm_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）応用情報技術者 2018年度春期 午後",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "ap-2018s-pm-q2",
    "exam": "ap",
    "year": 2018,
    "season": "spring",
    "session": "pm",
    "qNumber": 2,
    "type": "descriptive",
    "category": "午後記述",
    "topicTags": [
      "事業戦略の策定"
    ],
    "difficulty": 4,
    "question": "問2　事業戦略の策定",
    "answer": "問２\n                       出題趣旨\n 昨今，企業間競争の激化や顧客ニーズの変化が加速しており，企業を発展させるためには，確たる事業戦略\nの策定が重要度を増している。\n 本問では，スーパーマーケットチェーンの中期事業戦略の策定を題材として，クロスSWOT 分析，ポジショ\nニング分析に関する知識，及び事業施策の策定の能力を問う。\n\n\n  設問                解答例・解答の要点                備考\n  設問１     a 高付加価値食品\n              b スーパーマーケットチェーンのブランド\n 設問２(1)  c ニーズ\n              d 強い相関がある\n         (2) エ\n 設問３(1) 高級なおつまみ類の品ぞろえを増やす。\n         (2) ・実店舗とネット店舗の顧客ID を統合し，顧客ごとの購入額を集計する。\n      ・顧客の属性情報によって名寄せをし，顧客ごとの購入額を集計する。\n         (3)  e ウ\n              f ア\n\n\n\n\n\n                                                1/6\n\n                                                                   ©2018 独立行政法人情報処理推進機構",
    "explanation": "高付加価値食品と既存のスーパーのブランドを組み合わせ、顧客が付加価値を感じる商品をそろえます。付加価値と価格は強く相関するので、位置付けの二つの軸にすると似た情報を測ることになります。価格の代わりに閉店時刻を使えば、仕事帰りの通勤者のニーズも表せます。分析したニーズから高級なおつまみの品ぞろえを増やします。実店舗とネット店舗の購買額を顧客ごとに集計するには、共通IDに統合するか、属性を照合して同一人の記録をまとめます。チャネル別の集計を単純に足すだけでは、同じ顧客の購買を結び付けられません。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa/ap/2018-spring-pm/page-10.webp",
      "/questions/ipa/ap/2018-spring-pm/page-11.webp",
      "/questions/ipa/ap/2018-spring-pm/page-12.webp",
      "/questions/ipa/ap/2018-spring-pm/page-13.webp",
      "/questions/ipa/ap/2018-spring-pm/page-14.webp"
    ],
    "imageAltTexts": [
      "応用情報技術者 2018年度春期 午後 問2　事業戦略の策定（公式問題PDF 10ページ）",
      "応用情報技術者 2018年度春期 午後 問2　事業戦略の策定（公式問題PDF 11ページ）",
      "応用情報技術者 2018年度春期 午後 問2　事業戦略の策定（公式問題PDF 12ページ）",
      "応用情報技術者 2018年度春期 午後 問2　事業戦略の策定（公式問題PDF 13ページ）",
      "応用情報技術者 2018年度春期 午後 問2　事業戦略の策定（公式問題PDF 14ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa/ap/2018-spring-pm/answer-q2-p01.webp"
    ],
    "answerImageAltTexts": [
      "応用情報技術者 2018年度春期 午後 問2　事業戦略の策定 公式解答例（公式PDF 1ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_ap_pm_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_ap_pm_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）応用情報技術者 2018年度春期 午後",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "ap-2018s-pm-q3",
    "exam": "ap",
    "year": 2018,
    "season": "spring",
    "session": "pm",
    "qNumber": 3,
    "type": "descriptive",
    "category": "午後記述",
    "topicTags": [
      "ナイトの巡歴問題"
    ],
    "difficulty": 4,
    "question": "問3　ナイトの巡歴問題",
    "answer": "問３\n                       出題趣旨\n 可能な組合せを順番に検証するような問題の解を求める場合，再帰関数を用いた実装は有効な方法の一つで\nある。\n 本問では，ナイトの巡歴問題を題材に，再帰関数を用いたプログラムや，データ構造を変更した際のプログ\nラムへの影響を理解する能力を問う。\n\n\n  設問                解答例・解答の要点                備考\n  設問１  ア  2\n       イ －2\n  設問２  ウ  i が m×n\n       エ  i+1\n       オ  v+dv[j]\n       カ  h+dh[j]\n       キ  board[v][h] ← 0\n 設問３(1) ① 行番号              20\n        変更後のプログラム  for( v を3 からm+2 まで1 ずつ増やす )\n       ② 行番号              21\n        変更後のプログラム  for( h を3 からn+2 まで1 ずつ増やす )\n         (2) 行番号                  32\n      変更後のプログラム      search( 1, 3, 3 )\n         (3) 2，3，16，17",
    "explanation": "ナイトの移動は一方の座標が±2、もう一方が±1の8方向です。現在の行と列にそれぞれdv[j]とdh[j]を加え、未訪問のマスなら手数を1増やして再帰します。iがm×nに達した時点で全マスを訪れています。先へ進めない場合はboard[v][h]を0に戻し、別の経路からそのマスを訪問できるようにします。各辺に幅2の番兵を置く方式では、使用する行と列は3から始まり、終端はm＋2、n＋2です。初期位置もその座標系に合わせてsearch(1,3,3)とします。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa/ap/2018-spring-pm/page-16.webp",
      "/questions/ipa/ap/2018-spring-pm/page-17.webp",
      "/questions/ipa/ap/2018-spring-pm/page-18.webp",
      "/questions/ipa/ap/2018-spring-pm/page-19.webp",
      "/questions/ipa/ap/2018-spring-pm/page-20.webp"
    ],
    "imageAltTexts": [
      "応用情報技術者 2018年度春期 午後 問3　ナイトの巡歴問題（公式問題PDF 16ページ）",
      "応用情報技術者 2018年度春期 午後 問3　ナイトの巡歴問題（公式問題PDF 17ページ）",
      "応用情報技術者 2018年度春期 午後 問3　ナイトの巡歴問題（公式問題PDF 18ページ）",
      "応用情報技術者 2018年度春期 午後 問3　ナイトの巡歴問題（公式問題PDF 19ページ）",
      "応用情報技術者 2018年度春期 午後 問3　ナイトの巡歴問題（公式問題PDF 20ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa/ap/2018-spring-pm/answer-q3-p02.webp"
    ],
    "answerImageAltTexts": [
      "応用情報技術者 2018年度春期 午後 問3　ナイトの巡歴問題 公式解答例（公式PDF 2ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_ap_pm_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_ap_pm_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）応用情報技術者 2018年度春期 午後",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "ap-2018s-pm-q4",
    "exam": "ap",
    "year": 2018,
    "season": "spring",
    "session": "pm",
    "qNumber": 4,
    "type": "descriptive",
    "category": "午後記述",
    "topicTags": [
      "クラウドサービス"
    ],
    "difficulty": 4,
    "question": "問4　クラウドサービス",
    "answer": "問４\n                       出題趣旨\n クラウドサービスは，社内システムインフラとして多くの企業に導入され，利用されている。\n 本問では，現行のオンプレミス上で稼働している業務システムを，クラウドサービスに移行するに当たって，\nクラウドサービスの内容を理解し，業務要件に見合ったクラウドサービスのサービス形態（SaaS，PaaS，IaaS）\n及び提供形態（パブリッククラウド，プライベートクラウド）を選定する能力を問う。\n\n\n  設問                解答例・解答の要点                備考\n  設問１  イ，エ\n  設問２     a ○\n              b ○\n              c ×\n              d ○\n  設問３     e プライベートクラウド\n              f  IaaS\n 設問４(1) サブシステムの名称 事務支援サブシステム\n      サービス形態        PaaS\n      提供形態      プライベートクラウド\n         (2) 販売管理サブシステムとのデータ連携が必要だから\n\n\n\n\n\n                                                2/6\n\n                                                                   ©2018 独立行政法人情報処理推進機構",
    "explanation": "自組織のために専用の環境を使う提供形態はプライベートクラウドです。IaaSでは仮想サーバなどの基盤を借り、OSやアプリの管理を利用側が行います。事務支援はアプリを動かす実行環境も利用できるPaaSを選び、提供形態はプライベートクラウドとします。販売管理と事務支援はデータを受け渡す必要があるため、機能ごとの適性だけで別環境を選ばず、連携の条件まで確認します。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa/ap/2018-spring-pm/page-22.webp",
      "/questions/ipa/ap/2018-spring-pm/page-23.webp",
      "/questions/ipa/ap/2018-spring-pm/page-24.webp",
      "/questions/ipa/ap/2018-spring-pm/page-25.webp",
      "/questions/ipa/ap/2018-spring-pm/page-26.webp"
    ],
    "imageAltTexts": [
      "応用情報技術者 2018年度春期 午後 問4　クラウドサービス（公式問題PDF 22ページ）",
      "応用情報技術者 2018年度春期 午後 問4　クラウドサービス（公式問題PDF 23ページ）",
      "応用情報技術者 2018年度春期 午後 問4　クラウドサービス（公式問題PDF 24ページ）",
      "応用情報技術者 2018年度春期 午後 問4　クラウドサービス（公式問題PDF 25ページ）",
      "応用情報技術者 2018年度春期 午後 問4　クラウドサービス（公式問題PDF 26ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa/ap/2018-spring-pm/answer-q4-p02.webp"
    ],
    "answerImageAltTexts": [
      "応用情報技術者 2018年度春期 午後 問4　クラウドサービス 公式解答例（公式PDF 2ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_ap_pm_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_ap_pm_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）応用情報技術者 2018年度春期 午後",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "ap-2018s-pm-q5",
    "exam": "ap",
    "year": 2018,
    "season": "spring",
    "session": "pm",
    "qNumber": 5,
    "type": "descriptive",
    "category": "午後記述",
    "topicTags": [
      "Webシステムの構成変更"
    ],
    "difficulty": 4,
    "question": "問5　Webシステムの構成変更",
    "answer": "問５\n                       出題趣旨\n  インターネット利用において，DNS の役割は大きい。DNS が適切に設定されないと，インターネット利用で\n思いがけない問題を発生させる可能性がある。\n  本問では，Web システムの構成変更を題材に，構成変更に合わせたDNS の基本的な設定変更の内容について\nの理解を問う。\n\n\n  設問                解答例・解答の要点                備考\n  設問１     a ラウンドロビン\n              b  IP アドレス\n              c スレーブ\n  設問２     d カ\n              e ア\n              f エ\n 設問３(1) Web サイト利用時のURL\n         (2) 行番号        4\n      フィールド名  owner\n         (3) Web サイトへのアクセスをWAF サービスだけから許可する。",
    "explanation": "ラウンドロビンでは、複数の候補を順番に選んで要求を分散します。DNSでは名前に対応するIPアドレスを返し、ゾーン情報の複製を持つ側をスレーブと呼びます。構成変更前後で利用者のURLを維持する場合は、ゾーンの対象名を示すownerを見て更新するレコードを特定します。WAFを経由させる設計でもWebサーバへの直接通信を許すと検査を通らないため、サーバ側はWAFサービスからの接続だけを許可します。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa/ap/2018-spring-pm/page-28.webp",
      "/questions/ipa/ap/2018-spring-pm/page-29.webp",
      "/questions/ipa/ap/2018-spring-pm/page-30.webp",
      "/questions/ipa/ap/2018-spring-pm/page-31.webp"
    ],
    "imageAltTexts": [
      "応用情報技術者 2018年度春期 午後 問5　Webシステムの構成変更（公式問題PDF 28ページ）",
      "応用情報技術者 2018年度春期 午後 問5　Webシステムの構成変更（公式問題PDF 29ページ）",
      "応用情報技術者 2018年度春期 午後 問5　Webシステムの構成変更（公式問題PDF 30ページ）",
      "応用情報技術者 2018年度春期 午後 問5　Webシステムの構成変更（公式問題PDF 31ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa/ap/2018-spring-pm/answer-q5-p03.webp"
    ],
    "answerImageAltTexts": [
      "応用情報技術者 2018年度春期 午後 問5　Webシステムの構成変更 公式解答例（公式PDF 3ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_ap_pm_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_ap_pm_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）応用情報技術者 2018年度春期 午後",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "ap-2018s-pm-q6",
    "exam": "ap",
    "year": 2018,
    "season": "spring",
    "session": "pm",
    "qNumber": 6,
    "type": "descriptive",
    "category": "午後記述",
    "topicTags": [
      "備品購買システムの設計と実装"
    ],
    "difficulty": 4,
    "question": "問6　備品購買システムの設計と実装",
    "answer": "問６\n                       出題趣旨\n データモデルの作成は，現在の対象業務を単に表現するだけではなく，将来の変化に対応するための柔軟性\nまで考える必要がある。\n  本問では，備品購買システムを題材に，E-R 図やSQL 文に関する基本的な理解，機能追加や仕様変更が発生\nした際のデータモデルへの対応に関する理解，能力を問う。\n\n\n  設問                解答例・解答の要点                備考\n  設問１     a 希望回答日\n              b 横線（矢印なし）\n              c →\n  設問２     d 見積依頼番号\n                                          順不同\n              e 取引先番号\n              f 見積依頼明細\n  設問３     g DLI.納品数量計\n              h OD.発注番号 = :発注番号\n              i  GROUP BY DE.発注番号, DD.商品番号\n              j  ORDER BY ORD.商品番号\n  設問４  返品した商品の数量をマイナスの値に設定したレコード\n\n\n\n\n\n                                                3/6\n\n                                                                   ©2018 独立行政法人情報処理推進機構",
    "explanation": "設問1・2：見積依頼で取引先にいつまでの回答を求めるかは希望回答日として持ちます。見積依頼番号と取引先番号の組を用いると、同じ依頼を複数の相手に送り、各社の回答を区別できます。設問1の図では、bは矢印のない横線、cは右向きの矢印で結びます。依頼の品目は見積依頼明細に持たせます。設問3：発注番号で対象を絞り、納品数量は発注番号と商品番号でGROUP BYして集計します。納品行がない場合はCOALESCEでNULLを0に替え、結果は商品番号でORDER BYします。設問4：返品を負の納品数量の別レコードとして記録すると、元の納品の証跡を残しながら、同じ数量集計で差引き後の数量を求められます。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa/ap/2018-spring-pm/page-32.webp",
      "/questions/ipa/ap/2018-spring-pm/page-33.webp",
      "/questions/ipa/ap/2018-spring-pm/page-34.webp",
      "/questions/ipa/ap/2018-spring-pm/page-35.webp"
    ],
    "imageAltTexts": [
      "応用情報技術者 2018年度春期 午後 問6　備品購買システムの設計と実装（公式問題PDF 32ページ）",
      "応用情報技術者 2018年度春期 午後 問6　備品購買システムの設計と実装（公式問題PDF 33ページ）",
      "応用情報技術者 2018年度春期 午後 問6　備品購買システムの設計と実装（公式問題PDF 34ページ）",
      "応用情報技術者 2018年度春期 午後 問6　備品購買システムの設計と実装（公式問題PDF 35ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa/ap/2018-spring-pm/answer-q6-p03.webp"
    ],
    "answerImageAltTexts": [
      "応用情報技術者 2018年度春期 午後 問6　備品購買システムの設計と実装 公式解答例（公式PDF 3ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_ap_pm_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_ap_pm_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）応用情報技術者 2018年度春期 午後",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "ap-2018s-pm-q7",
    "exam": "ap",
    "year": 2018,
    "season": "spring",
    "session": "pm",
    "qNumber": 7,
    "type": "descriptive",
    "category": "午後記述",
    "topicTags": [
      "児童の見守り機能付き防犯ブザー"
    ],
    "difficulty": 4,
    "question": "問7　児童の見守り機能付き防犯ブザー",
    "answer": "問７\n                       出題趣旨\n バッテリを電源とする組込みシステムでは，動作時間を延ばすために，省電力を意識した設計・実装が求め\nられる。\n 本問では，児童の見守り機能付き防犯ブザーを題材に，仕様を把握する能力，省電力を意識した設計及び実\n装に対する基本的理解力を問う。\n\n\n  設問                解答例・解答の要点                備考\n 設問１(1) 6\n         (2) 静止状態で位置登録を行った後，5 分経過する前に移動を検出したとき\n 設問２(1) 49,999\n         (2) 消費電力を小さくできるから\n 設問３(1)  a 位置登録\n              b 登録周期\n         (2) 登録周期の変更",
    "explanation": "8時に移動を検出すると直ちに位置を登録し、その後は8:05、8:10、8:15、8:20に登録します。8:20に静止へ移るので次は30分後の8:50となり、8時台は合計6回です。静止中に登録した直後に移動を検出すると、その登録から5分未満でも直ちに追加登録します。16MHzを32分周すると500kHzで、0.1秒は500,000×0.1＝50,000クロックです。0の次のクロックで割込みが発生するため、設定値は50,000−1＝49,999です。日付時刻用タイマなら短い間隔で何度も処理を起こさずに済み、消費電力を抑えられます。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa/ap/2018-spring-pm/page-36.webp",
      "/questions/ipa/ap/2018-spring-pm/page-37.webp",
      "/questions/ipa/ap/2018-spring-pm/page-38.webp",
      "/questions/ipa/ap/2018-spring-pm/page-39.webp"
    ],
    "imageAltTexts": [
      "応用情報技術者 2018年度春期 午後 問7　児童の見守り機能付き防犯ブザー（公式問題PDF 36ページ）",
      "応用情報技術者 2018年度春期 午後 問7　児童の見守り機能付き防犯ブザー（公式問題PDF 37ページ）",
      "応用情報技術者 2018年度春期 午後 問7　児童の見守り機能付き防犯ブザー（公式問題PDF 38ページ）",
      "応用情報技術者 2018年度春期 午後 問7　児童の見守り機能付き防犯ブザー（公式問題PDF 39ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa/ap/2018-spring-pm/answer-q7-p04.webp"
    ],
    "answerImageAltTexts": [
      "応用情報技術者 2018年度春期 午後 問7　児童の見守り機能付き防犯ブザー 公式解答例（公式PDF 4ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_ap_pm_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_ap_pm_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）応用情報技術者 2018年度春期 午後",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "ap-2018s-pm-q8",
    "exam": "ap",
    "year": 2018,
    "season": "spring",
    "session": "pm",
    "qNumber": 8,
    "type": "descriptive",
    "category": "午後記述",
    "topicTags": [
      "プログラムの品質評価"
    ],
    "difficulty": 4,
    "question": "問8　プログラムの品質評価",
    "answer": "問８\n                       出題趣旨\n  社会のインフラの中でIT システムは不可欠なものとなっている。業務運用に利用されるIT システムは，そ\nのときの業務要件や情勢の変化に応じて改修や修正が加えられる。したがって，初期開発だけではなく，運用\n開始後の保守性も見据えた品質評価を行う必要がある。\n 本問では，サイクロマティック複雑度の評価を題材に，プログラム品質を評価するメトリクスについての基\n本的な知識と応用能力を問う。\n\n\n  設問                解答例・解答の要点                備考\n  設問１     a  2\n              b ホワイトボックステスト\n              c 条件網羅\n 設問２(1)  d リファクタリング\n         (2)  e 上下に節点を一つずつ置き、上から下へ左右に分かれる2本の矢印で結ぶ。\n\n\n              f  5\n 設問３(1)  g カ\n         (2) プログラムの改修や修正が継続的に発生することが想定されるから\n\n\n\n\n\n                                                4/6\n\n                                                                   ©2018 独立行政法人情報処理推進機構",
    "explanation": "設問1：単一のifで二つに分かれる処理は独立な経路が二つなので、サイクロマティック複雑度は2です。内部の命令や条件を見ながらテストするのはホワイトボックステストです。条件網羅では複合条件を構成する個々の条件の真偽を確認します。設問2：外から見た動作を保ち、未完了案件の権限判定と管理者の権限判定を関数に分けるのがリファクタリングです。設問2(2)のeでは、判定の真と偽の経路が同じ節点で合流するので、上下の節点を左右2本の下向きの経路で結びます。呼出し側で判定結果を使うと、図3の呼出し側の判定は四つになり、複雑度は4＋1＝5です。設問3：改修が続くシステムでは、一つの処理の分岐を増やし続けるより、独立して検証できる単位に分けることで変更の影響を追いやすくなります。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa/ap/2018-spring-pm/page-40.webp",
      "/questions/ipa/ap/2018-spring-pm/page-41.webp",
      "/questions/ipa/ap/2018-spring-pm/page-42.webp",
      "/questions/ipa/ap/2018-spring-pm/page-43.webp",
      "/questions/ipa/ap/2018-spring-pm/page-44.webp"
    ],
    "imageAltTexts": [
      "応用情報技術者 2018年度春期 午後 問8　プログラムの品質評価（公式問題PDF 40ページ）",
      "応用情報技術者 2018年度春期 午後 問8　プログラムの品質評価（公式問題PDF 41ページ）",
      "応用情報技術者 2018年度春期 午後 問8　プログラムの品質評価（公式問題PDF 42ページ）",
      "応用情報技術者 2018年度春期 午後 問8　プログラムの品質評価（公式問題PDF 43ページ）",
      "応用情報技術者 2018年度春期 午後 問8　プログラムの品質評価（公式問題PDF 44ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa/ap/2018-spring-pm/answer-q8-p04.webp"
    ],
    "answerImageAltTexts": [
      "応用情報技術者 2018年度春期 午後 問8　プログラムの品質評価 公式解答例（公式PDF 4ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_ap_pm_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_ap_pm_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）応用情報技術者 2018年度春期 午後",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "ap-2018s-pm-q9",
    "exam": "ap",
    "year": 2018,
    "season": "spring",
    "session": "pm",
    "qNumber": 9,
    "type": "descriptive",
    "category": "午後記述",
    "topicTags": [
      "ERPソフトウェアパッケージ導入プロジェクト"
    ],
    "difficulty": 4,
    "question": "問9　ERPソフトウェアパッケージ導入プロジェクト",
    "answer": "問９\n                       出題趣旨\n   IT プロジェクトにおいては，様々なリスクがあり，リスクへの対処を誤ると，大きな損失に繋がるおそれが\nあるので，リスクに対する十分な備えが重要である。\n  本問では，中堅小売業でのERP パッケージ導入プロジェクトを題材に，プロジェクトで発生し得るリスクを\n特定し，適切な対応方法を検討，計画する能力について問う。\n\n\n  設問                解答例・解答の要点                備考\n 設問１(1) デルファイ法\n         (2)  a エ\n 設問２(1)  b 重要度を評価するための社内基準\n         (2) 各店舗独自の販売管理手法が売上拡大に寄与しているから\n         (3)  c イ\n 設問３(1)  d  372\n         (2) スケジュールが遅延する。\n  設問４    IT 部門が案件の採否を決定する前に業務部門と調整する場を設ける。",
    "explanation": "複数の専門家に意見を聞き、集約結果を返して再回答を求める方法はデルファイ法です。店舗独自の管理方法が売上に寄与するので、一律に標準機能へ置き換えた場合の影響も評価します。カスタマイズの有無による利益差は、好景気で100−60＝40万円、不景気で40−30＝10万円です。月当たりの期待値は40×0.7＋10×0.3＝31万円、1年では31×12＝372万円です。費用だけでなく工期の遅延も考慮し、採否の前に業務部門と調整する場を設けます。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa/ap/2018-spring-pm/page-46.webp",
      "/questions/ipa/ap/2018-spring-pm/page-47.webp",
      "/questions/ipa/ap/2018-spring-pm/page-48.webp",
      "/questions/ipa/ap/2018-spring-pm/page-49.webp",
      "/questions/ipa/ap/2018-spring-pm/page-50.webp"
    ],
    "imageAltTexts": [
      "応用情報技術者 2018年度春期 午後 問9　ERPソフトウェアパッケージ導入プロジェクト（公式問題PDF 46ページ）",
      "応用情報技術者 2018年度春期 午後 問9　ERPソフトウェアパッケージ導入プロジェクト（公式問題PDF 47ページ）",
      "応用情報技術者 2018年度春期 午後 問9　ERPソフトウェアパッケージ導入プロジェクト（公式問題PDF 48ページ）",
      "応用情報技術者 2018年度春期 午後 問9　ERPソフトウェアパッケージ導入プロジェクト（公式問題PDF 49ページ）",
      "応用情報技術者 2018年度春期 午後 問9　ERPソフトウェアパッケージ導入プロジェクト（公式問題PDF 50ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa/ap/2018-spring-pm/answer-q9-p05.webp"
    ],
    "answerImageAltTexts": [
      "応用情報技術者 2018年度春期 午後 問9　ERPソフトウェアパッケージ導入プロジェクト 公式解答例（公式PDF 5ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_ap_pm_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_ap_pm_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）応用情報技術者 2018年度春期 午後",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "ap-2018s-pm-q10",
    "exam": "ap",
    "year": 2018,
    "season": "spring",
    "session": "pm",
    "qNumber": 10,
    "type": "descriptive",
    "category": "午後記述",
    "topicTags": [
      "データセンタで行うシステム運用"
    ],
    "difficulty": 4,
    "question": "問10　データセンタで行うシステム運用",
    "answer": "問10\n                       出題趣旨\n 昨今，企業は運用費用，信頼性，災害対策などの観点から自社のシステム機器やシステム自体を，データセ\nンタで運用するケースが増加している。\n 本問では，データセンタを利用したシステム運用を対象にインシデントの管理，災害対策，ファシリティ管\n理に関する実務管理能力を問う。\n\n\n  設問                解答例・解答の要点                備考\n 設問１(1) イ\n         (2)  a 冗長構成\n 設問２(1) 蓄電池の劣化を示すメッセージの種類を“警告”とする。\n         (2) 開発課にインシデントの対応を依頼する。\n         (3) イ\n 設問３(1) ・ディザスタリカバリプラン\n      ・緊急時対応計画\n         (2) 運用課から担当者を選定し，該当者に障害対策訓練に参加してもらう。\n\n\n\n\n\n                                                5/6\n\n                                                                   ©2018 独立行政法人情報処理推進機構",
    "explanation": "一つの装置が停止してもサービスを継続できるよう冗長構成にします。蓄電池の劣化は直ちに停止したという通知ではありませんが、交換を先送りすると障害時に機能しないおそれがあるため、運用上は警告として扱います。運用課の手順で解決できないインシデントは開発課に対応を依頼します。災害に備えて復旧計画と緊急時の対応計画を用意し、実際に作業する運用課の担当者を訓練に参加させ、復旧手順と役割を確認します。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa/ap/2018-spring-pm/page-52.webp",
      "/questions/ipa/ap/2018-spring-pm/page-53.webp",
      "/questions/ipa/ap/2018-spring-pm/page-54.webp",
      "/questions/ipa/ap/2018-spring-pm/page-55.webp",
      "/questions/ipa/ap/2018-spring-pm/page-56.webp"
    ],
    "imageAltTexts": [
      "応用情報技術者 2018年度春期 午後 問10　データセンタで行うシステム運用（公式問題PDF 52ページ）",
      "応用情報技術者 2018年度春期 午後 問10　データセンタで行うシステム運用（公式問題PDF 53ページ）",
      "応用情報技術者 2018年度春期 午後 問10　データセンタで行うシステム運用（公式問題PDF 54ページ）",
      "応用情報技術者 2018年度春期 午後 問10　データセンタで行うシステム運用（公式問題PDF 55ページ）",
      "応用情報技術者 2018年度春期 午後 問10　データセンタで行うシステム運用（公式問題PDF 56ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa/ap/2018-spring-pm/answer-q10-p05.webp"
    ],
    "answerImageAltTexts": [
      "応用情報技術者 2018年度春期 午後 問10　データセンタで行うシステム運用 公式解答例（公式PDF 5ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_ap_pm_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_ap_pm_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）応用情報技術者 2018年度春期 午後",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "ap-2018s-pm-q11",
    "exam": "ap",
    "year": 2018,
    "season": "spring",
    "session": "pm",
    "qNumber": 11,
    "type": "descriptive",
    "category": "午後記述",
    "topicTags": [
      "システム更改プロジェクトの監査"
    ],
    "difficulty": 4,
    "question": "問11　システム更改プロジェクトの監査",
    "answer": "問11\n                       出題趣旨\n 貸金業などの規制業務をサポートする情報システムは，関連法令で定められた要件を満たすことに加えて，\n組織体の業務運営方針に基づく要件も満たす必要がある。そのためには，関係者が適切にプロジェクトに関与\nすること，要件の根拠を明確にすること，要件間の整合性を確保することなどが重要である。\n 本問では，債権管理システムの更改プロジェクトを題材に，要件定義に関する監査において，問題点を識別\nする能力，監査手続を策定する能力などを問う。\n\n\n  設問                解答例・解答の要点                備考\n  設問１  イ，ウ\n  設問２     a イ\n  設問３     b 債権管理部及び法務部の要件定義メンバ\n              c 業務要件と根拠資料の内容との関係\n  設問４  エ\n  設問５     d 要件検討会の議事録\n              e 運営委員会の議事録                         順不同\n              f 課題管理表\n\n\n\n\n\n                                                6/6\n\n                                                                   ©2018 独立行政法人情報処理推進機構",
    "explanation": "要件定義の監査では、債権管理部と法務部など、要件を決める担当者から、業務要件がどの根拠資料に基づくかを確かめます。単に要件一覧に記載されているだけでは、現場の根拠や承認の経緯は分かりません。要件検討会と運営委員会の議事録で、要件の検討と決定がどの場で行われたかを追い、課題管理表で未解決事項の対応や完了を確認します。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa/ap/2018-spring-pm/page-58.webp",
      "/questions/ipa/ap/2018-spring-pm/page-59.webp",
      "/questions/ipa/ap/2018-spring-pm/page-60.webp",
      "/questions/ipa/ap/2018-spring-pm/page-61.webp"
    ],
    "imageAltTexts": [
      "応用情報技術者 2018年度春期 午後 問11　システム更改プロジェクトの監査（公式問題PDF 58ページ）",
      "応用情報技術者 2018年度春期 午後 問11　システム更改プロジェクトの監査（公式問題PDF 59ページ）",
      "応用情報技術者 2018年度春期 午後 問11　システム更改プロジェクトの監査（公式問題PDF 60ページ）",
      "応用情報技術者 2018年度春期 午後 問11　システム更改プロジェクトの監査（公式問題PDF 61ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa/ap/2018-spring-pm/answer-q11-p06.webp"
    ],
    "answerImageAltTexts": [
      "応用情報技術者 2018年度春期 午後 問11　システム更改プロジェクトの監査 公式解答例（公式PDF 6ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_ap_pm_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fabr-att/2018h30h_ap_pm_ans.pdf",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）応用情報技術者 2018年度春期 午後",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  }
];
