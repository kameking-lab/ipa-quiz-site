# unit-02　看護師 第106～110回

入力 [unit-02.jsonl](unit-02.jsonl)　222問（台本候補 13、新規 209、比較 0）
本体と正答のPDFブランチ対応 222/222問。出典は下表。

ITパスポートに続いて起動する。和暦のファイルや出典の日付と、サイトの年度が1年ずれる。午前・午後、三連問の共通症例、採点表を区別する。
## Sol 6.2 への依頼

この単位の 222 ID を [共通指示](workflow.md) に沿って処理し、`unit-02/draft.jsonl` に出す。
台本候補は原文を起点とし、原本の指示・条件・枝問・全肢まで照合する。PDF未保存の行は公式の掲載元を確認してから着手する。

## Astra 6.2 への依頼

`unit-02/draft.jsonl` と同じ入力を受け取り、全 222 ID を公式紙面と正答に照合して `unit-02/review.jsonl` に判定を書く。

## 必要な公式資料

| 役割 | 配信の出典URL | PDFブランチのパス | 状態 |
| --- | --- | --- | --- |
| 問題 | [出典](https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp170425-05a_01.pdf) | `kangoshi/2016/tp170425-05a_01.pdf` | 保存済み |
| 別冊 | [出典](https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp170425-05a_02.pdf) | `kangoshi/2016/tp170425-05a_02.pdf` | 保存済み |
| 問題 | [出典](https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp170425-05c_01.pdf) | `kangoshi/2016/tp170425-05c_01.pdf` | 保存済み |
| 正答 | [出典](https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp170425-05seitou.pdf) | `kangoshi/2016/tp170425-05seitou.pdf` | 保存済み |
| 問題 | [出典](https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp180511-05a_01.pdf) | `kangoshi/2017/tp180511-05a_01.pdf` | 保存済み |
| 別冊 | [出典](https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp180511-05a_02.pdf) | `kangoshi/2017/tp180511-05a_02.pdf` | 保存済み |
| 問題 | [出典](https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp180511-05c_01.pdf) | `kangoshi/2017/tp180511-05c_01.pdf` | 保存済み |
| 正答 | [出典](https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp180511-05seitou.pdf) | `kangoshi/2017/tp180511-05seitou.pdf` | 保存済み |
| 問題 | [出典](https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp190415-05a_01.pdf) | `kangoshi/2018/tp190415-05a_01.pdf` | 保存済み |
| 別冊 | [出典](https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp190415-05a_02.pdf) | `kangoshi/2018/tp190415-05a_02.pdf` | 保存済み |
| 問題 | [出典](https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp190415-05c_01.pdf) | `kangoshi/2018/tp190415-05c_01.pdf` | 保存済み |
| 正答 | [出典](https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp190415-05seitou.pdf) | `kangoshi/2018/tp190415-05seitou.pdf` | 保存済み |
| 問題 | [出典](https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp200414-05a_01.pdf) | `kangoshi/2019/tp200414-05a_01.pdf` | 保存済み |
| 別冊 | [出典](https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp200414-05a_02.pdf) | `kangoshi/2019/tp200414-05a_02.pdf` | 保存済み |
| 問題 | [出典](https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp200414-05c_01.pdf) | `kangoshi/2019/tp200414-05c_01.pdf` | 保存済み |
| 正答 | [出典](https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp200414-05seitou.pdf) | `kangoshi/2019/tp200414-05seitou.pdf` | 保存済み |
| 問題 | [出典](https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-05a_01.pdf) | `kangoshi/2020/tp210416-05a_01.pdf` | 保存済み |
| 別冊 | [出典](https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-05a_02.pdf) | `kangoshi/2020/tp210416-05a_02.pdf` | 保存済み |
| 問題 | [出典](https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-05c_01.pdf) | `kangoshi/2020/tp210416-05c_01.pdf` | 保存済み |
| 正答 | [出典](https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp210416-05seitou.pdf) | `kangoshi/2020/tp210416-05seitou.pdf` | 保存済み |
