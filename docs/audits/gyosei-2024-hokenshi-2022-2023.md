# 行政書士・保健師の公開範囲と収録状況

基準コミット `3f2446160` の各試験の公開用配列を、公式問題冊子と正答表に照らした。全280問のうち、問題文と正答がそろう274問はすべて収録済み。ほかに採点除外の1問が参考用に収録されている。

| 試験・年度 | 収録番号 | 収録数 | 公式の扱い |
| --- | --- | ---: | --- |
| 行政書士 2024年度 | 2〜57 | 56 | 問1・58〜60は問題文非公開 |
| 保健師 2022年度（第109回） | 午前1〜19・21〜55、午後1〜55 | 109 | 午前問20は採点除外 |
| 保健師 2023年度（第110回） | 午前・午後とも1〜55 | 110 | 午後問9は採点除外として収録済み |

## 行政書士試験研究センター

[過去の試験問題と正解](https://gyosei-shiken.or.jp/doc/exam/index.html)の令和6年度の注記と[問題冊子](https://gyosei-shiken.or.jp/pdf/r6_mondai.pdf)で非掲載の4問を確認した。[正解表](https://gyosei-shiken.or.jp/doc/exam/r6ans.html)にはこの4問の正解もあるが、問題文が公開されていないため補わない。

## 厚生労働省

- 第109回（[午前](https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp230524-03a_01.pdf)・[午後](https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp230524-03b_01.pdf)・[正答値表](https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp230524-03seitou.pdf)）の A020 は空欄。[午前問20の通知](https://www.mhlw.go.jp/general/sikaku/successlist/2023/siken03_04_05/dl/hokenshi_am20.pdf)により採点対象から除外された。原問は[参考資料](../question-sources/hokenshi/2022-annual-am-excluded.ts)に保存済み。
- 第110回（[午前](https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp240424-03a_01.pdf)・[午後](https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp240424-03b_01.pdf)・[正答値表](https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp240424-03seitou.pdf)）の PM9 は空欄。[午後問9の通知](https://www.mhlw.go.jp/general/sikaku/successlist/2024/siken03_04_05/dl/hokenshi_pm9.pdf)どおり、既存データは正答なしで `officialScoring.kind` が `excluded` になっている。
