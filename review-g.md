# pol17 台本点検記録

2026年12月2日。`cx/old03-20261201` と `cx/old04-20261201` を衝突なく統合した。G の対象は46 unit の2,611問で、853問の台本を修正した。台本を作成する前に保留となった16問は各 manifest の記録を引き継いだ。

## 修正の内訳

複数項目を直した問は、該当する各項目に数えている。

| 項目 | 問数 | 主な修正 |
| --- | ---: | --- |
| 問い直し | 815 | 主題、法令名、正誤の向き、選ぶ数、計算の条件を補った。複数選択と組み合わせ1つの区別を修正した。 |
| 選択肢の振り返りと理由 | 54 | 判断に効く原文の箇所を言い直し、正誤の理由を説明した。個数問題は該当する記述を判定した上で、同じ理由で除ける数をまとめた。 |
| 英字や記号の読み | 112 | 原表記に読みと役割を対応付けた。 |
| 発話の分断 | 50 | 略語の重複、語の途中の読点、未変換の英字や単位などを整えた。 |
| まとめ | 104 | 公式正答の再掲などを、次の問題にも使える判断の観点に直した。 |
| 解説スライド | 9 | 既存の発話に合わせて比較表や途中式を整理し、計算で使う数値と単位を `pinned_numbers` に置いた。 |

## 照合

