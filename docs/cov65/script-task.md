# 台本：まだ動画の無い資格を1回分ずつ（タスク名 c01〜c12）
1. docs/cov65/script-guide.md（書き方。A4 が最優先）と、origin/ops/video-script-brief の ops/video/R5-consensus.md（作り方の正本・JSON の形）を読む。docs/cov65/tasks.json の自分のタスク名の units を上から順に。
2. **直す**（既存の台本がある）：`for b in $(git branch -r | grep -E 'origin/cx/(yts|rev|aud|more)')` の video-scripts/ から unit を探し（先に `git fetch origin 'refs/heads/cx/yts*:refs/remotes/origin/cx/yts*' 'refs/heads/cx/rev*:refs/remotes/origin/cx/rev*' 'refs/heads/cx/aud*:refs/remotes/origin/cx/aud*' 'refs/heads/cx/more*:refs/remotes/origin/cx/more*'`）、aud → rev → yts の順に新しい版を使う。全問を公式の問題・正答と照らし、A2〜A4 に合わせて解説・visuals を書き直す。正答の違い・原文の抜け・読み仮名の表記は必ず直す。
3. **新しく書く**：origin/main の data/questions を正本に、全問の台本を書く。JSON の形は既存の台本（例：origin/cx/rev37-20261201 の video-scripts/）に合わせる。
4. 出力は video-scripts/<unit>/{reading/*.json, manifest.json, check.json, review.md, figures/}。**1 unit 終えるごと**（長いものは20問ごと）に、ブランチ cx/<タスク名>-cov65 へ push。この ops ブランチから作り、他のファイルは変えない。PR は作らない。
5. 最後に自分の全問を、音だけで解ける・正答が公式と一致・読み仮名の表記0・中学生に分かる、の4点で見直す。質問せず最後まで。最後の返事は4行（unit ごとの問数、補った問、held、残り）。
