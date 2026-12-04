# 保育士試験 令和8年後期（地域限定を含む）筆記9科目・未公開ステージング

公式正答は2026年11月30日に公表。問題原文と正答を収録し、公開に向けて解説と図版の照合を進める段階。

- 出典: https://www.hoyokyo.or.jp/exam/pasttest/08-2.html（問題PDF 08AP1-2.pdf〜08AP9-2.pdf）
- 試験日: 2026-10-24・25（公式試験案内ページ）
- `questions.json`: 9科目160問の原文（PDFテキスト層から転記し、表・下線・組合せ表・楽譜・図のページは画像で確認）。各科目に PDF の SHA-256。
  - 科目別問数: 保育原理20・教育原理10・社会的養護10・子ども家庭福祉20・社会福祉20・保育の心理学20・子どもの保健20・子どもの食と栄養20・保育実習理論20
  - 保育実習理論の問1・4・5は、解答に必要な楽譜を公式問題PDFから確認できない。本文・選択肢は保存している。
  - `underlinedSegments`（任意）: 下線部の範囲を画像で確認した記録。前期ファイルにはないキーなので、公開データ化の際は問題文表記へ反映するか削除する。
  - 保育原理 問20・子どもの食と栄養 問6 の表は markdown 表で転記（後者のセル内改行は `<br>`、見出し行「グループ／主な食品」は転記者の補い）。公開時は前期ファイルの表の書き方に合わせて整える。
- `official-answers.json`: 9科目160問の公式正答表と取得記録。番号付きの158問は選択数まで原文と照合済み。社会福祉の問16と子どもの保健の問18は、公式の「全」を `scoringExceptions` に記録。
- `figure-assets.json` と `figures/`: 保育実習理論の問3の五線譜、問4の鍵盤図、問12の図1と選択肢1〜5の計8点。公式PDFの物理ページ、切り出し座標、ファイルのSHA-256を記録した。

## 11/30 以降の仕上げ手順

1. 公式正答を `official-answers.json` から反映する。「全」の2問には受験者全員を正解扱いとした公式の発表を注記する。
2. 全問・全肢の独自解説を作成する（前期 `data/questions/hoikushi/2026-early.json` と同じ形式: `officialAnswer`, `choiceExplanations`, `topicTags`, `lawSensitive`, `reviewStatus`, `evidenceUrls`）。`lawReferenceDate` は `2026-10-24`。
   保育実習理論の問3・7〜10・12〜20は、[解説の下書きと根拠資料](ap9-explanation-notes.md)を参照する。
   問3・4・12の設問図は `imageUrls` に対応する。問12の選択肢図は `officialChoiceNumber` の1〜5をア〜オに対応させて `choiceImageUrls` に設定する。
3. 別エージェントで公式PDF・公式正答と照合する独立レビューを行い、PASS するまで直す。結果を `reports/hoikushi-review.md` に保存する。
4. `data/questions/hoikushi/2026-late.json` を書き出し（`season: "late"`, `examLabel: "令和8年度後期・地域限定保育士試験"`, 各科目の `sourceAnswerUrl` は 08-2.html）、`data/questions/hoikushi/index.ts` に
   `HOIKUSHI_2026_LATE_QUESTIONS = buildRound(source2026late as HoikushiSource)` を追加して `HOIKUSHI_QUESTIONS` に連結する。
   `lib/exam-config.ts` の hoikushi は既に `seasons: ["early", "late"]`・`yearRange 2025–2026` なので変更不要。
   SEO 文言（`lib/seo/exam-meta.ts` の「令和8年度前期の1回分154問」「令和7年度後期は未公開」）と `lib/qualifications/catalog.ts` の件数は親が直す（`reports/hoikushi-registry.md`）。
5. `pnpm validate:questions`・`pnpm typecheck`・`__tests__/questions/hoikushi-round1.test.ts` を通す。
