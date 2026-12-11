# 過去問AIのISR・オリジン転送費（2026年12月11日）

## 変更前の実測

Vercelの請求明細（FOCUS）の対象プロジェクト `ipa-quiz-site`、2026-12-03 08:00〜12-10 08:00 UTCの7日間を集計した。ISR Writesは **2,490,345 units、$12.95、日平均355,764 units・$1.85**。期間中の本番向けREADYデプロイは8件。請求明細はプロジェクト全環境の値で、デプロイ件数は本番向けだけを数えた。日別サンプルでISR行が全件含まれることをサービス別件数と照合した。Fast Origin TransferとCDN Requestsにはサンプル外の明細があり、プロジェクトの合計額を算出できなかった。

依頼の約$9.60/日とMeta・Amazon約47,000件/日は別調査の値。前者は費用全体、後者の内訳（Bot、パス、キャッシュの状態）は未確認。このプロジェクトは既存のObservability Plusの対象外で、経路別のISR書き込み量は取得できなかった。以下の経路別金額は条件を置いた試算。

## どのアクセスで生成・転送が発生するか

- **問題詳細** `/q/[exam]/[yearSeason]/[section]/[qnum]` は生成リストが空で、アクセスされた問題からHTMLとRSCを生成する。このブランチの同梱データで `getSitemapQuestions()` を実行すると、通常公開時の正規問題URLは139,250件だった。12月3日の既存計測では134,329件、IPの問1のHTMLは104,794バイトだった。デプロイごとに独立したISRキャッシュを使うため、異なる問題の初回巡回は7日の有効期限に達する前でも書き込みになる。期限後も再訪があったときだけ再生成し、前回と同じ出力ならWritesは0。たとえば新デプロイで1万URLを初めて生成し、各14 unitsならISR Writesだけで約$0.73になる。経路別の実測には初回生成と期限後の再生成を分けて使う。[サイト内の計測](./seo1203/report-a.md) · [VercelのISR](https://vercel.com/docs/incremental-static-regeneration) · [ISRの計量](https://vercel.com/docs/incremental-static-regeneration/limits-and-pricing)
- **問題ページの鮮度** は従来の7日。本文は同梱データでも、公開する解答・説明文は `practiceGateEnabled()` に依存し、月額または移行開始日時を迎えたときに同一デプロイでも結果が変わり得る。7日のTTLは開始時刻を保証しない。承認済みの開始日時をページに含め、開始後の閲覧や、開いたまま開始を迎えたときにも既存の利用回数APIで判定する。メタデータを含むHTML・RSCの更新は下記の切替手順で行う。`dynamicParams=false` と空リストの組合せでは正規URLまで404になる。初回巡回の抑制は下記のrobotsとFirewall案で扱う。
- **ホームと既定モード** は5分ごとに再生成できた。ホームの初回HTMLは日本の日付でカレンダーと「試験が近い資格」を選ぶため、従来の5分を維持。年度別・分野別は `exam` のないリクエストだけが固定入力の `default-exam` ページへrewriteされるため、この2ページをデプロイ時生成にした。`?exam=fe` 付きのモード画面と `/search?q=…` は実際の `searchParams` を読み、リクエスト時に解決する。収録件数APIも同梱データだけを集計するため静的化した。
- **公開API・画像** のうち、APIでは正常な決定的応答に共有TTLを設定した。検索は同じURLで一定の結果を返す場合のみCDN 1時間・SWR 5分。学習計画用カタログは資格別の公開問題ID・年度などを返し、全回を読み込めた場合にCDN 1日・SWR 1時間。採点対象0件も正常。一部の試験回を読み込めない場合は取得できた一覧を返し、応答は `no-store`、読み込みは次回再試行する。学習履歴・個人の計画は含まない。同名で更新される `/images/home/` 配下のPNG・WebPはブラウザー1時間・CDN 1日・SWR 1時間。ハッシュ付き静的ファイルはNext.jsの既定、最適化画像の最低TTLは既に30日。[CDNキャッシュの動作](https://vercel.com/docs/caching/cache-control-headers)
- **共有できない応答** では `/admin/errors` の30秒ISRと認証付きSentry fetchの保存を外した。Service Workerは管理・認証・課金・アカウントなどのパスを通過させ、更新時には自分の新旧ストアから該当キーを消去する。管理画面のHTMLやRSCをオフラインで返さない。`/api/v1/exams` はAPIキーまたはIP別の残枠とリセット時刻を返すため、成功・429の双方が `private, no-store`。ランダム検索、請求・認証、学習再開API（`/api/home/resume`）などの個人別応答は共有しない。こうした動的応答の `no-store` はオリジン実行の理由で、ISR Writesの原因にはならない。`/faq` や `/about` も現在時刻に応じたAI利用方針の表示があり、固定化すると切り替えが遅れる。実際の集計値が変わる `/stats` と `/api/stats/answer-count` の更新間隔はそれぞれ30分、5分。
- **Middleware** は従来、2〜3階層の全パスにマッチし、`/api/search/questions` や `/_next/image` まで実行された。旧年度表記・問題・トピックの正規化、管理認証、廃止URLなど、処理のあるパスに限定した。Next.jsのマッチャーをGitの全公開ファイル51,799件に照合すると、対象は15,103件から186件、うち問題図版28,362件の対象は7,237件から0件になった。固定パスのAPI 73本でも69本から6本に減った。これはURLの種類数で、実リクエスト数はUsageで比較する。UA判定のための関数は追加していない。CDNへのリクエストが同じでも、Middleware分の転送と実行が減る。[Fast Origin Transferの計算](https://vercel.com/docs/manage-cdn-usage)

## 1日あたりの削減額の換算例

`vercel.json` の関数リージョンはsin1。比較のため全項目をsin1の従量単価で換算した。ISR Writesは100万unitsあたり$5.20（1 unitは8 KB）、Fast Origin Transferは$0.27/GB、CDN Requestsは100万件あたり$2.60、Fast Data Transferは$0.16/GB。CDNへの実際の着信リージョン、契約の含有枠、圧縮後のバイト数で請求差額は変わる。下表の件数・サイズは仮定で、関数CPU等は試算に含めていない。[sin1の料金](https://vercel.com/docs/pricing/regional-pricing/sin1)

| 施策 | 仮定と計算（1日） | 削減例 |
| --- | --- | ---: |
| ホーム | 初回HTMLの鮮度を優先し、5分を維持 | $0 |
| 年度別・分野別の既定2ページを静的化 | 最大2 × 288回の再生成、各100 kBの課金対象転送を回避 | $0.0156 |
| 収録件数APIを静的化 | 最大24回の再生成、各20 kBの課金対象転送を回避 | $0.00013 |
| 検索APIのTTL延長 | 同じ検索条件への再訪で1,000件 × 20 kBのオリジン応答を回避 | $0.0054 |
| 資格別カタログのCDN配信 | キャッシュヒットが100件増え、各100 kBのオリジン応答を回避 | $0.0027 |
| ホーム画像 | SW制御下は毎回再検証。未制御の再訪で回避したリクエスト数と転送量だけを下記の式で換算 | オリジン $0、配信 $0計上（本番内訳未測定） |
| Middlewareの対象限定 | 不要な実行が10万件減り、各1 kBの課金対象転送を回避。元のページへのCDNリクエストは残る | $0.027 |
| 管理エラー画面・利用者別残枠 | 非公開応答のため削減に算入しない。管理画面の実閲覧時にはSentryを取得する | $0計上 |
| robotsでの巡回抑制 | 47,000件の全てが対象UAで、半分が巡回を控える例。下記の単価例 × 50% | $0.142 |
| Firewall（未適用） | 上記で残った半分を全て拒否し、従来は課金対象だった場合 | 現時点 $0、承認後の追加例 $0.142 |

再生成・APIの行は期限後のアクセスやヒットの増加がなければ$0。同じ内容を再生成しただけのWrites削減は$0とし、これらの行には足していない。巡回47,000件すべてを止める試算では、CDN Requestsが$0.122、10%が各100 kBのオリジン応答を伴えば$0.127、1%でその日ほかの利用者も生成しない初回ページを各14 write units省けば$0.034、計約$0.283/日。50%は比較用の仮定で、対象外のUAや既に拒否されている分を除く。robotsとFirewallによる同一リクエストの削減、各経路の転送削減は重複計上しない。VercelはWAFで拒否したトラフィックのCDN RequestsとFast Data Transferを免除している。[WAFの課金仕様](https://vercel.com/changelog/web-application-firewall-mitigated-traffic-is-free-on-vercel)

## ホーム画像の比較方法

直接配信する `/images/home/…` の同じURLを1時間以内に再訪した場合を調べる。ブラウザーの開発者ツールの「キャッシュを無効化」をオフにし、初回、通常の再訪、強制再読み込みを分ける。変更前後とも `navigator.serviceWorker.controller` の有無を記録する。Service Worker制御下ではブラウザーに見える最終応答が200でも、ネットワーク上は304の場合がある。ネットワーク側のステータスと転送バイトを採取する。

| 再訪の条件 | 回避できるCDNリクエスト | 回避できる画像本体 |
| --- | ---: | ---: |
| SW制御下・従来200または304 | 0件（`cache: 'no-cache'` で再検証） | 0 B |
| SW未制御・従来304・変更後に端末キャッシュだけで完結 | 1件／回 | 0 B |
| SW未制御・従来200・変更後に端末キャッシュだけで完結 | 1件／回 | その200で実際に配信したバイト数 |

日額は `回避件数 × 2.60 / 1,000,000 + 回避した課金対象バイト数 × 0.16 / 1,000,000,000`。未制御で304を1,000回省けた場合はリクエスト分の **$0.0026/日**。304に画像本文の転送量を加算しない。静的画像ではオリジンの関数転送は元々0。全ファイルの平均36 kBを再訪件数に掛けた旧試算 $0.0084/日は撤回した。本番にはSWの制御状態とネットワーク上の200・304を結合する実績がないため、プレビューの対照測定と本番Usageの差が取れるまでは削減額に計上しない。

## 無料枠開始時の問題ページ失効（運用担当者向け）

1. 承認された開始時刻をUTCで確認する。月額は `BILLING_STARTS_AT`、移行は `BILLING_TRANSITION_STARTS_AT`。テスト用Previewで、対象の非サンプル問題を開始直前に通常のブラウザーで開き、同じURLの初回HTML、メタデータ、RSC、利用回数APIの有無を記録する。
2. 同一デプロイで切り替える場合、開始時刻に対象プロジェクトの **CDN → Caches → Purge cache** で **Delete / Cache Tag** を選ぶ。対象はこのNext.js版が問題詳細に付けるルートタグ `_N_T_/q/[exam]/[yearSeason]/[section]/[qnum]/page`。対象環境を確認し、事前にテスト用Previewで同じタグの削除後、同一URLの次のリクエストが再生成されることを確かめる。全139,250件の事前巡回は不要。[Vercelのキャッシュ削除](https://vercel.com/docs/caching/cdn-cache/purge)
3. タグでの失効を事前確認できない場合は、開始時刻に旧HTML・RSCを配信対象から外すため、担当者は同じ本番設定・同じ修正で新しいStaged Production Deploymentを事前に用意し、そのデプロイの問題URLを開始前にウォームしない。開始時刻にそのREADYデプロイをPromoteする。問題詳細の `generateStaticParams()` は空なので、新デプロイでは最初のアクセスが開始後の設定で生成される。旧デプロイへのロールバック時は旧ISRも戻るため、開始後の設定で新規生成したデプロイを復旧先にする。[デプロイの昇格](https://vercel.com/docs/deployments/promoting-a-deployment) · [デプロイとISRキャッシュ](https://vercel.com/docs/incremental-static-regeneration)
4. 同じ問題を通常ナビゲーションで再訪し、開始前の説明文・構造化データが初回HTMLに残らず、通常のUAで `POST /api/billing/question` が発生することを確認する。Previewの無料枠到達済みテスト利用者では `daily_limit` と制限表示、枠内では通常表示を確認する。修正版を開いたまま開始時刻をまたぐ端末、開始前に保存された修正版から再訪する端末でもPOSTを確認する。オンラインでの反映を記録し、以前に端末へ配信したオフラインコピーの消去は計上しない。

## クローラーとFirewallの適用手順（社長判断）

`Amazonbot` は変更前から全パス拒否。今回 `meta-externalagent`、`Meta-ExternalFetcher`、`meta-webindexer`、`Amzn-SearchBot` を追加した。後ろの2種はそれぞれMeta AIとAmazonの検索用。`Meta-ExternalFetcher` は利用者の指示で取得し、robotsを無視する場合がある。`facebookexternalhit` は共有時のタイトルと画像取得に使うため、公開記事・`/api/og` へのアクセスを許す。Googlebot・Bingbotも既存の公開ページをクロールできる。[MetaのUA仕様](https://developers.facebook.com/docs/sharing/webmasters/web-crawlers/) · [AmazonのUA仕様](https://developer.amazon.com/docs/amazonbot/amazonbot)

1. [FirewallのJSON案](./vercel-crawler-firewall.example.json) はVercelの `rules.insert` 形式で保存した無効状態のDeny案。承認後、対象プロジェクトの **Firewall → Configure → Custom Rules** で新規ルールを作る。既存ルールの置き換えは不要。
2. 1つの条件グループに **User Agent / Matches expression** と **User Agent / Does not match expression** をANDで設定する。値はJSONをデコードした正規表現を使う（例として `\\s` はUIでは `\s`）。2番目の条件はFacebookのリンクプレビューとGooglebot・Bingbotを明示除外する。
3. 最初は **Log** で有効化し、24時間分のUA、件数、パスを確認。実際の対象5種が一致し、除外3種が一致しないことを見てから、承認された範囲で **Deny** に切り替える。IP単位の永続遮断は設定しない。誤一致や共有プレビューの欠落があればこのルールを無効化し、元のURLで再確認する。[Vercelの条件とアクション](https://vercel.com/docs/vercel-firewall/vercel-waf/rule-configuration)

## 検証と反映後の比較

- プレビューで `/`、`/modes/year`、`/modes/topic?exam=fe`、`/q/ip/2025-cbt/am/q1` の内容（ホームはJST日替わり前後の初回HTMLの日付と「試験が近い資格」、再生成後のHTML、マウント後の表示を比較）、`/q/ip/2025-cbt/am/q99999` の404、`/robots.txt` のUAグループを確認する。未認証の `/admin/errors` と `/api/admin/usage` は管理認証で拒否されることを確認する。
- 同じデプロイ・同じリージョンから `curl -sS -D - -o /dev/null "$PREVIEW/api/search/questions?exam=ap&limit=5"` を繰り返す。`/api/study-plan/catalog/ip`、`/api/stats/content-count`、`/images/home/event-scenes/halloween.webp` もHTTPステータス、`x-vercel-cache`、`Age`、`Cache-Control` を記録する。共有可能な成功応答はウォーム後のHIT、`sort=random`、`/api/billing/status`、`/api/v1/exams` は非HITを確認する。VercelはCDN用ディレクティブをクライアントへ返す際に取り除くことがある。プレビュー保護のログイン画面を配信結果に数えない。[CDNキャッシュヘッダー](https://vercel.com/docs/caching/cache-control-headers)
- 反映前に **Team → Usage** で対象プロジェクトと期間を選び、ISR Writes（units）、Fast Origin Transfer（GB、関数・Middleware、送受信別）、Edge Requests / CDN Requests（件数）と課金額を保存する。反映後の同じ曜日構成の7日間と日平均・1万リクエスト当たりで比較する。全環境の請求と本番だけのログは分け、デプロイ数、デプロイ後24時間とそれ以降も併記する。初回生成の影響を落とさず、ウォーム時の差も読める。
- コード反映、FirewallのLog開始、Deny開始の時刻を別々に記録する。対象UAの件数をFirewallで、経路ごとのHIT/MISSを利用可能なログで比較し、Googlebot・Bingbot・Facebook共有の正常応答も確認する。個別ISR指標にアクセスできない場合はプロジェクトのUsageで検証する。画面導線の変更はなく、計測には既存のパス・UA・デプロイIDを使う。
