# 過去問AIのVercel費用削減（2026年12月12日）

## このPRの施策と1日あたりの試算

| 施策 | 変更と試算の前提 | 削減例 |
| --- | --- | ---: |
| 既定の年度別・分野別ページ | `exam` 指定なしの2ページをデプロイ時に静的生成する。各ページで5分ごとに再生成し、毎回100 kBのオリジン転送があった場合は最大576回分を省ける。 | $0.0156 |
| 収録件数API | デプロイに同梱したデータだけを集計するため静的生成する。毎時再生成していた場合は24回 × 20 kBのオリジン転送を省ける。 | $0.00013 |
| 問題検索API | 非ランダム検索のCDN TTLを5分から1時間に延長し、再検証の猶予を5分とする。ランダム検索は `no-store`。追加で1,000回のキャッシュヒットがあり、各20 kBのオリジン転送を省ける場合。 | $0.0054 |
| 学習計画用の公開カタログ | 資格別の公開問題一覧をCDNで1日キャッシュし、再検証の猶予を1時間とする。試験回の一部を読み込めない応答は `no-store`。追加で100回のキャッシュヒットがあり、各100 kBのオリジン転送を省ける場合。 | $0.0027 |
| ホームの公開画像 | `/images/home/` のPNG・WebPの直接配信をブラウザーで1時間、CDNで1日キャッシュする。CDNの再検証猶予は1時間。Service Worker制御下は従来どおり再検証する。未制御の再訪で304応答を1,000回省けた場合、リクエスト代は$0.0026減る。 | 未計上 |
| Middleware | 旧URLの正規化・廃止URL・管理認証に対象を絞る。`/_next/image` など通常のNext.js内部リクエストも対象に残し、同じ経路の末尾スラッシュ付きリクエストを308にする。不要な実行が10万件減り、各1 kBの課金対象オリジン転送を省ける場合。 | $0.027 |
| Meta・Amazonの巡回抑制 | 承認済みの `meta-externalagent`、`Meta-ExternalFetcher`、`meta-webindexer`、`Amzn-SearchBot` を `robots.txt` で拒否する。`Amazonbot` は従来から拒否。Googlebot、Bingbot、他の検索クローラー、Facebookの共有プレビュー `facebookexternalhit` の扱いとsitemap行を維持する。 | 条件付きで約 $0.142 |

