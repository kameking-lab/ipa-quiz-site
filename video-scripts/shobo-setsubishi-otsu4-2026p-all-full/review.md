# 台本の査読

台本 20 問、保留 0 問。

- 台本の発話が空になっていないことを機械検査で確認した。音声合成後の無音判定は対象外。
- 本文、注記、条件、選択肢を原典・収録データと照らし、読み落としと意味が変わる読み替えを確認した。
- 図・表・記号の参照と、画面なしで聞くときの発話を確認した。
- 公式の正答ラベルと、台本の正解発話・解説の判定を照合した。

乙種公式PDFの筆記正答表（23ページ）および第4類の実技正答表（24ページ）を使用した。筆記のア〜エは原典の1〜4番に対応させ、実技は原典のア〜エを読んだ。問11の3列に面積・長さの単位を補い、問23は四つの図記号を同じ粒度で説明した。問24は並列二枝と直列抵抗の位置関係を、実技は写真の外観を正解前に述べ、感知器の種類は正解後に説明した。公表問題の法令基準日は原典に明記がなく、該当する台本の値を null とした。

| 問題 ID | 判定 | 確認内容 |
| --- | --- | --- |
| shobo-setsubishi-otsu4-2026-published-q1 | PASS | 問1。消防用設備等の改正規定。 正答 3 |
| shobo-setsubishi-otsu4-2026-published-q2 | PASS | 問2。複合用途防火対象物。 正答 1 |
| shobo-setsubishi-otsu4-2026-published-q3 | PASS | 問3。消防機械器具の検定。 正答 2 |
| shobo-setsubishi-otsu4-2026-published-q4 | PASS | 問4。消防用設備等の分類。 正答 4 |
| shobo-setsubishi-otsu4-2026-published-q5 | PASS | 問5。消防用設備等の維持命令。 正答 1 |
| shobo-setsubishi-otsu4-2026-published-q6 | PASS | 問6。消防設備士の受講義務。 正答 4 |
| shobo-setsubishi-otsu4-2026-published-q7 | PASS | 問7。消防設備士の業務範囲。 正答 2 |
| shobo-setsubishi-otsu4-2026-published-q11 | PASS | 問11。警戒区域の寸法。 正答 2 |
| shobo-setsubishi-otsu4-2026-published-q20 | PASS | 問20。電気材料の性質。 正答 2 |
| shobo-setsubishi-otsu4-2026-published-q21 | PASS | 問21。並列回路の電流。 正答 3 |
| shobo-setsubishi-otsu4-2026-published-q22 | PASS | 問22。正弦波交流の値。 正答 1 |
| shobo-setsubishi-otsu4-2026-published-q23 | PASS | 問23。指示電気計器の記号。 正答 1 |
| shobo-setsubishi-otsu4-2026-published-q24 | PASS | 問24。回路の合成抵抗。 正答 2 |
| shobo-setsubishi-otsu4-2026-published-q30 | PASS | 問30。電気抵抗の測定。 正答 4 |
| shobo-setsubishi-otsu4-2026-published-q31 | PASS | 問31。非常電源の配電盤。 正答 3 |
| shobo-setsubishi-otsu4-2026-published-q32 | PASS | 問32。非常電源の耐火配線。 正答 1 |
| shobo-setsubishi-otsu4-2026-published-q33 | PASS | 問33。感知器のリーク孔。 正答 2 |
| shobo-setsubishi-otsu4-2026-published-q38 | PASS | 問38。受信機の種別。 正答 4 |
| shobo-setsubishi-otsu4-2026-published-q43-a | PASS | 問43。写真エーの感知器。 正答 ア・エ |
| shobo-setsubishi-otsu4-2026-published-q43-b | PASS | 問43。写真ビーの感知器。 正答 イ・ウ |

## rev25 の見直し

- 公式PDFの23・24ページと origin/main の正答を20問照合。実技は写真A・Bそれぞれの正答2肢も照合した。正解発表前の発話、原文、選択肢の順序、segment ID の一致を確認した。
- 問1〜7は既存設備への基準適用、検定の2段階、資格の役割を説明した。問11は消防法施行令第21条第2項第2号の面積と辺の長さの上限を比較した。
- 問20〜24・30は材料、回路、測定対象を比較した。問21・24は電圧と抵抗などの計算条件を表示する。問23・24と実技2問は公式図も照合した。
- 問31〜33・38は非常電源の回路、耐火配線、リーク孔、ガス漏れ信号を説明した。改稿した発話に空欄や画面を指すだけの表現がないことを確認した。確認範囲は台本とスライドの指定まで。
