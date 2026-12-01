# review: chusho-kigyo-shindanshi-2026a-keiei-houmu-full

## 1回目（FAIL）
**総合判定：FAIL（追加ルール違反1件）。R5の不合格項目についてはPASSです。**

指定の `origin/ops/video-script-brief:ops/video/R5-consensus.md` と問題データを使い、全25設問（問10の2設問を含む）を確認しました。

| 点検項目 | 判定 |
|---|---|
| 原文の読み落とし | PASS |
| 意味が変わる読み替え | PASS |
| 画面を見ないと分からない言い方 | PASS |
| 問題データの正答と、正解発話・解説の整合 | PASS |
| title の形式・20字以内の名詞句・禁止内容 | PASS |
| ask の60字制限・正誤を分ける語 | PASS |
| ask の法令名保持 | **FAIL：問19** |

問題点は次の1件です。

- **問19：ask から「商法」が欠落しています。**  
  [問19の台本](/home/user/ipa-quiz-site/video-scripts/chusho-kigyo-shindanshi-2026a-keiei-houmu-full/reading/chusho-kigyo-shindanshi-2026-annual-keiei-houmu-q19.json:35)の原文には「民法」と「商法の適用はなく」がありますが、ask は「民法の売買に関する記述として……」だけです。原文の法令名をaskにも保持する追加条件では不適合です。ただし、この条件は `prompt` の s003 で全文を読んでいるため、**R5の原文読み落としには該当しません**。

無音・合成音声は対象外です。公式正答との照合は、指定の問題データに収録された正答を基準にしています。ファイル変更はしていません。
## 修正後 2回目（PASS）
**PASS**。全25台本（問10の設問1・2を含む）、全100選択肢を点検し、指定範囲の問題点は見つかりませんでした。

| 点検項目 | 判定 |
|---|---|
| 原文の読み落とし | PASS。本文・条件・定義・全選択肢を保持 |
| 意味が変わる読み替え | PASS。保護語・数値・主体・選択肢の対応に問題なし |
| 画面依存の言い方 | PASS。画面を見ないと理解できない参照なし |
| 正答との食い違い | PASS。正解ラベル・発話内容・解説・`verdict` が問題データと整合 |
| title の追加ルール | PASS。全件「問N。話題名。」形式。話題名は最大10字の名詞句で、禁止表現なし |
| ask の追加ルール | PASS。最大58字。正誤を分ける語・法令名を保持 |

問10設問2の条項番号、問14の人物記号の展開、問24の英文契約の日本語訳も照合し、意味の欠落・変更は認めませんでした。

基準は指定の `origin/ops/video-script-brief:ops/video/R5-consensus.md`、正答の照合先は [問題データ](/home/user/ipa-quiz-site/data/questions/chusho-kigyo-shindanshi/2026-keiei-houmu.ts) です。公式PDFとの独立照合と音声検査は対象外です。ファイル変更はありません。
## 監督役の記録
- 問19の ask に民法・商法を残すよう修正済み（58字）。警告2件（条約見出しの読み替え、英文の日本語訳）は check.json に記録。
