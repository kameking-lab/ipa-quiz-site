# 台本レビュー

判定 **PASS**。指定 20 問のうち、台本 20 問、保留 0 問。問題データの版は `f58c883a1f3352c70e8d4b210ca13ef991bc0fa9`。

| R5 A9 の確認項目 | 台本段階の結果 |
|---|---|
| 無音 | 必須発話が全て入っていることを確認。音声の無音区間の計測は合成工程の対象。 |
| 読み落とし | 本文、注記・条件、全選択肢、原典ラベルの順序と、それぞれの読み上げを確認。 |
| 意味が変わる読み違い | 問いの向き、選ぶ数、条件、数値・単位とラベルの読みを確認。 |
| 画面依存 | 指示語と図表の参照先を確認。図が必要な箇所は案内に続けて関係または数値を読む。 |
| 正答の食い違い | 公式正答、発話するラベル、解説上の判定を照合。 |

## 照合時の確認事項

- 第1種の全20問を日本建設機械施工協会の第1種欄と照合しました。問題の正本は、`data/questions/kenki2/index.ts` が参照する令和8年度第1種の問題データです。
- 問10では故障内容と主な原因を分けて読み、問20では1サイクルの土量、土量換算係数、作業効率と所要時間を全て読み、運転1時間当たりに換算する過程を説明します。

[公式問題](https://jcmanet-shiken.jp/gijutsu-kentei-shiken/wp-content/uploads/2026/06/3_2kyu_1ji_1shu_shikenmondai.pdf) ・ [公式正答](https://jcmanet-shiken.jp/gijutsu-kentei-shiken/wp-content/uploads/2026/06/19_2kyu_1ji_seikai.pdf)

## 問別の結果

| 問題ID | 台本 | 正答ラベル |
|---|---|---|
| `kenki2-2026-annual-第1種-q1` | PASS | 4 |
| `kenki2-2026-annual-第1種-q2` | PASS | 2 |
| `kenki2-2026-annual-第1種-q3` | PASS | 4 |
| `kenki2-2026-annual-第1種-q4` | PASS | 4 |
| `kenki2-2026-annual-第1種-q5` | PASS | 2 |
| `kenki2-2026-annual-第1種-q6` | PASS | 4 |
| `kenki2-2026-annual-第1種-q7` | PASS | 1 |
| `kenki2-2026-annual-第1種-q8` | PASS | 3 |
| `kenki2-2026-annual-第1種-q9` | PASS | 1 |
| `kenki2-2026-annual-第1種-q10` | PASS | 1 |
| `kenki2-2026-annual-第1種-q11` | PASS | 1 |
| `kenki2-2026-annual-第1種-q12` | PASS | 2 |
| `kenki2-2026-annual-第1種-q13` | PASS | 1 |
| `kenki2-2026-annual-第1種-q14` | PASS | 2 |
| `kenki2-2026-annual-第1種-q15` | PASS | 2 |
| `kenki2-2026-annual-第1種-q16` | PASS | 1 |
| `kenki2-2026-annual-第1種-q17` | PASS | 1 |
| `kenki2-2026-annual-第1種-q18` | PASS | 2 |
| `kenki2-2026-annual-第1種-q19` | PASS | 4 |
| `kenki2-2026-annual-第1種-q20` | PASS | 3 |
