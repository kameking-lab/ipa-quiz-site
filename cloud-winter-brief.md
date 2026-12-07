# 1〜4月の国家試験の年度補充（2026-12-08）

クラウド環境 `codex-worker` の `ipa-quiz-site` で実行する。TASK に指定された既存資格の1回分を1セッションで扱う。監督役は対象・差分・検査を管理し、作成と独立レビューは別の Codex 実行に任せる。

## 対象回と原典

1. `git log --oneline -5`、`git status --short --branch`、最新の `origin/main` を確認する。資格の `data/questions/<slug>/index.ts`、`data/qualification-staging`、`data/exam-library`、同じ回の進行中のブランチを比較する。表示年度と実施年・回次を対応させ、既存の設問を再作成しない。一部収録なら不足範囲だけを扱う。
2. `ops/source-pdfs-20261204` に対象回の `manifest.json` があれば、試験・回次・科目と SHA-256 を確認して使う。不足資料は TASK の公式PDFと公式一覧から取得する。公式サイトへのアクセス間隔は1秒以上とし、問題・正答・別冊・公式訂正と採点上の扱いをそろえる。公式正答がHTML表ならその表を使う。資料不足やアクセス制限で整合性を確認できない範囲は、該当URLと番号を記録する。

## データ追加

- 作成は `codex exec -m gpt-6.2-sol -c model_reasoning_effort=medium -s workspace-write -C "$PWD" - < /tmp/task.txt`。原典と合格条件を依頼文に入れる。PDFは科目ごとに確認し、20万トークンを超えそうなら引き継ぎを残して区切る。同じ失敗が2回続いたら原因と対象を報告する。
- 近接回の登録・データ形式を踏襲する。`year`、`season`、`session`、`qNumber`、必要な `part` で重複を確認する。問題文・肢・公式 `answer` は原典どおりとし、`sourcePdfUrl` と `sourceAnswerUrl`、取得済みなら既存の固定出典フィールドを付ける。公式の複数正答、全員正解、採点除外、共有事例、必要な図・別冊は資格の既存方式に合わせる。図には `hasImage` と既存形式の代替テキストを付ける。
- 全肢の正誤と理由を独自の文章で書く。法令・制度は出題時点を示し、現行の扱いは公式根拠が確認できたものを補う。疑義や誤植は公式の本文・正答を維持し、解説に短く注記する。課金、AI設定、他資格に変更を広げない。

## 検査と引き渡し

1. 公式正答表から別に抽出・転記した正答と、全問を公式番号・枝番で突合して不一致0件を確認する。公式問題数と既存・追加・採点除外・資料不足の内訳を一致させる。本文・肢・図と解説も原典で確認する。
2. Node 22とリポジトリ指定のpnpmで `pnpm install --frozen-lockfile --prefer-offline`。公開データは `pnpm validate:questions --exam=<slug>` で対象件数が正であること、スキーマ・公開品質ゲートのエラー0件を確認する。非公開データは登録済みの `pnpm validate:questions --staging=<id>` または専用検査で、対象ファイルを実際に検査したことを確認する。対応する検査がなければ記録する。新規差分に既存の品質例外を流用しない。
3. `pnpm exec tsx --tsconfig scripts/tsconfig.question-corpus.json scripts/audit-explanation-vs-answer.ts` で公式正答を否定する解説を監査する。全体監査に加え、1で対象差分を照合する。対象のローダー・年度一覧・画像の関連テストは `pnpm exec vitest run <対象> --maxWorkers=1`。型検査はクラウドで `NODE_OPTIONS=--max-old-space-size=6144 pnpm typecheck` を通す。Windowsの共有機では型検査を実行しない。
4. 監督役は別プロセスで `codex exec -m gpt-6.2-astra -c model_reasoning_effort=medium -s read-only -C "$PWD" - < /tmp/review-task.txt` を実行する。公式資料と差分を独立に照合し、問番号付きでPASS/FAILを記録する。修正後は修正問と影響を受ける共通素材を再レビューする。
5. 監督役が `reports/cloud-<slug>-<回>.md` に回次・追加問数・出典・除外・検査結果を記録し、コミットして当該セッションの `claude/*` へ push する。コミット末尾は `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`。PR、mainへのpush、ビルド、デプロイ、Vercel操作は行わない。返信に回次・追加数・除外と理由・検査結果・コミットとブランチ名を記す。秘密値は出力しない。
