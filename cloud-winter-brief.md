# 1〜4月の国家試験：足りない年度を足す（2026-12-04）

あなたは薄い監督役。自分で内容を書かず、Codex（API キー、使った分だけクレジットが減る）に作業させ、自分の出力は最小にする。
共通の決まりは `git show origin/ops/cloud-qual-brief:$(git ls-tree --name-only -r origin/ops/cloud-qual-brief | grep cloud-qual-brief.md)` を読み、次の点だけ読み替える。
- 作る人：`codex exec -m gpt-6.2-sol -c model_reasoning_effort=medium`。見る人：`codex exec -m gpt-6.2-astra -c model_reasoning_effort=medium -s read-only`（1回分につき1回。直した後は、直した問題だけをもう1回）。
- 「直近2回」ではなく、TASK に書いた回だけを足す。既にある資格への追加で、資格は新しく作らない。既存の年度ファイルの形・科目分け・出典の書き方に合わせる。
- 公式PDFは origin のブランチ ops/source-pdfs-20261204 の `<slug>/<回>/` にある（manifest.json つき）。外へ取りに行かない。足りないものは報告に書いて次へ進む。
- むだ使いをしない：1回の Codex で1回分だけ作る。PDF 全部を何度も読ませず、科目ごとに読む。会話を20万トークンより長くしない（長くなったら新しい実行で続きから）。同じ失敗を2回したら止めて報告する。
- 解説は、正解の理由と、知識になる誤りの選択肢の理由。定型文・水増しは不可。法令・制度は「出題時点」と、今変わっている点が確かなら一言。
- 図・表・事例文の共有が要る問題は、既存の仕組み（共有の事例文、hasImage）に合わせる。公式に採点除外・複数正答の問題は、既存の扱いに合わせる。
- 検査：公式PDFの正答表から機械で抜いた正答と全問照合（0件不一致）、問題数の照合、pnpm validate:questions --exam=<slug>、型チェック、関係するテスト。build・デプロイ・PR・main への push はしない。
- 1回分が終わるごとにコミットして claude/ ブランチへ push。コミット文の最後に「Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>」。
- 最後に、足した回・問題数・除外と理由・ブランチ名を日本語で短く返信する。秘密値は出さない。
