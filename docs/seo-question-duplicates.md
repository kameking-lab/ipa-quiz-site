# 問題ページとサイトマップの重複調査

統合後の `lib/seo/question-redirects.generated.json` を再集計した。転送元は4,471件、重複を除いた転送先は3,568件で、試験コードが異なる転送は2,641件。年度別の出題位置を指定した `?paper=1` のリンクは転送しない。

## PR #1034 単独時点の監査記録

以下の集計・例はすべて統合前の記録である。

同一問題の再出題4,118 URL を、3,368件の正規ページにそれぞれ301転送する。これとは別に、電験の分野ページ19件をサイトマップから外した。変更前のサイトマップに転送元・410は見つからず、Search Console 通知の対象と一致するかは判定できない。

## 対象と集計方法

- 手元の問題レジストリと本番用のサイトマップ生成関数を使用。インデックスにある全ての子 XML を展開し、優先掲載枠も含めて loc を検査した。問題ページは `/q/` に限定した。
- Next.js のルート優先順、設定の転送規則、ミドルウェア、ページの metadata または generateMetadata を使った。IPA のアーカイブ表と分野の転送表はビルド時と同じ関数で再計算。問題はルート解決と演習可否も検査した。外部通信・ビルドなしのため、本番の HTTP 応答、キャッシュ、Google が選んだ正規 URL は未確認。
- 件数は比較キーごとに2 URL 以上のものを1組として算出。列内で種類が重なるので合算不可。説明文の全文一致は空欄を除外。問題の説明文は解説の公開を前提としない既定の questionSnippet で比較し、公開時の全文重複も別に集計した。
- 本文比較は NFKC、読点の統一と空白除去を実施。選択肢も同様に比較し、出題形式、枝番、図表 URL、音声、共通資料、必要選択数、法令基準日などを区別した。別年度・回と別試験はこのうち正答も一致する組。冒頭60文字だけ同じ組には共通の長文や指示も含む。
- 定型文の候補は、title の「｜答えと解説｜」以降と description 末尾の【出典】を除き、「最も適当なのはどれか」などの選択指示と一致するもの。冒頭に「〜のうち」などがある場合は短い分野名まで含めて判定する。出典以外の一致には具体的な同一テーマや、別の原本画像に共通する分野名も含む。解説では既存の未作成判定と正答記号だけのものを数えた。全文一致は実質的な解説も含む別集計。

## 集計

| 対象 | 変更前 | 変更後 |
| --- | ---: | ---: |
| 全掲載 URL | 148,313 | 144,179 |
| 異なる掲載 URL | 148,313 | 144,179 |
| 問題 URL | 139,250 | 135,132 |
| 本文一致 | 10,606組（29,515 URL） | 8,200組（22,991 URL） |
| 原文・選択肢・正答一致（表記統一なし） | 3,449組（7,643 URL） | 111組（223 URL） |
| 本文・選択肢・正答一致（表記統一後） | 4,596組（10,954 URL） | 1,677組（3,917 URL） |
| 異なる年度・回を含む | 1,797組（4,311 URL） | 710組（1,657 URL） |
| 異なる試験区分を含む | 2,970組（7,310 URL） | 1,278組（3,103 URL） |
| 本文と資料が同じで選択肢が異なる | 2,975組（8,182 URL） | 2,975組（7,654 URL） |
| 冒頭60文字が同じで本文は異なる | 3,829組（13,921 URL） | 3,828組（13,355 URL） |
| 空または記号のみの解説 | 0 | 0 |
| 解説全文一致 | 2,544組（7,006 URL） | 1,201組（3,782 URL） |
| 転送元 | 0 | 0 |
| 410 | 0 | 0 |
| noindex | 19 | 0 |
| 自己以外の canonical（親からの継承含む） | 19 | 0 |
| 全体の title 完全一致 | 1組（19 URL） | 0組（0 URL） |
| 全体の description 完全一致 | 0組（0 URL） | 0組（0 URL） |
| 問題の title 完全一致 | 0組（0 URL） | 0組（0 URL） |
| 問題の description 完全一致 | 0組（0 URL） | 0組（0 URL） |
| 公開時の問題の description 完全一致 | 0組（0 URL） | 0組（0 URL） |
| 問題の見出し一致 | 1,136組（3,315 URL） | 0組（0 URL） |
| 選択指示が中心の title | 258組（1,518 URL） | 20組（70 URL） |
| 選択指示が中心の description | 599組（13,120 URL） | 20組（70 URL） |
| 出典以外の title 一致 | 13,851組（52,913 URL） | 11,913組（45,480 URL） |
| 出典以外の description 一致 | 11,262組（68,204 URL） | 10,296組（38,430 URL） |
| 出典以外の title と description がともに一致 | 12,274組（45,203 URL） | 10,153組（37,755 URL） |
| 画像問題で出典以外の title が一致 | 67組（515 URL） | 67組（515 URL） |
| 監査時の処理エラー | 0 | 0 |

