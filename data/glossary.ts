import type { ExamCode } from "@/lib/questions/types";

export interface GlossaryTerm {
  /** 用語名 */
  term: string;
  /** よみ（五十音順ソート用） */
  reading: string;
  /** 英語表記 */
  english?: string;
  /** 短い定義 */
  short: string;
  /** 詳細説明（2-4 文） */
  detail: string;
  /** 関連トピックタグ（/topics へリンク） */
  relatedTopics?: string[];
  /** 資格ごとの出題例（questionPagePath で生成） */
  examples?: { exam: ExamCode; href: `/q/${string}` }[];
  /** カテゴリ */
  category:
    | "basics"
    | "algorithm"
    | "hardware"
    | "system"
    | "network"
    | "database"
    | "security"
    | "development"
    | "management"
    | "strategy"
    | "estate"
    | "finance"
    | "labor"
    | "health"
    | "electric"
    | "fire"
    | "law";
}

export const GLOSSARY_CATEGORY_LABELS: Record<GlossaryTerm["category"], string> =
  {
    basics: "基礎理論",
    algorithm: "アルゴリズム",
    hardware: "ハードウェア",
    system: "システム構成",
    network: "ネットワーク",
    database: "データベース",
    security: "セキュリティ",
    development: "開発技術",
    management: "マネジメント",
    strategy: "戦略・経営",
    estate: "不動産・民法",
    finance: "保険・税金",
    labor: "労働・年金",
    health: "労働安全衛生",
    electric: "電気",
    fire: "危険物",
    law: "法務",
  };

