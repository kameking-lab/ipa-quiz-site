# pol25 台本点検

`cx/old19-20261201` と `cx/old20-20261201` を統合し、G に従って 28 ユニット、1,115 問を点検しました。台本を修正したのは 763 問です。公式の正答表に 1,115 問すべての正答ラベルが一致しました。

## 修正内容

件数は同じ問で重複します。

- **問い直し 724 問**。正誤問題では判断する記述を言い直しました。択一問題では対象、条件、選ぶ向きと個数を補いました。冷凍機械の組合せ問題では、選択肢の組を1つ選ぶことを明示しました。
- **選択肢の振り返り・解説 647 問**。公式の肢ラベルと判断に使う記述を対応づけました。冷凍機械では各記述の判定を話した後、正しい組を選ぶ理由と他の組を外す理由を番号とともに示しました。研削や回路の数値問題では、同じ計算結果で外れる肢も、該当する値と合わせて振り返りました。
- **英字・記号の読み 155 問**。略語と原表記の対応を `symbols` に追加し、鋼材の型番の末尾の C や歯車のモジュール m を用途に合う読みにしました。
- **語や句の分断 56 問**。略語をはさんで文が切れる箇所や、単位が続けて読まれる箇所を修正しました。
- **まとめ 15 問**。合力では対角線、測定器の器差では読みから引く符号など、次の問にも使える見分け方を示しました。

## 確認結果

- 問題文・条件・選択肢・正答および保護対象の発話とセグメント ID は、統合直後の台本と照合しました。
- 全肢の `source_ref` と `covered_by`、問い直しの長さ、解説スライドの参照、途中式のスライドの `pinned_numbers` を静的検査しました。
- 公開用問題データに同じ ID が見つからなかった 90 問は公式正答表で確認しました。高圧ガス保安協会の 2024・2025 年度の正答表は、同協会の試験サイト `shiken.khk.or.jp` 上の PDF で確認しました。
- G の保護対象に 16 問の既存の誤読候補があり、ユニットの `check.json` に該当発話を記録しました。代表例は 5S の「5ジーメンス」と、鋼材記号の C を「クーロン」とした読みです。
- 設備診断作業1級 2023 年度の問34は、公式正答のエが無現像法の特徴も述べています。解説では、設問の選ぶ向き、公式正答、技法の意味をそれぞれ説明しています。
- 長い引用・解説文が残る 83 問を警告として記録しました。音声合成と動画の書き出しは今回の点検範囲外です。

## ユニット別

| ユニット | 点検 | 修正 | 静的検査 |
| --- | ---: | ---: | --- |
| khk-reito-3-2023a-all-full | 35 | 35 | PASS |
| khk-reito-3-2024a-all-full | 35 | 35 | PASS |
| khk-reito-3-2025a-all-full | 35 | 35 | PASS |
| kikai-hozen-2023a-gakka-full | 50 | 34 | PASS |
| kikai-hozen-2024a-gakka-full | 50 | 34 | PASS |
| kikai-hozen-denki1-2023-round2-gakka-full | 50 | 29 | PASS |
| kikai-hozen-denki1-2024-round2-gakka-full | 50 | 34 | PASS |
| kikai-hozen-denki3-2023-round1-gakka-full | 30 | 30 | PASS |
| kikai-hozen-denki3-2023-round2-gakka-full | 30 | 30 | PASS |
| kikai-hozen-denki3-2024-round1-gakka-full | 30 | 30 | PASS |
| kikai-hozen-setsubi1-2023-round2-gakka-full | 50 | 33 | PASS |
| kikai-hozen-setsubi1-2024-round2-gakka-full | 50 | 32 | PASS |
| kikai-hozen1-2023-round2-gakka-full | 50 | 30 | PASS |
| kikai-hozen3-2023-round1-gakka-full | 30 | 30 | PASS |
| kikai-hozen3-2023-round2-gakka-full | 30 | 30 | PASS |
| kikai-hozen3-2024-round1-gakka-full | 30 | 30 | PASS |
| kikai-kensa1-2023l-gakka-full | 50 | 44 | PASS |
| kikai-kensa1-2024l-gakka-full | 50 | 46 | PASS |
| kikai-kensa2-2023l-gakka-full | 50 | 43 | PASS |
| kikai-kensa3-2023e-gakka-full | 30 | 30 | PASS |
| kikai-kensa3-2024e-gakka-full | 30 | 30 | PASS |
| kikai-kensa3-2025e-gakka-full | 30 | 30 | PASS |
| kikai-seizu-cad3-2023l-gakka-full | 30 | 7 | PASS |
| kikai-shiage1-2023e-gakka-full | 50 | 4 | PASS |
| kikai-shiage1-2024e-gakka-full | 50 | 4 | PASS |
| kikai-shiage2-2023e-gakka-full | 50 | 5 | PASS |
| kikai-shiage3-2023e-gakka-full | 30 | 1 | PASS |
| kikai-shiage3-2024e-gakka-full | 30 | 8 | PASS |
