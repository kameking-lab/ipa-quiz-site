import type { Question } from "@/lib/questions/types";

export const SG_2018_AUTUMN_PM_QUESTIONS: Question[] = [
  {
    "id": "sg-2018a-pm-q1",
    "exam": "sg",
    "year": 2018,
    "season": "autumn",
    "session": "pm",
    "qNumber": 1,
    "type": "descriptive",
    "category": "セキュリティ管理",
    "topicTags": [
      "インターネットバンキング",
      "内部不正"
    ],
    "difficulty": 4,
    "question": "インターネットを利用した振込業務の情報セキュリティリスク",
    "answer": "問1    設問1              ア\n      設問2              イ\n      設問3      (1)    ａ     オ\n                     (2)    ｂ     ウ\n      設問4      (1)         ウ\n                     (2)         オ\n      設問5      (1)         ウ\n                     (2)    ｃ     エ\n                     (3)    ｄ     ウ\n                     (4)    ｅ     ウ\n                     (5)    ｆ     ウ",
    "modelAnswer": "```text\n問1    設問1              ア\n      設問2              イ\n      設問3      (1)    ａ     オ\n                     (2)    ｂ     ウ\n      設問4      (1)         ウ\n                     (2)         オ\n      設問5      (1)         ウ\n                     (2)    ｃ     エ\n                     (3)    ｄ     ウ\n                     (4)    ｅ     ウ\n                     (5)    ｆ     ウ\n```",
    "explanation": "証明書と秘密鍵をICカードに格納すると、振込に使うPCがマルウェアに感染した場合の秘密鍵の漏えいリスクを下げられます。証明書の更新や利用者の認証情報は引き続き必要です。口座変更を知らせるメールは、文面や見た目だけで判断せず、既知の電話番号で取引先に確認します。取引先口座マスタの登録・変更と振込依頼にはそれぞれワークフローを設け、申請と承認の権限を分けます。承認者を同じ人にそろえたり、確認方法を規程に書いたりするだけでは、申請者による無承認の操作を仕組みで止められません。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-official/sg/2018-autumn-pm/p03.webp",
      "/questions/ipa-official/sg/2018-autumn-pm/p04.webp",
      "/questions/ipa-official/sg/2018-autumn-pm/p05.webp",
      "/questions/ipa-official/sg/2018-autumn-pm/p06.webp",
      "/questions/ipa-official/sg/2018-autumn-pm/p07.webp",
      "/questions/ipa-official/sg/2018-autumn-pm/p08.webp",
      "/questions/ipa-official/sg/2018-autumn-pm/p09.webp",
      "/questions/ipa-official/sg/2018-autumn-pm/p10.webp",
      "/questions/ipa-official/sg/2018-autumn-pm/p11.webp",
      "/questions/ipa-official/sg/2018-autumn-pm/p12.webp",
      "/questions/ipa-official/sg/2018-autumn-pm/p13.webp",
      "/questions/ipa-official/sg/2018-autumn-pm/p14.webp",
      "/questions/ipa-official/sg/2018-autumn-pm/p15.webp",
      "/questions/ipa-official/sg/2018-autumn-pm/p16.webp"
    ],
    "imageAltTexts": [
      "2018年度秋期 情報セキュリティマネジメント 午後 問1 インターネットを利用した振込業務の情報セキュリティリスク（公式問題PDF 3ページ）",
      "2018年度秋期 情報セキュリティマネジメント 午後 問1 インターネットを利用した振込業務の情報セキュリティリスク（公式問題PDF 4ページ）",
      "2018年度秋期 情報セキュリティマネジメント 午後 問1 インターネットを利用した振込業務の情報セキュリティリスク（公式問題PDF 5ページ）",
      "2018年度秋期 情報セキュリティマネジメント 午後 問1 インターネットを利用した振込業務の情報セキュリティリスク（公式問題PDF 6ページ）",
      "2018年度秋期 情報セキュリティマネジメント 午後 問1 インターネットを利用した振込業務の情報セキュリティリスク（公式問題PDF 7ページ）",
      "2018年度秋期 情報セキュリティマネジメント 午後 問1 インターネットを利用した振込業務の情報セキュリティリスク（公式問題PDF 8ページ）",
      "2018年度秋期 情報セキュリティマネジメント 午後 問1 インターネットを利用した振込業務の情報セキュリティリスク（公式問題PDF 9ページ）",
      "2018年度秋期 情報セキュリティマネジメント 午後 問1 インターネットを利用した振込業務の情報セキュリティリスク（公式問題PDF 10ページ）",
      "2018年度秋期 情報セキュリティマネジメント 午後 問1 インターネットを利用した振込業務の情報セキュリティリスク（公式問題PDF 11ページ）",
      "2018年度秋期 情報セキュリティマネジメント 午後 問1 インターネットを利用した振込業務の情報セキュリティリスク（公式問題PDF 12ページ）",
      "2018年度秋期 情報セキュリティマネジメント 午後 問1 インターネットを利用した振込業務の情報セキュリティリスク（公式問題PDF 13ページ）",
      "2018年度秋期 情報セキュリティマネジメント 午後 問1 インターネットを利用した振込業務の情報セキュリティリスク（公式問題PDF 14ページ）",
      "2018年度秋期 情報セキュリティマネジメント 午後 問1 インターネットを利用した振込業務の情報セキュリティリスク（公式問題PDF 15ページ）",
      "2018年度秋期 情報セキュリティマネジメント 午後 問1 インターネットを利用した振込業務の情報セキュリティリスク（公式問題PDF 16ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-official/sg/2018-autumn-pm/q1-answer-p01.webp"
    ],
    "answerImageAltTexts": [
      "問1の公式解答例（1ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_sg_pm_qs.pdf#page=3",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_sg_pm_ans.pdf#page=1",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）「2018年度秋期 情報セキュリティマネジメント 午後」",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "sg-2018a-pm-q2",
    "exam": "sg",
    "year": 2018,
    "season": "autumn",
    "session": "pm",
    "qNumber": 2,
    "type": "descriptive",
    "category": "セキュリティ管理",
    "topicTags": [
      "リスク対応",
      "ソフトウェア管理"
    ],
    "difficulty": 4,
    "question": "リスク対応策の検討",
    "answer": "問2    設問1      (1)         ア\n                     (2)         エ\n                     (3)    ａ     ア\n                ｂ     キ\n                     (4)         アウ\n                     (5)        アイウ\n                     (6)    ｃ     イ\n                ｄ     キ\n                ｅ     オ\n                ｆ     ア\n                     (7)    ｇ     イ",
    "modelAnswer": "```text\n問2    設問1      (1)         ア\n                     (2)         エ\n                     (3)    ａ     ア\n                ｂ     キ\n                     (4)         アウ\n                     (5)        アイウ\n                     (6)    ｃ     イ\n                ｄ     キ\n                ｅ     オ\n                ｆ     ア\n                     (7)    ｇ     イ\n```",
    "explanation": "既知の高リスクソフトの起動を止めるには禁止リストが使えます。ただし、新たに出た高リスクソフトはリストを更新するまで対象外です。許可リストは登録済みのものだけを動かせますが、安全性の判断と検証の工数が掛かり、承認待ちが業務に影響します。バックアップでは日次の増分で失う期間を短くし、遠隔地保管で同じ災害による喪失を避け、失敗時は管理者に通知します。復元の確認は本番データを消さず、別環境で復元して対象ファイルと比較します。ECサイトの決済機能を変更し、カード情報を自社で保持しないようにする対策は、カード決済を続けながら保有に伴うリスクを減らします。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-official/sg/2018-autumn-pm/p17.webp",
      "/questions/ipa-official/sg/2018-autumn-pm/p18.webp",
      "/questions/ipa-official/sg/2018-autumn-pm/p19.webp",
      "/questions/ipa-official/sg/2018-autumn-pm/p20.webp",
      "/questions/ipa-official/sg/2018-autumn-pm/p21.webp",
      "/questions/ipa-official/sg/2018-autumn-pm/p22.webp",
      "/questions/ipa-official/sg/2018-autumn-pm/p23.webp",
      "/questions/ipa-official/sg/2018-autumn-pm/p24.webp",
      "/questions/ipa-official/sg/2018-autumn-pm/p25.webp",
      "/questions/ipa-official/sg/2018-autumn-pm/p26.webp"
    ],
    "imageAltTexts": [
      "2018年度秋期 情報セキュリティマネジメント 午後 問2 リスク対応策の検討（公式問題PDF 17ページ）",
      "2018年度秋期 情報セキュリティマネジメント 午後 問2 リスク対応策の検討（公式問題PDF 18ページ）",
      "2018年度秋期 情報セキュリティマネジメント 午後 問2 リスク対応策の検討（公式問題PDF 19ページ）",
      "2018年度秋期 情報セキュリティマネジメント 午後 問2 リスク対応策の検討（公式問題PDF 20ページ）",
      "2018年度秋期 情報セキュリティマネジメント 午後 問2 リスク対応策の検討（公式問題PDF 21ページ）",
      "2018年度秋期 情報セキュリティマネジメント 午後 問2 リスク対応策の検討（公式問題PDF 22ページ）",
      "2018年度秋期 情報セキュリティマネジメント 午後 問2 リスク対応策の検討（公式問題PDF 23ページ）",
      "2018年度秋期 情報セキュリティマネジメント 午後 問2 リスク対応策の検討（公式問題PDF 24ページ）",
      "2018年度秋期 情報セキュリティマネジメント 午後 問2 リスク対応策の検討（公式問題PDF 25ページ）",
      "2018年度秋期 情報セキュリティマネジメント 午後 問2 リスク対応策の検討（公式問題PDF 26ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-official/sg/2018-autumn-pm/q2-answer-p01.webp"
    ],
    "answerImageAltTexts": [
      "問2の公式解答例（1ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_sg_pm_qs.pdf#page=17",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_sg_pm_ans.pdf#page=1",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）「2018年度秋期 情報セキュリティマネジメント 午後」",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  },
  {
    "id": "sg-2018a-pm-q3",
    "exam": "sg",
    "year": 2018,
    "season": "autumn",
    "session": "pm",
    "qNumber": 3,
    "type": "descriptive",
    "category": "セキュリティ管理",
    "topicTags": [
      "訓練",
      "インシデント対応"
    ],
    "difficulty": 4,
    "question": "標的型メール攻撃への対応訓練",
    "answer": "問3    設問1              ケ\n      設問2      (1)         エ\n                     (2)    ａ     ウ\n                          順不同\n                ｂ     キ\n      設問3              エ\n      設問4      (1)         エ\n                     (2)         ア\n                     (3)    ｃ     カ\n                ｄ     オ",
    "modelAnswer": "```text\n問3    設問1              ケ\n      設問2      (1)         エ\n                     (2)    ａ     ウ\n                          順不同\n                ｂ     キ\n      設問3              エ\n      設問4      (1)         エ\n                     (2)         ア\n                     (3)    ｃ     カ\n                ｄ     オ\n```",
    "explanation": "訓練結果では、添付ファイルを開いた人数だけでなく、不審だと気付いた後の行動も見ます。添付ファイルを付けたまま社内へ転送すると他の人も開くおそれがあるので、指定された窓口への報告手順を周知します。無料の外部検査サービスにファイルを送ると、添付ファイルに含まれる社内情報を外部に渡すおそれがあります。研修で判断と報告を改善し、技術対策と役割を分けます。訓練を繰り返す際は、同じ文面を覚えた結果と、不審なメールを見分ける力とを区別して評価します。",
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-official/sg/2018-autumn-pm/p27.webp",
      "/questions/ipa-official/sg/2018-autumn-pm/p28.webp",
      "/questions/ipa-official/sg/2018-autumn-pm/p29.webp",
      "/questions/ipa-official/sg/2018-autumn-pm/p30.webp",
      "/questions/ipa-official/sg/2018-autumn-pm/p31.webp",
      "/questions/ipa-official/sg/2018-autumn-pm/p32.webp",
      "/questions/ipa-official/sg/2018-autumn-pm/p33.webp",
      "/questions/ipa-official/sg/2018-autumn-pm/p34.webp",
      "/questions/ipa-official/sg/2018-autumn-pm/p35.webp",
      "/questions/ipa-official/sg/2018-autumn-pm/p36.webp",
      "/questions/ipa-official/sg/2018-autumn-pm/p37.webp"
    ],
    "imageAltTexts": [
      "2018年度秋期 情報セキュリティマネジメント 午後 問3 標的型メール攻撃への対応訓練（公式問題PDF 27ページ）",
      "2018年度秋期 情報セキュリティマネジメント 午後 問3 標的型メール攻撃への対応訓練（公式問題PDF 28ページ）",
      "2018年度秋期 情報セキュリティマネジメント 午後 問3 標的型メール攻撃への対応訓練（公式問題PDF 29ページ）",
      "2018年度秋期 情報セキュリティマネジメント 午後 問3 標的型メール攻撃への対応訓練（公式問題PDF 30ページ）",
      "2018年度秋期 情報セキュリティマネジメント 午後 問3 標的型メール攻撃への対応訓練（公式問題PDF 31ページ）",
      "2018年度秋期 情報セキュリティマネジメント 午後 問3 標的型メール攻撃への対応訓練（公式問題PDF 32ページ）",
      "2018年度秋期 情報セキュリティマネジメント 午後 問3 標的型メール攻撃への対応訓練（公式問題PDF 33ページ）",
      "2018年度秋期 情報セキュリティマネジメント 午後 問3 標的型メール攻撃への対応訓練（公式問題PDF 34ページ）",
      "2018年度秋期 情報セキュリティマネジメント 午後 問3 標的型メール攻撃への対応訓練（公式問題PDF 35ページ）",
      "2018年度秋期 情報セキュリティマネジメント 午後 問3 標的型メール攻撃への対応訓練（公式問題PDF 36ページ）",
      "2018年度秋期 情報セキュリティマネジメント 午後 問3 標的型メール攻撃への対応訓練（公式問題PDF 37ページ）"
    ],
    "answerImageUrls": [
      "/questions/ipa-official/sg/2018-autumn-pm/q3-answer-p01.webp"
    ],
    "answerImageAltTexts": [
      "問3の公式解答例（1ページ）"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_sg_pm_qs.pdf#page=27",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000f01f-att/2018h30a_sg_pm_ans.pdf#page=1",
    "sourceAttribution": "出典：独立行政法人情報処理推進機構（IPA）「2018年度秋期 情報セキュリティマネジメント 午後」",
    "license": "IPA-public",
    "lastUpdated": "2026-11-19"
  }
];
