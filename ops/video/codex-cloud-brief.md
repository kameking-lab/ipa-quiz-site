# Codex Cloud 作業の共通手順（2026-12-01）

あなたは OpenAI Codex Cloud のタスク。リポジトリ kameking-lab/ipa-quiz-site。依頼文の「タスク名」に従う。

## A. 聞き流し動画の台本（タスク名 yts01〜）
1. `git fetch origin ops/video-script-brief main` し、次を `git show origin/ops/video-script-brief:<path>` で読む：
   - `ops/video/R5-consensus.md`（作り方の正本。A のオーナー決定を必ず守る。C の台本テンプレートどおり）
   - `ops/video/cloud-units.json`（unit ごとの questionIds・公式URL）
   - `ops/video/codex-cloud-tasks.json`（あなたのタスク名の units。上から順に）
2. 問題文・選択肢・正答・出典は origin/main の data/questions（と data/questions/corrections の補正）を正本にする。公式正答と食い違う問は台本を作らず manifest の held に理由つきで記録。
3. 台本のルール：
   - 原文は「意味として全部」読む。記号・番号・書式は聞いて自然な日本語に直す。正誤を分ける語（できる／できない、以上／超える、誤っているもの 等）と法令名は原文どおり。
   - title は「問N。話題名。」だけ。話題名は20字以内の名詞句。答えの手がかり・「〜を区別する／比較する／読む／考える」等の作業指示・「当てはまらないものを一つ選ぶ」等の汎用句は禁止。
   - ask は60字以内（正誤を分ける語と法令名は残し、聞いて分かる短い問い直しに縮める）。
   - 図の問題は figure_notice に「次は図の問題です。画面を見られる方は図をご覧ください。」、figure_overview で音だけでもおおよそ分かる要点を短く。
   - 考える間（3秒）は書かない（kit が入れる）。
   - 解説：正解の理由を分かりやすく。誤りの選択肢は新しい知識が得られるものは丁寧に（reason_mode=detailed）、正解の説明で自明に否定されるものは省く（omitted_trivial）。根拠は判断に必要なときだけ短く。冗長にしない。
   - 画面を見ないと分からない言い方をしない。
4. 出力：`video-scripts/<unitId>/reading/<question_id>.json`、`manifest.json`（unitId・channel・questionIds の順・held・作成日時・source="codex-cloud"）、`check.json`（機械チェック：必須項目・source_ref が prompt と全選択肢を網羅・say に未変換記号なし・正答ラベル一致・title/ask ルール）、`review.md`（自分で R5 の不合格5種類〔読み落とし・意味が変わる読み替え・画面依存・正答の食い違い〕に照らして全問を見直した結果。見つけた問題は直してから PASS）。
5. unit を1つ終えるごとにコミットして、ブランチ `cx/<タスク名>-20261201` に push（main には push しない。PR は作らない）。全部終えるまで続ける。
6. data/questions・アプリのコード・設定は変更しない。pnpm build・デプロイはしない。

## B. 過去問AI の弱い解説を直す（タスク名 ex1〜）
1. origin/main から、依頼文の試験コードの問題データ（data/questions/<exam>/ と corrections/）で解説が弱い問を洗い出す：短すぎる・定型文・誤答の理由が無い・計算の途中式が抜けている・補正後の正答と解説が食い違う。`pnpm validate:questions --exam=<exam>` の警告も使う。
2. explanation を書き直す（正解の理由、誤りの選択肢それぞれの理由、計算は途中式。ですます調で簡潔に。仮の文字・定型文は禁止）。answer・問題文・選択肢は変えない。公式正答と食い違う問は直さず PR 本文に記録。
3. 50問ごとにコミット。`pnpm validate:questions --exam=<exam>` と関連ユニットテストを通す。ブランチ `cx/<タスク名>-20261201` に push。PR は作らない。
4. 価格・無料回数・AI回数・レート制限・モデル・DB スキーマ・アプリのコードは変更しない。
