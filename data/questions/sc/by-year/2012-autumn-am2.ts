import type { Question } from "@/lib/questions/types";

export const SC_QUESTIONS_2012_AUTUMN_AM2: Question[] = [
  {
    "id": "sc-2012a-am2-q1",
    "exam": "sc",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 1,
    "type": "multiple-choice",
    "category": "認証技術",
    "topicTags": [
      "CRL",
      "公開鍵証明書"
    ],
    "difficulty": 3,
    "question": "特定のCAが発行したCRL（Certificate Revocation List）に関する記述のうち、適切なものはどれか。",
    "choices": {
      "ア": "CRL には、失効された公開鍵証明書に対応する秘密鍵が登録される。",
      "イ": "CRL には、有効期限内の公開鍵証明書のうち破棄されている公開鍵証明書と破棄された日時の対応が提示される。",
      "ウ": "CRL は、鍵の漏えい、破棄申請の状況をリアルタイムに反映するプロトコルである。",
      "エ": "有効期限切れで無効になった公開鍵証明書は、所有者が新たな公開鍵証明書を取得するまでの間、CRL に登録される。"
    },
    "answer": "イ",
    "explanation": "認証局（CA）が発行するCRLには、有効期限の到来前に失効させた証明書のシリアル番号と失効日時などが載ります。利用者は受け取った証明書の番号と照合し、まだ使えるかを確認します。",
    "choiceExplanations": {
      "ア": "CRLが識別するのは失効証明書です。証明書に対応する秘密鍵はCRLで配布しません。",
      "イ": "有効期限内に失効した証明書を識別できる情報と、その失効日時が記録されます。",
      "ウ": "CRLは認証局が発行・更新するリストです。失効の申請状況をリアルタイムに伝えるプロトコルではありません。",
      "エ": "期限切れは証明書に書かれた有効期間を見れば判定できます。単に期限が切れたことを理由に登録する必要はありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成24年度秋期 情報セキュリティスペシャリスト試験 午前II 問1（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2012a-am2-q2",
    "exam": "sc",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 2,
    "type": "multiple-choice",
    "category": "認証技術",
    "topicTags": [
      "EAP-TLS",
      "IEEE 802.1X"
    ],
    "difficulty": 3,
    "question": "IEEE 802.1X で使われる EAP-TLS によって実現される認証はどれか。",
    "choices": {
      "ア": "CHAP を用いたチャレンジレスポンスによる利用者認証",
      "イ": "あらかじめ登録した共通鍵によるサーバ認証と，時刻同期のワンタイムパスワードによる利用者認証",
      "ウ": "ディジタル証明書による認証サーバとクライアントの相互認証",
      "エ": "利用者 ID とパスワードによる利用者認証"
    },
    "answer": "ウ",
    "explanation": "EAP-TLSはIEEE 802.1Xで使える認証方式の一つです。TLSのやり取りでクライアントと認証サーバが互いの証明書を検証し、双方を認証します。",
    "choiceExplanations": {
      "ア": "CHAPでは共有する秘密に基づくチャレンジレスポンスを使います。双方の証明書を確認するEAP-TLSとは異なります。",
      "イ": "事前共有鍵と時刻同期型パスワードは、この設問のEAP-TLSで使う証明書に当たりません。",
      "ウ": "両者が相手の証明書を検証して相互認証するので、偽の認証サーバへの接続も防ぐ助けになります。",
      "エ": "IDとパスワードの提示による認証だけでは、EAP-TLSの証明書による相互認証を説明できません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成24年度秋期 情報セキュリティスペシャリスト試験 午前II 問2（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2012a-am2-q3",
    "exam": "sc",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 3,
    "type": "multiple-choice",
    "category": "情報セキュリティ",
    "topicTags": [
      "SEOポイズニング",
      "検索結果"
    ],
    "difficulty": 3,
    "question": "SEO（Search Engine Optimization）　ポイズニングの説明はどれか。",
    "choices": {
      "ア": "Web 検索サイトの順位付けアルゴリズムを悪用して、キーワードで検索した結果の上位に、悪意のあるサイトを意図的に表示させる。",
      "イ": "ウイルス検索エンジンのセキュリティ上の脆弱性を悪用して、システム権限で不正な処理を実行させる。",
      "ウ": "車などで移動しながら、無線 LAN のアクセスポイントを探し出して、ネットワークに不正侵入する。",
      "エ": "ネットワークを流れるパケットから、不正侵入のパターンに合致するものを検出して、管理者への通知や、検出した内容の記録を行う。"
    },
    "answer": "ア",
    "explanation": "SEOポイズニングでは、検索結果の上位を信頼しやすい利用者を狙い、悪意のあるページを目に入りやすい位置に表示させます。検索順位の悪用がこの手口を区別する特徴です。",
    "choiceExplanations": {
      "ア": "検索サイトで悪意のあるページを上位に表示させ、検索結果を入口として利用者を誘導します。",
      "イ": "ウイルス検索エンジンの脆弱性を悪用する説明です。Web検索の順位付けは関係しません。",
      "ウ": "無線LANのアクセスポイントを移動しながら探す活動で、検索結果を利用した誘導ではありません。",
      "エ": "通過するパケットから侵入のパターンを検知して通知する、侵入検知システムの説明です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成24年度秋期 情報セキュリティスペシャリスト試験 午前II 問3（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2012a-am2-q4",
    "exam": "sc",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 4,
    "type": "multiple-choice",
    "category": "セキュリティ管理",
    "topicTags": [
      "クラウドサービス",
      "JIS Q 27002"
    ],
    "difficulty": 3,
    "question": "2011年に経済産業省が公表した“クラウドサービス利用のための情報セキュリティマネジメントガイドライン”が策定された目的について述べたものはどれか。",
    "choices": {
      "ア": "JIS Q 27002 の管理策を拡張し、クラウドサービス利用者が情報セキュリティ対策を円滑に行えるようにする。",
      "イ": "クラウドサービス提供事業者に対して情報セキュリティ監査を実施する方法を利用者に提示する。",
      "ウ": "クラウドサービスの利用がもたらすセキュリティリスクをサービス提供事業者の視点で提示する。",
      "エ": "セキュリティリスクの懸念の少ないクラウドサービス提供事業者を利用者が選択できるような格付け基準を提供する。"
    },
    "answer": "ア",
    "explanation": "出題された2011年版のガイドラインは、一般的な情報セキュリティ管理策をクラウド利用の文脈で具体化したものです。利用者が責任分担を確かめ、必要な管理策を選びやすくします。",
    "choiceExplanations": {
      "ア": "JIS Q 27002の管理策を土台に、利用者がクラウド特有の条件を踏まえてセキュリティを管理できるようにします。",
      "イ": "提供事業者の監査手続だけが目的ではありません。契約や利用時の管理を含む幅広い管理策を扱います。",
      "ウ": "このガイドラインの主たる視点はクラウドサービス利用者です。提供事業者側だけのリスク整理ではありません。",
      "エ": "管理策を具体化するガイドで、事業者の安全性を点数や等級で認定する基準ではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成24年度秋期 情報セキュリティスペシャリスト試験 午前II 問4（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2012a-am2-q5",
    "exam": "sc",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 5,
    "type": "multiple-choice",
    "category": "ネットワークセキュリティ",
    "topicTags": [
      "OP25B",
      "SMTP"
    ],
    "difficulty": 3,
    "question": "スパムメールの対策として，宛先ポート番号25番の通信に対してISPが実施するOP25Bの説明はどれか。",
    "choices": {
      "ア": "ISP 管理外のネットワークからの通信のうち，スパムメールのシグネチャに該当するものを遮断する。",
      "イ": "動的 IP アドレスを割り当てたネットワークから ISP 管理外のネットワークへの直接の通信を遮断する。",
      "ウ": "メール送信元のメールサーバについて DNS の逆引きができない場合，そのメールサーバからの通信を遮断する。",
      "エ": "メール不正中継の脆弱性をもつメールサーバからの通信を遮断する。"
    },
    "answer": "イ",
    "explanation": "OP25Bは、ISPの利用者回線から管理外のメールサーバに宛先ポート25で直接送る通信を制限します。利用者に認証付きの送信用サーバなどを使わせることで、直接の迷惑メール送信を抑えます。",
    "choiceExplanations": {
      "ア": "本文のシグネチャを検査して遮断する説明です。OP25Bは通信の宛先ポートや経路に基づく制限です。",
      "イ": "動的IPアドレスを割り当てた回線から外部へのポート25の直接通信を止める説明です。",
      "ウ": "送信元のDNS逆引きで判定する別の迷惑メール対策です。OP25Bは逆引き結果を判定条件にしません。",
      "エ": "不正中継サーバを特定して止める説明です。OP25Bでは個々のメールサーバの脆弱性を調べません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成24年度秋期 情報セキュリティスペシャリスト試験 午前II 問5（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2012a-am2-q6",
    "exam": "sc",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 6,
    "type": "multiple-choice",
    "category": "ネットワークセキュリティ",
    "topicTags": [
      "ファイアウォール",
      "ステートフル検査"
    ],
    "difficulty": 3,
    "question": "ファイアウォールにおけるダイナミックパケットフィルタリングの特徴はどれか。",
    "choices": {
      "ア": "IPアドレスの変換が行われるので、ファイアウォール内部のネットワーク構成を外部から隠蔽できる。",
      "イ": "暗号化されたパケットのデータ部を復号して、許可された通信かどうかを判断できる。",
      "ウ": "戻りのパケットに関しては、過去に通過したリクエストパケットに対応したものだけを通過させることができる。",
      "エ": "パケットのデータ部をチェックして、アプリケーション層での不正なアクセスを防止できる。"
    },
    "answer": "ウ",
    "explanation": "ダイナミックパケットフィルタリングは、通過した通信の状態を記録し、応答がその通信に対応するかを確認します。外部からの新規接続と、許可済みの通信への応答を区別できます。",
    "choiceExplanations": {
      "ア": "IPアドレスを変換するNATの説明です。今回問われているのは、戻りパケットが通過済みの要求に対応するかの判断です。",
      "イ": "暗号化された内容を検査するには別途復号の仕組みが必要です。通信状態の記録自体は復号を行いません。",
      "ウ": "通過した要求の状態を持っているため、対応する応答だけを通すルールを適用できます。",
      "エ": "アプリケーションの内容や挙動を検査する方式の説明です。状態に基づくパケットの許可とは判定対象が違います。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成24年度秋期 情報セキュリティスペシャリスト試験 午前II 問6（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2012a-am2-q7",
    "exam": "sc",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 7,
    "type": "multiple-choice",
    "category": "インシデント対応",
    "topicTags": [
      "マルウェア",
      "ポリモーフィック型"
    ],
    "difficulty": 3,
    "question": "ポリモーフィック型ウイルスの説明として、適切なものはどれか。",
    "choices": {
      "ア": "インターネットを介して、攻撃者が PC を遠隔操作する。",
      "イ": "感染するごとに鍵を変えてウイルスのコードを暗号化することによってウイルス自身を変化させて、同一のパターンで検知されないようにする。",
      "ウ": "複数の OS で利用できるプログラム言語でウイルスを作成することによって、複数の OS 上でウイルスが動作する。",
      "エ": "ルートキットを利用してウイルスに感染していないように見せかけることによって、ウイルスを隠蔽する。"
    },
    "answer": "イ",
    "explanation": "ポリモーフィック型は、感染して増殖するときにバイト列の見え方を変えるマルウェアです。振る舞いが同等でも、固定のバイトパターンだけで照合すると検出できないことがあります。",
    "choiceExplanations": {
      "ア": "PCの遠隔操作はバックドアなどによる機能です。増殖のたびに見た目を変える性質を表していません。",
      "イ": "感染のたびにコードの見え方が変わるため、同一のパターンだけを照合しても検出しにくくなります。",
      "ウ": "複数OSで動作できるのは移植性に関する性質です。ウイルスのパターン自体が変わるとは限りません。",
      "エ": "ルートキットによる隠蔽は、既に存在する痕跡を見えにくくするものです。増殖時のコードの変化とは別です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成24年度秋期 情報セキュリティスペシャリスト試験 午前II 問7（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2012a-am2-q8",
    "exam": "sc",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 8,
    "type": "multiple-choice",
    "category": "暗号技術",
    "topicTags": [
      "NIST",
      "FIPS 140-2"
    ],
    "difficulty": 3,
    "question": "FIPS 140-2 を説明したものはどれか。",
    "choices": {
      "ア": "暗号モジュールのセキュリティ要求事項",
      "イ": "情報セキュリティマネジメントシステムに関する認証基準",
      "ウ": "ディジタル証明書や証明書失効リストの標準仕様",
      "エ": "無線 LAN セキュリティ技術"
    },
    "answer": "ア",
    "explanation": "FIPS 140-2は暗号機能を提供するモジュールのセキュリティ要求事項を定めた米国の規格です。暗号アルゴリズムだけでなく、モジュールの役割、鍵の扱い、物理的対策なども対象です。",
    "choiceExplanations": {
      "ア": "暗号機能を実装するモジュールに求められるセキュリティ要件の規格です。",
      "イ": "組織の情報セキュリティマネジメントシステムの要求事項はISO/IEC 27001などが扱います。",
      "ウ": "証明書や失効リストの形式を定める規格にX.509があります。FIPS 140-2は暗号モジュールが対象です。",
      "エ": "無線LANのセキュリティ方式としてはIEEE 802.11iなどがあり、FIPS 140-2とは対象が異なります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成24年度秋期 情報セキュリティスペシャリスト試験 午前II 問8（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2012a-am2-q9",
    "exam": "sc",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 9,
    "type": "multiple-choice",
    "category": "セキュリティ管理",
    "topicTags": [
      "リスク対応",
      "リスク回避"
    ],
    "difficulty": 3,
    "question": "特定の情報資産の漏えいに関するリスク対応のうち、リスク回避に該当するものはどれか。",
    "choices": {
      "ア": "外部の者が侵入できないように、入退室をより厳重に管理する。",
      "イ": "情報資産を外部のデータセンタに預託する。",
      "ウ": "情報の新たな収集を禁止し、収集済みの情報を消去する。",
      "エ": "情報の重要性と対策費用を勘案し、あえて対策をとらない。"
    },
    "answer": "ウ",
    "explanation": "リスク回避は、リスクを生む活動を停止したり始めなかったりする対応です。この事例では、新しい情報を収集せず、保有している情報も消去して漏えいの対象をなくします。",
    "choiceExplanations": {
      "ア": "入退室を制限して漏えいの発生確率を下げるリスク低減です。対象の情報は残ります。",
      "イ": "保管を委託しても情報資産は残ります。預託先での漏えいリスクもあるので回避には当たりません。",
      "ウ": "既存の情報を消去し、今後の収集も止めるので、この情報が漏えいする活動自体をなくしています。",
      "エ": "対策せず残るリスクを引き受けるリスク保有です。漏えいの対象をなくす回避とは異なります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成24年度秋期 情報セキュリティスペシャリスト試験 午前II 問9（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2012a-am2-q10",
    "exam": "sc",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 10,
    "type": "multiple-choice",
    "category": "ネットワークセキュリティ",
    "topicTags": [
      "DoS",
      "ICMP"
    ],
    "difficulty": 3,
    "question": "ICMP Flood 攻撃に該当するものはどれか。",
    "choices": {
      "ア": "ping コマンドを用いて同時に発信した大量の要求パケットによって、攻撃対象のサーバに至るまでの回線を過負荷にしてアクセスを妨害する。",
      "イ": "繰り返し HTTP GET コマンドを送ることによって、攻撃対象のサーバにコンテンツ送信の負荷を掛ける。",
      "ウ": "コネクション開始要求に当たる SYN パケットを大量に送ることによって、攻撃対象のサーバに、接続要求ごとに応答を返すための過大な負荷を掛ける。",
      "エ": "大量の TCP コネクションを確立することによって、攻撃対象のサーバに接続を維持させ続けリソースを枯渇させる。"
    },
    "answer": "ア",
    "explanation": "ICMP Floodは、本来はネットワークの診断などに使うICMPの通信が大量に発生し、帯域などを圧迫する攻撃です。どのプロトコルに負荷が集中しているかで、HTTPやTCPを用いるものと区別できます。",
    "choiceExplanations": {
      "ア": "到達性の確認に使うICMP Echoが集中して帯域に負荷が掛かるので、ICMP Floodに当たります。",
      "イ": "HTTPのGET要求は、アプリケーション層の処理に負荷を掛けるHTTP Floodに相当します。",
      "ウ": "SYNはTCPの接続開始に使うフラグです。設問の記述はSYN Floodに相当します。",
      "エ": "確立済みのTCP接続を多数維持させて資源を消費させる方式です。ICMPはTCP接続を確立しません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成24年度秋期 情報セキュリティスペシャリスト試験 午前II 問10（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2012a-am2-q11",
    "exam": "sc",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 11,
    "type": "multiple-choice",
    "category": "認証技術",
    "topicTags": [
      "SAML",
      "フェデレーション"
    ],
    "difficulty": 3,
    "question": "標準化団体 OASIS が、Web サイト間で認証、属性及び認可の情報を安全に交換するために策定したフレームワークはどれか。",
    "choices": {
      "ア": "SAML",
      "イ": "SOAP",
      "ウ": "XKMS",
      "エ": "XML Signature"
    },
    "answer": "ア",
    "explanation": "SAMLは、認証や利用者属性、認可に関連する情報を表すアサーションと、そのやり取りを定めるOASISの標準です。あるサイトが確認した利用者情報を、別のサービスが信頼関係に基づいて利用できます。",
    "choiceExplanations": {
      "ア": "認証・属性・認可などをアサーションとして交換するための枠組みがSAMLです。",
      "イ": "SOAPはメッセージを交換する汎用の枠組みで、それ自体に認証や属性のアサーションは定義しません。",
      "ウ": "XKMSは公開鍵情報の登録や取得、検証などを扱う仕様です。サイト間の認証情報交換一般を定めるものではありません。",
      "エ": "XML SignatureはXMLデータなどへの電子署名を扱います。署名だけでは認証・認可情報の交換方式は決まりません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成24年度秋期 情報セキュリティスペシャリスト試験 午前II 問11（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2012a-am2-q12",
    "exam": "sc",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 12,
    "type": "multiple-choice",
    "category": "インシデント対応",
    "topicTags": [
      "ディジタルフォレンジックス",
      "証拠保全"
    ],
    "difficulty": 3,
    "question": "ディジタルフォレンジックスを説明したものはどれか。",
    "choices": {
      "ア": "画像や音楽などのディジタルコンテンツに著作権者などの情報を埋め込む。",
      "イ": "コンピュータやネットワークのセキュリティ上の弱点を発見するテスト手法の一つであり、システムを実際に攻撃して侵入を試みる。",
      "ウ": "ネットワークの管理者や利用者などから、巧みな話術や盗み聞き、盗み見などの手段によって、パスワードなどのセキュリティ上重要な情報を入手する。",
      "エ": "犯罪に対する証拠となり得るデータを保全し、その後の訴訟などに備える。"
    },
    "answer": "エ",
    "explanation": "ディジタルフォレンジックスでは、端末やログなどの電子的な証拠を保全し、必要に応じて分析します。取得後の改変を防ぎ、誰がいつ証拠を扱ったかを記録して、調査や訴訟で使える状態にします。",
    "choiceExplanations": {
      "ア": "著作権者情報をコンテンツに埋め込む方法は電子透かしなどで、事故や犯罪の証拠保全ではありません。",
      "イ": "脆弱性を評価するペネトレーションテストの説明です。既に起きた事件の証拠を保全する作業と目的が違います。",
      "ウ": "人の行動や信頼につけ込んで秘密を得るソーシャルエンジニアリングの説明です。",
      "エ": "電子データを証拠として使える形で保全し、その後の調査や訴訟に備える点が合います。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成24年度秋期 情報セキュリティスペシャリスト試験 午前II 問12（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2012a-am2-q13",
    "exam": "sc",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 13,
    "type": "multiple-choice",
    "category": "情報セキュリティ",
    "topicTags": [
      "ゼロデイ攻撃",
      "脆弱性管理"
    ],
    "difficulty": 3,
    "question": "ゼロデイ攻撃の特徴はどれか。",
    "choices": {
      "ア": "セキュリティパッチが提供される前にパッチが対象とする脆弱性を攻撃する。",
      "イ": "特定のサイトに対し、日時を決めて、複数台のPCから同時に攻撃する。",
      "ウ": "特定のターゲットに対し、フィッシングメールを送信して不正サイトへ誘導する。",
      "エ": "不正中継が可能なメールサーバを見つけた後、それを踏み台にチェーンメールを大量に送信する。"
    },
    "answer": "ア",
    "explanation": "ゼロデイ攻撃を区別するのは、狙われた脆弱性に対する修正が利用可能になる前に悪用される点です。修正が未提供なら、利用者はそのパッチを適用して防ぐことができません。",
    "choiceExplanations": {
      "ア": "対象の脆弱性を直す修正プログラムが提供される前に悪用するという、ゼロデイの時期の特徴を説明しています。",
      "イ": "複数のPCが同時に攻撃したという条件だけでは、修正パッチが提供される前に脆弱性を悪用したかは判断できません。",
      "ウ": "個人や組織を狙う標的型フィッシングの説明です。未修正の脆弱性を狙うとは限りません。",
      "エ": "メールの第三者中継を悪用する説明です。修正プログラムの提供前であることは示していません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成24年度秋期 情報セキュリティスペシャリスト試験 午前II 問13（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2012a-am2-q14",
    "exam": "sc",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 14,
    "type": "multiple-choice",
    "category": "認証技術",
    "topicTags": [
      "SSL",
      "クライアント証明書",
      "ICカード"
    ],
    "difficulty": 3,
    "question": "SSL に関する記述のうち、適切なものはどれか。",
    "choices": {
      "ア": "SSLで使用するWebサーバのディジタル証明書にはIPアドレスの組込みが必須なので，WebサーバのIPアドレスを変更する場合は，ディジタル証明書を再度取得する必要がある。",
      "イ": "SSLで使用する個人認証用のディジタル証明書は，ICカードなどに格納できるので，格納場所を特定のPCに限定する必要はない。",
      "ウ": "SSLはWebサーバを経由した特定の利用者間の通信のために開発されたプロトコルであり，Webサーバ提供者への事前の利用者登録が不可欠である。",
      "エ": "日本国内では，SSLで使用する共通鍵の長さは，128ビット未満に制限されている。"
    },
    "answer": "イ",
    "explanation": "個人認証の証明書と対応する秘密鍵は、ICカードなどの持ち運べる媒体で管理できます。対応する環境では、特定のPCの内蔵ストレージに認証情報を置き続ける必要はありません。",
    "choiceExplanations": {
      "ア": "Webサーバの証明書は一般にホスト名を識別子として使い、IPアドレスを必ず記載するわけではありません。",
      "イ": "ICカードに証明書や対応する秘密鍵を格納できるため、個人認証を特定のPCに縛る必要はありません。",
      "ウ": "通常のWeb接続はサーバだけの認証でも成立します。サーバ提供者への利用者の事前登録はSSLの必須条件ではありません。",
      "エ": "鍵長は利用する暗号方式などで決まります。日本国内のSSLに128ビット未満という一律の上限はありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成24年度秋期 情報セキュリティスペシャリスト試験 午前II 問14（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2012a-am2-q15",
    "exam": "sc",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 15,
    "type": "multiple-choice",
    "category": "ネットワークセキュリティ",
    "topicTags": [
      "WAF",
      "シグネチャ",
      "許可リスト"
    ],
    "difficulty": 3,
    "question": "WAF（Web Application Firewall）のブラックリスト又はホワイトリストの説明のうち、適切なものはどれか。",
    "choices": {
      "ア": "ブラックリストは、脆弱性があるサイトの IP アドレスを登録したものであり、該当する通信を遮断する。",
      "イ": "ブラックリストは、問題がある通信データパターンを定義したものであり、該当する通信を遮断するか又は無害化する。",
      "ウ": "ホワイトリストは、暗号化された受信データをどのように復号するかを定義したものであり、復号鍵が登録されていないデータを遮断する。",
      "エ": "ホワイトリストは、脆弱性がないサイトの FQDN を登録したものであり、登録がないサイトへの通信を遮断する。"
    },
    "answer": "イ",
    "explanation": "WAFはWebアプリケーションへの通信内容を調べます。ブラックリスト方式は問題のあるデータのパターンを指定し、合致した通信を遮断するなどして処理します。",
    "choiceExplanations": {
      "ア": "脆弱なサイトのIPアドレス一覧では、Webリクエスト中に攻撃パターンが含まれるかは判定できません。",
      "イ": "通信データを問題のあるパターンと照合して、該当する通信を遮断または無害化する方式です。",
      "ウ": "ホワイトリストは許可するリクエストの振る舞いや形式を定義します。復号鍵の有無を登録する一覧ではありません。",
      "エ": "安全とみなす宛先のFQDNだけで判定する説明です。WAFの許可リストでは、許容する入力の形式なども定めます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成24年度秋期 情報セキュリティスペシャリスト試験 午前II 問15（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2012a-am2-q16",
    "exam": "sc",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 16,
    "type": "multiple-choice",
    "category": "暗号技術",
    "topicTags": [
      "SSL",
      "ダウングレード"
    ],
    "difficulty": 3,
    "question": "SSL に対するバージョンロールバック攻撃の説明はどれか。",
    "choices": {
      "ア": "SSL の実装の脆弱性を用いて、通信経路に介在する攻撃者が弱い暗号化通信方式を強制することによって、暗号化通信の内容を解読して情報を得る。",
      "イ": "SSL のハンドシェイクプロトコルの終了前で、使用暗号化アルゴリズムの変更メッセージを、通信経路に介在する攻撃者が削除することによって、通信者が暗号化なしでセッションを開始し、攻撃者がセッションの全通信を盗聴したり改ざんしたりする。",
      "ウ": "SSL を実装した環境において、攻撃者が物理デバイスから得られた消費電流の情報などを利用して秘密情報を得る。",
      "エ": "保守作業のミスや誤操作のときに回復できるようにバックアップした SSL の旧バージョンのライブラリを、攻撃者が外部から破壊する。"
    },
    "answer": "ア",
    "explanation": "バージョンロールバック攻撃は、保護の弱い古い設定で通信するよう誘導し、予定していた強い保護が使われない状態を生じさせます。古い方式への後退が他の攻撃との違いです。",
    "choiceExplanations": {
      "ア": "通信当事者が選ぶ方式を弱いものに後退させ、その保護の弱さを利用する説明です。",
      "イ": "暗号化なしでセッションが始まるという説明で、古いバージョンや弱い方式に後退させる特徴を示していません。",
      "ウ": "物理デバイスの消費電流などから情報を推測するサイドチャネル攻撃の説明です。",
      "エ": "旧版ライブラリのバックアップの破壊は可用性への攻撃です。通信の保護方式を後退させるものではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成24年度秋期 情報セキュリティスペシャリスト試験 午前II 問16（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2012a-am2-q17",
    "exam": "sc",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 17,
    "type": "multiple-choice",
    "category": "ネットワーク",
    "topicTags": [
      "OSI基本参照モデル",
      "ネットワーク機器"
    ],
    "difficulty": 3,
    "question": "ネットワークを構成する装置の用途や機能に関する記述のうち、適切なものはどれか。",
    "choices": {
      "ア": "ゲートウェイは、主にトランスポート層以上での中継を行う装置であり、異なったプロトコル体系のネットワーク間の接続などに用いられる。",
      "イ": "ブリッジは、物理層での中継を行う装置であり、フレームのフィルタリング機能をもつ。",
      "ウ": "リピータは、ネットワーク層での中継を行う装置であり、伝送途中で減衰した信号レベルの補正と再生増幅を行う。",
      "エ": "ルータは、データリンク層のプロトコルに基づいてフレームの中継と交換を行う装置であり、フロー制御や最適経路選択などの機能をもつ。"
    },
    "answer": "ア",
    "explanation": "ネットワーク機器は中継する層と扱うデータを対応付けて考えます。この設問のゲートウェイはトランスポート層以上で動作し、異なるプロトコル体系をつなぐ変換などを行います。",
    "choiceExplanations": {
      "ア": "上位層のプロトコルの違いを吸収し、異なる体系のネットワーク間で通信できるようにします。",
      "イ": "ブリッジがフレームを選別する点は合っていますが、中継する層は物理層ではなくデータリンク層です。",
      "ウ": "リピータは物理層で信号を再生します。ネットワーク層のアドレスは参照しません。",
      "エ": "ルータはネットワーク層の宛先アドレスと経路情報でパケットを中継します。フレームを扱うブリッジとは異なります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成24年度秋期 情報セキュリティスペシャリスト試験 午前II 問17（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2012a-am2-q18",
    "exam": "sc",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 18,
    "type": "multiple-choice",
    "category": "ネットワークセキュリティ",
    "topicTags": [
      "DNSSEC",
      "ディジタル署名"
    ],
    "difficulty": 3,
    "question": "DNSSEC に関する記述として、適切なものはどれか。",
    "choices": {
      "ア": "DNS サーバへの DoS 攻撃を防止できる。",
      "イ": "IPsec による暗号化通信が前提となっている。",
      "ウ": "代表的な DNS サーバの実装である BIND の代替として使用する。",
      "エ": "ディジタル署名によって DNS 応答の正当性を確認できる。"
    },
    "answer": "エ",
    "explanation": "DNSSECはDNSのリソースレコードに付されたディジタル署名を検証します。信頼できる鍵で署名を確認することで、受け取った応答の真正性と完全性を検証できます。",
    "choiceExplanations": {
      "ア": "正しい応答かは検証できますが、大量の要求でサーバが応答できなくなるサービス妨害は防げません。",
      "イ": "DNSSECの署名の検証にIPsecは必須ではありません。検証はDNSデータそのものに対して行います。",
      "ウ": "DNSSECはDNSの拡張仕様であり、DNSソフトウェアのBINDはこれを実装できます。",
      "エ": "応答データの署名を検証し、正しい署名者による応答で改ざんがないことを確認します。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成24年度秋期 情報セキュリティスペシャリスト試験 午前II 問18（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2012a-am2-q19",
    "exam": "sc",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 19,
    "type": "multiple-choice",
    "category": "ネットワーク",
    "topicTags": [
      "IPv6",
      "プレフィックス"
    ],
    "difficulty": 3,
    "question": "2台のPCをIPv6ネットワークに接続するとき，2台ともプレフィックスが2001:db8:100:1000::/56のIPv6サブネットに入るようになるIPアドレスの組合せはどれか。",
    "choices": {
      "ア": "1台目のPC：2001:db8:100::aa:bb / 2台目のPC：2001:db8:100::cc:dd",
      "イ": "1台目のPC：2001:db8:100:1000::aa:bb / 2台目のPC：2001:db8:100:2000::cc:dd",
      "ウ": "1台目のPC：2001:db8:100:1010::aa:bb / 2台目のPC：2001:db8:100:1020::cc:dd",
      "エ": "1台目のPC：2001:db8:100:1100::aa:bb / 2台目のPC：2001:db8:100:1200::cc:dd"
    },
    "answer": "ウ",
    "explanation": "/56は先頭56ビットがネットワーク部です。最初の3ブロックで48ビット、4番目の上位2桁で8ビットを占めるので、4番目が16進数で1000から10ffまでなら指定サブネットに入ります。",
    "choiceExplanations": {
      "ア": "省略を展開すると4番目のブロックが両方とも0000です。上位2桁が10という条件を満たしません。",
      "イ": "1台目の1000は範囲内ですが、2台目の2000は上位2桁が20です。",
      "ウ": "1010と1020はどちらも4番目のブロックの上位2桁が10で、指定の/56に入ります。",
      "エ": "1100と1200はどちらも4番目のブロックの上位2桁が10ではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成24年度秋期 情報セキュリティスペシャリスト試験 午前II 問19（表示用に体裁を調整）",
    "license": "IPA-public",
    "isCalculation": true
  },
  {
    "id": "sc-2012a-am2-q20",
    "exam": "sc",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 20,
    "type": "multiple-choice",
    "category": "認証技術",
    "topicTags": [
      "HTTP認証",
      "Basic認証",
      "Digest認証"
    ],
    "difficulty": 3,
    "question": "HTTP の認証機能を利用するクライアント側の処理として，適切なものはどれか。",
    "choices": {
      "ア": "ダイジェスト認証では、利用者 ID とパスワードを “:” で連結したものを、MD5 を使ってエンコードし Authorization ヘッダで指定する。",
      "イ": "ダイジェスト認証では、利用者 ID とパスワードを “:” で連結したものを、SHA を使ってエンコードし Authorization ヘッダで指定する。",
      "ウ": "ベーシック認証では、利用者 ID とパスワードを “:” で連結したものを、BASE64 でエンコードし Authorization ヘッダで指定する。",
      "エ": "ベーシック認証では、利用者 ID とパスワードを “:” で連結したものを、エンコードせずに Authorization ヘッダで指定する。"
    },
    "answer": "ウ",
    "explanation": "Basic認証では利用者IDとパスワードをコロンで連結し、Base64で符号化してAuthorizationヘッダに入れます。Base64は元に戻せる符号化なので、資格情報の機密性にはHTTPSなどによる通信保護が必要です。",
    "choiceExplanations": {
      "ア": "Digest認証ではIDとパスワードだけでなく、サーバが提示するnonceなども使って応答を計算します。",
      "イ": "ハッシュ関数の名前を変えても、IDとパスワードだけを使うという記述ではDigest認証を説明できません。",
      "ウ": "IDとパスワードの連結結果をBase64に変換し、Authorizationヘッダに載せるのがBasic認証です。",
      "エ": "コロンでの連結は行いますが、そのまま送るのではなくBase64で符号化します。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成24年度秋期 情報セキュリティスペシャリスト試験 午前II 問20（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2012a-am2-q21",
    "exam": "sc",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 21,
    "type": "multiple-choice",
    "category": "データベース",
    "topicTags": [
      "トランザクション",
      "ロールバック"
    ],
    "difficulty": 3,
    "question": "データベースのデータを更新するトランザクションが、実行途中で異常終了したとき、更新中のデータに対して行われる処理はどれか。",
    "choices": {
      "ア": "異常終了時点までの更新ログ情報を破棄することによって、データをトランザクション開始前の状態に回復する。",
      "イ": "チェックポイント時点からコミットが完了しているトランザクションの更新をロールフォワードすることによって、データを回復する。",
      "ウ": "トランザクションの更新ログ情報を使って異常終了時点までロールフォワードすることによって、データを回復する。",
      "エ": "ロールバックすることによって、データをトランザクション開始前の状態に回復する。"
    },
    "answer": "エ",
    "explanation": "コミット前にトランザクションが異常終了した場合は、そのトランザクションが行った更新を取り消します。これにより途中まで書き換わった状態を残さず、トランザクションの原子性を保ちます。",
    "choiceExplanations": {
      "ア": "更新ログを捨てるだけでは既に書き込んだ値は元に戻りません。ログの更新前情報などを使って取り消します。",
      "イ": "コミット済みの更新を再適用するのは障害復旧時のREDOです。異常終了した処理を取り消す操作ではありません。",
      "ウ": "異常終了時点まで未コミットの処理を再適用すると、途中状態を残すことになります。",
      "エ": "未コミットの変更をロールバックし、当該トランザクションによる更新が行われる前の状態に戻します。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成24年度秋期 情報セキュリティスペシャリスト試験 午前II 問21（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2012a-am2-q22",
    "exam": "sc",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 22,
    "type": "multiple-choice",
    "category": "システム開発",
    "topicTags": [
      "情報隠蔽",
      "カプセル化"
    ],
    "difficulty": 3,
    "question": "オブジェクト指向における情報隠蔽に関する記述として，適切なものはどれか。",
    "choices": {
      "ア": "オブジェクトの特性（属性、関連、操作）をまとめて抽象化する。",
      "イ": "オブジェクトは、メッセージによってだけアクセス可能となる。",
      "ウ": "親クラスに定義されたメソッドを、実行時に子クラスに引き継ぐ。",
      "エ": "同一メッセージでも、実行時の受信クラスに基づいて適用されるメソッドが決まる。"
    },
    "answer": "イ",
    "explanation": "情報隠蔽では、オブジェクト内部のデータ構造や実装を外部に直接公開せず、定義された操作を介して利用させます。呼び出す側が内部の構造に依存しないため、実装を変更しやすくなります。",
    "choiceExplanations": {
      "ア": "属性や操作を抽象化する説明だけでは、内部の情報への直接アクセスを制限するかが分かりません。",
      "イ": "公開された操作へのメッセージを通じてアクセスさせ、内部状態の表現を外部から隠します。",
      "ウ": "親クラスで定義された性質を子クラスが引き継ぐ継承に関する記述です。",
      "エ": "受信側の型に応じて実行する操作が変わる多態性や動的束縛の説明です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成24年度秋期 情報セキュリティスペシャリスト試験 午前II 問22（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2012a-am2-q23",
    "exam": "sc",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 23,
    "type": "multiple-choice",
    "category": "法規",
    "topicTags": [
      "特許権",
      "先使用権"
    ],
    "difficulty": 3,
    "question": "特許権に関する記述のうち，適切なものはどれか。",
    "choices": {
      "ア": "Ａ社が特許を出願するよりも前に独自に開発して発売した製品は，Ａ社の特許権の侵害にならない。",
      "イ": "組込み機器におけるハードウェアは特許権で保護されるが，ソフトウェアは保護されない。",
      "ウ": "審査を受けて特許権を取得した後に，特許権が無効となることはない。",
      "エ": "先行特許と同一の技術であっても，独自に開発した技術であれば特許権の侵害にならない。"
    },
    "answer": "ア",
    "explanation": "特許法の先使用権では、他人の発明を知らず独自に発明し、その人の出願時に国内で実施または準備していた事業について、要件の範囲内で継続できます。設問ではA社の出願より前に独自開発した製品を既に発売しています。",
    "choiceExplanations": {
      "ア": "A社の出願前に独自開発して販売しているので、設問の条件では先使用権によりその実施を継続できます。",
      "イ": "ソフトウェアを用いた発明も、所定の要件を満たせば特許の対象になります。",
      "ウ": "登録後であっても、特許無効審判などで無効と判断されることがあります。",
      "エ": "独自開発だけで先行特許の効力を免れるわけではありません。出願時点で実施や準備をしていたことなども必要です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成24年度秋期 情報セキュリティスペシャリスト試験 午前II 問23（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2012a-am2-q24",
    "exam": "sc",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 24,
    "type": "multiple-choice",
    "category": "システム開発",
    "topicTags": [
      "リポジトリ",
      "成果物管理"
    ],
    "difficulty": 3,
    "question": "ソフトウェア開発・保守の工程において、リポジトリを構築する理由として、最も適切なものはどれか。",
    "choices": {
      "ア": "各工程で検出した不良を管理することが可能になり，ソフトウェアの品質分析が容易になる。",
      "イ": "各工程での作業手順を定義することが容易になり，開発・保守時の作業ミスを防止することができる。",
      "ウ": "各工程での作業予定と実績を関連付けて管理することが可能になり，作業の進捗管理が容易になる。",
      "エ": "各工程での成果物を一元管理することによって，開発・保守作業の効率が良くなり，用語の統一もできる。"
    },
    "answer": "エ",
    "explanation": "成果物をリポジトリで一元管理すれば、開発・保守で同じ定義や構成情報を参照でき、変更時にどの成果物への影響を調べるべきか分かります。工程間で用語や定義を合わせることにも役立ちます。",
    "choiceExplanations": {
      "ア": "不良の記録や分析は不具合管理の目的です。複数工程の成果物をまとめる目的を表していません。",
      "イ": "作業手順の定義や実行ミスの抑制はプロセス管理の役割です。ここで問われるのは成果物の共有と管理です。",
      "ウ": "作業の予定と実績の比較は進捗管理です。成果物の定義を工程間で共用する目的とは異なります。",
      "エ": "異なる工程の成果物を同じ場所で管理することで、各工程が定義や用語を共有し、変更や保守を効率化できます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成24年度秋期 情報セキュリティスペシャリスト試験 午前II 問24（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2012a-am2-q25",
    "exam": "sc",
    "session": "am2",
    "year": 2012,
    "season": "autumn",
    "qNumber": 25,
    "type": "multiple-choice",
    "category": "システム監査",
    "topicTags": [
      "監査サンプリング",
      "サンプル件数"
    ],
    "difficulty": 3,
    "question": "システム監査で用いる統計的サンプリングに関する記述のうち、適切なものはどれか。",
    "choices": {
      "ア": "開発プロセスにおけるコントロールを評価する際には、開発規模及び影響度の大きい案件を選定することによって、母集団全体への評価を導き出すことができる。",
      "イ": "コントロールが有効であると判断するために必要なサンプル件数を事前に決めることができる。",
      "ウ": "正しいサンプリング手順を踏むことによって、母集団全体に対して検証を行う場合と同じ結果を常に導き出すことができる。",
      "エ": "母集団からエラー対応が行われたデータを選定することによって、母集団全体に対してコントロールが適切に行われていることを確認できる。"
    },
    "answer": "イ",
    "explanation": "統計的サンプリングでは、許容する逸脱率や結論を誤るリスクなどを設定し、必要なサンプル件数を事前に設計できます。評価の対象を母集団全体に広げるには、偏りを抑えた選び方も必要です。",
    "choiceExplanations": {
      "ア": "大規模で影響の大きい案件に限定すると母集団を代表しないため、その結果だけから全体の評価はできません。",
      "イ": "許容する逸脱率やサンプリングリスクなどに応じて、検証に必要なサンプル件数を事前に設計できます。",
      "ウ": "正しく抽出しても標本と母集団の間には差が残り得るので、全件調査と常に同じ結果は得られません。",
      "エ": "エラー対応済みデータだけを選ぶと未発見のエラーを含む他のデータが除かれ、全体を評価できません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000002h5m-att/2012h24a_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成24年度秋期 情報セキュリティスペシャリスト試験 午前II 問25（表示用に体裁を調整）",
    "license": "IPA-public"
  }
];
