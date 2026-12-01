# 台本の査読

台本 16 問、保留 0 問。

- 台本の発話が空になっていないことを機械検査で確認した。音声合成後の無音判定は対象外。
- 本文、注記、条件、選択肢を原典・収録データと照らし、読み落としと意味が変わる読み替えを確認した。
- 図・表・記号の参照と、画面なしで聞くときの発話を確認した。
- 公式の正答ラベルと、台本の正解発話・解説の判定を照合した。

筆記16問の選択肢と正答を乙種公式PDFの1〜4番・正答表（23ページ）と照合した。問14の延べ面積と飲食店部分の床面積をそれぞれ読み、両方に「以上」がかかることを確認した。問23は四つの図記号を同じ粒度で説明し、問24は端子間の直列・並列の関係を読み上げた。問34は二次側配線の断線の有無と長さの点検を区別し、問42は規格省令の電圧上限を確認した。公表問題の法令基準日は原典に明記がなく、該当する台本の値を null とした。

| 問題 ID | 判定 | 確認内容 |
| --- | --- | --- |
| shobo-setsubishi-otsu7-2026-published-q1 | PASS | 問1。消防用設備等の改正規定。 正答 3 |
| shobo-setsubishi-otsu7-2026-published-q2 | PASS | 問2。複合用途防火対象物。 正答 1 |
| shobo-setsubishi-otsu7-2026-published-q3 | PASS | 問3。消防機械器具の検定。 正答 2 |
| shobo-setsubishi-otsu7-2026-published-q4 | PASS | 問4。消防用設備等の分類。 正答 4 |
| shobo-setsubishi-otsu7-2026-published-q5 | PASS | 問5。消防用設備等の維持命令。 正答 1 |
| shobo-setsubishi-otsu7-2026-published-q6 | PASS | 問6。消防設備士の受講義務。 正答 4 |
| shobo-setsubishi-otsu7-2026-published-q7 | PASS | 問7。消防設備士の業務範囲。 正答 2 |
| shobo-setsubishi-otsu7-2026-published-q14 | PASS | 問14。複合用途の漏電火災警報器。 正答 4 |
| shobo-setsubishi-otsu7-2026-published-q20 | PASS | 問20。電気材料の性質。 正答 2 |
| shobo-setsubishi-otsu7-2026-published-q21 | PASS | 問21。並列回路の電流。 正答 3 |
| shobo-setsubishi-otsu7-2026-published-q22 | PASS | 問22。正弦波交流の値。 正答 1 |
| shobo-setsubishi-otsu7-2026-published-q23 | PASS | 問23。指示電気計器の記号。 正答 1 |
| shobo-setsubishi-otsu7-2026-published-q24 | PASS | 問24。回路の合成抵抗。 正答 2 |
| shobo-setsubishi-otsu7-2026-published-q30 | PASS | 問30。電気抵抗の測定。 正答 4 |
| shobo-setsubishi-otsu7-2026-published-q34 | PASS | 問34。漏電火災警報器の機器点検。 正答 4 |
| shobo-setsubishi-otsu7-2026-published-q42 | PASS | 問42。警戒電路の電圧。 正答 2 |

## rev25 の見直し

- 公式PDFの23ページと origin/main の正答を16問照合。正解発表前の発話、原文、選択肢の順序、segment ID の一致を確認した。
- 問1〜7は既存設備への基準適用、検定の2段階、資格の役割を説明した。問14は建物全体と飲食店部分の面積を表示する。
- 問20〜24・30は材料、回路、測定対象を比較した。問21・24は電圧と抵抗などの計算条件を表示する。問23・24は公式図の記号と回路を照合した。
- 問34・42は変流器の点検項目と、警戒電路の電圧上限を説明した。改稿した発話に空欄や画面を指すだけの表現がないことを確認した。確認範囲は台本とスライドの指定まで。
