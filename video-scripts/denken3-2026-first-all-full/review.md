# レビュー結果 (denken3-2026-first-all-full)
## 1回目（FAIL → 作者Codexが1回修正）
FAIL

66問・80解答欄・400選択肢を点検。不合格は1件です。

1. **理論・問9：解説が正答の大小関係と逆（K-5）**
   - [台本のs014](/home/user/ipa-quiz-site/video-scripts/denken3-2026-first-all-full/reading/denken3-2026-upper-theory-q09.json:192)：「したがって、エー、シー、ビーの順に大きくなります」
   - [問題データの正答](/home/user/ipa-quiz-site/data/questions/denken3/native-2026-upper-theory.json:404)は **5番、Ia > Ic > Ib**。上記の発話は逆順に増大する意味になります。
   - 「大きい順にエー、シー、ビーです」への修正が必要です。同じ文が`evidence.claim`にもあります。

正解発話の番号は全80解答欄で問題データと一致。ほかに、原文の読み落とし・意味が変わる読み替え・画面依存による不合格は確認しませんでした。無音は対象外です。ファイル変更はしていません。
## 2回目（FAIL：法規問9 s013 が残存）
FAIL

不合格1件です。全66問・80解答欄を確認しました。

- **法規問9：表の意味が変わる読み替え**  
  [台本187行・s013](/home/user/ipa-quiz-site/video-scripts/denken3-2026-first-all-full/reading/denken3-2026-upper-law-q09.json:187)は「点検できる隠ぺい場所で乾燥した場所の300ボルト以下では、**全ての列の工事が使用できます**」と発話します。しかし、[原本の表](/home/user/ipa-quiz-site/public/images/denken3/2026-upper-native/law-q09-p14.png)では、この行の**フロアダクト工事は空欄**です。「全て」とすると使用可否が変わります。R5のK-3／F-1に該当します。`original.conditions[0]`にも同じ誤記があります。

問題データの正答と、台本の正答ラベル・選択判定は80欄すべて一致しています。それ以外に、明確な読み落とし・画面依存・正答との食い違いは見つかりませんでした。

無音は対象外。ファイル変更はしていません。

## 法規問9の作者修正・照合記録（2026-12-01）

2回目の指摘に対応し、s013と`original.conditions[0]`の同一箇所を修正した。「全ての列」を、原本で丸印のある11工事の列挙に置き換え、フロアダクトの欄が空白であることも明示した。s008の「列挙する工事以外は空白」という読み方と合わせ、使用可否を表どおりに読む。

照合資料：

- [公式問題冊子](https://www.shiken.or.jp/chief/upload/20260830_ch_third_q04.pdf)の物理14・15ページ、および保存済み原本画像`public/images/denken3/2026-upper-native/law-q09-p14.png`・`law-q09-p15.png`。
- [公式正答](https://www.shiken.or.jp/chief/upload/20260830_ch_third_a01.pdf)：法規問9は2番。
- [電気設備の技術基準の解釈](https://www.meti.go.jp/policy/safety_security/industrial_safety/law/files/dengikaishaku.pdf#page=152)第156条・156-1表。令和7年11月20日改正版の保存済みPDF`docs/evidence/denken3/input/review/meti-denki-interpretation-20251120.pdf`の物理152・153ページを画像化して確認した（今回の公式サイト直接取得は403）。

全10行・12工事列を照合した。次の表の番号は、s007の列順（1 がいし引き、2 合成樹脂管、3 金属管、4 金属可とう電線管、5 空欄ア、6 空欄イ、7 空欄ウ、8 ケーブル、9 フロアダクト、10 セルラダクト、11 ライティングダクト、12 平形保護層）に対応する。列挙した番号だけが丸印で、それ以外は空白。使用電圧「―」も原本どおり。

| 発話 | 施設場所 | 使用電圧 | 丸印のある列番号 |
| --- | --- | --- | --- |
| s009 | 展開・乾燥 | 300V以下 | 1, 2, 3, 4, 5, 6, 7, 8, 11 |
| s010 | 展開・乾燥 | 300V超過 | 1, 2, 3, 4, 6, 7, 8 |
| s011 | 展開・湿気又は水気 | 300V以下 | 1, 2, 3, 4, 7, 8 |
| s012 | 展開・湿気又は水気 | 300V超過 | 1, 2, 3, 4, 8 |
| s013（修正） | 点検できる隠ぺい・乾燥 | 300V以下 | 1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12 |
| s014 | 点検できる隠ぺい・乾燥 | 300V超過 | 1, 2, 3, 4, 6, 7, 8 |
| s015 | 点検できる隠ぺい・湿気又は水気 | ― | 1, 2, 3, 4, 8 |
| s016 | 点検できない隠ぺい・乾燥 | 300V以下 | 2, 3, 4, 8, 9, 10 |
| s017 | 点検できない隠ぺい・乾燥 | 300V超過 | 2, 3, 4, 8 |
| s018 | 点検できない隠ぺい・湿気又は水気 | ― | 2, 3, 4, 8 |

他の9行、列名、備考、全選択肢、正答2番およびs028の空欄ア＝金属線ぴ、イ＝金属ダクト、ウ＝バスダクトという説明は一致している。`data/questions/denken3/native-2026-upper-law-completion.json`の当該問の正答・解説も公式と一致しており、問題データは変更せず、HOLDにはしない。

修正後に`python3 video-scripts/denken3-2026-first-all-full/check.py`を再実行し、`check.json`を更新した。66問・400選択肢・1233セグメントでpass、エラー0・警告0。これは簡易検査と今回の問9の照合の記録であり、新たな全問の独立査読結果ではない。

## 3回目（追加修正後の再レビュー：PASS・警告のみ記録）
PASS

全66問・80解答欄・400選択肢を点検。不合格に当たる読み落とし、意味の変更、画面依存、正答との食い違いは確認しませんでした。正答番号は全80欄で問題データと一致しています。

**法規問9の s013 は合格です。** [現行台本](/home/user/ipa-quiz-site/video-scripts/denken3-2026-first-all-full/reading/denken3-2026-upper-law-q09.json:187)は、使用可能な11工事を列挙し、「フロアダクトの欄は空白」と明示しています。[原本画像](/home/user/ipa-quiz-site/public/images/denken3/2026-upper-native/law-q09-p14.png)および[経産省公式条文の保存済みPDF](/home/user/ipa-quiz-site/docs/evidence/denken3/input/review/meti-denki-interpretation-20251120.pdf)の第156条・156-1表と一致します。以前の「全ての列」という誤記は残っていません。

軽微な警告は次の2点です。判定は変わりません。

- [法規問13・s020](/home/user/ipa-quiz-site/video-scripts/denken3-2026-first-all-full/reading/denken3-2026-upper-law-q13.json:330)：「小問小問エー」と重複。
- [機械問14・s010](/home/user/ipa-quiz-site/video-scripts/denken3-2026-first-all-full/reading/denken3-2026-upper-machine-q14.json:143)：二進数が `0011` などの連続数字。各桁を区切ると読みが明確になります。

無音は対象外。ファイル変更はしていません。