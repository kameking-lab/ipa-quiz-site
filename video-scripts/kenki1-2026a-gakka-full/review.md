# 台本レビュー

指定順の56問を確認し、56問を台本化、0問を保留とした。公式正答表の該当欄と問題データから復元した選択肢ラベルを照合した。

| 確認項目 | 結果 |
| --- | --- |
| 発話の有無 | 各発話の本文を確認。合成音声の無音判定は合成後の工程。 |
| 原文の読み落とし | 本文、条件、全選択肢を原文と対応づけた。 |
| 意味が変わる読み替え | 選択肢ラベル、数値・単位、正誤の向き、範囲、例外を確認。 |
| 画面依存 | 図は要点を発話化し、表と式は判断に必要な情報を読み上げる。 |
| 正答の不一致 | 台本化した全問の正答ラベルを公式表と照合。 |

台本化した範囲の機械検査は **PASS**。[結果](check.json)

対象は同じ origin/main の一次検定ステージングに収録されていたため、ステージングデータを公式問題・正答と照合して使用した。

## rev31 の確認

- 選択解答の区分を含む全56問を[日本建設機械施工協会の正解表](https://jcmanet-shiken.jp/gijutsu-kentei-shiken/wp-content/uploads/2026/06/17_1kyu_1ji_seikai.pdf)に照合した。正解発表前の読み上げは統合時点と一致。問16・30・34・38は条件と途中式を画面に残した。
- 問2では中硬岩と硬岩の細分類、問39では従来型の前輪操舵・後輪駆動と、同径・全輪駆動の屈折式マカダムローラを区別した。問41の上層路盤の層厚も仕様書で確認した。[道路土工の岩分類](https://www.hkd.mlit.go.jp/ky/kn/dou_ken/ud49g70000001ly2-att/splaat0000003v99.pdf#page=14)・[酒井重工業のマカダムローラ資料](https://www.sakainet.co.jp/about_us/history/legend_r1.html)・[土木工事共通仕様書](https://www.mlit.go.jp/tec/r08dobokukoujikyoutsuusiyousyo/honbun03_syo02_setsu06.html)
- 問21は特定建設作業の定義のただし書、問22は建設発生木材の再資源化と処理を明示した。[騒音規制法施行令](https://laws.e-gov.go.jp/law/343CO0000000324)・[建設副産物適正処理推進要綱](https://www.qsr.mlit.go.jp/site_files/file/s_top/doboku/hikkei-kyotu13.pdf#page=16)
