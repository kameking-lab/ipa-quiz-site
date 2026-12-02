# pol03 台本点検

手順Gに沿って、`cx/aud03-20261201` の40 unit・2,053問を点検し、710問を修正しました。修正した問題IDと項目は各 unit の `check.json` の `pol03` に記録しました。

| 修正内容 | 問数 |
| --- | ---: |
| 問い直し | 637 |
| 選択肢の振り返りと判断の理由 | 98 |
| 英字・略語の読み | 28 |
| 語の途中の分断 | 1 |
| 計算条件と演算の説明 | 1 |

1問に複数の修正があるときは、該当する各行に数えています。

- ビルクリーニングの問16・17は、入室前と清掃中にお客様が来た場面をそれぞれ問い直しに入れました。言語聴覚士の問44・96は、公式採点でどちらか一方の肢を選べばよい設問として、選ぶ数を1つと伝えます。
- 介護支援専門員の問24では、転職と同居介護の提案を振り返り、本人が使える負担軽減策を先に確認する理由を説明しました。フライス盤作業2級では、最大すき間を穴の最大寸法と軸の最小寸法の差で確認できるようにしました。
- ジョブパスの店舗名やタウン誌名の英字に、発話で使う読みを記録しました。公認心理師の問61の解説では、日本語版の社交不安の尺度名を途中で切らずに読みます。
- 臨床工学技士の問57では、電圧の範囲、4ビット、0ボルトに対応する4桁を先に言い直し、16通りの間にある15区間から1段分の電圧を求めます。

## 検証範囲

全台本で、問題IDと保留、原文と公式正答、タイトルと問題文・条件・選択肢の発話、発話IDと解説スライドの対応を元ブランチと照合しました。原文の参照、60字以内の問い直し、正答発表と解説のラベル、全選択肢の解説参照、計算スライドの `pinned_numbers` を検査しました。公式正答の照合には、同じ問題データ版 `9a33db917c7882a4f00fe419ed9aa5ec5a32563c` に対する `aud03` の主催団体・問題データとの照合記録を使いました。

既存保留は5問です。ジョブパス2級の4問は判断に必要な共通記事が公式冊子で省略され、機械系保全作業1級の問40は公式に削除されています。検証は台本段階までで、合成音声の聞き取りや描画後の表示は制作時の検査項目です。

## unit 別の件数

| unit | 点検 | 修正 | 既存保留 |
| --- | ---: | ---: | ---: |
| `ahaki-anma-2026a-am-full` | 80 | 80 | 0 |
| `biyoshi-2026s-gakka-full` | 53 | 2 | 0 |
| `block-kenchiku1-2025e-gakka-full` | 50 | 24 | 0 |
| `building-cleaning-ssw1-2019p-gakka-full` | 17 | 5 | 0 |
| `career-consultant-2026a-gakka-full` | 50 | 5 | 0 |
| `caremanager-2025a-gakka-full` | 60 | 4 | 0 |
| `chiiki-ryoko-2026a-all-full` | 59 | 3 | 0 |
| `flower1-2025e-gakka-full` | 50 | 26 | 0 |
| `flower2-2025e-gakka-full` | 50 | 25 | 0 |
| `fraise1-2024e-gakka-full` | 50 | 26 | 0 |
| `fraise2-2024e-gakka-full` | 50 | 25 | 0 |
| `gengo-chokakushi-2024a-am-full` | 2 | 2 | 0 |
| `henatsuki-kumitate1-2024e-gakka-full` | 50 | 27 | 0 |
| `henatsuki-kumitate2-2024e-gakka-full` | 50 | 27 | 0 |
| `hiseshoku-jokyo1-2025e-gakka-full` | 50 | 25 | 0 |
| `jobpass-2025l-gakka-full` | 30 | 30 | 4 |
| `jobpass3-2025l-gakka-full` | 30 | 1 | 0 |
| `judo-seifukushi-2025a-am-part2-full` | 8 | 1 | 0 |
| `junkango-kansai-2026a-gakka-part2-full` | 29 | 28 | 0 |
| `kagaku-bunseki2-2025e-gakka-full` | 50 | 25 | 0 |
| `kanri-eiyoshi-2026a-am-full` | 97 | 2 | 0 |
| `katei-hoiku-2025s-gakka-full` | 61 | 30 | 0 |
| `kikai-hozen1-2024-round2-gakka-full` | 49 | 24 | 1 |
| `kikai-hozen3-2025-round2-gakka-full` | 30 | 30 | 0 |
| `kikai-seizu-cad1-2023l-gakka-full` | 50 | 25 | 0 |
| `kogaku-glass1-2025e-gakka-full` | 50 | 25 | 0 |
| `mental-health-management-2023a-gakka-full` | 3 | 2 | 0 |
| `naiso-carpet1-2024e-gakka-full` | 50 | 23 | 0 |
| `rinsho-kogishi-2025a-am-full` | 90 | 15 | 0 |
| `sagyo-ryohoshi-2025a-am-full` | 99 | 9 | 0 |
| `seishin-2025a-senmon-full` | 48 | 6 | 0 |
| `shashutsu2-2025e-gakka-full` | 50 | 23 | 0 |
| `shinrishi-2026a-am-full` | 77 | 2 | 0 |
| `shuwa-2026a-all-full` | 80 | 6 | 0 |
| `sogo-ryoko-2026a-hoki-full` | 25 | 2 | 0 |
| `tategu1-2025e-gakka-full` | 50 | 23 | 0 |
| `toso1-2025e-gakka-full` | 50 | 20 | 0 |
| `yamaguchi-chori-2026a-gakka-full` | 60 | 1 | 0 |
| `yamaguchi-fugu-2026a-gakka-full` | 100 | 44 | 0 |
| `yamaguchi-seika-2026a-all-full` | 66 | 7 | 0 |
