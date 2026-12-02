import type { Question } from "@/lib/questions/types";

export const NW_QUESTIONS_2022_SPRING_PM1: Question[] = [
  {
    "id": "nw-2022h-pm1-q1",
    "exam": "nw",
    "year": 2022,
    "season": "spring",
    "session": "pm1",
    "qNumber": 1,
    "type": "descriptive",
    "category": "午後記述",
    "topicTags": [
      "ネットワーク設計",
      "認証・認可",
      "パケットキャプチャ"
    ],
    "difficulty": 4,
    "question": "問1　ネットワークの更改に関する次の記述を読んで，設問1〜3に答えよ。",
    "answer": "設問                解答例・解答の要点                 備考\n設問１(1)  a  Syslog\n             b ダイジェスト\n             c  CONNECT\n       (2) 社外からサーバに侵入されたときにOA セグメントの機器に侵入されるリスク\n設問２(1) LDAP サーバ\n       (2) 管理セグメント，OA セグメント\n       (3) 認証 FTA の利用者が本人であることを確認するため\n      認可 操作ごとに実行権限を有するかを確認するため\n設問３(1)  d フラッディング\n       (2) 送信側と受信側のトラフィックを合計1 G ビット／秒までしか取り込めない。\n       (3) 制御サーバ\n       (4) モード  プロミスキャス\n      フレーム 宛先MAC アドレスが自分のMAC アドレス以外のフレーム\n       (5) 1,080",
    "modelAnswer": "IPA公式解答例\n\n```text\n設問                解答例・解答の要点                 備考\n設問１(1)  a  Syslog\n             b ダイジェスト\n             c  CONNECT\n       (2) 社外からサーバに侵入されたときにOA セグメントの機器に侵入されるリスク\n設問２(1) LDAP サーバ\n       (2) 管理セグメント，OA セグメント\n       (3) 認証 FTA の利用者が本人であることを確認するため\n      認可 操作ごとに実行権限を有するかを確認するため\n設問３(1)  d フラッディング\n       (2) 送信側と受信側のトラフィックを合計1 G ビット／秒までしか取り込めない。\n       (3) 制御サーバ\n       (4) モード  プロミスキャス\n      フレーム 宛先MAC アドレスが自分のMAC アドレス以外のフレーム\n       (5) 1,080\n```",
    "explanation": "**設問1・2　接続できる範囲を分ける**\nDMZは、公開するサーバを社内の普段の端末から分ける区画です。公開サーバが被害を受けても、OAの端末まで影響が広がりにくくなります。認証ではファイル転送を使う人の本人確認を行い、認可ではその人に個々の操作を許すかを調べます。\n\n**設問3　通信をコピーして保存する**\nミラーは、監視に使う通信のコピーです。1Gビット/秒のミラーポートに両方向を集めるので、合計がこの上限を超えると全ては取り込めません。監視側では自分宛て以外も受け取れるプロミスキャスモードを使います。平均100kビット/秒を1,000日保存します。100,000 ÷ 8 = 12,500 バイト/秒、1,000 × 24 × 3,600 = 86,400,000 秒です。掛けると1,080,000,000,000バイトで、必要容量は1,080Gバイトです。\n\n出典：IPA公式問題 https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt80000009sgk-att/2022r04h_nw_pm1_qs.pdf\n公式解答例 https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt80000009sgk-att/2022r04h_nw_pm1_ans.pdf",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-plan5-qb8/2022r04h_nw_pm1-p3.webp",
      "/questions/ipa-plan5-qb8/2022r04h_nw_pm1-p4.webp",
      "/questions/ipa-plan5-qb8/2022r04h_nw_pm1-p5.webp",
      "/questions/ipa-plan5-qb8/2022r04h_nw_pm1-p6.webp",
      "/questions/ipa-plan5-qb8/2022r04h_nw_pm1-p7.webp",
      "/questions/ipa-plan5-qb8/2022r04h_nw_pm1-p8.webp"
    ],
    "imageAltTexts": [
      "2022年春期 NW 問1 本文・図表・設問（公式PDF 3ページ）",
      "2022年春期 NW 問1 本文・図表・設問（公式PDF 4ページ）",
      "2022年春期 NW 問1 本文・図表・設問（公式PDF 5ページ）",
      "2022年春期 NW 問1 本文・図表・設問（公式PDF 6ページ）",
      "2022年春期 NW 問1 本文・図表・設問（公式PDF 7ページ）",
      "2022年春期 NW 問1 本文・図表・設問（公式PDF 8ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-plan5-qb8/nw-2022h-pm1-q1-answer-1.webp"
    ],
    "answerImageAltTexts": [
      "nw-2022h-pm1-q1 IPA公式解答例 1（解答表・図）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt80000009sgk-att/2022r04h_nw_pm1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt80000009sgk-att/2022r04h_nw_pm1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18"
  },
  {
    "id": "nw-2022h-pm1-q2",
    "exam": "nw",
    "year": 2022,
    "season": "spring",
    "session": "pm1",
    "qNumber": 2,
    "type": "descriptive",
    "category": "午後記述",
    "topicTags": [
      "VRF",
      "IPsec",
      "セキュアゲートウェイ"
    ],
    "difficulty": 4,
    "question": "問2　セキュアゲートウェイサービスの導入に関する次の記述を読んで，設問1〜3に答えよ。",
    "answer": "設問                解答例・解答の要点                 備考\n設問１(1)  a.b.c.d\n       (2)  a ルーティング\n       (3)  b 本社のL3SW\n             c 静的経路制御\n             d 静的経路制御\n       (4)     VRF 識別子     65000:2\n      宛先ネットワーク  0.0.0.0/0\n       (5) ISP が割り当てる営業所のIPsec ルータのIP アドレスが動的だから\n       (6) 172.17.1.0/24 又は 営業所のLAN\n設問２(1)  e 暗号\n             f  IP\n             g   Child\n             h 鍵長\n       (2) ① ・IKE SA\n      ②  ・Child SA\n設問３(1) N 社専用のIP アドレスであること\n       (2) Q 社SGW サービスの経由によって発生する遅延",
    "modelAnswer": "IPA公式解答例\n\n```text\n設問                解答例・解答の要点                 備考\n設問１(1)  a.b.c.d\n       (2)  a ルーティング\n       (3)  b 本社のL3SW\n             c 静的経路制御\n             d 静的経路制御\n       (4)     VRF 識別子     65000:2\n      宛先ネットワーク  0.0.0.0/0\n       (5) ISP が割り当てる営業所のIPsec ルータのIP アドレスが動的だから\n       (6) 172.17.1.0/24 又は 営業所のLAN\n設問２(1)  e 暗号\n             f  IP\n             g   Child\n             h 鍵長\n       (2) ① ・IKE SA\n      ②  ・Child SA\n設問３(1) N 社専用のIP アドレスであること\n       (2) Q 社SGW サービスの経由によって発生する遅延\n```",
    "explanation": "**設問1　どの経路表に入口を書くか**\nVRFは、同じ機器の中でネットワークごとに別の経路表を持つ方法です。出口が分からない宛先のための既定経路も、使う経路表に入れます。0.0.0.0/0は宛先を限定しない既定経路です。相手の外向きIPが接続のたびに変わるなら、一定の番号だと決めておけません。営業所LANの住所と、外から見えるVPN機器の住所も分けます。\n\n**設問2・3　トンネルで何を守るか**\nSAは、相手との間でどの暗号や鍵を使うか決めた取り決めです。IKE SAはIPsecの制御情報を、Child SAは実際のデータを守ります。クラウド側が接続元を制限するなら、自社専用の外向きIPを許可に使います。途中にゲートウェイを加えると確認のために経由する場所が増えるので、遅れも測ります。\n\n公式正誤表では、冊子11ページの図2にある「P社営業支援システム」を「P社営業支援サービス」に訂正しています。\n\n出典：IPA公式問題 https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt80000009sgk-att/2022r04h_nw_pm1_qs.pdf\n公式解答例 https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt80000009sgk-att/2022r04h_nw_pm1_ans.pdf",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-plan5-qb8/2022r04h_nw_pm1-p9.webp",
      "/questions/ipa-plan5-qb8/2022r04h_nw_pm1-p10.webp",
      "/questions/ipa-plan5-qb8/2022r04h_nw_pm1-p11.webp",
      "/questions/ipa-plan5-qb8/2022r04h_nw_pm1-p12.webp",
      "/questions/ipa-plan5-qb8/2022r04h_nw_pm1-p13.webp",
      "/questions/ipa-plan5-qb8/2022r04h_nw_pm1-p14.webp",
      "/questions/ipa-plan5-qb8/2022r04h_nw_pm1-errata.webp"
    ],
    "imageAltTexts": [
      "2022年春期 NW 問2 本文・図表・設問（公式PDF 9ページ）",
      "2022年春期 NW 問2 本文・図表・設問（公式PDF 10ページ）",
      "2022年春期 NW 問2 本文・図表・設問（公式PDF 11ページ）",
      "2022年春期 NW 問2 本文・図表・設問（公式PDF 12ページ）",
      "2022年春期 NW 問2 本文・図表・設問（公式PDF 13ページ）",
      "2022年春期 NW 問2 本文・図表・設問（公式PDF 14ページ）",
      "IPA公式正誤表：問2 図2のP社営業支援サービスの表記訂正"
    ],
    "answerImageUrls": [
      "/questions/ipa-plan5-qb8/nw-2022h-pm1-q2-answer-1.webp"
    ],
    "answerImageAltTexts": [
      "nw-2022h-pm1-q2 IPA公式解答例 1（解答表・図）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt80000009sgk-att/2022r04h_nw_pm1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt80000009sgk-att/2022r04h_nw_pm1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18"
  },
  {
    "id": "nw-2022h-pm1-q3",
    "exam": "nw",
    "year": 2022,
    "season": "spring",
    "session": "pm1",
    "qNumber": 3,
    "type": "descriptive",
    "category": "午後記述",
    "topicTags": [
      "Kerberos",
      "DNS",
      "シングルサインオン"
    ],
    "difficulty": 4,
    "question": "問3　シングルサインオンの導入に関する次の記述を読んで，設問1〜3に答えよ。",
    "answer": "設問                解答例・解答の要点                 備考\n設問１(1) 業務サーバと営業支援サーバのFQDN を，プロキシ例外リストに登録する。\n       (2) ① ・社内DNS サーバのIP アドレス\n      ② ・デフォルトゲートウェイのIP アドレス\n       (3) ア 外部DNS サーバ\n      ウ 公開Web サーバ\n      エ プロキシサーバ\n      オ  any\n      カ 社内DNS サーバ\n       (4) イ  UDP/53\n設問２(1) ST を取り出せないから\n       (2) ①，②，⑤，⑥\n       (3) PC とサーバ間で時刻同期を行う。\n設問３(1) ケルベロス認証を行うサーバのFQDN\n       (2) 720\n       (3) ホスト名がDS に対して，add1 のA レコードを二つ，add2 のA レコードを一\n      つ記述する。",
    "modelAnswer": "IPA公式解答例\n\n```text\n設問                解答例・解答の要点                 備考\n設問１(1) 業務サーバと営業支援サーバのFQDN を，プロキシ例外リストに登録する。\n       (2) ① ・社内DNS サーバのIP アドレス\n      ② ・デフォルトゲートウェイのIP アドレス\n       (3) ア 外部DNS サーバ\n      ウ 公開Web サーバ\n      エ プロキシサーバ\n      オ  any\n      カ 社内DNS サーバ\n       (4) イ  UDP/53\n設問２(1) ST を取り出せないから\n       (2) ①，②，⑤，⑥\n       (3) PC とサーバ間で時刻同期を行う。\n設問３(1) ケルベロス認証を行うサーバのFQDN\n       (2) 720\n       (3) ホスト名がDS に対して，add1 のA レコードを二つ，add2 のA レコードを一\n      つ記述する。\n```",
    "explanation": "**設問1・2　社内の宛先と一度の認証**\nシングルサインオンは、一度の本人確認で複数のサービスを利用する仕組みです。社内サーバへ直接行くには、その完全な名前を中継の例外に登録します。Kerberosでは、サービス用のチケットを提示して利用します。チケットには有効な時間があるため、PCとサーバの時計を合わせます。\n\n**設問3　どのサーバを選ぶか**\nSRVレコードは、サービスを提供するサーバの名前と接続口を示します。名前に対応するIPはAレコードで調べます。TTLの43,200秒は、60で割ると720分です。同じ優先度では、重み2と1を使って2対1の割合で選びます。1つの名前に応答を順番に返す方式で同じ比にする設問では、add1を2つ、add2を1つ割り当てます。\n\n出典：IPA公式問題 https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt80000009sgk-att/2022r04h_nw_pm1_qs.pdf\n公式解答例 https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt80000009sgk-att/2022r04h_nw_pm1_ans.pdf",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-plan5-qb8/2022r04h_nw_pm1-p15.webp",
      "/questions/ipa-plan5-qb8/2022r04h_nw_pm1-p16.webp",
      "/questions/ipa-plan5-qb8/2022r04h_nw_pm1-p17.webp",
      "/questions/ipa-plan5-qb8/2022r04h_nw_pm1-p18.webp",
      "/questions/ipa-plan5-qb8/2022r04h_nw_pm1-p19.webp",
      "/questions/ipa-plan5-qb8/2022r04h_nw_pm1-p20.webp"
    ],
    "imageAltTexts": [
      "2022年春期 NW 問3 本文・図表・設問（公式PDF 15ページ）",
      "2022年春期 NW 問3 本文・図表・設問（公式PDF 16ページ）",
      "2022年春期 NW 問3 本文・図表・設問（公式PDF 17ページ）",
      "2022年春期 NW 問3 本文・図表・設問（公式PDF 18ページ）",
      "2022年春期 NW 問3 本文・図表・設問（公式PDF 19ページ）",
      "2022年春期 NW 問3 本文・図表・設問（公式PDF 20ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-plan5-qb8/nw-2022h-pm1-q3-answer-1.webp"
    ],
    "answerImageAltTexts": [
      "nw-2022h-pm1-q3 IPA公式解答例 1（解答表・図）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt80000009sgk-att/2022r04h_nw_pm1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt80000009sgk-att/2022r04h_nw_pm1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18"
  }
];
