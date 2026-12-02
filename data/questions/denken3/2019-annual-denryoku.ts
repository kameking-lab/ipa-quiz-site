import type { Question } from "@/lib/questions/types";

export const DENKEN3_2019_DENRYOKU: Question[] = [
  {
    "id": "denken3-2019-annual-denryoku-q1",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2019,
    "season": "annual",
    "qNumber": 1,
    "type": "multiple-choice",
    "category": "電力",
    "topicTags": [
      "水力発電機とポンプ水車"
    ],
    "difficulty": 3,
    "question": "問1　水力発電機とポンプ水車",
    "choices": {
      "ア": "原本の(1)",
      "イ": "原本の(2)",
      "ウ": "原本の(3)",
      "エ": "原本の(4)",
      "オ": "原本の(5)"
    },
    "answer": "ウ",
    "officialAnswerNumber": "3",
    "explanation": "揚水発電所は、水を上の池にくみ上げ、発電するときは下へ流して水車を回します。ポンプ水車式は1台の回転機械をポンプと水車に兼用します。別々の水車とポンプを同じ軸につなぐのはタンデム式なので、これをポンプ水車式とした原本の(3)が誤りです。(1)の案内羽根は流量と出力を調整します。(2)の比速度は同じ出力で高落差のフランシス水車ほど小さくなります。(4)の水車発電機は突極形の同期発電機が多く、(5)の調速機と自動電圧調整器はそれぞれ回転速度と電圧を保ちます。",
    "explanationCoverage": "official-summary",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2019-annual-denryoku/p04.webp"
    ],
    "imageAltTexts": [
      "第三種電気主任技術者試験 2019年9月1日 電力 問1 水力発電機とポンプ水車（問題冊子 PDF 4ページ）"
    ],
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_q02.pdf#page=4",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_a01.pdf",
    "sourceAttribution": "出典：一般財団法人電気技術者試験センター「2019年9月1日 第三種電気主任技術者試験 電力」問題・試験解答。",
    "license": "ECEE-educational-reuse"
  },
  {
    "id": "denken3-2019-annual-denryoku-q2",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2019,
    "season": "annual",
    "qNumber": 2,
    "type": "multiple-choice",
    "category": "電力",
    "topicTags": [
      "水車の構造と反動・衝動"
    ],
    "difficulty": 3,
    "question": "次の文章は，水車の構造と特徴についての記述である。\n（ア）を持つ流水がランナに流入し，ここから出るときの反動力により回転する水車を反動水車という。（イ）は，ケーシング（渦形室）からランナに流入した水がランナを出るときに軸方向に向きを変えるように水の流れをつくる水車である。一般に，落差40 m～500 mの中高落差用に用いられている。\nプロペラ水車ではランナを通過する流水が軸方向である。ランナには扇風機のような羽根がついている。流量が多く低落差の発電所で使用される。（ウ）はプロペラ水車の羽根を可動にしたもので，流量の変化に応じて羽根の角度を変えて効率がよい運転ができる。\n一方，水の落差による（ア）を（エ）に変えてその流水をランナに作用させる構造のものが衝動水車である。（オ）は，水圧管路に導かれた流水が，ノズルから噴射されてランナバケットに当たり，このときの衝動力でランナが回転する水車である。高落差で流量の比較的少ない地点に用いられる。\n上記の記述中の空白箇所（ア），（イ），（ウ），（エ）及び（オ）に当てはまる組合せとして，正しいものを次の（1）～（5）のうちから一つ選べ。",
    "choices": {
      "ア": "（ア） 圧力水頭　（イ） フランシス水車　（ウ） カプラン水車　（エ） 速度水頭　（オ） ペルトン水車",
      "イ": "（ア） 速度水頭　（イ） ペルトン水車　（ウ） フランシス水車　（エ） 圧力水頭　（オ） カプラン水車",
      "ウ": "（ア） 圧力水頭　（イ） カプラン水車　（ウ） ペルトン水車　（エ） 速度水頭　（オ） フランシス水車",
      "エ": "（ア） 速度水頭　（イ） フランシス水車　（ウ） カプラン水車　（エ） 圧力水頭　（オ） ペルトン水車",
      "オ": "（ア） 圧力水頭　（イ） ペルトン水車　（ウ） フランシス水車　（エ） 速度水頭　（オ） カプラン水車"
    },
    "answer": "ア",
    "officialAnswerNumber": "1",
    "explanation": "水頭は水の持つエネルギーを高さに換算した量です。反動水車では圧力水頭を持った水が羽根車に入り、例えばフランシス水車では、水が外周から入って向きを軸方向に変えます。プロペラ水車に流量に合わせて角度を変えられる羽根を付けたのがカプラン水車です。衝動水車ではノズルで水の圧力水頭を速度水頭に変え、速い水を羽根の受け皿に当てます。高落差で流量が少ない場所に使うペルトン水車がこの例なので、アです。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_q02.pdf#page=5",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_a01.pdf",
    "sourceAttribution": "出典：一般財団法人電気技術者試験センター「2019年9月1日 第三種電気主任技術者試験 電力」問題・試験解答。",
    "license": "ECEE-educational-reuse"
  },
  {
    "id": "denken3-2019-annual-denryoku-q3",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2019,
    "season": "annual",
    "qNumber": 3,
    "type": "multiple-choice",
    "category": "電力",
    "topicTags": [
      "汽力発電の熱効率"
    ],
    "difficulty": 3,
    "question": "汽力発電所における熱効率向上方法として，正しいものを次の（1）～（5）のうちから一つ選べ。",
    "choices": {
      "ア": "タービン入口蒸気として，極力，温度が低く，圧力が低いものを採用する。",
      "イ": "復水器の真空度を高くすることで蒸気はタービン内で十分に膨張して，タービンの羽根車に大きな回転力を与える。",
      "ウ": "節炭器を設置し，排ガス温度を上昇させる。",
      "エ": "高圧タービンから出た湿り飽和蒸気をボイラで再熱させないようにする。",
      "オ": "高圧及び低圧のタービンから蒸気を一部取り出し，給水加熱器に導いて給水を加熱させ，復水器に捨てる熱量を増加させる。"
    },
    "answer": "イ",
    "officialAnswerNumber": "2",
    "explanation": "汽力発電所では蒸気が膨張してタービンを回します。出口の復水器の真空度を高くすると出口圧力が下がり、蒸気がより大きく膨張して仕事を多く取り出せるのでイが正しい記述です。アのように入口の温度と圧力を低くするのは効率向上の方向と逆です。ウの節炭器は排ガスの熱を給水に移し、排ガス温度を下げます。エの再熱は蒸気の湿りを抑えつつ効率を高めます。オの給水加熱は取り出した蒸気の熱を再利用し、復水器から捨てる熱を減らす方向に働きます。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_q02.pdf#page=6",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_a01.pdf",
    "sourceAttribution": "出典：一般財団法人電気技術者試験センター「2019年9月1日 第三種電気主任技術者試験 電力」問題・試験解答。",
    "license": "ECEE-educational-reuse"
  },
  {
    "id": "denken3-2019-annual-denryoku-q4",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2019,
    "season": "annual",
    "qNumber": 4,
    "type": "multiple-choice",
    "category": "電力",
    "topicTags": [
      "質量欠損と発生エネルギー"
    ],
    "difficulty": 3,
    "question": "問4　質量欠損と発生エネルギー",
    "choices": {
      "ア": "原本の(1)",
      "イ": "原本の(2)",
      "ウ": "原本の(3)",
      "エ": "原本の(4)",
      "オ": "原本の(5)"
    },
    "answer": "エ",
    "officialAnswerNumber": "4",
    "explanation": "質量欠損は、核分裂の前後で減った質量です。設問の1 gは0.001 kgで、減る割合0.09％は0.0009なので、質量の差は0.001×0.0009＝9×10⁻⁷ kgです。これを質量とエネルギーの関係E＝mc²に入れると、9×10⁻⁷×(3.0×10⁸)²＝8.1×10¹⁰ J、つまり8.1×10⁷ kJです。石炭1 kgが出す熱2.51×10⁴ kJで割ると約3,227 kgです。最も近い3,200 kgは原本の(4)です。％、g、Jをそれぞれ比、kg、kJにそろえて計算します。",
    "explanationCoverage": "official-summary",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2019-annual-denryoku/p07.webp"
    ],
    "imageAltTexts": [
      "第三種電気主任技術者試験 2019年9月1日 電力 問4 質量欠損と発生エネルギー（問題冊子 PDF 7ページ）"
    ],
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_q02.pdf#page=7",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_a01.pdf",
    "sourceAttribution": "出典：一般財団法人電気技術者試験センター「2019年9月1日 第三種電気主任技術者試験 電力」問題・試験解答。",
    "license": "ECEE-educational-reuse"
  },
  {
    "id": "denken3-2019-annual-denryoku-q5",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2019,
    "season": "annual",
    "qNumber": 5,
    "type": "multiple-choice",
    "category": "電力",
    "topicTags": [
      "コンバインドサイクル発電"
    ],
    "difficulty": 3,
    "question": "問5　コンバインドサイクル発電",
    "choices": {
      "ア": "原本の(1)",
      "イ": "原本の(2)",
      "ウ": "原本の(3)",
      "エ": "原本の(4)",
      "オ": "原本の(5)"
    },
    "answer": "ア",
    "officialAnswerNumber": "1",
    "explanation": "コンバインドサイクルは、ガスタービンを出た熱い排ガスを捨てる前に、別の蒸気タービンでも発電に使う方式です。排ガスは排熱回収ボイラで水に熱を渡して煙突へ向かい、蒸気タービンを通るのはボイラでできた蒸気です。燃焼ガスも蒸気タービンを通るとした原本の(1)が誤りです。(2)の起動や出力の調整がしやすいこと、(3)の冷却水が少ないこと、(4)のガスタービン入口温度を上げると効率が上がること、(5)の台数調整で部分負荷時の効率低下を抑えることは、この方式の特徴です。",
    "explanationCoverage": "official-summary",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2019-annual-denryoku/p08.webp"
    ],
    "imageAltTexts": [
      "第三種電気主任技術者試験 2019年9月1日 電力 問5 コンバインドサイクル発電（問題冊子 PDF 8ページ）"
    ],
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_q02.pdf#page=8",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_a01.pdf",
    "sourceAttribution": "出典：一般財団法人電気技術者試験センター「2019年9月1日 第三種電気主任技術者試験 電力」問題・試験解答。",
    "license": "ECEE-educational-reuse"
  },
  {
    "id": "denken3-2019-annual-denryoku-q6",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2019,
    "season": "annual",
    "qNumber": 6,
    "type": "multiple-choice",
    "category": "電力",
    "topicTags": [
      "ガス絶縁開閉装置"
    ],
    "difficulty": 3,
    "question": "ガス絶縁開閉装置に関する記述として，誤っているものを次の（1）～（5）のうちから一つ選べ。",
    "choices": {
      "ア": "ガス絶縁開閉装置の充電部を支持するスペーサにはエポキシ等の樹脂が用いられる。",
      "イ": "ガス絶縁開閉装置の絶縁ガスは，大気圧以下のSF₆ガスである。",
      "ウ": "ガス絶縁開閉装置の金属容器内部に，金属異物が混入すると，絶縁性能が低下することがあるため，製造時や据え付け時には，金属異物が混入しないよう，細心の注意が払われる。",
      "エ": "我が国では，ガス絶縁開閉装置の保守や廃棄の際，絶縁ガスの大部分は回収されている。",
      "オ": "絶縁性能の高いガスを用いることで装置を小形化でき，気中絶縁の装置を用いた変電所と比較して，変電所の体積と面積を大幅に縮小できる。"
    },
    "answer": "イ",
    "officialAnswerNumber": "2",
    "explanation": "ガス絶縁開閉装置では、電圧がかかる部分を接地した金属容器に収め、ガスで絶縁します。出題されたSF₆を使う方式は、密閉容器に大気圧より高い圧力でガスを封入するので、大気圧以下としたイが誤りです。アのエポキシなどのスペーサは充電部を支え、ウの金属異物は周囲の電界を強めて絶縁性能を下げることがあります。エのように保守や廃棄の際にガスを回収します。オの小形化は、ガスの高い絶縁性能により電気が流れる部分同士の距離を短くできるためです。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_q02.pdf#page=9",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_a01.pdf",
    "sourceAttribution": "出典：一般財団法人電気技術者試験センター「2019年9月1日 第三種電気主任技術者試験 電力」問題・試験解答。",
    "license": "ECEE-educational-reuse"
  },
  {
    "id": "denken3-2019-annual-denryoku-q7",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2019,
    "season": "annual",
    "qNumber": 7,
    "type": "multiple-choice",
    "category": "電力",
    "topicTags": [
      "変電所の変圧と調相"
    ],
    "difficulty": 3,
    "question": "次の文章は，変電所の主な役割と用途上の分類に関する記述である。\n変電所は，主に送電効率向上のための昇圧や需要家が必要とする電圧への降圧を行うが，進相コンデンサや（ア）などの調相設備や，変圧器のタップ切り換えなどを用い，需要地における負荷の変化に対応するための（イ）調整の役割も担っている。また，送変電設備の局所的な過負荷運転を避けるためなどの目的で，開閉装置により系統切り換えを行って（ウ）を調整する。さらに，送電線において，短絡又は地絡事故が生じた場合，事故回線を切り離すことで事故の波及を防ぐ系統保護の役割も担っている。\n変電所は，用途の面から，送電用変電所，配電用変電所などに分類されるが，東日本と西日本の間の連系に用いられる（エ）や北海道と本州の間の連系に用いられる（オ）も変電所の一種として分類されることがある。\n上記の記述中の空白箇所（ア），（イ），（ウ），（エ）及び（オ）に当てはまる組合せとして，正しいものを次の（1）～（5）のうちから一つ選べ。",
    "choices": {
      "ア": "（ア） 分路リアクトル　（イ） 電圧　（ウ） 電力潮流　（エ） 周波数変換所　（オ） 電気鉄道用変電所",
      "イ": "（ア） 負荷開閉器　（イ） 周波数　（ウ） 無効電力　（エ） 自家用変電所　（オ） 中間開閉所",
      "ウ": "（ア） 分路リアクトル　（イ） 電圧　（ウ） 電力潮流　（エ） 周波数変換所　（オ） 交直変換所",
      "エ": "（ア） 負荷時電圧調整器　（イ） 周波数　（ウ） 無効電力　（エ） 自家用変電所　（オ） 電気鉄道用変電所",
      "オ": "（ア） 負荷時電圧調整器　（イ） 周波数　（ウ） 有効電力　（エ） 中間開閉所　（オ） 交直変換所"
    },
    "answer": "ウ",
    "officialAnswerNumber": "3",
    "explanation": "変電所は変圧器で電圧を上げ下げするほか、必要に応じて電圧と電力の流れ方を調整します。進相コンデンサや分路リアクトルは無効電力を調整して電圧を保ちます。開閉装置で回線のつなぎ方を変えると、どの回線をどれだけ電力が流れるかという電力潮流が変わります。東日本と西日本では周波数が異なるため周波数変換所を用います。出題時の北海道と本州の連系では直流で送る区間があり、交流と直流を変換する交直変換所を使います。組合せはウです。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_q02.pdf#page=10",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_a01.pdf",
    "sourceAttribution": "出典：一般財団法人電気技術者試験センター「2019年9月1日 第三種電気主任技術者試験 電力」問題・試験解答。",
    "license": "ECEE-educational-reuse"
  },
  {
    "id": "denken3-2019-annual-denryoku-q8",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2019,
    "season": "annual",
    "qNumber": 8,
    "type": "multiple-choice",
    "category": "電力",
    "topicTags": [
      "三相系統の短絡"
    ],
    "difficulty": 3,
    "question": "図1のように，定格電圧66 kVの電源から三相変圧器を介して二次側に遮断器が接続された三相平衡系統がある。三相変圧器は定格容量7.5 MV・A，変圧比66 kV/6.6 kV，百分率インピーダンスが自己容量基準で9.5%である。また，三相変圧器一次側から電源側をみた百分率インピーダンスは基準容量10 MV・Aで1.9%である。過電流継電器（OCR）は変流比1 000 A/5 Aの計器用変流器（CT）の二次側に接続されており，整定タップ電流値5 A，タイムレバー位置1に整定されている。図1のF点で三相短絡事故が発生したとき，過電流継電器の動作時間［s］として，最も近いものを次の（1）～（5）のうちから一つ選べ。\nただし，三相変圧器二次側からF点までのインピーダンス及び負荷は無視する。また，過電流継電器の動作時間は図2の限時特性に従い，計器用変流器の磁気飽和は考慮しないものとする。",
    "choices": {
      "ア": "0.29",
      "イ": "0.34",
      "ウ": "0.38",
      "エ": "0.46",
      "オ": "0.56"
    },
    "answer": "ウ",
    "officialAnswerNumber": "3",
    "explanation": "百分率インピーダンスは、電流を妨げる程度を一定の容量を基準に表した値です。変圧器を電源と同じ10 MVA基準にすると9.5×10/7.5≒12.67％で、電源の1.9％を加えて14.57％です。二次側の基準電流は10/(√3×6.6)≒0.875 kAなので、短絡時は0.875/0.1457≒6.00 kAです。CTは1,000 Aを5 Aに変えるので、継電器へは約30 A、整定5 Aの6倍が流れます。図のレバー位置10では6倍のとき約3.8秒です。指定の位置1ではその1/10の0.38秒となりウです。",
    "explanationCoverage": "official-summary",
    "hasImage": true,
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_q02.pdf#page=12",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_a01.pdf",
    "sourceAttribution": "出典：一般財団法人電気技術者試験センター「2019年9月1日 第三種電気主任技術者試験 電力」問題・試験解答。",
    "license": "ECEE-educational-reuse",
    "imageUrls": [
      "/questions/denken3/transcribed/2019-annual-denryoku-q8-1.webp",
      "/questions/denken3/transcribed/2019-annual-denryoku-q8-2.webp"
    ],
    "imageAltTexts": [
      "図1　電源、三相変圧器、遮断器、計器用変流器、過電流継電器と短絡点Fの系統図",
      "図2　過電流継電器の限時特性。横軸は整定タップ電流の倍数、縦軸は動作時間［s］。タイムレバー位置10"
    ]
  },
  {
    "id": "denken3-2019-annual-denryoku-q9",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2019,
    "season": "annual",
    "qNumber": 9,
    "type": "multiple-choice",
    "category": "電力",
    "topicTags": [
      "架空送電線路の構成"
    ],
    "difficulty": 3,
    "question": "架空送電線路の構成部品に関する記述として，誤っているものを次の（1）～（5）のうちから一つ選べ。",
    "choices": {
      "ア": "鋼心アルミより線は，アルミ線を使用することで質量を小さくし，これによる強度の不足を，鋼心を用いることで補ったものである。",
      "イ": "電線の微風振動やギャロッピングを抑制するために，電線にダンパを取り付け，振動エネルギーを吸収する方法がとられる。",
      "ウ": "がいしは，電線と鉄塔などの支持物との間を絶縁するために使用する。雷撃などの異常電圧による絶縁破壊は，がいし内部で起こるように設計されている。",
      "エ": "送電線やがいしを雷撃などの異常電圧から保護するための設備に架空地線がある。架空地線には，光ファイバを内蔵し電力用通信線として使用されるものもある。",
      "オ": "架空送電線におけるねん架とは，送電線各相の作用インダクタンスと作用静電容量を平衡させるために行われるもので，ジャンパ線を用いて電線の配置を入れ替えることができる。"
    },
    "answer": "ウ",
    "officialAnswerNumber": "3",
    "explanation": "がいしは電線を鉄塔から絶縁したまま支える部品です。雷で異常に高い電圧が生じたときは、がいし内部が壊れるより先に、外部の空気中で放電させてがいしを守るよう設計するため、ウが誤りです。アの鋼心アルミより線は軽さをアルミで、強さを鋼心で得ます。イのダンパは振動のエネルギーを吸収します。エの架空地線は雷を受け、光ファイバを内蔵する形式もあります。オのねん架は相ごとの電線の位置を入れ替えて電気的な性質の偏りを減らします。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_q02.pdf#page=14",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_a01.pdf",
    "sourceAttribution": "出典：一般財団法人電気技術者試験センター「2019年9月1日 第三種電気主任技術者試験 電力」問題・試験解答。",
    "license": "ECEE-educational-reuse"
  },
  {
    "id": "denken3-2019-annual-denryoku-q10",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2019,
    "season": "annual",
    "qNumber": 10,
    "type": "multiple-choice",
    "category": "電力",
    "topicTags": [
      "コロナ放電と電力損失"
    ],
    "difficulty": 3,
    "question": "次の文章は，コロナ損に関する記述である。\n送電線に高電圧が印加され，（ア）がある程度以上になると，電線からコロナ放電が発生する。コロナ放電が発生するとコロナ損と呼ばれる電力損失が生じる。そこで，コロナ放電の発生を抑えるために，電線の実効的な直径を（イ）するために（ウ）する，線間距離を（エ）する，などの対策がとられている。コロナ放電は，気圧が（オ）なるほど起こりやすくなる。\n上記の記述中の空白箇所（ア），（イ），（ウ），（エ）及び（オ）に当てはまる組合せとして，正しいものを次の（1）～（5）のうちから一つ選べ。",
    "choices": {
      "ア": "（ア） 電流密度　（イ） 大きく　（ウ） 単導体化　（エ） 大きく　（オ） 低く",
      "イ": "（ア） 電線表面の電界強度　（イ） 大きく　（ウ） 多導体化　（エ） 大きく　（オ） 低く",
      "ウ": "（ア） 電流密度　（イ） 小さく　（ウ） 単導体化　（エ） 小さく　（オ） 高く",
      "エ": "（ア） 電線表面の電界強度　（イ） 小さく　（ウ） 単導体化　（エ） 大きく　（オ） 低く",
      "オ": "（ア） 電線表面の電界強度　（イ） 大きく　（ウ） 多導体化　（エ） 小さく　（オ） 高く"
    },
    "answer": "イ",
    "officialAnswerNumber": "2",
    "explanation": "電線の表面で電界が強くなると、周囲の空気に電気が流れやすくなってコロナ放電が起きます。このとき電力の一部が失われます。1相を複数本の導体で構成する多導体化で見かけの直径を大きくし、相の間隔も広くすると、表面に電界が集中しにくくなります。また、気圧が低いほど空気の絶縁が弱くなり、放電が起きやすくなります。電界強度、大きく、多導体化、間隔を大きく、気圧が低くの組合せはイです。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_q02.pdf#page=15",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_a01.pdf",
    "sourceAttribution": "出典：一般財団法人電気技術者試験センター「2019年9月1日 第三種電気主任技術者試験 電力」問題・試験解答。",
    "license": "ECEE-educational-reuse"
  },
  {
    "id": "denken3-2019-annual-denryoku-q11",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2019,
    "season": "annual",
    "qNumber": 11,
    "type": "multiple-choice",
    "category": "電力",
    "topicTags": [
      "電力ケーブルの布設方式"
    ],
    "difficulty": 3,
    "question": "問11　電力ケーブルの布設方式",
    "choices": {
      "ア": "原本の(1)",
      "イ": "原本の(2)",
      "ウ": "原本の(3)",
      "エ": "原本の(4)",
      "オ": "原本の(5)"
    },
    "answer": "エ",
    "officialAnswerNumber": "4",
    "explanation": "直接埋設式は、ケーブルを保護用のトラフなどに入れて埋める方法です。初めの工期と費用を抑えやすい一方、後で増設や交換をするためには地面を掘り直す必要があり、復旧も簡単ではありません。増設や復旧が容易とした原本の(4)が誤りです。管路式は埋設した管にマンホールからケーブルを通せます。暗きょ式は地下の通路や共同溝にケーブルを収めるため、条数が多い場合にも使えます。管路に何本も収めると放熱が難しくなり、送電容量が下がる場合があります。",
    "explanationCoverage": "official-summary",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2019-annual-denryoku/p16.webp"
    ],
    "imageAltTexts": [
      "第三種電気主任技術者試験 2019年9月1日 電力 問11 電力ケーブルの布設方式（問題冊子 PDF 16ページ）"
    ],
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_q02.pdf#page=16",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_a01.pdf",
    "sourceAttribution": "出典：一般財団法人電気技術者試験センター「2019年9月1日 第三種電気主任技術者試験 電力」問題・試験解答。",
    "license": "ECEE-educational-reuse"
  },
  {
    "id": "denken3-2019-annual-denryoku-q12",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2019,
    "season": "annual",
    "qNumber": 12,
    "type": "multiple-choice",
    "category": "電力",
    "topicTags": [
      "単相3線式の接地"
    ],
    "difficulty": 3,
    "question": "配電線路に用いられる電気方式に関する記述として，誤っているものを次の（1）～（5）のうちから一つ選べ。",
    "choices": {
      "ア": "単相2線式は，一般住宅や商店などに配電するのに用いられ，低圧側の1線を接地する。",
      "イ": "単相3線式は，変圧器の低圧巻線の両端と中点から合計3本の線を引き出して低圧巻線の両端から引き出した線の一方を接地する。",
      "ウ": "単相3線式は，変圧器の低圧巻線の両端と中点から3本の線で2種類の電圧を供給する。",
      "エ": "三相3線式は，高圧配電線路と低圧配電線路のいずれにも用いられる方式で，電源用変圧器の結線には一般的にΔ結線とV結線のいずれかが用いられる。",
      "オ": "三相4線式は，電圧線の3線と接地した中性線の4本の線を用いる方式である。"
    },
    "answer": "イ",
    "officialAnswerNumber": "2",
    "explanation": "単相3線式では、変圧器の低圧巻線の両端と中央から3本を引き出し、接地するのは中央の中性線です。巻線の端を接地するとしたイが誤りです。中性線と各外線の間から100 V、二つの外線の間から200 Vを得るのがウの例です。アの単相2線式は電線2本のうち1本を接地します。エの三相3線式はΔ結線やV結線で供給でき、オの三相4線式は3本の電圧線に接地した中性線を加えた方式です。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_q02.pdf#page=17",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_a01.pdf",
    "sourceAttribution": "出典：一般財団法人電気技術者試験センター「2019年9月1日 第三種電気主任技術者試験 電力」問題・試験解答。",
    "license": "ECEE-educational-reuse"
  },
  {
    "id": "denken3-2019-annual-denryoku-q13",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2019,
    "season": "annual",
    "qNumber": 13,
    "type": "multiple-choice",
    "category": "電力",
    "topicTags": [
      "張力のベクトル合成"
    ],
    "difficulty": 3,
    "question": "図に示すように，電線A，Bの張力を，支持物を介して支線で受けている。電線A，Bの張力の大きさは等しく，その値をTとする。支線に加わる張力T₁は電線張力Tの何倍か。最も近いものを次の（1）～（5）のうちから一つ選べ。\nなお，支持物は地面に垂直に立てられており，各電線は支線の取付け高さと同じ高さに取付けられている。また，電線A，Bは地面に水平に張られているものとし，電線A，B及び支線の自重は無視する。",
    "choices": {
      "ア": "1/2",
      "イ": "√2/2",
      "ウ": "√2",
      "エ": "2",
      "オ": "2√2"
    },
    "answer": "オ",
    "officialAnswerNumber": "5",
    "explanation": "平面図を見ると、電線AとBには直角の二方向に同じ大きさTの張力が働きます。二つを合わせた力は直角三角形の斜辺に当たるので√(T²＋T²)＝√2Tです。支線は斜め下に伸び、鉛直と30°をなすため、地面に平行な成分はT₁sin30°＝T₁/2です。この水平成分が電線の合力と釣り合うので、T₁/2＝√2T、したがってT₁/T＝2√2でオです。√2は水平成分だけの比です。",
    "explanationCoverage": "official-summary",
    "hasImage": true,
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_q02.pdf#page=18",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_a01.pdf",
    "sourceAttribution": "出典：一般財団法人電気技術者試験センター「2019年9月1日 第三種電気主任技術者試験 電力」問題・試験解答。",
    "license": "ECEE-educational-reuse",
    "imageUrls": [
      "/questions/denken3/transcribed/2019-annual-denryoku-q13-1.webp"
    ],
    "imageAltTexts": [
      "電線A、Bと支線が支持物を引く方向の平面図・立体図。電線AとBは直交し、支線は支持物と30°をなす"
    ]
  },
  {
    "id": "denken3-2019-annual-denryoku-q14",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2019,
    "season": "annual",
    "qNumber": 14,
    "type": "multiple-choice",
    "category": "電力",
    "topicTags": [
      "電気絶縁材料の特性"
    ],
    "difficulty": 3,
    "question": "電気絶縁材料に関する記述として，誤っているものを次の（1）～（5）のうちから一つ選べ。",
    "choices": {
      "ア": "気体絶縁材料は，液体，固体絶縁材料と比較して，一般に電気抵抗率及び誘電率が低いため，固体絶縁材料内部にボイド（空隙，空洞）が含まれると，ボイド部での電界強度が高められやすい。",
      "イ": "気体絶縁材料は，液体，固体絶縁材料と比較して，一般に絶縁破壊強度が低いが，気圧を高めるか，真空状態とすることで絶縁破壊強度を高めることができる性質がある。",
      "ウ": "内部にボイドを含んだ固体絶縁材料では，固体絶縁材料の絶縁破壊が生じなくても，ボイド内の気体が絶縁破壊することで部分放電が発生する場合がある。",
      "エ": "固体絶縁材料は，熱や電界，機械的応力などが長時間加えられることによって，固体絶縁材料内部に微小なボイドが形成されて，部分放電が発生する場合がある。",
      "オ": "固体絶縁材料内部で部分放電が発生すると，短時間に固体絶縁材料の絶縁破壊が生じることはなくても，長時間にわたって部分放電が継続的又は断続的に発生することで，固体絶縁材料の絶縁破壊に至る場合がある。"
    },
    "answer": "ア",
    "officialAnswerNumber": "1",
    "explanation": "絶縁物の中に気泡などの空洞があると、電荷を蓄える性質を表す誘電率が周囲の固体より小さいため、空洞に電界が集中しやすくなります。気体だから電気抵抗率が一般に低いとする説明は成り立ちません。この二つを一緒に理由にしたアが誤りです。イのように気体の絶縁破壊のしにくさは圧力などで変わります。ウ・エのように空洞の中だけで部分放電が起こることがあり、長く続くとオのように絶縁物全体が傷んで絶縁破壊に至る場合があります。",
    "explanationCoverage": "official-summary",
    "hasImage": false,
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_q02.pdf#page=19",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_a01.pdf",
    "sourceAttribution": "出典：一般財団法人電気技術者試験センター「2019年9月1日 第三種電気主任技術者試験 電力」問題・試験解答。",
    "license": "ECEE-educational-reuse"
  },
  {
    "id": "denken3-2019-annual-denryoku-q15a",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2019,
    "season": "annual",
    "qNumber": 15,
    "type": "multiple-choice",
    "category": "電力",
    "topicTags": [
      "復水器の排熱とタービン出力"
    ],
    "difficulty": 3,
    "question": "問15(a)　復水器の排熱とタービン出力",
    "choices": {
      "ア": "原本の(1)",
      "イ": "原本の(2)",
      "ウ": "原本の(3)",
      "エ": "原本の(4)",
      "オ": "原本の(5)"
    },
    "answer": "ウ",
    "officialAnswerNumber": "3",
    "explanation": "タービンが1 kWhの仕事をするときに入る熱は8,000 kJです。1 kWhは1 kWを3,600秒使ったエネルギーなので、仕事は3,600 kJです。他の損失がなければ、差の8,000−3,600＝4,400 kJが冷却水へ渡ります。毎時の排熱3.1×10⁹ kJ/hを1 kWh当たりの4,400 kJで割ると、出力は約7.05×10⁵ kW＝705 MWです。最も近い700 MWの原本の(3)です。8,000 kJで直接割ると、仕事に変わった分も冷却水の熱として扱ってしまいます。",
    "explanationCoverage": "official-summary",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2019-annual-denryoku/p20.webp"
    ],
    "imageAltTexts": [
      "第三種電気主任技術者試験 2019年9月1日 電力 問15 復水器の排熱とタービン出力（問題冊子 PDF 20ページ）"
    ],
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_q02.pdf#page=20",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_a01.pdf",
    "sourceAttribution": "出典：一般財団法人電気技術者試験センター「2019年9月1日 第三種電気主任技術者試験 電力」問題・試験解答。",
    "license": "ECEE-educational-reuse",
    "part": "a"
  },
  {
    "id": "denken3-2019-annual-denryoku-q15b",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2019,
    "season": "annual",
    "qNumber": 15,
    "type": "multiple-choice",
    "category": "電力",
    "topicTags": [
      "復水器冷却水の温度上昇"
    ],
    "difficulty": 3,
    "question": "問15(b)　復水器冷却水の温度上昇",
    "choices": {
      "ア": "原本の(1)",
      "イ": "原本の(2)",
      "ウ": "原本の(3)",
      "エ": "原本の(4)",
      "オ": "原本の(5)"
    },
    "answer": "エ",
    "officialAnswerNumber": "4",
    "explanation": "水の温度を上げる熱量は、質量×比熱容量×温度差です。海水は毎秒30 m³流れ、1 m³の質量は1.1×10³ kgです。1時間に流れる質量は30×1.1×10³×3,600＝1.188×10⁸ kg/hです。毎時3.1×10⁹ kJの熱を受け取るので、温度差は3.1×10⁹÷(1.188×10⁸×4.0)≒6.52 Kです。原本の(4)の6.5 Kが最も近い値です。毎時の熱量を使うので、冷却水の質量も毎時にそろえます。",
    "explanationCoverage": "official-summary",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2019-annual-denryoku/p20.webp"
    ],
    "imageAltTexts": [
      "第三種電気主任技術者試験 2019年9月1日 電力 問15 復水器冷却水の温度上昇（問題冊子 PDF 20ページ）"
    ],
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_q02.pdf#page=20",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_a01.pdf",
    "sourceAttribution": "出典：一般財団法人電気技術者試験センター「2019年9月1日 第三種電気主任技術者試験 電力」問題・試験解答。",
    "license": "ECEE-educational-reuse",
    "part": "b"
  },
  {
    "id": "denken3-2019-annual-denryoku-q16a",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2019,
    "season": "annual",
    "qNumber": 16,
    "type": "multiple-choice",
    "category": "電力",
    "topicTags": [
      "フェランチ現象と受電端電圧"
    ],
    "difficulty": 3,
    "question": "問16(a)　フェランチ現象と受電端電圧",
    "choices": {
      "ア": "原本の(1)",
      "イ": "原本の(2)",
      "ウ": "原本の(3)",
      "エ": "原本の(4)",
      "オ": "原本の(5)"
    },
    "answer": "イ",
    "officialAnswerNumber": "2",
    "explanation": "受電端が無負荷でも、電線の静電容量に充電電流が流れます。図の1相で受電端電圧をV_rとすると、受電端側を流れる電流はj(B/2)V_rです。直列のリアクタンスjXを掛けると、送電端電圧はV_s＝V_r＋jX×j(B/2)V_r＝(1−XB/2)V_rです。X＝200、B＝0.000800を入れると係数は0.92です。線間電圧も同じ比なので受電端は66.0/0.92≒71.7 kVで、原本の(2)です。無負荷時に受電端電圧が高くなるこれをフェランチ現象と呼びます。",
    "explanationCoverage": "official-summary",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2019-annual-denryoku/p21.webp"
    ],
    "imageAltTexts": [
      "第三種電気主任技術者試験 2019年9月1日 電力 問16 フェランチ現象と受電端電圧（問題冊子 PDF 21ページ）"
    ],
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_q02.pdf#page=21",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_a01.pdf",
    "sourceAttribution": "出典：一般財団法人電気技術者試験センター「2019年9月1日 第三種電気主任技術者試験 電力」問題・試験解答。",
    "license": "ECEE-educational-reuse",
    "part": "a"
  },
  {
    "id": "denken3-2019-annual-denryoku-q16b",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2019,
    "season": "annual",
    "qNumber": 16,
    "type": "multiple-choice",
    "category": "電力",
    "topicTags": [
      "無負荷送電線の電流"
    ],
    "difficulty": 3,
    "question": "問16(b)　無負荷送電線の電流",
    "choices": {
      "ア": "原本の(1)",
      "イ": "原本の(2)",
      "ウ": "原本の(3)",
      "エ": "原本の(4)",
      "オ": "原本の(5)"
    },
    "answer": "エ",
    "officialAnswerNumber": "4",
    "explanation": "負荷がなくても、図の送電端側と受電端側の静電容量にそれぞれ充電電流が流れます。一相の電圧は線間電圧を√3で割った値です。両端の電圧は同じ位相で、送電端は66.0 kV、受電端は66.0/0.92≒71.7 kVです。各分路のアドミタンスの大きさは0.800/2＝0.400 mSで、進み向きが同じ二つの電流を足します。0.000400×(66,000＋71,700)/√3≒31.8 Aなので原本の(4)です。15.2 Aと16.6 Aはそれぞれ片側だけの値です。",
    "explanationCoverage": "official-summary",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2019-annual-denryoku/p21.webp"
    ],
    "imageAltTexts": [
      "第三種電気主任技術者試験 2019年9月1日 電力 問16 無負荷送電線の電流（問題冊子 PDF 21ページ）"
    ],
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_q02.pdf#page=21",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_a01.pdf",
    "sourceAttribution": "出典：一般財団法人電気技術者試験センター「2019年9月1日 第三種電気主任技術者試験 電力」問題・試験解答。",
    "license": "ECEE-educational-reuse",
    "part": "b"
  },
  {
    "id": "denken3-2019-annual-denryoku-q17a",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2019,
    "season": "annual",
    "qNumber": 17,
    "type": "multiple-choice",
    "category": "電力",
    "topicTags": [
      "三相配電線路の抵抗損"
    ],
    "difficulty": 3,
    "question": "問17(a)　三相配電線路の抵抗損",
    "choices": {
      "ア": "原本の(1)",
      "イ": "原本の(2)",
      "ウ": "原本の(3)",
      "エ": "原本の(4)",
      "オ": "原本の(5)"
    },
    "answer": "エ",
    "officialAnswerNumber": "4",
    "explanation": "三相負荷の有効電力は√3×線間電圧×線電流×力率です。線電流は60,000/(√3×6,600×0.8)≒6.56 Aです。線路の1線の抵抗は0.5 Ω/km×2.5 km＝1.25 Ωで、1線で電気が熱になる損失はI²Rです。3本分は3×6.56²×1.25≒161 Wです。原本の(4)です。約54 Wは1本分、力率を省くと実際より小さな電流で計算してしまいます。",
    "explanationCoverage": "official-summary",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2019-annual-denryoku/p22.webp"
    ],
    "imageAltTexts": [
      "第三種電気主任技術者試験 2019年9月1日 電力 問17 三相配電線路の抵抗損（問題冊子 PDF 22ページ）"
    ],
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_q02.pdf#page=22",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_a01.pdf",
    "sourceAttribution": "出典：一般財団法人電気技術者試験センター「2019年9月1日 第三種電気主任技術者試験 電力」問題・試験解答。",
    "license": "ECEE-educational-reuse",
    "part": "a"
  },
  {
    "id": "denken3-2019-annual-denryoku-q17b",
    "exam": "denken3",
    "session": "denryoku",
    "year": 2019,
    "season": "annual",
    "qNumber": 17,
    "type": "multiple-choice",
    "category": "電力",
    "topicTags": [
      "電圧降下率と負荷の増設"
    ],
    "difficulty": 3,
    "question": "問17(b)　電圧降下率と負荷の増設",
    "choices": {
      "ア": "原本の(1)",
      "イ": "原本の(2)",
      "ウ": "原本の(3)",
      "エ": "原本の(4)",
      "オ": "原本の(5)"
    },
    "answer": "ア",
    "officialAnswerNumber": "1",
    "explanation": "受電端6,600 Vの2.0％は132 Vなので、線間の電圧降下をここまでに抑えます。線1本の抵抗は0.5×2.5＝1.25 Ω、リアクタンスは0.2×2.5＝0.50 Ωです。力率cosφ＝0.8からsinφ＝0.6で、三相の近似式の電圧降下は√3 I(1.25×0.8＋0.50×0.6)です。132 Vに達する電流は約58.6 Aで、全負荷の有効電力は√3×6,600×58.6×0.8≒536 kWです。すでに60 kWがつながっているので、追加できるのは536−60＝476 kWの原本の(1)です。",
    "explanationCoverage": "official-summary",
    "hasImage": true,
    "imageUrls": [
      "/questions/denken3/2019-annual-denryoku/p22.webp"
    ],
    "imageAltTexts": [
      "第三種電気主任技術者試験 2019年9月1日 電力 問17 電圧降下率と負荷の増設（問題冊子 PDF 22ページ）"
    ],
    "sourcePdfUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_q02.pdf#page=22",
    "sourceAnswerUrl": "https://www.shiken.or.jp/chief/upload/20190901_ch_third_a01.pdf",
    "sourceAttribution": "出典：一般財団法人電気技術者試験センター「2019年9月1日 第三種電気主任技術者試験 電力」問題・試験解答。",
    "license": "ECEE-educational-reuse",
    "part": "b"
  }
];
