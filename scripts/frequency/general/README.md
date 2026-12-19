# 頻出度の汎用生成

公開・演習可能コーパス（`getQuestionsByExamStrict`）の区分コードを指定する。実施年度・実施回・科目の確認から始め、原文の直接判定だけを得点の入力にする。

作業ツリー直下で、共有の重処理ロックを使う。

```bash
TSX_DISABLE_CACHE=1 TSX_TSCONFIG_PATH=scripts/tsconfig.question-corpus.json flock /tmp/claude-0/s/127184671437/scratchpad/heavy.lock node --import tsx scripts/frequency/general/main.ts discover sc
```

`freq-v4/general/candidates/sc.json` に全公開問の科目・年度・実施回・採否・出典、窓と件数が入る。区分固有の科目区分、年度と実施回の根拠を確認して progress に残す。窓の末尾は全公開原文の最大収録年度。個別実施回が非公表のCBT公開問題は年度の公開セットを1回とみなし、ipの2009～2020年度及びfeの旧午前は従来の実施回を保持する。旧午前と科目A、旧午後と科目Bは別科目。その他の実施回未確定の公開版、記述式等は除外する。窓外の実施回確定問は採点対象として残し、窓内の一致がある場合だけ点が付く。科目ごとに窓内実収録年度が1年度以下なら段階なし。残る科目の全問で資格内の段階を作る。

`candidates/sc.jsonl` の各組の両原文は `candidates/sc.sources.jsonl` の ID で取得できる。図は元の参照先のローカル画像を確認する。疎チェックアウトで画像がない場合は台帳の `figures.missing` に記録し、図による候補探索が未完了である旨を進捗に残す。候補探索には文字・正答・選択肢、原記述の類似、厳密な全文キー、画像指紋を用いる。候補抽出結果は確度の判定には使わない。

ローカルの過去の検証画像を収集済みの場合、`discover sc --image-root <dir>` でそのディレクトリを使える。画像は元URLに対応する `public/` または `private-assets/` 以下の位置に置く。入力図の所在が変化した場合、既存の候補・判定を保存して候補探索をやり直す。

候補を絞り込む場合は `discover <exam> --top-k <n> --answer-group-max <n> --scratch <新ディレクトリ>` と指定する。本文系の類似度は原文・正答・全肢・条件・解説の科目内IDF付き文字3-gramで計算し、原記述は既存の類似度を使う。それぞれ異なる相手の問題を上位n件まで選び、どちらかの端点で選ばれた組を残す。タグ単独の候補は省く。正答表現一致はグループの問数が上限以下の場合に採用する。厳密な全文一致と図候補は上限の対象外。オプションは両方とも省略できる。指定した設定は候補台帳に記録される。

追加探索は `discover <exam> --base-candidates <既存のcandidatesディレクトリ> --additional-top-k <n> --scratch <追加分の保存先>` で行う。既存候補と原文台帳を照合し、既存組を除いてから正答・本文の交差、選択肢の重なり、組合せの原記述、肢別解説などで順位を付け、各問が指名した上位n組の和集合を保存する。保存されるのは追加分の `candidates/<exam>.jsonl` のみ。原文と入力ハッシュは既存の `sources.jsonl` に対応する。候補の `statements` が空でも、他の候補と同様に全肢の採否を判定する。

検品方式の項目探索は、既存候補のディレクトリをカンマで並べて指定する。

```bash
TSX_DISABLE_CACHE=1 TSX_TSCONFIG_PATH=scripts/tsconfig.question-corpus.json flock /tmp/claude-0/s/127184671437/scratchpad/heavy.lock node --import tsx scripts/frequency/general/main.ts discover <exam> --item-search <n> --base-candidates <bundles2>/candidates,<bundles3>/candidates --scratch <bundles4>
```

