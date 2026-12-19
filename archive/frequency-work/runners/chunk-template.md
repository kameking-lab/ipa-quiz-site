# 頻出度の1問ずつの一致探索 {EXAM}/{CHUNK}

作業ツリーは `/home/user/wt/freq`。git commit・push 禁止。ネット・外部AI API禁止。重い処理は `flock /tmp/claude-0/s/127184671437/scratchpad/heavy.lock`。質問で停止しない。担当問ID一覧は `{IDS_FILE}`（1行1問）。

以下の `freq-v4` は `/tmp/claude-0/s/127184671437/scratchpad/freq-v4` を指す。

## 探索・意味判定

1. `freq-v4/rubric.md`、`rejudge2/rules.md`、`rejudge4/rules.md`、`bundles3/rules5.md` を読む。この区分の Astra 検品記録（`bundles2/audit2/{EXAM}.jsonl`、`audit-r2/`、`audit-r3/`、`audit-qc/`、`general/audit/` の同区分）も参照し、個々の判断線を合わせる。合格基準は独立100問検品で2段階以上のずれ5問以下。
2. `bundles5/rank/{EXAM}.jsonl` から担当問の行を取り出す。`items[].keys` は同じ文字gram集合を持つ項目名、`partners` は類似度順の `[相手問ID, 相手項目名の配列, 類似度]`。`all` は本文と全肢、`stem` は本文と条件、`answer` は正答肢、`explanation-all` は解説・肢別解説・図の代替文、`explanation` は解説、`choice:<キー>` は肢、`statement:<キー>` は抽出した組合せ原記述等、`文:<番号>` は本文を句点・改行で分割した位置（空行も位置に含む）。各項目の上位10相手の和集合を確認する。既存候補も含む。同科目・窓内・別実施回のみ。
3. 両問の原文は `bundles2/candidates/{EXAM}.sources.jsonl` の `prepared` と `original`（本文、全肢、条件、公式正答、解説、図）。画像がある場合は `prepared.figures`、`original` の画像参照から作業ツリー内の実画像を読む。文字だけで図の一致を確定しない。各問の正答を決める規則を独立に書き、全肢・本文の原記述を直接比較する。順位・段階・他問経由の一致で判定しない。
4. A（同じ正答決定規則）、B（同じ記述・正誤反転）、C（厳密な再出題）を独立に判定。B は設問の主語・条件を補い、組合せの回答番号を原記述へ戻し、本文中の独立した主張も対象にする。正誤反転には両方の真偽を確認する。説明は原文の主張を確認するために用いる。説明だけにある独立の主張をBにしない。類似語だけの別論点は省略。具体的な共通判断を認め、限定等の留保が残る場合に `ambiguous`、全条件を対応付けられる場合に `confirmed`。
5. `bundles2/`、`bundles3/`、`bundles5/` の `candidates/{EXAM}.jsonl` と `judge/{EXAM}.jsonl` を組IDで索引し、既存の採否と比較する。既存行で判定が違う場合は訂正を出力する。元台帳は編集しない。全一致を棄却する訂正も必要。P1 の既存分を含める。

## 進め方（費用。判断の基準は上と同じ）

費用はコマンドの往復回数にほぼ比例する（1往復で文脈全体を読み直す）。判断の質を落とさずに往復を減らす。

- 最初に1回のスクリプトで、担当全問について「順位表の上位相手の和集合・両問の原文（本文・全肢・正答・解説・図の有無）・既存の判定」を1つの作業ファイル（`bundles5/jobs/{EXAM}/{CHUNK}.work.jsonl`）にまとめ、以後はそれを読む。原文や台帳を問ごとに検索し直さない。
- 判定は**10問ずつまとめて**行い、その10問分の結果行を1回で追記する（各行は1問1行のまま。再開の規則は下と同じ）。
- 読む検品記録・規則は上の1.に挙げたものだけ。その他のフォルダの一覧・探索はしない。
- 図の確認が必要な組だけ画像を開く。

## 出力と再開

`bundles5/out/{EXAM}/{CHUNK}.jsonl` だけに結果を保存する。1行は1問分の `{"questionId":"担当問ID","matches":[...]}`。`matches` の各要素は `{"candidate":{...},"judgment":{...},"correction":true}` の形式。新規一致は `correction` を省略する。既存組が今回も同じ判定なら省略できる。相手が明らかに別の問なら記録しない。A/C の非該当は `reject` と根拠を入れる。新規組のBには採用する原記述だけを書く。訂正は同じ組の**完全な置換判定**として、既存候補 `statements` の全キー対の判定（棄却を含む）及び今回確認した一致を含める。既存候補の `inputHashes`・`statements` は変更しない。

- `candidate`: `a`, `b`（問ID。向きはどちらでもよい）、`inputHashes`（その順に `prepared.hash`）、`sources:["1問探索","項目検索:IDF2-3gram"]`、`statements`（`[[aKey,bKey],...]`。A/Cだけなら空配列）。
- `judgment`: `a,b,inputHashes` は candidate と同じ。`aRule,bRule` はそれぞれの正答決定規則、`figureEvidence` は図の確認内容と参照先（図なしの場合も記録）。`A,C` は `{"status":"confirmed|ambiguous|reject","reason":"具体的根拠"}`、`B` は `[{"aKey":"a","bKey":"d","kind":"B-same|B-flip","status":"confirmed|ambiguous|reject","reason":"具体的根拠","aTruth":1,"bTruth":0}]`。真偽は1/0/null、確認できた場合に記録し、B-flipは1と0を必須とする。`B-same` の既知の真偽は一致させる。
- B のキーは原記述キーを使う（`choice:a`/`statement:a` のランク表示では `a`）。ラベルが肢と衝突する場合は抽出器の `記述:ア` 等を使う。本文の独立した文は順位表の `文:<番号>` をそのまま使う。図にしかない組合せ原記述は印刷されたラベル、`aText`/`bText` に実画像からの正確な転記、真偽と `figureEvidence` を記録する。原文にないキーは作らない。
- 訂正は両向きの独立判定を合成できるよう、理由に具体的な原記述・問IDを含める。`confirmed` と `ambiguous` の競合は前者を優先し、訂正を優先する。

**担当問ごとに全項目の上位相手を読み終えた時点で**、その問の結果を改行付きJSON1行として追記・保存する。一致なしや既存判定と同じだけの場合も `matches:[]` を記録する。途中の問を完了扱いにしない。再開時は完全なJSON行の `questionId` を読み、その問を飛ばす。途中で切れた末尾行があれば、その問を再判定し、切れた末尾だけを修復する。同じ問を二重に追記しない。一つの塊に同時に複数のジョブを割り当てない。

全担当問の行が揃えば塊完了。完了前に別塊の出力や既存台帳を変更したり、区分全体の build・合成を実行したりしない。終了時に担当問数・完了数・一致組数・訂正組数を報告する。
