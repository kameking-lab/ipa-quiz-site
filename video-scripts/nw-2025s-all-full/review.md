# review (nw-2025s-all-full)

## 1回目: FAIL（残存2件。いずれも data/questions 側の正答誤りが原因で、台本側では直せない）
54問の台本を、指定のR5合意文書・`data/questions`・IPA公式正答と照合しました。**不合格は2問です。** ファイル変更はしていません。

1. **午前Ⅱ 問1：公式正答との不一致（K-5）**  
   公式正答は「エ：80」。問題データは「ア：4」で、台本の `answer_official_label` と [`reveal.choice_label`](/home/user/ipa-quiz-site/video-scripts/nw-2025s-all-full/reading/nw-2025h-am2-q1.json:158) も「ア」です。[内部判定](/home/user/ipa-quiz-site/video-scripts/nw-2025s-all-full/reading/nw-2025h-am2-q1.json:185) はアを正、エを誤としており、公式正答と逆です。

2. **午前Ⅱ 問11：公式正答との不一致（K-5）**  
   公式正答は「ア：LISTEN」。問題データは「イ：SYN-RECEIVED」で、台本の `answer_official_label` と [`reveal.choice_label`](/home/user/ipa-quiz-site/video-scripts/nw-2025s-all-full/reading/nw-2025h-am2-q11.json:143) も「イ」です。[内部判定](/home/user/ipa-quiz-site/video-scripts/nw-2025s-all-full/reading/nw-2025h-am2-q11.json:192) はアを誤、イを正としており、公式正答と逆です。

両問とも**発話では正しい公式正答とデータの不一致を説明しています**。誤答をそのまま読み上げる問題ではありませんが、正答ラベル・内部判定との不整合が残るため、R5のK-5では不合格です。[IPA公式正答](https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07h_nw_am2_ans.pdf)

収録54問では、原文の読み落とし、意味が変わる読み替え、画面を見ないと分からない言い方に、追加の不合格事項は見つかりませんでした。午前Ⅱ問8は収録定義で除外済みのため、この54問の欠落には数えていません。無音は対象外です。

FAIL
## 監督メモ
- nw-2025h-am2-q1（公式エ/データア）と nw-2025h-am2-q11（公式ア/データイ）は K-5 入力不一致。問題データ変更は禁止のため、台本は据え置き、この2問は合成停止対象。データ修正後に再生成・再レビューが必要。他52問は問題なし。