## 判定と変更

- 集計の表記統一は候補抽出にのみ使用した。転送時の文字の置換は空白の連続と改行コードの統一に限定。掲載可能な独立した選択問題で、本文・選択肢・正答・採点条件などが一致したものを統合した。固定サンプルと従来の転送先、共通冊子、古い年度の順で優先し、同順位は ID 順。転送表は問題コーパス生成時に更新する。既存の共通冊子の別試験表示は維持した。
- 電験一〜三種では、年度・科目ルートが汎用の分野ルートより先に選ばれる。分野 URL 19件は当該ルートの有効な年度に該当せず、有効なページとして生成されない。ルートの metadata は noindex。個別指定のない canonical は親の `/` として集計した。サイトマップと問題詳細ページの分野リンクから除外した。
- 図版は同じファイルを参照していることも確認した。画像だけの問題や音声問題、枝問、10文字未満の短文、同じ冊子・科目内の複数の設問などは、同じ語句だけでは同一問題と確定できない。個別の掲載を保証している試験の重複候補も維持した。掲載済み問題の原文、正答、解説、審査状態に変更なし。

### 転送と内部リンクの検査

- 4,118件すべてで通常 URL から掲載中の正規ページへ1回の301で到達し、年度別演習のリンクからは元の出題位置に到達した。転送先が別試験のものは2,396件、同じ試験の別年度・別回は718件、同じ試験・回の別の出題位置は1,004件。
- 電験の分野 URL に転送されていたタグ306件のうち、303件の転送先を試験トップまたは年度ページに変更した。独立したページの掲載条件を満たす「同期モータのトルク」「交流遮断器の故障遮断」「電気事業法と保安責務」の3件はタグページとして掲載した。掲載 URL の総数は 148,313 − 4,118 − 19 ＋ 3 ＝ 144,179。
- 修正前の関連タグから無効な電験の分野 URL へ進めたのは一種42問、二種255問、三種260問の計557問。修正後は0問。演習可能な問題の分野と先頭3件までの関連タグについて、異なるリンク先5,205件すべてがサイトマップに掲載され、ミドルウェアで転送されないことを確認した。
- 正答との照合で分野の補足を省いた問題は55問。組合せの言い換え、全半角、丸数字、空白を含む選択肢も回帰テストに加えた。

### 年度順の演習と関連問題

- 同一問題の通常 URL は301で正規ページへ転送する。年度一覧と問題詳細の前後リンクは、転送対象の出題位置だけに `?paper=1` を付ける。表示・採点には元の問題 ID を使い、canonical は代表問題を指す。演習用のクエリ付き URL はサイトマップに掲載しない。
- 例として `/q/dekyo-chief-2/2024-second/gakka/q164` の正規ページは同じ回の問102。問163からは問164、問165、問166と進め、前の問題へ戻るときも同じ順序を維持する。
- 関連問題には正規ページだけを使い、開いている問題と同じ正規 URL を除いてから件数を絞る。例えば調理師試験の関西と奈良の2024年度問1は、互いを関連問題として表示しない。
- 分野名やタグの全角・半角、空白、選択肢の先頭番号をそろえて正答と照合し、正答を含む補足を省く。組合せ問題や複数選択問題の説明文には、公開解説の結論を引用しない。工事担任者の第二級デジタル通信2026年第1回は空欄ごとの本文を優先し、調理師試験の奈良2024年度問9は「室内環境」という論点を示す。

### 問題ごとの表示例

| 対象 | 変更前 | 変更後 |
| --- | --- | --- |
| `/q/kanri-eiyoshi/2025-annual/am/q1` の title | 最も適当なのはどれか。｜答えと解説｜管理栄養士 令和7年度 午前 問1 | 疾病の自然史と予防手段の適用段階に関する記述である。 最も適当…｜答えと解説｜管理栄養士 令和7年度 午前 問1・社会・環境と健康 |
| `/q/takken/2023-october/gakka/q50` の description | 最も不適当なものはどれか。【宅建 2023年10月試験 学科 問50】 | 建物の構造と材料に関する次の記述のうち、最も不適当なものはどれか。【宅建 2023年10月試験 学科 問50・免除科目】 |

