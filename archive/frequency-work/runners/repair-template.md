# 頻出度 修正 {EXAM} 第{R}回（Sol 6.2）

作業ツリー /home/user/wt/freq は読むだけ（git の書き込み禁止。読み取り専用 git show は可）。ネット・外部AI APIなし。質問で止まらない。
書き込みは、この区分 {EXAM} の次のファイルだけ: freq-v4/bundles2/judge/{EXAM}.jsonl、freq-v4/bundles3/judge/{EXAM}.jsonl、freq-v4/bundles5/candidates/{EXAM}.jsonl、freq-v4/bundles5/judge/{EXAM}.jsonl、freq-v4/bundles5/repair/{EXAM}-r{R}.md（すべて /tmp/claude-0/s/127184671437/scratchpad/ の下）。生成（build）は下のコマンドで実行してよい（出力は freq-v4/bundles2/out/）。他の区分のファイルは触らない。

## 状況
{SITUATION}

## 基準
- 判定線: freq-v4/rubric.md、freq-v4/rejudge2/rules.md、freq-v4/rejudge4/rules.md、freq-v4/bundles3/rules5.md。判定ファイルの形式: scripts/frequency/general/README.md「判定ファイル」と judgments.ts。
- 合格基準: Astra 6.3 の無作為100問検品で、2段階以上ずれる問題が5問以下。**Astra の実例と食い違う結論は出さない**（Astra の線に合わせる）。
- 両原文: freq-v4/bundles2/candidates/{EXAM}.sources.jsonl（本文・全肢・正答・解説・図。図は作業ツリーの public/ か git show）。

## やること
1. 生成コマンドを実行し、形式エラー（存在しない原記述・正誤の不整合・候補との過不足など）があれば、該当行を原文で確かめて直す（直すのは判定ファイルの該当行だけ）。
2. Astra の検品記録（あれば）のずれを型に分ける: 生成側が低い（拾い漏れ・reject しすぎ）、生成側が高い（採りすぎ・重み1と0.5の差）。
3. 1問ずつ探索の結果（freq-v4/bundles5/out/{EXAM}/）は既に反映済み。**拾い漏れの型は、候補一覧に頼らず区分の全問で探す**: 窓内の各問について、同じ科目の他の実施回の問題を、その型（同義記述・正誤反転・穴埋め/組合せの各記述・定義の向き・図の再利用など）で探し、見つけた組を freq-v4/bundles5/candidates/{EXAM}.jsonl に追記（既存行と同じ形式。a・b・inputHashes は sources の値、sources は ["修正:<型>"]、statements は []）し、判定を freq-v4/bundles5/judge/{EXAM}.jsonl に追記。既存の組と重複させない。
4. 採りすぎの型は、既存の判定（bundles2/judge・bundles3/judge・bundles5/judge）の該当組を全件見直して直す。
5. 生成コマンドで成功を確かめ、段階分布を記録。
6. freq-v4/bundles5/repair/{EXAM}-r{R}.md に、型ごとの件数（追加組・変更組の向き）、段階分布、要点を書く。

生成コマンド（作業ツリー直下）:
TSX_DISABLE_CACHE=1 TSX_TSCONFIG_PATH=scripts/tsconfig.question-corpus.json NODE_OPTIONS='--max-old-space-size=9216' flock /tmp/claude-0/s/127184671437/scratchpad/heavy.lock node --import tsx scripts/frequency/general/main.ts build {EXAM} --scratch /tmp/claude-0/s/127184671437/scratchpad/freq-v4/bundles2 --extra-candidates /tmp/claude-0/s/127184671437/scratchpad/freq-v4/bundles3/candidates,/tmp/claude-0/s/127184671437/scratchpad/freq-v4/bundles5/candidates --extra-judge /tmp/claude-0/s/127184671437/scratchpad/freq-v4/bundles3/judge,/tmp/claude-0/s/127184671437/scratchpad/freq-v4/bundles5/judge

最終メッセージ（日本語・短く）: 型ごとの件数、段階分布、生成の成否。