- 全2,611問で、公式原文・正答ラベル・`title`／`prompt`／`condition`／`choice` などの既存発話とセグメントIDを統合時の版と比較した。本文と全肢への参照、全肢の説明と `covered_by`、正答の判定、問い直しの60字上限、図表スライドとセグメントの対応、計算スライドの `pinned_numbers` を機械検査し、不一致は0件だった。記述式の計算2問は、選択肢に代えて公式の数値解答に説明を対応付けた。
- 正答ラベルは `origin/main` の `9a33db917c7882a4f00fe419ed9aa5ec5a32563c` にある問題データで2,587問が一致した。介護支援専門員の2023年問2〜25は問題データの正答欄が空欄のため、千葉県公開の第26回正答表で照合した。同表ではこの24問を含む60問すべてが一致した。 [第26回介護支援専門員実務研修受講試験の正答表](https://www.pref.chiba.lg.jp/koufuku/kaigohoken/service/documents/r5seitoubangou.pdf)
- CFPの金融資産運用設計は、共通の財務表で自己資本と有利子負債の定義を確認し、指示どおり百万円未満を切り捨てて再計算した。純利益50,823百万円、投下資本営業利益率7.13%、株式益利回り6.25%、配当利回り3.12%を得た。 [2026年度第1回の公式問題](https://www.jafp.or.jp/aim/cfp/cfp_exam/files/2026_01_CFP01_q.pdf)
- CGの画面占有率は図のマス数を確認し、面積は6マスを144マスで割って約4.2%、高さは3マスを9マスで割って約33.3%とした。画像の中央値は、25画素のうち画素値1〜3が12個なので、13番目の画素値4だった。 [CGクリエイター検定の公式問題](https://www.cgarts.or.jp/static/past_download/past_download_files/pdf/2025/b/exp_cc_25b.pdf) [CGエンジニア検定の公式問題](https://www.cgarts.or.jp/static/past_download/past_download_files/pdf/2025/b/bas_cg_25b.pdf)

## 文章の確認候補

全2,611問に機械検査を実施し、文章の個別確認は修正箇所を中心に設問と読み比べた。各 `check.json` の `pol17.editorial_review_candidates` に、まとめと理由の同文反復候補2,193問、英字を含む発話候補104問、図の参照候補4問を残した。文字列による検出には、判断の要点を意図的に再掲したまとめ、発音を指定済みの語、「構図です」「施工図で」なども含まれる。

編集対象外の発話では、たとえば `chori-kanagawa-2024-round2-gakka-q1` の本文が空欄Aを「アンペア」と読む。Gで指定された `ask` では「空欄エー、ビー、シー」と言い直した。元から図表や文章の追加確認が必要と記録されていた12 unit の `PARTIAL` 判定を継承した。今回は台本段階の検査で、合成音声、字幕、描画後のスライドは未検証。

## unit ごとの件数

| unit | 点検 | 修正 | 保留 |
| --- | ---: | ---: | ---: |
| `caremanager-2021a-gakka-full` | 60 | 56 | 0 |
| `caremanager-2022a-gakka-full` | 60 | 56 | 0 |
| `caremanager-2023a-gakka-full` | 60 | 51 | 0 |
| `cfp-2026-round1-all-full` | 100 | 77 | 0 |
| `cfp-3-2026-round1-gakka-full` | 50 | 29 | 0 |
| `cfp-5-2026-round1-gakka-full` | 50 | 37 | 0 |
| `cfp-realestate-2026-round1-gakka-full` | 50 | 38 | 0 |
| `cfp-souzoku-2026-round1-gakka-full` | 50 | 44 | 0 |
| `cg-creator-basic-2025l-gakka-full` | 40 | 22 | 0 |
| `cg-creator-expert-2025l-gakka-full` | 40 | 20 | 0 |
| `cg-engineer-basic-2025l-gakka-full` | 40 | 23 | 0 |
| `cg-engineer-expert-2025l-gakka-full` | 40 | 15 | 0 |
| `chiiki-ryoko-2023a-all-full` | 59 | 55 | 0 |
| `chiiki-ryoko-2024a-all-full` | 59 | 54 | 0 |
| `chiiki-ryoko-2025a-all-full` | 59 | 59 | 0 |
| `chikuro1-2023e-gakka-full` | 50 | 30 | 0 |
| `chikuro1-2024e-gakka-full` | 50 | 28 | 0 |
| `chikuro2-2023e-gakka-full` | 50 | 26 | 0 |
| `chikuro2-2024e-gakka-full` | 50 | 25 | 0 |
| `chintai-2022a-gakka-full` | 49 | 9 | 1 |
| `chintai-2023a-gakka-full` | 49 | 15 | 1 |
| `chintai-2024a-gakka-full` | 50 | 10 | 0 |
| `chizai2-2026s-all-full` | 80 | 4 | 0 |
| `chizai3-2025a-all-full` | 59 | 8 | 1 |
| `chizai3-2025j-all-full` | 59 | 5 | 1 |
| `chizai3-2026s-all-full` | 60 | 6 | 0 |
| `chori-center-2022a-gakka-full` | 58 | 2 | 2 |
| `chori-center-2023a-gakka-full` | 59 | 1 | 1 |
| `chori-center-2024a-gakka-full` | 59 | 3 | 1 |
| `chori-ehime-2022a-gakka-full` | 60 | 3 | 0 |
| `chori-ehime-2023a-gakka-full` | 60 | 1 | 0 |
| `chori-ehime-2024a-gakka-full` | 60 | 4 | 0 |
| `chori-gunma-2023a-gakka-full` | 60 | 4 | 0 |
| `chori-gunma-2024a-gakka-full` | 59 | 4 | 1 |
| `chori-gunma-2025a-gakka-full` | 60 | 3 | 0 |
| `chori-hokkaido-2023a-gakka-full` | 60 | 5 | 0 |
| `chori-hokkaido-2024a-gakka-full` | 58 | 2 | 2 |
| `chori-hokkaido-2025a-gakka-full` | 60 | 2 | 0 |
| `chori-kanagawa-2024-round1-gakka-full` | 60 | 1 | 0 |
| `chori-kanagawa-2024-round2-gakka-full` | 60 | 1 | 0 |
| `chori-kanagawa-2025a-gakka-full` | 59 | 5 | 1 |
| `chori-kansai-2023a-gakka-full` | 58 | 2 | 2 |
| `chori-kansai-2024a-gakka-full` | 59 | 2 | 1 |
| `chori-kansai-2025a-gakka-full` | 60 | 2 | 0 |
| `chori-nagano-2024a-gakka-full` | 60 | 1 | 0 |
| `chori-nagano-2025a-gakka-full` | 59 | 3 | 1 |
