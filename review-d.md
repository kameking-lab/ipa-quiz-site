# aud04 台本点検

80ユニット、4,067問の台本を1問ずつ機械点検し、原文と照合した修正候補から225問を修正した。公式の正答表と直接一致したのは3,867問。計量士の200問は、補正済みデータと、訂正版PDFを全200問照合した[既存監査記録](reports/cloud-keiryoshi-review-round7-PASS.md)を確認した。

各ユニットの `check.json` の `auditD` に、点検数、修正した問ID、正答の照合方法、visualsの収録数を記録した。問題データの参照版は `9a33db917c7882a4f00fe419ed9aa5ec5a32563c`。解説の意味、用語の平易さ、図や計算の妥当性は、機械点検で拾った候補と修正箇所を重点的に原文・図と読み合わせた。全問の解説を独立に再査読する作業は残っている。

## よくあった不足

- 複数選択の正答数が1つとして登録されていた192問で、公式に指定された個数と一致するよう設定を修正した。そのうち7問は、問い直しの音声に設問の内容も補った。
- 計算の条件が読み上げや画面にそろっていない。臨床検査技師の吸光度、LDLコレステロール、増幅器の利得や、診療放射線技師の線量などに `pinned_numbers` と途中式を追加した。
- 選択肢の要点や式の範囲が音声で伝わりにくい。宅建の手付金保全では問い直しの正誤の向きを、労働基準監督官では指数の範囲、負号と不等号を修正した。
- 数式が結論と合っていても途中の内訳が違うことがある。工事担任者の工程表は、公式図の辺と所要日数を読み合わせて最長経路を修正した。
- 画面では人数、進数、割合の表記を算用数字にそろえ、長い計算行を分割した。

## 残る点検事項

- 指定範囲の保留は13問。ほかに元の `manifest.json` に対象外の参考記録が2問ある。
- 計量士の訂正版PDFは取得時にHTTP 403。直接の照合は既存監査記録に依拠した。
- 解説用visualsが収録の半数に届かないユニットは表の備考に記録した。合成音声と実際の画面表示は後続工程で確認する。

## ユニット別の結果