### 統合しなかった候補

原文・選択肢・正答が一致する111組（223 URL）の内訳を、上から最初に該当した理由で集計した。

| 理由 | 組数 | 例 |
| --- | ---: | --- |
| 枝問・音声・画像主体の設問で前後の資料への依存がある | 55 | 運行管理者の旅客と貨物の問15の枝問 |
| 記述式で選択肢による照合ができない | 34 | 全商ビジネス計算実務検定の計算問題 |
| 既存の試験別テストで各設問の個別掲載を保証している | 10 | 臨床検査技師、無線従事者試験 |
| 設問が10文字未満で文脈が少ない | 6 | 「質問紙法はどれか。」 |
| IPA旧URLからの同一冊子内転送と照合済みの従来の転送先を維持 | 4 | 高度試験共通の2021年度春期問1・問2など |
| 図の有無を示す記録が異なる | 2 | 高度試験共通の2025年度秋期問29と2019年度春期問18 |

表記統一後の1,677組は、数式・コードの空白や全角文字を区別しない場合の候補を含む。選択肢が異なる2,975組は、本文と資料が同じでも採点対象の違いを維持した。これらを同一問題と確定していない。転送先3,368件と表記統一前の一致組数の減少幅が異なるのは、転送判定で連続する空白と改行コードを統一し、既存の転送先が複数ある場合はそれぞれを残すため。

選択指示が中心の20組には「法令　記述のうち、正しいものはどれか。」など分野を補ったものが含まれる。画像主体の67組では原本画像の内容を推測せず、分野と出典で区別した。いずれも出典を含む title・description と見出しは重複しない。

### 除外した分野ページの全19件

| パスの先頭 | 末尾の分野 |
| --- | --- |
| `/denken1/topic/` | 電力・管理、理論、電力、機械、法規 |
| `/denken2/topic/` | 電力、機械、法規、理論、一次・理論 |
| `/denken3/topic/` | 理論、機械、電力、法規、送配電、電気機器、発電、電気理論、パワーエレクトロニクス |

## 変更ファイル

- 正規URL判定と転送表の生成・適用に `lib/seo/question-canonical.ts`、`lib/seo/question-repeats.ts`、`lib/seo/question-redirects.generated.json`、`scripts/build-question-corpus.ts`、`scripts/build-ipa-archive-index.ts`、`middleware.ts` を使用。
- 掲載先と分野リンクの判定を `lib/seo/sitemap-xml.ts`、`lib/seo/topic-destinations.ts`、`lib/seo/build-topic-redirects.ts` で統一し、`lib/seo/topic-redirects.generated.json` を再生成。
- 検索結果用の文言と見出しを `lib/seo/question-meta.ts`、`lib/seo/question-search-text.ts`、`app/q/[exam]/[yearSeason]/[section]/[qnum]/page.tsx` で変更。
- 年度順の移動を `lib/seo/question-paper.ts`、`app/[exam]/[yearSeason]/page.tsx` と問題詳細で変更。
- 他試験の関連問題を `lib/questions/related.ts`、`lib/questions/question-page-index.ts`、`lib/questions/runtime-question-page-data.ts` とコーパス生成処理で絞り込む。
- 回帰テストは `__tests__/seo/question-repeats.test.ts`、`__tests__/seo/sitemap-render.test.ts`、`__tests__/seo/question-discovery.test.tsx`、`__tests__/seo/question-sequential-nav.test.ts`、`__tests__/questions/corpus-files.test.ts`。調査結果を `docs/seo-question-duplicates.md` に記録。

## 代表例

以下は変更前の各分類から最大10組。URL はサイト内のパスで、日本語の部分は読みやすいよう復号した。該当のない種類は集計表にのみ記載。

### 301転送元 → 正規URL

