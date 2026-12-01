# 聞き流し台本の査読

全15問を保留。指定順の照合は完了。

- origin/main の問題データと補正を照合した結果、指定IDの民法15問は公開用の data/questions に収録されていなかった。
- 対応するレコードは data/qualification-staging/yobi-tanto にのみあり、全件が publicAllowed: false。公式の問題・正答PDFの直接取得はHTTP 403だった。
- 問題IDごとの理由を manifest.json の held に記録した。収録できた問が0件のため、台本の検査対象は0件。
