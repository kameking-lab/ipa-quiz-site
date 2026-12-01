# レビュー結果 (kankoji2-2026l-gakka-full)
## 1回目（FAIL → 修正）
FAIL

全52問を点検。不合格は **1件**です。

- **問5：公式正答と内部判定が不一致（K-5）**  
  [公式訂正版](https://www.jctc.jp/wjctcp/wp-content/uploads/2026/11/20261116k_seitou.pdf)では「3・4のいずれも正解」。台本も[解説発話](/home/user/ipa-quiz-site/video-scripts/kankoji2-2026l-gakka-full/reading/kankoji2-2026-late-gakka-q5.json:179)で「3番も正解」と説明していますが、[正答欄](/home/user/ipa-quiz-site/video-scripts/kankoji2-2026l-gakka-full/reading/kankoji2-2026-late-gakka-q5.json:39)は4のみ、[3番の内部判定](/home/user/ipa-quiz-site/video-scripts/kankoji2-2026l-gakka-full/reading/kankoji2-2026-late-gakka-q5.json:245)は `verdict: correct`・`is_official_answer: false` のままです。「誤っているもの」を選ぶ問題として、公式訂正および発話と矛盾します。問題データも正答4のみですが、R5では公式正答との不一致は警告ではなく不合格です。

問題データとの照合では、全52問の正答番号は一致。本文・全選択肢の読み落とし、意味が変わる読み替え、画面依存の言い方は見つかりませんでした。図4問は保存画像とも照合しました。

無音は対象外。公式問題PDFは取得できず、原文照合は問題データを基準としています。ファイル変更はありません。
## 2回目（PASS・警告のみ記録）
PASS

全52問を点検。問題データを原文の基準とした台本検査では、不合格に該当する問題は見つかりませんでした。

- 原文の読み落とし：なし。
- 意味が変わる読み替え：なし。
- 画面依存の言い方：なし。図の4問にも案内と内容の説明があります。
- 正答との食い違い：なし。複数正答・二つ選択の扱いも整合しています。

記録事項： [問5の台本](/home/user/ipa-quiz-site/video-scripts/kankoji2-2026l-gakka-full/reading/kankoji2-2026-late-gakka-q5.json:173)は「3番または4番」、問題データは「4番のみ」です。ただし、台本は[公式訂正](https://www.jctc.jp/wjctcp/wp-content/uploads/2026/11/20261116k_seitou.pdf)に一致するため、不合格ではありません。

公式問題PDF本文は取得できず、原文照合は保存済み問題データと図画像の範囲です。無音は対象外。ファイル変更はしていません。

## rev37 での見直し

51問の正解発表と解説を改稿し、公式訂正版の正答表と照合した。問3の気体の温度、問30の工事日数、問41のひさしの寸法は、条件と途中の判断をスライドに固定表示した。問38は2・3・4のいずれか1つ、問49〜52は各問2つとも選ぶという正答の扱いを確認した。

問5は、公式PDFの訂正本文と正答表が「3番または4番」を示す一方、元の問題データは「4番のみ」のため、元台本を保持して合成を保留した。訂正PDFの冒頭には「No.52」の記載もあるが、直後の訂正本文が番号を明示した問5と、表の問52の組合せ（1・3）を確認した。