試算はsin1の従量単価で、Fast Origin Transferが$0.27/GB、CDN Requestsが$2.60/100万件、Fast Data Transferが$0.16/GB、ISR Writesが$5.20/100万units。利用リージョン、契約の含有枠、実際の転送量で請求差額が変わる。静的化と公開APIの転送削減例は合計約 **$0.024/日、$0.71/30日**。Middlewareが省くのはオリジン側の処理で、元のCDNリクエストは引き続き受け付ける。実際のmatcherをGit上の公開ファイル51,799件に照合すると、対象は15,103件から186件、`/questions/` 配下の問題素材28,362件のうち対象は7,237件から0件になった。これらはパスの種類数。 [Vercelのsin1単価](https://vercel.com/docs/pricing/regional-pricing/sin1)・[CDNの計量](https://vercel.com/docs/manage-cdn-usage)

巡回の約$0.142/日は、別調査のMeta・Amazon約47,000件/日がすべて新規対象で、その半分が巡回を控える場合の例。23,500 CDNリクエスト分が$0.061、うち10%が100 kBずつオリジン転送を伴うと$0.063、うち全体の1%が当日ほかのアクセスもない初回生成で各14 write unitsを使うと$0.017。UA内訳と遵守率は未確認で、APIやMiddlewareの転送削減と重複する分は合算から除く。Metaの仕様では、利用者からの依頼で取得する `Meta-ExternalFetcher` はrobots.txtの指定を回避することがある。`meta-webindexer` と `Amzn-SearchBot` の拒否は、それぞれMeta AIとAmazonの検索体験での発見や更新に影響し得る。 [Metaのクローラー仕様](https://developers.facebook.com/documentation/sharing/webmasters/web-crawlers/)・[Amazonのクローラー仕様](https://developer.amazon.com/docs/amazonbot/amazonbot)

## 反映後の比較

**1訪問あたりのサーバー代 = 過去問AIのVercel日額（円）÷ 同じ日のWeb AnalyticsのVisitors。** 依頼時点の目安は **約1.9円/訪問**。比較表には使用した円換算レートと請求範囲を記録し、前後に同じレートを適用する。

1. Vercelのチーム画面で **Usage → Add Filter → Project → `ipa-quiz-site`** を選ぶ。集計を **Daily** にし、プロジェクトの利用費用を日別に保存する。CSVが使える場合は絞り込んだ明細の費用列を日別に合計する。チーム全体のサマリーカードはプロジェクト絞り込みに連動しない。内訳は **CDN Requests（旧表示ではEdge Requestsの場合あり）**、**Fast Data Transfer**、**Fast Origin Transfer**、**ISRのReads・Writes** を金額と使用量の両方で保存する。利用できる明細では **CDN RequestsのAdditional CPU Duration** と **FunctionsのInvocations、Active CPU、Provisioned Memory** も記録する。 [Vercel Usageの絞り込みとエクスポート](https://vercel.com/docs/pricing/manage-and-optimize-usage)
2. 同じプロジェクトの **Analytics → Visitors** で本番の同じ日付範囲を選び、日ごとの訪問者数を記録する。ここでの「訪問」は、日ごとに重複を除いたVisitorsの集計を指す。Usageのカスタム日付は米国太平洋時間なので、集計開始・終了を記録し、Analyticsとの境界が異なる場合は同一の時刻範囲を指定するか、明細時刻から同じ範囲にそろえる。Usageが全環境の費用を含む場合は、その旨を併記する。 [Web AnalyticsのVisitors集計](https://vercel.com/docs/analytics)・[Analyticsの日付範囲](https://vercel.com/docs/analytics/using-web-analytics)
3. 反映前後で同じ曜日構成の完全な7日間を取り、日別の費用・Visitors・円/訪問と、期間全体の `費用合計 ÷ 日別Visitorsの合計` を比較する。本番への反映時刻とデプロイ件数も記録し、ISR Writesは新デプロイ後24時間とその後で比較する。経路別の計測が使える場合は `/q/…` の Writesを取り出す。Meta・Amazonは取得可能なアクセスログでUA別の件数を確認し、Googlebot・Bingbot・共有プレビューの応答も確認する。
4. 検索API、資格別カタログ、収録件数API、ホームの公開画像は同一URLを同じ地域から繰り返しGETし、ステータスと `x-vercel-cache`、`Age`、`Cache-Control` を確認する。VercelはCDNで `s-maxage` を使い、ブラウザー向け応答から取り除く。ホーム画像はブラウザーのキャッシュ無効化を切り、1時間以内の通常再訪をService Workerの制御有無ごとに比較する。304を省けた場合はリクエスト件数、200を省けた場合は実際の転送バイトも計上する。 [Vercelのキャッシュヘッダー](https://vercel.com/docs/caching/cache-control-headers)

## 追加調査と今後の候補（今回の実装対象外）

### 費目別の実績

2026年12月3日08:00〜10日08:00 UTCの7日間について、Vercel請求APIの日別7回分から全21費目のチーム集計と、3,583行中700行の明細を取得した。プロジェクトIDが一致する `BilledCost` を計上し、チーム共通費は配賦していない。明細の一部しか返らない費目の範囲は、未取得行に負の調整額がない場合のもの。確認済みの対象行を下限に、チーム合計から確認済みの対象外行を引いた額を上限にした。 [Vercelの請求API](https://vercel.com/changelog/access-billing-usage-cost-data-api)

| 費目 | `ipa-quiz-site` 全環境の7日間の費用 |
| --- | ---: |
| ISR Writes | **$12.95**。全20明細のうち対象の7行を集計 |
| Fast Origin Transfer | 約$0.029〜$23.73。全470明細のうち277行を取得 |
| CDN Requests | 約$10.37〜$11.05 |
| Fluid Active CPU | $7.09以下 |
| Pro | $4.67以下 |
| Web Analytics Events | $2.90以下 |
| Function Invocations | $1.99以下 |
| Fluid Provisioned Memory | $1.67以下 |
| ISR Reads | 約$1.18。全49明細を照合 |
| CDN Requests - Additional CPU Duration | $0.48以下 |
| Build CPU Minutes | 約$0.30。全11明細を照合 |
| 残り10費目（画像最適化3費目、Blob 4費目、Firewall Rate Limit Requests、Observability Events、Fast Data Transfer） | チーム全体でも計$0.36未満 |

上の範囲で最大になり得る費目は **ISR Writes と Fast Origin Transfer**。Fast Origin Transferの対象プロジェクト分は全額を取得できず、1位は未確定。同じ期間で `ipa-quiz-site` に絞ったUsageの全費用明細を取得し、費目ごとに合計すれば順位を確定できる。 [Vercel Usageの絞り込み](https://vercel.com/docs/pricing/manage-and-optimize-usage)

ISR Writesの実績はプロジェクト全体で **2,490,345 units、日平均$1.85**。7行とも `sin1` で、請求明細に経路の内訳はない。`/q/…` の書き込み量を経路別に照会したところ、プロジェクトがObservability Plusの対象外で、APIは402を返した。この期間の問題詳細ページ分として確認できた金額は未取得。取得できる場合は同期間のISR Write Unitsを `/q/[exam]/[yearSeason]/[section]/[qnum]` とキャッシュリージョンで集計し、請求上の単価を適用してプロジェクト全体の請求と照合する。 [Vercelの計測項目](https://vercel.com/docs/query/reference)・[Observability Plusの対象範囲](https://vercel.com/docs/observability/observability-plus)

### 削減候補と試算

問題詳細は初回リクエストからHTMLとRSCを生成し、新規デプロイでは別のキャッシュに書き込む。7日経過後は再訪時に再生成し、出力が同じ場合は書き込み費が発生しない。2026-12-03の計測では正規問題URLが134,329件、IPの問1のHTMLが104,794バイトだった。 [サイト内の計測](./seo1203/report-a.md)・[VercelのISR](https://vercel.com/docs/incremental-static-regeneration)・[ISRの計量](https://vercel.com/docs/incremental-static-regeneration/limits-and-pricing)

1. **急がない本番反映をまとめる。** 点検期間の本番向けREADYデプロイ8件/週を2件/週にまとめ、緊急修正や公開・課金の予定時刻がある反映は予定どおり実施する。プロジェクト全体の$1.85/日の半分が新規本番デプロイでの初回生成に由来し、その分がデプロイ数に比例する場合は `1.85 × 0.5 × (8 − 2) ÷ 8` で約 **$0.69/日**。同じ曜日の本番デプロイ後24時間のWritesと、既存キャッシュで配信した日のWritesを比較して前提を確かめる。
2. **問題詳細でブラウザーへ渡す重複データを減らす。** 解答カードに渡している問題オブジェクトを調べ、表示にも操作にも使わないフィールドだけを候補にする。本文・canonical・構造化データ・利用回数の判定を同じに保てることを確認する。1 unitは8 kBで、1日25,000件の書き込みを各1 unit減らせた場合は約 **$0.13/日**。25,000件は日平均355,764 unitsを仮に各14 unitsで割った規模の例。実際の削減は計量上の境界を下回る件数で決まる。
3. **本番への合成監視や検査のURLを絞る。** HTTP・canonical・404の本番確認は、`scripts/check-canonical.ts` のように代表URLで行い、全件検査は同梱データやビルド成果物で行う。自社の検査だけが生成する未訪問URLを毎日1,000件、各14 units省ける場合は約 **$0.073/日**。対象件数は未確認なので、自社の検査ログと本番の初回生成を突き合わせてから判断する。

3案は同じ書き込みに効く場合があるため、個別の試算は合算しない。

## Firewall案（未適用・社長判断）

`robots.txt` 反映後も残る対象UAを実測し、Firewallのカスタムルールを使うか社長が判断する。検討時はLogで対象と除外の一致を確認してからDenyを判断する。検索クローラーや共有プレビューへの誤遮断を避ける。 [Vercel Firewallのカスタムルール](https://vercel.com/docs/vercel-firewall/vercel-waf/rule-configuration)
