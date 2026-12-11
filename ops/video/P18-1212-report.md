# P18 公開問題と収録範囲の照合

基準は `origin/main` の `3f2446160`。3単位とも `partial.tsv` に個別の欠番指定はない。公式正答がある278問は科目別に問番号の連続性と正答の一致を確認した。追加・修正は各0問。

| 単位 | 収録済みの範囲 | 公式資料 |
| --- | --- | --- |
| `fp3-2025p-all-full` | 学科1〜60、資産設計提案業務1〜20、個人資産相談業務・保険顧客資産相談業務各1〜15（110問） | 日本FP協会 [学科](https://www.jafp.or.jp/exam/mohan/files/g3_202505_qa.pdf)・[実技](https://www.jafp.or.jp/exam/mohan/files/j3_202505_q.pdf)・[模範解答](https://www.jafp.or.jp/exam/mohan/files/j3_202505_a.pdf)、[金財 2025年5月公表分](https://products.kinzai.or.jp/exam-fp/index/model-answers/) |
| `fp3-2026p-all-full` | 学科1〜60、資産設計提案業務1〜20、個人資産相談業務・保険顧客資産相談業務各1〜15（110問） | 日本FP協会 [学科](https://www.jafp.or.jp/exam/mohan/files/g3_202605_qa.pdf)・[実技](https://www.jafp.or.jp/exam/mohan/files/j3_202605_q.pdf)・[模範解答](https://www.jafp.or.jp/exam/mohan/files/j3_202605_a.pdf)、[金財 2026年5月公表分](https://products.kinzai.or.jp/exam-fp/index/model-answers/) |
| `gas-hei-2026a-all-full` | 法令1〜16、基礎1〜15、ガス技術1〜27（択一58問） | 日本ガス機器検査協会 [択一問題](https://www.jia-page.or.jp/files/user/doc/exam/q_hei_R8.pdf)・[解答](https://www.jia-page.or.jp/files/user/doc/exam/a_hei_R8.pdf) |

FP3級の学科は両団体の正答を照合し、各年1回だけ集計した。日本FP協会の実技は `data/questions/fp3/practical-2024-2025.json` と `practical-2026-05.json`、金財の実技は同ディレクトリの `additional-papers.json` に収録されている。

## 保留（公式非公開）

ガス丙種の[論述問題](https://www.jia-page.or.jp/files/user/doc/exam/q_hei_R8-2.pdf)は法令1題とガス技術3題（製造・供給・消費）。[公式掲載ページ](https://www.jia-page.or.jp/exam/examination/answer/)の解答表は択一のみ。論述4題は `data/questions/gas/essays.json` に独自解答例付きで収録済みのため、公式解答としての追加は保留した。
