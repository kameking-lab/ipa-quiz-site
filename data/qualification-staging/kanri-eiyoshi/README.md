# 管理栄養士国家試験 第36回〜第40回

厚生労働省の第36回（2022-02-27）・第37回（2023-02-26）・第38回（2024-03-03）・第39回（2025-03-02）・第40回（2026-03-01）を各200問、計1,000問収録。各回とも午前は1〜97、午後は98〜200で、`year` は実施年。
原本照合用の行は `publicAllowed=false`、`publicationStatus=staging` を維持し、公開クイズには `data/questions/kanri-eiyoshi/index.ts` で編集用メタデータを除いて投影する。

- 第36回は手元の公式PDF保存コピー（午前 000903362.pdf、午後 000903363.pdf、正答 000918574.pdf、採点告知 000918576.pdf）を使用し、再取得していない。午前問7は正答肢が存在せず、公式に全員正解。原典照合用データでは `officialAnswerNumber` と `answer` を `null`、`scoring` を `all-correct` とし、単一肢で採点する公開クイズからのみ除外する（第36回の公開演習は199問）。
- 第37回の午前・午後は厚生労働省の公式問題PDFの保存コピー（001063776.pdf・001063778.pdf）を使用。正答（001075941.pdf）と、2023年3月24日発表の結果告知（001075940.pdf）もローカルの資料を使用し、再取得していない。
- 第38回の午前・午後は厚生労働省の公式問題PDFの保存コピー（001218343.pdf・001218344.pdf）を使用。正答（001232977.pdf）と、2024年3月29日発表の結果告知（001232975.pdf）もローカルの資料を使用し、再取得していない。
- 第39回の午前・午後は厚生労働省の公式問題PDFの保存コピーを使用。正答（001466575.pdf）・結果告知（001466573.pdf）とともに手元のPDFを使用し、再取得していない。原典URL、保存先、SHA-256は `manifest.json`。
- 第40回は問題PDF（午前 001663681.pdf、午後 001663682.pdf）と正答PDF（001683038.pdf。001677806.pdf とバイト一致）を使用。以前の午前17問の部分稿は使用していない。
- 第36回午前問7を除き全問が単一正答。第37〜39回の正答表と結果告知に、採点除外・複数正答・全員正解の記載はない。正答番号⑴〜⑸はア〜オに対応する。
- 問題文・選択肢は文字層から抽出し、折り返しを結合。組合せは「A　―　B」、列見出しのある組合せは「a：…　b：…」などに整形した。第36〜39回の表・図・構造式は原本ページのWebP画像（110dpi、グレースケール）を併記。第37回は23問・19ページ、第38回は27問・21ページ、第39回は26問・23ページを収録する。第40回は29問に、原本から図表・構造式と注記を切り出した24点の画像（216dpi、グレースケール、可逆WebP）を使用する。構造式だけの選択肢は原本の対応番号を示す。
- 事例問題（171〜200）は `sharedContext` に共通の事例文、`caseLabel` に原文の対象設問番号を保持し、クイズの設問にも表示する。第38回の問180は問179の改善項目と食事表を、問195は問194の結果表を併記する。他の前問参照にも、必要な事例情報を補足する。第39回の問189・192は、前問から必要な情報を `sharedContext` に補足し、問192には問191の工程図も併記する。
- 解説は全肢とも過去問AIの独自作成。法令・制度に関する解説は出題時点または設問が指定する版に基づく。

## 再現・照合

第36回はローカルの2022年PDFディレクトリを指定する。文字層とページの描画はPDFium（pypdfium2、画像処理はPillow）、正答表と採点告知はPopplerを使用する。紙面に合わせて問59の `γ`、問127などの `m²`、問128・131の `μg` を整形し、問130のフェリチンの `ng/mL` は維持する。問50の構造式を含め、17問に12ページの原本画像を併記する。前問を参照する事例には必要な図表や補足を引き継ぐ。

```sh
python scripts/ingest-kanri-eiyoshi.py --round 36 --source-dir <dir>
python scripts/ingest-kanri-eiyoshi.py --round 36 --source-dir <dir> --render "$(jq -c '.round36.imagePages' data/qualification-staging/kanri-eiyoshi/source-audit.json)"
```

第37回はローカルの2023年PDFディレクトリを指定する。問題PDFの文字層とページ画像には PDFium（pypdfium2、画像処理は Pillow）、正答PDFには Poppler を使用する。紙面に合わせて問22の `±`、問28の `γ`、問39の `/μL`、問44・46の `β`、BMIの `kg/m²` などを整形した。問147の表にある `μg/日` は原本ページ画像で示す。問176では問175の食事記録、問188では問187の機器、問194では問193の要因など、前問参照に必要な情報を引き継ぐ。

```sh
python scripts/ingest-kanri-eiyoshi.py --round 37 --source-dir <dir>
python scripts/ingest-kanri-eiyoshi.py --round 37 --source-dir <dir> --render "$(jq -c '.round37.imagePages' data/qualification-staging/kanri-eiyoshi/source-audit.json)"
```

第38回はローカルの2024年PDFディレクトリ（原本の数字ファイル名のまま）を指定する。問題PDFの日本語文字層とページ画像は PDFium（pypdfium2、画像処理は Pillow）を使用し、正答表は Poppler で抽出する。
文字層と紙面で字形が異なる問66の `κ`（午前PDFの25ページ目）と問188〜190の `μg/dL`（午後PDFの47〜48ページ目）は、描画したページ画像に基づいて補正する。

```sh
python scripts/ingest-kanri-eiyoshi.py --round 38 --source-dir <dir>
python scripts/ingest-kanri-eiyoshi.py --round 38 --source-dir <dir> --render "$(jq -c '.round38.imagePages' data/qualification-staging/kanri-eiyoshi/source-audit.json)"
```

第39回はローカルの2025年PDFディレクトリ（原本の数字ファイル名のまま）と Poppler、画像処理には Pillow を使用する。

```sh
python scripts/ingest-kanri-eiyoshi.py --round 39 --source-dir <dir>
python scripts/ingest-kanri-eiyoshi.py --round 39 --source-dir <dir> --render "$(jq -c '.round39.imagePages' data/qualification-staging/kanri-eiyoshi/source-audit.json)"
```

第40回は PyMuPDF を使い、`40_am.pdf`、`40_pm.pdf`、`40_answers.pdf` のあるディレクトリを指定する。画像のページ一覧は `source-audit.json` の `imagePages`。

```sh
python scripts/ingest-kanri-eiyoshi.py --round 40 --source-dir <dir> --render "$(jq -c '.imagePages' data/qualification-staging/kanri-eiyoshi/source-audit.json)"
python scripts/ingest-kanri-eiyoshi.py --round 40 --source-dir <dir>
pnpm vitest run __tests__/questions/kanri-eiyoshi-staging.test.ts
```
