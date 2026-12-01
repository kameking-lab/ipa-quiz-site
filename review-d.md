# aud02 台本の点検結果

`cx/rev05-20261201` から作業ブランチを作り、`cx/rev06-20261201`、`cx/rev07-20261201`、`cx/rev08-20261201` をマージした。問題データは `origin/main` の `9a33db917c7882a4f00fe419ed9aa5ec5a32563c` を参照した。

| 項目 | 件数 |
| --- | ---: |
| 点検したユニット | 40 |
| 点検した台本 | 2,133 |
| 修正した台本 | 1,254 |
| 試験実施団体の正答と一致した台本 | 2,133 |
| 解説スライドがある台本 | 1,454 |
| 計算条件の固定表示がある台本 | 85 |
| 再計算した数値式 | 99 |

修正数はマージ直後から台本 JSON が変わった問の数。問IDと正答、選択肢・解説の参照、図の入力、スライドの構造を全問で検査し、解説の冒頭や途中式などの不足候補は該当箇所を読み比べた。結果と照合に使用した公式資料はユニットごとの `check.json` の `audit` に記録した。解説スライドの収録率は全体で 68.2%、最も少ないユニットでも 52% だった。点検範囲は音声合成前の台本とスライド入力まで。

## よくあった不足

- 表示用の問い直しや題名に漢数字が残っていた。1,233問で選ぶ個数、問番号、計算の条件などを算用数字にそろえた。
- 口頭で図を説明していても、スライドが読める画像リンクがない台本があった。80問のリンクを補い、マイクロメータの目盛や角膜写真の着目点に印を付けた。
- 解説の冒頭で選択肢がどんな内容だったか伝わりにくい箇所があった。17問の発話を直し、例えば医薬品の広告では各記述が何を主張していたかを言い直してから、正誤の理由を説明した。
- 計算条件が解説中に見えにくい、式の途中が省かれている、行の途中で式が切れている箇所を直した。発電割合の減少率では元の割合で割って100を掛ける手順を、電力の式では何を代入したかを表示した。スライドを修正した台本は15問。
- 理学療法士の複数正答問題では、2番目の正答の解説が別の肢にひも付く箇所があった。6問で参照先を修正した。

## 正答表との照合で見つかった出典の差

獣医師国家試験の必須問20は、`origin/main` の問題データでは4番のみが正答。農林水産省の正答表では4番と5番が正答として公表されている。台本は公式の採点に合わせ、一般に血漿で最も多い抗体と試験で受理された正答を説明した。[農林水産省 第77回獣医師国家試験 正答表](https://www.maff.go.jp/j/syouan/tikusui/zyui/shiken/attach/pdf/shiken-146.pdf)

高卒認定試験「情報」の問18では、文部科学省の訂正により0番と3番のいずれかを選べば正答になる。台本の発話に、石油の割合の差は39.3パーセントポイント、元の値に対する減少率は約52.1%であることを補った。[文部科学省の訂正資料](https://www.mext.go.jp/content/20260828-mxt_syogai02-000051899.pdf)

## ユニット別

| ユニット | 点検した問数 | 修正した問数 | 解説スライドがある問数 |
| --- | ---: | ---: | ---: |
| `ahaki-hari-kyu-2026a-am-full` | 90 | 90 | 48 |
| `building-cleaning2-2025a-gakka-full` | 50 | 50 | 36 |
| `building-cleaning3-2025a-gakka-full` | 25 | 0 | 15 |
| `career-gino-1-2025l-gakka-full` | 50 | 0 | 26 |
| `career-gino-2-2025e-gakka-full` | 50 | 1 | 36 |
| `dokugeki-chiba-2026a-dokugeki-ippan-full` | 80 | 80 | 44 |
| `engei-soshoku1-2025e-gakka-full` | 50 | 0 | 33 |
| `engei-soshoku2-2025e-gakka-full` | 50 | 50 | 32 |
| `flower3-2025e-gakka-full` | 30 | 30 | 28 |
| `fujin-kodomofuku1-2025e-gakka-full` | 50 | 0 | 32 |
| `fujin-kodomofuku2-2025e-gakka-full` | 50 | 50 | 34 |
| `futsu-senban1-2025e-gakka-full` | 50 | 26 | 32 |
| `juishi-2025a-required-full` | 50 | 50 | 32 |
| `kikai-seizu-cad2-2023l-gakka-full` | 50 | 27 | 38 |
| `kikai-seizu3-2025l-gakka-full` | 30 | 30 | 26 |
| `kikai-shiage1-2025e-gakka-full` | 50 | 24 | 37 |
| `kikai-shiage2-2024e-gakka-full` | 50 | 50 | 39 |
| `kikai-shiage3-2025e-gakka-full` | 30 | 0 | 22 |
| `kinzoku-press1-2024e-gakka-full` | 50 | 50 | 30 |
| `kinzoku-press2-2025e-gakka-full` | 50 | 0 | 33 |
| `kounin-2026-round1-gakka-full` | 1 | 1 | 1 |
| `naiso-kosei2-2025e-gakka-full` | 50 | 0 | 32 |
| `naiso-plastic2-2023e-gakka-full` | 50 | 25 | 33 |
| `pan-seizo1-2025l-gakka-full` | 50 | 0 | 38 |
| `plant-haikan-seizu1-2024l-gakka-full` | 50 | 2 | 31 |
| `plant-haikan1-2025l-gakka-full` | 50 | 25 | 34 |
| `restaurant-1-2026a-gakka-full` | 100 | 100 | 60 |
| `restaurant-3-2026a-gakka-full` | 100 | 1 | 61 |
| `rigaku-ryohoshi-2026a-am-full` | 99 | 92 | 93 |
| `riyoshi-2026s-gakka-full` | 55 | 3 | 43 |
| `shakai-2025a-senmon-full` | 45 | 0 | 27 |
| `shashutsu1-2025e-gakka-full` | 50 | 0 | 35 |
| `shino-kunrenshi-2025a-am-full` | 73 | 64 | 49 |
| `shohin-soshoku1-2025e-gakka-full` | 50 | 8 | 36 |
| `shuzo1-2025e-gakka-full` | 50 | 50 | 31 |
| `tekkin-zumen3-2024l-gakka-full` | 30 | 30 | 22 |
| `tekkin3-2025l-gakka-full` | 30 | 30 | 19 |
| `tohan-2026a-gakka-full` | 120 | 120 | 81 |
| `zensho-bc-2024a-gakka-full` | 50 | 50 | 35 |
| `zensho-eco-77-2025a-gakka-full` | 45 | 45 | 40 |
| **合計** | **2,133** | **1,254** | **1,454** |