最初のディレクトリの原文台帳・メタデータと全候補台帳の入力ハッシュを照合する。同一科目の窓内問題について本文・全肢を含む原文、正答、解説・肢別解説・図の代替文、各選択肢、本文の16字超の文、組合せの原記述を索引にし、全実施回の各項目から文字2〜3-gramの科目内IDF重み付きコサイン類似度で探索する。別実施回かつ既存台帳にない相手を、項目ごとに相手問内の最も近い項目で順位付けし、上位n問の和集合を保存する。両項目が原記述の場合はキー対も候補の `statements` に登録する。本文中の組合せ記述は文字幅を揃えた印刷ラベル（例 `a`, `A`, `①`）で参照できる。選択肢キーと重なる新規原記述は `記述:ア` のように区別する。従来認識済みの原記述キーはそのまま使う。公式正答の組合せを解釈できる場合は正誤を取り出し、それ以外は `null` とする。

検品記録を使った再現率校正は `calibrate-item-search.ts <freq-v4> <校正の出力先> 5,10,20,40,60` で、同じ探索の最小指名順位から各設定の再現率と追加組数を計算する。`--emit` を指定すると比較した最大nの追加候補も保存する。校正には共有の重処理ロックを使い、既存候補や検品記録を読み取る。

## 判定ファイル

`judge/sc.jsonl` に候補1組につき1行の `PairJudgment`（`judgments.ts`）を保存する。候補の向き・両ID・`inputHashes` を引き継ぐ。各問の正答の決め手を `aRule`、`bRule` に記述し、本文・全肢・正答・解説・図を確認して A、B、C を独立に判定する。

- A と C はそれぞれ `status` と `reason` を記録する。
- B は原記述キー `aKey`、`bKey` ごとに `kind`（`B-same` または `B-flip`）、`status`、`reason` を記録する。候補にある全キー対の採否に加え、全肢の比較で見つけた一致も登録する。原文で正誤を確認・補正した場合は `aTruth`、`bTruth`（1/0/null）を記録する。
- `status` は `confirmed`、`ambiguous`、`reject` のいずれか。判定線は `freq-v4/rubric.md`、`rejudge2/rules.md` に従う。
- `figureEvidence` に確認した図表の内容・一致点・差、必要な図が未確認の場合はその箇所を記述する。図がない場合はその旨を記述する。

候補0組は0行の判定ファイルを用意する。原文ハッシュ・候補の過不足・重複・肢参照・真偽の競合があれば生成は失敗する。

## 生成と照合

```bash
TSX_DISABLE_CACHE=1 TSX_TSCONFIG_PATH=scripts/tsconfig.question-corpus.json flock /tmp/claude-0/s/127184671437/scratchpad/heavy.lock node --import tsx scripts/frequency/general/main.ts build sc
```

出力先は `freq-v4/general/out/data` と `out/audit`。複数区分を明示できる。出力先に既存の manifest がある場合は他区分を保って更新する。`--previous-manifest <file>` で以前と同一のデータの revision を維持できる。`--out <別ディレクトリ>` でもう一度生成し、両ファイルのバイト一致を確認する（まとめて比較する場合は同一の区分集合を指定する）。候補・原文入力が変わった場合は以前の判定を保存し、`--scratch <新ディレクトリ>` で候補を取り直し、変化を再判定する。

段階と得点の算出は v2 の `buildRevisedData` を利用する。検品結果が未取得の段階あり区分は manifest の `pending`、段階なし区分は `insufficient`。Astra の無作為100問検品で指定された基準を満たした revision を合格として扱う。

追加候補の判定が揃った後は、従来の `build <exam> --scratch <既存の保存先>` に `--extra-candidates <追加分のcandidatesディレクトリ> --extra-judge <追加分のjudgeディレクトリ>` を付けて両台帳を生成に使う。追加台帳が複数ある場合は `--extra-candidates <dir1>,<dir2> --extra-judge <dir1>,<dir2>` と同じ順序で指定する。既存・追加それぞれに全件の判定が必要で、重複組や入力ハッシュの不一致も検証する。追加0組の場合は追加判定ファイルを省略できる。

既存の労働安全コンサルタントは試験ライブラリ専用の当初の経路で処理済み。汎用経路は公開コーパスの区分を対象とする。