- `/q/chori-nara/2024-annual/gakka/q1` → `/q/chori-kansai/2024-annual/gakka/q1`
- `/q/zaimu-senmonkan/2026-annual/senmon/q33` → `/q/rodo-kijun-kantokukan/2026-annual/special-a/q25`
- `/q/zensho-eco-80/2023-annual/gakka/q21` → `/q/zensho-eco-79/2023-annual/gakka/q21`
- `/q/building-cleaning2/2025-annual/gakka/q3` → `/q/building-cleaning2/2024-annual/gakka/q1`
- `/q/dekyo-digital2/2023-second/senmon/q5` → `/q/dekyo-digital2/2022-second/senmon/q5`
- `/q/building-cleaning3/2025-annual/gakka/q4` → `/q/building-cleaning3/2024-annual/gakka/q22`
- `/q/dekyo-chief-2/2024-first/gakka/q85` → `/q/dekyo-chief-2/2024-first/gakka/q155`
- `/q/dekyo-chief-system/2024-second/gakka/q1` → `/q/dekyo-chief-2/2024-second/gakka/q1`
- `/q/rodo-kijun-kantokukan/2025-annual/special-b/q16` → `/q/kokuzei-senmonkan/2025-annual/special-b/q2`
- `/q/webdesign2/2026-round2/gakka/q18` → `/q/webdesign2/2026-round1/gakka/q31`

### 本文一致

- `/q/general2/2026-march/kiso/q1a` と `/q/general2/2026-march/kiso/q1b`（計204件）
- `/q/mokuzo-kenchikushi/2021-annual/gakka-II/q20` と `/q/mokuzo-kenchikushi/2022-annual/gakka-II/q20`（計54件）
- `/q/general3/2026-march/houki/q1a` と `/q/general3/2026-march/houki/q2a`（計51件）
- `/q/general3/2026-march/houki/q5b` と `/q/general3/2026-march/houki/q1b`（計38件）
- `/q/kokka-ippan-kou/2023-annual/kiso/q5` と `/q/kokka-ippan-kou/2024-annual/kiso/q1`（計34件）
- `/q/general2/2026-september/hoki/q5b` と `/q/general2/2026-march/hoki/q1a`（計30件）
- `/q/takken/2023-october/gakka/q48` と `/q/mokuzo-kenchikushi/2021-annual/gakka-II/q23`（計27件）
- `/q/kenchikushi1/2021-annual/sekou/q13` と `/q/kenchikushi1/2022-annual/sekou/q13`（計25件）
- `/q/mokuzo-kenchikushi/2021-annual/gakka-III/q25` と `/q/mokuzo-kenchikushi/2022-annual/gakka-III/q25`（計23件）
- `/q/denki2/2021-early/gakka/q53` と `/q/denki2/2021-late/gakka/q53`（計23件）

### 原文・選択肢・正答一致（表記統一なし）

- `/q/kikai-hozen3/2025-round1/gakka/q10` と `/q/kikai-hozen3/2025-round2/gakka/q10`（計8件）
- `/q/ap/2010-autumn/am/q73` と `/q/ap/2013-autumn/am/q71`（計7件）
- `/q/kikai-hozen3/2025-round2/gakka/q6` と `/q/kikai-hozen-denki3/2024-round1/gakka/q6`（計6件）
- `/q/kikai-hozen3/2025-round2/gakka/q15` と `/q/kikai-hozen-denki3/2023-round1/gakka/q15`（計6件）
- `/q/khk-kikai-otsu/2026-annual/hoki/q7` と `/q/khk-kagaku/2026-annual/khk-ax/q7`（計6件）
- `/q/sa/2009-autumn/am2/q7` と `/q/ap/2013-spring/am/q48`（計6件）
- `/q/es/2022-autumn/am2/q8` と `/q/ap/2012-autumn/am/q17`（計6件）
- `/q/kikai-hozen-denki1/2023-round2/gakka/q12` と `/q/kikai-hozen-denki1/2024-round2/gakka/q12`（計6件）
- `/q/kikai-hozen3/2025-round1/gakka/q4` と `/q/kikai-hozen-denki3/2025-round1/gakka/q4`（計5件）
- `/q/ap/2025-autumn/am/q18` と `/q/ap/2019-spring/am/q18`（計5件）

### 本文・選択肢・正答一致（表記統一後）

- `/q/sa/2015-spring/am1/q3` と `/q/au/2009-spring/am1/q3`（計12件）
- `/q/st/2018-spring/am1/q1` と `/q/st/2022-spring/am1/q1`（計11件）
- `/q/au/2022-autumn/am1/q3` と `/q/es/2022-autumn/am1/q3`（計11件）
- `/q/ap/2020-autumn/am/q73` と `/q/ap/2010-autumn/am/q73`（計11件）
- `/q/sa/2018-spring/am1/q27` と `/q/ap/2018-spring/am/q68`（計10件）
- `/q/ap/2025-autumn/am/q61` と `/q/sc/2025-autumn/am1/q23`（計9件）
- `/q/ap/2025-autumn/am/q62` と `/q/sc/2025-autumn/am1/q24`（計9件）
- `/q/sa/2024-spring/am1/q9` と `/q/au/2012-autumn/am1/q9`（計9件）
- `/q/kikai-hozen3/2025-round1/gakka/q10` と `/q/kikai-hozen3/2025-round2/gakka/q10`（計8件）
- `/q/ap/2025-autumn/am/q2` と `/q/sc/2025-autumn/am1/q1`（計8件）

