// Source: IPA プロジェクトマネージャ試験 高度試験共通 午前I 2016年度春期
import type { Question } from "@/lib/questions/types";

export const PM_QUESTIONS_2016_SPRING_AM1: Question[] = [
  {
    "id": "pm-2016h-am1-q1",
    "exam": "pm",
    "session": "am1",
    "year": 2016,
    "season": "spring",
    "qNumber": 1,
    "type": "multiple-choice",
    "category": "基礎理論",
    "topicTags": [],
    "difficulty": 3,
    "isCalculation": true,
    "question": "10進数 123を、英字 A~Zを用いた 26 進数で表したものはどれか。ここで、A = 0, B = 1, …, Z = 25とする。",
    "choices": {
      "ア": "BCD",
      "イ": "DCB",
      "ウ": "ET",
      "エ": "TE"
    },
    "answer": "ウ",
    "explanation": "123＝4×26＋19なので、26進数では上の桁が4、下の桁が19です。Aを0とした対応では4がE、19がTなのでETになります。",
    "choiceExplanations": {
      "ア": "BCDは1×26²＋2×26＋3＝731を表します。",
      "イ": "DCBは3×26²＋2×26＋1＝2,081を表します。",
      "ウ": "Eの4が26の位、Tの19が1の位で、4×26＋19＝123です。",
      "エ": "上位と下位を逆にしており、19×26＋4＝498です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2016h-am1-q2",
    "exam": "pm",
    "session": "am1",
    "year": 2016,
    "season": "spring",
    "qNumber": 2,
    "type": "multiple-choice",
    "category": "基礎理論",
    "topicTags": [],
    "difficulty": 3,
    "isCalculation": true,
    "question": "a, b, c, dの4文字から成るメッセージを符号化してビット列にする方法として表のア~エの4通りを考えた。この表はa, b, c, dの各1文字を符号化するときのビット列を表している。メッセージ中でのa, b, c, dの出現頻度は、それぞれ50%, 30%, 10%, 10%であることが分かっている。符号化されたビット列から元のメッセージが一意に復号可能であって、ビット列の長さが最も短くなるものはどれか。\n\n|  | a | b | c | d |\n| --- | --- | --- | --- | --- |\n| ア | 0 | 1 | 00 | 11 |\n| イ | 0 | 01 | 10 | 11 |\n| ウ | 0 | 10 | 110 | 111 |\n| エ | 00 | 01 | 10 | 11 |",
    "choices": {
      "ア": "a：0、b：1、c：00、d：11",
      "イ": "a：0、b：01、c：10、d：11",
      "ウ": "a：0、b：10、c：110、d：111",
      "エ": "a：00、b：01、c：10、d：11"
    },
    "answer": "ウ",
    "explanation": "アとイは同じビット列に複数の復号結果があります。ウとエは一意に復号でき、頻度で重み付けした平均符号長はウが1.7ビット、エが2ビットです。",
    "choiceExplanations": {
      "ア": "00はcを符号化した結果とも、aを2回続けた結果とも読めます。",
      "イ": "010はaとcの0・10でも、bとaの01・0でも作れます。",
      "ウ": "ある符号が別の符号の先頭に現れないので一意に復号でき、平均は0.5×1＋0.3×2＋0.1×3＋0.1×3＝1.7ビットです。",
      "エ": "2ビットずつ区切れば一意に復号できますが、平均も2ビットでウより長くなります。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2016h-am1-q3",
    "exam": "pm",
    "session": "am1",
    "year": 2016,
    "season": "spring",
    "qNumber": 3,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [],
    "difficulty": 3,
    "question": "流れ図に示す処理の動作の記述として、適切なものはどれか。ここで、二重線は並列処理の同期を表す。",
    "choices": {
      "ア": "ABC 又は ACB を実行してデッドロックになる。",
      "イ": "AB 又は ACを実行してデッドロックになる。",
      "ウ": "Aの後にBC又はCB、BC又はCB、…と繰り返して実行する。",
      "エ": "Aの後にBの無限ループ又はCの無限ループになる。"
    },
    "answer": "ウ",
    "explanation": "Aが終わると、最初の同期点からBとCを並行して実行します。下の同期点はB、Cの両方の終了を待ってから、次のBとCの実行へ進みます。",
    "choiceExplanations": {
      "ア": "B、Cの結果が下の同期点にそろうと次へ進むため、そこで停止し続ける状態にはなりません。",
      "イ": "上の同期点からはB、Cの一方を選ぶのでなく、両方に処理が分かれます。",
      "ウ": "Aは最初の1回だけで、以後はBとCが両方終わるたびに同じ並行処理を繰り返します。",
      "エ": "下の同期点ではもう一方も終了するまで待つため、BだけまたはCだけで次の反復に進みません。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-20261119/sc-2016h-am1-q3.png"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2016h-am1-q4",
    "exam": "pm",
    "session": "am1",
    "year": 2016,
    "season": "spring",
    "qNumber": 4,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [],
    "difficulty": 3,
    "question": "並列処理方式である SIMDの説明として、適切なものはどれか。",
    "choices": {
      "ア": "単一命令ストリームで単一データストリームを処理する方式",
      "イ": "単一命令ストリームで複数のデータストリームを処理する方式",
      "ウ": "複数の命令ストリームで単一データストリームを処理する方式",
      "エ": "複数の命令ストリームで複数のデータストリームを処理する方式"
    },
    "answer": "イ",
    "explanation": "SIMDはSingle Instruction, Multiple Dataの略で、同じ命令を複数のデータに適用します。例えば、複数の画素の輝度を一命令で同時に加算する処理です。",
    "choiceExplanations": {
      "ア": "一つの命令で一つのデータを処理するのはSISDです。",
      "イ": "単一の命令ストリームが複数のデータを扱う方式がSIMDです。",
      "ウ": "複数の命令が同一データストリームを扱うのはMISDに当たります。",
      "エ": "複数の命令ストリームで複数のデータを扱うのはMIMDです。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2016h-am1-q5",
    "exam": "pm",
    "session": "am1",
    "year": 2016,
    "season": "spring",
    "qNumber": 5,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [],
    "difficulty": 3,
    "question": "仮想サーバの運用サービスで使用するライブマイグレーションの概念を説明したものはどれか。",
    "choices": {
      "ア": "仮想サーバで稼働している OS やソフトウェアを停止することなく、他の物理サーバへ移し替える技術である。",
      "イ": "データの利用目的や頻度などに応じて、データを格納するのに適したストレージへ自動的に配置することによって、情報活用とストレージ活用を高める技術である。",
      "ウ": "複数の利用者でサーバやデータベースを共有しながら、利用者ごとにデータベースの内容を明確に分離する技術である。",
      "エ": "利用者の要求に応じてリソースを動的に割り当てたり、不要になったリソースを回収して別の利用者のために移し替えたりする技術である。"
    },
    "answer": "ア",
    "explanation": "ライブマイグレーションでは、動作中の仮想サーバのメモリなどの状態を別の物理サーバへ移し、OSやサービスの稼働を続けられるようにします。",
    "choiceExplanations": {
      "ア": "稼働状態を維持したまま仮想サーバを別の物理機へ移しています。",
      "イ": "利用頻度などに応じてデータの格納先を切り替えるストレージ管理の説明です。",
      "ウ": "利用者ごとにデータを分離して共通基盤を使うマルチテナント方式です。",
      "エ": "リソースを需要に応じて増減・再配分する機能で、稼働中の仮想サーバ自体の移動とは区別します。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2016h-am1-q6",
    "exam": "pm",
    "session": "am1",
    "year": 2016,
    "season": "spring",
    "qNumber": 6,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [],
    "difficulty": 3,
    "question": "仮想記憶方式に関する記述のうち、適切なものはどれか。",
    "choices": {
      "ア": "LRU アルゴリズムは、使用後の経過時間が最長のページを置換対象とするページ置換アルゴリズムである。",
      "イ": "アドレス変換をインデックス方式で行う場合は,主記憶に存在する全ページ分のページテーブルが必要になる。",
      "ウ": "ページフォールトが発生した場合は、ガーベジコレクションが必要である。",
      "エ": "ページングが繰り返されるうちに多数の小さな空きメモリ領域が発生することを、 フラグメンテーションという。"
    },
    "answer": "ア",
    "explanation": "LRUでは最後の参照時点が最も古いページを置換します。新しいページが必要で空きがない場合に、どれを主記憶から外すかを判断する方式です。",
    "choiceExplanations": {
      "ア": "最後に使ってから最も時間が経過したページを選ぶのがLRUです。",
      "イ": "仮想ページ番号を添字にしてページ表を引く方式では、対応表は仮想ページに対して作ります。主記憶の物理ページ数をそのまま表の項目数にはしません。",
      "ウ": "必要なページが主記憶にないために起きる割込みであり、ページインや必要に応じた置換で処理します。",
      "エ": "等しい大きさのページ枠を使うページングでは、可変長割当てのように多数の小さい空き領域が生じる外部断片化を避けられます。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2016h-am1-q7",
    "exam": "pm",
    "session": "am1",
    "year": 2016,
    "season": "spring",
    "qNumber": 7,
    "type": "multiple-choice",
    "category": "コンピュータシステム",
    "topicTags": [],
    "difficulty": 3,
    "question": "DRAMの説明として、適切なものはどれか。",
    "choices": {
      "ア": "1 バイト単位でデータの消去及び書込みが可能な不揮発性のメモリであり、電源遮断時もデータ保持が必要な用途に用いられる。",
      "イ": "不揮発性のメモリで NAND 型又は NOR 型があり,SSDに用いられる。",
      "ウ": "メモリセルはフリップフロップで構成され、キャッシュメモリに用いられる。",
      "エ": "リフレッシュ動作が必要なメモリであり、PCの主記憶として用いられる。"
    },
    "answer": "エ",
    "explanation": "DRAMは電荷でビットを保持する揮発性メモリです。電荷が時間とともに漏れるため定期的なリフレッシュが必要で、大容量の主記憶によく使われます。",
    "choiceExplanations": {
      "ア": "電気的に消去・書込みできる不揮発性メモリのEEPROMに当たります。",
      "イ": "NAND型やNOR型を持つ不揮発性メモリはフラッシュメモリです。",
      "ウ": "フリップフロップで保持し、キャッシュに用いるのはSRAMです。",
      "エ": "電荷の再充電を要し、まとめて大きな容量を確保しやすいため主記憶に使われます。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2016h-am1-q8",
    "exam": "pm",
    "session": "am1",
    "year": 2016,
    "season": "spring",
    "qNumber": 8,
    "type": "multiple-choice",
    "category": "開発技術",
    "topicTags": [],
    "difficulty": 3,
    "question": "使用性(ユーザビリティ)の規格(JIS Z 8521:1999) では、使用性を、“ある製品が、指定された利用者によって、指定された利用の状況下で、指定された目的を達成するために用いられる際の、有効さ、効率及び利用者の満足度の度合い”と定義している。この定義中の“利用者の満足度”を評価するのに適した方法はどれか。",
    "choices": {
      "ア": "インタビュー法",
      "イ": "ヒューリスティック評価",
      "ウ": "ユーザビリティテスト",
      "エ": "ログデータ分析法"
    },
    "answer": "ア",
    "explanation": "満足度は利用者本人の感じ方に関する指標です。インタビューで使い心地や不便だった点を本人に尋ねると、その評価や理由を直接把握できます。",
    "choiceExplanations": {
      "ア": "利用者自身の感想や満足した理由を直接聞けます。",
      "イ": "専門家が経験則を使って点検する方法で、利用者本人の満足度を測っていません。",
      "ウ": "操作課題の達成やかかった時間を観察できる方法です。この設問では感じ方を直接尋ねる方法が適しています。",
      "エ": "操作回数などのログから行動は分かりますが、そのときの利用者の気持ちは直接得られません。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2016h-am1-q9",
    "exam": "pm",
    "session": "am1",
    "year": 2016,
    "season": "spring",
    "qNumber": 9,
    "type": "multiple-choice",
    "category": "データベース",
    "topicTags": [],
    "difficulty": 3,
    "question": "次の表において,“在庫”表の製品番号に定義された参照制約によって拒否される可能性がある操作はどれか。ここで、実線の下線は主キーを、破線の下線は外部キーを表す。\n\n在庫（在庫管理番号［主キー］、製品番号［外部キー］、在庫量）\n製品（製品番号［主キー］、製品名、型、単価）",
    "choices": {
      "ア": "“在庫”表の行削除",
      "イ": "“在庫”表の表削除",
      "ウ": "“在庫”表への行追加",
      "エ": "“製品”表への行追加"
    },
    "answer": "ウ",
    "explanation": "在庫表の製品番号は、製品表の製品番号を参照する外部キーです。ウの在庫表への行追加では、入力した製品番号が製品表に存在しなければ拒否されます。",
    "choiceExplanations": {
      "ア": "在庫表の行を消しても、参照先のない在庫行は新たに生じません。",
      "イ": "外部キーを持つ側の表を削除する操作です。削除後に不正な製品番号を参照する在庫行は残りません。",
      "ウ": "新しい在庫行の製品番号が製品表にない場合に、参照制約に違反します。",
      "エ": "参照先に行を追加する操作で、既存の在庫行の参照先を失わせません。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-archive/2016h28h_koudo_am1-q9.webp"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2016h-am1-q10",
    "exam": "pm",
    "session": "am1",
    "year": 2016,
    "season": "spring",
    "qNumber": 10,
    "type": "multiple-choice",
    "category": "データベース",
    "topicTags": [],
    "difficulty": 3,
    "question": "媒体障害の回復において、最新のデータベースのバックアップをリストアした後に、トランザクションログを用いて行う操作はどれか。",
    "choices": {
      "ア": "バックアップ取得後でコミット前に中断した全てのトランザクションをロールバックする。",
      "イ": "バックアップ取得後でコミット前に中断した全てのトランザクションをロールフォワードする。",
      "ウ": "バックアップ取得後にコミットした全てのトランザクションをロールバックする。",
      "エ": "バックアップ取得後にコミットした全てのトランザクションをロールフォワードする。"
    },
    "answer": "エ",
    "explanation": "バックアップを復元した直後は、取得時点までの状態しかありません。その後にコミットされた取引の変更を、ログを使って再適用するロールフォワードが必要です。",
    "choiceExplanations": {
      "ア": "コミットしない取引を取り消す処理で、復元後に不足している確定済みの変更は回復できません。",
      "イ": "コミットしていない取引まで再適用すると、確定しなかった変更が残ってしまいます。",
      "ウ": "確定済みの変更は回復の対象なので、取り消すのではなく反映します。",
      "エ": "バックアップ取得後のコミット済みの操作をログから再適用し、障害直前の状態に近づけます。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2016h-am1-q11",
    "exam": "pm",
    "session": "am1",
    "year": 2016,
    "season": "spring",
    "qNumber": 11,
    "type": "multiple-choice",
    "category": "ネットワーク",
    "topicTags": [],
    "difficulty": 3,
    "question": "CSMA/CD方式の LAN で使用されるスイッチングハブ(レイヤ2スイッチ)は、フレームの蓄積機能,速度変換機能や交換機能をもっている。このようなスイッチングハブと同等の機能をもち、同じプロトコル階層で動作する装置はどれか。",
    "choices": {
      "ア": "ゲートウェイ",
      "イ": "ブリッジ",
      "ウ": "リピータ",
      "エ": "ルータ"
    },
    "answer": "イ",
    "explanation": "レイヤ2スイッチはMACアドレスを基にフレームの転送先を選びます。データリンク層でフレームを選択的に転送するブリッジが同じ役割を持ちます。",
    "choiceExplanations": {
      "ア": "ゲートウェイは異なるプロトコル間の変換などを担う呼び方です。",
      "イ": "ブリッジはMACアドレスから同じデータリンク層でフレームを転送します。",
      "ウ": "リピータは物理層で信号を再生する機器で、フレームの宛先を判断しません。",
      "エ": "ルータはネットワーク層のIPアドレスで転送先を判断します。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2016h-am1-q12",
    "exam": "pm",
    "session": "am1",
    "year": 2016,
    "season": "spring",
    "qNumber": 12,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [],
    "difficulty": 3,
    "question": "暗号方式のうち,共通鍵暗号方式はどれか。",
    "choices": {
      "ア": "AES",
      "イ": "ElGamal 暗号",
      "ウ": "RSA",
      "エ": "楕円曲線暗号"
    },
    "answer": "ア",
    "explanation": "共通鍵暗号方式は、暗号化する側と復号する側が秘密鍵を共有する方式です。AESはこの方式の代表的なブロック暗号です。",
    "choiceExplanations": {
      "ア": "AESでは暗号化と復号に同じ秘密鍵を使います。",
      "イ": "ElGamal暗号は公開鍵と秘密鍵を使う公開鍵方式です。",
      "ウ": "RSAは公開鍵と秘密鍵の組を使います。",
      "エ": "楕円曲線暗号では公開鍵と秘密鍵が別で、共通鍵暗号には分類されません。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2016h-am1-q13",
    "exam": "pm",
    "session": "am1",
    "year": 2016,
    "season": "spring",
    "qNumber": 13,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [],
    "difficulty": 3,
    "question": "WAFの説明として,適切なものはどれか。",
    "choices": {
      "ア": "DMZに設置されている Web サーバへ外部から実際に侵入を試みる。",
      "イ": "Web サーバの CPU 負荷を軽減するために、TLSによる暗号化と復号の処理をWeb サーバではなく専用のハードウェアで行う。",
      "ウ": "システム管理者が質問に答える形式で、自組織の情報セキュリティ対策のレベルを診断する。",
      "エ": "特徴的なパターンが含まれるかなど Web アプリケーションへの通信内容を検査して、不正な操作を遮断する。"
    },
    "answer": "エ",
    "explanation": "WAFは、Webアプリケーションに届くHTTP通信を検査し、不正なパターンを識別して対象の要求を遮断する仕組みです。",
    "choiceExplanations": {
      "ア": "実際の耐性を調べる診断を示し、通信を監視・遮断する仕組みの説明ではありません。",
      "イ": "暗号処理を専用機器へ任せるTLSオフロードの説明です。",
      "ウ": "質問票による自組織の対策状況の診断です。",
      "エ": "アプリケーションへの通信を検査し、不正と判断したものを遮断します。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2016h-am1-q14",
    "exam": "pm",
    "session": "am1",
    "year": 2016,
    "season": "spring",
    "qNumber": 14,
    "type": "multiple-choice",
    "category": "セキュリティ",
    "topicTags": [],
    "difficulty": 3,
    "question": "Web アプリケーションのセッションが攻撃者に乗っ取られ、攻撃者が乗っ取ったセッションを利用してアクセスした場合でも、個人情報の漏えいなどの被害が拡大しないようにするために、Web アプリケーションが重要な情報を Web ブラウザに送信する直前に行う対策として、最も適切なものはどれか。",
    "choices": {
      "ア": "Web ブラウザとの間の通信を暗号化する。",
      "イ": "発行済セッションIDをCookie に格納する。",
      "ウ": "発行済セッションIDをURLに設定する。",
      "エ": "パスワードによる利用者認証を行う。"
    },
    "answer": "エ",
    "explanation": "セッションが既に悪用されているという条件なので、そのセッションIDだけで重要情報を返すと被害を防げません。重要情報を返す直前に利用者を再認証すれば、セッションだけを持つアクセスを拒めます。",
    "choiceExplanations": {
      "ア": "TLSは通信経路を守りますが、既に有効なセッションによるアクセスの権限までは確認し直しません。",
      "イ": "発行済みのIDをCookieに保存しても、サーバがそのIDを既に受け付けている点は変わりません。",
      "ウ": "URLにIDを含めることは再認証にならず、履歴などにIDが残ることもあります。",
      "エ": "既存のセッションIDだけでは済まず、利用者に改めてパスワードでの認証を求められます。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2016h-am1-q15",
    "exam": "pm",
    "session": "am1",
    "year": 2016,
    "season": "spring",
    "qNumber": 15,
    "type": "multiple-choice",
    "category": "システム戦略",
    "topicTags": [],
    "difficulty": 3,
    "question": "クラウドのサービスモデルを NIST の定義に従って IaaS, PaaS, SaaS に分類したとき、パブリッククラウドサービスの利用企業が行うシステム管理作業において,PaaS と SaaS では実施できないが, IaaS では実施できるものはどれか。",
    "choices": {
      "ア": "アプリケーションの利用者ID 管理",
      "イ": "アプリケーションログの取得と分析",
      "ウ": "仮想サーバのゲストOSに係るセキュリティの設定",
      "エ": "ハイパバイザに係るセキュリティの設定"
    },
    "answer": "ウ",
    "explanation": "IaaSでは、利用企業が借りた仮想サーバのゲストOSを設定できます。PaaSやSaaSではその下の実行基盤やOSを提供者が運用します。",
    "choiceExplanations": {
      "ア": "利用者IDの管理はSaaSでも利用企業に管理権限が与えられる場合があります。",
      "イ": "PaaSで自分のアプリケーションを動かす場合は、そのログを取得・分析できます。",
      "ウ": "IaaSで提供される仮想マシンのゲストOSは利用企業が管理対象とします。",
      "エ": "ハイパバイザは仮想マシンを提供する基盤なので、IaaSでも提供者が管理します。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2016h-am1-q16",
    "exam": "pm",
    "session": "am1",
    "year": 2016,
    "season": "spring",
    "qNumber": 16,
    "type": "multiple-choice",
    "category": "開発技術",
    "topicTags": [],
    "difficulty": 3,
    "question": "ソフトウェアの品質特性のうちの保守性に影響するものはどれか。",
    "choices": {
      "ア": "ソフトウェアが、特定の作業に特定の利用条件でどのように利用できるかを利用者が理解しやすいかどうか。",
      "イ": "ソフトウェアにある欠陥の診断又は故障原因の追究,及びソフトウェアの修正箇所を識別しやすいかどうか。",
      "ウ": "ソフトウェアに潜在する障害の結果として生じる故障が発生しやすいかどうか。",
      "エ": "ソフトウェアの機能を実行する際に、資源の量及び資源の種類を適切に使用するかどうか。"
    },
    "answer": "イ",
    "explanation": "保守性のうち解析性は、不具合や変更の影響を調べやすい度合いです。欠陥を診断して修正箇所を絞り込めると、改修に必要な作業が少なくなります。",
    "choiceExplanations": {
      "ア": "使い方を利用者が理解しやすいかは使用性の観点です。",
      "イ": "原因の追究や修正箇所の識別のしやすさは、保守性の解析性です。",
      "ウ": "潜在的な欠陥によって故障が発生する頻度は信頼性に関係します。",
      "エ": "機能を実行する際の資源の使用状況は性能効率性の観点です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2016h-am1-q17",
    "exam": "pm",
    "session": "am1",
    "year": 2016,
    "season": "spring",
    "qNumber": 17,
    "type": "multiple-choice",
    "category": "開発技術",
    "topicTags": [],
    "difficulty": 3,
    "question": "モジュールの結合度が最も低い、データの受渡し方法はどれか。",
    "choices": {
      "ア": "単一のデータ項目を大域的データで受け渡す。",
      "イ": "単一のデータ項目を引数で受け渡す。",
      "ウ": "データ構造を大域的データで受け渡す。",
      "エ": "データ構造を引数で受け渡す。"
    },
    "answer": "イ",
    "explanation": "必要なデータ項目だけを引数で渡すと、受け手は他のモジュールの状態や余分なデータ構造に依存しません。この関係がデータ結合です。",
    "choiceExplanations": {
      "ア": "大域的な状態を共有し、他のモジュールからの変更に依存します。",
      "イ": "明示した引数に必要な一項目だけを渡すので、依存範囲を最も小さくできます。",
      "ウ": "共通領域と共有データ構造の両方への依存が生じます。",
      "エ": "構造体全体を引数にするスタンプ結合で、受け手が不要な構造の項目にも依存し得ます。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2016h-am1-q18",
    "exam": "pm",
    "session": "am1",
    "year": 2016,
    "season": "spring",
    "qNumber": 18,
    "type": "multiple-choice",
    "category": "開発技術",
    "topicTags": [],
    "difficulty": 3,
    "question": "システム開発における工数の見積りに関する記述のうち、適切なものはどれか。",
    "choices": {
      "ア": "COCOMOの使用には、自社における生産性に関する、蓄積されたデータが必要である。",
      "イ": "開発要員の技量は異なるので工数は参考にならないが、過去に開発したプログラムの規模は見積りの参考になる。",
      "ウ": "工数の見積りは、作業の進捗管理に有効であるが、ソフトウェアの品質管理には関係しない。",
      "エ": "ファンクションポイント法による見積りでは、プログラムステップ数を把握する必要がある。"
    },
    "answer": "ア",
    "explanation": "COCOMOは規模などから開発工数を推定するモデルです。自社の開発実績で見積りの係数を調整することで、開発環境や生産性の違いを反映できます。",
    "choiceExplanations": {
      "ア": "蓄積された実績を使って自社の生産性に合う工数を見積もる考え方です。",
      "イ": "開発要員の違いを補正したり、類似案件と比較したりすれば、過去の工数も見積りに使えます。",
      "ウ": "工数はテストやレビューの計画にも影響するため、品質管理にも関係します。",
      "エ": "ファンクションポイント法は画面や帳票、ファイルなどの機能を測る方法で、プログラムの行数を前提としません。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2016h-am1-q19",
    "exam": "pm",
    "session": "am1",
    "year": 2016,
    "season": "spring",
    "qNumber": 19,
    "type": "multiple-choice",
    "category": "サービスマネジメント",
    "topicTags": [],
    "difficulty": 3,
    "question": "ITサービスマネジメントにおけるサービスレベル管理の説明はどれか。",
    "choices": {
      "ア": "あらかじめ定めた間隔で,サービス目標に照らしてサービスの傾向及びパフォーマンスを監視する。",
      "イ": "計画が発動された場合の可用性の目標,平常業務の状態に復帰するための取組みなどを含めた計画を作成し、導入し、維持する。",
      "ウ": "サービスの品質を阻害する事象に対して、合意したサービス目標及び時間枠内に回復させる。",
      "エ": "予算に照らして、費用を監視及び報告し、財務予測をレビューし、費用を管理する。"
    },
    "answer": "ア",
    "explanation": "サービスレベル管理は、利用者と合意した応答時間や稼働率などの目標に対して、実際のサービスの実績を定期的に測り、達成状況を確認します。",
    "choiceExplanations": {
      "ア": "合意したサービス目標に照らして実績や傾向を監視する活動です。",
      "イ": "災害や重大事故からの復帰を計画するサービス継続性管理の説明です。",
      "ウ": "障害から目標時間内に復旧を図るインシデント管理の活動です。",
      "エ": "予算に照らしてコストを把握する財務管理の説明です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2016h-am1-q20",
    "exam": "pm",
    "session": "am1",
    "year": 2016,
    "season": "spring",
    "qNumber": 20,
    "type": "multiple-choice",
    "category": "サービスマネジメント",
    "topicTags": [],
    "difficulty": 3,
    "question": "IT サービスマネジメントのプロセスの一つである構成管理を導入することによって得られるメリットはどれか。",
    "choices": {
      "ア": "IT リソースに対する、現在の需要の把握と将来の需要の予測ができる。",
      "イ": "緊急事態においても最低限のITサービス基盤を提供することによって、事業の継続が可能になる。",
      "ウ": "構成品目の情報を正確に把握することによって、他のプロセスの確実な実施を支援できる。",
      "エ": "適正な費用で常に一定した品質でのITサービスが提供されるようになる。"
    },
    "answer": "ウ",
    "explanation": "構成管理で構成品目の現状や依存関係を把握しておくと、例えば障害の範囲や変更の影響を正しく判断できます。その情報を複数の管理プロセスで利用できることが利点です。",
    "choiceExplanations": {
      "ア": "現在と将来の処理能力を把握するのはキャパシティ管理の主な役割です。",
      "イ": "緊急時に事業に必要な最低限のサービスを提供するのは継続性管理の目的です。",
      "ウ": "機器やソフトウェアの情報が正確であれば、変更管理や障害対応の判断に使えます。",
      "エ": "費用や品質の目標達成には複数のプロセスが必要で、構成管理の導入だけで自動的には実現しません。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2016h-am1-q21",
    "exam": "pm",
    "session": "am1",
    "year": 2016,
    "season": "spring",
    "qNumber": 21,
    "type": "multiple-choice",
    "category": "サービスマネジメント",
    "topicTags": [],
    "difficulty": 3,
    "question": "クラウドサービスの導入検討プロセスに対するシステム監査において、クラウドサービス上に保存されている情報の消失の予防に関するチェックポイントとして、適切なものはどれか。",
    "choices": {
      "ア": "既存の社内情報システムとのIDの一元管理の可否が検討されているか。",
      "イ": "クラウドサービスの障害時における最大許容停止時間が検討されているか。",
      "ウ": "クラウドサービスを提供する事業者に信頼が置け,かつ,事業やサービスが継続して提供されるかどうかが検討されているか。",
      "エ": "クラウドサービスを提供する事業者の施設内のネットワークに、暗号化通信が採用されているかどうかが検討されているか。"
    },
    "answer": "ウ",
    "explanation": "サービスが終了したり事業者が業務を継続できなくなったりすると、預けたデータが取り出せなくなるおそれがあります。事業者の信頼性やサービスの継続可能性を確認して、そのリスクを評価します。",
    "choiceExplanations": {
      "ア": "IDの一元管理は本人確認やアクセス制御に関する事項です。",
      "イ": "最大許容停止時間は一時停止が与える業務影響の基準で、預けた情報が失われる可能性の評価とは別です。",
      "ウ": "事業者がサービスを続けられるかを確認し、保管先の消失によるデータの喪失を予防します。",
      "エ": "通信の暗号化は通信内容の漏えいや改ざんを抑える対策です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2016h-am1-q22",
    "exam": "pm",
    "session": "am1",
    "year": 2016,
    "season": "spring",
    "qNumber": 22,
    "type": "multiple-choice",
    "category": "サービスマネジメント",
    "topicTags": [],
    "difficulty": 3,
    "question": "システム監査人が予備調査で実施する監査手続はどれか。",
    "choices": {
      "ア": "監査対象に関する手順書や実施記録,及び被監査部門から入手した監査証拠に基づいて,指摘事項をまとめる。",
      "イ": "監査対象に対する被監査部門の管理者及び担当者のリスクの認識について、アンケート調査によって情報を収集する。",
      "ウ": "被監査部門の管理者の説明を受けながら,被監査部門が業務を行っている現場を実際に見て、改善提案の実現可能性を確かめる。",
      "エ": "被監査部門の担当者に対して、監査手続書に従ってヒアリングを行い,監査対象の実態を詳細に調査する。"
    },
    "answer": "イ",
    "explanation": "予備調査の目的は、監査対象の業務やリスクを把握し、本調査で調べる点を絞ることです。担当者や管理者がどのリスクを認識しているかを質問票で集める方法が該当します。",
    "choiceExplanations": {
      "ア": "手続書や実施記録を証拠として指摘事項をまとめるのは監査結果を整理する段階です。",
      "イ": "関係者のリスク認識を広く集め、本調査の準備に使えます。",
      "ウ": "改善提案の実現可能性を確認するのは、具体的な問題や案が得られた後の活動です。",
      "エ": "確定した監査手続に沿って実態を詳しく調べるのは本調査です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2016h-am1-q23",
    "exam": "pm",
    "session": "am1",
    "year": 2016,
    "season": "spring",
    "qNumber": 23,
    "type": "multiple-choice",
    "category": "プロジェクトマネジメント",
    "topicTags": [],
    "difficulty": 3,
    "question": "IT 投資評価を,個別プロジェクトの計画、実施,完了に応じて、事前評価,中間評価,事後評価として実施する。事前評価について説明したものはどれか。",
    "choices": {
      "ア": "事前に設定した効果目標の達成状況を評価し、必要に応じて目標を達成するための改善策を検討する。",
      "イ": "実施計画と実績との差異及び原因を詳細に分析し、投資額や効果目標の変更が必要かどうかを判断する。",
      "ウ": "投資効果の実現時期と評価に必要なデータ収集方法を事前に計画し,その時期に合わせて評価を行う。",
      "エ": "投資目的に基づいた効果目標を設定し,実施可否判断に必要な情報を上位マネジメントに提供する。"
    },
    "answer": "エ",
    "explanation": "事前評価は、投資を決める前に行います。投資の目的に応じた目標を置き、費用や期待効果を明確にして、意思決定者に採否を判断する材料を渡します。",
    "choiceExplanations": {
      "ア": "既に設定した目標の達成状況を評価するのは、実施中や実施後の評価です。",
      "イ": "計画と進行中の実績を比較して変更の要否を決めるのは中間評価です。",
      "ウ": "効果が実現した時期に合わせて測定するのは事後評価です。",
      "エ": "効果目標を定め、実施するかどうかの判断に必要な情報を提出する活動です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2016h-am1-q24",
    "exam": "pm",
    "session": "am1",
    "year": 2016,
    "season": "spring",
    "qNumber": 24,
    "type": "multiple-choice",
    "category": "システム戦略",
    "topicTags": [],
    "difficulty": 3,
    "question": "SOAを説明したものはどれか。",
    "choices": {
      "ア": "企業改革において既存の組織やビジネスルールを抜本的に見直し、業務フロー,管理機構,情報システムを再構築する手法のこと",
      "イ": "企業の経営資源を有効に活用して経営の効率を向上させるために、基幹業務を部門ごとではなく統合的に管理するための業務システムのこと",
      "ウ": "発注者とIT アウトソーシングサービス提供者との間で、サービスの品質について合意した文書のこと",
      "エ": "ビジネスプロセスの構成要素とそれを支援する IT 基盤を、ソフトウェア部品であるサービスとして提供するシステムアーキテクチャのこと"
    },
    "answer": "エ",
    "explanation": "SOAでは、業務機能を明確なインタフェースを持つサービスとして分離し、サービスの組合せで業務を実現します。複数の業務で同じ機能を再利用しやすくなります。",
    "choiceExplanations": {
      "ア": "既存の業務プロセスを抜本的に作り直すBPRの説明です。",
      "イ": "基幹業務の資源を全社で統合して扱うERPの説明です。",
      "ウ": "利用者側とサービス提供者との品質の合意はSLAです。",
      "エ": "独立したサービスを組み合わせてビジネスプロセスを構成するアーキテクチャです。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2016h-am1-q25",
    "exam": "pm",
    "session": "am1",
    "year": 2016,
    "season": "spring",
    "qNumber": 25,
    "type": "multiple-choice",
    "category": "開発技術",
    "topicTags": [],
    "difficulty": 3,
    "question": "表は、ビジネスプロセスを UML で記述する際に使用される図法とその用途を示している。表中のbに相当する図法はどれか。ここで、ア〜エは、a~d のいずれかに該当する。\n\n| 図法 | 記述用途 |\n| --- | --- |\n| a | モデル要素の型、内部構造、他のモデル要素との関連を記述する。 |\n| b | システムが提供する機能単位と利用者との関連を記述する。 |\n| c | イベントの反応としてオブジェクトの状態遷移を記述する。 |\n| d | オブジェクト間のメッセージの交信と相互作用を記述する。 |",
    "choices": {
      "ア": "クラス図",
      "イ": "コラボレーション図",
      "ウ": "ステートチャート図",
      "エ": "ユースケース図"
    },
    "answer": "エ",
    "explanation": "表のbは、システムが提供する機能を利用者や外部システムと結び付ける図です。ユースケース図では、アクターと利用されるユースケースを線で結んで表します。",
    "choiceExplanations": {
      "ア": "クラスの型や構造、クラス同士の関係を表すのでaです。",
      "イ": "オブジェクト間でどのようなメッセージが交わされるかを表すのでdです。",
      "ウ": "イベントへの反応で状態がどう変化するかを表すのでcです。",
      "エ": "アクターが使う機能を、ユースケースとの関係として表すのでbです。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2016h-am1-q26",
    "exam": "pm",
    "session": "am1",
    "year": 2016,
    "season": "spring",
    "qNumber": 26,
    "type": "multiple-choice",
    "category": "経営戦略",
    "topicTags": [],
    "difficulty": 3,
    "question": "企業の競争戦略におけるチャレンジャ戦略はどれか。",
    "choices": {
      "ア": "上位企業の市場シェアを奪うことを目標に、製品、サービス、販売促進,流通チャネルなどのあらゆる面での差別化戦略をとる。",
      "イ": "潜在的な需要がありながら、大手企業が参入してこないような専門特化した市場に、限られた経営資源を集中する。",
      "ウ": "目標とする企業の戦略を観察し、迅速に模倣することで、開発や広告のコストを抑制し、市場での存続を図る。",
      "エ": "利潤,名声の維持・向上と最適市場シェアの確保を目標として,市場内の全ての顧客をターゲットにした全方位戦略をとる。"
    },
    "answer": "ア",
    "explanation": "チャレンジャは業界上位企業に対抗する立場です。製品や販売手段を差別化し、上位企業が持つ顧客やシェアを奪うことを目標にします。",
    "choiceExplanations": {
      "ア": "上位企業からのシェア獲得を目的に、複数の手段で差別化しています。",
      "イ": "狭く特化した市場へ経営資源を集中するニッチャの戦略です。",
      "ウ": "先行企業を模倣して費用を抑え、市場に残るフォロワの戦略です。",
      "エ": "シェアや名声を維持し、市場全体を対象とするリーダの戦略です。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2016h-am1-q27",
    "exam": "pm",
    "session": "am1",
    "year": 2016,
    "season": "spring",
    "qNumber": 27,
    "type": "multiple-choice",
    "category": "経営戦略",
    "topicTags": [],
    "difficulty": 3,
    "question": "売り手側でのマーケティング要素 4Pは、買い手側での要素 4C に対応するという考え方がある。4Pの一つであるプロモーションに対応する 4C の構成要素はどれか。",
    "choices": {
      "ア": "顧客価値(Customer Value)",
      "イ": "顧客コスト (Customer Cost)",
      "ウ": "コミュニケーション (Communication)",
      "エ": "利便性(Convenience)"
    },
    "answer": "ウ",
    "explanation": "4Pのプロモーションは売り手が認知や購買を促す活動です。買い手側から見ると、情報を得たり対話したりする接点なので、4Cのコミュニケーションに当たります。",
    "choiceExplanations": {
      "ア": "顧客価値は、買い手が製品やサービスから得る価値で、Productに対応します。",
      "イ": "顧客コストは価格や利用のために負担する費用で、Priceに対応します。",
      "ウ": "売り手の販促を、顧客との情報のやり取りとして捉えた要素です。",
      "エ": "利便性は入手や利用のしやすさで、流通・配置を表すPlaceに対応します。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2016h-am1-q28",
    "exam": "pm",
    "session": "am1",
    "year": 2016,
    "season": "spring",
    "qNumber": 28,
    "type": "multiple-choice",
    "category": "経営戦略",
    "topicTags": [],
    "difficulty": 3,
    "question": "製品開発のスピードアップ手法を次の a~d に分類した場合,bに相当するものはどれか。ここで、ア〜エは、a~dのいずれかに該当する。\n\n| 経営資源の確保 | 技術的アプローチ | 組織的アプローチ |\n| --- | --- | --- |\n| 組織内から | a | b |\n| 組織外から | c | d |",
    "choices": {
      "ア": "CAD, CAM, CAEなど既に一部利用しているツールの積極的な活用",
      "イ": "消費者ニーズを調査し、製品開発につなげるための市場調査会社の活用",
      "ウ": "設計部門と生産部門の作業を並列に進めるコンカレントエンジニアリング",
      "エ": "大学との共同研究開発や、同業他社からの技術導入"
    },
    "answer": "ウ",
    "explanation": "図のbは、社内の経営資源を使う組織的アプローチです。ウのコンカレントエンジニアリングでは、設計部門と生産部門が前の工程の完了を待たず情報を共有し、作業を並行させます。",
    "choiceExplanations": {
      "ア": "社内のツールを積極活用するので、組織内からの技術的アプローチaです。",
      "イ": "外部の市場調査会社という組織を使うためdです。",
      "ウ": "社内の設計と生産の進め方を変える組織的アプローチなのでbです。",
      "エ": "大学との研究や他社技術の導入は、社外の技術的な資源を使うcです。"
    },
    "hasImage": true,
    "imageUrls": [
      "/questions/ipa-archive/2016h28h_koudo_am1-q28.webp"
    ],
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2016h-am1-q29",
    "exam": "pm",
    "session": "am1",
    "year": 2016,
    "season": "spring",
    "qNumber": 29,
    "type": "multiple-choice",
    "category": "企業と法務",
    "topicTags": [],
    "difficulty": 3,
    "question": "内閣府によって取りまとめられた“仕事と生活の調和(ワーク・ライフ・バランス)憲章”及び“仕事と生活の調和推進のための行動指針”では、目指すべき社会の姿ごとに、その実現に向けた指標を設けている。次の表の cに当てはまるものはどれか。\n\n目指すべき社会の姿ごとの実現に向けた指標の例\n\n| 目指すべき社会の姿 | 実現に向けた指標の例 |\n| --- | --- |\n| a | 就業率／時間当たり労働生産性の伸び率／フリータの数 |\n| b | 労働時間等の課題について労使が話合いの機会を設けていると回答した企業の割合／週労働時間60時間以上の雇用者の割合／メンタルヘルスケアに取り組んでいる事業所の割合 |\n| c | 在宅型テレワーカの数／短時間勤務を選択できる事業所の割合／男性の育児休業取得率 |",
    "choices": {
      "ア": "健康で豊かな生活のための時間が確保できる社会",
      "イ": "個々の社員のキャリア形成を企業が支援可能な社会",
      "ウ": "就労による経済的自立が可能な社会",
      "エ": "多様な働き方・生き方が選択できる社会"
    },
    "answer": "エ",
    "explanation": "cの指標は在宅勤務や短時間勤務、育児休業など、生活事情に合わせて仕事の仕方を選べるかを見るものです。このため「多様な働き方・生き方が選択できる社会」に対応します。",
    "choiceExplanations": {
      "ア": "長時間労働の状況やメンタルヘルスへの取組が並ぶbに対応します。",
      "イ": "表には企業によるキャリア形成支援を直接測る指標が挙げられていません。",
      "ウ": "就業率やフリータ数を指標にするaに対応します。",
      "エ": "勤務場所や勤務時間、休業の選択肢の広さを測る指標と合います。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  },
  {
    "id": "pm-2016h-am1-q30",
    "exam": "pm",
    "session": "am1",
    "year": 2016,
    "season": "spring",
    "qNumber": 30,
    "type": "multiple-choice",
    "category": "企業と法務",
    "topicTags": [],
    "difficulty": 3,
    "question": "個人情報保護法で保護される個人情報の条件はどれか。",
    "choices": {
      "ア": "企業が管理している顧客に関する情報に限られる。",
      "イ": "個人が秘密にしているプライバシに関する情報に限られる。",
      "ウ": "生存している個人に関する情報に限られる。",
      "エ": "日本国籍を有する個人に関する情報に限られる。"
    },
    "answer": "ウ",
    "explanation": "設問で問う法律上の個人情報は、まず生存する個人に関する情報です。そのうち氏名などで特定の個人を識別できる情報には、容易に他の情報と照合して識別できる場合も含まれます。",
    "choiceExplanations": {
      "ア": "顧客に限らず、従業員などに関する情報も要件を満たせば該当します。",
      "イ": "本人が秘密にしていることは要件ではなく、公開された情報でも識別できれば該当し得ます。",
      "ウ": "生存する個人に関する情報であることが法律上の条件です。",
      "エ": "国籍によって保護対象を日本国籍の人だけに限定していません。"
    },
    "hasImage": false,
    "sourcePdfUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_qs.pdf",
    "sourceAnswerUrl": "https://www.ipa.go.jp/shiken/mondai-kaiotu/gmcbt8000000gn5o-att/2016h28h_koudo_am1_ans.pdf",
    "license": "IPA-public"
  }
];
