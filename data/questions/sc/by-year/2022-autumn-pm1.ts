import type { Question } from "@/lib/questions/types";

export const SC_QUESTIONS_2022_AUTUMN_PM1: Question[] = [
  {
    "id": "sc-2022a-pm1-q1",
    "exam": "sc",
    "year": 2022,
    "season": "autumn",
    "session": "pm1",
    "qNumber": 1,
    "type": "descriptive",
    "category": "午後記述",
    "topicTags": [
      "IoT",
      "脆弱性対策",
      "DNS"
    ],
    "difficulty": 4,
    "question": "問1　IoT製品の開発に関する次の記述を読んで，設問に答えよ。",
    "answer": "設問                解答例・解答の要点                 備考\n設問１(1)  a  DNS キャッシュポイズニング\n        (2)  b エ\n        (3) 権威DNS サーバからの応答よりも早く到達する。\n        (4) サーバ証明書を検証し，通信相手がW サーバであることを確認する実装\n        (5)  c コードサイニング\n 設問２     d シェルが実行するコマンドをパラメータで不正に指定できて\n設問３(1) 攻撃リクエストをPOST メソッドで送信させるスクリプトを含むページを表示\n      させる仕組み\n        (2)  e 推測困難である\n 設問４  脆弱性A ア\n       脆弱性B オ",
    "modelAnswer": "IPA公式解答例\n\n```text\n設問                解答例・解答の要点                 備考\n設問１(1)  a  DNS キャッシュポイズニング\n        (2)  b エ\n        (3) 権威DNS サーバからの応答よりも早く到達する。\n        (4) サーバ証明書を検証し，通信相手がW サーバであることを確認する実装\n        (5)  c コードサイニング\n 設問２     d シェルが実行するコマンドをパラメータで不正に指定できて\n設問３(1) 攻撃リクエストをPOST メソッドで送信させるスクリプトを含むページを表示\n      させる仕組み\n        (2)  e 推測困難である\n 設問４  脆弱性A ア\n       脆弱性B オ\n```",
    "explanation": "**設問1　行き先と届いたファイルの両方を確かめる**\nDNSが返した番号だけで更新先を信じると、偽の接続先を案内されたときに気付けません。サーバ証明書で、接続する相手が本当にWサーバか確認します。ファームウェアは機器の中で動くソフトです。届いたファームウェアそのものには、発行元を確かめるコード署名を使います。\n\n**設問2～4　入力を受け取る場所を守る**\n外から来た文字をOSの命令として処理しない作りにします。ブラウザ経由の操作も、通信の種類をPOSTに変えただけでは本人の意思によるものと確認できません。第三者が予測しにくい確認用の値を、正規の利用者の操作と結び付けてサーバで確かめます。被害がつながる場合は、ある弱点を直すと後のどの危険を減らせるかも考えます。\n\n出典：IPA公式問題 https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt80000008smf-att/2022r04a_sc_pm1_qs.pdf\n公式解答例 https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt80000008smf-att/2022r04a_sc_pm1_ans.pdf",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-plan5-qb8/2022r04a_sc_pm1-p2.webp",
      "/questions/ipa-plan5-qb8/2022r04a_sc_pm1-p3.webp",
      "/questions/ipa-plan5-qb8/2022r04a_sc_pm1-p4.webp",
      "/questions/ipa-plan5-qb8/2022r04a_sc_pm1-p5.webp",
      "/questions/ipa-plan5-qb8/2022r04a_sc_pm1-p6.webp",
      "/questions/ipa-plan5-qb8/2022r04a_sc_pm1-p7.webp"
    ],
    "imageAltTexts": [
      "2022年秋期 SC 問1 本文・図表・設問（公式PDF 2ページ）",
      "2022年秋期 SC 問1 本文・図表・設問（公式PDF 3ページ）",
      "2022年秋期 SC 問1 本文・図表・設問（公式PDF 4ページ）",
      "2022年秋期 SC 問1 本文・図表・設問（公式PDF 5ページ）",
      "2022年秋期 SC 問1 本文・図表・設問（公式PDF 6ページ）",
      "2022年秋期 SC 問1 本文・図表・設問（公式PDF 7ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-plan5-qb8/sc-2022a-pm1-q1-answer-1.webp"
    ],
    "answerImageAltTexts": [
      "sc-2022a-pm1-q1 IPA公式解答例 1（解答表・図）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt80000008smf-att/2022r04a_sc_pm1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt80000008smf-att/2022r04a_sc_pm1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18"
  },
  {
    "id": "sc-2022a-pm1-q2",
    "exam": "sc",
    "year": 2022,
    "season": "autumn",
    "session": "pm1",
    "qNumber": 2,
    "type": "descriptive",
    "category": "午後記述",
    "topicTags": [
      "インシデント対応",
      "ログ分析",
      "アクセス制御"
    ],
    "difficulty": 4,
    "question": "問2　脆弱性に起因するセキュリティインシデントへの対応に関する次の記述を読んで，設問に答えよ。",
    "answer": "設問                解答例・解答の要点                 備考\n 設問１     a  a3.b3.c3.d3\n設問２(1) run プロセスの親プロセスがT ソフトのプロセスであるから\n        (2)  b  13:04:32\n             c  13:05:50\n             d  a8.b8.c8.d8\n             e  LDAP\n             f  JExp\n設問３(1) ログ出力処理する文字列中に攻撃文字列が含まれれば悪用可能だから\n        (2) 会員サーバからインターネット宛てのLDAP 通信が許可されていないから\n 設問４     g 予約サーバ\n             h  SNS 投稿用のサーバのURL\n             i 全て",
    "modelAnswer": "IPA公式解答例\n\n```text\n設問                解答例・解答の要点                 備考\n 設問１     a  a3.b3.c3.d3\n設問２(1) run プロセスの親プロセスがT ソフトのプロセスであるから\n        (2)  b  13:04:32\n             c  13:05:50\n             d  a8.b8.c8.d8\n             e  LDAP\n             f  JExp\n設問３(1) ログ出力処理する文字列中に攻撃文字列が含まれれば悪用可能だから\n        (2) 会員サーバからインターネット宛てのLDAP 通信が許可されていないから\n 設問４     g 予約サーバ\n             h  SNS 投稿用のサーバのURL\n             i 全て\n```",
    "explanation": "**設問1・2　どのプログラムが動かしたか**\nログは、通信や処理がいつ起きたかの記録です。プロセスは、実行中のプログラムです。runとTソフトが同時に動いたことだけでは、どちらが実行させたかは分かりません。runの親がTソフトだと記録されていれば、Tソフトがrunを起動したことが分かります。接続先や時刻と合わせて確認します。\n\n**設問3・4　外へ出る通信も制限する**\n利用者から渡るデータは、画面だけでなく記録を作る処理にも届きます。その処理を更新し、必要な通信だけを許します。会員サーバからインターネットへのLDAP通信が許可されていないことは、被害の範囲を抑えます。SNS投稿に必要なサーバだけを許す場合も、どの社内サーバがどこに接続できるかを絞ります。\n\n出典：IPA公式問題 https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt80000008smf-att/2022r04a_sc_pm1_qs.pdf\n公式解答例 https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt80000008smf-att/2022r04a_sc_pm1_ans.pdf",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-plan5-qb8/2022r04a_sc_pm1-p8.webp",
      "/questions/ipa-plan5-qb8/2022r04a_sc_pm1-p9.webp",
      "/questions/ipa-plan5-qb8/2022r04a_sc_pm1-p10.webp",
      "/questions/ipa-plan5-qb8/2022r04a_sc_pm1-p11.webp",
      "/questions/ipa-plan5-qb8/2022r04a_sc_pm1-p12.webp",
      "/questions/ipa-plan5-qb8/2022r04a_sc_pm1-p13.webp"
    ],
    "imageAltTexts": [
      "2022年秋期 SC 問2 本文・図表・設問（公式PDF 8ページ）",
      "2022年秋期 SC 問2 本文・図表・設問（公式PDF 9ページ）",
      "2022年秋期 SC 問2 本文・図表・設問（公式PDF 10ページ）",
      "2022年秋期 SC 問2 本文・図表・設問（公式PDF 11ページ）",
      "2022年秋期 SC 問2 本文・図表・設問（公式PDF 12ページ）",
      "2022年秋期 SC 問2 本文・図表・設問（公式PDF 13ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-plan5-qb8/sc-2022a-pm1-q2-answer-1.webp"
    ],
    "answerImageAltTexts": [
      "sc-2022a-pm1-q2 IPA公式解答例 1（解答表・図）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt80000008smf-att/2022r04a_sc_pm1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt80000008smf-att/2022r04a_sc_pm1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18"
  },
  {
    "id": "sc-2022a-pm1-q3",
    "exam": "sc",
    "year": 2022,
    "season": "autumn",
    "session": "pm1",
    "qNumber": 3,
    "type": "descriptive",
    "category": "午後記述",
    "topicTags": [
      "OSS",
      "サプライチェーン",
      "インシデント対応"
    ],
    "difficulty": 4,
    "question": "問3　オンラインゲーム事業者でのセキュリティインシデント対応に関する次の記述を読んで，設問に答えよ。",
    "answer": "設問                解答例・解答の要点                 備考\n設問１(1)  a  376\n        (2) prog というファイルをダウンロードし，実行する命令\n        (3)  b 一時ディレクトリ内のログ\n        (4) ゼロデイ攻撃\n設問２(1) レジストリサーバに固有のレスポンスヘッダ\n        (2) 上書きされたイメージを削除する。\n設問３(1)  c  a3.b3.c3.d3\n        (2)  d エ\n        (3) 別のIP アドレスを攻撃者が用いる場合\n        (4)  e オ",
    "modelAnswer": "IPA公式解答例\n\n```text\n設問                解答例・解答の要点                 備考\n設問１(1)  a  376\n        (2) prog というファイルをダウンロードし，実行する命令\n        (3)  b 一時ディレクトリ内のログ\n        (4) ゼロデイ攻撃\n設問２(1) レジストリサーバに固有のレスポンスヘッダ\n        (2) 上書きされたイメージを削除する。\n設問３(1)  c  a3.b3.c3.d3\n        (2)  d エ\n        (3) 別のIP アドレスを攻撃者が用いる場合\n        (4)  e オ\n```",
    "explanation": "**設問1・2　実際に動いた内容を調べる**\nコンテナは、アプリの実行に必要なものをまとめて動かす環境です。イメージはその元になる保存済みのひな形で、レジストリはそれを配る場所です。ひな形が改変されると、新しく動かした台にも被害が広がります。改変した版が再利用されないようにし、動作を調べるときは一時ファイルが消える前に記録を確保します。\n\n**設問3　1件の通信先を止める効果と限界**\n記録に現れた外部アドレスを止めれば、観測した通信は止まります。ただし接続先が変わる場合もあるので、許可する通信を絞り、危険を生んだソフトや設定も修正します。\n\n出典：IPA公式問題 https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt80000008smf-att/2022r04a_sc_pm1_qs.pdf\n公式解答例 https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt80000008smf-att/2022r04a_sc_pm1_ans.pdf",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-plan5-qb8/2022r04a_sc_pm1-p14.webp",
      "/questions/ipa-plan5-qb8/2022r04a_sc_pm1-p15.webp",
      "/questions/ipa-plan5-qb8/2022r04a_sc_pm1-p16.webp",
      "/questions/ipa-plan5-qb8/2022r04a_sc_pm1-p17.webp",
      "/questions/ipa-plan5-qb8/2022r04a_sc_pm1-p18.webp",
      "/questions/ipa-plan5-qb8/2022r04a_sc_pm1-p19.webp"
    ],
    "imageAltTexts": [
      "2022年秋期 SC 問3 本文・図表・設問（公式PDF 14ページ）",
      "2022年秋期 SC 問3 本文・図表・設問（公式PDF 15ページ）",
      "2022年秋期 SC 問3 本文・図表・設問（公式PDF 16ページ）",
      "2022年秋期 SC 問3 本文・図表・設問（公式PDF 17ページ）",
      "2022年秋期 SC 問3 本文・図表・設問（公式PDF 18ページ）",
      "2022年秋期 SC 問3 本文・図表・設問（公式PDF 19ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-plan5-qb8/sc-2022a-pm1-q3-answer-1.webp"
    ],
    "answerImageAltTexts": [
      "sc-2022a-pm1-q3 IPA公式解答例 1（解答表・図）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt80000008smf-att/2022r04a_sc_pm1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt80000008smf-att/2022r04a_sc_pm1_ans.pdf",
    "license": "IPA-public",
    "lastUpdated": "2026-11-18"
  }
];
