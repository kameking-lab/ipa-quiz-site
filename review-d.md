# aud16 台本点検と仕上げ

2026-12-02（日本時間）。手順 D を、指定された4ブランチの収録台本に適用した。

## 点検結果

| 元ブランチ | unit | 点検した問 | 修正した問 | 警告が残る問 |
| --- | ---: | ---: | ---: | ---: |
| `cx/old21-20261201` | 13 | 501 | 501 | 99 |
| `cx/old22-20261201` | 36 | 615 | 20 | 124 |
| `cx/old23-20261201` | 26 | 614 | 234 | 0 |
| `cx/old24-20261201` | 23 | 992 | 78 | 98 |
| **合計** | **98** | **2,722** | **833** | **321** |

修正した問は、`reading/*.json` に差分のある問を1回ずつ数えた。各 unit の `check.json` の `d_review` に、問別の結果、修正した ID、正答の照合方法を記録した。今回の機械検査で検出した不合格は0問。新規保留も0問。

## よくあった不足

- 選択肢の内容を示す前に肢番号だけで解説が始まる、または振り返りが人名や期間だけで途切れていた。判定する記述や選択肢の要点を先に読める形に直した（717問）。
- スライドのセルや帯の文が途中で切れていた。完結した文に戻し、同じ内容を繰り返す帯は省いた（273問）。画面の数、回数、割合などは算用数字に直した（67問）。
- 計算の解説で、条件の数字の固定表示、比湿の g/kg への換算、百分率や時間の単位、三角関数を満たす角度の表記を直した。
- 公式訂正で複数の肢が正答になった問は、いずれか1肢で正解と明示した。全員正解になった問は、計算するときの正しい単位と採点上の扱いを読み分けた。
- 人事院の原本で英語の語注と国税専門官試験の選択肢を確認し、OCRの文字化けを台本で訂正した。[基礎能力試験 問5](https://www.jinji.go.jp/content/000007468.pdf#page=9)・[国税専門官試験 専門A 問1](https://www.jinji.go.jp/content/000016238.pdf#page=2)

## 照合範囲と残った警告

- 全2,722問の正答ラベルを `origin/main` の問題データ（`9a33db917`）と照合した。うち1,784問は取得できた公式の正答表・訂正資料とも照合した。残る938問は、公害防止管理者等試験と国内電信級陸上特殊無線技士の問題データおよび既存の原典照合記録を使った。これらの問の正答表は現行のリンクやアーカイブから再取得できなかった。
- 機械検査では、台本の必須部分、本文・条件・全肢への参照、正解発表と解説の判定、題名と問い、図の素材参照、計算の固定表示、スライドと発話の対応を全ファイルで点検した。原典の確認が必要な修正箇所は該当ページと照合した。全問の解説に含まれる事実と原典本文の逐語照合は未実施。
- 警告の内訳は、長いスライドのセルが201問、続きが切れた疑いのあるスライドが57問、まとめが前提説明と重複するものが65問。複数の警告が該当する問を含む。音声合成、スライドの描画、実測の表示時間の検査は未実施。

## unit 別の結果

| unit | 点検 | 修正 | 公式資料で正答を照合 | 警告 |
| --- | ---: | ---: | ---: | ---: |
| `kikenbutsu-otsu4-2025p-gakka-full` | 1 | 1 | 1 | 0 |
| `kinzoku-netsushori1-2023e-gakka-full` | 50 | 50 | 50 | 8 |
| `kinzoku-netsushori1-2024e-gakka-full` | 50 | 50 | 50 | 13 |
| `kinzoku-netsushori2-2023e-gakka-full` | 50 | 50 | 50 | 12 |
| `kinzoku-netsushori2-2024e-gakka-full` | 50 | 50 | 50 | 9 |
| `kinzoku-netsushori3-2023e-gakka-full` | 30 | 30 | 30 | 1 |
| `kinzoku-netsushori3-2024e-gakka-full` | 30 | 30 | 30 | 0 |
| `kinzoku-press1-2023e-gakka-full` | 50 | 50 | 50 | 8 |
| `kinzoku-press2-2023e-gakka-full` | 50 | 50 | 50 | 9 |
| `kinzoku-press2-2024e-gakka-full` | 50 | 50 | 50 | 9 |
| `kisho-2025-second-all-full` | 30 | 30 | 30 | 20 |
| `kisho-2025-first-all-full` | 30 | 30 | 30 | 5 |
| `kisho-2026-second-all-full` | 30 | 30 | 30 | 5 |
| `kogai-01-2022a-gakka-full` | 15 | 1 | 0 | 3 |
| `kogai-01-2023a-gakka-full` | 15 | 3 | 1 | 2 |
| `kogai-01-2024a-gakka-full` | 15 | 1 | 0 | 5 |
| `kogai-04-2022a-gakka-full` | 15 | 0 | 0 | 4 |
| `kogai-04-2023a-gakka-full` | 15 | 1 | 1 | 6 |
| `kogai-04-2024a-gakka-full` | 15 | 0 | 0 | 2 |
| `kogai-06-2022a-gakka-full` | 10 | 0 | 0 | 2 |
| `kogai-06-2023a-gakka-full` | 10 | 0 | 0 | 2 |
| `kogai-06-2024a-gakka-full` | 10 | 0 | 0 | 2 |
| `kogai-07-2022a-gakka-full` | 10 | 0 | 0 | 2 |
| `kogai-07-2023a-gakka-full` | 10 | 0 | 0 | 0 |
| `kogai-07-2024a-gakka-full` | 10 | 0 | 0 | 0 |
| `kogai-08-2022a-gakka-full` | 25 | 1 | 0 | 3 |
| `kogai-08-2023a-gakka-full` | 25 | 2 | 1 | 8 |
| `kogai-08-2024a-gakka-full` | 25 | 0 | 0 | 6 |
| `kogai-09-2022a-gakka-full` | 15 | 0 | 0 | 0 |
| `kogai-09-2023a-gakka-full` | 15 | 0 | 0 | 3 |
| `kogai-09-2024a-gakka-full` | 15 | 1 | 0 | 2 |
| `kogai-11-2022a-gakka-full` | 25 | 0 | 0 | 5 |
| `kogai-11-2023a-gakka-full` | 25 | 1 | 0 | 4 |
| `kogai-11-2024a-gakka-full` | 25 | 0 | 0 | 2 |
| `kogai-12-2022a-gakka-full` | 30 | 0 | 0 | 14 |
| `kogai-12-2023a-gakka-full` | 30 | 2 | 0 | 9 |
| `kogai-12-2024a-gakka-full` | 30 | 2 | 0 | 6 |
| `kogai-13-2022a-gakka-full` | 10 | 1 | 0 | 2 |
| `kogai-13-2023a-gakka-full` | 10 | 1 | 0 | 1 |
| `kogai-13-2024a-gakka-full` | 10 | 1 | 0 | 1 |
| `kogai-14-2022a-gakka-full` | 15 | 0 | 0 | 3 |
| `kogai-14-2023a-gakka-full` | 15 | 0 | 0 | 2 |
| `kogai-14-2024a-gakka-full` | 15 | 1 | 0 | 4 |
| `kogai-15-2022a-gakka-full` | 25 | 0 | 0 | 5 |
| `kogai-15-2023a-gakka-full` | 25 | 1 | 0 | 5 |
| `kogai-15-2024a-gakka-full` | 25 | 0 | 0 | 3 |
| `kogai-16-2022a-gakka-full` | 10 | 0 | 0 | 1 |
| `kogai-16-2023a-gakka-full` | 10 | 0 | 0 | 3 |
| `kogai-16-2024a-gakka-full` | 10 | 0 | 0 | 2 |
| `kogai-17-2022a-gakka-full` | 20 | 3 | 0 | 0 |
| `kogai-17-2023a-gakka-full` | 20 | 2 | 0 | 0 |
| `kogai-17-2024a-gakka-full` | 20 | 1 | 0 | 0 |
| `kogai-18-2022a-gakka-full` | 20 | 2 | 0 | 0 |
| `kogai-18-2023a-gakka-full` | 20 | 1 | 0 | 0 |
| `kogai-18-2024a-gakka-full` | 20 | 2 | 0 | 0 |
| `kogai-large-water-2022a-gakka-full` | 10 | 0 | 0 | 0 |
| `kogai-large-water-2023a-gakka-full` | 10 | 1 | 0 | 0 |
| `kogai-large-water-2024a-gakka-full` | 10 | 2 | 0 | 0 |
| `kogai-taiki-gairon-2022a-gakka-full` | 10 | 0 | 0 | 0 |
| `kogai-taiki-gairon-2023a-gakka-full` | 10 | 0 | 0 | 0 |
| `kogai-taiki-gairon-2024a-gakka-full` | 10 | 2 | 0 | 0 |
| `kogai-taiki-tokuron-2022a-gakka-full` | 15 | 1 | 0 | 0 |
| `kogai-taiki-tokuron-2023a-gakka-full` | 15 | 1 | 0 | 0 |
| `kogai-taiki-tokuron-2024a-gakka-full` | 15 | 2 | 0 | 0 |
| `kogai-taiki-yugai-2022a-gakka-full` | 10 | 0 | 0 | 0 |
| `kogai-taiki-yugai-2023a-gakka-full` | 9 | 0 | 0 | 0 |
| `kogai-taiki-yugai-2024a-gakka-full` | 10 | 0 | 0 | 0 |
| `kogyo-hoso1-2023l-gakka-full` | 50 | 25 | 50 | 0 |
| `kogyo-hoso2-2023l-gakka-full` | 50 | 26 | 50 | 0 |
| `kojo-bankin1-2023e-gakka-full` | 50 | 25 | 50 | 0 |
| `kojo-bankin1-2024e-gakka-full` | 50 | 28 | 50 | 0 |
| `kojo-bankin2-2023e-gakka-full` | 50 | 25 | 50 | 0 |
| `kojo-bankin2-2024e-gakka-full` | 50 | 25 | 50 | 0 |
| `kojo-bankin3-2023e-gakka-full` | 30 | 30 | 30 | 0 |
| `kojo-bankin3-2024e-gakka-full` | 30 | 30 | 30 | 0 |
| `kokka-ippan-dai-2024a-kiso-full` | 29 | 6 | 29 | 12 |
| `kokka-ippan-dai-2024a-senmon-butsuri-full` | 37 | 11 | 37 | 1 |
| `kokka-ippan-dai-2024a-senmon-digital-full` | 44 | 8 | 44 | 0 |
| `kokka-ippan-kou-2023a-kiso-full` | 34 | 4 | 34 | 2 |
| `kokka-ippan-kou-2023a-tekisei-full` | 120 | 0 | 120 | 0 |
| `kokka-ippan-kou-2024a-kiso-full` | 39 | 6 | 39 | 3 |
| `kokka-sogo-dai-2024a-kiso-full` | 30 | 8 | 30 | 12 |
| `kokka-sogo-dai-2025a-kiso-full` | 28 | 1 | 28 | 0 |
| `kokka-sogo-kyoyo-2023a-kiso-i-full` | 16 | 3 | 16 | 1 |
| `kokka-sogo-kyoyo-2023a-kiso-ii-full` | 30 | 2 | 30 | 2 |
| `kokka-sogo-kyoyo-2024a-kiso-i-full` | 24 | 6 | 24 | 16 |
| `koku-toku-2022-june-all-full` | 24 | 1 | 0 | 7 |
| `koku-toku-2022-october-all-full` | 24 | 3 | 0 | 7 |
| `koku-toku-2023-february-all-full` | 24 | 1 | 0 | 7 |
| `kokuzei-senmonkan-2024a-all-full` | 107 | 3 | 107 | 0 |
| `kokuzei-senmonkan-2025a-all-full` | 96 | 4 | 96 | 0 |
| `kouku-kanseikan-2024a-all-full` | 87 | 3 | 87 | 15 |
| `kouku-kanseikan-2025a-all-full` | 84 | 3 | 84 | 7 |
| `kounin-2022-round1-gakka-full` | 5 | 0 | 5 | 0 |
| `kounin-2022-round2-gakka-full` | 5 | 0 | 5 | 0 |
| `kounin-2023-round1-gakka-full` | 5 | 0 | 5 | 0 |
| `kuukiatsu-kumitate1-2023l-gakka-full` | 50 | 2 | 50 | 4 |
| `kuukiatsu-kumitate1-2024l-gakka-full` | 50 | 3 | 50 | 2 |