export const GLOSSARY: GlossaryTerm[] = [
  {
    term: "ACID",
    reading: "あしっど",
    english: "Atomicity, Consistency, Isolation, Durability",
    category: "database",
    short: "信頼できるトランザクションが満たすべき 4 性質。",
    detail:
      "原子性（Atomicity）/ 一貫性（Consistency）/ 独立性（Isolation）/ 永続性（Durability）の 4 つを指す。RDBMS の基本要件で、SC/DB 試験で頻出。BASE と対比される。",
    relatedTopics: ["トランザクション", "ロック"],
  },
  {
    term: "B木 / B+木",
    reading: "びーき",
    english: "B-tree / B+-tree",
    category: "database",
    short: "ディスクアクセスを最小化する平衡多分木索引構造。",
    detail:
      "RDBMS の索引（インデックス）として広く使われる。B+ 木は葉ノードが連結リストを構成し、範囲検索に強い。MySQL InnoDB や PostgreSQL の B-tree 索引はこの構造。",
    relatedTopics: ["インデックス", "正規化"],
  },
  {
    term: "CIDR",
    reading: "さいだー",
    english: "Classless Inter-Domain Routing",
    category: "network",
    short: "クラスフルアドレス制を廃したサブネット表記方式。",
    detail:
      "IP アドレスを `192.168.0.0/24` のようにプレフィックス長で表現する。サブネット計算が頻出問題。NW・SC 試験で必須知識。",
    relatedTopics: ["サブネット", "TCP/IP", "IPv4"],
  },
  {
    term: "DNS",
    reading: "でぃーえぬえす",
    english: "Domain Name System",
    category: "network",
    short: "ドメイン名と IP アドレスを変換する階層型分散システム。",
    detail:
      "再帰問合せ・反復問合せの違いや、A/AAAA/CNAME/MX/TXT などのレコード種類が頻出。DNSSEC・DoH/DoT などのセキュア化方式も近年の出題ポイント。",
    relatedTopics: ["TCP/IP", "セキュリティ"],
  },
  {
    term: "EVM",
    reading: "いーぶいえむ",
    english: "Earned Value Management",
    category: "management",
    short: "進捗・コスト・実績を統合的に管理する PM 手法。",
    detail:
      "PV (計画値) / EV (出来高) / AC (実コスト) と、SV/CV/SPI/CPI を計算する設問が PM 試験で頻出。差異分析と完成時総コスト予測に使う。",
    relatedTopics: ["PMBOK", "進捗管理"],
  },
  {
    term: "ITIL",
    reading: "あいてぃる",
    english: "Information Technology Infrastructure Library",
    category: "management",
    short: "IT サービスマネジメントのベストプラクティス集。",
    detail:
      "現行は ITIL 4。サービスバリューシステム（SVS）・34 のプラクティスを定義。SM 試験で必須、AU・SC 試験でも周辺知識として頻出。",
    relatedTopics: ["サービスマネジメント", "SLA"],
  },
  {
    term: "JIT (Just-In-Time)",
    reading: "じゃすといんたいむ",
    english: "Just-In-Time",
    category: "strategy",
    short: "必要な時に必要な量だけ生産・調達する手法。",
    detail:
      "トヨタ生産方式の中核概念。在庫を減らしリードタイムを短縮する。ストラテジ系・経営戦略マネジメントで出題されることがある。",
    relatedTopics: ["在庫管理"],
  },
  {
    term: "OAuth 2.0",
    reading: "おーおーす",
    english: "OAuth 2.0",
    category: "security",
    short: "アクセス権限を委譲するための業界標準プロトコル。",
    detail:
      "クライアントがリソースサーバーにアクセスする許可を、リソースオーナーから取得するための仕組み。SC・AP・SG 試験で頻出。Authorization Code Flow が中心。",
    relatedTopics: ["認証", "OAuth", "OIDC"],
  },
  {
    term: "OWASP Top 10",
    reading: "おわすぷとっぷてん",
    english: "OWASP Top 10",
    category: "security",
    short: "Web アプリで最重要の脆弱性 10 種を OWASP が公表するリスト。",
    detail:
      "SQL インジェクション・XSS・CSRF・認証不備などが含まれ、SC 試験の必須知識。最新版は 2025 年版（2026 年 1 月公開）で、数年ごとに更新される。",
    relatedTopics: ["XSS", "CSRF", "SQLインジェクション", "OWASP"],
  },
  {
    term: "PMBOK",
    reading: "ぴんぼっく",
    english: "Project Management Body of Knowledge",
    category: "management",
    short: "PM の知識体系標準。PMI が発行する。",
    detail:
      "現行は第 7 版で、原則ベースのアプローチに転換した。10 知識エリアと 5 プロセス群（旧版）の対応関係は PM 試験で頻出。",
    relatedTopics: ["PMBOK", "WBS", "EVM"],
  },
  {
    term: "RAID",
    reading: "れいど",
    english: "Redundant Array of Independent Disks",
    category: "system",
    short: "複数ディスクを束ねて性能・信頼性を高める方式。",
    detail:
      "RAID 0/1/5/6/10 の特徴と必要ディスク数・実効容量・耐故障数を覚える。AP・FE 試験で必須、NW・DB でも周辺知識として出る。",
    relatedTopics: ["可用性", "ストレージ"],
  },
  {
    term: "SLA",
    reading: "えすえるえー",
    english: "Service Level Agreement",
    category: "management",
    short: "サービス提供者と利用者の間で結ぶ品質保証契約。",
    detail:
      "稼働率・応答時間・サポート対応時間などを数値で合意する。SLO（社内目標）・OLA（社内合意）との違いに注意。SM・SC・AU 試験で頻出。",
    relatedTopics: ["サービスマネジメント"],
  },
  {
    term: "SQL インジェクション",
    reading: "えすきゅーえるいんじぇくしょん",
    english: "SQL Injection",
    category: "security",
    short: "入力値経由で意図しない SQL を実行させる攻撃。",
    detail:
      "対策はプリペアドステートメント（バインド機構）の使用が基本。入力エスケープのみは不完全。SC・SG・AP で頻出。",
    relatedTopics: ["SQLインジェクション", "OWASP", "XSS"],
  },
  {
    term: "TCP/IP",
    reading: "てぃーしーぴーあいぴー",
    english: "TCP/IP",
    category: "network",
    short: "インターネットの基本通信プロトコル群。",
    detail:
      "リンク層・インターネット層・トランスポート層・アプリケーション層の 4 層モデル。OSI 参照モデルとの対比が頻出。NW 試験で必須。",
    relatedTopics: ["TCP/IP", "OSI"],
  },
  {
    term: "WBS",
    reading: "だぶりゅびーえす",
    english: "Work Breakdown Structure",
    category: "management",
    short: "プロジェクトの作業を階層的に分解した構造図。",
    detail:
      "成果物指向（Deliverable-oriented）に分解するのが基本。最下層がワークパッケージ。PM 試験で必須。",
    relatedTopics: ["PMBOK", "WBS"],
  },
  {
    term: "XSS",
    reading: "くろすさいとすくりぷてぃんぐ",
    english: "Cross-Site Scripting",
    category: "security",
    short: "他サイトの利用者ブラウザに不正スクリプトを実行させる攻撃。",
    detail:
      "反射型・蓄積型・DOM 型の 3 種類。対策は出力エスケープと CSP（Content-Security-Policy）。SC・SG で頻出。",
    relatedTopics: ["XSS", "OWASP", "CSRF"],
  },
  {
    term: "アジャイル",
    reading: "あじゃいる",
    english: "Agile",
    category: "development",
    short: "短い反復で漸進的にソフトウェアを開発する手法群。",
    detail:
      "スクラム・XP・カンバンなどの実装。ウォーターフォールとの対比、アジャイル宣言の 4 つの価値・12 の原則が頻出。",
    relatedTopics: ["アジャイル", "スクラム"],
  },
  {
    term: "公開鍵暗号",
    reading: "こうかいかぎあんごう",
    english: "Public-key Cryptography",
    category: "security",
    short: "公開鍵と秘密鍵のペアで暗号化・署名を行う方式。",
    detail:
      "RSA・楕円曲線暗号（ECC）が代表。共通鍵暗号との速度比較・鍵配送問題の解決手段としての役割が頻出。",
    relatedTopics: ["公開鍵暗号", "ハッシュ", "デジタル署名"],
  },
  {
    term: "クラウドコンピューティング",
    reading: "くらうどこんぴゅーてぃんぐ",
    english: "Cloud Computing",
    category: "system",
    short: "ネットワーク経由でコンピューティング資源を利用する形態。",
    detail:
      "IaaS / PaaS / SaaS のサービスモデルと、パブリック / プライベート / ハイブリッドの配備モデルの組合せが頻出。",
    relatedTopics: ["仮想化", "IaaS", "PaaS", "SaaS"],
  },
  {
    term: "正規化",
    reading: "せいきか",
    english: "Normalization",
    category: "database",
    short: "データの冗長を除去するスキーマ整理手順。",
    detail:
      "1NF/2NF/3NF/BCNF/4NF/5NF の段階を理解する。3NF まで解けることが DB 試験合格の最低ラインとされる。",
    relatedTopics: ["正規化", "ER図"],
  },
  {
    term: "デジタル署名",
    reading: "でじたるしょめい",
    english: "Digital Signature",
    category: "security",
    short: "メッセージに対して送信者の本人性と完全性を保証する暗号技術。",
    detail:
      "送信者の秘密鍵で署名し、受信者は公開鍵で検証。ハッシュ関数と組合せて使う。否認防止に有効。",
    relatedTopics: ["公開鍵暗号", "ハッシュ", "デジタル署名"],
  },
  {
    term: "ハッシュ関数",
    reading: "はっしゅかんすう",
    english: "Hash Function",
    category: "security",
    short: "任意長入力から固定長の出力を計算する一方向関数。",
    detail:
      "SHA-256・SHA-3・MD5 など。MD5/SHA-1 は安全でないとされる。パスワード保存にはソルト + 反復ハッシュが必須。",
    relatedTopics: ["ハッシュ", "公開鍵暗号"],
  },
  {
    term: "プロセス",
    reading: "ぷろせす",
    english: "Process",
    category: "system",
    short: "実行中のプログラムを表す OS の管理単位。",
    detail:
      "プロセス間でアドレス空間が独立しており、スレッドは同一アドレス空間を共有する。コンテキストスイッチのコストが性能に影響する。",
    relatedTopics: ["プロセス", "スレッド"],
  },
  {
    term: "ベンチマーク",
    reading: "べんちまーく",
    english: "Benchmark",
    category: "system",
    short: "性能を評価するための標準化された試験。",
    detail:
      "TPC-C・SPEC・LINPACK などが代表。AP・FE で名前と対象（DB/CPU/HPC など）の対応が頻出。",
    relatedTopics: ["性能評価"],
  },
  {
    term: "マシン学習",
    reading: "ましんがくしゅう",
    english: "Machine Learning",
    category: "basics",
    short: "データから自動的にパターンを学習する技術分野。",
    detail:
      "教師あり / 教師なし / 強化学習に大別される。AI ブームで近年 IT パスポート・基本情報・応用情報での出題比率が増えている。",
    relatedTopics: ["AI", "ニューラルネットワーク"],
  },
  {
    term: "個人情報保護法",
    reading: "こじんじょうほうほごほう",
    english: "Act on the Protection of Personal Information",
    category: "law",
    short: "個人情報の取扱いを規定する日本の法律。",
    detail:
      "2022 年改正で漏えい時の報告義務化、仮名加工情報の創設などが加わった。SG・SC・IP で頻出。",
    relatedTopics: ["個人情報保護法", "コンプライアンス"],
  },
  {
    term: "著作権",
    reading: "ちょさくけん",
    english: "Copyright",
    category: "law",
    short: "創作物に対して著作者が持つ独占的権利。",
    detail:
      "プログラム・データベースは著作物として保護される。職務著作の要件、引用の要件は IP・SG・AP で頻出。",
    relatedTopics: ["著作権", "知的財産権"],
  },
  {
    term: "二分探索",
    reading: "にぶんたんさく",
    english: "Binary Search",
    category: "algorithm",
    short: "ソート済み配列で中央値と比較する探索アルゴリズム。",
    detail:
      "計算量は O(log n)。線形探索 O(n) と比較する設問が頻出。FE・AP で計算量比較が出る。",
    relatedTopics: ["計算量", "二分探索"],
  },
  {
    term: "計算量 (O 記法)",
    reading: "けいさんりょう",
    english: "Big-O Notation",
    category: "algorithm",
    short: "アルゴリズムの実行時間/空間を入力サイズの関数で表す記法。",
    detail:
      "O(1), O(log n), O(n), O(n log n), O(n^2), O(2^n) の比較が頻出。FE 科目 B でアルゴリズム解析に必須。",
    relatedTopics: ["計算量"],
  },
  {
    term: "プロジェクト憲章",
    reading: "ぷろじぇくとけんしょう",
    english: "Project Charter",
    category: "management",
    short: "プロジェクトを正式に承認し、PM の権限を文書化する文書。",
    detail:
      "立ち上げプロセスの主要成果物。PMBOK の中で最初に作成される。PM 試験で頻出。",
    relatedTopics: ["PMBOK"],
  },
  {
    term: "システム",
    reading: "しすてむ",
    category: "basics",
    short: "情報を扱うために機器や人、手順を組み合わせた仕組み。",
    detail:
      "例えば受注システムには注文を記録する機器や通信設備がある。注文を処理する担当者や運用手順も構成要素に含めて考える。",
    examples: [
      { exam: "ip", href: "/q/ip/2026-cbt/am/q5" },
      { exam: "fe", href: "/q/fe/2026-cbt/kamoku-a/q5" },
      { exam: "sg", href: "/q/sg/2026-cbt/kamoku-a/q8" },
      { exam: "ap", href: "/q/ap/2025-autumn/pm/q1" },
    ],
  },
  {
    term: "データ",
    reading: "でーた",
    category: "basics",
    short: "情報を文字や数値などの一定の形式で表したもの。",
    detail:
      "例えば気温を「25」という数値で記録できる。単位や測定地点と組み合わせると、何を表す値かが分かる。",
    examples: [
      { exam: "ip", href: "/q/ip/2026-cbt/am/q16" },
      { exam: "fe", href: "/q/fe/2026-cbt/kamoku-a/q2" },
      { exam: "sg", href: "/q/sg/2026-cbt/kamoku-a/q5" },
      { exam: "ap", href: "/q/ap/2025-autumn/am/q6" },
    ],
  },
  {
    term: "情報",
    reading: "じょうほう",
    category: "basics",
    short: "データで表現できる事実や考え。",
    detail:
      "例えば店舗の開店時刻は、文章でも時刻表でも伝えられる。同じ情報を異なる形式のデータで表せる。",
    examples: [
      { exam: "ip", href: "/q/ip/2026-cbt/am/q2" },
      { exam: "fe", href: "/q/fe/2026-cbt/kamoku-a/q3" },
      { exam: "sg", href: "/q/sg/2026-cbt/kamoku-a/q1" },
      { exam: "ap", href: "/q/ap/2025-autumn/pm/q10" },
    ],
  },
  {
    term: "ソフトウェア",
    reading: "そふとうぇあ",
    category: "basics",
    short: "コンピュータが実行するプログラムと、それに付随するデータ。",
    detail:
      "例えば文書を編集するプログラムが該当する。それを記憶して実行する物理的な装置はハードウェアに当たる。",
    examples: [
      { exam: "ip", href: "/q/ip/2026-cbt/am/q2" },
      { exam: "fe", href: "/q/fe/2026-cbt/kamoku-a/q4" },
      { exam: "sg", href: "/q/sg/2026-cbt/kamoku-a/q5" },
      { exam: "ap", href: "/q/ap/2025-autumn/pm/q7" },
    ],
  },
  {
    term: "サーバ",
    reading: "さーば",
    category: "network",
    short: "クライアントの要求に応じてサービスを提供する側。",
    detail:
      "例えばWebサーバはページの取得要求を受けて応答を返す。別のサービスに処理を依頼するときは同じ機器がクライアントにもなる。",
    examples: [
      { exam: "ip", href: "/q/ip/2026-cbt/am/q19" },
      { exam: "fe", href: "/q/fe/2026-cbt/kamoku-b/q6" },
      { exam: "sg", href: "/q/sg/2026-cbt/kamoku-a/q4" },
      { exam: "ap", href: "/q/ap/2025-autumn/pm/q5" },
    ],
  },
  {
    term: "利用者",
    reading: "りようしゃ",
    category: "basics",
    short: "システムの機能や資源を使う主体。",
    detail:
      "例えば検索サービスにキーワードを入力して結果を受け取る人が該当する。利用者ごとに使える機能を制限することもできる。",
    examples: [
      { exam: "ip", href: "/q/ip/2026-cbt/am/q8" },
      { exam: "fe", href: "/q/fe/2026-cbt/kamoku-a/q4" },
      { exam: "sg", href: "/q/sg/2025-cbt/kamoku-a/q6" },
      { exam: "ap", href: "/q/ap/2025-spring/pm/q7" },
    ],
  },
  {
    term: "ネットワーク",
    reading: "ねっとわーく",
    category: "network",
    short: "複数の機器を相互に接続し、データを交換できるようにした仕組み。",
    detail:
      "例えば社内の端末とサーバをつなぐとファイルを共有できる。複数のネットワーク同士を接続することもできる。",
    examples: [
      { exam: "ip", href: "/q/ip/2026-cbt/am/q21" },
      { exam: "fe", href: "/q/fe/2026-cbt/kamoku-a/q16" },
      { exam: "sg", href: "/q/sg/2026-cbt/kamoku-a/q3" },
      { exam: "ap", href: "/q/ap/2025-autumn/am/q32" },
    ],
  },
  {
    term: "アクセス",
    reading: "あくせす",
    category: "security",
    short: "情報を得たり処理したりするためにシステムの資源を利用すること。",
    detail:
      "例えば共有ファイルの読み出しや書き込みがある。操作の種類ごとに許可を分けられる。",
    examples: [
      { exam: "ip", href: "/q/ip/2026-cbt/am/q21" },
      { exam: "fe", href: "/q/fe/2025-cbt/kamoku-a/q9" },
      { exam: "sg", href: "/q/sg/2024-cbt/kamoku-a/q2" },
      { exam: "ap", href: "/q/ap/2025-autumn/pm/q11" },
    ],
  },
  {
    term: "セキュリティ",
    reading: "せきゅりてぃ",
    category: "security",
    short: "さまざまな対策によってシステムが保護されている状態。",
    detail:
      "例えば権限のない人による情報の閲覧や変更を防ぐ。必要なときにシステムを利用できる状態を維持することも含む。",
    examples: [
      { exam: "ip", href: "/q/ip/2026-cbt/am/q18" },
      { exam: "fe", href: "/q/fe/2026-cbt/kamoku-a/q10" },
      { exam: "sg", href: "/q/sg/2026-cbt/kamoku-a/q1" },
      { exam: "ap", href: "/q/ap/2025-autumn/pm/q1" },
    ],
  },
  {
    term: "契約",
    reading: "けいやく",
    category: "estate",
    short: "当事者の意思表示の合致により成立する法律行為。",
    detail:
      "原則として申込みに相手方が承諾すると成立する。法令に特別の定めがある場合を除き、書面の作成は成立の要件ではない。",
    examples: [
      { exam: "takken", href: "/q/takken/2026-october/gakka/q5" },
      { exam: "fp2", href: "/q/fp2/2026-published/gakka/q11" },
    ],
  },
  {
    term: "インターネット",
    reading: "いんたーねっと",
    category: "network",
    short: "世界各地のネットワークが相互接続された通信網。",
    detail:
      "IPを使って異なるネットワーク間でデータをやり取りする。Webや電子メールはこの通信網を利用するサービスの例である。",
    examples: [
      { exam: "ip", href: "/q/ip/2026-cbt/am/q1" },
      { exam: "fe", href: "/q/fe/2025-cbt/kamoku-a/q17" },
      { exam: "sg", href: "/q/sg/2026-cbt/kamoku-a/q3" },
      { exam: "ap", href: "/q/ap/2025-spring/pm/q6" },
    ],
  },
  {
    term: "リスク",
    reading: "りすく",
    category: "security",
    short: "情報セキュリティでは、脅威によって損失が生じる可能性。",
    detail:
      "特定の弱点が悪用される可能性と、その結果生じる損害を考える。同じ脅威でも保護する資産によって損害の大きさは異なる。",
    examples: [
      { exam: "ip", href: "/q/ip/2026-cbt/am/q47" },
      { exam: "fe", href: "/q/fe/2026-cbt/kamoku-a/q10" },
      { exam: "sg", href: "/q/sg/2026-cbt/kamoku-a/q1" },
      { exam: "ap", href: "/q/ap/2025-autumn/am/q42" },
    ],
  },
  {
    term: "暗号化",
    reading: "あんごうか",
    category: "security",
    short: "平文の内容を隠すために暗号文へ変換する処理。",
    detail:
      "暗号文を元の平文に戻す処理を復号という。共通鍵暗号では暗号化と復号に同じ鍵を使う。",
    examples: [
      { exam: "ip", href: "/q/ip/2026-cbt/am/q59" },
      { exam: "fe", href: "/q/fe/2025-cbt/kamoku-a/q10" },
      { exam: "sg", href: "/q/sg/2026-cbt/kamoku-a/q4" },
      { exam: "ap", href: "/q/ap/2025-spring/pm/q5" },
    ],
  },
  {
    term: "被保険者",
    reading: "ひほけんしゃ",
    category: "finance",
    short: "保険で保障や補償の対象となる人など。",
    detail:
      "生命保険契約では、その人の生存や死亡が給付の条件になる。厚生年金保険では原則として適用事業所に使用される70歳未満の人が該当する。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2026-published/gakka/q5" },
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/ippan/q6" },
    ],
  },
  {
    term: "攻撃",
    reading: "こうげき",
    category: "security",
    short: "システムの保護をすり抜け、セキュリティ方針に反する操作を試みる意図的な行為。",
    detail:
      "例えば無断で情報を取得しようとする行為がある。実際に情報を取得できなくても試み自体が攻撃に当たる。",
    examples: [
      { exam: "ip", href: "/q/ip/2026-cbt/am/q55" },
      { exam: "fe", href: "/q/fe/2025-cbt/kamoku-a/q10" },
      { exam: "sg", href: "/q/sg/2025-cbt/kamoku-a/q5" },
      { exam: "ap", href: "/q/ap/2025-spring/pm/q1" },
    ],
  },
  {
    term: "電圧",
    reading: "でんあつ",
    category: "electric",
    short: "回路の二点間の電位差で、単位はボルト（V）。",
    detail:
      "直流で1Aが流れる導体の二点間で1Wを消費すると、その間の電圧は1Vになる。電圧を求めるときは基準とする点を確認する。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-first/riron/q1" },
    ],
  },
  {
    term: "保険料",
    reading: "ほけんりょう",
    category: "finance",
    short: "保険による保障や補償のために支払う金銭。",
    detail:
      "保険法上、保険契約者が支払義務を負う。厚生年金保険では標準報酬月額と標準賞与額にそれぞれ保険料率を掛けて算定する。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2026-published/gakka/q12" },
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/kenpo/q9" },
    ],
  },
  {
    term: "認証",
    reading: "にんしょう",
    category: "security",
    short: "利用者などが示した身元や属性が正しいかを確かめる処理。",
    detail:
      "パスワードを照合して本人かどうかを確認するのが一例である。確認した利用者にどの操作を許すかは認可で扱う。",
    examples: [
      { exam: "ip", href: "/q/ip/2026-cbt/am/q71" },
      { exam: "fe", href: "/q/fe/2026-cbt/kamoku-a/q9" },
      { exam: "sg", href: "/q/sg/2026-cbt/kamoku-a/q4" },
      { exam: "ap", href: "/q/ap/2025-spring/pm/q5" },
    ],
  },
  {
    term: "電子メール",
    reading: "でんしめーる",
    category: "network",
    short: "通信網を介して利用者の間でメッセージを交換する仕組み。",
    detail:
      "宛先には個人のほかグループも指定できる。メールの転送にはSMTPが使われる。",
    examples: [
      { exam: "ip", href: "/q/ip/2026-cbt/am/q44" },
      { exam: "fe", href: "/q/fe/2023-cbt/kamoku-a/q9" },
      { exam: "sg", href: "/q/sg/2025-cbt/kamoku-a/q14" },
      { exam: "ap", href: "/q/ap/2025-autumn/pm/q5" },
    ],
  },
  {
    term: "パスワード",
    reading: "ぱすわーど",
    category: "security",
    short: "本人であることを確かめるために用いる秘密の値。",
    detail:
      "通常は文字列を使う。利用者名でアカウントを特定し、パスワードの照合で本人かどうかを確認する。",
    examples: [
      { exam: "ip", href: "/q/ip/2026-cbt/am/q28" },
      { exam: "fe", href: "/q/fe/2026-cbt/kamoku-a/q9" },
      { exam: "sg", href: "/q/sg/2026-cbt/kamoku-a/q4" },
      { exam: "ap", href: "/q/ap/2025-spring/am/q44" },
    ],
  },
  {
    term: "宅地建物取引業",
    reading: "たくちたてものとりひきぎょう",
    category: "estate",
    short: "宅地や建物の売買・交換や、売買・交換・貸借の代理・媒介を業として行うこと。",
    detail:
      "自ら売主となって反復継続して販売する場合も対象になり得る。自分で所有する建物を自ら貸す行為だけなら対象外となる。",
    examples: [
      { exam: "takken", href: "/q/takken/2025-october/gakka/q34" },
      { exam: "fp2", href: "/q/fp2/2025-may/kinzai-kojin/q11" },
    ],
  },
  {
    term: "電流",
    reading: "でんりゅう",
    category: "electric",
    short: "単位時間に流れる電気量で、単位はアンペア（A）。",
    detail:
      "直流で1秒間に1クーロンの電気量が流れると電流は1Aになる。同じ電流が3秒間流れれば電気量は3クーロンになる。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-first/riron/q4" },
    ],
  },
  {
    term: "宅地建物取引業者",
    reading: "たくちたてものとりひきぎょうしゃ",
    category: "estate",
    short: "免許を受けて宅地建物取引業を営む者。",
    detail:
      "事務所が一つの都道府県内だけなら、その都道府県の知事の免許を受ける。複数の都道府県に置く場合は国土交通大臣の免許を受ける。",
    examples: [
      { exam: "takken", href: "/q/takken/2026-october/gakka/q26" },
      { exam: "fp2", href: "/q/fp2/2026-published/gakka/q42" },
    ],
  },
  {
    term: "LAN",
    reading: "らん",
    category: "network",
    short: "建物や構内など限られた範囲を結ぶネットワーク。",
    detail:
      "例えば同じ事務所の端末とプリンタを接続する。LAN同士をルータでつなぐと、別のネットワークとも通信できる。",
    examples: [
      { exam: "ip", href: "/q/ip/2026-cbt/am/q59" },
      { exam: "fe", href: "/q/fe/2026-cbt/kamoku-a/q8" },
      { exam: "sg", href: "/q/sg/2019-autumn/am/q18" },
      { exam: "ap", href: "/q/ap/2025-spring/pm/q5" },
    ],
  },
  {
    term: "労働者",
    reading: "ろうどうしゃ",
    category: "labor",
    short: "労働基準法で、事業に使用され、賃金を支払われる人。",
    detail:
      "職業の種類は問わない。労働安全衛生法では、家事使用人などを定義から除いている。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2025-january/gakka/q3" },
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/gakka/q1" },
      { exam: "eisei1", href: "/q/eisei1/2026-october/gakka/q2" },
      { exam: "eisei2", href: "/q/eisei2/2026-october/gakka/q1" },
    ],
  },
  {
    term: "宅地建物取引業法",
    reading: "たくちたてものとりひきぎょうほう",
    category: "estate",
    short: "宅地や建物の取引の公正を確保し、購入者などを保護する法律。",
    detail:
      "宅地建物取引業に免許制度を設けている。契約前の重要事項の説明など、取引の進め方も定める。",
    examples: [
      { exam: "takken", href: "/q/takken/2026-october/gakka/q26" },
      { exam: "fp2", href: "/q/fp2/2026-published/gakka/q42" },
    ],
  },
  {
    term: "相続",
    reading: "そうぞく",
    category: "estate",
    short: "人の死亡により、その人の財産上の権利義務を相続人が引き継ぐこと。",
    detail:
      "預金などの権利のほか借入金の返済義務も対象になる。亡くなった人だけに属する権利義務は除かれる。",
    examples: [
      { exam: "takken", href: "/q/takken/2026-october/gakka/q1" },
      { exam: "fp2", href: "/q/fp2/2026-published/gakka/q48" },
    ],
  },
  {
    term: "宅地",
    reading: "たくち",
    category: "estate",
    short: "宅地建物取引業法で、建物の敷地に使う土地や用途地域内の一定の土地。",
    detail:
      "用途地域内では建物がない土地も対象になり得る。道路や公園など所定の公共施設に使われている土地はこの扱いから除く。",
    examples: [
      { exam: "takken", href: "/q/takken/2026-october/gakka/q32" },
      { exam: "fp2", href: "/q/fp2/2026-published/gakka/q58" },
    ],
  },
  {
    term: "プロトコル",
    reading: "ぷろとこる",
    category: "network",
    short: "通信の相手同士が従うデータ形式や手順の取り決め。",
    detail:
      "例えばHTTPでは、要求や応答の意味を定めている。同じ取り決めに従うことで異なる実装間でも通信できる。",
    examples: [
      { exam: "ip", href: "/q/ip/2026-cbt/am/q68" },
      { exam: "fe", href: "/q/fe/2024-cbt/kamoku-a/q8" },
      { exam: "sg", href: "/q/sg/2019-autumn/am/q6" },
      { exam: "ap", href: "/q/ap/2025-autumn/am/q29" },
    ],
  },
  {
    term: "不動産",
    reading: "ふどうさん",
    category: "estate",
    short: "民法上、土地とその定着物のこと。",
    detail:
      "土地に定着する建物が代表例である。不動産に関する物権の変動を第三者に対抗するには原則として登記が必要になる。",
    examples: [
      { exam: "takken", href: "/q/takken/2026-october/gakka/q14" },
      { exam: "fp2", href: "/q/fp2/2026-published/gakka/q23" },
    ],
  },
  {
    term: "抵抗",
    reading: "ていこう",
    category: "electric",
    short: "電流の流れにくさを表す電気抵抗のこと。",
    detail:
      "直流では電圧を電流で割って求める。1Vの電圧で1Aが流れるときの抵抗は1Ωである。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-first/riron/q5" },
    ],
  },
  {
    term: "脆弱性",
    reading: "ぜいじゃくせい",
    category: "security",
    short: "システムの安全を損なうために悪用され得る弱点。",
    detail:
      "設計や実装に問題がある場合も、運用や管理に問題がある場合もある。例えば利用者の権限を確認する処理の欠落が該当する。",
    examples: [
      { exam: "ip", href: "/q/ip/2025-cbt/am/q70" },
      { exam: "fe", href: "/q/fe/2026-cbt/kamoku-a/q10" },
      { exam: "sg", href: "/q/sg/2026-cbt/kamoku-a/q5" },
      { exam: "ap", href: "/q/ap/2024-autumn/am/q41" },
    ],
  },
  {
    term: "ハードウェア",
    reading: "はーどうぇあ",
    category: "basics",
    short: "情報システムを構成する物理的な機器や部品。",
    detail:
      "例えばプロセッサや記憶装置がある。記憶装置に保存したプログラムはソフトウェアに分類する。",
    examples: [
      { exam: "ip", href: "/q/ip/2026-cbt/am/q46" },
      { exam: "fe", href: "/q/fe/2026-cbt/kamoku-a/q3" },
      { exam: "sg", href: "/q/sg/2018-autumn/am/q49" },
      { exam: "ap", href: "/q/ap/2025-autumn/am/q23" },
    ],
  },
  {
    term: "IPアドレス",
    reading: "あいぴーあどれす",
    category: "network",
    short: "IP通信で送信元や宛先を示すアドレス。",
    detail:
      "パケットには送信元と宛先のアドレスが入る。ルータは宛先を基に転送先を判断する。",
    examples: [
      { exam: "ip", href: "/q/ip/2025-cbt/am/q57" },
      { exam: "fe", href: "/q/fe/2019-autumn/am/q33" },
      { exam: "sg", href: "/q/sg/2026-cbt/kamoku-a/q10" },
      { exam: "ap", href: "/q/ap/2025-spring/am/q31" },
    ],
  },
  {
    term: "所得税",
    reading: "しょとくぜい",
    category: "finance",
    short: "個人の所得に対して課される国税。",
    detail:
      "所得税法では所得を給与所得や事業所得などに区分する。収入から何を差し引いて所得金額を求めるかは区分によって異なる。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2026-published/gakka/q8" },
      { exam: "sharoushi", href: "/q/sharoushi/2025-annual/kokunen/q4" },
    ],
  },
  {
    term: "個人情報",
    reading: "こじんじょうほう",
    category: "law",
    short: "個人情報保護法で、生存する個人を識別できる情報や個人識別符号を含む生存者の情報。",
    detail:
      "他の情報と容易に照合して特定の個人が分かる場合も含む。氏名の有無だけでは判断できない。",
    examples: [
      { exam: "ip", href: "/q/ip/2026-cbt/am/q13" },
      { exam: "fe", href: "/q/fe/2024-cbt/kamoku-a/q15" },
      { exam: "sg", href: "/q/sg/2024-cbt/kamoku-a/q7" },
      { exam: "ap", href: "/q/ap/2024-autumn/am/q62" },
    ],
  },
  {
    term: "電力",
    reading: "でんりょく",
    category: "electric",
    short: "単位時間当たりに電気がする仕事の大きさ。",
    detail:
      "単位はワット（W）で、1Wは毎秒1ジュールに相当する。直流では電圧と電流の積で求められる。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-first/kikai/q17a" },
    ],
  },
  {
    term: "売買契約",
    reading: "ばいばいけいやく",
    category: "estate",
    short: "売主が財産権を移し、買主が代金を支払うことを約束する契約。",
    detail:
      "土地の売買では売主が土地の所有権を移す義務を負う。契約の成立と実際の代金支払いや引渡しは別の段階である。",
    examples: [
      { exam: "takken", href: "/q/takken/2026-october/gakka/q6" },
      { exam: "fp2", href: "/q/fp2/2025-january/gakka/q42" },
    ],
  },
  {
    term: "マルウェア",
    reading: "まるうぇあ",
    category: "security",
    short: "害を与える目的で作られたソフトウェアの総称。",
    detail:
      "他のプログラムに感染するウイルスが一例である。独立して動作し、自ら広がるワームも含む。",
    examples: [
      { exam: "ip", href: "/q/ip/2026-cbt/am/q83" },
      { exam: "fe", href: "/q/fe/2023-cbt/kamoku-a/q9" },
      { exam: "sg", href: "/q/sg/2026-cbt/kamoku-a/q3" },
      { exam: "ap", href: "/q/ap/2024-autumn/am/q38" },
    ],
  },
  {
    term: "バックアップ",
    reading: "ばっくあっぷ",
    category: "security",
    short: "資源を失った場合に備え、機能を回復または継続するために用意する代替手段。",
    detail:
      "例えばデータを別の媒体にも保存しておく。元のデータが失われたときに、そのコピーから復元できる。",
    examples: [
      { exam: "ip", href: "/q/ip/2026-cbt/am/q63" },
      { exam: "fe", href: "/q/fe/2025-cbt/kamoku-b/q6" },
      { exam: "sg", href: "/q/sg/2024-cbt/kamoku-a/q14" },
      { exam: "ap", href: "/q/ap/2023-autumn/am/q43" },
    ],
  },
  {
    term: "クライアント",
    reading: "くらいあんと",
    category: "network",
    short: "サーバに要求を送り、サービスを利用する側。",
    detail:
      "Webページを取得するときのブラウザが一例である。要求と応答の向きを見ると、どちらがクライアントかを判断できる。",
    examples: [
      { exam: "ip", href: "/q/ip/2026-cbt/am/q36" },
      { exam: "fe", href: "/q/fe/2023-cbt/kamoku-a/q4" },
      { exam: "sg", href: "/q/sg/2026-cbt/kamoku-a/q4" },
      { exam: "ap", href: "/q/ap/2024-spring/am/q18" },
    ],
  },
  {
    term: "電線",
    reading: "でんせん",
    category: "electric",
    short: "電気設備の技術基準で、強電流電気の伝送に使う導体。",
    detail:
      "裸の導体のほか絶縁物で覆った導体も含む。絶縁物の上に保護被覆を施したものも該当する。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-first/denryoku/q7" },
    ],
  },
  {
    term: "可用性",
    reading: "かようせい",
    category: "security",
    short: "許可された利用者が必要なときに所定の性能で資源を使える性質。",
    detail:
      "例えば予約システムが受付時間中に停止すると可用性が損なわれる。応答が遅すぎて利用できない場合も問題になる。",
    examples: [
      { exam: "ip", href: "/q/ip/2026-cbt/am/q77" },
      { exam: "fe", href: "/q/fe/2026-cbt/kamoku-a/q14" },
      { exam: "sg", href: "/q/sg/2025-cbt/kamoku-a/q10" },
      { exam: "ap", href: "/q/ap/2025-autumn/am/q55" },
    ],
  },
  {
    term: "公開鍵",
    reading: "こうかいかぎ",
    category: "security",
    short: "非対称暗号で使う一対の鍵のうち、公開できる方の鍵。",
    detail:
      "公開鍵暗号で秘密のメッセージを送るときは受信者の公開鍵で暗号化する。署名を検証するときは署名者の公開鍵を使う。",
    examples: [
      { exam: "ip", href: "/q/ip/2026-cbt/am/q90" },
      { exam: "fe", href: "/q/fe/2025-cbt/kamoku-a/q9" },
      { exam: "sg", href: "/q/sg/2024-cbt/kamoku-a/q6" },
      { exam: "ap", href: "/q/ap/2025-autumn/am/q39" },
    ],
  },
  {
    term: "ウイルス",
    reading: "ういるす",
    category: "security",
    short: "他のプログラムなどに感染して自己を複製するコード。",
    detail:
      "感染先のプログラムが動くと、埋め込まれたコードも実行され得る。独立して動作できるワームとは増殖の仕方が異なる。",
    examples: [
      { exam: "ip", href: "/q/ip/2020-autumn/am/q58" },
      { exam: "fe", href: "/q/fe/2016-autumn/am/q43" },
      { exam: "sg", href: "/q/sg/2017-spring/am/q14" },
      { exam: "ap", href: "/q/ap/2018-spring/am/q44" },
    ],
  },
  {
    term: "パケット",
    reading: "ぱけっと",
    category: "network",
    short: "ネットワークを通じて送信元から宛先へ運ぶデータのまとまり。",
    detail:
      "IPパケットはヘッダとその後に続くデータからなる。ヘッダには宛先アドレスなどが入る。",
    examples: [
      { exam: "ip", href: "/q/ip/2024-cbt/am/q66" },
      { exam: "fe", href: "/q/fe/2019-autumn/am/q32" },
      { exam: "sg", href: "/q/sg/2025-cbt/kamoku-a/q2" },
      { exam: "ap", href: "/q/ap/2025-autumn/am/q30" },
    ],
  },
  {
    term: "脅威",
    reading: "きょうい",
    category: "security",
    short: "システムの安全が損なわれる原因になり得る事象や状況。",
    detail:
      "不正な操作だけでなく事故なども含む。例えば情報の漏えいにつながる端末の紛失がある。",
    examples: [
      { exam: "ip", href: "/q/ip/2026-cbt/am/q55" },
      { exam: "fe", href: "/q/fe/2024-cbt/kamoku-a/q16" },
      { exam: "sg", href: "/q/sg/2025-cbt/kamoku-a/q6" },
      { exam: "ap", href: "/q/ap/2025-spring/am/q37" },
    ],
  },
  {
    term: "相続人",
    reading: "そうぞくにん",
    category: "estate",
    short: "亡くなった人の財産上の権利義務を引き継ぐ人。",
    detail:
      "民法では配偶者は常に相続人となる。例えば配偶者と子がいる場合は、原則として両者が共同で相続する。",
    examples: [
      { exam: "takken", href: "/q/takken/2025-october/gakka/q5" },
      { exam: "fp2", href: "/q/fp2/2026-published/gakka/q54" },
    ],
  },
  {
    term: "所有権",
    reading: "しょゆうけん",
    category: "estate",
    short: "法令の制限内で物を使用し、収益を得て、処分できる権利。",
    detail:
      "例えば建物の所有者は自分で住むことも、人に貸して賃料を得ることもできる。建物を売却するのは処分の例である。",
    examples: [
      { exam: "takken", href: "/q/takken/2026-october/gakka/q2" },
      { exam: "fp2", href: "/q/fp2/2026-published/gakka/q48" },
    ],
  },
  {
    term: "国民年金",
    reading: "こくみんねんきん",
    category: "labor",
    short: "老齢、障害、死亡による生活の不安定化を防ぐための公的年金制度。",
    detail:
      "被保険者は第1号から第3号までに分かれる。厚生年金保険の被保険者は原則として第2号に該当する。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2026-published/gakka/q4" },
      { exam: "sharoushi", href: "/q/sharoushi/2025-annual/ippan/q7" },
    ],
  },
  {
    term: "賃貸借",
    reading: "ちんたいしゃく",
    category: "estate",
    short: "貸主が物を使用・収益させ、借主が賃料の支払いと契約終了時の返還を約束する契約。",
    detail:
      "例えば住宅を月々の家賃で借りる場合がある。借主は住宅を使えるが、契約によって所有権を取得するわけではない。",
    examples: [
      { exam: "takken", href: "/q/takken/2025-october/gakka/q33" },
      { exam: "fp2", href: "/q/fp2/2025-published/gakka/q44" },
    ],
  },
  {
    term: "相続税",
    reading: "そうぞくぜい",
    category: "finance",
    short: "相続や遺贈などで取得した財産に対して課される税。",
    detail:
      "課税価格の合計額から遺産に係る基礎控除額を差し引いて課税遺産総額を求める。基礎控除額は法定相続人の数によって変わる。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2026-published/gakka/q55" },
    ],
  },
  {
    term: "ルータ",
    reading: "るーた",
    category: "network",
    short: "ネットワーク間でIPパケットを転送する機器。",
    detail:
      "自分宛てでないパケットを受け取ると、宛先に応じて次の転送先を選ぶ。複数のルータを経て宛先に届くこともある。",
    examples: [
      { exam: "ip", href: "/q/ip/2023-cbt/am/q65" },
      { exam: "fe", href: "/q/fe/2024-cbt/kamoku-a/q8" },
      { exam: "sg", href: "/q/sg/2017-autumn/am/q47" },
      { exam: "ap", href: "/q/ap/2025-spring/am/q31" },
    ],
  },
  {
    term: "厚生年金保険",
    reading: "こうせいねんきんほけん",
    category: "labor",
    short: "労働者の老齢、障害、死亡に対して給付を行う公的年金保険。",
    detail:
      "適用事業所で働く70歳未満の人が原則として加入する。保険料の計算には標準報酬月額や標準賞与額を使う。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2026-published/gakka/q5" },
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/ippan/q6" },
    ],
  },
  {
    term: "TCP",
    reading: "てぃーしーぴー",
    category: "network",
    short: "順序を保ってバイト列を届ける、信頼性のある通信プロトコル。",
    detail:
      "シーケンス番号を使ってデータの順序を管理する。失われたデータは再送して補う。",
    examples: [
      { exam: "ip", href: "/q/ip/2025-cbt/am/q60" },
      { exam: "fe", href: "/q/fe/2019-autumn/am/q34" },
      { exam: "sg", href: "/q/sg/2019-autumn/am/q6" },
      { exam: "ap", href: "/q/ap/2025-autumn/am/q33" },
    ],
  },
  {
    term: "宅地建物取引士",
    reading: "たくちたてものとりひきし",
    category: "estate",
    short: "宅地建物取引士証の交付を受けた人。",
    detail:
      "試験に合格しただけの段階とは区別する。宅地や建物の取引で契約前に重要事項を説明する役割を担う。",
    examples: [
      { exam: "takken", href: "/q/takken/2026-october/gakka/q28" },
    ],
  },
  {
    term: "ファイアウォール",
    reading: "ふぁいあうぉーる",
    category: "security",
    short: "通信を制限して内部のネットワークなどを保護する仕組み。",
    detail:
      "例えば外部からの通信のうち許可したものだけを通す。内部から外部へ向かう通信も制御できる。",
    examples: [
      { exam: "ip", href: "/q/ip/2026-cbt/am/q92" },
      { exam: "fe", href: "/q/fe/2019-autumn/am/q42" },
      { exam: "sg", href: "/q/sg/2024-cbt/kamoku-a/q10" },
      { exam: "ap", href: "/q/ap/2023-spring/am/q41" },
    ],
  },
  {
    term: "保険金受取人",
    reading: "ほけんきんうけとりにん",
    category: "finance",
    short: "生命保険契約や傷害疾病定額保険契約で、保険給付を受ける者として定められた人など。",
    detail:
      "例えば本人が自分の死亡保険金の受取人に配偶者を指定する。この場合、被保険者は本人で、受取人は配偶者である。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2026-published/gakka/q11" },
    ],
  },
  {
    term: "SMTP",
    reading: "えすえむてぃーぴー",
    category: "network",
    short: "電子メールを転送するプロトコル。",
    detail:
      "送信側は送信者と宛先を指定し、メールの内容を渡す。複数のメールサーバを経由して転送する場合にも使う。",
    examples: [
      { exam: "ip", href: "/q/ip/2026-cbt/am/q68" },
      { exam: "fe", href: "/q/fe/2019-autumn/am/q44" },
      { exam: "sg", href: "/q/sg/2019-spring/am/q46" },
      { exam: "ap", href: "/q/ap/2022-autumn/am/q32" },
    ],
  },
  {
    term: "周波数",
    reading: "しゅうはすう",
    category: "electric",
    short: "周期的な変化が1秒間に繰り返される回数。",
    detail:
      "単位はヘルツ（Hz）である。例えば50Hzなら1周期にかかる時間は50分の1秒になる。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-first/kikai/q10" },
    ],
  },
  {
    term: "高圧",
    reading: "こうあつ",
    category: "electric",
    short: "電気設備の技術基準で、直流750Vまたは交流600Vを超え、7000V以下の電圧。",
    detail:
      "交流6600Vはこの区分に入る。7000Vを超えると特別高圧になる。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-first/houki/q8" },
    ],
  },
  {
    term: "機密性",
    reading: "きみつせい",
    category: "security",
    short: "許可された者だけが情報を知ることができる性質。",
    detail:
      "例えば人事記録を権限のある担当者だけが読めるようにする。権限のない人に内容が漏れると機密性が損なわれる。",
    examples: [
      { exam: "ip", href: "/q/ip/2024-cbt/am/q75" },
      { exam: "fe", href: "/q/fe/2019-autumn/am/q59" },
      { exam: "sg", href: "/q/sg/2023-cbt/kamoku-a/q13" },
      { exam: "ap", href: "/q/ap/2023-autumn/am/q40" },
    ],
  },
  {
    term: "秘密鍵",
    reading: "ひみつかぎ",
    category: "security",
    short: "非対称暗号で公開鍵と対になり、所有者が秘密に管理する鍵。",
    detail:
      "受信者は自分の公開鍵宛てに暗号化された内容を対応する秘密鍵で復号する。デジタル署名では署名者が秘密鍵で署名を作る。",
    examples: [
      { exam: "ip", href: "/q/ip/2026-cbt/am/q90" },
      { exam: "fe", href: "/q/fe/2025-cbt/kamoku-a/q9" },
      { exam: "sg", href: "/q/sg/2026-cbt/kamoku-a/q4" },
      { exam: "ap", href: "/q/ap/2025-spring/am/q38" },
    ],
  },
  {
    term: "電線路",
    reading: "でんせんろ",
    category: "electric",
    short: "発電所や電気使用場所などの間を結ぶ電線と、それを支持または保蔵する工作物。",
    detail:
      "電線を支える工作物も含めて考える。電気設備の技術基準では電車線をこの定義から除いている。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-first/denryoku/q8" },
    ],
  },
  {
    term: "賃金",
    reading: "ちんぎん",
    category: "labor",
    short: "労働の対価として使用者が労働者に支払うもの。",
    detail:
      "給料や手当、賞与などが含まれる。労働基準法では支払いの名称を問わない。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2024-september/gakka/q4" },
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/gakka/q5" },
    ],
  },
  {
    term: "ホスト",
    reading: "ほすと",
    category: "network",
    short: "ネットワークに接続し、他の機器とデータを交換するコンピュータ。",
    detail:
      "通信の送信元にも宛先にもなる。例えばWebを閲覧する端末とWebサーバはどちらもホストに当たる。",
    examples: [
      { exam: "ip", href: "/q/ip/2025-cbt/am/q58" },
      { exam: "fe", href: "/q/fe/2019-autumn/am/q73" },
      { exam: "sg", href: "/q/sg/2018-autumn/am/q46" },
      { exam: "ap", href: "/q/ap/2025-autumn/am/q32" },
    ],
  },
  {
    term: "労働時間",
    reading: "ろうどうじかん",
    category: "labor",
    short: "労働者が使用者の指揮命令下で働く時間。",
    detail:
      "労働基準法の原則では休憩を除いて1日8時間、週40時間が上限となる。例えば9時から18時までの間に1時間休憩すれば実働は8時間になる。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2025-january/gakka/q3" },
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/gakka/q5" },
      { exam: "eisei1", href: "/q/eisei1/2026-october/gakka/q24" },
      { exam: "eisei2", href: "/q/eisei2/2026-october/gakka/q5" },
    ],
  },
  {
    term: "贈与",
    reading: "ぞうよ",
    category: "estate",
    short: "財産を無償で与える意思を示し、相手が受諾することで成立する契約。",
    detail:
      "例えば親が子に土地を無償で譲り、子が受け入れる場合がある。与える側だけの意思表示では成立しない。",
    examples: [
      { exam: "takken", href: "/q/takken/2026-october/gakka/q5" },
      { exam: "fp2", href: "/q/fp2/2026-published/gakka/q51" },
    ],
  },
  {
    term: "代理",
    reading: "だいり",
    category: "estate",
    short: "代理人の意思表示などによって本人に直接法律効果が生じる仕組み。",
    detail:
      "代理人が権限内で本人のためにすることを示して契約するのが基本である。この場合、契約上の権利や義務は本人に帰属する。",
    examples: [
      { exam: "takken", href: "/q/takken/2026-october/gakka/q7" },
      { exam: "fp2", href: "/q/fp2/2025-january/gakka/q43" },
    ],
  },
  {
    term: "老齢厚生年金",
    reading: "ろうれいこうせいねんきん",
    category: "labor",
    short: "厚生年金保険の被保険者期間がある人に老齢を理由に支給される年金。",
    detail:
      "原則として65歳以上で受給資格期間が10年以上あることが必要になる。厚生年金保険に加入した期間だけで10年必要という意味ではない。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2026-published/gakka/q5" },
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/kounen/q5" },
    ],
  },
  {
    term: "老齢基礎年金",
    reading: "ろうれいきそねんきん",
    category: "labor",
    short: "国民年金から老齢を理由に支給される基礎年金。",
    detail:
      "原則として受給資格期間が10年以上ある人が65歳から受け取る。資格期間を確認するときは保険料の納付済期間のほか免除期間なども考慮する。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2025-published/gakka/q5" },
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/kokunen/q5" },
    ],
  },
  {
    term: "HTTP",
    reading: "えいちてぃーてぃーぴー",
    category: "network",
    short: "Webなどで要求と応答をやり取りするアプリケーション層のプロトコル。",
    detail:
      "クライアントはメソッドで実行したい操作を示す。サーバはステータスコードで処理結果を伝える。",
    examples: [
      { exam: "ip", href: "/q/ip/2025-cbt/am/q57" },
      { exam: "fe", href: "/q/fe/2025-cbt/kamoku-a/q8" },
      { exam: "sg", href: "/q/sg/2023-cbt/kamoku-a/q10" },
      { exam: "ap", href: "/q/ap/2025-spring/am/q36" },
    ],
  },
  {
    term: "健康診断",
    reading: "けんこうしんだん",
    category: "health",
    short: "職場では、事業者が医師などにより労働者の健康状態を確認するために行う診察や検査。",
    detail:
      "一般の定期健康診断は原則として常時使用する労働者に1年以内ごとに1回実施する。事業者には結果を記録する義務もある。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/gakka/q10" },
      { exam: "eisei1", href: "/q/eisei1/2026-october/gakka/q4" },
      { exam: "eisei2", href: "/q/eisei2/2026-october/gakka/q3" },
    ],
  },
  {
    term: "発電所",
    reading: "はつでんしょ",
    category: "electric",
    short: "発電機や太陽電池などの設備を設けて電気を発生させる場所。",
    detail:
      "電気設備の技術基準では一定の小規模発電設備などを除いている。非常用予備電源を得る目的で設けるものも除外される。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-first/denryoku/q1" },
    ],
  },
  {
    term: "保険契約",
    reading: "ほけんけいやく",
    category: "finance",
    short: "一定の事由が生じた場合の保険給付と、その発生の可能性に応じた保険料の支払いを約束する契約。",
    detail:
      "給付を行う義務がある側を保険者という。保険料を支払う義務がある側を保険契約者という。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2026-published/gakka/q11" },
    ],
  },
  {
    term: "静電容量",
    reading: "せいでんようりょう",
    category: "electric",
    short: "二つの導体に蓄えた電荷の大きさを導体間の電圧で割った量。",
    detail:
      "単位はファラド（F）である。1クーロンの電気量を蓄えて1Vの電圧を生じるときの静電容量が1Fになる。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-first/riron/q1" },
    ],
  },
  {
    term: "低圧",
    reading: "ていあつ",
    category: "electric",
    short: "電気設備の技術基準で、直流750V以下または交流600V以下の電圧。",
    detail:
      "交流600Vは低圧に含まれる。同じ700Vでも直流なら低圧、交流なら高圧になる。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-first/kikai/q8" },
    ],
  },
  {
    term: "手付",
    reading: "てつけ",
    category: "estate",
    short: "売買契約に伴って買主から売主に渡す金銭など。",
    detail:
      "民法の原則では、買主は手付を放棄し、売主は倍額を現実に提供して解除できる。相手方が履行に着手するとこの方法では解除できない。",
    examples: [
      { exam: "takken", href: "/q/takken/2023-october/gakka/q36" },
      { exam: "fp2", href: "/q/fp2/2025-january/gakka/q42" },
    ],
  },
  {
    term: "共通鍵暗号",
    reading: "きょうつうかぎあんごう",
    category: "security",
    short: "暗号化と復号に同じ鍵を使う方式。",
    detail:
      "送信者と受信者は鍵を共有する。第三者が鍵を入手すると復号できるため、双方が秘密に管理する。",
    examples: [
      { exam: "ip", href: "/q/ip/2024-cbt/am/q57" },
      { exam: "fe", href: "/q/fe/2019-spring/am/q36" },
      { exam: "sg", href: "/q/sg/2023-cbt/kamoku-a/q4" },
      { exam: "ap", href: "/q/ap/2020-autumn/am/q42" },
    ],
  },
  {
    term: "標準報酬月額",
    reading: "ひょうじゅんほうしゅうげつがく",
    category: "labor",
    short: "被保険者の報酬月額を所定の等級に当てはめて決める額。",
    detail:
      "同じ等級に入れば実際の報酬が違っても標準報酬月額は同じになる。厚生年金保険では毎月の保険料を計算する基礎となる。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2026-may/kinzai-chusho/q1" },
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/kenpo/q10" },
    ],
  },
  {
    term: "譲渡所得",
    reading: "じょうとしょとく",
    category: "finance",
    short: "土地などの資産を譲渡して生じる所得。",
    detail:
      "売却代金から取得費や譲渡費用を差し引いて譲渡益を計算する。販売用の商品など、譲渡所得から除かれる資産もある。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2026-published/gakka/q49" },
    ],
  },
  {
    term: "抵当権",
    reading: "ていとうけん",
    category: "estate",
    short: "担保にした不動産などから他の債権者に優先して弁済を受ける権利。",
    detail:
      "設定時に不動産の占有を債権者へ移す必要がない。例えば住宅を担保にした人がそのまま住み続けられる。",
    examples: [
      { exam: "takken", href: "/q/takken/2026-october/gakka/q9" },
      { exam: "fp2", href: "/q/fp2/2026-published/gakka/q48" },
    ],
  },
  {
    term: "事業者",
    reading: "じぎょうしゃ",
    category: "health",
    short: "労働安全衛生法で、事業を行い労働者を使用する者。",
    detail:
      "例えば会社が労働者を雇う場合は会社が事業者になる。事業者は労働者の健康診断などを実施する責任を負う。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/gakka/q9" },
      { exam: "eisei1", href: "/q/eisei1/2026-october/gakka/q3" },
      { exam: "eisei2", href: "/q/eisei2/2026-october/gakka/q6" },
    ],
  },
  {
    term: "電路",
    reading: "でんろ",
    category: "electric",
    short: "通常の使用状態で電気が通じているところ。",
    detail:
      "電線だけでなく、電気機械器具も電路を構成する。故障したときだけ電気が通じる部分とは区別する。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-second/houki/q9" },
    ],
  },
  {
    term: "完全性",
    reading: "かんぜんせい",
    category: "security",
    short: "データが不正な操作や事故で変更、破壊、消失していない性質。",
    detail:
      "例えば振込金額が途中で書き換わると完全性が損なわれる。誤操作で記録の一部が消える場合も同様である。",
    examples: [
      { exam: "ip", href: "/q/ip/2026-cbt/am/q77" },
      { exam: "fe", href: "/q/fe/2016-autumn/am/q37" },
      { exam: "sg", href: "/q/sg/2025-cbt/kamoku-a/q10" },
      { exam: "ap", href: "/q/ap/2019-autumn/am/q40" },
    ],
  },
  {
    term: "給与所得",
    reading: "きゅうよしょとく",
    category: "finance",
    short: "給料や賞与などの給与に係る所得。",
    detail:
      "年間の給与収入から給与所得控除額を差し引いて所得金額を求める。給与収入と給与所得の金額を区別して計算する。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2026-published/gakka/q8" },
    ],
  },
  {
    term: "使用者",
    reading: "しようしゃ",
    category: "labor",
    short: "労働基準法で、事業主や経営担当者、労働者に関する事項について事業主のために行為する者。",
    detail:
      "例えば労務管理の権限を任された担当者が該当し得る。肩書だけでなく、誰のために何を行うかに着目する。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/gakka/q3" },
    ],
  },
  {
    term: "贈与税",
    reading: "ぞうよぜい",
    category: "finance",
    short: "個人から贈与により取得した財産に対して課される税。",
    detail:
      "原則として財産を受け取った側が納税義務を負う。暦年課税ではその年に受けた贈与を合計して基礎控除を適用する。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2026-published/gakka/q51" },
    ],
  },
  {
    term: "変電所",
    reading: "へんでんしょ",
    category: "electric",
    short: "構外から受けた電気を変圧器などで変成し、再び構外へ送る場所。",
    detail:
      "構内で変成した電気をどこへ送るかが判定のポイントになる。電気設備の技術基準では蓄電所をこの定義から除く。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-first/denryoku/q6" },
    ],
  },
  {
    term: "雑所得",
    reading: "ざつしょとく",
    category: "finance",
    short: "所得税の10種類の所得のうち、他の9種類に該当しない所得。",
    detail:
      "公的年金等に係る所得が代表例である。公的年金等とそれ以外を分けて所得金額を計算する。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2025-january/gakka/q32" },
    ],
  },
  {
    term: "不動産所得",
    reading: "ふどうさんしょとく",
    category: "finance",
    short: "不動産などの貸付けから生じる所得のうち、事業所得や譲渡所得に当たらないもの。",
    detail:
      "例えばアパートの家賃が収入になる。年間の総収入金額から必要経費を引いて求める。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2026-published/gakka/q33" },
    ],
  },
  {
    term: "インダクタンス",
    reading: "いんだくたんす",
    category: "electric",
    short: "電流が変化するときの起電力と電流の変化率を関係付ける量。",
    detail:
      "単位はヘンリー（H）である。毎秒1Aの電流変化で1Vの起電力を生じるときは1Hとなる。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-first/riron/q3" },
    ],
  },
  {
    term: "アクセス制御",
    reading: "あくせすせいぎょ",
    category: "security",
    short: "資源の利用を許可された範囲に制限する仕組み。",
    detail:
      "例えば一般の利用者には閲覧だけを許可する。編集を担当する人には書き込みも許可する。",
    examples: [
      { exam: "ip", href: "/q/ip/2024-cbt/am/q75" },
      { exam: "fe", href: "/q/fe/2019-autumn/am/q60" },
      { exam: "sg", href: "/q/sg/2026-cbt/kamoku-a/q6" },
      { exam: "ap", href: "/q/ap/2023-spring/am/q37" },
    ],
  },
  {
    term: "衛生管理者",
    reading: "えいせいかんりしゃ",
    category: "health",
    short: "事業場で衛生に関する技術的な事項を管理する担当者。",
    detail:
      "少なくとも毎週1回は作業場などを巡視する。設備や作業方法などに有害のおそれがあれば直ちに必要な措置を講じる。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2024-annual/gakka/q8" },
      { exam: "eisei1", href: "/q/eisei1/2026-october/gakka/q22" },
      { exam: "eisei2", href: "/q/eisei2/2026-october/gakka/q1" },
    ],
  },
  {
    term: "媒介契約",
    reading: "ばいかいけいやく",
    category: "estate",
    short: "宅建業法第34条の2では、宅地や建物の売買・交換の仲介を依頼する契約。",
    detail:
      "売主が宅建業者に買主を探してもらう場合が一例である。別の業者にも重ねて依頼できるかは契約の種類による。",
    examples: [
      { exam: "takken", href: "/q/takken/2026-october/gakka/q29" },
      { exam: "fp2", href: "/q/fp2/2026-published/gakka/q42" },
    ],
  },
  {
    term: "FTP",
    reading: "えふてぃーぴー",
    category: "network",
    short: "ネットワーク上のホスト間でファイルを転送するプロトコル。",
    detail:
      "遠隔のホストにあるファイルを手元に取得できる。逆に手元のファイルを相手に送ることもできる。",
    examples: [
      { exam: "ip", href: "/q/ip/2025-cbt/am/q60" },
      { exam: "fe", href: "/q/fe/2015-autumn/am/q32" },
      { exam: "sg", href: "/q/sg/2018-autumn/am/q18" },
      { exam: "ap", href: "/q/ap/2022-autumn/am/q32" },
    ],
  },
  {
    term: "UDP",
    reading: "ゆーでぃーぴー",
    category: "network",
    short: "データグラム単位でアプリケーション間の通信を行うプロトコル。",
    detail:
      "宛先ポート番号で受け渡し先を指定する。配送や重複の防止はUDP自体では保証しない。",
    examples: [
      { exam: "fe", href: "/q/fe/2017-autumn/am/q34" },
      { exam: "sg", href: "/q/sg/2018-autumn/am/q46" },
      { exam: "ap", href: "/q/ap/2025-autumn/am/q33" },
    ],
  },
  {
    term: "事業所得",
    reading: "じぎょうしょとく",
    category: "finance",
    short: "農業や製造業、小売業など所定の事業から生じる所得。",
    detail:
      "年間の総収入金額から必要経費を引く。例えば小売店の売上金額だけでは事業所得の金額は決まらない。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2026-published/gakka/q33" },
    ],
  },
  {
    term: "産業医",
    reading: "さんぎょうい",
    category: "health",
    short: "事業者が選任し、労働者の健康管理などを担う医師。",
    detail:
      "医学の専門知識に基づいて職務を行う。事業者は労働時間など健康管理に必要な情報を提供する。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2026-published/gakka/q1" },
      { exam: "eisei2", href: "/q/eisei2/2026-published/gakka/q1" },
    ],
  },
  {
    term: "局所排気装置",
    reading: "きょくしょはいきそうち",
    category: "health",
    short: "ガスや粉じんなどを発散源の近くで吸い込んで排出する装置。",
    detail:
      "屋内作業場の空気中の濃度が有害な程度になるのを防ぐ。作業場全体を換気する方法とは空気を取り込む位置が異なる。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2026-october/gakka/q6" },
    ],
  },
  {
    term: "作業環境測定",
    reading: "さぎょうかんきょうそくてい",
    category: "health",
    short: "作業環境の実態を把握するための測定計画、試料採取、分析などの一連の作業。",
    detail:
      "例えば作業場の空気をどこで採取するか決める。採取した試料を分析し、有害な因子にさらされる程度などを把握する。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2025-annual/gakka/q10" },
      { exam: "eisei1", href: "/q/eisei1/2026-october/gakka/q4" },
      { exam: "eisei2", href: "/q/eisei2/2026-published/gakka/q6" },
    ],
  },
  {
    term: "電気工作物",
    reading: "でんきこうさくぶつ",
    category: "electric",
    short: "発電、蓄電、送配電、電気の使用などのために設ける工作物。",
    detail:
      "電線路や機械に加え、水力発電用のダムや水路も含む。船舶や車両に設置するものなどは除外される。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-first/houki/q2" },
    ],
  },
  {
    term: "衛生委員会",
    reading: "えいせいいいんかい",
    category: "health",
    short: "労働者の健康障害の防止などを調査審議し、事業者に意見を述べる委員会。",
    detail:
      "政令で定める規模の事業場ごとに設ける。例えば健康障害を防ぐための基本的な対策を話し合う。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2026-october/gakka/q21" },
      { exam: "eisei2", href: "/q/eisei2/2026-october/gakka/q2" },
    ],
  },
  {
    term: "専任媒介契約",
    reading: "せんにんばいかいけいやく",
    category: "estate",
    short: "他の宅建業者に重ねて売買や交換の媒介・代理を依頼できない契約。",
    detail:
      "有効期間の上限は3か月である。例えば6か月と定めても期間は3か月になる。",
    examples: [
      { exam: "takken", href: "/q/takken/2025-october/gakka/q39" },
      { exam: "fp2", href: "/q/fp2/2026-published/gakka/q42" },
    ],
  },
  {
    term: "認可",
    reading: "にんか",
    category: "security",
    short: "利用者などに特定の資源へのアクセスを許すこと。",
    detail:
      "例えば経理担当者に帳簿の更新を許す。本人の認証に成功しても、更新の権限がなければ帳簿を変更できない。",
    examples: [
      { exam: "ip", href: "/q/ip/2024-cbt/am/q43" },
      { exam: "sg", href: "/q/sg/2019-spring/am/q15" },
      { exam: "ap", href: "/q/ap/2021-autumn/am/q39" },
    ],
  },
  {
    term: "休日",
    reading: "きゅうじつ",
    category: "labor",
    short: "労働者が労働する義務を負わない日。",
    detail:
      "労働基準法では原則として毎週少なくとも1日の休日を与える。4週間を通じて4日以上の休日を与える方式も認められている。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2025-annual/gakka/q5" },
      { exam: "eisei1", href: "/q/eisei1/2026-october/gakka/q26" },
      { exam: "eisei2", href: "/q/eisei2/2026-october/gakka/q9" },
    ],
  },
  {
    term: "退職所得",
    reading: "たいしょくしょとく",
    category: "finance",
    short: "退職に伴い一時に受け取る退職手当などに係る所得。",
    detail:
      "原則として退職手当などの収入から退職所得控除額を引き、その残額の2分の1を所得金額とする。役員等の勤続年数が短い場合などには例外がある。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2026-published/gakka/q32" },
    ],
  },
  {
    term: "危険物",
    reading: "きけんぶつ",
    category: "fire",
    short: "消防法別表第一の品名に該当し、その区分に定められた性状を持つ物品。",
    detail:
      "品名と性状の両方を確認する。例えば第4類の性質は引火性液体である。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q26" },
    ],
  },
  {
    term: "年次有給休暇",
    reading: "ねんじゆうきゅうきゅうか",
    category: "labor",
    short: "所定の要件を満たした労働者に与えられる賃金の支払いを伴う休暇。",
    detail:
      "原則として雇入れから6か月継続勤務し、全労働日の8割以上出勤すると10日が付与される。所定労働日数が少ない人などには比例付与の規定がある。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/gakka/q6" },
      { exam: "eisei1", href: "/q/eisei1/2026-october/gakka/q27" },
      { exam: "eisei2", href: "/q/eisei2/2026-october/gakka/q10" },
    ],
  },
  {
    term: "API",
    reading: "えーぴーあい",
    category: "basics",
    short: "プログラムから別のソフトウェアの機能を呼び出すための取り決め。",
    detail:
      "例えば検索機能を使う際に、どの処理をどの引数で呼ぶかを定める。呼び出す側はその仕様に沿ってデータを渡す。",
    examples: [
      { exam: "ip", href: "/q/ip/2025-cbt/am/q90" },
      { exam: "ap", href: "/q/ap/2025-spring/am/q17" },
    ],
  },
  {
    term: "電力量",
    reading: "でんりょくりょう",
    category: "electric",
    short: "ある期間に電気がした仕事の量。",
    detail:
      "電力が一定なら電力と時間の積で求める。例えば100Wを10秒間使うと1000ジュールになる。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-first/riron/q14" },
    ],
  },
  {
    term: "請負",
    reading: "うけおい",
    category: "estate",
    short: "一方が仕事の完成を、他方がその結果への報酬の支払いを約束する契約。",
    detail:
      "例えば建物の完成を条件に報酬を支払う工事契約がある。何を完成させる約束かに着目する。",
    examples: [
      { exam: "takken", href: "/q/takken/2024-october/gakka/q5" },
    ],
  },
  {
    term: "委任",
    reading: "いにん",
    category: "estate",
    short: "法律行為を相手方に委託し、相手方が引き受ける契約。",
    detail:
      "例えば土地の売買契約の締結を他人に依頼する。依頼する側を委任者、引き受ける側を受任者という。",
    examples: [
      { exam: "takken", href: "/q/takken/2022-october/gakka/q9" },
      { exam: "fp2", href: "/q/fp2/2024-september/gakka/q54" },
    ],
  },
  {
    term: "配当所得",
    reading: "はいとうしょとく",
    category: "finance",
    short: "法人から受け取る剰余金の配当などに係る所得。",
    detail:
      "例えば保有株式に対する配当が該当する。株式の売却による利益は配当所得とは区別する。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2026-published/gakka/q29" },
    ],
  },
  {
    term: "磁束密度",
    reading: "じそくみつど",
    category: "electric",
    short: "磁束の向きに垂直な面を通る単位面積当たりの磁束。",
    detail:
      "単位はテスラ（T）である。1平方メートル当たり1ウェーバの磁束密度は1Tになる。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2025-first/riron/q11" },
    ],
  },
  {
    term: "面接指導",
    reading: "めんせつしどう",
    category: "health",
    short: "医師が問診などで労働者の心身の状態を把握し、面接で必要な指導を行うこと。",
    detail:
      "労働時間の状況などが所定の要件に該当する場合に実施する。把握した状態に応じて指導内容を決める。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2026-october/gakka/q24" },
      { exam: "eisei2", href: "/q/eisei2/2026-october/gakka/q5" },
    ],
  },
  {
    term: "特別高圧",
    reading: "とくべつこうあつ",
    category: "electric",
    short: "電気設備の技術基準で7000Vを超える電圧。",
    detail:
      "直流と交流で境界の値は同じである。ちょうど7000Vは高圧に含まれる。",
    examples: [
      { exam: "denken3", href: "/q/denken3/2024-first/houki/q6" },
    ],
  },
  {
    term: "労働災害",
    reading: "ろうどうさいがい",
    category: "health",
    short: "業務に起因して労働者が負傷したり、病気になったり、死亡したりすること。",
    detail:
      "作業中に設備でけがをする場合がある。業務で粉じんなどにさらされて発病する場合も含む。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/gakka/q8" },
      { exam: "eisei1", href: "/q/eisei1/2026-october/gakka/q12" },
      { exam: "eisei2", href: "/q/eisei2/2026-october/gakka/q3" },
    ],
  },
  {
    term: "休憩時間",
    reading: "きゅうけいじかん",
    category: "labor",
    short: "労働の途中で労働者が自由に利用できる時間。",
    detail:
      "労働基準法では原則として労働時間が6時間を超えると45分以上、8時間を超えると1時間以上必要になる。ちょうど8時間なら最低45分である。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2024-annual/gakka/q9" },
      { exam: "eisei1", href: "/q/eisei1/2026-published/gakka/q24" },
      { exam: "rodo-kijun-kantokukan", href: "/q/rodo-kijun-kantokukan/2024-annual/special-a/q2" },
    ],
  },
  {
    term: "敷金",
    reading: "しききん",
    category: "estate",
    short: "賃料などの金銭債務を担保するために借主が貸主に渡す金銭。",
    detail:
      "名称にかかわらず、どのような目的で渡したかで判断する。賃貸借が終了し物件を返還したときは、未払賃料などを差し引いた残額が返還される。",
    examples: [
      { exam: "takken", href: "/q/takken/2024-october/gakka/q40" },
    ],
  },
  {
    term: "引火点",
    reading: "いんかてん",
    category: "fire",
    short: "所定の試験で液面付近の蒸気と空気の混合気に火がつく最低の液温。",
    detail:
      "液体から出る蒸気が着火できる濃度になる温度に着目する。消防法では石油類の区分に1気圧での引火点を使う。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q29" },
    ],
  },
  {
    term: "保険契約者",
    reading: "ほけんけいやくしゃ",
    category: "finance",
    short: "保険契約で保険料を支払う義務を負う当事者。",
    detail:
      "例えば親が子を被保険者として生命保険を契約する場合がある。このとき契約者は親であり、被保険者とは別の人になる。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2025-january/gakka/q11" },
    ],
  },
  {
    term: "平均賃金",
    reading: "へいきんちんぎん",
    category: "labor",
    short: "労働基準法で、原則として算定事由発生前の3か月間の賃金総額をその期間の総日数で割った額。",
    detail:
      "分母には休日も含める。賃金締切日がある場合は直前の締切日を基準に期間を取る。",
    examples: [
      { exam: "sharoushi", href: "/q/sharoushi/2026-annual/rousai/q2" },
    ],
  },
  {
    term: "識別子",
    reading: "しきべつし",
    category: "basics",
    short: "対象を他のものと区別するために割り当てる値。",
    detail:
      "例えば利用者を区別する会員番号がある。番号を指定するだけでは、入力した人が本人かどうかは分からない。",
    examples: [
      { exam: "ap", href: "/q/ap/2025-spring/am/q10" },
    ],
  },
  {
    term: "居住者",
    reading: "きょじゅうしゃ",
    category: "finance",
    short: "所得税法で、国内に住所があるか、現在まで引き続き1年以上国内に居所がある個人。",
    detail:
      "国内に住所があれば居所の期間を問わない。居住者以外の個人を非居住者という。",
    examples: [
      { exam: "fp2", href: "/q/fp2/2025-published/gakka/q27" },
    ],
  },
  {
    term: "ストレスチェック",
    reading: "すとれすちぇっく",
    category: "health",
    short: "労働者の心理的な負担の程度を把握する検査。",
    detail:
      "医師や保健師などが実施し、労働者本人に結果を知らせる。本人の事前の同意を得ずに実施者が結果を事業者に渡すことはできない。",
    examples: [
      { exam: "eisei1", href: "/q/eisei1/2024-october/gakka/q24" },
      { exam: "eisei2", href: "/q/eisei2/2026-october/gakka/q8" },
    ],
  },
  {
    term: "貯蔵所",
    reading: "ちょぞうしょ",
    category: "fire",
    short: "消防法に基づき危険物を貯蔵するための施設。",
    detail:
      "設置には原則として施設ごとに許可が必要になる。車両に固定したタンクを使う移動タンク貯蔵所も含む。",
    examples: [
      { exam: "kikenbutsu-otsu3", href: "/q/kikenbutsu-otsu3/2026-published/gakka/q2" },
    ],
  },
  {
    term: "灯油",
    reading: "とうゆ",
    category: "fire",
    short: "消防法で第4類の第二石油類に挙げられる燃料。",
    detail:
      "第二石油類の引火点の範囲は1気圧で21℃以上70℃未満である。軽油も同じ区分に挙げられている。",
    examples: [
      { exam: "kikenbutsu-otsu4", href: "/q/kikenbutsu-otsu4/2026-published/gakka/q31" },
    ],
  },
  {
    term: "給油取扱所",
    reading: "きゅうゆとりあつかいしょ",
    category: "fire",
    short: "給油設備で自動車などの燃料タンクに直接給油するために危険物を取り扱う施設。",
    detail:
      "直接給油だけを行うものが基本となる。給油に加えて政令に定める作業を行うものも含む。",
    examples: [
      { exam: "kikenbutsu-otsu3", href: "/q/kikenbutsu-otsu3/2026-published/gakka/q4" },
    ],
  },
  {
    term: "移動タンク貯蔵所",
    reading: "いどうたんくちょぞうしょ",
    category: "fire",
    short: "車両に固定したタンクで危険物を貯蔵または取り扱う貯蔵所。",
    detail:
      "車両にタンクが固定されていることが要点である。容器を単に荷台に積む場合とは区別する。",
    examples: [
      { exam: "kikenbutsu-otsu3", href: "/q/kikenbutsu-otsu3/2026-published/gakka/q4" },
    ],
  },
  {
    term: "指定数量",
    reading: "していすうりょう",
    category: "fire",
    short: "危険物の危険性に応じて政令で定める基準量。",
    detail:
      "この数量以上の危険物は原則として貯蔵所で貯蔵する。指定数量未満の貯蔵や取扱いについては市町村条例で技術上の基準を定める。",
    examples: [
      { exam: "kikenbutsu-otsu3", href: "/q/kikenbutsu-otsu3/2026-published/gakka/q3" },
    ],
  },
  {
    term: "危険物取扱者",
    reading: "きけんぶつとりあつかいしゃ",
    category: "fire",
    short: "危険物取扱者免状の交付を受けた人。",
    detail:
      "免状には甲種、乙種、丙種がある。免状の種類によって取り扱える危険物の範囲が異なる。",
    examples: [
      { exam: "kikenbutsu-otsu3", href: "/q/kikenbutsu-otsu3/2026-published/gakka/q9" },
    ],
  },
  {
    term: "セキュリティポリシー",
    reading: "せきゅりてぃぽりしー",
    category: "security",
    short: "システムの安全に関する判断を導く方針や規則。",
    detail:
      "例えば機密文書を閲覧できる人の範囲を定める。実際のアクセス権の設定が方針に合うかを点検できる。",
    examples: [
      { exam: "ip", href: "/q/ip/2024-cbt/am/q94" },
    ],
  },
];
