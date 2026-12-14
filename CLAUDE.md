# IPA Quiz — Claude Code 向け指示書

最終更新 2026-12-11、実態に合わせて改訂

本ファイルは Claude Code (Cursor 等) に対するプロジェクトコンテキストです。
新しいセッションを開始する際は、まず本ファイルを読んでから作業を始めてください。

## 0. プロジェクト戦略（最重要）

### 教育貢献プロジェクト
本プロジェクトは **教育貢献** を第一義とし、IPA 過去問を誰でも無料で学べる環境を提供する。
収益化は教育価値を損なわない範囲に限定し、ユーザー獲得・学習継続率を最優先指標とする。

### 料金・決済
無料演習の基本枠は 1 日 10 問。月額プランは **980 円（税込）** で、毎月更新を選んだウェブ契約と App Store の契約は解約まで自動更新する。対象のウェブ初回契約には 7 日間の無料トライアルが付く。適用条件と実装の参照先は §9 を参照。

### API コスト上限
月間 API コストの上限は **5 万円**。実プロバイダによる生成の前に費用を予約し、予算残額が足りない場合や予算を確認できない場合は新規生成を停止する。4 万円・5 万円への到達と、予算不足による停止は Slack 通知の対象。Slack の通知先が未設定の場合はログに記録する。実装は `lib/ai/cost-guard.ts` を参照。

### 禁止事項
- Stripe / App Store 決済と認証は実装済み。これらの変更は社長承認必須。
- Enterprise プラン・法人向け課金の自律導入は禁止。
- 価格・無料枠は復旧を含む変更に社長承認が必要（§10）。
- API コスト上限の引き上げ・無効化は禁止。

---

## 1. プロジェクトビジョン

IPA 情報処理技術者試験（IP / SG / FE / AP / ST / SA / PM / NW / DB / ES / SC / SM / AU）
全区分の公開過去問を網羅する、AI ネイティブな過去問学習プラットフォーム。

競合「過去問道場」（siken.com 系ネットワーク）は人力解説で 10 年積み上げた歴史がある。
同じ武器では勝たない。差別化は以下 3 軸:

1. **(A) UX最速**: 午前四択クイズのインタラクションを業界最速にする。
   画面遷移ゼロ・ローディングゼロで、モバイル片手操作で完結する。
2. **(B) AI コパイロット常駐**: 各問に AI が常駐し、用語解説・選択肢分析・
   誤答分析を対話で提供する。競合の静的解説では届かない体験密度を作る。
3. **(C) 午後の学習支援**: 午後記述・論文の学習を支援する。AI 採点・添削は旧ロードマップの項目で、公開採点 API の現状は §6 を参照。

料金戦略はユーザー獲得を優先し、API 費用は §0 の上限内に収める。

## 2. 技術スタック

- Next.js 16 App Router + React 19 + TypeScript strict
- Tailwind CSS v4 + 自作の shadcn 風 UI primitives (`components/ui/`)
- LLM: **Google Gemini**（Claude/OpenAI はスタブのみ）
- 学習履歴は `localStorage` に保存し、ログイン中の同期・エクスポートにはサーバー側の履歴を使用
- 認証は NextAuth.js、ウェブの月額決済は Stripe。iOS の App Store 購入・復元と利用権の確認には RevenueCat を使用
- pnpm / ESLint / Zod / tsx / react-markdown / lucide-react / radix-ui

## 3. ディレクトリ構造