| ユニット | 点検 | 修正 | 公式表と直接照合 | 補正済みデータと既存監査 | 解説用visuals | 保留 | 備考 |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| amateur1-2026-november-all-full | 60 | 1 | 60 | 0 | 53 | 0 |  |
| amateur2-2026-august-all-full | 55 | 0 | 55 | 0 | 38 | 0 |  |
| biz-career-logistics3-2026e-gakka-full | 40 | 0 | 40 | 0 | 33 | 0 |  |
| cfp-3-2026-round2-gakka-full | 50 | 1 | 50 | 0 | 48 | 0 |  |
| chizai3-2026j-all-full | 59 | 0 | 59 | 0 | 59 | 0 |  |
| chusho-kigyo-shindanshi-2025a-keiei-houmu-full | 25 | 0 | 25 | 0 | 25 | 0 |  |
| chusho-kigyo-shindanshi-2026a-chusho-seisaku-full | 42 | 0 | 42 | 0 | 42 | 0 |  |
| chusho-kigyo-shindanshi-2026a-keiei-joho-full | 24 | 0 | 24 | 0 | 24 | 1 |  |
| chusho-kigyo-shindanshi-2026a-keizai-full | 25 | 0 | 25 | 0 | 25 | 0 |  |
| chusho-kigyo-shindanshi-2026a-kigyo-full | 41 | 0 | 41 | 0 | 41 | 0 |  |
| chusho-kigyo-shindanshi-2026a-unei-full | 44 | 0 | 44 | 0 | 44 | 0 |  |
| chusho-kigyo-shindanshi-2026a-zaimu-full | 25 | 0 | 25 | 0 | 25 | 0 |  |
| concrete-assou1-2025l-gakka-full | 50 | 0 | 50 | 0 | 37 | 0 |  |
| concrete-assou2-2025l-gakka-full | 49 | 1 | 49 | 0 | 32 | 1 |  |
| db-2025a-all-full | 46 | 0 | 46 | 0 | 41 | 2 |  |
| dekyo-charge-1-2026-round1-all-full | 72 | 1 | 72 | 0 | 72 | 0 |  |
| dekyo-charge-2-2026-first-gakka-full | 62 | 0 | 62 | 0 | 62 | 0 |  |
| dekyo-digital2-2026-round1-all-full | 62 | 0 | 62 | 0 | 62 | 0 |  |
| denshi-kiki-kumitate1-2025e-gakka-full | 50 | 2 | 50 | 0 | 35 | 0 |  |
| denshi-kiki-kumitate3-2025l-gakka-full | 30 | 1 | 30 | 0 | 18 | 0 |  |
| diecast1-2025e-gakka-full | 50 | 0 | 50 | 0 | 39 | 0 |  |
| dojo-osen-2026a-am-full | 5 | 0 | 5 | 0 | 5 | 0 |  |
| es-2025a-all-full | 48 | 0 | 48 | 0 | 41 | 0 |  |
| hoikushi-2026e-hoiku-genri-full | 20 | 1 | 20 | 0 | 13 | 0 |  |
| hoikushi-2026e-hoiku-jisshu-riron-full | 17 | 0 | 17 | 0 | 17 | 0 |  |
| hoikushi-2026e-hoiku-shinrigaku-full | 20 | 0 | 20 | 0 | 16 | 0 |  |
| hoikushi-2026e-kodomo-hoken-full | 20 | 0 | 20 | 0 | 14 | 0 |  |
| hoikushi-2026e-kodomo-katei-fukushi-full | 20 | 0 | 20 | 0 | 14 | 0 |  |
| hoikushi-2026e-kodomo-shokueiyou-full | 20 | 0 | 20 | 0 | 13 | 0 |  |
| hoikushi-2026e-shakai-fukushi-full | 20 | 0 | 20 | 0 | 14 | 0 |  |
| hoikushi-2026e-shakaiteki-yougo-full | 10 | 0 | 10 | 0 | 10 | 0 |  |
| ishi-2026a-mondai-c-full | 75 | 7 | 75 | 0 | 62 | 0 |  |
| ishi-2026a-mondai-d-full | 74 | 8 | 74 | 0 | 73 | 0 |  |
| ishi-2026a-mondai-e-full | 50 | 0 | 50 | 0 | 49 | 0 |  |
| jken-katsuyo3-2026-first-gakka-full | 46 | 0 | 46 | 0 | 43 | 0 |  |
| kagu1-2025e-gakka-full | 50 | 0 | 50 | 0 | 39 | 0 |  |
| kagu2-2025e-gakka-full | 50 | 0 | 50 | 0 | 36 | 0 |  |
| kangoshi-2024a-am-full | 120 | 2 | 120 | 0 | 88 | 0 |  |
| kashikin-2026a-gakka-full | 50 | 0 | 50 | 0 | 33 | 0 |  |
| kawarabuki1-2025l-gakka-full | 50 | 0 | 50 | 0 | 35 | 0 |  |
| kawarabuki2-2025l-gakka-full | 50 | 0 | 50 | 0 | 34 | 0 |  |
| keiryoshi-2025a-all-full | 100 | 0 | 0 | 100 | 96 | 0 |  |
| keiryoshi-nodo-2025a-all-full | 100 | 1 | 0 | 100 | 92 | 0 |  |
| kenchiku-daiku1-2025l-gakka-full | 50 | 0 | 50 | 0 | 41 | 0 |  |
| kenchiku-daiku3-2025e-gakka-full | 30 | 0 | 30 | 0 | 19 | 0 |  |
| kenchikushi1-2026a-all-full | 124 | 0 | 124 | 0 | 110 | 0 |  |
| khk-kagaku-2026a-khk-ay-full | 15 | 0 | 15 | 0 | 15 | 0 |  |
| kikai-hozen-denki3-2026-round1-gakka-full | 30 | 0 | 30 | 0 | 25 | 0 |  |
| kinzoku-netsushori3-2025e-gakka-full | 30 | 0 | 30 | 0 | 16 | 0 |  |
| kogai-18-2026a-gakka-full | 20 | 0 | 20 | 0 | 20 | 0 |  |
| kojo-bankin2-2025e-gakka-full | 50 | 0 | 50 | 0 | 35 | 0 |  |
| kojo-bankin3-2025e-gakka-full | 30 | 0 | 30 | 0 | 18 | 0 |  |
| kokka-ippan-dai-2026a-senmon-kenchiku-full | 13 | 0 | 13 | 0 | 13 | 0 |  |
| kokka-sogo-in-2026a-kiso-full | 14 | 0 | 14 | 0 | 14 | 0 |  |
| kyoin-osaka-2026a-all-full | 51 | 3 | 51 | 0 | 51 | 0 |  |
| mekki3-2025e-gakka-full | 29 | 0 | 29 | 0 | 15 | 1 |  |
| nyukoku-keibikan-2025a-kiso-full | 40 | 0 | 40 | 0 | 35 | 0 |  |
| pm-2025a-all-full | 47 | 0 | 47 | 0 | 40 | 1 |  |
| rigaku-ryohoshi-2026a-pm-full | 100 | 0 | 100 | 0 | 87 | 0 |  |
| rinsho-kensagishi-2026a-am-full | 100 | 3 | 100 | 0 | 3 | 0 | visualsが半数未満 |
| rodo-kijun-kantokukan-2026a-all-full | 97 | 3 | 97 | 0 | 97 | 0 |  |
| sc-2025s-all-full | 55 | 0 | 55 | 0 | 30 | 4 |  |
| shakai-2025a-kyotsu-full | 84 | 0 | 84 | 0 | 69 | 0 |  |
| shika-ishi-2026a-mondai-b-full | 84 | 0 | 84 | 0 | 84 | 2 |  |
| shika-ishi-2026a-mondai-c-full | 87 | 0 | 87 | 0 | 87 | 0 |  |
| shika-ishi-2026a-mondai-d-full | 82 | 0 | 82 | 0 | 82 | 1 |  |
| shinryo-hoshasengishi-2026a-pm-full | 100 | 6 | 100 | 0 | 6 | 0 | visualsが半数未満 |
| shokuhin-eisei-kanshiin-2024a-kiso-full | 30 | 0 | 30 | 0 | 30 | 0 |  |
| sokuryoshi-2026a-am-full | 28 | 0 | 28 | 0 | 23 | 0 |  |
| takken-2024o-gakka-full | 50 | 1 | 50 | 0 | 28 | 0 |  |
| technical-illustration-cad1-2025l-gakka-full | 50 | 0 | 50 | 0 | 44 | 0 |  |
| tekko1-2025e-gakka-full | 50 | 0 | 50 | 0 | 31 | 0 |  |
| tetsudo-sharyo1-2025e-gakka-full | 50 | 2 | 50 | 0 | 40 | 0 |  |
| tobi1-2025e-gakka-full | 50 | 0 | 50 | 0 | 37 | 0 |  |
| webdesign-3-2026-round2-gakka-full | 25 | 0 | 25 | 0 | 24 | 0 |  |
| webdesign2-2026-round2-gakka-full | 40 | 1 | 40 | 0 | 29 | 0 |  |
| yakuzaishi-2026a-practical-part1-full | 120 | 90 | 120 | 0 | 120 | 0 |  |
| yakuzaishi-2026a-required-full | 90 | 0 | 90 | 0 | 90 | 0 |  |
| yakuzaishi-2026a-theory-full | 104 | 90 | 104 | 0 | 104 | 0 |  |
| zensho-eco-80-2025a-gakka-full | 42 | 0 | 42 | 0 | 33 | 0 |  |

合計 4,067問、修正225問、解説用visualsあり3,337問。

## 統合した改稿ブランチ

- `cx/rev13-20261201` `f5eb6a5dc322`
- `cx/rev14-20261201` `c852b009f31f`
- `cx/rev15-20261201` `8b3d61196c5c`
- `cx/rev16-20261201` `07a5fdae70ae`