### 異なる年度・回を含む

- `/q/sa/2015-spring/am1/q3` と `/q/au/2009-spring/am1/q3`（計12件）
- `/q/st/2018-spring/am1/q1` と `/q/st/2022-spring/am1/q1`（計11件）
- `/q/au/2022-autumn/am1/q3` と `/q/es/2024-autumn/am1/q3`（計11件）
- `/q/ap/2020-autumn/am/q73` と `/q/ap/2010-autumn/am/q73`（計11件）
- `/q/sa/2018-spring/am1/q27` と `/q/ap/2020-autumn/am/q68`（計10件）
- `/q/ap/2025-autumn/am/q61` と `/q/ap/2017-spring/am/q62`（計9件）
- `/q/ap/2025-autumn/am/q62` と `/q/st/2018-autumn/am2/q2`（計9件）
- `/q/sa/2024-spring/am1/q9` と `/q/au/2012-autumn/am1/q9`（計9件）
- `/q/kikai-hozen3/2025-round1/gakka/q10` と `/q/kikai-hozen3/2025-round2/gakka/q10`（計8件）
- `/q/ap/2025-autumn/am/q2` と `/q/ap/2018-autumn/am/q2`（計8件）

### 異なる試験区分を含む

- `/q/sa/2015-spring/am1/q3` と `/q/au/2009-spring/am1/q3`（計12件）
- `/q/st/2018-spring/am1/q1` と `/q/sa/2018-spring/am1/q1`（計11件）
- `/q/au/2022-autumn/am1/q3` と `/q/es/2022-autumn/am1/q3`（計11件）
- `/q/ap/2020-autumn/am/q73` と `/q/fe/2016-autumn/am/q74`（計11件）
- `/q/sa/2018-spring/am1/q27` と `/q/ap/2018-spring/am/q68`（計10件）
- `/q/ap/2025-autumn/am/q61` と `/q/sc/2025-autumn/am1/q23`（計9件）
- `/q/ap/2025-autumn/am/q62` と `/q/sc/2025-autumn/am1/q24`（計9件）
- `/q/sa/2024-spring/am1/q9` と `/q/au/2012-autumn/am1/q9`（計9件）
- `/q/kikai-hozen3/2025-round1/gakka/q10` と `/q/kikai-hozen-denki3/2023-round1/gakka/q10`（計8件）
- `/q/ap/2025-autumn/am/q2` と `/q/sc/2025-autumn/am1/q1`（計8件）

### 本文と資料が同じで選択肢が異なる

- `/q/judo-seifukushi/2023-annual/pm/q25` と `/q/rinsho-kogishi/2023-annual/am/q54`（計18件）
- `/q/kouku-kanseikan/2026-annual/gaikokugo/q20` と `/q/kouku-kanseikan/2026-annual/gaikokugo/q21`（計17件）
- `/q/zensho-english/2024-first/gakka-I/q1` と `/q/zensho-english/2024-first/gakka-I/q2`（計15件）
- `/q/zensho-english/2024-first/gakka-II/q1` と `/q/zensho-english/2024-first/gakka-II/q2`（計15件）
- `/q/ap/2025-autumn/am/q62` と `/q/ap/2015-spring/am/q63`（計14件）
- `/q/sa/2022-spring/am2/q18` と `/q/au/2012-autumn/am1/q14`（計14件）
- `/q/ap/2010-autumn/am/q64` と `/q/fe/2009-autumn/am/q64`（計13件）
- `/q/sm/2025-spring/am2/q21` と `/q/sa/2018-spring/am1/q4`（計12件）
- `/q/kouku-kanseikan/2026-annual/gaikokugo/q25` と `/q/kouku-kanseikan/2026-annual/gaikokugo/q26`（計12件）
- `/q/denki2/2022-late/gakka/q39` と `/q/sekou-kenchiku2/2022-early/gakka/q30`（計11件）

### 冒頭60文字が同じで本文は異なる