```
app/
  api/copilot/           AI コパイロット ストリーミング API
  (home) page.tsx        モード選択ホーム
  quiz/                  クイズプレイヤー
  modes/year,topic       年度別・分野別一覧
  about/                 IPA出典・著作権
  billing/               月額プランの案内・申込・契約条件
components/
  quiz/                  QuestionCard / ChoiceButton / ExplanationCard / QuizPlayer / ClientQuizLoader
  copilot/               CopilotPanel (+ モバイル ボトムシート)
  ui/                    Button / Card / Dialog / Switch / Badge / Markdown
  theme-provider.tsx     Light/Dark/System
  ThemeToggle.tsx
  HistoryStats.tsx
  PremiumUpsellDialog.tsx
lib/
  ai/
    provider.ts          LLMProvider 型と getProvider()
    providers/{gemini,claude,openai,mock}.ts
    prompts.ts           システムプロンプト + クイックアクション定義
  questions/             types / load / filter
  storage/               keys / history / rate-limit-client
  billing/               演習の利用権・Stripe / App Store 決済
  rate-limit.ts          IP・サイト全体の適正利用制限
  rate-limit/server.ts   旧来の AI 無料枠などで使うレート制限
  utils.ts               cn / examLabel / formatYearSeason
data/
  questions/ap/          問題 TS データ（まず手動キュレーションサンプル）
  raw_pdfs/              .gitignore 対象 / fetch:pdfs の出力先
scripts/
  fetch-ipa-pdfs.ts      IPA PDF クローラ
  parse-pdf-to-json.ts   スケルトン (Gemini Vision 実装が次の強化ポイント)
  validate-questions.ts  zod 検証
  topic-tagger.ts        Gemini タグ付け (未書き込みのヒューリスティックのみ)
public/
  manifest.webmanifest   PWA マニフェスト
  icon-192.svg / icon-512.svg
```

## 4. 問題データスキーマ

`lib/questions/types.ts` を正とする。主要フィールド:

- `id` (`ap-2023h-am-q1` 形式)
- `exam` / `session` / `year` / `season` / `qNumber`
- `type` (`multiple-choice` | `descriptive` | `essay`)
- `category` / `topicTags[]` / `difficulty` (1-5)
- `question` / `choices{ア,イ,ウ,エ}` / `answer` / `explanation`
- `hasImage` / `imageUrls?` / `sourcePdfUrl` / `license: "IPA-public"`
- `isCalculation?` (計算問題のみ出題オプション用)

## 5. LLM 抽象レイヤ（超重要）

**`app/api/` 配下で Google SDK や Anthropic SDK を直接 import しないこと。**
LLM は `lib/ai/provider.ts` の `LLMProvider` 抽象を通じて呼ぶ。通常は `getProvider()` を使う。両コパイロット API は `lib/copilot/gemini-flash38.ts` の専用実装を使い、`GEMINI_API_KEY` がなければ `getProvider("mock")` を使う。

```ts
const provider = await getProvider();
for await (const chunk of provider.streamChat({ system, messages, model, maxTokens })) { ... }
```

`getProvider()` で Gemini を選んだ場合も、`GEMINI_API_KEY` が未設定ならモックプロバイダへフォールバックする。
これにより、キーなしでも UI 開発・E2E 検証が可能。

## 6. フェーズ分割ロードマップ

旧ロードマップと現行実装の対応。料金・決済の運用ルールは §0・§9・§10 を参照。

| フェーズ | 当初の主な項目と現状 |
| --- | --- |
| 1 | AP 午前の演習と AI コパイロットを実装済み。現行の利用条件は §9 を参照。 |
| 2 | 全区分の午前／午前 I・II の収録、模試、段級ランキング、会話履歴保存、CSV 出力が当初の項目。模試は `/mock-exam`、学習履歴の JSON 出力は `/api/account/history-export` に実装。 |
| 3 | 午後 AI 採点、試験横断の弱点分析、学習プランが当初の項目。アカウント画面で分野別の弱点を表示し、`/study-plan` で学習計画を作成できる。公開の午後採点 API `/api/scoring` は終了済み（HTTP 410）。 |
| 4 | 認証・Stripe 月額決済・App Store 決済を実装済み。参考書案内は `/recommended-books`、API 使用量管理は `/admin/api-usage`。公開の論述採点 API `/api/essay-grade` は終了済み（HTTP 410）。ANZEN AI との相互送客は当初のロードマップ項目。 |

## 7. 実装ルール

### コーディング規約
- TypeScript strict モード必須。`any` 禁止。型推論できない箇所のみ明示型付け
- ファイル命名: コンポーネントは PascalCase、ユーティリティは camelCase
- `cn(...)` は `lib/utils.ts` の `twMerge(clsx())` を使う
- 型は `export interface` 優先、簡単な union は `type`
- `"use client"` 宣言は必要最小限に（サーバーコンポーネント優先 / App Router）
- localStorage キーは必ず `lib/storage/keys.ts` の `LS_KEYS` 経由で参照
- API ルートは `export const runtime = "nodejs"` 明示
- クイズ UI は **ゼロ遷移** が最優先。解説を見るためにページ遷移しない

