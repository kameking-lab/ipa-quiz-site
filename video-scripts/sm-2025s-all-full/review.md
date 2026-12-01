# review (sm-2025s-all-full)

## 1回目: FAIL（残存は data/questions 側の正答誤り1件のみ。台本側では直せない）
53問を点検。**問題データとの正答不一致が1件あるため、総合判定はFAIL**です。発話自体は公式正答に一致しています。

- **午前Ⅱ問7：正答情報の不整合**
  - [問題データ](/home/user/ipa-quiz-site/data/questions/sm/by-year/2025-spring-am2.ts:181)と[台本の `answer_official_label`](/home/user/ipa-quiz-site/video-scripts/sm-2025s-all-full/reading/sm-2025h-am2-q7.json:31)は「エ」。
  - [正解発話](/home/user/ipa-quiz-site/video-scripts/sm-2025s-all-full/reading/sm-2025h-am2-q7.json:130)・解説の正誤判定は「ウ」。
  - [IPA公式解答](https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07h_sm_am2_ans.pdf)も「ウ」。したがって、**発話を「エ」に直すべき問題ではなく、データ側の誤りと台本内の不整合**です。台本には事情の注記があります。

残る52問は正答一致。対象53問の発話には、原文の読み落とし、意味が変わる読み替え、説明を伴わない画面依存表現、公式正答と矛盾する解説は見つかりませんでした。

午前Ⅱ問6・19は既定の対象一覧で除外済みのため、今回の53問の読み落としには数えていません。無音は対象外。ファイル変更なし。

FAIL
## 監督メモ
- sm-2025h-am2-q7: データ エ／公式 ウ（K-5 入力不一致）。データ変更は禁止のため据え置き、この1問は合成停止対象。データ修正後に再生成・再レビューが必要。他52問は問題なし。