- `/q/khk-kikai-otsu/2026-annual/hoki/q1` と `/q/khk-kikai-otsu/2026-annual/hoki/q2`（計190件）
- `/q/dekyo-charge-5/2022-round1/dekyo-analog1/q68` と `/q/dekyo-charge-5/2022-round1/dekyo-analog1/q69`（計90件）
- `/q/khk-kagaku/2024-annual/khk-ax/q1` と `/q/khk-kagaku/2024-annual/khk-ax/q2`（計80件）
- `/q/khk-kagaku/2025-annual/khk-ax/q1` と `/q/khk-kagaku/2025-annual/khk-ax/q2`（計80件）
- `/q/shohi-sodan/2022-annual/gakka/q701` と `/q/shohi-sodan/2022-annual/gakka/q702`（計72件）
- `/q/shohi-sodan/2024-annual/gakka/q601` と `/q/shohi-sodan/2024-annual/gakka/q602`（計66件）
- `/q/dekyo-charge-5/2022-round1/dekyo-analog2/q48` と `/q/dekyo-charge-5/2022-round1/dekyo-analog2/q49`（計60件）
- `/q/kouku-kanseikan/2024-annual/tekisei/q21` と `/q/kouku-kanseikan/2024-annual/tekisei/q22`（計45件）
- `/q/shihoshoshi/2024-annual/am/q4` と `/q/shihoshoshi/2024-annual/am/q5`（計40件）
- `/q/shihoshoshi/2025-annual/am/q4` と `/q/shihoshoshi/2025-annual/am/q5`（計40件）

### 解説全文一致

- `/q/kanken-1/2026-first/gakka/q1` と `/q/kanken-1/2026-first/gakka/q2`（計30件）
- `/q/kanken-j1/2026-round1/gakka/q1` と `/q/kanken-j1/2026-round1/gakka/q2`（計30件）
- `/q/kyusui/2025-annual/gakka/q3` と `/q/kyusui/2025-annual/gakka/q6`（計28件）
- `/q/kyusui/2025-annual/gakka/q1` と `/q/kyusui/2025-annual/gakka/q4`（計27件）
- `/q/kanken-9/2026-round1/gakka/q1` と `/q/kanken-9/2026-round1/gakka/q2`（計26件）
- `/q/kanken-9/2026-round1/gakka/q81` と `/q/kanken-9/2026-round1/gakka/q82`（計25件）
- `/q/kyusui/2026-annual/gakka/q60` と `/q/kyusui/2025-annual/gakka/q2`（計25件）
- `/q/kyusui/2025-annual/gakka/q7` と `/q/kyusui/2025-annual/gakka/q14`（計25件）
- `/q/zensho-calc/2022-first/gakka-I/q63` と `/q/zensho-calc/2022-first/gakka-I/q72`（計24件）
- `/q/kanken-10/2026-round1/gakka/q1` と `/q/kanken-10/2026-round1/gakka/q2`（計20件）

### noindex と自己以外の canonical

- `/denken3/topic/理論`
- `/denken3/topic/機械`
- `/denken3/topic/電力`
- `/denken3/topic/法規`
- `/denken3/topic/送配電`
- `/denken3/topic/電気機器`
- `/denken3/topic/発電`
- `/denken3/topic/電気理論`
- `/denken3/topic/パワーエレクトロニクス`
- `/denken2/topic/電力`

### 全体の title 完全一致

- `/denken3/topic/理論` と `/denken3/topic/機械`（計19件）

### 問題の見出し一致

- `/q/zensho-eco-80/2023-annual/gakka/q1` と `/q/zensho-eco-80/2023-annual/gakka/q51`（計6件）
- `/q/zensho-eco-80/2023-annual/gakka/q2` と `/q/zensho-eco-80/2023-annual/gakka/q52`（計6件）
- `/q/zensho-eco-80/2023-annual/gakka/q3` と `/q/zensho-eco-80/2023-annual/gakka/q53`（計6件）
- `/q/zensho-eco-80/2023-annual/gakka/q6` と `/q/zensho-eco-80/2023-annual/gakka/q55`（計6件）
- `/q/zensho-eco-80/2023-annual/gakka/q7` と `/q/zensho-eco-80/2023-annual/gakka/q56`（計6件）
- `/q/zensho-eco-80/2023-annual/gakka/q11` と `/q/zensho-eco-80/2023-annual/gakka/q59`（計6件）
- `/q/zensho-eco-80/2023-annual/gakka/q12` と `/q/zensho-eco-80/2023-annual/gakka/q60`（計6件）
- `/q/zensho-eco-80/2023-annual/gakka/q16` と `/q/zensho-eco-80/2023-annual/gakka/q63`（計6件）
- `/q/zensho-eco-80/2023-annual/gakka/q17` と `/q/zensho-eco-80/2023-annual/gakka/q64`（計6件）
- `/q/zensho-eco-80/2023-annual/gakka/q18` と `/q/zensho-eco-80/2023-annual/gakka/q65`（計6件）