### スタイリング
- Tailwind CSS v4 のみ使用。インラインスタイルは原則禁止
- コンポーネントは `components/ui/` の primitives を再利用し、新規 CSS ファイルを作らない
- レスポンシブはモバイルファースト（`sm:` `md:` `lg:` の順）

### テスト & CI

ローカルでは型チェックと関連する Vitest のテストを実行する。並行作業では、作業指示で指定された共通のロックファイルを `heavy_lock` に設定し、両方のコマンドを直列化する。

```bash
flock "$heavy_lock" pnpm typecheck
flock "$heavy_lock" pnpm exec vitest run <関連テストのパス>
pnpm exec eslint <ESLint 対象の変更ファイル>
```

ESLint は変更ファイルのうち設定対象だけに実行する。ビルドは Vercel Preview で確認し、ローカルでは `pnpm build` を実行しない。ビルドエラーは main へのマージ前に解消する。

### AI を呼ぶ機能は「Preview で 1 回実行して目視」するまで完了としない

**AI を呼ぶ経路（コパイロットなど）に手を入れた変更は、
Preview デプロイで実際に 1 回実行し、返ってきた中身を目で見るまで「完了」にしない。**
確認する項目は最低限これだけ:

- 応答が本物か（採点系なら `gradingMode` が `ai`。`simplified` は失敗を意味する）
- 応答が途中で切れていないか（`finishReason` が `STOP`。`MAX_TOKENS` は切断）
- コストが計上されているか（`ai_cost:YYYY-MM` が実測ぶん増える）

理由: これらの失敗はすべて **HTTP 200 で返る**。採点が簡易判定に落ちても、
JSON が途中で切れても、利用者には 200 とそれらしい画面が返り、型も通り、
ユニットテストも E2E も緑のままになる。実際、370 コミットぶんの変更が
CI 全緑のまま「課金だけ発生して中身は字数判定」という状態で積み上がり、
気づいたのは人が手で 1 回叩いたときだった。

CI が緑であることは、AI 応答の中身が正しいことを何も保証しない。
モックプロバイダで走る自動テストは経路の形しか見ていない。
実物を 1 回叩く以外に、この種の壊れ方を見つける方法はない。

## 8. IPA 出典ルール

- 全ページのフッターに「出典: IPA 情報処理技術者試験」を明記する
- 各問題には `sourcePdfUrl` を必ず保持し、解説末尾から原典 PDF へリンクする
- `/about` ページで著作権・利用条件を明記
- IPA は過去問の使用について許諾不要・使用料不要と公式に明示しているが、引用ルールは厳守

## 9. 料金プラン & レート制限設計

公開する料金・演習枠・無料期間の基準は `lib/billing/plan-offer.ts` の `PLAN_OFFER`。利用権と演習枠は `lib/billing/study-membership.ts` と `lib/billing/practice-question.ts` でサーバー判定する。

### 無料演習

- 基本枠はウェブ・iOS アプリ共通で 1 日 10 問。日本時間 0 時に更新し、同じ日に同じ問題を開き直しても追加消費しない。ウェブでは `lib/billing/practice-access.ts` の演習ゲートが無効な場合、日次枠を消費しない。iOS アプリの演習にはウェブのゲート設定にかかわらず基本枠を適用する。
- 通常の演習ゲートではログインなしでも基本枠を使える。`WEB_STRICT_CONTENT_GATE=true` の場合はログインが必要で、フィードバック特典を有効にしていても追加枠は使えない。通常のゲートで `FEEDBACK_UNLOCK_ENABLED=true` の場合は、ログインして条件を満たした利用者が基本枠の消費後に追加 10 問を一度使える（`lib/billing/practice-question.ts`、`lib/feedback/unlock-contract.ts`）。

### 月額プランと決済通知

月額プランの基準価格は 980 円（税込）。収録済みの演習を回数制限なく広告なしで利用できる。ウェブでは毎月自動更新と試験日を基準にした自動終了を選べる。App Store の契約は解約まで毎月自動更新し、価格と購入条件は Apple の購入画面に従う。ウェブの 7 日間無料トライアルは App Store 購入には適用しない。

