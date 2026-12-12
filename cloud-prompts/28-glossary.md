# 作業依頼 28-glossary

## 共通（必ず守る）
- 対象リポジトリ: kameking-lab/ipa-quiz-site（公開リポジトリ）。過去問AI（kakomon-ai.jp、Next.js 16 / React 19 / TypeScript strict / pnpm）。
- 最初に CLAUDE.md と AGENTS.md を読む。料金の記述は古い。実態は「月額980円（税込）・無料は1日10問・7日間無料トライアル」。
- 作業の始め方: `git fetch origin main` → `git checkout -b cx/burn-glossary-1212 origin/main`。
- 成果の出し方: 作業ブランチ `cx/burn-glossary-1212` にコミットして origin に push する。PRは作らない。main への push・デプロイはしない。30分ごとに、動く状態でコミットして push する。全部終わらなくても、終わった分は必ず push する。push できない環境なら、最終メッセージに変更の差分（git diff）を出す。
- この作業はネットに出られない前提で行う。外部のサイト・PDF・APIは使わない。サイトのAI（Gemini など）も呼ばない。解説や判断は自分で書く。
- 変えないもの: 料金・無料枠・トライアル、決済・解約の流れ、広告、AIのモデル・回数制限・費用上限、Vercel の設定と vercel.json、環境変数。
- 問題データ: 問題文・選択肢・正答（answer）・出典・公開可否（needsReview, publicAllowed など）は変えない。正答に疑いがあれば直さず、最終報告の「質問」に問題IDと理由を書く。確かめられない事実（年度で変わる数値、法改正、統計）は書かないか「出題当時の」と明記する。
- data/ を変えたら次を実行して、生成物も一緒にコミットする: `pnpm -s questions:write`、`cd mobile && npx tsx --tsconfig tsconfig.scripts.json scripts/generate-catalog.ts`。
- 検証: `pnpm validate:questions`、`pnpm typecheck`、変更に関係する vitest。テストを飛ばす・無効にすることはしない。
- 手元のパス・個人情報・鍵・社内の数字は書かない。担当範囲外のファイルは触らない。
- 最終報告（日本語）: 1. 変えた点（件数・ファイル） 2. 確認した点（実行した検証と結果） 3. 残った課題（件数と理由） 4. 質問 5. コミットした最後のハッシュとブランチ名。

# 担当: 用語集の拡充（検索流入向け・新しく作る作業）
data/glossary.ts（用語集）と、それを表示するページの仕組みを読み、既存の型・スキーマに合わせて用語を増やす。
1. 受験者が多い資格（ip, fe, sg, ap, takken, fp2, fp3, sharoushi, eisei1, eisei2, denken3, kikenbutsu-otsu4）の公開中の問題データ（問題文・選択肢・解説）から、繰り返し出る専門用語を数える。数え方（対象範囲・方法）を docs/glossary-expansion-20261212.md に書く。
2. 出現回数の多い順に、用語集に未収録の用語を資格ごとに最大50語加える。各用語: 2〜4文の説明（試験で問われる観点を含める）、関係する資格、その用語が出る問題へのリンク（既存の内部リンクの形式。正規URLのみ）。
3. 説明は確立した定義だけを書く。法令の数値や年度で変わる事実は書かない。
4. 用語ページを新たに静的生成する場合は、増えるページ数を docs に数で書き、1,000ページを超えるなら資格を絞る。既存の revalidate やキャッシュの設定は変えない。
5. テスト: 追加した用語の重複がないこと・リンク先が実在する問題であることを確かめるテストを足す。
