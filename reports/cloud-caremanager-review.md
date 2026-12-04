# caremanager 第29回 追加レビュー
**総合判定：FAIL。問題文・選択肢の転記と複数選択の採点はPASSです。** 指定の問題PDFを画像で読み、全60問・300肢を照合しました。改行・組版上の空白を除き、文言や肢順の不一致は見当たりません。正答表から独立に読み取った60組は、問題データ・正答JSONの両方と一致しました。内訳は2肢選択15問、3肢選択45問です。([fukushi.metro.tokyo.lg.jp](https://www.fukushi.metro.tokyo.lg.jp/kourei/shikaku/r8_seitoukijyun))

**修正が必要な点**
- **問57・肢5：根拠を「設備基準」と誤記。** 外出機会で教養娯楽設備を代替できないという結論は正しいものの、根拠は厚生省令第39号の第3章「設備に関する基準」ではなく、第4章「運営に関する基準」第16条第1項です。`data/qualification-staging/caremanager/2026.json:2656` ([mhlw.go.jp](https://www.mhlw.go.jp/web/t_doc?dataId=82999406&dataType=0&pageNo=1&utm_source=openai))
- **問58・肢4：福祉用具の貸与と給付の区別が不明確。** 解説は「居宅介護の一環」とだけ説明しています。福祉用具貸与は居宅介護に含まれますが、生活保護法第15条の2第1項は第1号「居宅介護」と別に、第2号「福祉用具」を明記しています。この第2号が、設問の「含まれない」を否定する直接の根拠です。`data/qualification-staging/caremanager/2026.json:2701` ([mhlw.go.jp](https://www.mhlw.go.jp/web/t_doc?dataId=82048000&dataType=0&pageNo=1&utm_source=openai))
- **出典監査の取得日時が成立しません。** `data/qualification-staging/caremanager/source-audit.json:4` の共通の `retrievedAt` は2026年11月6日ですが、今回追加した正答PDFの作成日はメタデータ上で2026年11月17日です。PDFのSHA-256自体は2件とも一致しています。過年度の取得日時は残し、第29回分の取得日時を分けるのが妥当です。

**解説・テスト**
- 全300肢に解説があり、全文の重複は0件でした。一方、問44・肢4の「所定の計画作成責任者が作成する」は役職名の言い換えにとどまります。「事業所の看護師・介護福祉士等のうち1人以上を充てる」とすれば、医師に限定されない理由が伝わります。また、第27・28回で使っている設問別の `primarySources` が第29回では全件なく、法令解説の根拠を追いにくくなっています。`data/qualification-staging/caremanager/2026.json:2047` ([mhlw.go.jp](https://www.mhlw.go.jp/web/t_doc?dataId=82aa7858&dataType=0&pageNo=1&utm_source=openai))
- **既存テストの変更・弱体化はありません。** `__tests__/questions/caremanager-2026.test.ts:9` は新規追加で、実行結果は **2件ともPASS**。既存アダプター経由の問番号、分野別25・20・15問、正答の全肢一致、選択不足の不正解を検証しており、追加内容は妥当です。ただし、解説本文の正しさまでは検証しないため、上記の誤りはこのテストでは検出されません。

コード・データは変更していません。
## 再レビュー
**総合：FAIL（5点中4点解消）**

- **FAIL — `source-audit` 取得日時**：`data/qualification-staging/caremanager/source-audit.json:75` の `round29.retrievedAt` は、`data/qualification-staging/caremanager/README.md:15` によればPDFのハッシュ照合日。第29回の取得日時は記録されていません。取得日時が不明なら、その旨を明記し、照合日と分けてください。
- **PASS — 問57肢5**：基準第16条第1項の設備を備える義務と、第4項の外出機会を確保する努力義務を正しく区別しています。([laws.e-gov.go.jp](https://laws.e-gov.go.jp/law/411M50000100039?occasion_date=20250401&utm_source=openai))
- **PASS — 問58肢4**：生活保護法第15条の2第1項第2号の「福祉用具」と、同条第2項で居宅介護に含まれる「福祉用具貸与」を正しく区別しています。([mhlw.go.jp](https://www.mhlw.go.jp/web/t_doc?dataId=82048000&dataType=0&pageNo=1))
- **PASS — 問44肢4**：基準第3条の4第11項どおり、各事業所の看護師・介護福祉士等の従業者から1人以上を計画作成責任者に充てると説明しています。([mhlw.go.jp](https://www.mhlw.go.jp/web/t_doc?dataId=82aa7858&dataType=0&pageNo=1&utm_source=openai))
- **PASS — `primarySources`**：第29回の全60問に一次資料URLが設定され、空欄はありません。
## 最終対応
取得日時の指摘は、実取得日時が不明なため retrievedAt を null とし、照合日を sha256VerifiedAt に分離して対応。