ウェブのトライアルは、対象の初回契約で 1 アカウント・カード各 1 回。申込時にカードを登録する。以前に無料期間を使ったカードは初回契約でも申込時請求の対象。購入時の照合が保留となり、利用開始後にカードの重複が確認された場合は元の請求予定を維持する（`lib/billing/subscription/service.ts`）。

| ウェブの契約方式 | 初回請求 | 終了条件 |
| --- | --- | --- |
| 毎月自動更新 | トライアル対象なら無料期間終了日に 980 円。対象外なら申込時に 980 円。 | 解約手続きまで毎月更新。無料期間内に解約した場合は請求なし。 |
| 試験日指定（既定。`BILLING_EXAM_FULL_MONTH` が `false` 以外） | 申込時に 980 円。無料期間なし。 | 受験日の翌日以降の最初の更新日に自動終了し、その回は請求しない。最終月も日割りなし。 |
| 試験日指定（`BILLING_EXAM_FULL_MONTH=false`） | トライアル対象なら無料期間終了日に初回請求。対象外なら申込時に 980 円。 | 受験日の翌日 0 時（日本時間）に自動終了。無料期間内に解約または自動終了した場合は請求なし。終了前の最終更新分は日割りで、50 円未満は請求しない。 |

- Stripe 月額契約の商品選択と申込可否は `lib/billing/subscription/config.ts` の設定・承認条件に従う。現行の Stripe Price ID 設定は `BILLING_STRIPE_LIVE_PRICE_ID` / `BILLING_STRIPE_TEST_PRICE_ID`、Webhook は `/api/billing/webhook`。`docs/AUTH_AND_BILLING_SETUP.md` は導入時の資料。現行の公開条件は `/billing/terms`、終了日の計算は `lib/billing/exam-end.ts` を参照。
- `/api/billing/appstore/notifications` は Apple の直接通知（App Store Server Notifications V2）を検証して保存し、新規の通知についてはメール設定と通知種別に応じて運用メールを送る。実装は `lib/billing/appstore/` を参照。
- `/api/mobile/revenuecat` は RevenueCat の通知を受け、購入・失効などの対象アカウントの契約状態を RevenueCat API で再確認し、App Store の利用権を更新する。実装は `mobile/server/revenuecat.ts` を参照。

### AI 利用制限

- `AI_QUOTA_ROLLOUT` が無効な場合、両コパイロット API はプラン共通で送信時の IP 単位（20 回/分・100 回/時・500 回/日）とサービス全体（500 回/時・5,000 回/日）の制限を適用する（`lib/rate-limit.ts`）。`lib/constants/ai-quota.ts` の `FREE_AI_DAILY_LIMIT`（10 回/日）は、`lib/rate-limit/server.ts` を使う経路の旧来の枠。
- `AI_QUOTA_ROLLOUT=true` でポリシーの適用条件を満たす場合、対象機能の無料枠は共通で新規生成 1 日 3 回。通常はログインなしでも使え、実モデルの回答が完了すると枠を消費し、日本時間 0 時に更新する。両コパイロット API では送信時に IP 単位（20 回/分・100 回/時・500 回/日）で制限し、無料枠と月間費用を確認した後、実モデルでの生成前にサービス全体（500 回/時・5,000 回/日）の制限を適用する。
- 同じポリシーの月額会員には 1 日 3 回の枠に代わり、両コパイロット API で送信時にアカウント単位（現行設定は 20 回/分）とサービス全体（500 回/時・5,000 回/日）の制限を適用する。適用条件は `lib/ai/access-config.ts`、`lib/ai/access-policy.ts`、`lib/ai/normal-use-server.ts` を参照。
- 両コパイロット API の実モデルはプラン共通で `lib/copilot/model.ts` の `gemini-3.8-flash`。月間費用上限（§0）はプランや AI 利用ポリシーの有効化にかかわらず適用し、実モデルの利用時に共有 KV で制限や予算を確認できなければ生成を停止する。

## 10. 承認必須事項

以下の変更には事前に社長承認を得る。

