// IPA公式冊子から転記。原典・照合記録: ../2017-autumn-am2-sources.json
import type { Question } from "@/lib/questions/types";

export const NW_QUESTIONS_2017_AUTUMN_AM2: Question[] = [
  {
    "id": "nw-2017a-am2-q1",
    "exam": "nw",
    "session": "am2",
    "year": 2017,
    "season": "autumn",
    "qNumber": 1,
    "type": "multiple-choice",
    "category": "無線通信",
    "topicTags": [
      "無線通信"
    ],
    "difficulty": 3,
    "question": "ZigBeeの特徴はどれか。",
    "choices": {
      "ア": "2.4GHz帯を使用する無線通信方式であり，一つのマスタと最大七つのスレーブから成るスター型ネットワークを構成する。",
      "イ": "5.8GHz帯を使用する近距離の無線通信方式であり，有料道路の料金所のETCなどで利用されている。",
      "ウ": "下位層にIEEE 802.15.4を使用する低消費電力の無線通信方式であり，センサネットワークやスマートメータなどへの応用が進められている。",
      "エ": "広い周波数帯にデータを拡散することによって高速な伝送を行う無線通信方式であり，近距離での映像や音楽配信に利用されている。"
    },
    "answer": "ウ",
    "explanation": "ZigBeeは、センサなどが少量の情報を送るための、省電力の無線方式です。例えば電池で動く温度計が、測った値をときどき知らせる使い方に合います。実際に電波で運ぶ部分にはIEEE 802.15.4という規格を使います。",
    "choiceExplanations": {
      "ア": "一つのマスタと最大七つのスレーブを結ぶ構成は，Bluetoothのピコネットの説明である。",
      "イ": "ETCに用いる5.8GHz帯の狭域通信はDSRCの説明であり，ZigBeeとは異なる。",
      "ウ": "低消費電力のセンサ通信などに用い，下位層にIEEE 802.15.4を採用する点がZigBeeに一致する。",
      "エ": "広い周波数帯を使う高速な近距離通信の説明であり，低消費電力のセンサ通信を主用途とするZigBeeとは異なる。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2017a-am2-q2",
    "exam": "nw",
    "session": "am2",
    "year": 2017,
    "season": "autumn",
    "qNumber": 2,
    "type": "multiple-choice",
    "category": "トラフィック理論",
    "topicTags": [
      "トラフィック理論"
    ],
    "difficulty": 3,
    "question": "180台の電話機のトラフィックを調べたところ，電話機1台当たりの呼の発生頻度（発着呼の合計）は3分に1回，平均回線保留時間は80秒であった。このときの呼量は何アーランか。",
    "choices": {
      "ア": "4",
      "イ": "12",
      "ウ": "45",
      "エ": "80"
    },
    "answer": "エ",
    "explanation": "アーランは、平均して何本分の電話回線を使っているかを表します。電話機180台が1台当たり3分に1回通話するので、全体で3分に180回です。3分＝180秒だから、180÷180＝毎秒1回です。1回で80秒使うので、平均では1×80＝80本分、つまり80アーランです。",
    "choiceExplanations": {
      "ア": "電話機全体の呼数と平均保留時間を同じ時間単位で掛け合わせる必要があり，4にはならない。",
      "イ": "180台全体では毎秒1回の呼が発生するため，保留時間80秒を掛けた値は12ではない。",
      "ウ": "保留時間を分に直すと80/60分である。毎分60回の呼に掛けると80となり，45ではない。",
      "エ": "180台×1回/180秒×80秒＝80アーランとなる。発着呼の合計が与えられているので更に2倍にはしない。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17",
    "isCalculation": true
  },
  {
    "id": "nw-2017a-am2-q3",
    "exam": "nw",
    "session": "am2",
    "year": 2017,
    "season": "autumn",
    "qNumber": 3,
    "type": "multiple-choice",
    "category": "ルーティング",
    "topicTags": [
      "ルーティング"
    ],
    "difficulty": 3,
    "question": "二つのルーティングプロトコルRIP-2とOSPFを比較したとき，OSPFだけに当てはまる特徴はどれか。",
    "choices": {
      "ア": "可変長サブネットマスクに対応している。",
      "イ": "リンク状態のデータベースを使用している。",
      "ウ": "ルーティング情報の更新にマルチキャストを用いている。",
      "エ": "ルーティング情報の更新を30秒ごとに行う。"
    },
    "answer": "イ",
    "explanation": "ルータは、別のネットワークへ通信を届ける機器です。OSPFではルータ同士がどの区間がつながっているかを伝え合い、同じ地図を持ちます。各ルータはその地図から経路を計算します。RIP-2では接続全体の地図ではなく、宛先への距離などを隣のルータと伝え合います。",
    "choiceExplanations": {
      "ア": "IPアドレスの区切りを変えられる可変長のサブネットマスクには、OSPFとRIP-2の両方が対応しています。",
      "イ": "接続された区間の状態を集めて地図にするのは、リンクステート型のOSPFです。RIP-2では宛先までの距離を伝えます。",
      "ウ": "決まったグループに一度に届けるマルチキャストは、経路情報の更新で両方が利用します。OSPFだけの特徴ではありません。",
      "エ": "30秒ごとの経路情報の更新はRIP-2の特徴です。OSPFでは接続区間の変化に応じて情報が伝わります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2017a-am2-q4",
    "exam": "nw",
    "session": "am2",
    "year": 2017,
    "season": "autumn",
    "qNumber": 4,
    "type": "multiple-choice",
    "category": "VLAN",
    "topicTags": [
      "VLAN"
    ],
    "difficulty": 2,
    "question": "IEEE 802.1Qで規定されたVLANのVID（VLAN Identifier）のビット長はどれか。",
    "choices": {
      "ア": "8",
      "イ": "10",
      "ウ": "12",
      "エ": "16"
    },
    "answer": "ウ",
    "explanation": "VLANは、一つの物理的なネットワークを複数のグループに分ける仕組みです。例えば同じスイッチでも事務用と来客用を分けられます。どのグループの通信かを知らせるため、IEEE 802.1QのタグにVIDという識別番号を入れます。この番号に割り当てられているのは12ビットです。",
    "choiceExplanations": {
      "ア": "VIDの長さは12ビットであり，8ビットでは必要な識別範囲を表せない。",
      "イ": "10ビットではなく12ビットを用いてVLANの識別子を表す。",
      "ウ": "IEEE 802.1QのVIDは12ビットのフィールドであり，これが公式正答である。",
      "エ": "16ビットはVIDだけの長さではない。VID以外の制御情報も含めた長さと区別する。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2017a-am2-q5",
    "exam": "nw",
    "session": "am2",
    "year": 2017,
    "season": "autumn",
    "qNumber": 5,
    "type": "multiple-choice",
    "category": "スパニングツリー",
    "topicTags": [
      "スパニングツリー"
    ],
    "difficulty": 3,
    "question": "スパニングツリープロトコルに関する記述のうち，適切なものはどれか。",
    "choices": {
      "ア": "OSI基本参照モデルにおけるネットワーク層のプロトコルである。",
      "イ": "ブリッジ間に複数経路がある場合，同時にフレーム転送することを可能にするプロトコルである。",
      "ウ": "ブロードキャストフレームを，ブリッジ間で転送しない利点がある。",
      "エ": "ルートブリッジの決定には，ブリッジの優先順位とMACアドレスが使用される。"
    },
    "answer": "エ",
    "explanation": "スイッチを輪になるようにつなぐと、同じフレームが繰り返し転送されることがあります。STPは、基準になる機器から枝分かれする形に転送経路を選ぶ仕組みです。基準となるルートブリッジは、各機器の優先順位とMACアドレスを含む識別番号を比べて選びます。",
    "choiceExplanations": {
      "ア": "STPが調整するのは、機器を結ぶデータリンク層の転送経路です。IPアドレスで経路を選ぶネットワーク層の方式ではありません。",
      "イ": "複数の経路を同時に使うと輪ができるので、STPは一部を転送に使わない状態にします。全部で同時に転送するための規格ではありません。",
      "ウ": "ブロードキャストは同じネットワーク内の相手へ広く送る通信です。STPの目的は繰り返し回ることを防ぐことで、その通信自体を禁止しません。",
      "エ": "優先順位とMACアドレスを含む番号を比べ、最も小さい番号のブリッジを基準に選びます。これはSTPの経路づくりの出発点です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2017a-am2-q6",
    "exam": "nw",
    "session": "am2",
    "year": 2017,
    "season": "autumn",
    "qNumber": 6,
    "type": "multiple-choice",
    "category": "DNS",
    "topicTags": [
      "DNS"
    ],
    "difficulty": 3,
    "question": "DNSゾーンデータファイルのMXレコードに関する記述のうち，適切なものはどれか。",
    "choices": {
      "ア": "先頭フィールド（NAMEフィールド）には，メールアドレスのドメイン名を記述する。",
      "イ": "プリファレンス値が大きい方が優先度は高い。",
      "ウ": "メール交換ホストをIPアドレスで指定する。",
      "エ": "メールサーバの別名を記述できる。"
    },
    "answer": "ア",
    "explanation": "MXレコードは、メールの宛先のドメインに対して、どのメールサーバへ届けるかを案内します。先頭には、例えば利用者のアドレスの「@」より後ろにあるドメイン名が入ります。届け先はメールサーバのホスト名で指定し、候補が複数なら優先の値が小さいものを先に使います。",
    "choiceExplanations": {
      "ア": "そのドメイン宛てのメール配送先を定義するため，NAMEにはメールアドレスのドメイン名を記述する。",
      "イ": "プリファレンス値は小さい方を優先する。数値の大小と優先順位が逆である。",
      "ウ": "配送先はIPアドレスではなくホスト名で指定し，そのホスト名からアドレスを解決する。",
      "エ": "配送先には正規のホスト名を指定する。CNAMEで定義した別名を配送先にする記述は適切でない。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2017a-am2-q7",
    "exam": "nw",
    "session": "am2",
    "year": 2017,
    "season": "autumn",
    "qNumber": 7,
    "type": "multiple-choice",
    "category": "ICMP",
    "topicTags": [
      "ICMP"
    ],
    "difficulty": 3,
    "question": "IPv4におけるICMPのメッセージに関する説明として，適切なものはどれか。",
    "choices": {
      "ア": "送信元が設定したソースルーティングが失敗した場合は，Echo Replyを返す。",
      "イ": "転送されてきたデータグラムを受信したルータが，そのネットワーク上の最適なルータを送信元に通知して経路の変更を要請するには，Redirectを使用する。",
      "ウ": "フラグメントの再組立て中にタイムアウトが発生した場合は，データグラムを破棄してParameter Problemを返す。",
      "エ": "ルータでメッセージを転送する際に，受信側のバッファがあふれた場合はTime Exceededを送り，送信ホストに送信を抑制することを促す。"
    },
    "answer": "イ",
    "explanation": "ICMPは、IP通信の途中で起きた状態やエラーを知らせる決まりです。例えば端末の送ったデータを、同じLANにいる別のルータへ直接送った方がよい場合があります。このとき最初に受け取ったルータが、送り手へ次からの適切な行き先を知らせるのがRedirectです。",
    "choiceExplanations": {
      "ア": "Echo ReplyはEcho Requestへの応答である。ソースルーティングの失敗を通知するメッセージではない。",
      "イ": "同じネットワーク上のより適切なルータを送信元へ知らせる動作はRedirectの用途に一致する。",
      "ウ": "フラグメント再組立ての時間切れはTime Exceededで通知し，Parameter Problemとは区別する。",
      "エ": "Time Exceededは寿命や再組立て時間の超過を知らせる。バッファあふれによる送信抑制を促す説明ではない。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2017a-am2-q8",
    "exam": "nw",
    "session": "am2",
    "year": 2017,
    "season": "autumn",
    "qNumber": 8,
    "type": "multiple-choice",
    "category": "IPv6",
    "topicTags": [
      "IPv6"
    ],
    "difficulty": 3,
    "question": "IPv6のIPアドレスに関する記述のうち，適切なものはどれか。",
    "choices": {
      "ア": "IPv4に比べてアドレスフィールドが拡張されたので，ルータでの中継処理の遅延が増加する。",
      "イ": "IPアドレスは10進数を用いる表記が推奨されている。",
      "ウ": "上位96ビットを全て1としたアドレスはIPv4射影アドレスとして使用される。",
      "エ": "ホストはルータからの情報によって自分のIPアドレスを自動設定できる。"
    },
    "answer": "エ",
    "explanation": "IPv6の端末は、接続したネットワークの情報をルータ広告から受け取れます。例えばアドレスの前半に当たるネットワーク部分をルータが知らせます。端末は残る部分を決めて、自分のIPv6アドレスを作れます。個々の端末に手でアドレスを書く方法に限られません。",
    "choiceExplanations": {
      "ア": "アドレスの長さだけで処理遅延が増えるとはいえない。IPv6の基本ヘッダの構成も考慮する必要がある。",
      "イ": "IPv6アドレスは通常，16進数のグループをコロンで区切って表記する。10進数の推奨ではない。",
      "ウ": "IPv4射影アドレスは上位96ビット全てが1という形式ではないので，このビット列の説明は誤りである。",
      "エ": "ルータ広告のプレフィックス情報などを利用するステートレスアドレス自動設定が可能である。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2017a-am2-q9",
    "exam": "nw",
    "session": "am2",
    "year": 2017,
    "season": "autumn",
    "qNumber": 9,
    "type": "multiple-choice",
    "category": "SMTP",
    "topicTags": [
      "SMTP"
    ],
    "difficulty": 3,
    "question": "SMTPに関する記述のうち，適切なものはどれか。",
    "choices": {
      "ア": "SMTPサーバは，SMTPクライアントのHELOコマンドに対して利用できる拡張機能の一覧を応答する。",
      "イ": "宛先のメールアドレスが複数ある場合は，SMTPの一つのRCPTコマンドにまとめて指定する。",
      "ウ": "差出人のメールアドレスは，SMTPのDATAコマンドに指定する。",
      "エ": "迷惑メールの防止のために，メールクライアントからの電子メール送信とメールサーバ間での電子メール転送とで，異なるポート番号を利用できる。"
    },
    "answer": "エ",
    "explanation": "SMTPは、メールを送るときの通信の決まりです。利用者がメールサーバへ投稿する通信と、サーバが別のサーバへ届ける通信では、入口の番号を分けられます。投稿の入口で利用者を認証するなど、役割に合った決まりを設けられます。",
    "choiceExplanations": {
      "ア": "拡張機能の一覧を応答するのはEHLOに対する動作であり，HELOと混同している。",
      "イ": "RCPTは宛先ごとに発行する。複数の宛先を一つのRCPTにまとめる説明は適切でない。",
      "ウ": "エンベロープの差出人はMAIL FROMで指定する。DATAは本文などのメールデータを送るためのコマンドである。",
      "エ": "利用者のメール投稿とサーバ間の配送を分け，それぞれ異なるポート番号で受け付けられる。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2017a-am2-q10",
    "exam": "nw",
    "session": "am2",
    "year": 2017,
    "season": "autumn",
    "qNumber": 10,
    "type": "multiple-choice",
    "category": "UDP",
    "topicTags": [
      "UDP"
    ],
    "difficulty": 2,
    "question": "UDPを使用するプロトコルはどれか。",
    "choices": {
      "ア": "DHCP",
      "イ": "FTP",
      "ウ": "HTTP",
      "エ": "SMTP"
    },
    "answer": "ア",
    "explanation": "UDPは、通信を始める前に接続を作らず、必要なデータを届ける方式です。DHCPでは、端末は自分のIPアドレスなどをまだ知りません。最初に同じネットワークへ一斉に接続設定を求めるやり取りにUDPを使います。この問題で比べるFTP、HTTP、SMTPの通常の通信はTCPを使います。",
    "choiceExplanations": {
      "ア": "DHCPは端末へのIP設定の配布にUDPを使用するため，この選択肢が適切である。",
      "イ": "FTPは制御用とデータ転送用の接続にTCPを使用するため，該当しない。",
      "ウ": "出題当時はHTTP/1.1・HTTP/2を前提とする。HTTP/3ではQUICを介してUDPを使用する。",
      "エ": "SMTPは信頼性のあるメール配送のためにTCPを使用するので，この設問の正答ではない。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2017a-am2-q11",
    "exam": "nw",
    "session": "am2",
    "year": 2017,
    "season": "autumn",
    "qNumber": 11,
    "type": "multiple-choice",
    "category": "フロー制御",
    "topicTags": [
      "フロー制御"
    ],
    "difficulty": 3,
    "question": "ネットワークの制御に関する記述のうち，適切なものはどれか。",
    "choices": {
      "ア": "TCPでは，ウィンドウサイズが固定で輻輳回避ができないので，輻輳が起きると，データに対してタイムアウト処理が必要になる。",
      "イ": "誤り制御方式の一つであるフォワード誤り訂正方式は，受信側で誤りを検出し，送信側にデータの再転送を要求する方式である。",
      "ウ": "ウィンドウによるフロー制御では，応答確認があったブロック数だけウィンドウをずらすことによって，複数のデータをまとめて送ることができる。",
      "エ": "データグラム方式では，両端を結ぶ仮想の通信路を確立し，以降は全てその経路を通すことによって，経路選択のオーバヘッドを小さくしている。"
    },
    "answer": "ウ",
    "explanation": "通信の送信窓は、返事を受け取っていない状態でも続けて送れる範囲です。例えば一度に3個送れるとします。そのうち最初の2個が届いたと分かれば、窓を2個分先へ進め、次の2個も送れます。毎回1個の返事を待たなくてよいので、流れを保てます。",
    "choiceExplanations": {
      "ア": "TCPには、相手が受け取れる量や回線の混雑に合わせて送る量を調整する仕組みがあります。送信窓が固定という説明は合いません。",
      "イ": "フォワード誤り訂正は、先に付けておいた追加の情報を使い、受信側で誤りを直します。送信側に送り直しを頼む方法とは別です。",
      "ウ": "確認できた分だけ窓を進めて、次のデータを受信側へ送ります。全部の確認を一つずつ待たず、ある範囲をまとめて送れます。",
      "エ": "データグラム方式では、パケットごとに宛先を見て送ります。最初に一つの仮想回線を決め、その回線だけを使う方式とは違います。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2017a-am2-q12",
    "exam": "nw",
    "session": "am2",
    "year": 2017,
    "season": "autumn",
    "qNumber": 12,
    "type": "multiple-choice",
    "category": "サブネット",
    "topicTags": [
      "サブネット"
    ],
    "difficulty": 3,
    "question": "ネットワークアドレス192.168.10.192/28のサブネットにおけるブロードキャストアドレスはどれか。",
    "choices": {
      "ア": "192.168.10.199",
      "イ": "192.168.10.207",
      "ウ": "192.168.10.223",
      "エ": "192.168.10.255"
    },
    "answer": "イ",
    "explanation": "/28は、32ビット中、先頭28ビットがネットワーク番号という意味です。残り4ビットで2⁴＝16個のアドレスがあり、末尾は192から192＋15＝207までです。ブロードキャストは、その範囲のすべての端末へ一斉に送るための値で、末尾4ビットが全部1の207になります。",
    "choiceExplanations": {
      "ア": "199は192～207の範囲の途中にあり，ホスト部が全て1になっていない。",
      "イ": "開始値192に15を加えた207が，この/28サブネットの末尾のアドレスである。",
      "ウ": "223は208から始まる次の/28サブネットの末尾であり，指定のサブネットとは異なる。",
      "エ": "255はこの/28サブネットの範囲外であり，指定されたネットワークのブロードキャストではない。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17",
    "isCalculation": true
  },
  {
    "id": "nw-2017a-am2-q13",
    "exam": "nw",
    "session": "am2",
    "year": 2017,
    "season": "autumn",
    "qNumber": 13,
    "type": "multiple-choice",
    "category": "SDN",
    "topicTags": [
      "SDN"
    ],
    "difficulty": 3,
    "question": "SDN（Software-Defined Networking）で利用されるOpenFlowプロトコルの説明として，適切なものはどれか。ここで，ネットワーク機器はOpenFlowに対応しているものとする。",
    "choices": {
      "ア": "ネットワーク機器の制御のためのプロトコルであり，ネットワーク機器のフローテーブルの情報をコントローラから提供するときに使用される。",
      "イ": "ネットワークの構成管理や性能管理のためのプロトコルであり，管理マネージャと呼ばれるプログラムがネットワーク機器のMIBを取得するときに使用される。",
      "ウ": "ネットワークのトラフィックを分析するためのプロトコルであり，フロー（IPアドレスやポート番号の組合せ）ごとの統計情報を，ネットワーク機器がコレクタと呼ばれるサーバに送信するときに使用される。",
      "エ": "レイヤ2の冗長化のためのプロトコルであり，ネットワーク機器がループを検知するときや障害時の迂回ルートを決定するときなどに，ネットワーク機器間の通信に使用される。"
    },
    "answer": "ア",
    "explanation": "SDNでは、通信をどう進めるかを決める装置と、実際にデータを中継する装置を分けます。OpenFlowは、コントローラがスイッチへ転送の規則を渡すための決まりです。スイッチはフローテーブルという規則の表を見て、受け取ったデータをどこに送るか決めます。",
    "choiceExplanations": {
      "ア": "パケットの一致条件と処理などを表すフローテーブルをコントローラが制御する説明に一致する。",
      "イ": "MIBの情報を管理側から取得するのはSNMPによる管理の説明であり，OpenFlowの説明ではない。",
      "ウ": "フロー統計をコレクタへ送るのはNetFlowやIPFIXなどの用途である。フローテーブルの制御とは区別する。",
      "エ": "レイヤ2のループ回避や障害時の経路切替えはスパニングツリー系のプロトコルの用途である。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2017a-am2-q14",
    "exam": "nw",
    "session": "am2",
    "year": 2017,
    "season": "autumn",
    "qNumber": 14,
    "type": "multiple-choice",
    "category": "FTP",
    "topicTags": [
      "FTP"
    ],
    "difficulty": 3,
    "question": "FTPによるファイル転送には，制御用とデータ転送用の二つのコネクションが用いられる。これらのコネクションに関する記述のうち，適切なものはどれか。ここで，FTPはパッシブモードで動作するものとする。",
    "choices": {
      "ア": "制御用コネクションの確立はクライアントからサーバに対して，データ転送用コネクションの確立はサーバからクライアントに対して行う。",
      "イ": "制御用コネクションの確立はサーバからクライアントに対して，データ転送用コネクションの確立はクライアントからサーバに対して行う。",
      "ウ": "どちらのコネクションの確立もクライアントからサーバに対して行う。",
      "エ": "どちらのコネクションの確立もサーバからクライアントに対して行う。"
    },
    "answer": "ウ",
    "explanation": "FTPでは、命令を伝える接続と、ファイルの内容を運ぶ接続が別です。まず利用する側のクライアントがサーバへ命令用の接続を作ります。パッシブ方式ではサーバがファイル用の受け口を用意して教えるので、ファイル用の接続もクライアントから始めます。",
    "choiceExplanations": {
      "ア": "データ接続をサーバから開始するのはアクティブモードの動作であり，設問の条件に合わない。",
      "イ": "制御接続はクライアントから開始する。データ接続の向きだけが合っていても全体として誤りである。",
      "ウ": "パッシブモードでは制御用もデータ用もクライアントからサーバへ接続を開始する。",
      "エ": "制御接続をサーバから開始することも，パッシブモードでデータ接続をサーバから開始することも誤りである。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2017a-am2-q15",
    "exam": "nw",
    "session": "am2",
    "year": 2017,
    "season": "autumn",
    "qNumber": 15,
    "type": "multiple-choice",
    "category": "音声品質",
    "topicTags": [
      "音声品質"
    ],
    "difficulty": 3,
    "question": "IP電話の音声品質を表す指標のうち，ノイズ，エコー，遅延などから算出されるものはどれか。",
    "choices": {
      "ア": "MOS値",
      "イ": "R値",
      "ウ": "ジッタ",
      "エ": "パケット損失率"
    },
    "answer": "イ",
    "explanation": "IP電話では、雑音、音が遅れること、自分の声が返るエコーなどで聞き取りにくくなります。R値はこれらの影響を組み合わせ、モデルで計算した音声品質の指標です。遅れのばらつきや、データが途中で失われる割合を一つずつ測る値とは目的が違います。",
    "choiceExplanations": {
      "ア": "MOS値は聴取者による主観的な評価の平均を表す指標であり，設問の算出指標はR値である。",
      "イ": "ノイズ，エコー，遅延などを使って算出する総合的な音声品質指標がR値である。",
      "ウ": "ジッタはパケットの到着間隔などの揺らぎであり，複数の劣化要因から算出する総合指標ではない。",
      "エ": "パケット損失率は送ったパケットのうち失われた割合であり，ノイズやエコーを含めた総合指標ではない。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2017a-am2-q16",
    "exam": "nw",
    "session": "am2",
    "year": 2017,
    "season": "autumn",
    "qNumber": 16,
    "type": "multiple-choice",
    "category": "マルウェア対策",
    "topicTags": [
      "マルウェア対策"
    ],
    "difficulty": 3,
    "question": "ウイルスの検出手法であるビヘイビア法を説明したものはどれか。",
    "choices": {
      "ア": "あらかじめ特徴的なコードをパターンとして登録したウイルス定義ファイルを用いてウイルス検査対象と比較し，同じパターンがあれば感染を検出する。",
      "イ": "ウイルスに感染していないことを保証する情報をあらかじめ検査対象に付加しておき，検査時に不整合があれば感染を検出する。",
      "ウ": "ウイルスの感染が疑わしい検査対象を，安全な場所に保管されている原本と比べ，異なっていれば感染を検出する。",
      "エ": "ウイルスの感染や発病によって生じるデータの読込みと書込み動作や通信などを監視して，感染を検出する。"
    },
    "answer": "エ",
    "explanation": "ビヘイビアは「動き方」という意味です。ビヘイビア法では、実行中のプログラムがどのファイルを変更し、どんな通信をするかを観察します。動き方が普段の範囲から外れれば、既知のウイルスの名前や印がなくても、不審なものとして調べられます。",
    "choiceExplanations": {
      "ア": "既知の特徴的なコードとの一致を見るパターンマッチング法の説明であり，振る舞いの監視ではない。",
      "イ": "事前に付けた検証情報との整合性を調べる方法であり，実行中の振る舞いを監視する方法とは異なる。",
      "ウ": "保管してある正常な原本との比較による検出であり，動作や通信の監視ではない。",
      "エ": "読書きや通信などの行動を監視し，感染に伴う不審な振る舞いを見つける方法である。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2017a-am2-q17",
    "exam": "nw",
    "session": "am2",
    "year": 2017,
    "season": "autumn",
    "qNumber": 17,
    "type": "multiple-choice",
    "category": "攻撃の観測",
    "topicTags": [
      "攻撃の観測"
    ],
    "difficulty": 4,
    "question": "未使用のIPアドレス空間であるダークネットに到達する通信の観測において，送信元IPアドレスがA，送信元ポート番号が80/tcpのSYN/ACKパケットを受信した場合に想定できる攻撃はどれか。",
    "choices": {
      "ア": "IPアドレスAを攻撃先とするサービス妨害攻撃",
      "イ": "IPアドレスAを攻撃先とするパスワードリスト攻撃",
      "ウ": "IPアドレスAを攻撃元とするサービス妨害攻撃",
      "エ": "IPアドレスAを攻撃元とするパスワードリスト攻撃"
    },
    "answer": "ア",
    "explanation": "ダークネットは、実際には使われていないIPアドレスの範囲です。SYN/ACKは、TCPの接続要求に対する返事です。未使用のアドレスから正規の接続要求は出ていないのに、Aからの返事が見えています。そこでAは要求を受けて応答した側で、サービス妨害攻撃の対象と考えられます。",
    "choiceExplanations": {
      "ア": "Aから見えたSYN/ACKは、接続要求への返事です。Aが接続要求を受けた側と考えると、サービス妨害の対象と判断できます。",
      "イ": "パスワードの照合は接続を作った後に行う処理です。観測された接続開始の返事だけでは、ログインの試行とは判断できません。",
      "ウ": "SYN/ACKは接続を始める要求そのものではなく、要求に対する返事です。観測されたAを要求を送り始めた側とはしません。",
      "エ": "観測したのはAが返した接続開始時の応答です。Aが他のサーバへログインを繰り返したことを示す記録ではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2017a-am2-q18",
    "exam": "nw",
    "session": "am2",
    "year": 2017,
    "season": "autumn",
    "qNumber": 18,
    "type": "multiple-choice",
    "category": "デジタルフォレンジックス",
    "topicTags": [
      "デジタルフォレンジックス"
    ],
    "difficulty": 2,
    "question": "ディジタルフォレンジックスに該当するものはどれか。",
    "choices": {
      "ア": "画像や音楽などのディジタルコンテンツに著作権者などの情報を埋め込む。",
      "イ": "コンピュータやネットワークのセキュリティ上の弱点を発見するテスト手法の一つであり，システムを実際に攻撃して侵入を試みる。",
      "ウ": "ネットワークの管理者や利用者などから，巧みな話術や盗み聞き，盗み見などの手段によって，パスワードなどのセキュリティ上重要な情報を入手する。",
      "エ": "犯罪に関する証拠となり得るデータを保全し，その後の訴訟などに備える。"
    },
    "answer": "エ",
    "explanation": "ディジタルフォレンジックスは、事故や犯罪について後から説明できるよう、電子的な証拠を確保して調べることです。例えばパソコンを調べる前に、元のデータが変わらない方法で複製を取り、誰がいつ取得したかを残します。その後の調査や裁判で、記録の由来を示せます。",
    "choiceExplanations": {
      "ア": "コンテンツに権利者などの情報を埋め込むのは電子透かしであり，証拠保全の説明ではない。",
      "イ": "実際に侵入を試みて弱点を調べるのはペネトレーションテストの説明である。",
      "ウ": "人の心理や行動を利用して情報を入手するソーシャルエンジニアリングの説明である。",
      "エ": "証拠となる電子データを保全して後の調査や訴訟に備える点がフォレンジックスに当たる。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2017a-am2-q19",
    "exam": "nw",
    "session": "am2",
    "year": 2017,
    "season": "autumn",
    "qNumber": 19,
    "type": "multiple-choice",
    "category": "DNSSEC",
    "topicTags": [
      "DNSSEC"
    ],
    "difficulty": 3,
    "question": "DNSSECの機能はどれか。",
    "choices": {
      "ア": "DNSキャッシュサーバの設定によって再帰的な問合せを受け付ける送信元の範囲が最大になるようにする。",
      "イ": "DNSサーバから受け取るリソースレコードに対するディジタル署名を利用して，リソースレコードの送信者の正当性とデータの完全性を検証する。",
      "ウ": "ISPなどのセカンダリDNSサーバを利用してDNSコンテンツサーバを二重化することによって，名前解決の可用性を高める。",
      "エ": "共通鍵暗号技術とハッシュ関数を利用したセキュアな方法によって，DNS更新要求が許可されているエンドポイントを特定して認証する。"
    },
    "answer": "イ",
    "explanation": "DNSは、名前から通信先の住所などを調べる仕組みです。DNSSECでは、登録されたデータに電子署名を付けます。受け取った側は署名を確かめ、信頼する管理元の情報か、途中で書き換わっていないかを判断できます。回答を秘密にする暗号化とは別です。",
    "choiceExplanations": {
      "ア": "再帰問合せの受付範囲はアクセス制御の設定であり，DNSSECの署名検証とは関係しない。",
      "イ": "リソースレコードの署名によってデータの真正性と完全性を検証する点がDNSSECの機能に一致する。",
      "ウ": "セカンダリDNSによる冗長化は可用性の対策であり，応答データの署名を検証するDNSSECとは別である。",
      "エ": "共通鍵とハッシュによる更新要求の認証はTSIGなどの用途であり，DNSSECの公開鍵署名による検証とは異なる。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2017a-am2-q20",
    "exam": "nw",
    "session": "am2",
    "year": 2017,
    "season": "autumn",
    "qNumber": 20,
    "type": "multiple-choice",
    "category": "ネットワーク分離",
    "topicTags": [
      "ネットワーク分離"
    ],
    "difficulty": 3,
    "question": "内部ネットワーク上のPCからインターネット上のWebサイトを参照するときは，DMZ上のVDI（Virtual Desktop Infrastructure）サーバにログインし，VDIサーバ上のWebブラウザを必ず利用するシステムを導入する。インターネット上のWebサイトから内部ネットワーク上のPCへのマルウェアの侵入，及びPCからインターネット上のWebサイトへのデータ流出を防止するのに効果がある条件はどれか。",
    "choices": {
      "ア": "PCとVDIサーバ間は，VDIの画面転送プロトコル及びファイル転送を利用する。",
      "イ": "PCとVDIサーバ間は，VDIの画面転送プロトコルだけを利用する。",
      "ウ": "VDIサーバが，プロキシサーバとしてHTTP通信を中継する。",
      "エ": "VDIサーバが，プロキシサーバとしてVDIの画面転送プロトコルだけを中継する。"
    },
    "answer": "イ",
    "explanation": "VDIは、PCの代わりに離れたサーバ上で作業する仕組みです。この問題では外のWebサイトに接続するブラウザを、社内と外部を分けるDMZで動かします。社内PCとの間を画面と操作のやり取りに絞れば、ファイルが直接社内に入ったり外へ出たりする経路を減らせます。",
    "choiceExplanations": {
      "ア": "ファイル転送も許可すると，マルウェアや内部データが移動する経路が残るため，条件として不十分である。",
      "イ": "PCとVDIサーバ間を画面転送だけに絞ることで，ファイルの直接的な受渡しを制限できる。",
      "ウ": "HTTPを単に中継するだけでは，内部PCを外部Webコンテンツから分離する条件にならない。",
      "エ": "VDIサーバ上のブラウザを使う設問であり，プロキシとして画面転送だけを中継する構成は条件と一致しない。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2017a-am2-q21",
    "exam": "nw",
    "session": "am2",
    "year": 2017,
    "season": "autumn",
    "qNumber": 21,
    "type": "multiple-choice",
    "category": "DNS攻撃対策",
    "topicTags": [
      "DNS攻撃対策"
    ],
    "difficulty": 3,
    "question": "DNSの再帰的な問合せを使ったサービス不能攻撃（DNS amp攻撃）の踏み台にされることを防止する対策はどれか。",
    "choices": {
      "ア": "DNSサーバをキャッシュサーバとコンテンツサーバに分離し，インターネット側からキャッシュサーバに問合せできないようにする。",
      "イ": "問合せがあったドメインに関する情報をWhoisデータベースで確認してからキャッシュサーバに登録する。",
      "ウ": "一つのDNSレコードに複数のサーバのIPアドレスを割り当て，サーバへのアクセスを振り分けて分散させるように設定する。",
      "エ": "他のDNSサーバから送られてくるIPアドレスとホスト名の対応情報の信頼性を，ディジタル署名で確認するように設定する。"
    },
    "answer": "ア",
    "explanation": "DNSには、自分が管理する名前を回答する役割と、利用者の代わりに他のDNSへも問い合わせて答えを探す役割があります。後者の再帰問い合わせは、誰からでも受け付けると悪用されるおそれがあります。二つの役割を分け、外部からは再帰問い合わせを受け付けない設定にします。",
    "choiceExplanations": {
      "ア": "外部へ公開する名前の回答と、利用者向けの再帰問い合わせを分けます。再帰問い合わせを内部の利用者などに限定する対策です。",
      "イ": "Whoisはドメインの登録情報などを調べる仕組みです。名前の登録情報を調べても、外部の利用者からの再帰問い合わせは止まりません。",
      "ウ": "複数のIPアドレスを案内して負荷を分けるのは分散の対策です。利用者が再帰問い合わせを使える範囲は変わりません。",
      "エ": "DNSの回答が改変されていないかを署名で確かめるのはDNSSECです。再帰問い合わせを外部から受け付けるかは別の設定です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2017a-am2-q22",
    "exam": "nw",
    "session": "am2",
    "year": 2017,
    "season": "autumn",
    "qNumber": 22,
    "type": "multiple-choice",
    "category": "メモリ",
    "topicTags": [
      "メモリ"
    ],
    "difficulty": 2,
    "question": "MLC（Multi-Level Cell）フラッシュメモリの特徴として，適切なものはどれか。",
    "choices": {
      "ア": "コンデンサに蓄えた電荷を用いて，データを記憶する。",
      "イ": "電気抵抗の値を用いて，データを記憶する。",
      "ウ": "一つのメモリセルに2ビット以上のデータを記憶する。",
      "エ": "フリップフロップを利用して，データを記憶する。"
    },
    "answer": "ウ",
    "explanation": "フラッシュメモリのセルは、情報を記録する小さな区画です。1セルに0か1の二つの状態しかなければ、1ビット入ります。MLCでは区別する状態を増やし、例えば四つの状態に00、01、10、11を割り当てます。こうすると、1セルに複数ビットを記録できます。",
    "choiceExplanations": {
      "ア": "コンデンサの電荷を用いて記憶するのはDRAMの説明であり，MLCの特徴を表していない。",
      "イ": "電気抵抗の状態を使う抵抗変化型メモリの説明であり，MLCフラッシュの特徴ではない。",
      "ウ": "一つのセルに複数ビットを保持することがMulti-Level Cellの特徴である。",
      "エ": "フリップフロップで記憶するのはSRAMの説明であり，フラッシュメモリのMLCとは異なる。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2017a-am2-q23",
    "exam": "nw",
    "session": "am2",
    "year": 2017,
    "season": "autumn",
    "qNumber": 23,
    "type": "multiple-choice",
    "category": "待ち行列",
    "topicTags": [
      "待ち行列"
    ],
    "difficulty": 4,
    "question": "複数台のPCで1台のプリンタを共有するシステムがある。このプリンタに対する平均印刷要求回数が毎分1回のとき，このプリンタの平均印刷時間（印刷を要求してから終了するまでの時間）は何秒か。ここで，プリンタは，平均が15秒の指数分布に従う時間で印刷要求を処理するものとし，プリンタに対する印刷要求はポアソン分布に従うものとする。",
    "choices": {
      "ア": "15",
      "イ": "18",
      "ウ": "20",
      "エ": "30"
    },
    "answer": "ウ",
    "explanation": "1分に平均1回の印刷要求があり、1回の印刷に平均15秒かかります。1分のうち平均15秒使うので、プリンタが使用中の割合は15÷60＝0.25です。1台の待ち行列の式では、待ち時間込みの平均は処理時間÷(1−利用率)です。15÷(1−0.25)＝20秒になります。",
    "choiceExplanations": {
      "ア": "15秒は印刷処理そのものの平均である。設問は要求から完了までなので待ち時間を含める。",
      "イ": "平均応答時間は15÷(1−0.25)で求めるため18秒ではない。利用率を単純に足す計算はできない。",
      "ウ": "到着率1/60回/秒，平均処理時間15秒から，平均応答時間は15/(1−15/60)＝20秒となる。",
      "エ": "30秒になるのはこの計算で利用率が0.5のときである。与えられた条件での利用率は0.25である。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17",
    "isCalculation": true
  },
  {
    "id": "nw-2017a-am2-q24",
    "exam": "nw",
    "session": "am2",
    "year": 2017,
    "season": "autumn",
    "qNumber": 24,
    "type": "multiple-choice",
    "category": "使用性",
    "topicTags": [
      "使用性"
    ],
    "difficulty": 2,
    "question": "ソフトウェアの使用性を向上させる施策として，適切なものはどれか。",
    "choices": {
      "ア": "オンラインヘルプを充実させ，利用方法を理解しやすくする。",
      "イ": "外部インタフェースを見直し，連携できる他システムを増やす。",
      "ウ": "機能を追加し，業務においてシステムが利用できる範囲を拡大する。",
      "エ": "ファイルの複製を分散して配置し，障害によるシステム停止のリスクを減らす。"
    },
    "answer": "ア",
    "explanation": "ソフトウェアの使用性は、使う人がやり方を理解し、迷わず操作できる度合いです。例えば申込み画面で何を入力するか分からないとき、オンラインヘルプから手順を確認できれば、初めての人でも使いやすくなります。機能の数を増やしたり停止を防いだりする話とは区別します。",
    "choiceExplanations": {
      "ア": "利用方法を理解しやすくする支援は，利用者がソフトウェアを使いやすくする施策に当たる。",
      "イ": "他システムと接続できる範囲を広げる施策であり，利用方法の理解しやすさを直接改善するものではない。",
      "ウ": "提供する機能の範囲を広げる施策であり，機能を増やしただけで使用性が向上するとは限らない。",
      "エ": "障害による停止を抑える施策は信頼性や可用性に関わり，使用性の改善とは異なる。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  },
  {
    "id": "nw-2017a-am2-q25",
    "exam": "nw",
    "session": "am2",
    "year": 2017,
    "season": "autumn",
    "qNumber": 25,
    "type": "multiple-choice",
    "category": "アジャイル開発",
    "topicTags": [
      "アジャイル開発"
    ],
    "difficulty": 2,
    "question": "XP（eXtreme Programming）のプラクティスの一つであるものはどれか。",
    "choices": {
      "ア": "構造化プログラミング",
      "イ": "コンポーネント指向プログラミング",
      "ウ": "ビジュアルプログラミング",
      "エ": "ペアプログラミング"
    },
    "answer": "エ",
    "explanation": "XPは、短い間隔で作って確認しながら、ソフトの品質を保つ開発方法です。ペアプログラミングでは、二人で同じコードを見ます。一人が書き、もう一人が改善点を考え、役割を交代することで、問題や分かりにくさに早く気付けます。",
    "choiceExplanations": {
      "ア": "処理を順次・分岐・繰返しで整理する書き方です。二人が協力して書き、点検するXPの実践そのものではありません。",
      "イ": "既存の部品などを組み合わせてソフトを作る考え方です。二人が同じ作業を進める実践を特に表していません。",
      "ウ": "図や画面上の操作でプログラムを組む方式です。どのような表示で書くかより、XPは開発中の取組を定めています。",
      "エ": "一人が書く間にもう一人が検討し、役割を交代して進めます。知識を共有し、問題を早く見つけるXPの実践です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000fqpm-att/2017h29a_nw_am2_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-17"
  }
];
