# review: kangoshi-2025a-am-full

## 1回目（PASS）
**PASS（警告あり）**。対象119問を、指定のR5合意案と `data/questions` に照らして点検しました。

| 点検項目 | 判定 |
|---|---|
| 原文の読み落とし | PASS |
| 意味が変わる読み替え・保護語・数値・選択肢の対応 | PASS |
| 画面依存の言い方 | PASS。図の5問には案内と内容説明あり |
| 正答・解説と問題データの正答との一致 | PASS |
| title の形式・名詞句・禁止内容 | PASS。話題名は最長13字 |
| ask の文字数・正誤を分ける語・法令名 | PASS。最長39字 |

不合格事項は見つかりませんでした。問80の「4または5」、問90の数値解答「42」も一致しています。問32は問題データ・manifestとも対象外で、台本の欠落には数えていません。

問題点は以下の警告です。意味や正答は変わらないため、FAILにはしません。

- **病名の重複読み**：[問51](/home/user/ipa-quiz-site/video-scripts/kangoshi-2025a-am-full/reading/kangoshi-2025-annual-am-q51.json:51)の「慢性閉塞性肺疾患」が重複。[問58](/home/user/ipa-quiz-site/video-scripts/kangoshi-2025a-am-full/reading/kangoshi-2025-annual-am-q58.json:51)は「脳梗塞、脳梗塞」。
- **区切りなしの重複読み**：[問100](/home/user/ipa-quiz-site/video-scripts/kangoshi-2025a-am-full/reading/kangoshi-2025-annual-am-q100.json:116)、[問101](/home/user/ipa-quiz-site/video-scripts/kangoshi-2025a-am-full/reading/kangoshi-2025-annual-am-q101.json:111)、[問102](/home/user/ipa-quiz-site/video-scripts/kangoshi-2025a-am-full/reading/kangoshi-2025-annual-am-q102.json:111)に「レビー小体型認知症レビー小体型認知症」。
- **不自然な説明**：[問104](/home/user/ipa-quiz-site/video-scripts/kangoshi-2025a-am-full/reading/kangoshi-2025-annual-am-q104.json:293)の「痰の粘稠度を保たないため」は意図が伝わりにくい表現です。

無音・合成後の読み・映像は対象外です。ファイル変更はしていません。
## 監督役の記録
- PASS。修正なし。警告：問51・58・100〜102の語の重複読み、問104の不自然な説明。問32は対象外。

## rev38

- 対象119問の正答発表、理由、まとめ、肢別解説を改稿し、全問に要点図表を追加した。問90の滴下数と問99の水分の目安は、問題文の値から計算した。
- 公式の正答値表と全119問を照合し、正答と正答前の読み上げを維持した。問80は4番・5番のいずれか一方、問90は42滴/分。問32は対象外。
- 問104の水分制限の理由を言い換えた。正答前の問51・58・100〜102で報告済みの病名の重複読みは、既存原稿を保持した。