- 新規外部 API の導入（Gemini 以外の LLM など）
- LLM プロバイダ変更（Gemini → Claude 等）
- デフォルトモデル変更（Flash-Lite → Flash 等）
- 無料演習枠・AI 無料枠、月額価格・無料トライアルの条件の変更（現行値と参照先は §9）
- DB スキーマの新規作成・変更
- 実装済みの Stripe / App Store 決済・認証の変更（決済の有効化を含む）
- API コスト上限の変更（引き上げ・無効化は §0 により禁止）
- アフィリエイト ID の変更
- 大規模 URL ルーティング再設計
- AI コパイロットのシステムプロンプト大幅変更
- レート制限値の変更

## 11. 競合（過去問道場）から学ぶ UX パターン集

真似るべき:
- 4モード（ランダム / 年度別 / 分野別 / 模試）
- 未回答モード、復習モード（間違えた問題のみ）
- 学習履歴のブラウザバックアップ＆復元
- 段級ランキング（ゲーミフィケーション）
- 模試問題数選択（全問/半分/20問/10問）
- 選択肢ランダム化、直近 2 回除外、計算問題のみ
- 分野別 CSV エクスポート

直すべき弱点（＝差別化点）:
1. UI が 2000 年代後半 PC 前提 → モバイル片手操作最優先
2. 回答→解説の画面遷移 → 同一画面スライドイン
3. 解説が静的 → AI コパイロット常駐
4. 高度試験は午前 II のみ → 午後記述・論文の学習も支援
5. 試験ごとのドメイン分断 → 単一アプリ統合、午前 I 共通履歴共有
6. 広告過多 → 参考書アフィリは控えめに UI 完全分離
7. ダークモード・PWA なし → 両方標準装備

## 12. コスト見積もり

- `lib/ai/cost-tracker.ts` のモデル別単価と換算レート（1 ドル = 150 円）を使い、入力・出力トークン数から見積もる。
- コパイロットの Gemini 3.8 Flash で 1 回あたり入力 1,200・課金対象の出力 600 トークン（思考トークンを含む）と仮定する。2027 年 1 月 1 日 0 時 UTC より前の計上単価（100 万トークンあたり入力 $0.75・出力 $3.75）では約 0.47 円/回、その時刻以降（入力 $1.50・出力 $7.50）では約 0.95 円/回。
- 演習の利用問数と AI 生成回数は別に集計する。月間費用は経路別の生成回数とトークン実績から見積もり、日本時間の月別費用カウンタ `ai_cost:YYYY-MM` と照合する。
- 採算は月額 980 円（税込）の入金実績を基に、税・決済手数料と無料トライアル中の AI 利用も含めて計算する。AI 費用には上記の計上単価を使う。

## 13. よくあるタスクと手順

### 新しい試験区分を追加するとき

1. `data/questions/{exam}/index.ts` を作成し `QUESTIONS_BY_EXAM` に登録
2. `lib/utils.ts` の `EXAM_LABELS` は既に全区分あるので OK
3. ホーム画面 (`app/page.tsx`) から追加した試験区分を選べることを確認

### AI プロンプトを調整するとき

- システムプロンプト本体は `lib/ai/prompts.ts::COPILOT_SYSTEM_PROMPT`
- クイックアクションは同ファイルの `QUICK_ACTIONS` マップ
- 大幅変更は「承認必須事項」扱い

### 問題データを追加するとき

- `data/questions/ap/` に年度別 TS ファイルを追加
- `pnpm validate:questions` でスキーマ検証
- `hasImage: true` の問題は MVP では非表示推奨

## 14. 姉妹プロジェクトと共有する構成

- ANZEN AI (safe-ai-site) と Vercel 環境・アフィリエイト枠を共有
- アフィリエイト ID（環境変数名はコードと一致させること）: `NEXT_PUBLIC_AMAZON_ASSOCIATE_TAG=`（過去問AIでは2026-10-03に閉鎖が確認された `safeaisite22-22` を通常商品リンクへ切り替え。再設定しない。他サイト・別IDの状態はこの変更の対象外）, `NEXT_PUBLIC_RAKUTEN_AFFILIATE_ID=5291f19d.a0fc3c16.5291f19e.b91d11f6`
- 相互送客バナーは旧ロードマップの項目（§6）