### 選択指示が中心の title

- `/q/kanri-eiyoshi/2025-annual/am/q1` と `/q/kanri-eiyoshi/2025-annual/am/q3`（計648件）
- `/q/takken/2026-october/gakka/q48` と `/q/takken/2021-december/gakka/q48`（計58件）
- `/q/gesuido-3shu/2026-annual/gakka/q1` と `/q/gesuido-3shu/2026-annual/gakka/q2`（計39件）
- `/q/takken/2023-october/gakka/q48` と `/q/mokuzo-kenchikushi/2021-annual/gakka-II/q23`（計31件）
- `/q/yakuzaishi/2025-annual/practical/q222` と `/q/yakuzaishi/2025-annual/theory/q105`（計29件）
- `/q/shinrishi/2024-annual/am/q64` と `/q/shinrishi/2024-annual/am/q65`（計23件）
- `/q/kounin-physics/2022-first/gakka/q2` と `/q/kounin-physics/2022-first/gakka/q5`（計19件）
- `/q/caremanager/2021-annual/gakka/q28` と `/q/caremanager/2021-annual/gakka/q30`（計17件）
- `/q/jidosha-2-diesel/2022-first/gakka/q3` と `/q/jidosha-2-diesel/2022-first/gakka/q4`（計14件）
- `/q/sekou-kenchiku2/2021-early/gakka/q38` と `/q/sekou-kenchiku2/2022-late/gakka/q38`（計9件）

### 選択指示が中心の description

- `/q/takken/2023-october/gakka/q50` と `/q/takken/2025-october/gakka/q50`（計1569件）
- `/q/kankoji2/2025-late/gakka/q40` と `/q/kankoji2/2025-late/gakka/q41`（計1407件）
- `/q/ap/2025-autumn/am/q4` と `/q/ap/2025-autumn/am/q13`（計1044件）
- `/q/ap/2025-autumn/am/q14` と `/q/ip/2025-cbt/am/q18`（計776件）
- `/q/takken/2026-october/gakka/q13` と `/q/takken/2021-december/gakka/q11`（計703件）
- `/q/kanri-eiyoshi/2025-annual/am/q1` と `/q/kanri-eiyoshi/2025-annual/am/q2`（計682件）
- `/q/kikai-hozen1/2025-round2/gakka/q42` と `/q/kikai-hozen/2025-annual/gakka/q31`（計675件）
- `/q/chusho-kigyo-shindanshi/2022-annual/chusho-seisaku/q17` と `/q/chusho-kigyo-shindanshi/2022-annual/chusho-seisaku/q18-3`（計594件）
- `/q/tohan-chugoku-shikoku/2022-annual/gakka/q1` と `/q/tohan-chugoku-shikoku/2022-annual/gakka/q3`（計500件）
- `/q/tohan-kitakanto-koshinetsu/2022-annual/gakka/q87` と `/q/tohan-kitakanto-koshinetsu/2022-annual/gakka/q16`（計452件）

### 出典以外の title 一致

- `/q/kanri-eiyoshi/2025-annual/am/q1` と `/q/kanri-eiyoshi/2025-annual/am/q3`（計648件）
- `/q/zensho-english/2022-second/gakka-I/q1` と `/q/zensho-english/2022-second/gakka-I/q2`（計240件）
- `/q/denken2/2018-primary/kikai/q1-1` と `/q/denken2/2018-primary/kikai/q1-2`（計240件）
- `/q/maritime-special1/2026-june/houki/q6` と `/q/maritime-special1/2026-june/houki/q7`（計231件）
- `/q/general2/2022-september/kiso/q1` と `/q/general2/2022-september/kiso/q6`（計221件）
- `/q/shohi-sodan/2022-annual/gakka/q1` と `/q/shohi-sodan/2022-annual/gakka/q2`（計220件）
- `/q/shohi-sodan/2024-annual/gakka/q1` と `/q/shohi-sodan/2024-annual/gakka/q2`（計210件）
- `/q/general2/2026-march/kiso/q1a` と `/q/general2/2026-march/kiso/q1b`（計204件）
- `/q/dokugeki-kansai/2022-annual/dokugeki-tokutei/q38` と `/q/kyoin-osaka/2023-annual/kyotsu/q3`（計180件）
- `/q/career-consultant/2025-july/gakka/q1` と `/q/career-consultant/2025-july/gakka/q2`（計168件）

