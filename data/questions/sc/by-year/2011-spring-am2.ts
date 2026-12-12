import type { Question } from "@/lib/questions/types";

export const SC_QUESTIONS_2011_SPRING_AM2: Question[] = [
  {
    "id": "sc-2011h-am2-q1",
    "exam": "sc",
    "session": "am2",
    "year": 2011,
    "season": "spring",
    "qNumber": 1,
    "type": "multiple-choice",
    "category": "暗号技術",
    "topicTags": [
      "AES",
      "共通鍵暗号"
    ],
    "difficulty": 3,
    "question": "AES の暗号化方式を説明したものはどれか。",
    "choices": {
      "ア": "鍵長によって，段数が決まる。",
      "イ": "段数は，6 回以内の範囲で選択できる。",
      "ウ": "データの暗号化，復号，暗号化の順に3回繰り返す。",
      "エ": "同一の公開鍵を用いて暗号化を3回繰り返す。"
    },
    "answer": "ア",
    "explanation": "AESは128ビットのブロックを処理する共通鍵暗号です。鍵長128、192、256ビットに対応して、ラウンド数はそれぞれ10、12、14になります。",
    "choiceExplanations": {
      "ア": "AESでは鍵長が定まればラウンド数も定まります。128ビット鍵なら10ラウンドです。",
      "イ": "ラウンド数は鍵長に対応する10、12、14で、任意の値を選ぶ方式ではありません。",
      "ウ": "DES系の暗号化・復号・暗号化を組み合わせる3重DESの構成に当たります。",
      "エ": "AESの暗号化と復号には共通鍵を使います。公開鍵による3回の暗号化は行いません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 情報セキュリティスペシャリスト試験 午前II 問1（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am2-q2",
    "exam": "sc",
    "session": "am2",
    "year": 2011,
    "season": "spring",
    "qNumber": 2,
    "type": "multiple-choice",
    "category": "認証技術",
    "topicTags": [
      "IEEE 802.1X",
      "EAP-TLS"
    ],
    "difficulty": 3,
    "question": "IEEE 802.1X で使われる EAP-TLS によって実現される認証はどれか。",
    "choices": {
      "ア": "あらかじめ登録した共通鍵によるサーバ認証と，時刻同期のワンタイムパスワードによる利用者認証",
      "イ": "チャレンジレスポンスによる利用者認証",
      "ウ": "ディジタル証明書による認証サーバとクライアントの相互認証",
      "エ": "利用者 ID とパスワードによる利用者認証"
    },
    "answer": "ウ",
    "explanation": "EAP-TLSではTLSを使い、クライアントと認証サーバが互いの証明書を検証します。各当事者が対応する秘密鍵を保有していることも、TLSのやり取りを通じて確認します。",
    "choiceExplanations": {
      "ア": "事前共有鍵と時刻同期のワンタイムパスワードの組合せは、証明書を使うEAP-TLSの認証方式と異なります。",
      "イ": "チャレンジレスポンスによる利用者認証だけでは、両側の証明書による相互認証を説明していません。",
      "ウ": "認証サーバとクライアントが互いのディジタル証明書を検証して認証します。",
      "エ": "IDとパスワードの組合せは利用者の知識に基づく認証です。EAP-TLSでは証明書と秘密鍵を使います。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 情報セキュリティスペシャリスト試験 午前II 問2（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am2-q3",
    "exam": "sc",
    "session": "am2",
    "year": 2011,
    "season": "spring",
    "qNumber": 3,
    "type": "multiple-choice",
    "category": "暗号技術",
    "topicTags": [
      "TPM",
      "鍵管理"
    ],
    "difficulty": 3,
    "question": "PC に内蔵されるセキュリティチップ（TPM：Trusted Platform Module）がもつ機能はどれか。",
    "choices": {
      "ア": "TPM 間の共通鍵の交換",
      "イ": "鍵ペアの生成",
      "ウ": "ディジタル証明書の発行",
      "エ": "ネットワーク経由の乱数送信"
    },
    "answer": "イ",
    "explanation": "TPMは暗号鍵の生成や保護、プラットフォームの状態の記録に使うセキュリティモジュールです。生成した鍵の秘密部分を外部に取り出せない形に設定することもできます。",
    "choiceExplanations": {
      "ア": "TPMの基本機能は自機の鍵の生成・保護などです。異なるTPM間の共通鍵交換は上位の通信処理に当たります。",
      "イ": "TPMの内部で公開鍵と秘密鍵の組を生成できます。",
      "ウ": "公開鍵に所有者の情報を結び付けて証明書を発行するのは認証局の役割です。",
      "エ": "TPMには乱数生成機能がありますが、生成した乱数をネットワークで送信する機能を指すものではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 情報セキュリティスペシャリスト試験 午前II 問3（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am2-q4",
    "exam": "sc",
    "session": "am2",
    "year": 2011,
    "season": "spring",
    "qNumber": 4,
    "type": "multiple-choice",
    "category": "暗号技術",
    "topicTags": [
      "暗号の危殆化",
      "鍵長"
    ],
    "difficulty": 3,
    "question": "暗号アルゴリズムの危殆化を説明したものはどれか。",
    "choices": {
      "ア": "外国の輸出規制によって十分な強度をもつ暗号アルゴリズムを実装した製品が利用できなくなること",
      "イ": "鍵の不適切な管理によって，鍵が漏えいする危険性が増すこと",
      "ウ": "計算能力の向上などによって，鍵の推定が可能となり，暗号の安全性が低下すること",
      "エ": "最高性能のコンピュータを用い，膨大な時間やコストを掛けて暗号強度をより確実なものとすること"
    },
    "answer": "ウ",
    "explanation": "計算機の高速化や暗号解読手法の進歩で、以前は現実的でなかった鍵の推定が可能になると、暗号アルゴリズムが提供する安全性は低下します。これを危殆化と呼びます。",
    "choiceExplanations": {
      "ア": "輸出規制で製品が使えなくなるのは流通上の制約で、方式そのものの安全性の変化ではありません。",
      "イ": "鍵の漏えいは運用上の事故です。鍵管理が適切でもアルゴリズムの危殆化は起こり得ます。",
      "ウ": "従来は実用的な時間や費用でできなかった鍵推定が可能になり、安全性が低下しています。",
      "エ": "大きな計算資源を使うこと自体では方式の強度は上がりません。危殆化は強度の低下を指します。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 情報セキュリティスペシャリスト試験 午前II 問4（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am2-q5",
    "exam": "sc",
    "session": "am2",
    "year": 2011,
    "season": "spring",
    "qNumber": 5,
    "type": "multiple-choice",
    "category": "認証技術",
    "topicTags": [
      "SMTP AUTH",
      "メール送信"
    ],
    "difficulty": 3,
    "question": "SMTP-AUTH における認証の動作を説明したものはどれか。",
    "choices": {
      "ア": "SMTP サーバに電子メールを送信する前に，電子メールを受信し，その際にパスワード認証が行われたクライアントの IP アドレスに対して，一定時間だけ電子メールの送信を許可する。",
      "イ": "クライアントが SMTP サーバにアクセスしたときに利用者認証を行い，許可された利用者だけから電子メールを受け付ける。",
      "ウ": "サーバは認証局のディジタル証明書をもち，クライアントから送信された認証局の署名付きクライアント証明書の妥当性を確認する。",
      "エ": "利用者が電子メールを受信する際の認証情報を秘匿できるように，パスワードからハッシュ値を計算して，その値で利用者認証を行う。"
    },
    "answer": "イ",
    "explanation": "SMTP-AUTHでは、メールを送信するクライアントをSMTPセッション内で認証します。受信操作で得たIPアドレスに基づいて送信を許可するPOP before SMTPとは処理の位置が違います。",
    "choiceExplanations": {
      "ア": "先にPOPで受信時の認証を済ませ、同じIPアドレスからの送信を許すPOP before SMTPです。",
      "イ": "送信用のSMTP接続で認証を行い、許可された利用者からのメール送信を受け付けます。",
      "ウ": "クライアント証明書の妥当性確認は証明書による認証の説明です。SMTP-AUTHの本質はSMTP内の認証にあります。",
      "エ": "受信時のパスワードを保護する説明です。SMTP-AUTHは送信時に適用します。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 情報セキュリティスペシャリスト試験 午前II 問5（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am2-q6",
    "exam": "sc",
    "session": "am2",
    "year": 2011,
    "season": "spring",
    "qNumber": 6,
    "type": "multiple-choice",
    "category": "認証技術",
    "topicTags": [
      "X.509",
      "CRL"
    ],
    "difficulty": 3,
    "question": "X.509におけるCRL（Certificate Revocation List）の運用を説明したものはどれか。",
    "choices": {
      "ア": "PKI の利用者は，認証局の公開鍵がブラウザに組み込まれていれば，CRL を参照しなくてもよい。",
      "イ": "認証局は，X.509によって1年に1回のCRL発行が義務付けられている。",
      "ウ": "認証局は，ディジタル証明書を有効期限内にCRLに登録することがある。",
      "エ": "認証局は，発行したすべてのディジタル証明書の有効期限をCRLに登録する。"
    },
    "answer": "ウ",
    "explanation": "CRLは認証局が発行する証明書失効リストです。秘密鍵の漏えいなどが分かったときには、証明書の有効期限が残っていてもそのシリアル番号を失効リストに載せます。",
    "choiceExplanations": {
      "ア": "認証局の公開鍵で署名を検証できても、その証明書が失効していないことは別途確認が必要です。",
      "イ": "CRLの更新時期は認証局の運用等に従います。X.509が一律に年1回の発行を要求するわけではありません。",
      "ウ": "秘密鍵の漏えいなどがあれば、有効期間中でも証明書を失効させてCRLに載せることがあります。",
      "エ": "CRLには失効した証明書の識別情報などを載せます。全証明書の有効期限の一覧ではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 情報セキュリティスペシャリスト試験 午前II 問6（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am2-q7",
    "exam": "sc",
    "session": "am2",
    "year": 2011,
    "season": "spring",
    "qNumber": 7,
    "type": "multiple-choice",
    "category": "認証技術",
    "topicTags": [
      "ディジタル署名",
      "公開鍵証明書"
    ],
    "difficulty": 3,
    "question": "認証局が送信者に発行したディジタル証明書を使用して送信者又は受信者が行えることはどれか。",
    "choices": {
      "ア": "受信した暗号文を復号して，盗聴を検知する。",
      "イ": "受信した暗号文を復号して，メッセージが改ざんされていないことと送信者が商取引相手として信頼できることを確認する。",
      "ウ": "受信したメッセージのディジタル署名を検証して，メッセージが改ざんされていないこととメッセージの送信者に偽りのないことを確認する。",
      "エ": "メッセージにディジタル署名を添付して，盗聴を防止する。"
    },
    "answer": "ウ",
    "explanation": "受信者は証明書に結び付けられた送信者の公開鍵でディジタル署名を検証します。署名が有効なら、署名後に内容が変わっていないことと、対応する秘密鍵を持つ送信者による署名であることを確認できます。",
    "choiceExplanations": {
      "ア": "復号は内容を読めるように戻す処理であり、途中で暗号文が閲覧されたかは分かりません。",
      "イ": "署名や証明書で確認できるのは内容の完全性や鍵の名義などです。取引相手の信用力までは確認できません。",
      "ウ": "証明書で送信者と公開鍵を結び付け、その公開鍵で署名とメッセージを照合します。",
      "エ": "署名の目的は送信元と改ざんの有無の確認です。第三者に内容を読ませない目的には暗号化を使います。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 情報セキュリティスペシャリスト試験 午前II 問7（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am2-q8",
    "exam": "sc",
    "session": "am2",
    "year": 2011,
    "season": "spring",
    "qNumber": 8,
    "type": "multiple-choice",
    "category": "認証技術",
    "topicTags": [
      "パスワード管理",
      "通信の暗号化"
    ],
    "difficulty": 3,
    "question": "サーバへのログイン時に用いるパスワードを不正に取得しようとする攻撃とその対策の組合せのうち，適切なものはどれか。",
    "choices": {
      "ア": "辞書攻撃：パスワードを平文で送信しない。 / スニッフィング：ログインの試行回数に制限を設ける。 / ブルートフォース攻撃：ランダムな値でパスワードを設定する。",
      "イ": "辞書攻撃：ランダムな値でパスワードを設定する。 / スニッフィング：パスワードを平文で送信しない。 / ブルートフォース攻撃：ログインの試行回数に制限を設ける。",
      "ウ": "辞書攻撃：ランダムな値でパスワードを設定する。 / スニッフィング：ログインの試行回数に制限を設ける。 / ブルートフォース攻撃：パスワードを平文で送信しない。",
      "エ": "辞書攻撃：ログインの試行回数に制限を設ける。 / スニッフィング：ランダムな値でパスワードを設定する。 / ブルートフォース攻撃：パスワードを平文で送信しない。"
    },
    "answer": "イ",
    "explanation": "単語リストを使う辞書攻撃にはランダムなパスワード、通信の盗み見には平文送信の回避、ログイン画面での総当たりには試行回数の制限が対応します。対策が候補選び・通信経路・試行回数のどれに働くかを見分けます。",
    "choiceExplanations": {
      "ア": "平文送信の回避は盗み見への対策です。ログイン試行制限だけを設けても通信内容の盗み見は防げません。",
      "イ": "単語のような予測しやすい値を避け、通信上の平文をなくし、ログイン画面での多量の試行を制限しています。",
      "ウ": "スニッフィングはログイン試行を伴わないので、試行回数制限では防げません。",
      "エ": "ランダムなパスワードでも平文で送れば読み取られます。平文送信の回避は候補の総当たりを制限しません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 情報セキュリティスペシャリスト試験 午前II 問8（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am2-q9",
    "exam": "sc",
    "session": "am2",
    "year": 2011,
    "season": "spring",
    "qNumber": 9,
    "type": "multiple-choice",
    "category": "インシデント対応",
    "topicTags": [
      "マルウェア検知",
      "振る舞い検知"
    ],
    "difficulty": 3,
    "question": "ウイルスの検出手法であるビヘイビア法を説明したものはどれか。",
    "choices": {
      "ア": "あらかじめ特徴的なコードをパターンとして登録したウイルス定義ファイルを用いてウイルス検査対象と比較し，同じパターンがあれば感染を検出する。",
      "イ": "ウイルスに感染していないことを保証する情報をあらかじめ検査対象に付加しておき，検査時に不整合があれば感染を検出する。",
      "ウ": "ウイルスの感染が疑わしい検査対象を，安全な場所に保管する原本と比較し，異なっていれば感染を検出する。",
      "エ": "ウイルスの感染や発病によって生じるデータ書込み動作の異常や通信量の異常増加などの変化を監視して，感染を検出する。"
    },
    "answer": "エ",
    "explanation": "ビヘイビア法はプログラムの実行時の振る舞いに着目します。既知の特徴と一致しなくても、通常と異なるファイル操作や通信量の変化などを検知できます。",
    "choiceExplanations": {
      "ア": "既知の特徴的なコードと照合するシグネチャ方式に当たります。",
      "イ": "あらかじめ記録した情報との整合性を調べる方式です。実行時の挙動は観測していません。",
      "ウ": "安全に保存した原本との差分を調べる方法で、プログラムが実行時に行う操作の監視とは異なります。",
      "エ": "異常な書込みや通信の増加という実行時の変化から、感染の可能性を検知します。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 情報セキュリティスペシャリスト試験 午前II 問9（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am2-q10",
    "exam": "sc",
    "session": "am2",
    "year": 2011,
    "season": "spring",
    "qNumber": 10,
    "type": "multiple-choice",
    "category": "インシデント対応",
    "topicTags": [
      "マルウェア解析",
      "逆アセンブル"
    ],
    "difficulty": 3,
    "question": "ウイルスの調査手法に関する記述のうち，適切なものはどれか。",
    "choices": {
      "ア": "逆アセンブルは，バイナリコードの新種ウイルスの動作を解明するのに有効な手法である。",
      "イ": "パターンマッチングでウイルスを検知する方式は，暗号化された文書中のマクロウイルスの動作を解明するのに有効な手法である。",
      "ウ": "ファイルのハッシュ値を基にウイルスを検知する方式は，ウイルスのハッシュ値からどのウイルスの亜種かを特定するのに確実な手法である。",
      "エ": "不正な動作からウイルスを検知する方式は，ウイルス名を特定するのに確実な手法である。"
    },
    "answer": "ア",
    "explanation": "逆アセンブルは機械語の命令をアセンブリ表記に変換する静的解析です。既知の検知パターンがなくても、命令や分岐の意味を追うことでバイナリの挙動を調べられます。",
    "choiceExplanations": {
      "ア": "機械語を読める形に戻し、新種でも命令の流れを調べる手がかりが得られます。",
      "イ": "パターン照合は既知の特徴から検知する方式です。暗号化された文書の中でマクロが行う処理は、パターン照合だけでは解明できません。",
      "ウ": "ハッシュの一致は既知ファイルとの照合に使えます。値が異なる亜種の系統をハッシュ値だけから判断することはできません。",
      "エ": "異常な挙動は感染を疑う手がかりです。同様の挙動を示す別のマルウェアがあるため、名称までは確定できません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 情報セキュリティスペシャリスト試験 午前II 問10（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am2-q11",
    "exam": "sc",
    "session": "am2",
    "year": 2011,
    "season": "spring",
    "qNumber": 11,
    "type": "multiple-choice",
    "category": "ネットワークセキュリティ",
    "topicTags": [
      "IPsec",
      "S/MIME",
      "LDAP"
    ],
    "difficulty": 3,
    "question": "通信の暗号化に関する記述のうち，適切なものはどれか。",
    "choices": {
      "ア": "IPsec のトランスポートモードでは，ゲートウェイ間の通信経路上だけではなく，送信ホストと受信ホストとの間の全経路上でメッセージが暗号化される。",
      "イ": "LDAP クライアントが LDAP サーバに接続するとき，その通信内容は暗号化することができない。",
      "ウ": "S/MIME で暗号化した電子メールは，受信側のメールサーバ内に格納されている間は，メール管理者が平文として見ることができる。",
      "エ": "SSL を使用すると，暗号化された HTML 文書はブラウザでキャッシュの有無が設定できず，ディスク内に必ず保存される。"
    },
    "answer": "ア",
    "explanation": "設問のIPsecは暗号化を行うESPのトランスポートモードを指します。送受信ホスト間でIPパケットのペイロードを保護し、経路制御に必要な外側のIPヘッダは残します。",
    "choiceExplanations": {
      "ア": "送信ホストと受信ホストを端点にすれば、途中のゲートウェイを通る区間を含めてメッセージを保護できます。",
      "イ": "LDAPはTLSを使ってクライアントとサーバの間の通信を暗号化できます。",
      "ウ": "S/MIMEはメールの内容自体を暗号化します。受信者の復号鍵を持たないメール管理者には平文を読めません。",
      "エ": "TLSによる通信保護と、受信した内容をブラウザがキャッシュするかは別の制御です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 情報セキュリティスペシャリスト試験 午前II 問11（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am2-q12",
    "exam": "sc",
    "session": "am2",
    "year": 2011,
    "season": "spring",
    "qNumber": 12,
    "type": "multiple-choice",
    "category": "ネットワークセキュリティ",
    "topicTags": [
      "SMTP",
      "第三者中継"
    ],
    "difficulty": 3,
    "question": "自社の中継用メールサーバのログのうち，外部ネットワークからの第三者中継と判断できるものはどれか。ここで，AAA.168.1.5 と AAA.168.1.10 は自社のグローバル IP アドレスとし，BBB.45.67.89 と BBB.45.67.90 は社外のグローバル IP アドレスとする。a.b.c は自社のドメイン名とし，a.b.d と a.b.e は他社のドメイン名とする。また，IP アドレスとドメイン名は詐称されていないものとする。",
    "choices": {
      "ア": "接続元 IP アドレス：AAA.168.1.5 / 送信者のドメイン名：a.b.c / 受信者のドメイン名：a.b.d",
      "イ": "接続元 IP アドレス：AAA.168.1.10 / 送信者のドメイン名：a.b.c / 受信者のドメイン名：a.b.c",
      "ウ": "接続元 IP アドレス：BBB.45.67.89 / 送信者のドメイン名：a.b.d / 受信者のドメイン名：a.b.e",
      "エ": "接続元 IP アドレス：BBB.45.67.90 / 送信者のドメイン名：a.b.d / 受信者のドメイン名：a.b.c"
    },
    "answer": "ウ",
    "explanation": "第三者中継をログから判断するには、社外から接続し、自社宛てではないメールを自社サーバから別の外部ドメインに中継している記録を探します。接続元と宛先の両方を確かめます。",
    "choiceExplanations": {
      "ア": "社内IPアドレスから自社ドメインの送信者が社外宛てに送る通常の送信です。",
      "イ": "接続元IPアドレス、送信者ドメイン、受信者ドメインがいずれも自社側です。",
      "ウ": "社外IPアドレスから接続し、送信者も受信者も他社ドメインです。自社サーバは社外同士のメールを中継しています。",
      "エ": "社外から接続していますが、受信者が自社ドメインなので通常の受信に該当します。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 情報セキュリティスペシャリスト試験 午前II 問12（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am2-q13",
    "exam": "sc",
    "session": "am2",
    "year": 2011,
    "season": "spring",
    "qNumber": 13,
    "type": "multiple-choice",
    "category": "セキュリティ管理",
    "topicTags": [
      "ソフトウェア管理ガイドライン",
      "ソフトウェア資産管理"
    ],
    "difficulty": 3,
    "question": "経済産業省 “ソフトウェア管理ガイドライン” に定められた，ソフトウェアを使用する法人，団体などが実施すべき基本的事項の記述のうち，適切なものはどれか。",
    "choices": {
      "ア": "ウイルスからソフトウェアを保護するため，関係法令や使用許諾契約などについて利用者の教育啓発を行う。",
      "イ": "セキュリティ対策に責任を負うセキュリティ管理責任者を任命し，適切な管理体制を整備する。",
      "ウ": "ソフトウェアの違法複製などの有無を確認するため，すべてのソフトウェアを対象として，その使用状況についての監査を実施する。",
      "エ": "ソフトウェアの脆弱性を突いた不正アクセスから保護するため，ソフトウェアの使用手順や管理方法などを定めたソフトウェア管理規則を制定する。"
    },
    "answer": "ウ",
    "explanation": "出題当時のソフトウェア管理ガイドラインは、違法複製などを防ぐために適正な使用を管理することを求めています。全体を対象に使用状況を監査すれば、実際の導入・使用が許諾の範囲かを点検できます。",
    "choiceExplanations": {
      "ア": "法令や使用許諾契約の教育の目的は適正なソフトウェア利用です。この肢は目的をウイルス対策としています。",
      "イ": "ガイドラインで求めるのはソフトウェアの適正使用を管理する責任者と体制です。包括的なセキュリティ対策の責任者とは役割が異なります。",
      "ウ": "対象全体の使用状況を監査することで、無許諾コピーや契約数を超える利用などを確認できます。",
      "エ": "管理規則を定める主な目的はソフトウェアの適正利用です。脆弱性への不正アクセスを防ぐ技術対策とは目的が異なります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 情報セキュリティスペシャリスト試験 午前II 問13（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am2-q14",
    "exam": "sc",
    "session": "am2",
    "year": 2011,
    "season": "spring",
    "qNumber": 14,
    "type": "multiple-choice",
    "category": "セキュリティ管理",
    "topicTags": [
      "共通フレーム2007",
      "要件定義"
    ],
    "difficulty": 3,
    "question": "共通フレーム2007に従いシステム開発の要件定義の段階で実施することとして，適切なものはどれか。",
    "choices": {
      "ア": "システムに必要なセキュリティ機能及びその機能が対策として達成すべき内容を決定する。",
      "イ": "システムに必要なセキュリティ機能に関連するチェックリストを用いてソースコードをレビューする。",
      "ウ": "組織に必要なセキュリティ機能を含むシステム化計画を立案する。",
      "エ": "第三者によるシステムのセキュリティ監査を脆弱性評価ツールを用いて定期的に実施する。"
    },
    "answer": "ア",
    "explanation": "要件定義では、システムに何を求めるかを決めます。セキュリティについては必要な機能に加え、その機能がどのような対策を達成すべきかを定めます。",
    "choiceExplanations": {
      "ア": "システムに備える機能と達成すべき対策内容を決めて、後続の設計や検証の基準にします。",
      "イ": "ソースコードをレビューするには実装が必要です。要求を決める要件定義より後の作業です。",
      "ウ": "システム化計画の立案では、要件定義に先立って計画や実施方針を決めます。",
      "エ": "稼働中のシステムを定期監査する作業は運用状況を確認するもので、要件の決定とは異なります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 情報セキュリティスペシャリスト試験 午前II 問14（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am2-q15",
    "exam": "sc",
    "session": "am2",
    "year": 2011,
    "season": "spring",
    "qNumber": 15,
    "type": "multiple-choice",
    "category": "情報セキュリティ",
    "topicTags": [
      "ICカード",
      "耐タンパ性"
    ],
    "difficulty": 3,
    "question": "ICカードの耐タンパ性を高める対策はどれか。",
    "choices": {
      "ア": "ICカードとICカードリーダとが非接触の状態で利用者を認証して，利用者の利便性を高めるようにする。",
      "イ": "故障に備えてあらかじめ作成した予備のICカードを保管し，故障時に直ちに予備カードに交換して利用者がICカードを使い続けられるようにする。",
      "ウ": "信号の読出し用プローブの取付けを検出するとICチップ内の保存情報を消去する回路を設けて，ICチップ内の情報を容易に解析できないようにする。",
      "エ": "退職者のICカードは業務システム側で利用を停止して，ほかの利用者が使用できないようにする。"
    },
    "answer": "ウ",
    "explanation": "耐タンパ性は、機器を物理的に解析・改変しようとしても、内部の情報を読み取ったり変更したりしにくい性質です。読出し用のプローブを検知して保存情報を消す回路は、この目的に直接対応します。",
    "choiceExplanations": {
      "ア": "非接触にすると操作は簡単になりますが、チップ内部の不正な読出しを防ぐ仕組みではありません。",
      "イ": "予備カードは故障時の利用継続に役立ちます。チップ自体の解析への耐性は変わりません。",
      "ウ": "内部への物理的な接触を検知したときにデータを残さず、秘密情報の読み出しを難しくします。",
      "エ": "退職者のカードを無効にするのはアクセス権の管理です。ICチップの物理的な防護とは別です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 情報セキュリティスペシャリスト試験 午前II 問15（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am2-q16",
    "exam": "sc",
    "session": "am2",
    "year": 2011,
    "season": "spring",
    "qNumber": 16,
    "type": "multiple-choice",
    "category": "ネットワーク",
    "topicTags": [
      "ルータ",
      "ブロードキャストドメイン"
    ],
    "difficulty": 3,
    "question": "ルータで接続された二つのセグメント間でのコリジョンの伝搬とブロードキャストフレームの中継について，適切な組合せはどれか。",
    "choices": {
      "ア": "コリジョンの伝搬：伝搬する / ブロードキャストフレームの中継：中継する",
      "イ": "コリジョンの伝搬：伝搬する / ブロードキャストフレームの中継：中継しない",
      "ウ": "コリジョンの伝搬：伝搬しない / ブロードキャストフレームの中継：中継する",
      "エ": "コリジョンの伝搬：伝搬しない / ブロードキャストフレームの中継：中継しない"
    },
    "answer": "エ",
    "explanation": "ルータはネットワーク層でパケットを中継します。物理層のコリジョンは別セグメントへ伝わらず、同一リンク宛てのブロードキャストフレームも別セグメントにはそのまま流れません。",
    "choiceExplanations": {
      "ア": "ルータは物理層の衝突を伝えず、データリンク層のブロードキャストも転送しません。",
      "イ": "ブロードキャストを中継しない点は合いますが、コリジョンはルータを越えて伝わりません。",
      "ウ": "コリジョンを伝えない点は合いますが、ルータはブロードキャストフレームを別セグメントに転送しません。",
      "エ": "物理層の衝突もリンク内のブロードキャストも、ルータで区切られた別セグメントへは伝わりません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 情報セキュリティスペシャリスト試験 午前II 問16（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am2-q17",
    "exam": "sc",
    "session": "am2",
    "year": 2011,
    "season": "spring",
    "qNumber": 17,
    "type": "multiple-choice",
    "category": "ネットワーク",
    "topicTags": [
      "呼量",
      "アーラン"
    ],
    "difficulty": 3,
    "question": "ある企業の本店で内線通話を調査したところ，通話数が１時間当たり 120 回，平均通話時間が90秒であった。本店内線の呼量は何アーランか。",
    "choices": {
      "ア": "0.03",
      "イ": "3",
      "ウ": "180",
      "エ": "10,800"
    },
    "answer": "イ",
    "explanation": "1時間の総通話時間は120回×90秒で10,800秒です。1時間の3,600秒で割ると3となり、平均して同時に3回線を使う呼量に相当します。",
    "choiceExplanations": {
      "ア": "1時間の回数と1回当たりの秒数を正しくそろえると、3,600秒で割った値は3になります。",
      "イ": "120回×90秒÷3,600秒＝3アーランです。",
      "ウ": "120回×1.5分＝180分は総通話時間です。観測時間の60分で割る必要があります。",
      "エ": "10,800秒は総通話時間そのものです。アーランを求めるには観測した時間で割ります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 情報セキュリティスペシャリスト試験 午前II 問17（表示用に体裁を調整）",
    "license": "IPA-public",
    "isCalculation": true
  },
  {
    "id": "sc-2011h-am2-q18",
    "exam": "sc",
    "session": "am2",
    "year": 2011,
    "season": "spring",
    "qNumber": 18,
    "type": "multiple-choice",
    "category": "ネットワークセキュリティ",
    "topicTags": [
      "IPsec",
      "VPN"
    ],
    "difficulty": 3,
    "question": "インターネット VPN を実現するために用いられる技術であり，ESP（Encapsulating Security Payload）や AH（Authentication Header）などのプロトコルを含むものはどれか。",
    "choices": {
      "ア": "IPsec",
      "イ": "MPLS",
      "ウ": "PPP",
      "エ": "SSL"
    },
    "answer": "ア",
    "explanation": "IPsecはIP層を保護するプロトコル群です。ESPはデータの暗号化などに、AHは認証や完全性の確認に用いられます。",
    "choiceExplanations": {
      "ア": "ESPとAHはいずれもIPsecに属し、IP層でVPNの通信を保護するために使われます。",
      "イ": "MPLSはラベルで転送経路を選ぶ技術です。MPLSでVPNを構成することはありますが、ESPとAHは含みません。",
      "ウ": "PPPは2地点間のデータリンクを扱うプロトコルで、ネットワーク層のESPやAHは含みません。",
      "エ": "SSLは通信相手間で暗号化などを行う別方式です。ESPとAHはSSLを構成しません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 情報セキュリティスペシャリスト試験 午前II 問18（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am2-q19",
    "exam": "sc",
    "session": "am2",
    "year": 2011,
    "season": "spring",
    "qNumber": 19,
    "type": "multiple-choice",
    "category": "ネットワーク",
    "topicTags": [
      "TCP",
      "再送制御"
    ],
    "difficulty": 3,
    "question": "TCP のフロー制御に関する記述のうち，適切なものはどれか。",
    "choices": {
      "ア": "OSI 基本参照モデルのネットワーク層の機能である。",
      "イ": "ウィンドウ制御はビット単位で行う。",
      "ウ": "確認応答がない場合は再送処理によってデータ回復を行う。",
      "エ": "データの順序番号をもたないので，データは受信した順番のままで処理する。"
    },
    "answer": "ウ",
    "explanation": "TCPは順序番号と確認応答を使います。確認応答が得られず再送タイマが満了すると送信側はデータを再送します。また、受信側のウィンドウの大きさに応じて未確認のまま送れる量を調整します。",
    "choiceExplanations": {
      "ア": "TCPはOSI基本参照モデルのトランスポート層に相当します。ネットワーク層に当たるのはIPです。",
      "イ": "TCPでウィンドウが表す送信可能量はバイト単位です。",
      "ウ": "確認応答を受け取れず再送タイマが満了すると、再送で欠落を回復します。",
      "エ": "順序番号があるため、到着順が入れ替わっても送信順のバイト列を再構成できます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 情報セキュリティスペシャリスト試験 午前II 問19（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am2-q20",
    "exam": "sc",
    "session": "am2",
    "year": 2011,
    "season": "spring",
    "qNumber": 20,
    "type": "multiple-choice",
    "category": "ネットワーク",
    "topicTags": [
      "SNMP",
      "ASN.1"
    ],
    "difficulty": 3,
    "question": "通信プロトコルで使用するデータ形式を記述するための記法であって，SNMP のパケットの符号化に利用されているものはどれか。",
    "choices": {
      "ア": "ASN.1",
      "イ": "JSON",
      "ウ": "SGML",
      "エ": "SOAP"
    },
    "answer": "ア",
    "explanation": "ASN.1は、通信データの型や構造を記述する抽象構文記法です。SNMPではASN.1で定義した構造を、BERの規則に従って通信できるバイト列に変換します。",
    "choiceExplanations": {
      "ア": "ASN.1で項目や構造を記述し、BERでその構造を符号化するのがSNMPの方式です。",
      "イ": "JSONも構造化データを記述できますが、SNMPのパケットに用いる抽象構文ではありません。",
      "ウ": "SGMLは文書のマークアップ言語を定義するための規格です。SNMPの符号化で使う記法ではありません。",
      "エ": "SOAPはXMLを使ってメッセージをやり取りする枠組みです。SNMPのパケットの構文とは異なります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 情報セキュリティスペシャリスト試験 午前II 問20（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am2-q21",
    "exam": "sc",
    "session": "am2",
    "year": 2011,
    "season": "spring",
    "qNumber": 21,
    "type": "multiple-choice",
    "category": "データベース",
    "topicTags": [
      "SQL",
      "アクセス権限"
    ],
    "difficulty": 3,
    "question": "次の SQL 文を A 表の所有者が発行した場合を説明したものはどれか。\n```sql\nGRANT ALL PRIVILEGES ON A TO B WITH GRANT OPTION\n```",
    "choices": {
      "ア": "A 表に関する，SELECT 権限，UPDATE 権限，INSERT 権限，DELETE 権限などのすべての権限，及びそれらの付与権限を利用者 B に対して付与する。",
      "イ": "A 表に関する，SELECT 権限，UPDATE 権限，INSERT 権限，DELETE 権限などのすべての権限を利用者 B に対して付与するが，それらの権限の付与権限は付与しない。",
      "ウ": "A 表に関する，SELECT 権限，UPDATE 権限，INSERT 権限，DELETE 権限は与えないが，それらのすべての権限の付与権限だけを利用者 B に対して付与する。",
      "エ": "A 表に関する，SELECT 権限，及び SELECT 権限の付与権限を利用者 B に対して付与し，UPDATE 権限，INSERT 権限，DELETE 権限，及びそれらの付与権限は付与しない。"
    },
    "answer": "ア",
    "explanation": "GRANTの権限部分がALL PRIVILEGESなので、BはA表について対象の全権限を得ます。さらにWITH GRANT OPTIONがあるため、Bは与えられた権限を他者にも付与できます。",
    "choiceExplanations": {
      "ア": "全権限の付与と、受け取った権限を他者に付与できる指定の両方を反映しています。",
      "イ": "WITH GRANT OPTIONが明示されているため、Bは権限を使うだけでなく他者にも付与できます。",
      "ウ": "GRANT ALL PRIVILEGESは操作権限そのものをBに与えます。付与権限だけを与える指定ではありません。",
      "エ": "SELECTに限定されるのは権限部分をSELECTとした場合です。ここではALL PRIVILEGESが指定されています。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 情報セキュリティスペシャリスト試験 午前II 問21（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am2-q22",
    "exam": "sc",
    "session": "am2",
    "year": 2011,
    "season": "spring",
    "qNumber": 22,
    "type": "multiple-choice",
    "category": "システム開発",
    "topicTags": [
      "フールプルーフ",
      "入力チェック"
    ],
    "difficulty": 3,
    "question": "操作に不慣れな人も利用するシステムでは，間違ったデータが入力されることが想定される。誤入力が発生しても，プログラムやシステムを異常終了させずに，エラーメッセージを表示して次の操作を促すような設計を何というか。",
    "choices": {
      "ア": "フールプルーフ",
      "イ": "フェールセーフ",
      "ウ": "フェールソフト",
      "エ": "フォールトトレランス"
    },
    "answer": "ア",
    "explanation": "利用者が誤入力しても意図しない処理を行わず、修正方法を案内する設計はフールプルーフです。障害を前提にした設計と区別するには、問題の発端が人の操作ミスか機器などの故障かに着目します。",
    "choiceExplanations": {
      "ア": "誤った操作を検出して次の操作を案内し、利用者のミスがシステムの異常終了につながるのを防ぎます。",
      "イ": "フェールセーフは機器などが故障したときに、安全側の状態へ移行させる設計です。",
      "ウ": "フェールソフトは故障後に一部の機能や性能を落としてもサービスを維持する考え方です。",
      "エ": "フォールトトレランスは一部で障害が発生しても、冗長化などで処理を継続する設計です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 情報セキュリティスペシャリスト試験 午前II 問22（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am2-q23",
    "exam": "sc",
    "session": "am2",
    "year": 2011,
    "season": "spring",
    "qNumber": 23,
    "type": "multiple-choice",
    "category": "システム開発",
    "topicTags": [
      "共通フレーム2007",
      "ライフサイクルプロセス"
    ],
    "difficulty": 3,
    "question": "共通フレーム2007で取り決められているものはどれか。",
    "choices": {
      "ア": "作成する文書の種類及び書式",
      "イ": "信頼性，保守性などのソフトウェアの品質尺度",
      "ウ": "適用すべき開発モデル，技法及びツール",
      "エ": "プロセスごとの作業の主体者（役割）と責任の所在"
    },
    "answer": "エ",
    "explanation": "共通フレーム2007は、構想や開発から運用・保守までの作業を整理し、関係者が役割や責任について共通の用語で合意できるようにする枠組みです。特定の開発方法や様式を一律に選ぶものではありません。",
    "choiceExplanations": {
      "ア": "文書は工程の成果物になり得ますが、共通フレームが個別プロジェクトの文書様式を一律に指定するわけではありません。",
      "イ": "信頼性や保守性はソフトウェアの品質特性です。この枠組みでは品質の尺度そのものより、作業と責任の整理を扱います。",
      "ウ": "ウォーターフォールなどのモデルや開発ツールの選定は、プロジェクトの条件に応じて行います。",
      "エ": "プロセスを整理し、取得者や供給者など、各作業を行う役割と責任を明らかにするために使えます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 情報セキュリティスペシャリスト試験 午前II 問23（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am2-q24",
    "exam": "sc",
    "session": "am2",
    "year": 2011,
    "season": "spring",
    "qNumber": 24,
    "type": "multiple-choice",
    "category": "サービスマネジメント",
    "topicTags": [
      "ITIL",
      "変更管理",
      "リリース管理"
    ],
    "difficulty": 3,
    "question": "(1)～(4)はある障害の発生から本格的な対応までの一連の活動である。(1)～(4)の各活動とそれに対応するITILの管理プロセスの組合せのうち，適切なものはどれか。\n\n(1)　利用者からサービスデスクに“特定の入力操作が拒否される”という連絡があったので，別の入力操作による回避方法を利用者に伝えた。\n\n(2)　原因を開発チームで追究した結果，アプリケーションプログラムに不具合があることが分かった。\n(3)　障害の原因となったアプリケーションプログラムの不具合を改修する必要があるのかどうか，改修した場合に不具合箇所以外に影響が出る心配はないかどうかについて，関係者を集めて確認し，改修することを決定した。\n\n(4)　改修したアプリケーションプログラムの稼働環境への適用については，利用者への周知，適用手順及び失敗時の切戻し手順の確認など，十分に事前準備を行った。",
    "choices": {
      "ア": "(1)：インシデント管理 / (2)：問題管理 / (3)：変更管理 / (4)：リリース管理及び展開管理",
      "イ": "(1)：インシデント管理 / (2)：問題管理 / (3)：リリース管理及び展開管理 / (4)：変更管理",
      "ウ": "(1)：問題管理 / (2)：インシデント管理 / (3)：変更管理 / (4)：リリース管理及び展開管理",
      "エ": "(1)：問題管理 / (2)：インシデント管理 / (3)：リリース管理及び展開管理 / (4)：変更管理"
    },
    "answer": "ア",
    "explanation": "回避策によるサービスの早期復旧はインシデント管理、原因の究明は問題管理です。改修の影響評価と承認は変更管理で行い、承認された改修を稼働環境へ移す準備はリリース管理及び展開管理で行います。",
    "choiceExplanations": {
      "ア": "早期復旧、原因究明、変更の承認、本番への適用準備の各活動を、それぞれのプロセスに対応させています。",
      "イ": "前半2つは正しい対応です。後半は改修の決定が変更管理、本番適用の準備がリリース管理及び展開管理です。",
      "ウ": "後半2つは正しい対応です。最初の回避策の案内は早期復旧、次の不具合特定は原因究明の作業です。",
      "エ": "回避策の提示と原因究明の順、改修の承認と本番適用準備の順を、いずれも逆に対応付けています。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 情報セキュリティスペシャリスト試験 午前II 問24（表示用に体裁を調整）",
    "license": "IPA-public"
  },
  {
    "id": "sc-2011h-am2-q25",
    "exam": "sc",
    "session": "am2",
    "year": 2011,
    "season": "spring",
    "qNumber": 25,
    "type": "multiple-choice",
    "category": "システム監査",
    "topicTags": [
      "コントロールトータル",
      "インタフェース統制"
    ],
    "difficulty": 3,
    "question": "入出金管理システムから出力された入金データファイルを，売掛金管理システムが読み込んでマスタファイルを更新する。入出金管理システムから売掛金管理システムへのデータ受渡しの正確性及び網羅性を確保するコントロールはどれか。",
    "choices": {
      "ア": "売掛金管理システムにおける入力データと出力結果とのランツーランコントロール",
      "イ": "売掛金管理システムのマスタファイル更新におけるタイムスタンプ機能",
      "ウ": "入金額及び入金データ件数のコントロールトータルのチェック",
      "エ": "入出金管理システムへの入力のエディットバリデーションチェック"
    },
    "answer": "ウ",
    "explanation": "受渡しの前後で入金金額の合計とデータ件数を突合すれば、受渡しに伴う欠落、重複、金額の食い違いを検出する手がかりになります。送出側と受入側の両方で集計するのがポイントです。",
    "choiceExplanations": {
      "ア": "売掛金管理システム内の入力・出力の照合には役立ちますが、送出側から受入側へ渡ったデータの突合がありません。",
      "イ": "タイムスタンプは更新時刻の記録に使えますが、移送した金額と件数が一致するかは分かりません。",
      "ウ": "入金額の合計と件数を送る側と受ける側で照合するので、受渡し時の欠落や重複を検出できます。",
      "エ": "入力値の形式や範囲を検査する統制です。入力後に別システムへ渡したデータに欠落がないかは確認できません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/ug65p90000003ya2-att/2011h23tokubetsu_sc_am2_ans.pdf",
    "sourceAttribution": "出典：情報処理推進機構（IPA）平成23年度特別試験 情報セキュリティスペシャリスト試験 午前II 問25（表示用に体裁を調整）",
    "license": "IPA-public"
  }
];
