# pol26 の台本点検

49ユニットの台本 1,116問を点検し、1,007問を修正した。

## 修正した内容

- 問い直し（803問）。金属加工の正誤問題に判断する記述を戻し、気象と公害防止の問題では対象、比較条件、選ぶ数を明示した。
- 選択肢の振り返りと理由（329問）。記号の直後に判断に効く箇所を置いた。計算で複数の肢を除ける場合は、番号と値を聞いて、共通の計算結果と比較できるようにした。87問で項目の説明方式を発話に合わせた。
- 英字や記号の読み（読みの対応を更新したものは179問）。鋼種の末尾の C と電荷の単位を区別し、地衡風速や大気・水質の測定用語など、原表記と読みを対応させた。
- 語句の分断。英字をつなげて読み、元号と西暦が混ざって年度が切れる発話や、プラスとマイナスを含む範囲の読みを直した。
- まとめ（99問）。加重平均の重み、非常時に法令上の行動を取る主体、測定値から判断する順序など、別の設問でも使える見分け方を残した。

## 検証

- `origin/main` の問題データと 1,116問の正答を突合した。複数正答と、動圧の単位訂正により全員正解となった問を含む。
- 49件の `check.json` に A4 の結果を記録した。統合直後の台本と突き合わせ、原文・正答・本文と選択肢の発話、発話ID、4,700肢の解説参照を確認した。
- 解説スライドがあるのは 1,004問。117枚の計算スライドで条件数値の固定表示指定を確認した。検証範囲は合成前の台本とスライド指定。

## 本文側の確認事項

- 金属プレス2級の2023年度前期問6は、指定上固定される本文の発話で大文字 D と小文字 d が同じ読みになっている。問い直しと解説では「元の円板」と「絞った円筒部」を使い、分子と分母を明示した。

## ユニット別

| ユニット | 点検 | 修正 |
| --- | ---: | ---: |
| `kikenbutsu-otsu4-2025p-gakka-full` | 1 | 1 |
| `kinzoku-netsushori1-2023e-gakka-full` | 50 | 50 |
| `kinzoku-netsushori1-2024e-gakka-full` | 50 | 50 |
| `kinzoku-netsushori2-2023e-gakka-full` | 50 | 50 |
| `kinzoku-netsushori2-2024e-gakka-full` | 50 | 50 |
| `kinzoku-netsushori3-2023e-gakka-full` | 30 | 30 |
| `kinzoku-netsushori3-2024e-gakka-full` | 30 | 30 |
| `kinzoku-press1-2023e-gakka-full` | 50 | 50 |
| `kinzoku-press2-2023e-gakka-full` | 50 | 50 |
| `kinzoku-press2-2024e-gakka-full` | 50 | 50 |
| `kisho-2025-first-all-full` | 30 | 11 |
| `kisho-2025-second-all-full` | 30 | 14 |
| `kisho-2026-second-all-full` | 30 | 14 |
| `kogai-01-2022a-gakka-full` | 15 | 13 |
| `kogai-01-2023a-gakka-full` | 15 | 12 |
| `kogai-01-2024a-gakka-full` | 15 | 11 |
| `kogai-04-2022a-gakka-full` | 15 | 12 |
| `kogai-04-2023a-gakka-full` | 15 | 11 |
| `kogai-04-2024a-gakka-full` | 15 | 15 |
| `kogai-06-2022a-gakka-full` | 10 | 10 |
| `kogai-06-2023a-gakka-full` | 10 | 10 |
| `kogai-06-2024a-gakka-full` | 10 | 9 |
| `kogai-07-2022a-gakka-full` | 10 | 9 |
| `kogai-07-2023a-gakka-full` | 10 | 9 |
| `kogai-07-2024a-gakka-full` | 10 | 10 |
| `kogai-08-2022a-gakka-full` | 25 | 25 |
| `kogai-08-2023a-gakka-full` | 25 | 25 |
| `kogai-08-2024a-gakka-full` | 25 | 25 |
| `kogai-09-2022a-gakka-full` | 15 | 14 |
| `kogai-09-2023a-gakka-full` | 15 | 11 |
| `kogai-09-2024a-gakka-full` | 15 | 11 |
| `kogai-11-2022a-gakka-full` | 25 | 24 |
| `kogai-11-2023a-gakka-full` | 25 | 22 |
| `kogai-11-2024a-gakka-full` | 25 | 23 |
| `kogai-12-2022a-gakka-full` | 30 | 28 |
| `kogai-12-2023a-gakka-full` | 30 | 29 |
| `kogai-12-2024a-gakka-full` | 30 | 28 |
| `kogai-13-2022a-gakka-full` | 10 | 9 |
| `kogai-13-2023a-gakka-full` | 10 | 9 |
| `kogai-13-2024a-gakka-full` | 10 | 8 |
| `kogai-14-2022a-gakka-full` | 15 | 14 |
| `kogai-14-2023a-gakka-full` | 15 | 14 |
| `kogai-14-2024a-gakka-full` | 15 | 14 |
| `kogai-15-2022a-gakka-full` | 25 | 22 |
| `kogai-15-2023a-gakka-full` | 25 | 25 |
| `kogai-15-2024a-gakka-full` | 25 | 25 |
| `kogai-16-2022a-gakka-full` | 10 | 8 |
| `kogai-16-2023a-gakka-full` | 10 | 6 |
| `kogai-16-2024a-gakka-full` | 10 | 7 |
