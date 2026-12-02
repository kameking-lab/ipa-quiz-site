# fill04 補充結果

`origin/main` の問題データを、公式の問題冊子・正答表・採点除外通知と照合した。

| unit | 公式 | 照合後の収録 | 結果 |
| --- | ---: | ---: | --- |
| `iji-shuzen-2026a-gakka-full` | 47 | 47 | 問11〜45の択一35問と問46・47の記述2問を追加。問23の表は、各行を「使用箇所／使用材料」のテキストで収録。 [問題冊子](https://www.kanrikyo.or.jp/iji/iji_R08/2026mondai.pdf)・[正答表](https://www.kanrikyo.or.jp/iji/iji_R08/2026seikai.pdf) |
| `jobpass-2025e-gakka-full` | 35 | 30 | 問題5（1）〜（5）（データ上の問21〜25）は、全問が同じ新聞記事を参照する。公式冊子は著作権上の理由で記事原文を掲載できないと明記しているため、収録を見送った。 [問題冊子12ページ](https://bken.sgec.or.jp/img/jobpass-problem/r_07first-2.pdf#page=12)・[正答表](https://bken.sgec.or.jp/img/jobpass-problem/r_07first-ans.pdf) |
| `shika-ishi-2026a-mondai-b-full` | 90 | 87 | 問20・46・63は厚生労働省が採点対象から除外。公式正答欄は空欄。 [正答表](https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp260424-02seitou.pdf)・[問20の通知](https://www.mhlw.go.jp/general/sikaku/successlist/2026/siken02/dl/B20.pdf)・[問46の通知](https://www.mhlw.go.jp/general/sikaku/successlist/2026/siken02/dl/B46.pdf)・[問63の通知](https://www.mhlw.go.jp/general/sikaku/successlist/2026/siken02/dl/B63.pdf) |
| `shinryo-hoshasengishi-2026a-am-full` | 100 | 98 | 問15の公式正答は2。判定に必要なPET像と矢印は公式別冊で「省略」とされ、再描画に必要な原図を確認できなかった。問23は設問が不適切で正解を得られないため、厚生労働省が採点対象から除外。 [問15](https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp260424-06a_01.pdf#page=11)・[別冊No.6](https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp260424-06a_02.pdf#page=10)・[正答表](https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp260424-06seitou.pdf)・[問23の通知](https://www.mhlw.go.jp/general/sikaku/successlist/2026/siken06/dl/AM23.pdf) |
| `josanshi-2025a-all-full` | 110 | 109 | 午後31は選択肢の中から正解を得ることが困難なため、厚生労働省が採点対象から除外。 [正答表](https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp260424-04seitou.pdf)・[午後31の通知](https://www.mhlw.go.jp/general/sikaku/successlist/2026/siken03_04_05/dl/josanshi_pm31.pdf) |
| `sekou-1kenchiku-2026j-all-full` | 72 | 72 | 公式冊子のNo.1〜44（午前）とNo.45〜72（午後）が番号順にすべて収録済み。公式PDFのSHA-256も登録値と一致。 [問題冊子・正答表](https://www.fcip-shiken.jp/pdf/r08_1kg_mondai.pdf) |

マンション維持修繕技術者の既存の問1〜10は内容を保持し、第26回の全問を年度別ファイルに統合した。択一問題は公式の正答番号と表示上のア〜エを照合し、記述問題は正解例・字数制限・指定語句を確認した。公式PDFのハッシュと正答一覧は [出典監査記録](../../reports/iji-shuzen-source-audit.json) に追記した。 [過去問使用条件](https://www.kanrikyo.or.jp/kanri/pdf/kakomonshiyou.pdf)

## 検証

- `pnpm validate:questions --exam=iji-shuzen,jobpass,shika-ishi,shinryo-hoshasengishi,josanshi,sekou-1kenchiku` は4,392問を検証し、エラー0件。着手前と比較して警告の増減なし。
- マンション維持修繕技術者・歯科医師・診療放射線技師・助産師・1級建築施工管理の関連テストは6ファイル23件が通過。
- 6 unitの収録問番号を問題取得経路で照合し、マンション維持修繕技術者の全47問が演習可能であることを確認。
