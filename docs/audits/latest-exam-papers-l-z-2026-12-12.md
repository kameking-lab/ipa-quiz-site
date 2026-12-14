# 収録済み試験 l〜z の最新回調査

調査日 2026年12月12日。対象は `data/questions/` にある該当172コード。収録欄は変更前の演習ローダーで利用できる最新年・回を示す。年はデータの登録値で、公式欄に年度と実施年の違いが分かる場合は両方を記載した。公式欄は確認した試験問題と正答の公開範囲を示し、問題未公表・例題・特定の級が確認できなかった場合はその旨を記した。「最新回は収録済み」は回単位の判定で、全問収録の意味ではない。

## 今回の収録と保留

- 食品衛生監視員の2025・2026年度基礎能力試験は各問11〜30、計40問を `release-papers.json` に収録した。2025年度は食品衛生監視員の公式掲載先と、労働基準監督官などの別URLの冊子が表紙から正答表まで全37ページ一致した既存の画像照合記録を確認した。収録する20問の問題文・全選択肢・正答番号を、その冊子の原本・正答記録と全問照合した。2026年度は両試験の公式掲載先が同じPDFで、原本・正答記録の照合値は `5d0c7d1ec20cb685b1ee7e96247ac506cbd823632fb247e2133d6d91376755ab`。両年とも正答表は37ページ。食品衛生監視員の2025年度PDFは、この作業環境では本文の直接取得まで確認できなかった。[食品衛生監視員の問題一覧](https://www.jinji.go.jp/saiyo/siken/mondairei/mondairei_22.html) [2025年度公式PDF](https://www.jinji.go.jp/content/000016392.pdf) [2026年度公式PDF](https://www.jinji.go.jp/content/000018495.pdf) [全37ページの照合記録](../plan10/d04-candidates.md#重複照合) [2025年度の原本・正答記録](../../data/questions/rodo-kijun-kantokukan/2025-sources.json) [2026年度の原本・正答記録](../../data/questions/rodo-kijun-kantokukan/2026-sources.json)
- 2025年度の9問と2026年度の7問に、図表・選択肢画像の切り出しを出典に明記した。2026年度問16は盤面を手ごとに再計算し、問17の選択肢イは最初の二つの円弧の半径がともに√5であることと図2の二つの頂点の高さが異なることから説明した。2025・2026年度の各問1〜10は引用本文の第三者権利の確認待ち。[人事院の利用条件](https://www.jinji.go.jp/shinsei/notice.html)
- 第一級陸上特殊無線技士の2026年10月期は、A版（09:30、JY80A・JZ80A）とB版（13:30、JY80B・JZ80B）で各36問の正答を公式表と照合した。A版の無線工学問12は、全体の利得16 dBに整合器の挿入損失1 dBを加える説明に修正した。B版36問の問題・選択肢と全肢解説を追加した。既存の2026年2月・6月は試験期別の保存版を参照している。10月期には同じ方式で参照できる保存版を確認できず、公式の差し替え式URLは実際の公開品質検査で `rolling-source` となった。全72問を `data/qualification-staging/land-special1/` に保持した。図不要の52問は問題・正答の固定出典が必要で、残る20問は下表の図版も必要となる。[日本無線協会の公開一覧・使用条件](https://www.nichimu.or.jp/kshiken/siken/index.html) [法規正答 JY80A・JY80B](https://www.nichimu.or.jp/vc-files/kshiken/pdf/siken/4/riku-toku-1-hoki-b-kaito.pdf) [無線工学正答 JZ80A・JZ80B](https://www.nichimu.or.jp/vc-files/kshiken/pdf/siken/4/riku-toku-1-kogaku-b-kaito.pdf) [固定出典の既存台帳](../question-sources/nichimu-fixed-papers.json)
- ほかの日本無線協会の10月期は60問が未収録。第一級海上特殊の法規12問は10月期の正答表と一致する下書きを保持している。同じ公式URLで2025年6月期の表も取得された。第一級海上特殊の無線工学12問とレーダー級24問は10月期の正答表を確認できなかった。国内電信級12問は10月期の掲載案内がある一方、確認できた正答表は2025年6月期だった。英語は同協会の条件により転用不可。[日本無線協会の公開一覧・使用条件](https://www.nichimu.or.jp/kshiken/siken/index.html)
- マンション管理士、マルチメディア検定後期、消費生活相談員の最新回とJAVADAの未収録回は、対象回の権利者許諾を確認できるまで追加を保留。[マンション管理センターの利用条件](https://www.mankan.or.jp/about/aboutsite.html) [CG-ARTSの利用条件](https://www.cgarts.or.jp/termsofuse/) [国民生活センターの利用条件](https://www.kokusen.go.jp/info/data/copyright.html) [JAVADAの利用条件](https://www.kentei.javada.or.jp/)

### 陸上特殊1級の図版待ち

| 無線工学 | A版で必要な図 | B版で必要な図 |
| --- | --- | --- |
| 問3 | 抵抗4本の接続を示す直流回路 | 抵抗4本の接続を示す直流回路 |
| 問4 | 各素子値を示す並列共振回路 | 各素子値を示す直列共振回路 |
| 問5 | 抵抗値と入出力を示すT形減衰器 | 抵抗値と入出力を示すT形減衰器 |
| 問6 | 空洞共振器を含む電子管の構造 | ら旋を含む電子管の構造 |
| 問7 | FETの図記号2点 | MOS FETの図記号2点 |
| 問11 | 位相同期ループ復調器の接続 | 位相同期ループ復調器の接続 |
| 問12 | 電力増幅器・整合器の構成と入出力 | 電力増幅器・整合器の構成と入出力 |
| 問20 | 受信アンテナ高と電界強度の関係 | 受信アンテナ高と電界強度の関係 |
| 問23 | FM送信機の占有周波数帯幅の測定系統 | FM送信機の占有周波数帯幅の測定系統 |
| 問24 | 送受信装置が離れている場合のビット誤り率測定系統 | 送受信装置が同じ場所にある場合のビット誤り率測定系統 |

## 検証結果

対象限定で既存スキーマ、演習ローダーと問題ページのURL解決、公開品質ルールを検証した。公開142問（食品衛生監視員70問、第一級陸上特殊無線技士の既存72問）は品質エラー0件。食品衛生監視員の追加40問は原本記録・正答が全問一致し、全200肢の解説と図版22点の参照を確認した。無線の候補84問は非公開設定で、演習ローダーに含まれない。陸上の10月期はA・B各36問を確認し、図不要52問の公開昇格を妨げる検査項目が固定出典のみであることを確認した。

指定の共有ロックを使って `pnpm validate:questions --exam=shokuhin-eisei-kanshiin,land-special1` と関連Vitestを再試行した。どちらもロック取得が時間切れになり、実行を開始できなかった。変更したTypeScript 2ファイルのESLintはエラー0件、資格カタログの既存警告4件だった。

## 試験別の調査一覧

| 試験 | 収録済みの最新年・回 | 公式で確認した最新公開 | 新規転載の条件 | 調査結果 |
| --- | --- | --- | --- | --- |
| `land-special1` 第一級陸上特殊無線技士試験 | 2026 2月・6月 | [2026年10月期・A/B版](https://www.nichimu.or.jp/kshiken/siken/index.html) | 日本語の公表過去問は条件付きで許諾不要 | A・B版計72問を非公開で照合済み。52問は固定出典待ち、20問は図版も必要 |
| `land-special2` 第二級陸上特殊無線技士試験 | 2022 2月 | [CBT例題（年度なし）。新たな本試験問題の公開なし](https://www.nichimu.or.jp/kshiken/siken/vcmsFolder_856/vcms_856.html) | 例題の転載範囲は未確認 | 例題は年度追加の対象外 |
| `land-special3` 第三級陸上特殊無線技士試験 | 2022 2月 | [CBT例題（年度なし）。新たな本試験問題の公開なし](https://www.nichimu.or.jp/kshiken/siken/vcmsFolder_856/vcms_856.html) | 例題の転載範囲は未確認 | 例題は年度追加の対象外 |
| `literas` Literas（リテラス）論理言語力検定 | 2025 公表資料 | [年度のない問題イメージ](https://literas.benesse.ne.jp/image.html) | 個別許諾の範囲確認 | 新しい年度の問題・正答は未確認 |
| `mankan` マンション管理士試験 | 2025 年次 | [2026年度](https://www.mankan.org/kakomondai.html) | 要許諾。2026年度分の許諾未確認 | 未収録50問 |
| `maritime-radar` レーダー級海上特殊無線技士試験 | 2026 2月・6月 | [2026年10月期](https://www.nichimu.or.jp/kshiken/siken/index.html) | 日本語の公表過去問は条件付きで許諾不要 | 未収録24問。10月期の正答表と固定出典の確認待ち |
| `maritime-special1` 第一級海上特殊無線技士試験 | 2026 2月・6月 | [2026年10月期](https://www.nichimu.or.jp/kshiken/siken/index.html) | 日本語の公表過去問は条件付きで許諾不要 | 未収録24問。法規12問は固定出典待ち、無線工学12問は10月期の正答表の確認待ち。英語は転用不可 |
| `maritime1` 第一級海上無線通信士試験 | 2026 3月・9月 | [2026年9月期](https://www.nichimu.or.jp/kshiken/siken/index.html) | 日本語の公表過去問は条件付きで許諾不要 | 最新回は収録済み |
| `maritime2` 第二級海上無線通信士試験 | 2026 3月・9月 | [2026年9月期](https://www.nichimu.or.jp/kshiken/siken/index.html) | 日本語の公表過去問は条件付きで許諾不要 | 最新回は収録済み |
| `maritime3` 第三級海上無線通信士試験 | 2026 3月・9月 | [2026年9月期](https://www.nichimu.or.jp/kshiken/siken/index.html) | 日本語の公表過去問は条件付きで許諾不要 | 最新回は収録済み |
| `maritime4` 第四級海上無線通信士試験 | 2026 2月・8月 | [2026年8月期](https://www.nichimu.or.jp/kshiken/siken/index.html) | 日本語の公表過去問は条件付きで許諾不要 | 最新回は収録済み |
| `mekki1` 技能検定 1級めっき（電気めっき作業）学科試験 | 2025 前期 | [2026年度前期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C8%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F&v3=B27&v4=%E3%82%81%E3%81%A3%E3%81%8D%EF%BC%88%E9%9B%BB%E6%B0%97%E3%82%81%E3%81%A3%E3%81%8D%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 追加対象。掲載許諾の確認待ち |
| `mekki2` 技能検定 2級めっき（電気めっき作業）学科試験 | 2025 前期 | [2026年度前期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C8%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F&v3=B27&v4=%E3%82%81%E3%81%A3%E3%81%8D%EF%BC%88%E9%9B%BB%E6%B0%97%E3%82%81%E3%81%A3%E3%81%8D%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 追加対象。掲載許諾の確認待ち |
| `mekki3` 技能検定 3級めっき（電気めっき作業）学科試験 | 2025 前期 | [2026年度前期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C8%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F&v3=D14&v4=%E3%82%81%E3%81%A3%E3%81%8D%EF%BC%88%E9%9B%BB%E6%B0%97%E3%82%81%E3%81%A3%E3%81%8D%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 追加対象。掲載許諾の確認待ち |
| `mental-health-management` メンタルヘルス・マネジメント検定試験 | 2023 秋期 | [2026年度第41回の模範解答。問題冊子は未確認](https://www.mental-health.ne.jp/data/) | 新規転載許諾は未確認 | 問題・正答の組を確認できず |
| `mokuzo-kenchikushi` 木造建築士試験（学科の試験） | 2026 年次 | [2026年学科](https://www.jaeic.or.jp/shiken/mk/mk-mondai.html) | 要許諾。既存データと新規転載の承認範囲は個別確認 | 最新回は収録済み |
| `multimedia-kentei-basic` マルチメディア検定 ベーシック | 2026 前期 | [2026年後期](https://www.cgarts.or.jp/static/past_download/past_download.html) | 要許諾。後期分への適用範囲は未確認 | 後期未収録 |
| `multimedia-kentei-expert` マルチメディア検定 エキスパート | 2026 前期 | [2026年後期](https://www.cgarts.or.jp/static/past_download/past_download.html) | 要許諾。後期分への適用範囲は未確認 | 後期未収録 |
| `naiso-carpet1` 技能検定 1級内装仕上げ施工（カーペット系床仕上げ工事作業）学科試験 | 2024 前期 | [2024年度前期](https://www.kentei.javada.or.jp/list01.html?v1=%E4%BB%A4%E5%92%8C6%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F) | 無許可の二次利用は禁止。追加分は許諾未確認 | 確認した最新回は収録済み |
| `naiso-carpet2` 技能検定 2級内装仕上げ施工（カーペット系床仕上げ工事作業）学科試験 | 2024 前期 | [2024年度前期](https://www.kentei.javada.or.jp/list01.html?v1=%E4%BB%A4%E5%92%8C6%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F) | 無許可の二次利用は禁止。追加分は許諾未確認 | 確認した最新回は収録済み |
| `naiso-kosei2` 技能検定 2級内装仕上げ施工（鋼製下地工事作業）学科試験 | 2025 前期 | [2026年度前期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C8%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F&v3=B69&v4=%E5%86%85%E8%A3%85%E4%BB%95%E4%B8%8A%E3%81%92%E6%96%BD%E5%B7%A5%EF%BC%88%E9%8B%BC%E8%A3%BD%E4%B8%8B%E5%9C%B0%E5%B7%A5%E4%BA%8B%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 追加対象。掲載許諾の確認待ち |
| `naiso-plastic1` 技能検定 1級内装仕上げ施工（プラスチック系床仕上げ工事作業）学科試験 | 2023 前期 | [2026年度前期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C8%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F&v3=B68&v4=%E5%86%85%E8%A3%85%E4%BB%95%E4%B8%8A%E3%81%92%E6%96%BD%E5%B7%A5%EF%BC%88%E3%83%97%E3%83%A9%E3%82%B9%E3%83%81%E3%83%83%E3%82%AF%E7%B3%BB%E5%BA%8A%E4%BB%95%E4%B8%8A%E3%81%92%E5%B7%A5%E4%BA%8B%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 追加対象。掲載許諾の確認待ち |
| `naiso-plastic2` 技能検定 2級内装仕上げ施工（プラスチック系床仕上げ工事作業）学科試験 | 2023 前期 | [2026年度前期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C8%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F&v3=B68&v4=%E5%86%85%E8%A3%85%E4%BB%95%E4%B8%8A%E3%81%92%E6%96%BD%E5%B7%A5%EF%BC%88%E3%83%97%E3%83%A9%E3%82%B9%E3%83%81%E3%83%83%E3%82%AF%E7%B3%BB%E5%BA%8A%E4%BB%95%E4%B8%8A%E3%81%92%E5%B7%A5%E4%BA%8B%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 追加対象。掲載許諾の確認待ち |
| `netsuzetsuen2` 技能検定 2級熱絶縁施工（保温保冷工事作業）学科試験 | 2025 前期 | [2026年度前期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C8%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F&v3=B72&v4=%E7%86%B1%E7%B5%B6%E7%B8%81%E6%96%BD%E5%B7%A5%EF%BC%88%E4%BF%9D%E6%B8%A9%E4%BF%9D%E5%86%B7%E5%B7%A5%E4%BA%8B%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 追加対象。掲載許諾の確認待ち |
| `nunohaku1` 技能検定 1級布はく縫製（ワイシャツ製造作業）学科試験 | 2025 前期 | [2025年度前期](https://www.kentei.javada.or.jp/list01.html?v1=%E4%BB%A4%E5%92%8C7%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F) | 無許可の二次利用は禁止。追加分は許諾未確認 | 確認した最新回は収録済み |
| `nw` ネットワークスペシャリスト | 2025 春期 | [2025年春期](https://www.ipa.go.jp/shiken/mondai-kaiotu/) | IPAの条件に従い許諾不要 | 最新回は収録済み |
| `nyukoku-keibikan` 入国警備官採用試験 | 2025 年次 | [2025年度の問題冊子。2026年度の正答掲載期間は終了](https://www.jinji.go.jp/saiyo/siken/mondairei/mondairei_27.html) | 出典・加工明記。第三者著作物は要確認 | 2026年度問題・正答の組を確認できず |
| `pan-seizo1` 技能検定 1級パン製造（パン製造作業）学科試験 | 2025 後期 | [2025年度後期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C7%E5%B9%B4%E5%BA%A6&v2=%E5%BE%8C%E6%9C%9F&v3=B37&v4=%E3%83%91%E3%83%B3%E8%A3%BD%E9%80%A0%EF%BC%88%E3%83%91%E3%83%B3%E8%A3%BD%E9%80%A0%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 確認した最新回は収録済み |
| `pan-seizo2` 技能検定 2級パン製造（パン製造作業）学科試験 | 2024 後期 | [2025年度後期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C7%E5%B9%B4%E5%BA%A6&v2=%E5%BE%8C%E6%9C%9F&v3=B37&v4=%E3%83%91%E3%83%B3%E8%A3%BD%E9%80%A0%EF%BC%88%E3%83%91%E3%83%B3%E8%A3%BD%E9%80%A0%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 追加対象。掲載許諾の確認待ち |
| `plant-haikan-seizu1` 技能検定 1級機械・プラント製図（プラント配管製図作業）学科試験 | 2024 後期 | [2024年度後期](https://www.kentei.javada.or.jp/list01.html?v1=%E4%BB%A4%E5%92%8C6%E5%B9%B4%E5%BA%A6&v2=%E5%BE%8C%E6%9C%9F) | 無許可の二次利用は禁止。追加分は許諾未確認 | 確認した最新回は収録済み |
| `plant-haikan-seizu2` 技能検定 2級機械・プラント製図（プラント配管製図作業）学科試験 | 2024 後期 | [2024年度後期](https://www.kentei.javada.or.jp/list01.html?v1=%E4%BB%A4%E5%92%8C6%E5%B9%B4%E5%BA%A6&v2=%E5%BE%8C%E6%9C%9F) | 無許可の二次利用は禁止。追加分は許諾未確認 | 確認した最新回は収録済み |
| `plant-haikan1` 技能検定 1級配管（プラント配管作業）学科試験 | 2025 後期 | [2025年度後期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C7%E5%B9%B4%E5%BA%A6&v2=%E5%BE%8C%E6%9C%9F&v3=B45&v4=%E9%85%8D%E7%AE%A1%EF%BC%88%E3%83%97%E3%83%A9%E3%83%B3%E3%83%88%E9%85%8D%E7%AE%A1%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 確認した最新回は収録済み |
| `plant-haikan2` 技能検定 2級配管（プラント配管作業）学科試験 | 2025 後期 | [2025年度後期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C7%E5%B9%B4%E5%BA%A6&v2=%E5%BE%8C%E6%9C%9F&v3=B45&v4=%E9%85%8D%E7%AE%A1%EF%BC%88%E3%83%97%E3%83%A9%E3%83%B3%E3%83%88%E9%85%8D%E7%AE%A1%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 確認した最新回は収録済み |
| `pm` プロジェクトマネージャ | 2025 秋期 | [2025年秋期](https://www.ipa.go.jp/shiken/mondai-kaiotu/) | IPAの条件に従い許諾不要 | 最新回は収録済み |
| `reform-mgr` マンションリフォームマネジャー | 2026 年次 | [第35回（2026年学科）](https://www.chord.or.jp/course/reform_manager/acquire/result/index_2.html) | [許諾・適用範囲は個別確認](https://www.chord.or.jp/) | 最新回は収録済み |
| `reito-seko1` 技能検定 1級冷凍空気調和機器施工（冷凍空気調和機器施工作業）学科試験 | 2025 後期 | [2025年度後期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C7%E5%B9%B4%E5%BA%A6&v2=%E5%BE%8C%E6%9C%9F&v3=B25&v4=%E5%86%B7%E5%87%8D%E7%A9%BA%E6%B0%97%E8%AA%BF%E5%92%8C%E6%A9%9F%E5%99%A8%E6%96%BD%E5%B7%A5%EF%BC%88%E5%86%B7%E5%87%8D%E7%A9%BA%E6%B0%97%E8%AA%BF%E5%92%8C%E6%A9%9F%E5%99%A8%E6%96%BD%E5%B7%A5%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 確認した最新回は収録済み |
| `reito-seko2` 技能検定 2級冷凍空気調和機器施工（冷凍空気調和機器施工作業）学科試験 | 2025 後期 | [2025年度後期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C7%E5%B9%B4%E5%BA%A6&v2=%E5%BE%8C%E6%9C%9F&v3=B25&v4=%E5%86%B7%E5%87%8D%E7%A9%BA%E6%B0%97%E8%AA%BF%E5%92%8C%E6%A9%9F%E5%99%A8%E6%96%BD%E5%B7%A5%EF%BC%88%E5%86%B7%E5%87%8D%E7%A9%BA%E6%B0%97%E8%AA%BF%E5%92%8C%E6%A9%9F%E5%99%A8%E6%96%BD%E5%B7%A5%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 確認した最新回は収録済み |
| `reito-seko3` 技能検定 3級冷凍空気調和機器施工（冷凍空気調和機器施工作業）学科試験 | 2025 後期 | [2025年度後期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C7%E5%B9%B4%E5%BA%A6&v2=%E5%BE%8C%E6%9C%9F&v3=D11&v4=%E5%86%B7%E5%87%8D%E7%A9%BA%E6%B0%97%E8%AA%BF%E5%92%8C%E6%A9%9F%E5%99%A8%E6%96%BD%E5%B7%A5%EF%BC%88%E5%86%B7%E5%87%8D%E7%A9%BA%E6%B0%97%E8%AA%BF%E5%92%8C%E6%A9%9F%E5%99%A8%E6%96%BD%E5%B7%A5%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 確認した最新回は収録済み |
| `restaurant-1` レストランサービス技能検定1級（学科） | 2026 年次 | [2026年度学科](https://hrs.or.jp/restaurant/certificate/index.html) | 新規転載の許諾・適用範囲は未確認 | 最新回は収録済み |
| `restaurant-2` レストランサービス技能検定2級（学科） | 2026 年次 | [2026年度学科](https://hrs.or.jp/restaurant/certificate/index.html) | 新規転載の許諾・適用範囲は未確認 | 最新回は収録済み |
| `restaurant-3` レストランサービス技能検定3級 | 2026 年次 | [2026年度学科](https://hrs.or.jp/restaurant/certificate/index.html) | 新規転載の許諾・適用範囲は未確認 | 最新回は収録済み |
| `rigaku-ryohoshi` 理学療法士国家試験 | 2026 年次 | [第61回（2026年実施）](https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/dl/tp260424-08a_01.pdf) | 出典・加工明記。第三者著作物は要確認 | 最新回は収録済み |
| `riku-tech1` 第一級陸上無線技術士試験 | 2026 1月・7月 | [2026年7月期](https://www.nichimu.or.jp/kshiken/siken/index.html) | 日本語の公表過去問は条件付きで許諾不要 | 最新回は収録済み |
| `riku-tech2` 第二級陸上無線技術士試験 | 2026 1月・7月 | [2026年7月期](https://www.nichimu.or.jp/kshiken/siken/index.html) | 日本語の公表過去問は条件付きで許諾不要 | 最新回は収録済み |
| `riku-toku-kokunai` 国内電信級陸上特殊無線技士試験 | 2026 2月・6月 | [2026年10月期](https://www.nichimu.or.jp/kshiken/siken/index.html) | 日本語の公表過去問は条件付きで許諾不要 | 未収録12問。同じURLで別の回次が返ったため、固定出典での照合待ち |
| `rinsho-kensagishi` 臨床検査技師国家試験 | 2026 年次 | [第72回（2026年実施）](https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/tp260424-07.html) | 出典・加工明記。第三者著作物は要確認 | 最新回は収録済み |
| `rinsho-kogishi` 臨床工学技士国家試験 | 2025 年次 | [第39回（2025年度・2026年実施）](https://www.jaame.or.jp/ce/past-test.html) | 掲載可否をオーナー確認とする台帳記載あり | 最新回は収録済み |
| `riyoshi` 理容師国家試験 | 2026 第1期・第2期 | [第54回（2026年実施）](https://www.rbc.or.jp/exam/past_question/) | 新規転載の許諾・適用範囲は未確認 | 最新回は収録済み |
| `rodo-kijun-kantokukan` 労働基準監督官採用試験（基礎能力） | 2026 年次 | [2026年度](https://www.jinji.go.jp/saiyo/siken/mondairei/mondairei_23.html) | 出典・加工明記。第三者著作物は要確認 | 最新回は収録済み |
| `sa` システムアーキテクト | 2025 春期 | [2025年春期](https://www.ipa.go.jp/shiken/mondai-kaiotu/) | IPAの条件に従い許諾不要 | 最新回は収録済み |
| `sagyo-ryohoshi` 作業療法士国家試験 | 2025 年次 | [第61回（2026年実施）](https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/tp260424-08_09.html) | 出典・加工明記。第三者著作物は要確認 | 最新回は収録済み |
| `saibansho-ippan-dai` 裁判所職員採用一般職試験（裁判所事務官・大卒程度区分） | 2026 年次 | [公式問題一覧は2025年度、2026年度正答は公開](https://www.courts.go.jp/saiyo/sikenjoho/siken/siken_mondai/index.html) | 要許諾の記録あり | 既存2026年度データあり。追加分の転載許諾・公開元は未確認 |
| `sakan1` 技能検定 1級左官（左官作業）学科試験 | 2024 前期 | [2026年度前期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C8%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F&v3=B58&v4=%E5%B7%A6%E5%AE%98%EF%BC%88%E5%B7%A6%E5%AE%98%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 追加対象。掲載許諾の確認待ち |
| `sakan2` 技能検定 2級左官（左官作業）学科試験 | 2025 前期 | [2026年度前期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C8%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F&v3=B58&v4=%E5%B7%A6%E5%AE%98%EF%BC%88%E5%B7%A6%E5%AE%98%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 追加対象。掲載許諾の確認待ち |
| `sakan3` 技能検定 3級左官（左官作業）学科試験 | 2025 前期 | [2026年度前期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C8%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F&v3=D21&v4=%E5%B7%A6%E5%AE%98%EF%BC%88%E5%B7%A6%E5%AE%98%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 追加対象。掲載許諾の確認待ち |
| `sakui-rotary1` さく井技能検定1級（ロータリー式さく井工事作業） | 2025 後期 | [2025年度後期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C7%E5%B9%B4%E5%BA%A6&v2=%E5%BE%8C%E6%9C%9F&v3=B02&v4=%E3%81%95%E3%81%8F%E4%BA%95%EF%BC%88%E3%83%AD%E3%83%BC%E3%82%BF%E3%83%AA%E3%83%BC%E5%BC%8F%E3%81%95%E3%81%8F%E4%BA%95%E5%B7%A5%E4%BA%8B%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 確認した最新回は収録済み |
| `sangyo-sharyo1` 技能検定 1級産業車両整備（産業車両整備作業）学科試験 | 2025 前期 | [2026年度前期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C8%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F&v3=B38&v4=%E7%94%A3%E6%A5%AD%E8%BB%8A%E4%B8%A1%E6%95%B4%E5%82%99%EF%BC%88%E7%94%A3%E6%A5%AD%E8%BB%8A%E4%B8%A1%E6%95%B4%E5%82%99%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 追加対象。掲載許諾の確認待ち |
| `sasshi1` 技能検定 1級サッシ施工（ビル用サッシ施工作業）学科試験 | 2025 前期 | [2026年度前期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C8%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F&v3=B74&v4=%E3%82%B5%E3%83%83%E3%82%B7%E6%96%BD%E5%B7%A5%EF%BC%88%E3%83%93%E3%83%AB%E7%94%A8%E3%82%B5%E3%83%83%E3%82%B7%E6%96%BD%E5%B7%A5%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 追加対象。掲載許諾の確認待ち |
| `sasshi2` 技能検定 2級サッシ施工（ビル用サッシ施工作業）学科試験 | 2025 前期 | [2026年度前期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C8%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F&v3=B74&v4=%E3%82%B5%E3%83%83%E3%82%B7%E6%96%BD%E5%B7%A5%EF%BC%88%E3%83%93%E3%83%AB%E7%94%A8%E3%82%B5%E3%83%83%E3%82%B7%E6%96%BD%E5%B7%A5%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 追加対象。掲載許諾の確認待ち |
| `sc` 情報処理安全確保支援士 | 2025 秋期・春期 | [2025年秋期（同年春期も公開）](https://www.ipa.go.jp/shiken/mondai-kaiotu/) | IPAの条件に従い許諾不要 | 最新回は収録済み |
| `seishin` 精神保健福祉士国家試験 | 2025 年次 | [第28回（2025年度・2026年実施）](https://www.sssc.or.jp/seishin/past_exam/index.html) | 出典明示などセンターの条件あり | 最新回は収録済み |
| `sekizai1` 技能検定 1級石材施工（石張り作業）学科試験 | 2025 前期 | [2026年度前期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C8%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F&v3=B54&v4=%E7%9F%B3%E6%9D%90%E6%96%BD%E5%B7%A5%EF%BC%88%E7%9F%B3%E5%BC%B5%E3%82%8A%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 追加対象。掲載許諾の確認待ち |
| `sekou-1kenchiku` 1級建築施工管理技術検定 | 2026 7月 | [2026年度第一次。第二次の記述式は正答未公表](https://www.fcip-shiken.jp/about/kako.html) | 要許諾の台帳記載あり | 既存対象の第一次は収録済み |
| `sekou-kenchiku2` 2級建築施工管理技術検定（第一次検定） | 2026 前期・後期 | [2026年度後期第一次。第二次も公表](https://www.fcip-shiken.jp/about/kako.html) | 要許諾の台帳記載あり | 既存対象の第一次は前期・後期収録済み |
| `sequence1` 技能検定 1級シーケンス制御（シーケンス制御作業）学科試験 | 2025 後期 | [2025年度後期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C7%E5%B9%B4%E5%BA%A6&v2=%E5%BE%8C%E6%9C%9F&v3=B11&v4=%E3%82%B7%E3%83%BC%E3%82%B1%E3%83%B3%E3%82%B9%E5%88%B6%E5%BE%A1%EF%BC%88%E3%82%B7%E3%83%BC%E3%82%B1%E3%83%B3%E3%82%B9%E5%88%B6%E5%BE%A1%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 確認した最新回は収録済み |
| `sequence2` 技能検定 2級シーケンス制御（シーケンス制御作業）学科試験 | 2025 後期 | [2025年度後期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C7%E5%B9%B4%E5%BA%A6&v2=%E5%BE%8C%E6%9C%9F&v3=B11&v4=%E3%82%B7%E3%83%BC%E3%82%B1%E3%83%B3%E3%82%B9%E5%88%B6%E5%BE%A1%EF%BC%88%E3%82%B7%E3%83%BC%E3%82%B1%E3%83%B3%E3%82%B9%E5%88%B6%E5%BE%A1%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 確認した最新回は収録済み |
| `sequence3` 技能検定 3級シーケンス制御（シーケンス制御作業）学科試験 | 2025 前期 | [2026年度前期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C8%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F&v3=D18&v4=%E3%82%B7%E3%83%BC%E3%82%B1%E3%83%B3%E3%82%B9%E5%88%B6%E5%BE%A1%EF%BC%88%E3%82%B7%E3%83%BC%E3%82%B1%E3%83%B3%E3%82%B9%E5%88%B6%E5%BE%A1%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 追加対象。掲載許諾の確認待ち |
| `service2` サービス接遇検定2級 | 2026 公表資料 | [年度のない例題](https://jitsumu-ginou-kentei.jp/SV/example) | 個別許諾の範囲確認 | 新しい年度の問題・正答は未確認 |
| `sessaku-kensaku1` 技能検定 1級切削工具研削（工作機械用切削工具研削作業）学科試験 | 2025 前期 | [新しい級別問題・正答は未確認](https://www.kentei.javada.or.jp/) | 無許可の二次利用は禁止。追加分は許諾未確認 | 級別公開の確認待ち |
| `sg` 情報セキュリティマネジメント | 2026 CBT公開分 | [2026年度CBT公開問題](https://www.ipa.go.jp/shiken/mondai-kaiotu/sg_fe/koukai/2026r08.html) | IPAの条件に従い許諾不要 | 最新回は収録済み |
| `shakai` 社会福祉士国家試験 | 2025 年次 | [第38回（2025年度・2026年実施）](https://www.sssc.or.jp/shakai/past_exam/index.html) | 出典明示などセンターの条件あり | 最新回は収録済み |
| `sharoushi` 社会保険労務士試験 | 2026 年次 | [第58回（2026年度）](https://www.sharosi-siken.or.jp/results/) | 新規転載の許諾・適用範囲は未確認 | 最新回は収録済み |
| `shashin1` 技能検定 1級写真（肖像写真デジタル作業）学科試験 | 2025 前期 | [2025年度前期](https://www.kentei.javada.or.jp/list01.html?v1=%E4%BB%A4%E5%92%8C7%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F) | 無許可の二次利用は禁止。追加分は許諾未確認 | 確認した最新回は収録済み |
| `shashin2` 技能検定 2級写真（肖像写真デジタル作業）学科試験 | 2025 前期 | [2025年度前期](https://www.kentei.javada.or.jp/list01.html?v1=%E4%BB%A4%E5%92%8C7%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F) | 無許可の二次利用は禁止。追加分は許諾未確認 | 確認した最新回は収録済み |
| `shashin3` 技能検定 3級写真（肖像写真デジタル作業）学科試験 | 2025 後期 | [2025年度後期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C7%E5%B9%B4%E5%BA%A6&v2=%E5%BE%8C%E6%9C%9F&v3=D28&v4=%E5%86%99%E7%9C%9F%EF%BC%88%E8%82%96%E5%83%8F%E5%86%99%E7%9C%9F%E3%83%87%E3%82%B8%E3%82%BF%E3%83%AB%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 確認した最新回は収録済み |
| `shashutsu1` 技能検定 1級プラスチック成形（射出成形作業）学科試験 | 2025 前期 | [2026年度前期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C8%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F&v3=B50&v4=%E3%83%97%E3%83%A9%E3%82%B9%E3%83%81%E3%83%83%E3%82%AF%E6%88%90%E5%BD%A2%EF%BC%88%E5%B0%84%E5%87%BA%E6%88%90%E5%BD%A2%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 追加対象。掲載許諾の確認待ち |
| `shashutsu2` 技能検定 2級プラスチック成形（射出成形作業）学科試験 | 2025 前期 | [2026年度前期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C8%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F&v3=B50&v4=%E3%83%97%E3%83%A9%E3%82%B9%E3%83%81%E3%83%83%E3%82%AF%E6%88%90%E5%BD%A2%EF%BC%88%E5%B0%84%E5%87%BA%E6%88%90%E5%BD%A2%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 追加対象。掲載許諾の確認待ち |
| `shashutsu3` 技能検定 3級プラスチック成形（射出成形作業）学科試験 | 2025 後期 | [2025年度後期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C7%E5%B9%B4%E5%BA%A6&v2=%E5%BE%8C%E6%9C%9F&v3=D14&v4=%E3%83%97%E3%83%A9%E3%82%B9%E3%83%81%E3%83%83%E3%82%AF%E6%88%90%E5%BD%A2%EF%BC%88%E5%B0%84%E5%87%BA%E6%88%90%E5%BD%A2%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 確認した最新回は収録済み |
| `shiho-tanto` 司法試験 短答式（憲法・民法・刑法） | 2026 年次 | [2026年短答式](https://www.moj.go.jp/jinji/shihoushiken/jinji08_00295.html) | 出典・加工明記。第三者著作物は要確認 | 最新回は収録済み |
| `shihoshoshi` 司法書士試験（午前・午後の多肢択一式） | 2026 年次 | [2026年度筆記](https://www.moj.go.jp/MINJI/minji05_00755.html) | 出典・加工明記。第三者著作物は要確認 | 最新回は収録済み |
| `shika-ishi` 歯科医師国家試験 | 2026 年次 | [第119回（2026年実施）](https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/tp260424-02.html) | 出典・加工明記。第三者著作物は要確認 | 最新回は収録済み |
| `shino-kunrenshi` 視能訓練士国家試験 | 2025 年次 | [第56回（2026年実施）](https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/tp260424-10.html) | 出典・加工明記。第三者著作物は要確認 | 最新回は収録済み |
| `shinrishi` 公認心理師試験 | 2026 年次 | [第9回（2026年実施）](https://www.jccpp.or.jp/shiken/shikenjoho/) | [許諾・適用範囲は個別確認](https://www.jccpp.or.jp/policy.html) | 最新回は収録済み |
| `shinryo-hoshasengishi` 診療放射線技師国家試験 | 2026 年次 | [第78回（2026年実施）](https://www.mhlw.go.jp/seisakunitsuite/bunya/kenkou_iryou/iryou/topics/tp260424-06.html) | 出典・加工明記。第三者著作物は要確認 | 最新回は収録済み |
| `shobo-setsubishi-kou1` 消防設備士 甲種第1類 | 2026 公表資料 | [公表例題（実施年度なし）](https://www.shoubo-shiken.or.jp/shoubou/exercise.html) | 既存権利記録を参照。新規の転載は個別確認 | 実施回単位の新しい問題・正答は未確認 |
| `shobo-setsubishi-kou2` 消防設備士 甲種第2類 | 2026 公表資料 | [公表例題（実施年度なし）](https://www.shoubo-shiken.or.jp/shoubou/exercise.html) | 既存権利記録を参照。新規の転載は個別確認 | 実施回単位の新しい問題・正答は未確認 |
| `shobo-setsubishi-kou3` 消防設備士 甲種第3類 | 2026 公表資料 | [公表例題（実施年度なし）](https://www.shoubo-shiken.or.jp/shoubou/exercise.html) | 既存権利記録を参照。新規の転載は個別確認 | 実施回単位の新しい問題・正答は未確認 |
| `shobo-setsubishi-kou4` 消防設備士 甲種第4類 | 2026 公表資料 | [公表例題（実施年度なし）](https://www.shoubo-shiken.or.jp/shoubou/exercise.html) | 既存権利記録を参照。新規の転載は個別確認 | 実施回単位の新しい問題・正答は未確認 |
| `shobo-setsubishi-kou5` 消防設備士 甲種第5類 | 2026 公表資料 | [公表例題（実施年度なし）](https://www.shoubo-shiken.or.jp/shoubou/exercise.html) | 既存権利記録を参照。新規の転載は個別確認 | 実施回単位の新しい問題・正答は未確認 |
| `shobo-setsubishi-otsu4` 消防設備士 乙種第4類 | 2026 公表資料 | [公表例題（実施年度なし）](https://www.shoubo-shiken.or.jp/shoubou/exercise.html) | 既存権利記録を参照。新規の転載は個別確認 | 実施回単位の新しい問題・正答は未確認 |
| `shobo-setsubishi-otsu6` 消防設備士 乙種第6類 | 2026 公表資料 | [公表例題（実施年度なし）](https://www.shoubo-shiken.or.jp/shoubou/exercise.html) | 既存権利記録を参照。新規の転載は個別確認 | 実施回単位の新しい問題・正答は未確認 |
| `shobo-setsubishi-otsu7` 消防設備士 乙種第7類 | 2026 公表資料 | [公表例題（実施年度なし）](https://www.shoubo-shiken.or.jp/shoubou/exercise.html) | 既存権利記録を参照。新規の転載は個別確認 | 実施回単位の新しい問題・正答は未確認 |
| `shohi-sodan` 消費生活相談員 | 2025 年次 | [2026年度第1次](https://www.kokusen.go.jp/shikaku/shikaku.html) | 試験PDFのオープンデータ指定または転載許諾は未確認 | 2026年度未収録 |
| `shohin-soshoku1` 技能検定 1級商品装飾展示（商品装飾展示作業）学科試験 | 2025 前期 | [2025年度前期](https://www.kentei.javada.or.jp/list01.html?v1=%E4%BB%A4%E5%92%8C7%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F) | 無許可の二次利用は禁止。追加分は許諾未確認 | 確認した最新回は収録済み |
| `shohin-soshoku3` 技能検定 3級商品装飾展示（商品装飾展示作業）学科試験 | 2025 前期 | [2026年度前期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C8%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F&v3=D26&v4=%E5%95%86%E5%93%81%E8%A3%85%E9%A3%BE%E5%B1%95%E7%A4%BA%EF%BC%88%E5%95%86%E5%93%81%E8%A3%85%E9%A3%BE%E5%B1%95%E7%A4%BA%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 追加対象。掲載許諾の確認待ち |
| `shokuhin-eisei-kanshiin` 食品衛生監視員採用試験 | 2024 年次 | [2026年度（2025年度も公開）](https://www.jinji.go.jp/saiyo/siken/mondairei/mondairei_22.html) | 出典・加工明記。第三者著作物は要確認 | 2025・2026年度を各20問追加。各年度の問1〜10は第三者権利の確認待ち |
| `shuwa` 手話通訳士（学科試験） | 2026 年次 | [第37回（2026年度）](https://www.jyoubun-center.or.jp/slit/exam/past-exam/) | 二次使用の手続と引用部分の個別処理が必要 | 最新回は収録済み |
| `shuzo1` 技能検定 1級酒造（清酒製造作業）学科試験 | 2025 前期 | [2026年度前期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C8%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F&v3=B56&v4=%E9%85%92%E9%80%A0%EF%BC%88%E6%B8%85%E9%85%92%E8%A3%BD%E9%80%A0%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 追加対象。掲載許諾の確認待ち |
| `sm` ITサービスマネージャ | 2025 春期 | [2025年春期](https://www.ipa.go.jp/shiken/mondai-kaiotu/) | IPAの条件に従い許諾不要 | 最新回は収録済み |
| `sogo-ryoko` 総合旅行業務取扱管理者試験 | 2026 年次 | [2026年度](https://www.jata-net.or.jp/seminar/page-41637/exam_xaminationquestion/) | 新規転載の許諾・適用範囲は未確認 | 最新回は収録済み |
| `sokuryoshi` 測量士 | 2026 年次 | [2026年](https://www.gsi.go.jp/LAW/SHIKEN/past.html) | 出典・加工明記。測量成果は別途条件あり | 最新回を収録済み。測量成果等による既存保留あり |
| `sokuryoshiho` 測量士補 | 2026 年次 | [2026年](https://www.gsi.go.jp/LAW/SHIKEN/past.html) | 出典・加工明記。測量成果は別途条件あり | 最新回を収録済み。測量成果等による既存保留あり |
| `soukan` 技術士第二次試験 総合技術監理部門（必須科目Ⅰ－1 択一式） | 2026 年次 | [2026年度択一式](https://www.engineer.or.jp/c_categories/index02022241.html) | 新規転載の許諾・適用範囲は未確認 | 最新回は収録済み |
| `st` ITストラテジスト | 2025 春期 | [2025年春期](https://www.ipa.go.jp/shiken/mondai-kaiotu/) | IPAの条件に従い許諾不要 | 最新回は収録済み |
| `suken` 実用数学技能検定 | 2024 公表資料 | [級別公開サンプル。新しい年度は未確認](https://www.su-gaku.net/suken/support/past_questions/) | 無断掲載禁止。新規転載は要許諾 | 新しい実施回の問題・正答は未確認 |
| `suken-11` 実用数学技能検定 算数検定11級 | 2020 公表資料 | [級別公開サンプル。新しい年度は未確認](https://www.su-gaku.net/suken/support/past_questions/) | 無断掲載禁止。新規転載は要許諾 | 新しい実施回の問題・正答は未確認 |
| `suken-jun1` 実用数学技能検定 数学検定準1級 | 2024 公表資料 | [級別公開サンプル。新しい年度は未確認](https://www.su-gaku.net/suken/support/past_questions/) | 無断掲載禁止。新規転載は要許諾 | 新しい実施回の問題・正答は未確認 |
| `tairu2` 技能検定 2級タイル張り（タイル張り作業）学科試験 | 2025 前期 | [2026年度前期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C8%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F&v3=B61&v4=%E3%82%BF%E3%82%A4%E3%83%AB%E5%BC%B5%E3%82%8A%EF%BC%88%E3%82%BF%E3%82%A4%E3%83%AB%E5%BC%B5%E3%82%8A%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 追加対象。掲載許諾の確認待ち |
| `takken` 宅地建物取引士資格試験 | 2026 10月 | [2026年度10月](https://www.retio.or.jp/exam/past_ques_ans/other/) | 要許諾の台帳記載あり | 50問収録済み。追加対象なし |
| `tatami1` 技能検定 1級畳製作（畳製作作業）学科試験 | 2025 前期 | [2026年度前期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C8%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F&v3=B62&v4=%E7%95%B3%E8%A3%BD%E4%BD%9C%EF%BC%88%E7%95%B3%E8%A3%BD%E4%BD%9C%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 追加対象。掲載許諾の確認待ち |
| `tategu1` 技能検定 1級建具製作（木製建具手加工作業）学科試験 | 2025 前期 | [2026年度前期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C8%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F&v3=B47&v4=%E5%BB%BA%E5%85%B7%E8%A3%BD%E4%BD%9C%EF%BC%88%E6%9C%A8%E8%A3%BD%E5%BB%BA%E5%85%B7%E6%89%8B%E5%8A%A0%E5%B7%A5%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 追加対象。掲載許諾の確認待ち |
| `technical-illustration-cad1` 技能検定 1級テクニカルイラストレーション（テクニカルイラストレーションCAD作業）学科試験 | 2025 後期 | [2025年度後期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C7%E5%B9%B4%E5%BA%A6&v2=%E5%BE%8C%E6%9C%9F&v3=B58&v4=%E3%83%86%E3%82%AF%E3%83%8B%E3%82%AB%E3%83%AB%E3%82%A4%E3%83%A9%E3%82%B9%E3%83%88%E3%83%AC%E3%83%BC%E3%82%B7%E3%83%A7%E3%83%B3%EF%BC%88%E3%83%86%E3%82%AF%E3%83%8B%E3%82%AB%E3%83%AB%E3%82%A4%E3%83%A9%E3%82%B9%E3%83%88%E3%83%AC%E3%83%BC%E3%82%B7%E3%83%A7%E3%83%B3%EF%BC%A3%EF%BC%A1%EF%BC%A4%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 確認した最新回は収録済み |
| `tekkin-zumen1` 技能検定 1級鉄筋施工（鉄筋施工図作成作業）学科試験 | 2024 後期 | [2025年度後期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C7%E5%B9%B4%E5%BA%A6&v2=%E5%BE%8C%E6%9C%9F&v3=B48&v4=%E9%89%84%E7%AD%8B%E6%96%BD%E5%B7%A5%EF%BC%88%E9%89%84%E7%AD%8B%E6%96%BD%E5%B7%A5%E5%9B%B3%E4%BD%9C%E6%88%90%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 追加対象。掲載許諾の確認待ち |
| `tekkin-zumen2` 技能検定 2級鉄筋施工（鉄筋施工図作成作業）学科試験 | 2024 後期 | [2025年度後期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C7%E5%B9%B4%E5%BA%A6&v2=%E5%BE%8C%E6%9C%9F&v3=B48&v4=%E9%89%84%E7%AD%8B%E6%96%BD%E5%B7%A5%EF%BC%88%E9%89%84%E7%AD%8B%E6%96%BD%E5%B7%A5%E5%9B%B3%E4%BD%9C%E6%88%90%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 追加対象。掲載許諾の確認待ち |
| `tekkin-zumen3` 技能検定 3級鉄筋施工（鉄筋施工図作成作業）学科試験 | 2024 後期 | [2025年度後期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C7%E5%B9%B4%E5%BA%A6&v2=%E5%BE%8C%E6%9C%9F&v3=D19&v4=%E9%89%84%E7%AD%8B%E6%96%BD%E5%B7%A5%EF%BC%88%E9%89%84%E7%AD%8B%E6%96%BD%E5%B7%A5%E5%9B%B3%E4%BD%9C%E6%88%90%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 追加対象。掲載許諾の確認待ち |
| `tekkin2` 技能検定 2級鉄筋施工（鉄筋組立て作業）学科試験 | 2025 後期 | [2025年度後期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C7%E5%B9%B4%E5%BA%A6&v2=%E5%BE%8C%E6%9C%9F&v3=B49&v4=%E9%89%84%E7%AD%8B%E6%96%BD%E5%B7%A5%EF%BC%88%E9%89%84%E7%AD%8B%E7%B5%84%E7%AB%8B%E3%81%A6%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 確認した最新回は収録済み |
| `tekkin3` 技能検定 3級鉄筋施工（鉄筋組立て作業）学科試験 | 2025 後期 | [2025年度後期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C7%E5%B9%B4%E5%BA%A6&v2=%E5%BE%8C%E6%9C%9F&v3=D20&v4=%E9%89%84%E7%AD%8B%E6%96%BD%E5%B7%A5%EF%BC%88%E9%89%84%E7%AD%8B%E7%B5%84%E7%AB%8B%E3%81%A6%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 確認した最新回は収録済み |
| `tekko1` 技能検定 1級鉄工（製缶作業）学科試験 | 2025 前期 | [2026年度前期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C8%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F&v3=B21&v4=%E9%89%84%E5%B7%A5%EF%BC%88%E8%A3%BD%E7%BC%B6%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 追加対象。掲載許諾の確認待ち |
| `tekko2` 技能検定 2級鉄工（製缶作業）学科試験 | 2025 前期 | [2026年度前期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C8%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F&v3=B21&v4=%E9%89%84%E5%B7%A5%EF%BC%88%E8%A3%BD%E7%BC%B6%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 追加対象。掲載許諾の確認待ち |
| `telecom-chief-denso` 電気通信主任技術者（伝送交換設備及び設備管理） | 2026 第1回 | [2026年度第1回](https://www.dekyo.or.jp/shiken/chief/exam) | 新規転載の許諾・適用範囲は未確認 | 最新回は収録済み |
| `tetsudo-sharyo1` 技能検定 1級鉄道車両製造・整備（機器ぎ装作業）学科試験 | 2025 前期 | [2025年度前期](https://www.kentei.javada.or.jp/list01.html?v1=%E4%BB%A4%E5%92%8C7%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F) | 無許可の二次利用は禁止。追加分は許諾未確認 | 確認した最新回は収録済み |
| `tetsudo-sharyo2` 技能検定 2級鉄道車両製造・整備（機器ぎ装作業）学科試験 | 2025 前期 | [2025年度前期](https://www.kentei.javada.or.jp/list01.html?v1=%E4%BB%A4%E5%92%8C7%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F) | 無許可の二次利用は禁止。追加分は許諾未確認 | 確認した最新回は収録済み |
| `tobi1` 技能検定 1級とび（とび作業）学科試験 | 2025 前期 | [2026年度前期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C8%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F&v3=B57&v4=%E3%81%A8%E3%81%B3%EF%BC%88%E3%81%A8%E3%81%B3%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 追加対象。掲載許諾の確認待ち |
| `tobi2` 技能検定 2級とび（とび作業）学科試験 | 2024 前期 | [2026年度前期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C8%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F&v3=B57&v4=%E3%81%A8%E3%81%B3%EF%BC%88%E3%81%A8%E3%81%B3%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 追加対象。掲載許諾の確認待ち |
| `tobi3` 技能検定 3級とび（とび作業）学科試験 | 2025 前期 | [2026年度前期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C8%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F&v3=D20&v4=%E3%81%A8%E3%81%B3%EF%BC%88%E3%81%A8%E3%81%B3%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 追加対象。掲載許諾の確認待ち |
| `tohan` 登録販売者試験 | 2026 年次・関西 | [2026年度（東京都・関西広域連合）](https://www.hokeniryo.metro.tokyo.lg.jp/anzen/iyaku/tourokushiken/R8shiken) | 自治体別。出典・加工明記と第三者権利の確認 | 最新回は収録済み |
| `tohan-chugoku-shikoku` 登録販売者試験（中国・四国） | 2026 年次 | [2026年度](https://www.pref.hiroshima.lg.jp/site/tourokuhannbaisya/iyakuhintourokuhanbaisya.html) | 自治体別。出典・加工明記と第三者権利の確認 | 最新回は収録済み |
| `tohan-hokkaido-tohoku` 登録販売者試験（北海道・東北） | 2026 年次 | [2026年度](https://www.pref.hokkaido.lg.jp/hf/iyk/iry/yakuji/tourokuhannbaishashikenmondai.html) | 自治体別。出典・加工明記と第三者権利の確認 | 最新回は収録済み |
| `tohan-kitakanto-koshinetsu` 登録販売者試験（北関東・甲信越） | 2026 年次 | [2026年度](https://www.pref.gunma.jp/page/3061.html) | 自治体別。出典・加工明記と第三者権利の確認 | 最新回は収録済み |
| `tohan-kyushu-okinawa` 登録販売者試験（九州・沖縄） | 2025 年次 | [2025年度。福岡県の2026年度試験は12月20日予定](https://www.pref.fukuoka.lg.jp/contents/r08tourokuhanbaisyashiken.html) | 自治体別。出典・加工明記と第三者権利の確認 | 福岡県2026年度の問題・正答公表待ち |
| `tohan-tokai-hokuriku` 登録販売者試験（東海・北陸） | 2026 年次 | [2026年度](https://www.pref.aichi.jp/soshiki/iyaku/0000061464.html) | 自治体別。出典・加工明記と第三者権利の確認 | 最新回は収録済み |
| `topik1` 韓国語能力試験 TOPIK I | 2025 年次 | [2026年の公式公開回は未確認](https://www.topik.go.kr/index.html) | 個別許諾の範囲確認 | 新しい実施回の問題・正答は未確認 |
| `toso1` 技能検定 1級塗装（建築塗装作業）学科試験 | 2025 前期 | [2026年度前期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C8%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F&v3=B78&v4=%E5%A1%97%E8%A3%85%EF%BC%88%E5%BB%BA%E7%AF%89%E5%A1%97%E8%A3%85%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 追加対象。掲載許諾の確認待ち |
| `toso2` 技能検定 2級塗装（建築塗装作業）学科試験 | 2025 前期 | [2026年度前期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C8%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F&v3=B78&v4=%E5%A1%97%E8%A3%85%EF%BC%88%E5%BB%BA%E7%AF%89%E5%A1%97%E8%A3%85%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 追加対象。掲載許諾の確認待ち |
| `toukei1` 統計検定1級 | 2025 年次 | [問題は2025年。2026年11月分は略解のみ](https://www.toukei-kentei.jp/info/past/pbt2026) | 過去問題利用の条件・対象範囲を確認 | 2026年問題は12月下旬の公表予定 |
| `tsukanshi` 通関士試験 | 2026 年次 | [第60回（2026年）](https://www.customs.go.jp/tsukanshi/) | 出典・加工明記。第三者著作物は要確認 | 最新回は収録済み |
| `tsushin1` 1級電気通信工事施工管理技術検定 | 2026 9月 | [2026年度第一次。第二次も公表](https://www.jctc.jp/mondai/) | 第一次は運営者確認の既存記録あり。第二次は範囲確認 | 既存対象の第一次を収録済み |
| `tsushin2` 2級電気通信工事施工管理技術検定 | 2026 前期・後期 | [2026年度後期第一次。第二次も公表](https://www.jctc.jp/mondai/) | 既存回は台帳参照。追加の範囲は個別確認 | 既存対象の第一次は前期・後期収録済み |
| `unko-kanrisha-kamotsu` 運行管理者（貨物） | 2025 CBT公開分 | [2025年度CBT出題例（2026年11月26日公表）](https://www.unkan.or.jp/past.html) | 公表問題・正答は許諾不要。改変は禁止 | 最新回は収録済み |
| `unko-kanrisha-ryokaku` 運行管理者（旅客） | 2025 CBT公開分 | [2025年度CBT出題例（2026年11月26日公表）](https://www.unkan.or.jp/past.html) | 公表問題・正答は許諾不要。改変は禁止 | 最新回は収録済み |
| `webdesign-3` ウェブデザイン技能検定3級（学科） | 2026 第1回・第2回 | [2026年度第2回](https://www.webdesign.gr.jp/measures/publication/) | 新規転載の許諾・適用範囲は未確認 | 最新回は収録済み |
| `webdesign2` ウェブデザイン技能検定2級（学科） | 2026 第1回・第2回 | [2026年度第2回](https://www.webdesign.gr.jp/measures/publication/) | 新規転載の許諾・適用範囲は未確認 | 最新回は収録済み |
| `yakuzaishi` 薬剤師国家試験 | 2026 年次 | [第111回（2026年実施）](https://www.mhlw.go.jp/stf/seisakunitsuite/bunya/0000198929.html) | 出典・加工明記。第三者著作物は要確認 | 最新回は収録済み |
| `yamaguchi-chori` 調理師 | 2026 年次 | [2026年度](https://www.pref.yamaguchi.lg.jp/site/syoku-anshin/320296.html) | 自治体規約に従う | 最新回は収録済み |
| `yamaguchi-fugu` ふぐ処理師（学科） | 2026 年次 | [2026年](https://www.pref.yamaguchi.lg.jp/site/syoku-anshin/320296.html) | 自治体規約に従う | 最新回は収録済み |
| `yamaguchi-seika` 製菓衛生師 | 2026 年次 | [2026年度](https://www.pref.yamaguchi.lg.jp/site/syoku-anshin/320296.html) | 自治体規約に従う | 最新回は収録済み |
| `yobi-tanto` 司法試験予備試験 短答式（法律基本科目） | 2026 年次 | [2026年短答式](https://www.moj.go.jp/jinji/shihoushiken/jinji07_00317.html) | 出典・加工明記。第三者著作物は要確認 | 既存対象の法律基本科目を収録済み。一般教養は掲載可否確認待ち |
| `yogashi1` 技能検定 1級菓子製造（洋菓子製造作業）学科試験 | 2025 後期 | [2025年度後期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C7%E5%B9%B4%E5%BA%A6&v2=%E5%BE%8C%E6%9C%9F&v3=B38&v4=%E8%8F%93%E5%AD%90%E8%A3%BD%E9%80%A0%EF%BC%88%E6%B4%8B%E8%8F%93%E5%AD%90%E8%A3%BD%E9%80%A0%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 確認した最新回は収録済み |
| `zaimu-senmonkan` 財務専門官採用試験 | 2026 年次 | [2026年度](https://www.jinji.go.jp/saiyo/siken/mondairei/mondairei_20.html) | 出典・加工明記。第三者著作物は要確認 | 最新回は収録済み |
| `zenkou-joho` 情報技術検定 | 2026 前期 | [第76回（2026年度前期）](https://zenkoukyo.or.jp/index_kentei/exam_result/) | 新規転載の許諾・適用範囲は未確認 | 最新回は収録済み |
| `zenkou-keisan-gijutsu` 計算技術検定試験 | 2026 前期 | [第94回（2026年度前期）](https://zenkoukyo.or.jp/index_kentei/exam_result/) | 新規転載の許諾・適用範囲は未確認 | 最新回は収録済み |
| `zenkou-pc` パソコン利用技術検定試験 | 2026 第1期 | [第51回（2026年度前期）](https://zenkoukyo.or.jp/index_kentei/exam_result/) | 新規転載の許諾・適用範囲は未確認 | 最新回は収録済み |
| `zensho-bc` 全商ビジネスコミュニケーション検定 | 2024 年次 | [第14回（2024年12月）](https://zensho.or.jp/examination/pastexams/bc/) | 追加のWeb転載は許諾範囲の確認が必要 | 最新回は収録済み |
| `zensho-bido` 全商ビジネス文書実務検定 | 2026 年次 | [第76回（2026年7月）](https://zensho.or.jp/examination/pastexams/bido/) | 追加のWeb転載は許諾範囲の確認が必要 | 第76回を部分収録。第77回の公式問題・正答は未確認 |
| `zensho-boki` 全商簿記実務検定 | 2026 年次 | [第102回（2026年6月）](https://zensho.or.jp/examination/pastexams/bookkeeping/) | 追加のWeb転載は許諾範囲の確認が必要 | 第102回を部分収録 |
| `zensho-boki-2` 全商簿記実務検定2級 | 2026 年次 | [第102回（2026年6月）](https://zensho.or.jp/examination/pastexams/bookkeeping/) | 追加のWeb転載は許諾範囲の確認が必要 | 第102回を部分収録 |
| `zensho-calc` 全商ビジネス計算実務検定 | 2026 年次・第1回・第2回 | [第153回（2026年11月）](https://zensho.or.jp/examination/pastexams/calculating/) | 追加のWeb転載は許諾範囲の確認が必要 | 最新回は収録済み |
| `zensho-calc-1` 全商ビジネス計算実務検定 1級 | 2026 年次 | [第153回（2026年11月）](https://zensho.or.jp/examination/pastexams/calculating/) | 追加のWeb転載は許諾範囲の確認が必要 | 同回の1級データを親コード zensho-calc にも収録 |
| `zensho-eco-77` 商業経済検定・ビジネス基礎 | 2025 年次 | [第40回（2025年度・2026年2月実施）](https://zensho.or.jp/examination/pastexams/economics/) | 追加のWeb転載は許諾範囲の確認が必要 | 最新回は収録済み |
| `zensho-eco-78` 全商商業経済検定 マーケティング | 2025 年次 | [第40回（2025年度・2026年2月実施）](https://zensho.or.jp/examination/pastexams/economics/) | 追加のWeb転載は許諾範囲の確認が必要 | 最新回は収録済み |
| `zensho-eco-79` 商業経済検定・商品開発と流通 | 2025 年次 | [第40回（2025年度・2026年2月実施）](https://zensho.or.jp/examination/pastexams/economics/) | 追加のWeb転載は許諾範囲の確認が必要 | 最新回は収録済み |
| `zensho-eco-80` 商業経済検定・ビジネス法規 | 2025 年次 | [第40回（2025年度・2026年2月実施）](https://zensho.or.jp/examination/pastexams/economics/) | 追加のWeb転載は許諾範囲の確認が必要 | 最新回は収録済み |
| `zensho-eco-81` 商業経済検定試験 ビジネス・マネジメント | 2025 年次 | [第40回（2025年度・2026年2月実施）](https://zensho.or.jp/examination/pastexams/economics/) | 追加のWeb転載は許諾範囲の確認が必要 | 最新回は収録済み |
| `zensho-english` 全商英語検定 | 2026 第1回 | [第76回（2026年9月）](https://zensho.or.jp/examination/pastexams/english/) | 追加のWeb転載は許諾範囲の確認が必要 | 第76回を部分収録 |
| `zensho-financial-statement-analysis` 全商財務諸表分析検定試験 | 2025 年次 | [第17回（2025年12月）](https://zensho.or.jp/examination/pastexams/accounting/) | 追加のWeb転載は許諾範囲の確認が必要 | 最新回は収録済み |
| `zensho-info` 全商情報処理検定 | 2026 年次・第2回 | [第75回（2026年9月）](https://zensho.or.jp/examination/pastexams/information/) | 追加のWeb転載は許諾範囲の確認が必要 | 第75回を部分収録 |
| `zensho-marketing` 商業経済検定試験・マーケティング | 2025 年次 | [第40回（2025年度・2026年2月実施）](https://zensho.or.jp/examination/pastexams/economics/) | 追加のWeb転載は許諾範囲の確認が必要 | 最新回は収録済み |
| `zoen-gino1` 技能検定 1級造園（造園工事作業）学科試験 | 2024 前期 | [2026年度前期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C8%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F&v3=B02&v4=%E9%80%A0%E5%9C%92%EF%BC%88%E9%80%A0%E5%9C%92%E5%B7%A5%E4%BA%8B%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 追加対象。掲載許諾の確認待ち |
| `zoen-gino2` 技能検定 2級造園（造園工事作業）学科試験 | 2025 前期 | [2026年度前期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C8%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F&v3=B02&v4=%E9%80%A0%E5%9C%92%EF%BC%88%E9%80%A0%E5%9C%92%E5%B7%A5%E4%BA%8B%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 追加対象。掲載許諾の確認待ち |
| `zoen-gino3` 技能検定 3級造園（造園工事作業）学科試験 | 2025 前期・後期 | [2026年度前期](https://www.kentei.javada.or.jp/list02.html?v1=%E4%BB%A4%E5%92%8C8%E5%B9%B4%E5%BA%A6&v2=%E5%89%8D%E6%9C%9F&v3=D02&v4=%E9%80%A0%E5%9C%92%EF%BC%88%E9%80%A0%E5%9C%92%E5%B7%A5%E4%BA%8B%E4%BD%9C%E6%A5%AD%EF%BC%89) | 無許可の二次利用は禁止。追加分は許諾未確認 | 追加対象。掲載許諾の確認待ち |
| `zoen1` 1級造園施工管理技術検定 | 2026 9月 | [2026年度第一次。第二次も公表](https://www.jctc.jp/mondai/) | 第一次は運営者確認の既存記録あり。第二次は範囲確認 | 既存対象の第一次を収録済み |
| `zoen2` 2級造園施工管理技術検定 | 2026 前期・後期 | [2026年度後期第一次。第二次も公表](https://www.jctc.jp/mondai/) | 既存回は台帳参照。追加の範囲は個別確認 | 既存対象の第一次は前期・後期収録済み |
