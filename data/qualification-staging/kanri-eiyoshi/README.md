# 管理栄養士国家試験 第39回・第40回

厚生労働省の第39回（2025-03-02）・第40回（2026-03-01）を各200問収録。両回とも午前は1〜97、午後は98〜200で、`year` は実施年。
原本照合用の行は `publicAllowed=false`、`publicationStatus=staging` を維持し、公開クイズには `data/questions/kanri-eiyoshi/index.ts` で編集用メタデータを除いて投影する。

- 第39回の午前・午後は厚生労働省の公式問題PDFの保存コピーを使用。正答（001466575.pdf）・結果告知（001466573.pdf）とともに手元のPDFを使用し、再取得していない。原典URL、保存先、SHA-256は `manifest.json`。
- 第40回は問題PDF（午前 001663681.pdf、午後 001663682.pdf）と正答PDF（001683038.pdf。001677806.pdf とバイト一致）を使用。以前の午前17問の部分稿は使用していない。
- 両回とも全問が単一正答。第39回の正答表と2025年3月28日発表の結果告知に、採点除外・複数正答・全員正解の記載はない。正答番号⑴〜⑸はア〜オに対応する。
- 問題文・選択肢は文字層から抽出し、折り返しを結合。組合せは「A　―　B」、列見出しのある組合せは「a：…　b：…」などに整形した。表・図・構造式は原本ページのWebP画像（110dpi、グレースケール）を併記。第39回は26問・23ページ、第40回は29ページを収録する。構造式だけの選択肢は原本の対応番号を示す。
- 事例問題（171〜200）は `sharedContext` に共通の事例文、`caseLabel` に原文の対象設問番号を保持し、クイズの設問にも表示する。第39回の問189・192は、前問から必要な情報を `sharedContext` に補足し、問192には問191の工程図も併記する。
- 解説は全肢とも過去問AIの独自作成。法令・制度に関する解説は出題時点または設問が指定する版に基づく。

## 再現・照合

第39回はローカルの2025年PDFディレクトリ（原本の数字ファイル名のまま）と Poppler、画像処理には Pillow を使用する。

```sh
python scripts/ingest-kanri-eiyoshi.py --round 39 --source-dir <dir>
python scripts/ingest-kanri-eiyoshi.py --round 39 --source-dir <dir> --render "$(jq -c '.round39.imagePages' data/qualification-staging/kanri-eiyoshi/source-audit.json)"
```

第40回は PyMuPDF を使い、`40_am.pdf`、`40_pm.pdf`、`40_answers.pdf` のあるディレクトリを指定する。画像のページ一覧は `source-audit.json` の `imagePages`。

```sh
python scripts/ingest-kanri-eiyoshi.py --round 40 --source-dir <dir>
pnpm vitest run __tests__/questions/kanri-eiyoshi-staging.test.ts
```
