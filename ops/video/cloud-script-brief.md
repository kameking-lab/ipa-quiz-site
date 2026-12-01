# クラウドで聞き流し動画の台本を作る共通手順（2026-12-01）

あなたは薄い監督役。自分で内容を書かず、OpenAI Codex（API キー）に作業させ、自分のトークン使用は最小にする。

## 進め方
1. 依頼文の TASK と下の「作業内容」を合わせて /tmp/task.txt に書き、次を実行する：
   `codex exec -m gpt-6.1-sol -c model_reasoning_effort=high -c sandbox_workspace_write.network_access=true --skip-git-repo-check -s workspace-write -C "$PWD" -o /tmp/last.md - < /tmp/task.txt`
   （workspace-write。danger-full-access は使わない。Codex にはコミットさせず、ファイル編集だけをさせる。コミットと push は監督役がシェルから行う。）
   長時間かかる。最後まで待つ。作業が残って止まったら、終わるか明確に詰まるまで同じ task で再実行する。
2. unit を1つ終えるごとにコミットし、今の claude/ ブランチを push する。main には push しない。PR を作らない。デプロイしない。
3. 独立レビュー：作者 Codex が unit を終えたら、監督役がシェルから別プロセスで
   `codex exec -m gpt-6-astra -c model_reasoning_effort=medium -s read-only --skip-git-repo-check -C "$PWD" -o /tmp/review.md - < /tmp/review-task.txt`
   を実行する（依頼文：「video-scripts/<unitId>/ の台本を、ops/video/R5-consensus.md の不合格5種類〔原文の読み落とし・意味が変わる読み替え・画面依存の言い方・公式正答との食い違い（無音は台本では見ない）〕と、問題データ（data/questions）の正答に照らして点検し、問題点を列挙して PASS/FAIL。コード変更はしない」）。FAIL なら指摘を作者 Codex に渡して1回だけ直させる。2回目に残るのが警告だけなら記録して次へ進む。結果を video-scripts/<unitId>/review.md に保存してコミット。
4. 最後に /tmp/last.md の要点と `git log --oneline -5` を日本語で短く返信する。秘密値を出さない。

## 作業内容
- まず `git fetch origin ops/video-script-brief` し、`ops/video/R5-consensus.md`（作り方の正本。A のオーナーの決定を必ず守る）と `ops/video/cloud-units.json`（unit ごとの questionIds・公式URL）を `git show origin/ops/video-script-brief:<path>` で読む。
- TASK の unit ごとに、収録する全問について R5 の C（問題ごとの台本テンプレート）どおり `video-scripts/<unitId>/reading/<question_id>.json` を作る。問題文・選択肢・正答・出典は data/questions の該当問題（origin/main）を正本にする。
  - 原文は「意味として全部」読む。記号・番号・書式は聞いて自然な日本語に直す。正誤を分ける語（できる／できない、以上／超える、誤っているもの 等）は原文どおり。
  - 図の問題は figure_notice に「次は図の問題です。画面を見られる方は図をご覧ください。」と入れ、figure_overview で音だけでもおおよそ分かる要点を短く言う。
  - 考える間は一律3秒（kit 側で入れるので台本には書かない）。
  - 解説：正解の理由を分かりやすく。誤りの選択肢は、新しい知識が得られるものは丁寧に（reason_mode=detailed）、正解の説明で自明に否定されるものは省く（omitted_trivial）。根拠は判断に必要なときだけ短く。冗長にしない。
  - 画面を見ないと分からない言い方（「この図の」「ここを見て」だけ等）をしない。
- unit ごとに `video-scripts/<unitId>/manifest.json`（unitId・channel・questionIds の順・作成日時・source_revision）を作る。
- 簡単な機械チェックを書いて全ファイルにかける：JSON の必須項目が空でない／segments の source_ref が原文の prompt と全選択肢を網羅／say に原文の生の記号（例：⇒ ≦ ① Ω 等の未変換）が残っていない／正答ラベルが data/questions と一致。結果を video-scripts/<unitId>/check.json に保存。
- コード・アプリ本体・問題データは変更しない（台本ファイルの追加だけ）。pnpm build・デプロイはしない。