### 出典以外の description 一致

- `/q/takken/2023-october/gakka/q50` と `/q/takken/2025-october/gakka/q50`（計1569件）
- `/q/kankoji2/2025-late/gakka/q40` と `/q/kankoji2/2025-late/gakka/q41`（計1407件）
- `/q/ap/2025-autumn/am/q4` と `/q/ap/2025-autumn/am/q13`（計1044件）
- `/q/ap/2025-autumn/am/q14` と `/q/ip/2025-cbt/am/q18`（計776件）
- `/q/takken/2026-october/gakka/q13` と `/q/takken/2021-december/gakka/q11`（計703件）
- `/q/ishi/2025-annual/mondai-d/q1` と `/q/ishi/2025-annual/mondai-d/q19`（計691件）
- `/q/kanri-eiyoshi/2025-annual/am/q1` と `/q/kanri-eiyoshi/2025-annual/am/q2`（計682件）
- `/q/kikai-hozen1/2025-round2/gakka/q42` と `/q/kikai-hozen/2025-annual/gakka/q31`（計675件）
- `/q/chusho-kigyo-shindanshi/2022-annual/chusho-seisaku/q17` と `/q/chusho-kigyo-shindanshi/2022-annual/chusho-seisaku/q18-3`（計594件）
- `/q/kaigo/2025-annual/gakka/q2` と `/q/kaigo/2025-annual/gakka/q3`（計501件）

### 出典以外の title と description がともに一致

- `/q/kanri-eiyoshi/2025-annual/am/q1` と `/q/kanri-eiyoshi/2025-annual/am/q3`（計648件）
- `/q/zensho-english/2022-second/gakka-I/q1` と `/q/zensho-english/2022-second/gakka-I/q2`（計240件）
- `/q/denken2/2018-primary/kikai/q1-1` と `/q/denken2/2018-primary/kikai/q1-2`（計240件）
- `/q/maritime-special1/2026-june/houki/q6` と `/q/maritime-special1/2026-june/houki/q7`（計231件）
- `/q/general2/2022-september/kiso/q1` と `/q/general2/2022-september/kiso/q6`（計221件）
- `/q/general2/2026-march/kiso/q1a` と `/q/general2/2026-march/kiso/q1b`（計204件）
- `/q/dokugeki-kansai/2022-annual/dokugeki-tokutei/q38` と `/q/kyoin-osaka/2023-annual/kyotsu/q3`（計180件）
- `/q/career-consultant/2025-july/gakka/q1` と `/q/career-consultant/2025-july/gakka/q2`（計168件）
- `/q/zensho-calc-1/2022-first/gakka/q1` と `/q/zensho-calc-1/2022-first/gakka/q2`（計160件）
- `/q/zensho-info/2022-round1/gakka/q21` と `/q/zensho-info/2022-round1/gakka/q22`（計150件）

### 画像問題で出典以外の title が一致

- `/q/khk-hanbai/2022-annual/houki/q1` と `/q/khk-hanbai/2022-annual/houki/q2`（計101件）
- `/q/khk-hanbai/2022-annual/gas-technology/q1` と `/q/khk-hanbai/2022-annual/gas-technology/q2`（計80件）
- `/q/gesuido-3shu/2023-annual/gakka/q32` と `/q/gesuido-3shu/2023-annual/gakka/q33`（計43件）
- `/q/kounin/2025-round2/gakka-IV/q1` と `/q/kounin/2025-round2/gakka-IV/q2`（計40件）
- `/q/gijutsushi1-kikai/2023-annual/kikai/q11` と `/q/gijutsushi1-kikai/2023-annual/kikai/q12`（計35件）
- `/q/gesuido-3shu/2023-annual/gakka/q10` と `/q/gesuido-3shu/2023-annual/gakka/q11`（計31件）
- `/q/kounin/2025-round2/gakka-III/q1` と `/q/kounin/2025-round2/gakka-III/q2`（計24件）
- `/q/kounin/2025-round2/gakka-I/q1` と `/q/kounin/2025-round2/gakka-I/q2`（計20件）
- `/q/gesuido-3shu/2023-annual/gakka/q26` と `/q/gesuido-3shu/2023-annual/gakka/q27`（計12件）
- `/q/gesuido-3shu/2023-annual/gakka/q55` と `/q/gesuido-3shu/2023-annual/gakka/q56`（計12件）
