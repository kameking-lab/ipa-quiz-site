# 動画の台本を「1回分まるごと」にする（担当 docs/whole/input/NN.jsonl）
動画は、その回・その科目で実際に出た全問がそろって初めて公開する。担当の各 unit は、台本が一部だけ、または公式の問数と合うか未確認で止まっている。書き方は origin/ops/cov65-20261203 の docs/cov65/script-guide.md（A4 が最優先）。行の形：unit・class・scripts（今の台本数）・official（分かっている公式問数）・urls・notes・why・source（今の台本があるブランチの video-scripts/<unit>/。空なら have の問だけ台本がある）・have（台本のある問ID）。
1. 公式の問題冊子と正答を開き、その回・科目の**出題された問の一覧**（番号・枝番）と have を突き合わせる。公式が問題を公開していない回なら、公式が公開している最新の回（全問公開）に切り替えてよい（新しい unit 名で、全問の台本をそろえる。既存の台本ブランチ cx/yts・rev・aud・more にその回があれば使う）。
2. 判定を output/NN.jsonl に書く：{"unit","result":"全問そろっている|足りない問を書いた|別の回に替えた|できない","official_count","official_ids","missing","evidence":[URL#page],"note"}。「全問そろっている」は、問番号の一覧まで合ったときだけ。
3. 足りない問の台本を書く：サイトのデータ（origin/main の data/questions）にあればそれ、無ければ公式PDFの問題文・選択肢・正答を書き写して（原文どおり、図は切り出し）、`video-scripts/<unit>/reading/<question_id>.json`（形は既存の台本と同じ）、figures/、manifest.json（addedQuestions に出典）。採点除外・正答複数は公式の扱いどおり。
4. 足りない問が少ない unit から順に進める（1〜10問 → 11〜30問 → それ以上）。1 unit ごとに push。ブランチ cx/wNN-20261203（この ops ブランチから）。他のファイルは変えない。PR は作らない。質問せず最後まで。枠が切れても途中まで残るように、こまめに push する。最後の返事は4行。
