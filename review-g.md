# pol11 の点検結果

2026年12月2日。元の `cx/more01-20261201` と `cx/more02-20261201` を統合した版を基準に、48ユニットの2,662問を機械点検し、1,329問の台本を修正しました。修正問数の集計では、同じ問で複数箇所を直しても1問と数えています。

## 修正内容

- 問い直し（1,266問）。試験分野だけを述べる問いに、何について何を選ぶかを補いました。症例では判断に必要な所見を言い直し、個数問題では記述の数を聞きました。法令・規格の設問では、求める条件と選ぶ向きを明示しました。
- 選択肢の振り返りとまとめ。理由を218問、まとめを97問修正しました。例えばFP2では、書類を作成した行為と制度を一般に説明した行為を各肢で言い直しました。正誤の組合せでは、元の記述を説明する発話も各選択肢の `covered_by` に結び付けました。
- 英字の読み（`symbols` を247問更新）。原表記に対応する読みを記録し、GE-PONやICMPv6、BMIなどの名前を発話の中で続けて読める形にしました。
- 語や式の分断。改行で分かれていた「不適。切」や略語に挟まった読点を除き、電圧・抵抗・電流などの積や割り算を耳でたどれるように直しました。
- 計算の画面（2問変更）。コイルとコンデンサの設問で静電容量を、体格指数の設問で単位付きの身体計測値を `pinned_numbers` に記載しました。

## 検査

- 全2,662問の正答ラベルを、`origin/main` の問題データと突き合わせました。2024年の介護支援専門員試験はサイトが参照する同版の収録データを使用しました。高所作業車の問69は試験機関の訂正後の3番・4番を照合しました。結果は各ユニットの `check.json` の `polishG` に記録しました。
- 元の公式本文・選択肢・正答、題名・本文・条件・選択肢・正解発表の発話を統合直後の版と比較しました。全選択肢の解説参照、問い直しの長さと冒頭、検査対象の未変換英字・記号、スライドの発話参照も検査しました。既存の計算スライドがある164問では、計算条件を固定表示する欄を確認しました。
- 今回の検査範囲はJSONと台本文字列です。音声合成、発音の実測、動画の表示検査は未実施です。

## ユニット別

| ユニット | 点検 | 修正 |
|---|---:|---:|
| `ahaki-anma-2022a-all-full` | 160 | 36 |
| `ahaki-hari-kyu-2022a-all-full` | 180 | 42 |
| `biyoshi-2024s-gakka-full` | 55 | 2 |
| `biyoshi-2023s-gakka-full` | 55 | 1 |
| `biyoshi-2023f-gakka-full` | 55 | 1 |
| `biz-career-logistics3-2024e-gakka-full` | 40 | 4 |
| `biz-career-logistics3-2023l-gakka-full` | 40 | 1 |
| `career-consultant-2025-r29-gakka-full` | 50 | 6 |
| `career-consultant-2024-r28-gakka-full` | 50 | 9 |
| `career-consultant-2024-r27-gakka-full` | 50 | 9 |
| `caremanager-2024a-gakka-full` | 60 | 5 |
| `chintai-2021a-gakka-full` | 50 | 16 |
| `chori-tochigi-2022a-gakka-full` | 60 | 4 |
| `chusho-kigyo-shindanshi-2023l-keiei-joho-full` | 20 | 7 |
| `chusho-kigyo-shindanshi-2023l-keiei-houmu-full` | 25 | 5 |
| `chusho-kigyo-shindanshi-2023l-kigyo-full` | 33 | 6 |
| `dekyo-charge-5-2024-round1-all-full` | 97 | 97 |
| `dekyo-chief-2-2024-first-senmon-senro-full` | 60 | 60 |
| `dekyo-chief-2-2023-second-senmon-senro-full` | 60 | 60 |
| `dekyo-chief-2-2022-second-senmon-senro-full` | 60 | 60 |
| `dekyo-chief-system-2024-first-gakka-full` | 20 | 20 |
| `dekyo-chief-system-2022-second-gakka-full` | 20 | 19 |
| `dekyo-chief-system-2022-first-gakka-full` | 20 | 20 |
| `dekyo-digital2-2024-first-all-full` | 62 | 58 |
| `dekyo-digital2-2023-second-all-full` | 62 | 55 |
| `dekyo-digital2-2023-first-all-full` | 62 | 59 |
| `denki1-2022a-gakka-full` | 92 | 20 |
| `denki1-2021a-gakka-full` | 92 | 23 |
| `denki2-2024l-gakka-full` | 62 | 21 |
| `denki2-2024e-gakka-full` | 62 | 16 |
| `denki2-2023l-gakka-full` | 64 | 13 |
| `denko1-2024s-gakka-full` | 50 | 46 |
| `denko1-2024f-gakka-full` | 50 | 40 |
| `denko1-2023a-am-full` | 50 | 34 |
| `denko2-2024s-gakka-full` | 50 | 48 |
| `denko2-2024f-gakka-full` | 50 | 49 |
| `denko2-2023s-gakka-full` | 50 | 49 |
| `denshi-kiki-kumitate3-2023l-gakka-full` | 30 | 30 |
| `denshi-kiki-kumitate3-2023e-gakka-full` | 30 | 30 |
| `dojo-osen-2024a-am-full` | 35 | 9 |
| `eisei1-2023o-gakka-full` | 44 | 44 |
| `fp1-2025-may-gakka-full` | 50 | 10 |
| `fp1-2025-january-gakka-full` | 50 | 10 |
| `fp1-2024-september-gakka-full` | 50 | 10 |
| `fp2-2024p-gakka-full` | 60 | 49 |
| `fp2-2024j-gakka-full` | 60 | 54 |
| `fp2-2023s-gakka-full` | 60 | 56 |
| `gijutsushi1-tekisei-2021a-ippan-full` | 15 | 6 |
| 合計 | 2,662 | 1,329 |
