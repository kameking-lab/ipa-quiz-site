import type { Question } from "@/lib/questions/types";

export const CHUSHO_2025_D_QUESTIONS: Question[] = [
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q1",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 1,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "製品開発",
    "topicTags": [
      "コンカレントエンジニアリング",
      "CAE",
      "CAM"
    ],
    "difficulty": 3,
    "question": "製品の設計や開発の合理化に関する記述の正誤の組み合わせとして、最も適切な\n ものを下記の解答群から選べ。\n\n\n ａ　コンカレントエンジニアリングを活用することで、製品開発プロセスの統合\n  化、同時進行化を行い、開発期間を短縮した。\n ｂ　CAE を用いて、製造工程計画の策定のために、機械加工工程の自動編成およ\n  び自動手順設計を行った。\n ｃ　CAM を使うことによって、コンピュータの内部に蓄積された製品データから、\n  生産に必要な工程設計の情報を生成した。\n ｄ　デザインインの活動を実施することによって、部品の製造販売を行う業者が完\n  成品のメーカーと共同開発を行い、自社の部品をメーカーが設計する完成品に使\n  用するように働きかけた。",
    "choices": {
      "ア": "ａ：正　　ｂ：正　　ｃ：正　　ｄ：誤",
      "イ": "ａ：正　　ｂ：誤　　ｃ：正　　ｄ：正",
      "ウ": "ａ：正　　ｂ：誤　　ｃ：正　　ｄ：誤",
      "エ": "ａ：誤　　ｂ：正　　ｃ：誤　　ｄ：誤",
      "オ": "ａ：誤　　ｂ：誤　　ｃ：正　　ｄ：正"
    },
    "answer": "イ",
    "explanation": "製品を早く作るには、設計、部品の準備、生産の方法を、順番に一つずつ決める代わりに、関係者が一緒に進める方法があります。これがコンカレントエンジニアリングです。コンピュータでは、CAEは設計案の強度などの解析、CAMは設計データを製造で使う情報に変えることに使います。設計段階から部品メーカーが参加するデザインインも当てはまります。ａ・ｃ・ｄが正しいです。",
    "choiceExplanations": {
      "ア": "ａとｃは合います。ｂの工程の順序を自動で計画する機能はCAEの主な用途ではなく、ｄの共同開発を通じた部品の採用はデザインインです。",
      "イ": "ａは設計などを同時に進める活動、ｃは製造に必要な情報を作るCAM、ｄは完成品の設計に自社部品を組み入れてもらう活動として正しいです。ｂは解析用のCAEと工程計画を混同しています。",
      "ウ": "ａ・ｂ・ｃの判定は合います。ｄも、完成品を作る会社と早い段階から協力し、自社部品を使えるようにするデザインインの説明です。",
      "エ": "ａの同時進行は開発期間を短くする方法です。ｂの工程の自動編成はCAEの主な用途ではありません。ｃのCAMとｄのデザインインの説明も正しいです。",
      "オ": "ｂ・ｃ・ｄの判定は合います。ａも、設計と生産準備などを重ねて行うことで時間を短くできるため正しいです。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q2",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 2,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "製品設計",
    "topicTags": [
      "価値工学",
      "VE"
    ],
    "difficulty": 3,
    "question": "価値工学（VE）に関する記述として、最も適切なものはどれか。",
    "choices": {
      "ア": "VE において、製品の機能は「○○を・・・する」などのように、名詞と動詞で\n  表す。",
      "イ": "VE における価値には、サービスの価値は含まれない。",
      "ウ": "VE における価値は、製品機能を顧客の満足度で除して算出する。",
      "エ": "既存製品の材質の見直しにVE を活用することが、ゼロルックVE である。",
      "オ": "商品企画段階でVE を活用することが、セカンドルックVE である。"
    },
    "answer": "ア",
    "explanation": "価値工学（VE）は、製品やサービスが果たす役割と、それを実現する費用を見直す方法です。機能を調べるときは、たとえば傘なら「雨を防ぐ」のように、対象を表す名詞と働きを表す動詞で書きます。そうすると、今の形や材料に限らず、同じ働きをする別の方法を考えられます。",
    "choiceExplanations": {
      "ア": "「何を、どうする」と、名詞と動詞で機能を表します。今使っている部品の名前ではなく、必要な働きに目を向けられます。",
      "イ": "物だけでなく、サービスにも果たすべき機能と費用があるため、VEで改善を考えられます。",
      "ウ": "VEでは、同じ費用で機能を高めるか、同じ機能を低い費用で実現します。価値を表すときの分母は費用で、満足度ではありません。",
      "エ": "すでにある製品の材質などを改めて見直すのはセカンドルックVEです。ゼロルックは製品の企画や構想から考えます。",
      "オ": "商品の企画時から機能や費用を見直すのはゼロルックVEです。セカンドルックは既存製品についての見直しです。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q3",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 3,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "工程管理",
    "topicTags": [
      "TOC",
      "ボトルネック"
    ],
    "difficulty": 3,
    "question": "制約理論（TOC）の考え方に関する記述の正誤の組み合わせとして、最も適切な\n ものを下記の解答群から選べ。\n\n\n ａ　ボトルネック工程の改善を進めることで、新たなボトルネック工程が現れるこ\n  とがある。\n ｂ　すべての工程の生産速度を、ボトルネック工程の生産速度に合わせるようにする。\n ｃ　システム全体のスループットを上げるために、ボトルネック工程より下流の工\n  程の生産速度を上げるようにする。\n ｄ　ボトルネック工程以外の作業時間改善でも、システム全体のスループットは向\n  上する。",
    "choices": {
      "ア": "ａ：正　　ｂ：正　　ｃ：誤　　ｄ：正",
      "イ": "ａ：正　　ｂ：正　　ｃ：誤　　ｄ：誤",
      "ウ": "ａ：正　　ｂ：誤　　ｃ：誤　　ｄ：正",
      "エ": "ａ：誤　　ｂ：正　　ｃ：正　　ｄ：誤",
      "オ": "ａ：誤　　ｂ：誤　　ｃ：正　　ｄ：正"
    },
    "answer": "イ",
    "explanation": "制約理論では、工場全体で1時間に作れる数は、作業の流れを最も強く制限する工程で決まると考えます。これをボトルネックと呼びます。そこを改善すると、別の工程が新しい制約になることがあります。改善前は製造全体の流れを制約の速度に合わせます。ａとｂが正しいです。",
    "choiceExplanations": {
      "ア": "ａ・ｂ・ｃの判定は合います。ｄのように別の工程だけを速めても、最も少ない数しか通せない工程がそのままなら、全体で完成する数は増えません。",
      "イ": "ａは制約が別の工程に移る場合を述べ、ｂは全体の流れをボトルネックに合わせることを述べています。下流やほかの工程だけを速めるｃ・ｄでは制約は解消しません。",
      "ウ": "ｂのように制約の速度を基準にすれば、前の工程で部品を作りすぎることを避けられます。ｄの非制約工程だけの改善では完成品の数が増えるとは限りません。",
      "エ": "ａは正しいです。制約を改善して最も遅い工程でなくなれば、別の工程が制約になり得ます。ｃの下流だけの改善ではもとの制約が残ります。",
      "オ": "ａとｂが正しいです。ｃ・ｄのように制約以外の工程を速めても、全体を制限する工程の能力を超えて生産することはできません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q4",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 4,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "生産情報システム",
    "topicTags": [
      "MES",
      "ERP",
      "APS",
      "PLC"
    ],
    "difficulty": 3,
    "question": "製造業における工場運営に関する記述と、その記述に関連する用語の組み合わせ\n として、最も適切なものを下記の解答群から選べ。\n\n\n ａ　生産活動を最適化するために、工場の活動に必要なデータを利用して、プロセ\n  ス管理や製造実績の管理などを行う。\n ｂ　購買、生産、物流、販売、会計などに必要な機能およびデータを、あらかじめ\n  備えたソフトウェアとデータベースにより関係付けて、企業の基幹業務を遂行す\n  る。\n ｃ　部品表および作業手順を用いてスケジューリングを行い、納期を回答するとと\n  もに設備の使用日程計画および部品の手配を行う。\n ｄ　工場で使われるロボットや自動機の制御機器と連動して利用される。",
    "choices": {
      "ア": "ａ：APS   ｂ：ERP   ｃ：MES   ｄ：PLC",
      "イ": "ａ：APS   ｂ：PLC   ｃ：ERP   ｄ：MES",
      "ウ": "ａ：MES  ｂ：ERP   ｃ：APS   ｄ：PLC",
      "エ": "ａ：MES   ｂ：PLC   ｃ：APS   ｄ：ERP",
      "オ": "ａ：PLC   ｂ：MES  ｃ：ERP   ｄ：APS"
    },
    "answer": "ウ",
    "explanation": "工場のしくみには、会社全体を管理するもの、いつ何を作るかを決めるもの、現場で作った実績を把握するもの、機械を動かすものがあります。製造の実行管理はMES、会社全体の業務はERP、設備と部品を考慮した日程計画はAPS、工場の機械の制御にはPLCを使います。",
    "choiceExplanations": {
      "ア": "ｂの企業全体のERPとｄの機械を制御するPLCは合います。ａの製造実績はMES、ｃの日程計画はAPSです。",
      "イ": "ａの現場実績はMES、ｂの幅広い会社の基幹業務はERPです。ｃの日程計画にはAPS、ｄの現場の制御にはPLCが当てはまります。",
      "ウ": "MESは現場の実行、ERPは会社の多くの業務を一体的に管理するシステムです。APSは納期や部品などを調整して日程を立て、PLCは機械を制御します。",
      "エ": "ａのMESとｃのAPSは合います。購買や会計を一体で管理するｂはERPで、現場の制御のｄがPLCです。",
      "オ": "PLCは設備を動かす側の装置なのでｄです。ａは生産実績を管理し、ｂは会社全体の基幹業務、ｃは製造する日程を決めます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q5",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 5,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "品質管理",
    "topicTags": [
      "QC七つ道具",
      "新QC七つ道具"
    ],
    "difficulty": 3,
    "question": "以下に示すQC 七つ道具、新QC 七つ道具の名称と、その特徴に関する記述の組\n み合わせとして、最も適切なものを下記の解答群から選べ。\n\n\n【名称】\n  ａ　マトリックス図法\n  ｂ　ヒストグラム\n  ｃ　連関図法\n  ｄ　チェックシート\n\n\n【特徴】\n  ①　不良の原因となっている事象の中から対になる要素を見つけ、解決手段の優\n   先順位付けに用いる重みを求めることができる。\n  ②　問題となる結果とその要因の関係を分析し、問題の因果関係を明らかにする\n   ことで、問題の構造を捉えることができる。\n  ③　現場での品質管理に必要なデータを簡単に記録するために使われ、現状を数\n   値化し、客観的な事実をつかむことができる。\n  ④　計量値で表される品質特性の「ずれ」や「ばらつき」を視覚的に表すために使わ\n   れ、工程の実力をつかむことができる。",
    "choices": {
      "ア": "ａ：①　　ｂ：②　　ｃ：③　　ｄ：④",
      "イ": "ａ：①　　ｂ：④　　ｃ：②　　ｄ：③",
      "ウ": "ａ：②　　ｂ：①　　ｃ：④　　ｄ：③",
      "エ": "ａ：③　　ｂ：①　　ｃ：④　　ｄ：②",
      "オ": "ａ：③　　ｂ：④　　ｃ：②　　ｄ：①"
    },
    "answer": "イ",
    "explanation": "品質を調べるときには、記録する、分布を見る、原因をたどる、関係の強さを比べるなど、目的に合わせて道具を選びます。現場で数を記録するのはチェックシート、測った値の分布を見るのはヒストグラム、原因と結果のつながりは連関図、要素の組ごとの関係を比べるのはマトリックス図です。",
    "choiceExplanations": {
      "ア": "ａのマトリックス図は①で合います。②の原因のつながりは連関図、④の値のばらつきはヒストグラムです。",
      "イ": "マトリックス図①は要素を組み合わせて関係を見ます。ヒストグラム④は値を区間ごとに数え、連関図②は因果関係を結び、チェックシート③は現場のデータを記録します。",
      "ウ": "ｄのチェックシート③は合います。②に当たるのは原因と結果を線などで結ぶ連関図で、マトリックス図ではありません。",
      "エ": "③の現場で記録を取る表はチェックシートです。マトリックス図は表の行と列の要素の関係を見る①に当たります。",
      "オ": "ｂのヒストグラム④とｃの連関図②は合います。①の要素の組合せはマトリックス図、③の記録がチェックシートです。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q6",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 6,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "工程管理",
    "topicTags": [
      "フローショップ",
      "ジョンソン法"
    ],
    "difficulty": 3,
    "question": "２台の機械を用いて、第１工程、第２工程の順で作業するフローショップにおい\n て、各ジョブの作業時間が下表に与えられている。メイクスパンが最小になるよう\n に各ジョブがフローショップに投入された場合、メイクスパンにおける２台の機械\n の非稼働時間の合計として、最も適切なものを下記の解答群から選べ。\n\n\n                     作業時間\n                 第１工程    第２工程\n         ジョブａ            ３               ４\n         ジョブｂ           ４               １\n         ジョブｃ           ５               ７\n         ジョブｄ           ６               ２",
    "choices": {
      "ア": "３",
      "イ": "４",
      "ウ": "５",
      "エ": "６",
      "オ": "７"
    },
    "answer": "エ",
    "explanation": "ジョンソン法ではa,c,d,bの順が最適。第1工程計18、第2工程計14、メイクスパン19なので二機械の非稼働合計=(19−18)+(19−14)=6。",
    "choiceExplanations": {
      "ア": "3は二機械の非稼働時間合計6より小さい。",
      "イ": "4では第2工程の待ち5時間だけでも不足する。",
      "ウ": "第2工程の非稼働5時間に第1工程の1時間を加える必要がある。",
      "エ": "最適順序のメイクスパン19から稼働18・14を差し引くと1+5=6。",
      "オ": "7は最適順序での非稼働合計6より1多い。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q7",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 7,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "工程管理",
    "topicTags": [
      "PERT",
      "クラッシング"
    ],
    "difficulty": 3,
    "question": "プロジェクトマネジメントを行うために、以下のPERT 図を作成した。さらに、\n プロジェクトを構成する各作業の作業時間を、１日削減するために必要なコストを\n 下表に示した。プロジェクトのクリティカルパスを２日短くするために必要となる\n コストとして、最も少ないものを下記の解答群から選べ（単位：万円）。なお、各作\n 業の作業時間は、最大で２日削減できる。\n\n\n\n\n\n                   １日削減するために\n            作業名    必要なコスト\n                    （万円／日）\n            作業Ａ              ８\n            作業Ｂ              ７\n            作業Ｃ              ５\n            作業Ｄ              ４\n            作業Ｅ              ７\n            作業Ｆ              ６\n            作業Ｇ              ４\n            作業Ｈ              ６\n            作業Ｉ              ７",
    "choices": {
      "ア": "10",
      "イ": "11",
      "ウ": "12",
      "エ": "13",
      "オ": "14"
    },
    "answer": "ウ",
    "explanation": "クリティカルパスは、作業が全部終わるまでの時間を決める最長の経路です。図のＡ→Ｂ→Ｅ→Ｈ→Ｉは3＋5＋4＋6＋3＝21日です。この経路上で1日短くする費用が最も安いのはＨの6万円です。Ｈを2日短くするとこの経路は19日になります。他の経路も、例えばＡ→Ｄ→Ｆ→Ｉは3＋7＋6＋3＝19日で、19日を超えません。費用は6万円×2＝12万円です。",
    "choiceExplanations": {
      "ア": "10万円では、元の21日を決める経路を2日短くできません。その経路上の費用は最安でも1日6万円です。",
      "イ": "11万円でも、1日6万円以上かかる最長経路の作業を計2日短くするには足りません。最長経路に含まれない安い作業だけを短縮しても、21日の経路は残ります。",
      "ウ": "Ｈの短縮費用は1日6万円で、最長経路の中で最安です。Ｈを2日短くすると、別に残るＡ→Ｄ→Ｆ→Ｉの19日と同じになり、全体を19日にできます。",
      "エ": "13万円より安く、Ｈを2日短くする12万円で目標の19日を達成できます。",
      "オ": "14万円は、Ｈだけを限度の2日まで短縮する費用12万円より高く、最小ではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": true,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "imageUrls": [
      "/images/questions/chusho-kigyo-shindanshi/2025/unei/2025-D-source-page-7.png"
    ],
    "imageAltTexts": [
      "令和7年度運営管理第7問の原本図表（PDF 7ページ）"
    ],
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q8",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 8,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "生産指標",
    "topicTags": [
      "時間稼働率",
      "工程能力指数"
    ],
    "difficulty": 3,
    "question": "工場の管理指標に関する記述として、最も適切なものはどれか。",
    "choices": {
      "ア": "工場ごとの無災害稼働日数の差異を調査する目的で、操業度差異を算出した。",
      "イ": "従業員の作業効率を調査する目的で、平均活性示数を算出した。",
      "ウ": "生産された適合品数の割合を調査する目的で、度数率を算出した。",
      "エ": "製造工程での月間の最大生産可能数を調査する目的で、工程能力指数を算出した。",
      "オ": "導入した設備の停止ロスを調査する目的で、時間稼働率を算出した。"
    },
    "answer": "オ",
    "explanation": "工場では、作る個数、製品の品質、設備を止めた時間、作業の安全などを別々に測ります。設備の時間稼働率は、動かす予定の時間のうち、実際に動かせた時間の割合です。故障や準備で設備を止めている時間が長いほど、時間稼働率は低くなります。",
    "choiceExplanations": {
      "ア": "操業度差異は、予定と実際の操業の量が違ったことによる原価の差を調べる指標です。事故なしで稼働した日数の比較ではありません。",
      "イ": "平均活性示数は、運ぶ物が次に運びやすい状態かを数で表します。従業員が仕事をどれだけ効率よくしたかを直接測る指標ではありません。",
      "ウ": "度数率は、働いた時間に対して労働災害が何件あったかを見る指標です。品質基準に合う製品の割合とは別です。",
      "エ": "工程能力指数は、製品の寸法などのばらつきが許容範囲に収まるかを見る指標です。ひと月に何個作れるかは示しません。",
      "オ": "設備を動かす予定の時間から停止時間を引くと稼働時間になります。その割合を見ることで、停止による時間の損失を調べられます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q9",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 9,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "生産方式",
    "topicTags": [
      "かんばん",
      "仕掛在庫"
    ],
    "difficulty": 3,
    "question": "生産プロセスの合理化に関する記述として、最も適切なものはどれか。",
    "choices": {
      "ア": "工程稼働の調整を通じて仕掛在庫を削減するために、かんばん方式を導入した。",
      "イ": "作業者の振り向き動作を抑制するために、生産ラインのＵ字化を実施した。",
      "ウ": "製造工程での段取り替えの回数を抑制するために、生産の平準化を実施した。",
      "エ": "設備停止などの工程で発生した異常を素早く周知するために、カムアップシス\n  テムを導入した。",
      "オ": "段取り替えに要する総工数を抑制するために、内段取りの外段取り化を実施した。"
    },
    "answer": "ア",
    "explanation": "仕掛在庫は、作り始めた後、完成までの途中にある部品などです。かんばん方式では、後の工程が使った部品の種類と数を前の工程へ伝え、必要な分だけ補充します。先に作りすぎないよう工程を調整するので、仕掛在庫を減らすのに役立ちます。",
    "choiceExplanations": {
      "ア": "後工程が必要な分をかんばんで示し、前工程はその分を補います。必要以上に作って途中で待つ部品を減らせます。",
      "イ": "Ｕ字形にするのは、例えば一人が近い場所に並ぶ複数の工程を受け持ちやすくするためです。振り向く動作を抑えることに限った方法ではありません。",
      "ウ": "生産の平準化は、時期ごとに作る量や品種が大きく偏らないようにする方法です。少しずつ多くの種類を作る場合は、切替えの回数が必ず減るとはいえません。",
      "エ": "工程の異常をランプなどで周囲に知らせる代表的な仕組みはアンドンです。ここでいう名称ではありません。",
      "オ": "設備を止めないとできない準備を、動いている間に済ませると、設備の停止時間を減らせます。ただし、準備する人の作業時間の合計まで減るとは限りません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q10",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 10,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "作業改善",
    "topicTags": [
      "動作経済",
      "ECRS"
    ],
    "difficulty": 3,
    "question": "生産システムにおける改善を支援する原則やフレームワークに関する記述とし\n て、最も適切なものはどれか。",
    "choices": {
      "ア": "3 S は、Standardization（標準化）、Synchronization（同期化）、Specialization\n  （専門化）の指針から構成される。",
      "イ": "ECRS の原則は、Eliminate（排除）、Combine（結合）、Reschedule（再計画）、\n   Simplify（簡素化）の問い掛けから構成される。",
      "ウ": "シックス・シグマで提唱されるDMAIC の最初と最後のステップでは、\n  Design（改善案の設計）とCheck（実行結果の確認）が行われる。",
      "エ": "動作経済の原則は、⑴身体の使用に関する原則、⑵作業場所に関する原則、⑶\n  工具および設備の設計に関する原則に大別される。",
      "オ": "トヨタ生産方式で提唱される７つのムダの中には、設備停止のムダが含まれ\n  る。"
    },
    "answer": "エ",
    "explanation": "動作経済の原則は身体の使用、作業場所、工具・設備設計の三群に整理される。\n\n正答の根拠：\nエ：身体、作業場所、工具・設備という動作経済の三群を正しく挙げている。",
    "choiceExplanations": {
      "ア": "生産合理化の3Sは単純化・標準化・専門化で、同期化は含めない。",
      "イ": "ECRSのRはRearrange（順序の入替え）で、Rescheduleではない。",
      "ウ": "DMAICはDefineで始まりControlで終わる。Design/Checkではない。",
      "エ": "身体、作業場所、工具・設備という動作経済の三群を正しく挙げている。",
      "オ": "トヨタ生産方式の七つのムダに設備停止は独立した項目として含まれない。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q11",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 11,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "設備管理",
    "topicTags": [
      "TPM",
      "保全予防"
    ],
    "difficulty": 3,
    "question": "TPM では、生産部門をはじめとした開発、営業、管理などの全部門が参加して、\n 不良ゼロ・故障ゼロ・災害ゼロの実現に向けて重複小集団活動が実施される。\n TPM に関する記述として、最も適切なものはどれか。",
    "choices": {
      "ア": "事後保全の一種である時間基準保全（TBM：Time Based Maintenance）では、\n  発生した設備故障を一定期間ごとにとりまとめ、重点課題と対応策が検討される。",
      "イ": "自主保全の最初の３ステップでは、発生源・困難箇所の対策、自主保全仮基準\n  の作成、総点検が行われる。",
      "ウ": "集中保全では、設備の運転部門（主に、製造部門）が中心となり、ある特定の期\n  間に集中して設備の保全活動が実施される。",
      "エ": "保全予防では、過去の保全実績の情報を用いて、設備の計画・設計の段階で将\n  来の故障やトラブルを排除する活動が行われる。",
      "オ": "予備品管理では、MTTR だけでなくMTBF の短期化に向けて、設備の部品を\n  計画的かつ経済的に調達、保管、出庫する方法が検討される。"
    },
    "answer": "エ",
    "explanation": "保全予防は運転・保全で得た情報を設備の設計段階へ戻し、故障しにくく保全しやすい設備をつくる活動。\n\n正答の根拠：\nエ：過去の保全情報を計画・設計段階に反映して故障を予防する。",
    "choiceExplanations": {
      "ア": "TBMは定期点検・交換を行う予防保全で事後保全ではない。",
      "イ": "自主保全の第1段階は初期清掃であり、提示の最初の三段階とは違う。",
      "ウ": "集中保全は保全部門に保全業務を集約する方式で、運転部門が短期集中実施する意味ではない。",
      "エ": "過去の保全情報を計画・設計段階に反映して故障を予防する。",
      "オ": "予備品管理の目的は修復時間の短縮などで、MTBFを短期化させるのは望ましくない。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q12-p1",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 12,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "物流管理",
    "topicTags": [
      "フリーロケーション"
    ],
    "difficulty": 3,
    "question": "次の文章を読んで、下記の設問に答えよ。なお、解答に際しては次ページの空表\n を適宜利用せよ。\n\n 　フリーロケーション管理が行われている倉庫で、保管時間が表１のように予定さ\n れている商品（例えば、商品１は８時00 分から11 時00 分までの間、倉庫に保管さ\n れる）の保管棚を、以下の条件のもとで決定することを考える。\n\n            表１　商品の保管スケジュール\n\n\n\n\n\n ＜条件＞\n  １　商品の入出庫は同一の通用口（以下、「入出庫口」という）を利用する。\n  ２　倉庫には商品の保管棚が４カ所あり、入出庫口と各保管棚との距離は表２の\n   とおりである。\n             表２　入出庫口と保管棚との距離\n                  入出庫口からの距離\n                棚１             １\n                棚２             ２\n                棚３             ３\n                棚４             ４\n\n  ３　１つの棚には同時に２つ以上の商品を保管することはできない。\n  ４　商品の保管棚を決定する際には、指定するルールに従った上で、入出庫口に\n   できるだけ近い利用可能な保管棚を利用する。\n\n\n（設問１）\n 　商品の保管棚を決定するルールを「保管開始時刻の早い商品から順に保管棚を\n  決定する」にしたときの、商品の総移動距離（５つの商品を入出庫するための総移\n  動距離）と利用する保管棚の数の組み合わせとして、最も適切なものはどれか。",
    "choices": {
      "ア": "商品の総移動距離：20　　利用する保管棚の数：３",
      "イ": "商品の総移動距離：20　　利用する保管棚の数：４",
      "ウ": "商品の総移動距離：26　　利用する保管棚の数：３",
      "エ": "商品の総移動距離：26　　利用する保管棚の数：４",
      "オ": "商品の総移動距離：28　　利用する保管棚の数：４"
    },
    "answer": "ア",
    "explanation": "倉庫の棚は、商品が置いてある間、別の商品には使えません。開始時刻の早い商品から、置く予定の時間が重ならない棚のうち、入口に一番近いものを選びます。商品1・2・3は同時に置く時間があるため、順に棚1・2・3です。商品4の開始時には商品3が出ているので棚3、商品5の開始時には商品1が出ているので棚1を使えます。\n\n各商品の入庫と出庫で入口と棚の間をそれぞれ1回通ります。往復の距離は2×（1＋2＋3＋3＋1）＝20です。使うのは棚1・2・3の3カ所です。",
    "choiceExplanations": {
      "ア": "商品1と5は棚1、商品2は棚2、商品3と4は棚3を使います。往復距離は20で、棚は3カ所です。",
      "イ": "総移動距離20は合いますが、時間が重ならない商品は同じ棚を使えます。この順番なら棚4は不要です。",
      "ウ": "棚を3カ所使う点は合います。棚3と棚1を再利用できるので、入口からの片道の合計は13ではなく10、往復は20です。",
      "エ": "4つ目の棚を使わずに各商品の時間を割り付けられます。総移動距離も26ではなく、片道の合計10を往復する20です。",
      "オ": "商品4は棚3を、商品5は棚1を再利用できます。棚を順に増やす必要はなく、総移動距離は28まで増えません。"
    },
    "explanationCoverage": "full",
    "hasImage": true,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "part": "1",
    "imageUrls": [
      "/images/questions/chusho-kigyo-shindanshi/2025/unei/2025-D-source-page-11.png",
      "/images/questions/chusho-kigyo-shindanshi/2025/unei/2025-D-source-page-12.png"
    ],
    "imageAltTexts": [
      "令和7年度運営管理第12問の原本図表（PDF 11ページ）",
      "令和7年度運営管理第12問の原本図表（PDF 12ページ）"
    ],
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q12-p2",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 12,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "物流管理",
    "topicTags": [
      "フリーロケーション"
    ],
    "difficulty": 3,
    "question": "次の文章を読んで、下記の設問に答えよ。なお、解答に際しては次ページの空表\n を適宜利用せよ。\n\n 　フリーロケーション管理が行われている倉庫で、保管時間が表１のように予定さ\n れている商品（例えば、商品１は８時00 分から11 時00 分までの間、倉庫に保管さ\n れる）の保管棚を、以下の条件のもとで決定することを考える。\n\n            表１　商品の保管スケジュール\n\n\n\n\n\n ＜条件＞\n  １　商品の入出庫は同一の通用口（以下、「入出庫口」という）を利用する。\n  ２　倉庫には商品の保管棚が４カ所あり、入出庫口と各保管棚との距離は表２の\n   とおりである。\n             表２　入出庫口と保管棚との距離\n                  入出庫口からの距離\n                棚１             １\n                棚２             ２\n                棚３             ３\n                棚４             ４\n\n  ３　１つの棚には同時に２つ以上の商品を保管することはできない。\n  ４　商品の保管棚を決定する際には、指定するルールに従った上で、入出庫口に\n   できるだけ近い利用可能な保管棚を利用する。\n\n\n（設問２）\n 　商品の保管棚を決定するルールを、設問１でのルールから「保管時間の短い商\n  品から順に保管棚を決定する」に変更したときの、商品の総移動距離と利用する\n  保管棚の数の変化の組み合わせとして、最も適切なものはどれか。",
    "choices": {
      "ア": "商品の総移動距離：減る　　　　利用する棚の数：減る",
      "イ": "商品の総移動距離：減る　　　　利用する棚の数：変化なし",
      "ウ": "商品の総移動距離：変化なし　　利用する棚の数：減る",
      "エ": "商品の総移動距離：増える　　　利用する棚の数：変化なし",
      "オ": "商品の総移動距離：増える　　　利用する棚の数：増える"
    },
    "answer": "オ",
    "explanation": "保管する時間が短い順に商品3、5、4、1、2の棚を先に決めます。商品3と5は保管時間が重ならず棚1です。商品4は商品5と重なるので棚2です。商品1は棚1の商品3とも棚2の商品4とも重なるため棚3です。商品2は棚1・2・3のどれにも重なる時間があり、棚4です。\n\n入口からの片道距離を足すと1＋1＋2＋3＋4＝11で、往復は22です。開始時刻順の距離20・棚3カ所と比べ、距離も棚の数も増えます。",
    "choiceExplanations": {
      "ア": "短い保管時間から先に割り当てても、棚を共用できる順とは限りません。商品2が棚4を使うことになり、距離も20から22へ増えます。",
      "イ": "距離の減少、棚数が同じという組合せは違います。商品2の保管時間が棚1～3と重なるため、棚4が必要です。",
      "ウ": "往復距離は20のままではなく22です。棚も減らず、最後に商品2を置くために4カ所まで使います。",
      "エ": "移動距離が増える点は合います。新しい割当てでは商品2が棚4を使うので、棚の数も3から4へ増えます。",
      "オ": "片道の合計が11になるので往復は22です。棚4まで使い、どちらも開始時刻順の場合より増えます。"
    },
    "explanationCoverage": "full",
    "hasImage": true,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "part": "2",
    "imageUrls": [
      "/images/questions/chusho-kigyo-shindanshi/2025/unei/2025-D-source-page-11.png",
      "/images/questions/chusho-kigyo-shindanshi/2025/unei/2025-D-source-page-12.png"
    ],
    "imageAltTexts": [
      "令和7年度運営管理第12問の原本図表（PDF 11ページ）",
      "令和7年度運営管理第12問の原本図表（PDF 12ページ）"
    ],
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q13",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 13,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "生産技術",
    "topicTags": [
      "塑性加工",
      "金属加工"
    ],
    "difficulty": 3,
    "question": "金属加工技術に関する記述として、最も適切なものはどれか。",
    "choices": {
      "ア": "アーク溶接では、レーザー光を用いて高精度で熱影響の少ない溶接を行う。",
      "イ": "ダイカストでは、高温に加熱した金属をハンマーやプレス機で叩いて製品を整\n  形する。",
      "ウ": "深絞り加工では、平らな金属板をダイの中にパンチで押込み、深さのある容器\n  状の製品を製造する。",
      "エ": "フライス加工では、回転する素材にバイトを当てて円筒形の製品を製造する。",
      "オ": "へら絞り加工では、金属板をパンチとダイで挟み込み、所定の形状に曲げて製\n  品を製造する。"
    },
    "answer": "ウ",
    "explanation": "金属加工は、材料を溶かす、力で形を変える、刃物で削るなど、使う方法で区別します。深絞り加工では、平らな金属板を型に当て、パンチで押し込んで、側面と底のある深い容器のような形を作ります。",
    "choiceExplanations": {
      "ア": "アーク溶接は、電気が流れるときにできるアークの熱を使って金属を溶かしてつなぎます。レーザー光を熱源にするのはレーザー溶接です。",
      "イ": "金属をたたいたり押したりして形を作るのは鍛造です。ダイカストは溶けた金属を金型に圧力で流し込みます。",
      "ウ": "平らな金属板を、押す側のパンチと受ける側のダイで深い容器状にします。この説明が深絞り加工です。",
      "エ": "素材を回して固定した刃物で削るのは旋削です。フライス加工では回るのは刃物の側です。",
      "オ": "パンチとダイで板を曲げるのはプレス曲げです。へら絞りでは板などを回転させ、へらで押し付けながら形を作ります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q14",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 14,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "生産方式",
    "topicTags": [
      "セル生産"
    ],
    "difficulty": 3,
    "question": "ライン生産をセル生産に切り替える際の考え方として、最も適切なものはどれ\n か。",
    "choices": {
      "ア": "１人完結型セルには経験の少ない作業者を優先的に配置する。",
      "イ": "１人完結型セルを導入する場合には、対象製品の日々の必要生産数量に１個当\n  たりの作業時間を乗じたものを、稼働可能時間で除すことでセルの数を求める。",
      "ウ": "PQ 分析を行い、生産量の最も多い製品から優先的に１人完結型セルによる生\n  産に移行する。",
      "エ": "工程を複数に分割し、バランスロスを考慮しながら作業者に割り付け、巡回方\n  式セルを構築する。",
      "オ": "セル生産に移行する製品群の中から１人完結型セルに適した製品を選ぶ場合、\n  作業工程数が多く、作業時間の長い製品を選択する。"
    },
    "answer": "イ",
    "explanation": "1人完結型セルの必要数は日々の必要数量×1個当たり作業時間÷1セルの稼働可能時間で求める。\n\n正答の根拠：\nイ：必要総作業時間を1セルの可用時間で割る式が必要セル数。",
    "choiceExplanations": {
      "ア": "1人完結型は広い工程を担当するため多能工化した作業者が適する。",
      "イ": "必要総作業時間を1セルの可用時間で割る式が必要セル数。",
      "ウ": "大量・安定品はライン生産に向き、PQ分析で単純に最多品からセルへ移すわけではない。",
      "エ": "工程分割し作業者へ割り当てるのはラインバランシングの説明で巡回式セルの定義ではない。",
      "オ": "作業時間が長く複雑な製品を無条件に1人完結型へ選ぶことはできない。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q15",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 15,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "工場レイアウト",
    "topicTags": [
      "フロムツウチャート",
      "ΣDI"
    ],
    "difficulty": 3,
    "question": "図１のように、設備が入庫口から出庫口に直線でレイアウトされている機械加工\n 職場における、ものの流れの現状を明らかにするために、１週間当たりの運搬回数\n を調査した。その結果を図２のフロムツウチャートに示す。\n\n\n               図１　レイアウト\n\n\n\n\n\n             図２　フロムツウチャート\n\n         To  入庫口    旋盤   フライス盤  ボール盤   出庫口  From\n  入庫口                      6           4          20\n   旋盤                                                          12\n フライス盤                   16                                  4\n  ボール盤                                                        8\n  出庫口\n\n\n 　この結果から読み取れる記述の正誤の組み合わせとして、最も適切なものを下記\n の解答群から選べ。\n\n\n ａ　現状のΣDI 値（距離と運搬回数の積の総合計）は284 である。\n ｂ　ものの流れが逆行している運搬回数の合計は54 である。\n ｃ　旋盤とフライス盤の場所を入れ替えることによってΣDI 値（距離と運搬回数の\n  積の総合計）は12 減少する。",
    "choices": {
      "ア": "ａ：正　　ｂ：正　　ｃ：誤",
      "イ": "ａ：正　　ｂ：誤　　ｃ：正",
      "ウ": "ａ：正　　ｂ：誤　　ｃ：誤",
      "エ": "ａ：誤　　ｂ：正　　ｃ：正",
      "オ": "ａ：誤　　ｂ：誤　　ｃ：正"
    },
    "answer": "イ",
    "explanation": "ΣDIは、どこからどこへ運ぶかごとに「距離×回数」を出して全部足した値です。隣同士は2mです。現状は、入庫口から旋盤・フライス盤・ボール盤へ2×6＋4×4＋6×20、旋盤から出庫口へ6×12、フライス盤から旋盤と出庫口へ2×16＋4×4、ボール盤から出庫口へ2×8で、合計284です。流れと逆なのはフライス盤から旋盤への16回だけです。\n\n旋盤とフライス盤の位置を交換すると、同じ順に4×6＋2×4＋6×20＋4×12＋2×16＋6×4＋2×8＝272です。284−272＝12減ります。",
    "choiceExplanations": {
      "ア": "ａは正しいですが、逆行するｂの回数は54回ではなく16回です。位置を交換すると合計は12減るため、ｃも正しいです。",
      "イ": "元の合計は284、逆行はフライス盤から旋盤への16回、交換後は272です。ａ・ｃが正しく、ｂは誤りです。",
      "ウ": "ａとｂの判定は合います。交換後に距離が変わる運搬を計算し直すと272で、元の284より12小さいです。",
      "エ": "逆向きは右側のフライス盤から左側の旋盤へ運ぶ16回です。ａは元の各運搬について距離と回数を掛けて足した284なので合っています。",
      "オ": "交換で12減る点は合いますが、元の合計は284です。例えば入庫口からボール盤だけでも6m×20回＝120になります。"
    },
    "explanationCoverage": "full",
    "hasImage": true,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "imageUrls": [
      "/images/questions/chusho-kigyo-shindanshi/2025/unei/2025-D-source-page-15.png"
    ],
    "imageAltTexts": [
      "令和7年度運営管理第15問の原本図表（PDF 15ページ）"
    ],
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q16",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 16,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "生産方式",
    "topicTags": [
      "デカップリングポイント",
      "BTO"
    ],
    "difficulty": 3,
    "question": "サプライチェーンにおいては、品切れや過剰在庫を防ぐために、DP（デカップリ\n ングポイント）を適切に定めることが必要である。下図のような生産プロセスに基\n づいたDP に関する記述の正誤の組み合わせとして、最も適切なものを下記の解答\n 群から選べ。\n\n\n\n\n\n  ａ　BTO（Build to Order）生産方式では、製品企画・設計の前にDP が設定される。\n ｂ　DP は、見込生産と受注生産の分岐点として設定される。\n ｃ　製品のライフサイクルが短い場合には、DP をより顧客に近いポイントに設定\n  する。\n ｄ　DP は、カスタマイゼーションに要する時間が要求納期より短くなるポイント\n  に設定される。",
    "choices": {
      "ア": "ａ：正　　ｂ：正　　ｃ：誤　　ｄ：誤",
      "イ": "ａ：正　　ｂ：誤　　ｃ：正　　ｄ：正",
      "ウ": "ａ：誤　　ｂ：正　　ｃ：正　　ｄ：誤",
      "エ": "ａ：誤　　ｂ：正　　ｃ：誤　　ｄ：正",
      "オ": "ａ：誤　　ｂ：誤　　ｃ：正　　ｄ：正"
    },
    "answer": "エ",
    "explanation": "デカップリングポイント（DP）は、注文が来る前に見込みで作っておく範囲と、注文を受けてから作る範囲の境目です。BTOは注文を受けてから製品を組み立てる方式なので、設計そのものを始める前が境目ではありません。短い間で商品が入れ替わるなら、一般に完成品を作り置きしすぎないよう、境目を上流側に戻す考え方があります。注文後に必要な作業は、客が希望する納期までに終わるようにします。",
    "choiceExplanations": {
      "ア": "見込みと注文後を分けるｂは正しいです。ＢTOで設計前とするａは誤りで、ｄのように注文に合わせる時間を納期内に収める必要があります。",
      "イ": "ａは誤りです。ＢTOでは設計を注文後に始めるという意味ではありません。ｂも正しく、DPは見込みで進める範囲と注文後の範囲の境目です。",
      "ウ": "ａ・ｂの判定は合っています。寿命が短い製品で顧客側に境目を置くと、作り置きした完成品が売れ残りやすくなります。注文後の作業時間は納期より短くするのでｄは正しいです。",
      "エ": "ｂは生産の境目、ｄは納期に間に合う位置の説明として正しいです。ａは設計前とする点、ｃは在庫を持つ場所を顧客側とする点が違います。",
      "オ": "ｂはDPの定義です。製品の入れ替わりが速い場合に完成品の在庫を増やす方向にするｃも不適切です。"
    },
    "explanationCoverage": "full",
    "hasImage": true,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "imageUrls": [
      "/images/questions/chusho-kigyo-shindanshi/2025/unei/2025-D-source-page-17.png"
    ],
    "imageAltTexts": [
      "令和7年度運営管理第16問の原本図表（PDF 17ページ）"
    ],
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q17",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 17,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "環境管理",
    "topicTags": [
      "CFP",
      "温室効果ガス"
    ],
    "difficulty": 3,
    "question": "環境影響評価として、製品単位の温室効果ガス排出量を算定することが注目され\n ている。経済産業省と環境省が定めた「カーボンフットプリントガイドライン」に記\n 載されているCFP（Carbon Footprint of Product）の算定に関連する記述として、\n 最も不適切なものはどれか。",
    "choices": {
      "ア": "CFP 算定では、製品のライフサイクル全体を通して排出されるさまざまな温\n  室効果ガスのうちCO2 の排出量のみを算定対象とする。",
      "イ": "CFP 算定では、製品のライフサイクルを構成する一部のプロセスを算定対象\n  から除外する場合がある。",
      "ウ": "CFP 算定では、製品のライフサイクルを構成するプロセスを明確にする必要\n  がある。",
      "エ": "CFP は、製品のライフサイクルを構成する各プロセスの活動量に排出係数を\n  乗じて合算することで求められる。",
      "オ": "オフセットは、製品システムバウンダリー外における温室効果ガス削減・吸収\n  量によって、当該製品のCFP を相殺する仕組みである。"
    },
    "answer": "ア",
    "explanation": "CFPはライフサイクルの各種温室効果ガスをCO2換算して算定する。CO2だけを対象とするアが不適切。",
    "choiceExplanations": {
      "ア": "メタン等の温室効果ガスもCO2換算して含めるのでCO2のみとするのは不適切。",
      "イ": "重要度が低い一部のプロセスをルールに従って除外する場合がある。",
      "ウ": "どのプロセスを算定範囲に含めるかシステム境界を明確にする必要がある。",
      "エ": "各活動量に対応排出係数を掛け、対象プロセス分を合算するのが基本。",
      "オ": "境界外の削減・吸収量で排出量を相殺する考え方はオフセット。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q18",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 18,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "工程管理",
    "topicTags": [
      "流動数分析",
      "仕掛品"
    ],
    "difficulty": 3,
    "question": "ある単一の製品を生産しているラインにおいて、投入量と産出量に基づいた流動\n 数分析の結果を下図に示す。投入量や産出量の累積線の傾きはそれぞれ、投入や産\n 出のペースに応じて変化している。この生産ラインは先入先出で、投入から産出ま\n での期間は一定である。\n 　この図から読み取ることのできる記述の組み合わせとして、最も適切なものを下\n 記の解答群から選べ。\n\n\n\n\n\n ａ　Ａが示す縦軸方向の間隔は、時点α における生産ライン内のものの量を示し\n  ている。\n ｂ　Ｂが示す横軸方向の間隔は、生産ラインへの投入から産出までの期間を示して\n  いる。\n ｃ　時点β において投入のペースが変化した後、生産ライン内のものの量が増加し\n  ている。\n ｄ　投入から産出までの期間を短縮できれば、投入量の累積線と産出量の累積線の\n  縦軸方向の間隔を短くできる。",
    "choices": {
      "ア": "ａとｂ",
      "イ": "ａとｂとｃ",
      "ウ": "ａとｂとｄ",
      "エ": "ｂとｃ",
      "オ": "ｃとｄ"
    },
    "answer": "ウ",
    "explanation": "縦軸は、その時点までに入れた数や出た数の合計です。同じ時点で入れた数から出た数を引くと、まだラインの中にある量になるので、縦の間隔Ａはその量です。また、同じ累積数に達するまでの横の間隔Ｂは、先に入れた物が先に出る条件での通過時間です。\n\nβの後は、投入線の傾きが緩くなり、しばらくは産出線の方が急なので、縦の間隔は狭まります。投入を同じまま通過時間を短くすれば、産出線が左に動き、縦の間隔を縮められます。ａ・ｂ・ｄが正しいです。",
    "choiceExplanations": {
      "ア": "ａの仕掛量とｂの通過時間の読み方は合います。ｄも、同じ数をより早く出せば、その時点で中に残る数が減るので正しいです。",
      "イ": "ａとｂは正しいです。ｃはβの後に仕掛量が増えるとしていますが、図では縦の差が一時的に小さくなります。",
      "ウ": "ａの縦の差はまだ出ていない量、ｂの横の差は同じ数まで到達する時間差です。ｄのように出るのを早めれば、途中で滞留する量も減らせます。",
      "エ": "ｂは合いますが、ｃは投入線と産出線の差の変化が逆です。ａの縦幅で仕掛量を読むことも、ｄの期間短縮も正しいです。",
      "オ": "ｄは合いますが、ｃはβの後に縦の間隔が狭くなる図と合いません。また、ａとｂも正しい読み方です。"
    },
    "explanationCoverage": "full",
    "hasImage": true,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "imageUrls": [
      "/images/questions/chusho-kigyo-shindanshi/2025/unei/2025-D-source-page-19.png"
    ],
    "imageAltTexts": [
      "令和7年度運営管理第18問の原本図表（PDF 19ページ）"
    ],
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q19",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 19,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "品質保証",
    "topicTags": [
      "自工程保証",
      "ポカヨケ"
    ],
    "difficulty": 3,
    "question": "各工程において品質を作り込む自工程保証の考え方が重要である。そのための仕\n 組みとして、「自工程で発生した不適合品の次の工程への流出を抑制する仕組み」\n と、「自工程での不適合品の発生そのものを抑制する仕組み」との２つに分類した場\n 合、後者に該当する仕組みの組み合わせとして、最も適切なものを下記の解答群か\n ら選べ。\n\n\n ａ　切削のたびに寸法を測定し、仕様より短くなった場合には機械が停止し、ワー\n  クを自動で取り外す仕組み。\n ｂ　製品の仕様とは異なるNC 加工プログラムを選択できない仕組み。\n                あな\n ｃ　垂直方向の孔 をあける作業で、ドリルが垂直方向にしか動かないように制限す\n  る仕組み。\n ｄ　塗装の状態を確認し、色むらがあればラインアウトする仕組み。",
    "choices": {
      "ア": "ａとｂ",
      "イ": "ａとｂとｃ",
      "ウ": "ａとｄ",
      "エ": "ｂとｃ",
      "オ": "ｃとｄ"
    },
    "answer": "エ",
    "explanation": "不適合品は、決められた寸法や仕上がりなどを満たさない製品です。不適合ができないようにする「発生予防」と、不適合ができた後に次へ送らない「流出防止」は違います。間違ったプログラムを選べなくするｂと、穴を斜めに開けられないようにするｃは、発生そのものを防ぎます。",
    "choiceExplanations": {
      "ア": "ｂは誤ったプログラムを選べないので発生を防ぎます。ａは切削後にすでに短くなったものを見つけて除くため、流出の防止です。",
      "イ": "ｂ・ｃは発生を防ぎますが、ａは寸法が短い品が加工後に見つかった時点で取り除く仕組みです。",
      "ウ": "ａは短すぎる寸法、ｄは色むらを、どちらも作業後の確認で見つけます。不適合品を次に送らない仕組みです。",
      "エ": "ｂは仕様と違う操作をできないようにし、ｃは斜めの穴ができないよう動きを制限します。どちらも不適合を作る前に原因をなくします。",
      "オ": "ｃは発生の予防です。一方、ｄではすでに塗装に色むらが生じたものを後から除いています。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q20",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 20,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "原価管理",
    "topicTags": [
      "追加受注",
      "限界利益"
    ],
    "difficulty": 3,
    "question": "ある工場では、金属部品を切削加工して、Ａ社に受注単価900 円で納入してい\n る。月に最大1,000 個を切削加工できる。切削加工の際に発生する費用は次のとお\n りである。\n\n\n   ・１個当たりの材料費は200 円である。\n   ・電力代など１個当たりの変動加工費は100 円である。\n   ・月当たりの直接労務費は月給20 万円である。\n   ・使用する設備など、月当たりの減価償却費は20 万円である。\n\n\n 　今月、Ａ社からの注文量は800 個で、そこにＢ社から同じ金属部品100 個のス\n ポット注文がきた。工場の切削加工の能力には余裕がある。このスポット注文を受\n ける場合、工場の今月の利益を減らさないための部品の受注単価の最小値として、\n 最も適切なものはどれか（単位：円）。ただし、費用については上に挙げたもののみ\n を考慮する。",
    "choices": {
      "ア": "200",
      "イ": "300",
      "ウ": "500",
      "エ": "700",
      "オ": "900"
    },
    "answer": "イ",
    "explanation": "余剰能力内の追加100個では月給・減価償却費は増えない。追加変動費200+100=300円/個を下回らない単価が最低。",
    "choiceExplanations": {
      "ア": "200円では変動加工費100円を回収できず利益が減る。",
      "イ": "材料200円と変動加工費100円の合計300円。",
      "ウ": "500円は利益を増やすが損益を減らさない最小単価ではない。",
      "エ": "700円は必要な増分費用300円より高い。",
      "オ": "A社の900円と同額にする必要はなく、余剰能力を使う追加注文では増分費用が基準。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q21",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 21,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "生産ライン",
    "topicTags": [
      "タクトタイム"
    ],
    "difficulty": 3,
    "question": "ある工場では、１種類の製品をライン生産方式で生産することを計画している。\n １カ月の製品の必要生産数は2,000 個、稼働日は20 日である。１日の実稼働時間\n は７時間である。\n 　この生産ラインのタクトタイムが含まれる範囲として、最も適切なものはどれ\n か。",
    "choices": {
      "ア": "100 秒未満",
      "イ": "100 秒以上、200 秒未満",
      "ウ": "200 秒以上、300 秒未満",
      "エ": "300 秒以上、400 秒未満",
      "オ": "400 秒以上"
    },
    "answer": "ウ",
    "explanation": "タクトタイムは、必要な数を決められた時間内に作るために、製品1個を何秒ごとに完成させるべきかを表します。1カ月に使える時間は20日×7時間＝140時間です。秒に直すと140×3,600＝504,000秒で、2,000個で割ると252秒／個です。",
    "choiceExplanations": {
      "ア": "100秒未満ではありません。1カ月の実稼働時間504,000秒を必要数2,000個で割ると252秒になります。",
      "イ": "252秒は200秒より長いので、100秒以上200秒未満の範囲には入りません。",
      "ウ": "252秒は200秒以上300秒未満に入ります。1日分だけでなく、20日分の実稼働時間を使って計算します。",
      "エ": "1個あたりに使える時間は252秒で、300秒には達しません。したがって300秒以上400秒未満には入りません。",
      "オ": "400秒以上とすると、504,000秒では2,000個を作れません。必要数から逆算した間隔は252秒です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q22",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 22,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "商業統計",
    "topicTags": [
      "SC白書",
      "ショッピングセンター"
    ],
    "difficulty": 3,
    "question": "国内のショッピングセンター（SC）の現況（2023 年末時点で営業中のSC）につい\n て、一般社団法人日本ショッピングセンター協会が公表している『SC 白書2024（デ\n ジタル版）』から確認できる記述として、最も適切なものはどれか。",
    "choices": {
      "ア": "キーテナント別SC 数では、２核のSC 数が最も多い。",
      "イ": "業種別テナント数では、物販のテナント数の割合が最も低い。",
      "ウ": "総SC 数は2019 年以降、毎年、前年比で減少している。",
      "エ": "店舗面積別SC 数では、店舗面積が3,000 m2 未満のSC 数が最も多い。"
    },
    "answer": "ウ",
    "explanation": "SC白書2024の2023年末営業SC数は、2019年以降毎年の前年比減少という記述が一致する。\n\n正答の根拠：\nウ：設問が指定する2019年以降の総SC数は毎年前年比で減少している。",
    "choiceExplanations": {
      "ア": "キーテナント別で2核が最多という集計ではない。",
      "イ": "業種別テナントで物販割合が最も低いとはいえない。",
      "ウ": "設問が指定する2019年以降の総SC数は毎年前年比で減少している。",
      "エ": "店舗面積3000㎡未満のSC数が最多という集計ではない。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q23",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 23,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "EC統計",
    "topicTags": [
      "BtoC-EC",
      "越境EC"
    ],
    "difficulty": 3,
    "question": "電子商取引（EC）市場の実態について、経済産業省が公表している「令和５年度電\n 子商取引に関する市場調査報告書」における2023 年の日本のEC 市場に関する記述\n として、最も適切なものはどれか。\n 　なお、本問における越境EC の定義は上記報告書に従い、BtoC-EC に限定する。",
    "choices": {
      "ア": "BtoC-EC 市場における市場規模は、サービス系分野よりもデジタル系分野の\n  方が大きい。",
      "イ": "サービス系分野のBtoC-EC 市場における市場規模は、「旅行サービス」よりも\n  「フードデリバリーサービス」の方が大きい。",
      "ウ": "中国の消費者による日本からの越境EC 購入額は、日本の消費者による中国か\n  らの越境EC 購入額より大きい。",
      "エ": "物販系分野のBtoC-EC 市場における市場規模は、直近の３年間は前年比で減\n  少している。",
      "オ": "物販系分野のBtoC 市場におけるEC 化率は、約30 ％である。"
    },
    "answer": "ウ",
    "explanation": "令和5年度電子商取引市場調査の2023年推計では、中国消費者による日本からの越境EC購入額が逆方向より大きい。",
    "choiceExplanations": {
      "ア": "2023年のサービス系BtoC-EC市場はデジタル系より大きい。",
      "イ": "旅行サービスの市場規模はフードデリバリーより大きい。",
      "ウ": "中国消費者の日本からの購入額が日本消費者の中国からの購入額を上回る。",
      "エ": "物販系市場は直近3年連続で前年比減少ではない。",
      "オ": "物販系のEC化率を約30%とするのは高すぎる。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q24",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 24,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "商圏分析",
    "topicTags": [
      "ライリーの法則"
    ],
    "difficulty": 3,
    "question": "Ａ市とＢ市の人口比がA：B ＝３：８である場合、それぞれの市がその中間にあ\n るＸ町からどの程度の購買力を吸引できるか、ライリー・モデルを用いて計算し\n た。計算した結果、Ａ市とＢ市の吸引力の比がA：B ＝３：２のとき、Ｘ町からＡ\n 市までの距離XA とＸ町からＢ市までの距離XB の比として、最も適切なものはど\n れか。",
    "choices": {
      "ア": "XA：XB ＝１：４",
      "イ": "XA：XB ＝１：２",
      "ウ": "XA：XB ＝１：１",
      "エ": "XA：XB ＝２：１",
      "オ": "XA：XB ＝４：１"
    },
    "answer": "イ",
    "explanation": "ライリー・モデルでは、店などが集まる市が客を引きつける力は、その市の人口に比例し、客がいる町からの距離の二乗に反比例すると考えます。Ａの力をＢの力で割ると、人口比の3÷8に、距離の比ＸＢ÷ＸＡの二乗を掛けたものになります。\n\n求める吸引力比は3÷2です。（3÷2）÷（3÷8）＝4なので、ＸＢ÷ＸＡ＝2。したがって距離ＸＡ：ＸＢは1：2です。",
    "choiceExplanations": {
      "ア": "距離比が1：4なら、Ｂの方まで4倍遠いので、人口比3÷8に4²＝16を掛けます。吸引力比は6：1になります。",
      "イ": "ＸＢがＸＡの2倍なら、人口比3÷8に2²＝4を掛け、吸引力比が3÷2になります。",
      "ウ": "両方の距離が同じなら、距離の効果は打ち消し合います。吸引力比は人口比の3：8のままです。",
      "エ": "Ａまでの距離がＢの2倍なら、人口比3÷8に（1÷2）²を掛けます。Ａの吸引力はＢよりさらに小さくなり、3：32です。",
      "オ": "Ａまでの距離がＢの4倍なら、人口比3÷8に（1÷4）²を掛けます。吸引力比は3：128です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q25",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 25,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "店舗立地法制",
    "topicTags": [
      "大規模小売店舗立地法"
    ],
    "difficulty": 3,
    "question": "大規模小売店舗立地法では大規模小売店舗の設置者に対して、その施設の配置お\n よび運営方法について合理的な範囲内で配慮を求めている。経済産業省が公表して\n いる「大規模小売店舗を設置する者が配慮すべき事項に関する指針」に挙げられてい\n る具体的な事項の組み合わせとして、最も適切なものを下記の解答群から選べ。\n\n\n ａ　駐車需要の充足等交通に係る事項\n ｂ　開店日・休業日数に係る事項\n ｃ　騒音の発生に係る事項\n ｄ　用途地域に係る事項",
    "choices": {
      "ア": "ａとｃ",
      "イ": "ａとｄ",
      "ウ": "ｂとｃ",
      "エ": "ｂとｄ",
      "オ": "ｃとｄ"
    },
    "answer": "ア",
    "explanation": "大きな店ができると、買い物の車が増えたり、車や荷物を搬入する音が出たりします。大規模小売店舗立地法の指針は、このような周辺の生活への影響を前もって考えるよう求めています。駐車場など交通のａと、騒音のｃが当てはまります。",
    "choiceExplanations": {
      "ア": "車を停める場所を十分に用意するなどの交通対策と、車や設備などから出る騒音への対策は、どちらも指針にあります。",
      "イ": "駐車需要や交通の対策は該当します。用途地域は土地の使い方を決める区分で、この指針が挙げる配慮事項ではありません。",
      "ウ": "騒音への配慮は該当します。開店日や休業日数そのものを、設問の指針は具体的な配慮事項として挙げていません。",
      "エ": "開店日や休業日数はこの指針の項目ではなく、用途地域は土地利用の規制に関わる別の制度です。",
      "オ": "騒音は指針にありますが、用途地域ではありません。もう一つ該当するのは、駐車需要や交通のａです。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q26",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 26,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "店舗立地法制",
    "topicTags": [
      "景観法",
      "景観地区"
    ],
    "difficulty": 3,
    "question": "都市、農山漁村などにおける良好な景観の形成を促進するため、景観計画の策定\n やその他の施策を総合的に講ずるために景観法が定められている。景観法に基づい\n て、市町村は、都市計画区域または準都市計画区域内の土地の区域については、市\n 街地の良好な景観の形成を図るため、都市計画に景観地区（令和６年３月末時点で\n  57 地区策定）を定めることができる。\n 　この景観地区については、都市計画法に基づいて定める必須事項と選択事項、景観\n 法に基づいて定める必須事項と選択事項がある。これらのうち、景観法に基づいて定\n める必須事項の正誤の組み合わせとして、最も適切なものを下記の解答群から選べ。\n\n\n ａ　建築物の形態意匠の制限\n ｂ　建築物の敷地面積の最低限度\n ｃ　壁面の位置の制限",
    "choices": {
      "ア": "ａ：正　ｂ：誤　ｃ：正",
      "イ": "ａ：正　ｂ：誤　ｃ：誤",
      "ウ": "ａ：誤　ｂ：正　ｃ：正",
      "エ": "ａ：誤　ｂ：正　ｃ：誤",
      "オ": "ａ：誤　ｂ：誤　ｃ：正"
    },
    "answer": "イ",
    "explanation": "景観地区は、建物の外見などを周囲と調和させるための地区です。景観法では、建物の形や色などの「形態意匠」の制限を景観地区に必ず定めます。壁を敷地のどこに置くかや、敷地を最低何平方メートルにするかは、必要に応じて定める項目です。",
    "choiceExplanations": {
      "ア": "形態意匠は必須で、敷地の最低面積は必須ではありません。壁面の位置も必要に応じて定める項目なので、ｃは誤りです。",
      "イ": "ａの形や色などの制限だけが必須です。ｂの敷地面積の最低限度とｃの壁面の位置は、定めることができる項目です。",
      "ウ": "三つの判定が逆です。景観法が必ず定めるとするのは、形態意匠の制限で、敷地面積や壁面位置ではありません。",
      "エ": "敷地面積の最低限度を必須とするｂは誤りです。建物の外見に直接関わる形態意匠の制限は必須です。",
      "オ": "敷地面積の最低限度が必須でない点は合います。形態意匠は必須で、壁面の位置の制限は任意です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q27",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 27,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "売場演出",
    "topicTags": [
      "色彩",
      "明度"
    ],
    "difficulty": 3,
    "question": "店舗施設の売場の演出やPOP に用いられる色彩に関する記述として、最も適切\n なものはどれか。",
    "choices": {
      "ア": "赤、青、黄などの色みを持った色のことを多彩色という。",
      "イ": "色の影響で遠くにあるように見える色を進出色という。",
      "ウ": "色の三属性のうち明度は無彩色には無い。",
      "エ": "明度が高い色は心理効果で大きく見せる効果があり、膨脹色という。",
      "オ": "文字と背景の色の明度のコントラストを強めると可読性を低下させる。"
    },
    "answer": "エ",
    "explanation": "明度の高い色は同じ形を大きく感じさせる膨張色として働く。\n\n正答の根拠：\nエ：高明度色は膨張して大きく見える心理効果がある。",
    "choiceExplanations": {
      "ア": "赤・青・黄など色相をもつ色は有彩色であり『多彩色』という区分ではない。",
      "イ": "遠くに見えるのは後退色、進出色は手前に迫って見える。",
      "ウ": "無彩色にも明度があり、白・灰・黒で差がある。",
      "エ": "高明度色は膨張して大きく見える心理効果がある。",
      "オ": "文字と背景の明度差を強めれば一般に可読性が上がる。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q28-p1",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 28,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "店舗財務",
    "topicTags": [
      "損益分岐点"
    ],
    "difficulty": 3,
    "question": "以下は、雑貨を販売するＡ店を経営するＸ氏と中小企業診断士（以下、「診断士」\n という。）との間で行われた会話である。この会話と下表に基づき、下記の設問に答\n えよ。\n\n\n             Ａ店のある月の損益計算書\n           売上高                    200 万円\n           売上原価                  150 万円\n                人件費           20 万円\n           固定費\n                その他の経費     25 万円\n           営業利益           ５万円\n\n\n Ｘ　氏：「最近の物価高を反映して、アルバイト従業員の賃金を上げようと考えて\n     います。うちの店の従業員はすべてアルバイトなので、時給を上げた分、\n     そのまま人件費の増加になります。健全な経営をするために、どのような\n     ことを考えることが必要でしょうか。」\n 診断士：「営業利益が出せるように計画を立てることを考えましょう。人件費が増\n     加するということは、損益分岐点売上高が上がることになります。時給は\n     どのくらい上げる予定ですか。」\n Ｘ　氏：「時給は10 ％上げようと考えています。店を運営する作業は変わらない\n     のでシフトは変えないため、総労働時間数は変わらない予定です。営業赤\n     字にならないように、損益分岐点売上高を下回らない売上高を確保するこ\n                 ①\n     とが必要なのですね。」\n 診断士：「はい、ただし、店舗の人時生産性を高めて損益分岐点売上高を下げるこ\n                 ②\n     とも検討してください。」\n\n\n（設問１）\n  　会話の中の下線部①の損益分岐点売上高について、人件費を10 ％上げた際の\n  Ａ店の損益分岐点売上高として最も適切なものはどれか。ただし、ここでは売上\n  原価率、固定費のその他の経費は一定で変化しないものとする。",
    "choices": {
      "ア": "８万円",
      "イ": "180 万円",
      "ウ": "188 万円",
      "エ": "208 万円",
      "オ": "220 万円"
    },
    "answer": "ウ",
    "explanation": "損益分岐点は、売上を増やして得る利益と固定費がちょうど等しくなり、赤字でも黒字でもなくなる点です。売上200万円、原価150万円なので、売上のうち原価を引いて残る割合は（200−150）÷200＝25％です。人件費は20万円×1.1＝22万円となり、固定費は25＋22＝47万円です。\n\n売上の25％が47万円になれば、営業利益は0です。求める売上高は47÷0.25＝188万円です。",
    "choiceExplanations": {
      "ア": "8万円は賃金改定による損益分岐点の上がり幅です。損益分岐点そのものは、前の180万円に8万円を足した188万円です。",
      "イ": "180万円は、賃金を上げる前の固定費45万円を25％で割った値です。改定後は固定費が2万円多くなります。",
      "ウ": "売上188万円の25％は47万円です。これは賃金改定後の固定費47万円と同じで、利益は0になります。",
      "エ": "売上208万円の25％は52万円です。固定費47万円を引くと5万円の利益が残るので、損益分岐点そのものではありません。",
      "オ": "売上220万円の25％は55万円です。固定費47万円を引いて8万円残り、利益が0という条件を満たしません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "part": "1",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q28-p2",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 28,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "店舗生産性",
    "topicTags": [
      "人時生産性",
      "作業改善"
    ],
    "difficulty": 3,
    "question": "以下は、雑貨を販売するＡ店を経営するＸ氏と中小企業診断士（以下、「診断士」\n という。）との間で行われた会話である。この会話と下表に基づき、下記の設問に答\n えよ。\n\n\n             Ａ店のある月の損益計算書\n           売上高                    200 万円\n           売上原価                  150 万円\n                人件費           20 万円\n           固定費\n                その他の経費     25 万円\n           営業利益           ５万円\n\n\n Ｘ　氏：「最近の物価高を反映して、アルバイト従業員の賃金を上げようと考えて\n     います。うちの店の従業員はすべてアルバイトなので、時給を上げた分、\n     そのまま人件費の増加になります。健全な経営をするために、どのような\n     ことを考えることが必要でしょうか。」\n 診断士：「営業利益が出せるように計画を立てることを考えましょう。人件費が増\n     加するということは、損益分岐点売上高が上がることになります。時給は\n     どのくらい上げる予定ですか。」\n Ｘ　氏：「時給は10 ％上げようと考えています。店を運営する作業は変わらない\n     のでシフトは変えないため、総労働時間数は変わらない予定です。営業赤\n     字にならないように、損益分岐点売上高を下回らない売上高を確保するこ\n                 ①\n     とが必要なのですね。」\n 診断士：「はい、ただし、店舗の人時生産性を高めて損益分岐点売上高を下げるこ\n                 ②\n     とも検討してください。」\n\n\n（設問２）\n  　会話の中の下線部②の人時生産性を高める取り組みに関する記述の組み合わせ\n  として、最も適切なものを下記の解答群から選べ。\n\n\n  ａ　従業員を教育してスキルアップを図り、総従業員数は変えずに、同じ仕事量\n   をするのにかかる作業時間を短くする。\n  ｂ　IT 機器を導入して作業の自動化を図り、総従業員数は変えずに、１人当た\n   りの作業時間を短くする。\n  ｃ　品揃えSKU 数を増やして、総作業時間を変えずに、１SKU 当たりの管理作\n   業時間を減らす。\n  ｄ　従業員数を増やして、総作業時間を変えずに、１人当たりの作業時間を短く\n  する。",
    "choices": {
      "ア": "ａとｂ",
      "イ": "ａとｄ",
      "ウ": "ｂとｃ",
      "エ": "ｂとｄ",
      "オ": "ｃとｄ"
    },
    "answer": "ア",
    "explanation": "人時生産性は、例えば店の粗利益を、みんなが働いた時間の合計で割った、1人が1時間働くあたりの成果です。同じ仕事をできるだけ短い合計時間で行えば、この値は上がります。同じ人数のまま教育で仕事を速くするａと、自動化で作業時間を短くするｂが当てはまります。",
    "choiceExplanations": {
      "ア": "ａでは教育によって同じ仕事を短時間で行います。ｂも、自動化によって人数を変えずに一人あたりの時間を減らすので、両方とも合計時間を短くできます。",
      "イ": "ａは合っています。ｄでは一人あたりの時間を減らしても人数を増やし、合計時間は同じです。",
      "ウ": "ｂの自動化は合計時間を減らします。ｃは品ぞろえの種類あたりの時間が減るだけで、店全体の合計時間は変わらず、成果が増えるとも示されていません。",
      "エ": "ｂは適切ですが、ｄのように同じ作業時間を多くの人で分けても、投入する時間の合計は変わりません。",
      "オ": "ｃは品数あたり、ｄは一人あたりの時間を下げています。どちらも合計時間や、時間あたりに上げた店の成果を改善すると言える条件ではありません。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "part": "2",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q29",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 29,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "売場設計",
    "topicTags": [
      "フェイス数",
      "セルフサービス"
    ],
    "difficulty": 3,
    "question": "スーパーマーケットなどのセルフサービスの店舗の売場づくりに関する記述とし\n て、最も適切なものはどれか。",
    "choices": {
      "ア": "買上点数を増やすために、レジ前の陳列商品を低単価商品から高単価商品に変\n  更する。",
      "イ": "顧客の店内動線を最短とするために、ワンウェイコントロールの商品配置をす\n  る。",
      "ウ": "ゴンドラ内のゴールデンゾーンの領域を広げるために、通路幅を狭くする。",
      "エ": "重点商品の販売量を増やすために、商品棚の重点商品のフェイス数を増やす。",
      "オ": "非計画購買を増やすために、パワーカテゴリーをフロアレイアウトの１箇所に\n  集中して陳列する。"
    },
    "answer": "エ",
    "explanation": "重点商品のフェイス数を増やせば売場での露出・視認機会や欠品しにくさが増し、販売量向上を狙える。\n\n正答の根拠：\nエ：フェイス数増加は重点商品の露出面を増やす。",
    "choiceExplanations": {
      "ア": "レジ前は低単価の衝動買い商品が適し、高単価化だけでは買上点数増につながりにくい。",
      "イ": "ワンウェイコントロールは回遊を促す配置で、顧客動線の最短化が目的ではない。",
      "ウ": "通路幅を狭めても目線と手が届きやすいゴールデンゾーンの高さは広がらない。",
      "エ": "フェイス数増加は重点商品の露出面を増やす。",
      "オ": "パワーカテゴリーを一箇所に集中すると回遊を促す機会が減り得る。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q30",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 30,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "売場演出",
    "topicTags": [
      "VMD",
      "ネガティブスペース"
    ],
    "difficulty": 3,
    "question": "VMD におけるネガティブスペースに関する記述として、最も適切なものはどれ\n か。",
    "choices": {
      "ア": "売場のグルーピングを分かりやすくすることに、ネガティブスペースは活用で\n  きない。",
      "イ": "商品在庫を適正に保つと、ネガティブスペースがなくなる。",
      "ウ": "商品の価値を高く伝えるために、ネガティブスペースを活用する。",
      "エ": "ネガティブスペースがあると、売場に対する視認率が低下する。",
      "オ": "ネガティブスペースには、プロップスなどで演出をすることができない。"
    },
    "answer": "ウ",
    "explanation": "VMDは、何を売っているかや商品の魅力が見て分かるよう、店の飾り方や商品配置を工夫することです。ネガティブスペースは、品物を詰め込まずに残す余白です。例えば一つの商品だけをゆとりのある場所に置くと、周りから区別され、特別な価値があるように見せられます。",
    "choiceExplanations": {
      "ア": "陳列の間に余白を作ると、どこからどこまでが同じ商品群かが見やすくなります。グループ分けにも使えます。",
      "イ": "余白は意図して設けることができます。在庫数が適切かどうかと、店頭の陳列に余白を作るかは別です。",
      "ウ": "商品を置かない空間が周囲にあると、視線が商品に向きやすく、商品の特別感や価値を伝えやすくなります。",
      "エ": "余白を設けることで、むしろ見てもらいたい商品が目立つ場合があります。売場が一律に見にくくなるわけではありません。",
      "オ": "余白をすべて埋める必要はありませんが、プロップスという小道具を置いて、季節感や商品の使い方を演出することもできます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q31",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 31,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "EC法制",
    "topicTags": [
      "特定商取引法",
      "最終確認画面"
    ],
    "difficulty": 3,
    "question": "インターネット上で消費者を対象に物販を行うには、特定商取引に関する法律に\n 従う必要がある。この法律では、販売業者に対し、一定の事項の表示を義務付ける\n とともに、消費者を誤認させるような表示を禁止している。\n 　この法律にかかる「通信販売の申込み段階における表示についてのガイドライン\n （消費者庁）」（令和６年11 月19 日付け）に記載されている、消費者に申込みの意思\n 表示の内容を最終的に確認させる画面（最終確認画面）の表示に関する記述の正誤の\n 組み合わせとして、最も適切なものを下記の解答群から選べ。\n\n\n ａ　例えば、５カ月分の定期購入契約の場合、１カ月分の分量のみを表示すれば、\n  当該契約に基づいて引き渡される商品の総分量や引渡し回数を最終確認画面に表\n  示する必要はない。\n ｂ　販売価格が決まっている複数の商品を消費者が購入する場合、個々の商品の販\n  売価格のみを表示すれば、支払い総額を最終確認画面に表示する必要はない。\n ｃ　商品の売買契約の申込みの撤回または解除に関して、特殊な解約方法でない場\n  合は、その条件、方法、効果などについて、消費者が明確に認識できるようにリ\n  ンク表示をして、リンク先に当該事項を明確に表示すれば、最終確認画面に表示\n  する必要はない。",
    "choices": {
      "ア": "ａ：正　　ｂ：誤　　ｃ：正",
      "イ": "ａ：正　　ｂ：誤　　ｃ：誤",
      "ウ": "ａ：誤　　ｂ：正　　ｃ：正",
      "エ": "ａ：誤　　ｂ：正　　ｃ：誤",
      "オ": "ａ：誤　　ｂ：誤　　ｃ：正"
    },
    "answer": "オ",
    "explanation": "ネット通販の最終確認画面は、注文を確定する前に、結ぶ契約の条件を買い手が見直すための画面です。定期購入なら契約全体の数量と回数、複数の商品を買うなら支払総額が分かることが必要です。通常の解約条件などは、買い手がはっきり分かるリンクを示し、その先に条件を明示する方法が認められます。",
    "choiceExplanations": {
      "ア": "ｂ・ｃは合います。ａの定期購入では、月ごとの量だけでなく、契約全体で届く量と回数が必要です。",
      "イ": "ａは誤りです。ｃでは、特殊な解約方法でなければ、条件や方法を明確に示したページへの分かりやすいリンクを使えます。",
      "ウ": "ａ・ｃの判定は合います。ｂは各商品の値段だけを示していますが、買い手がいくら払うか確認するために合計額も説明します。",
      "エ": "ｂは支払総額の表示を省けるとしていて誤りです。ｃは条件・方法などを明示したリンク先へ案内できる場合を述べていて正しいです。",
      "オ": "ａとｂは契約全体の量・回数や合計金額が必要なので誤りです。ｃは、特殊な方法でない場合に解約条件を明確なリンクで示す方法として正しいです。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q32",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 32,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "在庫管理",
    "topicTags": [
      "定期発注方式",
      "調達期間"
    ],
    "difficulty": 3,
    "question": "小売店舗における在庫管理に関する記述として、最も適切なものはどれか。",
    "choices": {
      "ア": "安全在庫を設定する場合、欠品のリスクを小さくするためには、安全係数を低\n  く設定する必要がある。",
      "イ": "ダブルビン方式を採用している場合、発注量は補充点の２倍に相当する量であ\n  る。",
      "ウ": "定期発注方式を採用している場合、発注から納品までの調達期間を長くする\n  と、発注のための需要予測量は多くなる。",
      "エ": "定期発注方式を採用している場合、発注間隔を長くすると、発注１回当たりの\n  発注量は少なくなる。",
      "オ": "定量発注方式を採用している場合、発注点に基づいて発注すれば、販売量の増\n  減にかかわらず、発注間隔は一定になる。"
    },
    "answer": "ウ",
    "explanation": "定期発注は、例えば毎週月曜日というように決めた間隔で注文する方法です。注文した商品が届くまでにも在庫は売れます。そのため、発注間隔に加え、注文から届くまでの調達期間にどれだけ売れるかを見込んで発注します。調達期間が長いほど予測する期間が延び、見込む需要量も増えます。",
    "choiceExplanations": {
      "ア": "安全在庫は、予想より売れても品切れしないように置いておく分です。品切れの危険を小さくしたいなら、安全係数を高め、予備を多くします。",
      "イ": "ダブルビン方式は二つの箱を使い、一方が空になったら1箱分を注文します。発注する量は発注点相当で、補充点の2倍ではありません。",
      "ウ": "調達期間が長くなると、入荷までの間にさらに売れる分を在庫でまかなう必要があります。したがって発注に使う需要予測量は増えます。",
      "エ": "発注の間隔を長くすると、次の注文までに備える期間も長くなります。需要が同じペースなら、通常は一度の注文量が増えます。",
      "オ": "定量発注は在庫が一定水準に減ったときに注文する方法です。売れるのが速ければ早く注文し、遅ければ次の注文まで長く空きます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q33",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 33,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "需要予測",
    "topicTags": [
      "指数平滑法",
      "全員正解訂正"
    ],
    "difficulty": 3,
    "question": "需要予測に関する記述として、最も適切なものはどれか。",
    "choices": {
      "ア": "移動平均法を用いた需要予測値に、最近の需要実績をより大きく反映させたい\n  場合、算術平均する過去の実績値の期間をより長くすればよい。",
      "イ": "月次の時系列データの変動要素の１つである季節変動は、３カ月を１つの期と\n  して、各期の増加または減少の方向を持続する変動のことである。",
      "ウ": "指数平滑法を用いた需要予測値は、当期の実績値と前期の予測値の差分に平滑\n  化係数を乗算した値を、前期の予測値に加算した値である。",
      "エ": "重回帰分析を用いて予測値を求める場合、各説明変数の間に強い相関関係が認\n  められるほど、回帰係数をより適切に推定することができる。",
      "オ": "予測値と実績値の差を予測誤差とした場合、予測精度は、当該値の符号が正で\n  あれば高く、負であれば低いと評価することができる。"
    },
    "answer": [
      "ア",
      "イ",
      "ウ",
      "エ",
      "オ"
    ],
    "explanation": "2025年9月2日の公式訂正で、問題が不適切だったため、すべての受験者の解答が正解扱いになりました。ここでは、各選択肢を採点と切り離して、需要予測の考え方を確認します。指数平滑法では、今期の予測が20、実績が30、係数が0.2なら、来期の予測は20＋0.2×（30−20）＝22です。予測をいつ作ったかと、どの期を予測した値かを区別すると、式の意味を確認できます。",
    "choiceExplanations": {
      "ア": "採点上は正解です。移動平均で直近の実績をより強く反映するには、平均に使う期間を短くします。期間を長くすると、最近の1回分の重みが小さくなります。",
      "イ": "採点上は正解です。季節変動は、夏の冷房用品のように、毎年の同じ時期に似た動きが現れるものです。3カ月ごとに増減の同じ向きが続くという定義ではありません。",
      "ウ": "採点上は正解です。指数平滑法では、今期の予測値に係数×（今期の実績値−今期の予測値）を足して来期の予測を作ります。「前期の予測値」を、前期に立てた今期の予測と読むかで、指す値が変わります。",
      "エ": "採点上は正解です。説明変数同士が強く似た動きをすると、それぞれの効果を分けにくくなります。そのため各回帰係数を安定して求められるとは限りません。",
      "オ": "採点上は正解です。誤差の正負は予測が大きすぎたか小さすぎたかを示します。精度を見るには、誤差の大きさを絶対値などで測ります。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理・2025年9月2日正解訂正（第33問は全受験者の解答を正解として扱う）",
    "officialAnswerNumber": "全員正解（令和7年9月2日訂正）",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q34",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 34,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "物流輸送",
    "topicTags": [
      "RORO船",
      "モーダルシフト"
    ],
    "difficulty": 3,
    "question": "輸送手段と輸送ネットワークの特徴に関する記述として、最も適切なものはどれ\n か。",
    "choices": {
      "ア": "RORO 船による貨物輸送では、トラクター・トレーラー方式の車両が自走し\n  て荷役を行う場合、トレーラーのみを無人航送する。",
      "イ": "貨物自動車運送事業法における特別積合せ貨物運送の輸送ネットワークは、集\n  貨された貨物の仕分けや積合せを行わずに直行輸送する、いわゆるポイント・\n  トゥ・ポイント型である。",
      "ウ": "トラック輸送から鉄道輸送へのモーダルシフトは、コンテナリゼーションを阻\n  害する。",
      "エ": "トラック輸送の契約に関する「標準貨物自動車運送約款」では、荷主都合による\n  荷待ち時間の対価を運賃に含めている。",
      "オ": "日本全体の年間のトラック輸送量を営業用トラックと自家用トラックとで分担\n  する割合（分担率）は、自家用トラックの方が高い。"
    },
    "answer": "ア",
    "explanation": "RORO船は、車両が船と岸の間をつなぐ通路を走って、荷物を積み卸す船です。トラクターは連結した荷台を引く車で、トレーラーは貨物を載せる荷台です。この方式の車両であれば、トラクターで船に載せ、貨物を積んだトレーラーだけを置いて、運転者が同乗せずに運ぶことができます。",
    "choiceExplanations": {
      "ア": "トラクターが荷台を引いて船に乗せ、トレーラーを切り離します。航行中にトラクターや運転者が付き添わずに荷物を運ぶ無人航送ができます。",
      "イ": "特別積合せ貨物運送では、異なる荷主の貨物を集めて仕分け、同じ方向へ送るものを積み合わせます。一件ずつ直接届ける形の説明ではありません。",
      "ウ": "トラック輸送の一部を鉄道に切り替える際、同じコンテナを積み替えることもできます。鉄道への切替えとコンテナ化は両立します。",
      "エ": "荷主の都合で荷物の積込みなどを待つ時間には、運送そのものの運賃とは別に待機時間料がかかります。",
      "オ": "全国のトラックによる輸送では、他人の荷物を運ぶ営業用トラックの方が、自社の荷物を運ぶ自家用トラックより輸送量の分担率が高くなっています。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q35",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 35,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "物流管理",
    "topicTags": [
      "ユニットロード",
      "包装モジュール"
    ],
    "difficulty": 3,
    "question": "物流におけるユニットロードに関する記述として、最も適切なものはどれか。",
    "choices": {
      "ア": "DFL（Design For Logistics）は、ユニットロードに適合するように、輸送機関\n  を見直して、積載効率などを向上させるという考え方である。",
      "イ": "PI（Physical Internet）は、各社専用の多様なユニットロードを推奨する物流シ\n  ステムである。",
      "ウ": "複合一貫輸送は、ユニットロードを組み替えながら、１種類の輸送機関を利用\n  して行う輸送のことである。",
      "エ": "包装モジュールは、ユニットロードシステムによる流通効率化を目的として、\n  体系化された輸送包装寸法を得るための基準となる数値である。",
      "オ": "ユニットロード化は、貨物の積み込みや取り卸しなどの荷役効率を低下させる。"
    },
    "answer": "エ",
    "explanation": "ユニットロードは、一つずつ運ぶと手間のかかる荷物を、パレットなどで一まとまりにして扱う方法です。いろいろな箱をすき間なくまとめ、保管や運搬に使えるよう、包装寸法の基準を決めます。この基準となる数値を包装モジュールといいます。",
    "choiceExplanations": {
      "ア": "DFLでは、運びやすいように製品や包装を設計することから考えます。使う輸送手段だけを見直すという説明ではありません。",
      "イ": "フィジカルインターネットは、標準化された容器や仕組みを事業者で共有する考え方です。会社ごとに別々の規格を使うことを勧めるわけではありません。",
      "ウ": "複合一貫輸送は、例えばトラックと鉄道のように複数の輸送機関を使って通しで運びます。一種類だけを使うという点が違います。",
      "エ": "箱の長さや幅などを決めるときの基準が包装モジュールです。箱をパレットなどに効率よく組み合わせて運ぶことに役立ちます。",
      "オ": "荷物を一つのまとまりにすれば、パレットをフォークリフトで運ぶなど、積み降ろしにかける手間や時間を減らせます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q36",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 36,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "物流輸送",
    "topicTags": [
      "帰り荷",
      "実車率",
      "積載率"
    ],
    "difficulty": 3,
    "question": "荷主であるＡ社とＢ社は、Ｘ県とＹ県の間でトラックによる社内輸送をそれぞれ\n 行っており、このたび協力して帰り荷の確保という取組を行った。この取組前を基\n 準とした取組後の変化に関する記述として、最も適切なものを次ページの解答群か\n ら選べ。\n 　なお、次ページの条件のみを踏まえて解答すること。\n\n\n 【取組前】\n 　Ａ社とＢ社の輸送では、トラックがそれぞれ１台ずつ運行していた。\n 　Ａ社の貨物を積載したトラックは、Ｘ県の倉庫AX からＹ県の倉庫AY へ貨物を\n 積載して走行（実車走行）した後に、倉庫AY から倉庫AX へ貨物を積載せずに走行\n （空車走行）していた。\n 　Ｂ社の貨物を積載したトラックは、Ｙ県の倉庫BY からＸ県の倉庫BX へ実車走\n 行した後に、倉庫BX から倉庫BY へ空車走行していた。\n\n\n\n\n\n 【取組後】\n 　トラック１台で、Ａ社の実車走行後にＢ社の貨物を積載して輸送する帰り荷の確\n 保という取組を行った。\n 　トラックは、①倉庫AX でＡ社の貨物を積載してから倉庫AY へ実車走行した後\n に、②倉庫BY へ空車走行して、③倉庫BY でＢ社の貨物を積載してから倉庫BX へ\n 実車走行し、④倉庫AX へ空車走行した。\n\n【解答に当たっての条件】\n  ・トラックの最大積載量は、【取組前】と【取組後】におけるすべての輸送において\n   同じである。また、輸送貨物量は、Ａ社の倉庫AX から倉庫AY への輸送と、\n   Ｂ社の倉庫BY から倉庫BX への輸送においてすべて同じである。\n  ・トラックの実車率はトラックの走行距離に占める実際に貨物を積載して走行し\n   た距離の割合であり、積載率は貨物を積載して走行するトラックの最大積載量\n   に占める実際に積載した貨物の量の割合である。\n  ・【取組後】の空車走行の距離（②倉庫AY と倉庫BY の間の距離と④倉庫AX と倉\n   庫BX の間の距離の合計）は、【取組前】のＡ社の空車走行の距離（倉庫AX と倉\n   庫AY の間の距離）とＢ社の空車走行の距離（倉庫BX と倉庫BY の間の距離）の\n   合計よりも短いとする。",
    "choices": {
      "ア": "トラックの実車率と積載率はともに変わらなかった。",
      "イ": "トラックの実車率と積載率はともに上昇した。",
      "ウ": "トラックの実車率と積載率はともに低下した。",
      "エ": "トラックの実車率は変わらなかったが、積載率は上昇した。",
      "オ": "トラックの実車率は上昇したが、積載率は変わらなかった。"
    },
    "answer": "オ",
    "explanation": "実車率は「荷物を載せて走った距離÷全部の走行距離」、積載率は「荷物の量÷載せられる最大の量」です。帰りの県間移動でＢ社の荷物を運ぶようにしても、二社の荷物を載せて走る区間は同じです。荷物なしで走る距離だけが短くなるので、分母が小さくなり、実車率は上がります。荷物の量と載せられる最大量は変わらないため、積載率は同じです。",
    "choiceExplanations": {
      "ア": "積載率は同じですが、空車の距離が短くなります。同じ距離を荷物ありで走りながら、走行全体が減るので、実車率は上がります。",
      "イ": "実車率は上がります。一方、二社の貨物量とトラックの最大積載量は条件で同じなので、積載率が上がるわけではありません。",
      "ウ": "空車の走行距離が減ると、走った距離に対して荷物を載せていた割合は上がります。積載率も、荷物の量と最大量が同じため下がりません。",
      "エ": "空車で走る距離が短くなるので実車率は上がります。積載率は、荷物を載せて走るときの量と最大量で決まり、変わりません。",
      "オ": "荷物を載せて走る距離は同じで、総走行距離は短くなるので実車率は上がります。積む量と最大積載量は同じなので積載率は変わりません。"
    },
    "explanationCoverage": "full",
    "hasImage": true,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "imageUrls": [
      "/images/questions/chusho-kigyo-shindanshi/2025/unei/2025-D-source-page-33.png"
    ],
    "imageAltTexts": [
      "令和7年度運営管理第36問の原本図表（PDF 33ページ）"
    ],
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q37",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 37,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "物流センター",
    "topicTags": [
      "DPS",
      "DAS",
      "ASN"
    ],
    "difficulty": 3,
    "question": "物流センターの運営に関する記述として、最も適切なものはどれか。",
    "choices": {
      "ア": "ASN は、荷受側がSCM ラベルの情報をもとに作成する情報である。",
      "イ": "DPS は摘み取り方式ピッキングで利用され、DAS は種まき方式ピッキングで\n  利用される機器である。",
      "ウ": "トラック予約受付システムは、トラックが特定の時間帯に集中して到着するよ\n  うに到着時間を調整するために利用されている。",
      "エ": "パレタイザは、パレットから貨物を取り卸すマテハン機器である。",
      "オ": "物流ABC は、自社が管理不可能な物流コストを詳細に算出する方法である。"
    },
    "answer": "イ",
    "explanation": "DPSは摘み取り方式で商品所在・数量を表示し、DASは種まき方式で仕分け先への投入を表示する。\n\n正答の根拠：\nイ：DPSとDASの用途を正しく対応させている。",
    "choiceExplanations": {
      "ア": "ASNは出荷側が荷受側へ送る事前出荷情報で、荷受側が作成するものではない。",
      "イ": "DPSとDASの用途を正しく対応させている。",
      "ウ": "予約受付は到着の集中を緩和して荷待ちを減らす。集中させる目的ではない。",
      "エ": "パレタイザは貨物をパレットへ積み付ける。取り卸しはデパレタイザ。",
      "オ": "物流ABCは活動に基づき物流コストを算定する方法で、管理不可能な費用だけを求めない。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q38",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 38,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "商品識別",
    "topicTags": [
      "GTIN-14",
      "インジケータ"
    ],
    "difficulty": 3,
    "question": "物流センターなどで、入出庫管理や在庫管理などにおいて利用されるGTIN-14\n のインジケータ部分が表現している内容として、最も適切なものはどれか。",
    "choices": {
      "ア": "商品の価格",
      "イ": "商品の原産国",
      "ウ": "商品の製造日",
      "エ": "入力ミスや読み誤り防止の数字",
      "オ": "包装商品の荷姿や販売促進の情報"
    },
    "answer": "オ",
    "explanation": "GTIN-14は、物流のために段ボール箱などの包装された商品を識別する14桁のコードです。先頭のインジケータは、例えば同じ商品でも箱に何個まとめたかが違う場合など、包装の形態や販促用などの区分を見分けるために使います。",
    "choiceExplanations": {
      "ア": "インジケータは包装などを見分けるための桁です。箱の価格や商品の販売価格を表す数字ではありません。",
      "イ": "先頭のインジケータは包装の違いなどを表す番号です。商品の原材料や製造地の国を示すものではありません。",
      "ウ": "インジケータを見ても商品を作った年月日は分かりません。製造日などの情報を示すには、別のデータが必要です。",
      "エ": "読み取りや入力を誤ったかを確かめる数字は、末尾のチェックデジットです。先頭のインジケータとは役割が違います。",
      "オ": "個数が異なる箱や販売促進用の包装など、形や扱いの違いで箱を識別したい場合に、インジケータを使い分けます。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q39",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 39,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "商品識別",
    "topicTags": [
      "生鮮標準商品コード",
      "EDI"
    ],
    "difficulty": 3,
    "question": "以下は、生鮮分野のビジネスの効率化につながる生鮮標準商品コードに関する記\n 述である。空欄Ａ～Ｃに入る語句の組み合わせとして、最も適切なものを下記の解\n 答群から選べ。\n\n\n 　生鮮標準商品コードは、主に　 Ａ  で利用することを想定した標準商品コー\n ドである。農林水産省が1997 年度から５年間実施した食品流通情報化基盤開発事\n 業で 　 Ｂ  を対象に検討され、 　 Ｃ  から始まる13 桁の体系で制定され\n た。その後、2006 年度から３年間実施された経済産業省の流通システム標準化事\n 業で一部見直しが行われた。",
    "choices": {
      "ア": "Ａ：EDI　　　　　Ｂ：白物４品　　Ｃ：2001",
      "イ": "Ａ：EDI　　　　　Ｂ：白物４品　　Ｃ：4922",
      "ウ": "Ａ：EDI　　　　　Ｂ：生鮮４品　　Ｃ：4922",
      "エ": "Ａ：品質管理　　Ｂ：生鮮４品　　Ｃ：2001",
      "オ": "Ａ：品質管理　　Ｂ：白物４品　　Ｃ：2001"
    },
    "answer": "ウ",
    "explanation": "生鮮標準商品コードは、生鮮品を企業間で注文するときに、店と仕入先が同じ商品を指せるようにした番号です。注文などの情報を電子的にやり取りするEDIでの利用を想定し、生鮮4品を対象に検討されました。設問の番号は、先頭の4桁が4922で、全体は13桁です。",
    "choiceExplanations": {
      "ア": "ＡのEDIは合っています。対象は白物4品ではなく生鮮4品で、先頭の4桁は2001ではなく4922です。",
      "イ": "用途がEDIで、先頭が4922という点は合います。ただし、検討したのは白物4品ではなく生鮮4品です。",
      "ウ": "発注などの電子データ交換がEDIで、コードの検討対象は生鮮4品です。その13桁のコードは4922から始まります。",
      "エ": "生鮮4品は合っています。Ａは商品の品質評価ではなく、企業間で発注などのデータを交換するEDIで、Ｃは4922です。",
      "オ": "商品を品質で等級分けする番号ではありません。生鮮4品を対象として、EDIで使うために定めた4922で始まるコードです。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q40-p1",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 40,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "データ分析",
    "topicTags": [
      "アソシエーション分析",
      "コンフィデンス"
    ],
    "difficulty": 3,
    "question": "あるスーパーマーケットで、POS データからクロスセルの対象商品を見つける\n 目的でアソシエーション分析を行う。対象とした３つの商品Ａ、Ｂ、Ｃについて、\n 対象期間の発行レシート枚数を整理したところ、次の表のような結果となった。こ\n の結果を用いて、下記の設問に答えよ。\n\n\n      レシートで確認された対象商品 該当するレシートの枚数\n      Ａのみ                                           400\n      Ｂのみ                                           200\n      Ｃのみ                                           600\n      Ａ、Ｂのみ                                      1200\n      Ａ、Ｃのみ                                       800\n      Ｂ、Ｃのみ                                      1000\n      Ａ、Ｂ、Ｃすべて                                 600\n      Ａ、Ｂ、Ｃのいずれも購入無し                    1200\n      合計                                            6000\n\n\n\n（設問１）\n  　商品Ａからみた商品Ｂの信頼度（コンフィデンス）として、最も適切なものはど\n  れか。\n\n\n                   ア　1　9\n\n                   イ　1　6",
    "choices": {
      "ア": "1/9",
      "イ": "1/6",
      "ウ": "7/15",
      "エ": "8/15",
      "オ": "3/5"
    },
    "answer": "オ",
    "explanation": "Ａから見たＢの信頼度は、Ａを買ったレシートのうち、Ｂも買った割合です。Ａを買ったのはＡのみ400、ＡＢのみ1,200、ＡＣのみ800、全部600で計3,000枚です。そのうちＢも買ったのはＡＢのみ1,200と全部600を足した1,800枚です。したがって1,800÷3,000＝3/5です。",
    "choiceExplanations": {
      "ア": "1/9ではありません。Ａを買った3,000枚のうち、Ｂも含む1,800枚は半分より多いです。",
      "イ": "1/6はＡとＢの両方を買った1,800枚を、Ａを買った3,000枚で割った割合と合いません。",
      "ウ": "7/15では、Ａの購入レシートの半分もＢを買っていないことになります。実際には3,000枚中1,800枚です。",
      "エ": "8/15を分母3,000枚に直すと1,600枚相当です。ＡＢのみとＡＢＣ全部を合わせた件数は1,800枚です。",
      "オ": "ＡとＢの両方がある1,800枚を、Ａがある3,000枚で割ります。割る前にＡＢＣ全部の600枚も両方の集計に含めます。"
    },
    "explanationCoverage": "full",
    "hasImage": true,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "part": "1",
    "imageUrls": [
      "/images/questions/chusho-kigyo-shindanshi/2025/unei/2025-D-source-page-37.png",
      "/images/questions/chusho-kigyo-shindanshi/2025/unei/2025-D-source-page-38.png"
    ],
    "imageAltTexts": [
      "令和7年度運営管理第40問の原本図表（PDF 37ページ）",
      "令和7年度運営管理第40問の原本図表（PDF 38ページ）"
    ],
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q40-p2",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 40,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "データ分析",
    "topicTags": [
      "アソシエーション分析",
      "リフト値"
    ],
    "difficulty": 3,
    "question": "あるスーパーマーケットで、POS データからクロスセルの対象商品を見つける\n 目的でアソシエーション分析を行う。対象とした３つの商品Ａ、Ｂ、Ｃについて、\n 対象期間の発行レシート枚数を整理したところ、次の表のような結果となった。こ\n の結果を用いて、下記の設問に答えよ。\n\n\n      レシートで確認された対象商品 該当するレシートの枚数\n      Ａのみ                                           400\n      Ｂのみ                                           200\n      Ｃのみ                                           600\n      Ａ、Ｂのみ                                      1200\n      Ａ、Ｃのみ                                       800\n      Ｂ、Ｃのみ                                      1000\n      Ａ、Ｂ、Ｃすべて                                 600\n      Ａ、Ｂ、Ｃのいずれも購入無し                    1200\n      合計                                            6000\n\n\n\n（設問２）\n  　商品Ａと商品Ｂを併買した購買パターンのリフト値として、最も適切なものは\n  どれか。\n\n\n                   ア　3　5\n\n                   イ　5　6",
    "choices": {
      "ア": "3/5",
      "イ": "5/6",
      "ウ": "1",
      "エ": "16/15",
      "オ": "6/5"
    },
    "answer": "オ",
    "explanation": "リフト値は、Ａを買った人がＢも買う割合が、客全体でＢが買われる割合の何倍かです。Ａを買った3,000枚のうち、Ｂも買ったのは1,800枚で、信頼度は3/5です。レシート全体では、Ｂのみ200、ＡＢのみ1,200、ＢＣのみ1,000、全部600を足した3,000枚にＢがあり、3,000÷6,000＝1/2です。したがってリフト値は（3/5）÷（1/2）＝6/5です。",
    "choiceExplanations": {
      "ア": "3/5はＡを買った場合のＢの購入割合です。リフト値は、さらに全体でＢが買われる割合で割ります。",
      "イ": "5/6は6/5の逆です。全体でのＢの購入割合を基準にするので、全体の割合を信頼度で割る順番ではありません。",
      "ウ": "リフト値が1なら、Ａを買う場合も全体もＢを買う割合が同じです。この表では60％と50％で異なります。",
      "エ": "16/15ではなく、Ａを買ったときの60％を全体の50％で割るので、1.2倍、分数で6/5です。",
      "オ": "Ａを買ったときにはＢの購入割合が3/5です。全体の1/2で割ると6/5で、Ａを買った場合にＢを選ぶ割合が高いと分かります。"
    },
    "explanationCoverage": "full",
    "hasImage": true,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "part": "2",
    "imageUrls": [
      "/images/questions/chusho-kigyo-shindanshi/2025/unei/2025-D-source-page-37.png",
      "/images/questions/chusho-kigyo-shindanshi/2025/unei/2025-D-source-page-38.png"
    ],
    "imageAltTexts": [
      "令和7年度運営管理第40問の原本図表（PDF 37ページ）",
      "令和7年度運営管理第40問の原本図表（PDF 38ページ）"
    ],
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  },
  {
    "id": "chusho-kigyo-shindanshi-2025-annual-unei-q41",
    "exam": "chusho-kigyo-shindanshi",
    "session": "unei",
    "year": 2025,
    "season": "annual",
    "qNumber": 41,
    "subject": "運営管理",
    "type": "multiple-choice",
    "category": "食品安全",
    "topicTags": [
      "HACCP",
      "危害要因分析"
    ],
    "difficulty": 3,
    "question": "HACCP の７原則のうち最初に行うべき手順として、最も適切なものはどれか。",
    "choices": {
      "ア": "改善措置の設定",
      "イ": "危害要因分析の実施",
      "ウ": "記録と保存方法の設定",
      "エ": "重要管理点（CCP）の決定",
      "オ": "モニタリング方法の設定"
    },
    "answer": "イ",
    "explanation": "HACCPは、食品を作る各段階で、何が安全を損ねるかを予想し、危険を防ぐための手順を決める考え方です。まず、原材料の受入れから製造・出荷まで、どんな危害要因があり得るかを調べます。対策する箇所や、対策を確かめる方法は、この分析結果をもとに決めます。",
    "choiceExplanations": {
      "ア": "改善措置は、安全を保つための基準から外れた場合に、製品の扱いや工程の直し方を決めるものです。危害要因の分析より後です。",
      "イ": "7原則の最初は危害要因分析です。どの工程で何が安全の問題になり得るかを洗い出します。",
      "ウ": "記録と保存方法は、決めた管理が実際に行われたと後で確認するためのものです。管理する危害や方法を決めた後に考えます。",
      "エ": "重要管理点は、危害を防いだり許容できる程度に下げたりするために、特に管理が必要な箇所です。まず危害を分析してから決めます。",
      "オ": "モニタリング方法は、管理が必要な場所で基準を守れているか、どう確認するかを決めます。危害要因や重要管理点を決めた後の作業です。"
    },
    "explanationCoverage": "full",
    "hasImage": false,
    "sourcePdfUrl": "https://www.jf-cmca.jp/attach/test/shikenmondai/1ji2025/D1JI2025.pdf",
    "sourceAnswerUrl": "https://www.jf-cmca.jp/attach/test/r07/1ji_seikai/d_v2_20250902.pdf",
    "sourceAttribution": "一般社団法人日本中小企業診断士協会連合会・令和7年度中小企業診断士第1次試験 D運営管理",
    "license": "JF-CMCA-attributed",
    "lastUpdated": "2026-10-11"
  }
];
