対象: mokuzo-kenchikushi, sekou-1kenchiku ／ 短い解説 905問 ／ 選択肢別の欠け 0問（mokuzo-kenchikushi 497/0・sekou-1kenchiku 408/0）

# 作業依頼 62-expl-mokuzo-kenchikushi

## 共通（必ず守る）
- 対象リポジトリ: kameking-lab/ipa-quiz-site（公開リポジトリ）。過去問AI（kakomon-ai.jp、Next.js 16 / React 19 / TypeScript strict / pnpm）。
- 最初に CLAUDE.md と AGENTS.md を読む。料金の記述は古い。実態は「月額980円（税込）・無料は1日10問・7日間無料トライアル」。
- 作業の始め方: `git fetch origin main` → `git checkout -b cx/burn-X59-1212 origin/main`。
- 成果の出し方: 作業ブランチ `cx/burn-X59-1212` にコミットして origin に push する。PRは作らない。main への push・デプロイはしない。30分ごとに、動く状態でコミットして push する。全部終わらなくても、終わった分は必ず push する。push できない環境なら、最終メッセージに変更の差分（git diff）を出す。
- この作業はネットに出られない前提で行う。外部のサイト・PDF・APIは使わない。サイトのAI（Gemini など）も呼ばない。解説や判断は自分で書く。
- 変えないもの: 料金・無料枠・トライアル、決済・解約の流れ、広告、AIのモデル・回数制限・費用上限、Vercel の設定と vercel.json、環境変数。
- 問題データ: 問題文・選択肢・正答（answer）・出典・公開可否（needsReview, publicAllowed など）は変えない。正答に疑いがあれば直さず、最終報告の「質問」に問題IDと理由を書く。確かめられない事実（年度で変わる数値、法改正、統計）は書かないか「出題当時の」と明記する。
- data/ を変えたら次を実行して、生成物も一緒にコミットする: `pnpm -s questions:write`、`cd mobile && npx tsx --tsconfig tsconfig.scripts.json scripts/generate-catalog.ts`。
- 検証: `pnpm validate:questions`、`pnpm typecheck`、変更に関係する vitest。テストを飛ばす・無効にすることはしない。
- 手元のパス・個人情報・鍵・社内の数字は書かない。担当範囲外のファイルは触らない。
- 最終報告（日本語）: 1. 変えた点（件数・ファイル） 2. 確認した点（実行した検証と結果） 3. 残った課題（件数と理由） 4. 質問 5. コミットした最後のハッシュとブランチ名。

# 担当: 次の試験の「解説の補強」
対象の試験コード: mokuzo-kenchikushi, sekou-1kenchiku（data/questions/<コード>/ 配下）

問題文・選択肢・登録済みの正答（answer）を正として、解説だけを補強する。正答に疑いがあっても直さない（この環境はネットに出られない）。
1. 対象試験の公開中の選択式問題について、次を数える: (a) 解説（explanation）が空・極端に短い（目安80字未満）・定型文だけ、(b) 選択肢別の説明（choiceExplanations 等、スキーマにある項目）が欠けている・定型文だけ。既存の監査スクリプト（scripts/audit-*.ts）で使えるものは使う。
2. (a)(b) に当たる問題の解説を、受験者が読んで納得できる具体的な根拠付きで書く。正答の根拠と、各誤肢がなぜ誤りかを書く。法令・制度・数値など、問題文と一般的な確立した知識から確かに言えることだけを書く。年度で変わり得る数値・法改正・統計は「出題当時の」と明記するか、書かない。
3. 正答（answer）・問題文・選択肢・出典・公開可否（needsReview, publicAllowed など）は変えない。解説を書いていて正答が誤っていると疑われる問題は、解説を書かずに報告の「質問」に問題IDと理由を列挙する。
4. 件数が多くても途中でやめず、対象試験の全問をやり切る。終わったら `pnpm validate:questions` と対象試験に関係するテストを通す。
5. 最終報告に、試験ごとの着手時と完了時の件数表を入れる。
