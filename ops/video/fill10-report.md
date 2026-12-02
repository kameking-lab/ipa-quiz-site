# fill10 欠問照合

`partial-inventory.json` で欠問候補に挙がった48問を照合した。社労士4問を追加し、ESの1問を演習で利用できるようにした。21問は収録済みで、21問は公式資料で著作権上の非掲載、1問は公式に採点除外だった。

| unit | 対象問 | 照合結果と根拠 |
| --- | --- | --- |
| `fp3-2026p-all-full` | 日本FP協会 実技1〜20 | `data/questions/fp3/practical-2026-05.json` に全20問があり、実技専用の演習で読み込まれる。全20問の正答が模範解答と一致。学科60問、金財の保険顧客資産相談業務と個人資産相談業務は各15問が既存データにある。[実技問題](https://www.jafp.or.jp/exam/mohan/files/j3_202605_q.pdf)・[模範解答](https://www.jafp.or.jp/exam/mohan/files/j3_202605_a.pdf)・[金財試験要綱](https://products.kinzai.or.jp/exam-fp/3kyu/) |
| `kokka-sogo-dai-2026a-kiso-full` | 1〜10 | 公式PDFの物理ページ2〜18で、各問の読解本文が著作権上の理由で非掲載。[公式PDF](https://www.jinji.go.jp/content/000018339.pdf#page=2) |
| `gyosei-2023a-gakka-full` | 1・6・56・58〜60 | 試験研究センターが6問の著作権上の非掲載を明記。[公式掲載案内](https://www.gyosei-shiken.or.jp/doc/exam/)・[公式PDF](https://www.gyosei-shiken.or.jp/pdf/r5_mondai.pdf) |
| `jobpass-2024e-gakka-full` | 2級 問題5（1）〜（5） | 公式正答表で全35問を確認。問題5の小問5つに共通する新聞記事は、公式PDFの物理ページ12で著作権上の理由により非掲載。[公式PDF](https://bken.sgec.or.jp/img/jobpass-problem/r_06first-2.pdf#page=12)・[公式正答表](https://bken.sgec.or.jp/img/jobpass-problem/r_06first-ans.pdf) |
| `sharoushi-2026a-all-full` | 一般常識5・8、厚生年金4、雇用保険8 | 4問を追加。公式正答は順にA・B・D・E。各肢の解説には出題基準日時点の法令・公的資料を使用。[問題PDF](https://www.sharosi-siken.or.jp/wp-content/uploads/2026/08/%E4%BB%A4%E5%92%8C8%E5%B9%B4%E5%BA%A6%E6%8A%9E%E4%B8%80%E5%BC%8F.pdf)・[公式正答表](https://www.sharosi-siken.or.jp/wp-content/uploads/2026/09/%E7%A4%BE%E4%BC%9A%E4%BF%9D%E9%99%BA%E5%8A%B4%E5%8B%99%E5%A3%AB%E8%A9%A6%E9%A8%93%E3%81%AE%E5%90%88%E6%A0%BC%E5%9F%BA%E6%BA%96%E5%8F%8A%E3%81%B3%E6%AD%A3%E7%AD%94%E3%81%AB%E3%81%A4%E3%81%84%E3%81%A6_2026.pdf) |
| `chintai-2025a-gakka-full` | 50 | `chintai-2025-q50` として収録済み。印刷上の問番号は `officialQuestionLabel: "50"`、演習用の連番は `qNumber: 49`。問9は公式に全員正解となり、採点例外として保管されている。問50の正答は公式の4と一致。[公式PDF](https://www.chintaikanrishi.jp/assets/common/else/past_question_2025.pdf#page=28)・[公式正答表](https://www.chintaikanrishi.jp/assets/common/else/past_answer_2025.pdf) |
| `es-2025a-all-full` | 午前Ⅱ 6 | 既存の問6に公式図を再描画して追加し、元データの正答を公式のイにそろえた。除外リストから問6を外し、演習で利用できるようにした。登録済みの問10・11・15は図が未収録で、演習への出題対象外。[公式PDF](https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_es_am2_qs.pdf#page=6)・[公式正答表](https://www.ipa.go.jp/shiken/mondai-kaiotu/nl10bi0000009lh8-att/2025r07a_es_am2_ans.pdf) |
| `sagyo-ryohoshi-2025a-am-full` | 午前42 | 厚生労働省が問題として不適切と判断して採点対象から除外。正答表のA042は空欄で、通常採点の対象外として扱う。[公式採点除外](https://www.mhlw.go.jp/general/sikaku/successlist/2026/siken08_09/dl/OT_AM42.pdf)・[公式正答表](https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp260424-09seitou.pdf) |

金財の実技2区分は、公式PDFの再取得がHTTP 403だったため、既存の出典記録 `docs/question-sources/rel-5.json` に記載されたPDFのハッシュと各15問の記録を、収録済みの問番号1〜15と照合した。
