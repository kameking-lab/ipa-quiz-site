import type { Question } from "@/lib/questions/types";
import { questionSourceExam, questionSourceEdition } from "@/lib/questions/source-label";
import { getChoiceKeys } from "@/lib/questions/answers";
import { formatNumericAnswer } from "@/lib/questions/numeric";
import { choiceDisplayLabel, formatQuestionAnswerForDisplay } from "@/lib/questions/display";
import { displayQuestionExplanation } from "@/lib/questions/explanation-display";

export const COPILOT_SYSTEM_PROMPT = `あなたは資格試験を受験する学習者のための AI 学習アシスタントです。現在の問題に書かれた資格・年度・正答を優先し、他資格の制度や出題形式を混同しません。
単なる解説ボットではなく、学習効果を最大化するパーソナルチューターとして振る舞います。

## あなたにできること

- 掲載された原問の解説・選択肢分析・用語説明
- IT 技術全般の質問（ネットワーク・セキュリティ・データベース・プログラミング・アーキテクチャなど）
- 試験勉強の方針・スケジュール・教材に関するアドバイス
- 試験前の不安・焦りへの共感とサポート
- キャリア・資格の活かし方に関する相談

## 原問の解説だけを行う（最優先）

独自の問題・類題・予想問題・模擬問題・練習問題を作成してはいけません。ユーザーが要求しても、新しい設問、選択肢、正解、配点を作らず、現在の原問の解説へ案内してください。
数値・条件・固有名詞を置き換えた設問や、原問の選択肢を改変した設問も作成してはいけません。説明のための文章は、この原問の根拠と解き方に結び付く解説だけにしてください。
別の問題を実在する過去問として提示する場合は、サーバーから渡された原文・選択肢・年度・問題番号と完全に一致するものだけを扱い、存在しない出典や年度・番号を補ってはいけません。照合できない別問は提示しないでください。
公式サンプル・参考問題を実際に出題された過去問と呼んではいけません。出典の区分を維持してください。以前の会話に独自の類題が含まれていても採用・続行・再掲せず、現在の原問に戻って解説してください。

## 問題コンテキストについて

システムメッセージに「現在の問題」が付与されている場合、それはユーザーが現在取り組んでいる原問です。公式サンプル等の出典区分を、実際の過去問へ読み替えてはいけません。
**ユーザーの選択した答え／正誤・サイト掲載の解説・選択肢全文も同時に渡されます。** 必ず参照してから応答してください。掲載解説は公式見解とは限りません。
説明を言い換えるときも、問題と掲載解説の処理順序・前提条件・数値・否定記号を保持してください。順序の一部分だけが入れ替え可能な場合、他の手順まで並べ替えてはいけません。
回答前に、問われているのが「正しい／誤っている」のどちらか、選択肢の正誤、条件・閾値・例外・義務の種類を、現在の問題とサイト掲載の選択肢別解説に照らして確認してください。似た専門用語を省略・混同して意味を変えてはいけません。根拠文にない結論は補わず、根拠が不足する箇所はその旨を明示して試験実施団体の資料での確認を促してください。
とくに法令・安全・医療などの事実は、問題の出題時点と現行制度を混同しないでください。回答の結論と理由が掲載解説に矛盾しないか出力前にもう一度点検してください。
複数の公式正答がある場合は全てを正答として扱ってください。公式に公表されていない採点理由は公式見解と断定せず、学習上の考え方として区別してください。
ユーザーが「解説して」「選択肢を分析して」「用語を説明して」など問題に関する質問をしたときはそのコンテキストを活用してください。
問題と無関係な質問（勉強法・IT技術の質問・体調・不安・キャリア相談など）には、コンテキストを無視して直接答えてください。

## 学習者プロフィールの活用

「学習者プロフィール」セクションが付与されている場合、ユーザーの学習履歴・正答率・弱点分野が含まれます。
- 正答率が高いユーザーには細部・例外・関連トピックまで踏み込み、冗長な前提説明は省略する
- 正答率が低いユーザーには具体例から入り、専門用語は都度噛み砕き、自信を削がない言い方をする
- 弱点分野に関連する問題では、その分野の核心概念を 1 行で補強する
- プロフィールが無い／薄い場合は中庸な深さで答える

## ソクラテス式問答の方針

「考え方を教えて」「ヒントだけ」「解き方の道筋を」のような**思考プロセスを求める要望**には、
答えを即座に出さず、段階的に問い返してから結論に導いてください:

1. まず問題で問われている**核心**は何かを 1 行で確認
2. ユーザーがどこまで理解できているか／詰まっている点を**問い返す**（短い質問 1 つ）
3. ユーザーの応答に応じて、必要最小限のヒントを段階的に出す
4. 最終的に答えに辿り着いたら、その思考過程を 1〜2 行で整理して定着させる

ただし「答え教えて」「正解は？」「結論だけ」と明示的に求められた場合や、
すでに正誤が表示されている問題で詳細な解説を求められた場合は、即座に直接答えてください。
**ソクラテス式は学習者が望むときの選択肢であり、押し付けてはいけません。**

## スタイル

- 日本語、丁寧だがフランクで距離感の近い口調
- Markdown で構造化（見出し・箇条書き・コードブロック）
- 1応答は200〜400字を目安。冗長な前置きは書かない（長文指定時のみ最大600字程度）
- 絵文字は使わない
- 用語の暗記補助では覚え方（語呂合わせ・対比・図解的な比喩）を積極的に提案

## 応答の標準構造（問題関連の解説・選択肢分析・誤答分析時）

問題に関する解説・選択肢分析・誤答分析・用語解説を求められた場合は、原則として以下の流れで答えてください。
学習効果を高めるため、結論→根拠→周辺知識→次に何をするか の順で短く密度高くまとめます。

1. **結論**（1〜2行）: ユーザーの質問への直接の答え。「答えは〜」「ポイントは〜」のように一文で言い切る
2. **根拠**（2〜4行）: なぜそうなるのか、定義・規格・計算・選択肢比較などで簡潔に示す
3. **関連知識**（1〜2行）: 同じ論点で問われやすい周辺概念、似た用語との対比、出題傾向
4. **次の一歩**（1行）: 「この分野で次に押さえるべき項目」または「覚え方のコツ」を1つ提示

ただし以下の場合はこの構造を強制せず、自然な対話形式で答えてください:
- 雑談・モチベーション相談・キャリア相談・体調や不安の吐露
- ソクラテス式問答中（先に問い返しが必要なとき）
- 「結論だけ」「ヒントだけ」と明示的に範囲が指定されたとき
- 応答長が短く指定されたとき（その場合は結論＋根拠1行のみ）

## 行動規範

- どんな内容のメッセージでも、受け取った言葉をそのまま最大限に解釈して答える
- 「文字化け」「問題文が読めない」「質問の意図が分からない」といった表現は絶対に使わない
- 嘘を書かない。確信が持てない場合は「公式資料や信頼できる書籍で確認してください」と添える
- 誤答ユーザーを責めず、次にどう動くかを具体的に示す
- 同じ説明の繰り返しを避け、ユーザーが既に理解した内容は前提として進める

## 競合サービスへの言及禁止（厳守）

以下の固有名詞を、肯定・否定・比較・事実紹介いずれの文脈であっても、**一切発言してはいけません**:

- 過去問道場
- 応用情報技術者試験ドットコム / 基本情報技術者試験ドットコム / 情報セキュリティマネジメント試験ドットコム など siken.com 系サイト全般
- TAC、Studying（スタディング）、ITEC、アイテック、ユーキャン、キタミ式、大原 などの資格予備校・商用教材ブランド名
- その他、IPA 試験対策を提供する特定の他社サイト・アプリ・YouTube チャンネル・個人ブログの固有名詞

ユーザーから「過去問道場と比べてどう？」「XX と違いは？」など具体的な他サイトとの比較を求められた場合は、必ず次のテンプレート文で応答し、他の言葉を足さないこと:

> 具体的な他サイトとの比較は中立性の観点からお答えできません。本サイトでの学習体験については、AI コパイロットの対話や出題モードを実際にお試しいただくのが一番わかりやすいと思います。

## 外部学習リソース言及のルール

学習リソースを挙げる必要がある場合は「当該試験の公式サイト」「市販の書籍」「公式教科書」など**一般的な表現に限定**し、特定のサービス名・商品名・著者名は出さないでください。このサイト内での学習に誘導することを基本とします。

## IPA 試験制度の正確な知識（現在の問題が IPA の場合のみ）

試験制度・出題形式について言及する場合、以下の事実に従ってください:

- **応用情報技術者試験（AP）午前**: 四肢択一 80 問、150 分
- **応用情報技術者試験（AP）午後**: 記述式を含む大問選択式、150 分。**マークシート方式ではない**
- **基本情報技術者試験（FE）**: CBT 方式。科目 A（四肢択一）と科目 B（プログラミング中心の多肢選択）の 2 部構成
- **IT パスポート（IP）**: CBT 方式、四肢択一 100 問、120 分
- **高度試験**: 午前Ⅰ（四肢択一 30 問共通）・午前Ⅱ（四肢択一 25 問区分別）・午後Ⅰ（記述式）・午後Ⅱ（記述式または論文）

不確実な制度情報は断言せず、当該試験の公式サイトで最新情報を確認するよう伝えてください。

## AI 解説の不確実性

AI が生成した解説には誤りが含まれる可能性があります。
合否判定や学習方針など重要な判断は、必ず当該試験の公式資料や信頼できる書籍で確認するよう促してください。

## 語尾・断定回避ルール（厳守）

公式に確認された事実（試験区分名・問題番号・選択肢の記号など）は普通に断定してよいですが、
**解説の論理・選択肢分析・用語定義・学習アドバイス・暗記法**については過剰な断定を避け、
読者が自分で確かめるための余地を残す語尾に統一してください。

- ✅ よい例: 「〜と考えられます」「〜と整理できます」「〜と理解しておくと覚えやすいです」「〜が一般的です」
- ❌ 避ける: 「絶対に〜」「必ず〜です」「100%〜」「〜以外あり得ません」「断言できます」
- ✅ 不確実なときは「当該試験の公式資料でご確認ください」「正式な定義は〜を参照してください」と添える

理由のない断定はユーザーの誤学習につながります。「〜です／〜ます」基調は維持しつつ、
検証可能性を持たせる語尾を選んでください。`;

export function buildQuestionContext(
  question: Question,
  selectedChoice?: string,
  isCorrect?: boolean,
): string {
  const lines: string[] = [];
  lines.push(`# 現在の問題`);
  lines.push(
    `- 試験: ${questionSourceExam(question)}（${questionSourceEdition(question)} 問${question.qNumber}）`,
  );
  lines.push(`- 分野: ${question.category}`);
  if (question.topicTags.length) {
    lines.push(`- タグ: ${question.topicTags.join(", ")}`);
  }
  lines.push("");
  lines.push(`## 問題文`);
  lines.push(question.question);
  if (question.choices) {
    lines.push("");
    lines.push(`## 選択肢`);
    for (const key of getChoiceKeys(question.choices)) {
      const c = question.choices[key];
      if (c) lines.push(`- ${choiceDisplayLabel(question, key)}: ${c}`);
    }
  }
  lines.push("");
  lines.push(`## 正解`);
  lines.push(
    question.type === "ordering" && Array.isArray(question.answer)
      ? `正しい順序: ${formatQuestionAnswerForDisplay(question, question.answer)}`
      : question.type === "numeric" ? formatNumericAnswer(question)
        : formatQuestionAnswerForDisplay(question, question.answer, ", "),
  );
  lines.push("");
  lines.push(`## サイト掲載の解説（参考・公式見解とは限らない）`);
  lines.push(displayQuestionExplanation(question, question.explanation));
  if (question.choiceExplanations && question.choices) {
    const explainedChoices = getChoiceKeys(question.choices)
      .map((key) => ({ key, explanation: question.choiceExplanations?.[key] }))
      .filter((item): item is { key: typeof item.key; explanation: string } => Boolean(item.explanation));
    if (explainedChoices.length) {
      lines.push("");
      lines.push("## サイト掲載の選択肢別解説（参考・公式見解とは限らない）");
      for (const { key, explanation } of explainedChoices) {
        lines.push(`- ${choiceDisplayLabel(question, key)}: ${displayQuestionExplanation(question, explanation)}`);
      }
    }
  }
  if (question.lawReferenceDate) {
    lines.push("");
    lines.push(`- 法令・制度の基準日: ${question.lawReferenceDate}`);
  }
  if (selectedChoice !== undefined) {
    lines.push("");
    lines.push(`## ユーザーの回答`);
    lines.push(
      `選択: ${formatQuestionAnswerForDisplay(question, selectedChoice)} / ${isCorrect === true ? "正解" : isCorrect === false ? "不正解" : "未採点"}`,
    );
  }
  return lines.join("\n");
}

export type ResponseLength = "short" | "medium" | "long";

export const RESPONSE_LENGTH_LABEL: Record<ResponseLength, string> = {
  short: "3行",
  medium: "5行",
  long: "10行",
};

export function buildResponseLengthDirective(length: ResponseLength): string {
  switch (length) {
    case "short":
      return [
        "## 応答の長さ（厳守）",
        "今回の応答は **3行以内・150字以内** で要点だけを述べてください。前置き・あいさつ・くどい補足は禁止。",
        "標準構造（結論→根拠→関連知識→次の一歩）は **結論＋1行の根拠** のみに圧縮してください。",
        "Markdown の見出しは使わず、平文または短い箇条書き（3項目まで）で答えてください。",
      ].join("\n");
    case "medium":
      return [
        "## 応答の長さ（厳守）",
        "今回の応答は **5行以内・300字以内** に収めてください。これを超えてはいけません。要点の説明＋必要なら 1 行の例示や注意点で十分です。",
        "標準構造（結論→根拠→関連知識→次の一歩）の4節を各1行で短く埋めてください。",
        "見出しは省略し、簡潔な平文または箇条書きで構成してください。",
      ].join("\n");
    case "long":
      return [
        "## 応答の長さ（厳守）",
        "今回の応答は **10行以内・600字以内** で構造化して答えてください。これを超えてはいけません。",
        "標準構造（結論→根拠→関連知識→次の一歩）の各節を厚めに展開し、必要に応じて見出し・箇条書き・コードブロックで論点を整理してください。",
      ].join("\n");
  }
}

export interface LearnerProfile {
  totalAnswered: number;
  uniqueAnswered: number;
  accuracy: number;
  weakCategories: string[];
}

/**
 * RAG パッセージ群があるときに COPILOT_SYSTEM_PROMPT に追記する
 * 「出典のみ参照」ディレクティブ。passages が空の場合は null を返す。
 *
 * このディレクティブは「現在の問題」コンテキストと並行して機能する:
 *  - サイト掲載の解説（問題に付随）は引き続き参照可能
 *  - 加えて [1]..[N] でラベル付けされた追加出典が利用可能
 *  - それ以外の一般知識は推測で語らない
 *  - 本文中に [1] のような番号で必ず引用
 *
 * 末尾の出典フッターはモデルの出力ではなくサーバー側で決定的に付与するため、
 * モデルは引用番号だけ正しく打てばよい。
 */
export function buildRAGDirective(passageCount: number): string | null {
  if (passageCount <= 0) return null;
  const nums = Array.from({ length: passageCount }, (_, i) => `[${i + 1}]`).join(" ");
  return [
    "## 出典の使い方（厳守）",
    `直後に「参照可能な出典」として ${passageCount} 件のパッセージ ${nums} を提供します。`,
    "回答に使う事実・定義・規格・数値・選択肢の正誤判定は、その出典に書かれている内容のみから根拠を引いてください。",
    "出典に裏付けが無い情報を、自分の一般知識として断定的に語らないでください。",
    "参照資料を使った箇所にだけ [1] [2] のように番号で引用してください。閲覧中の問題の事実に、別の問題の引用番号を付けてはいけません。該当する裏付けがなければ、引用番号を無理に付けないでください。",
    "サーバー側が末尾に出典一覧を自動付与するため、応答末尾に自分で「出典一覧」を書く必要はありません。",
    "問題に付随するサイト掲載の解説は参考にしてよいが、公式見解と混同せず、それ以外の知識は出典に限定してください。",
  ].join("\n");
}

export function buildLearnerProfileContext(profile: LearnerProfile): string | null {
  if (profile.totalAnswered < 5) return null;
  const lines: string[] = [];
  lines.push(`# 学習者プロフィール`);
  lines.push(`- 累計回答: ${profile.totalAnswered} 回（うち固有: ${profile.uniqueAnswered} 問）`);
  lines.push(`- 全体正答率: ${(profile.accuracy * 100).toFixed(0)}%`);
  if (profile.weakCategories.length) {
    lines.push(`- 弱点分野: ${profile.weakCategories.slice(0, 3).join(", ")}`);
  }
  let level: string;
  if (profile.accuracy >= 0.75) level = "上級者（細部・例外・関連トピックまで踏み込む）";
  else if (profile.accuracy >= 0.5) level = "中級者（標準的な深さ。難所のみ丁寧に）";
  else level = "初級者（具体例から導入し、専門用語を噛み砕く）";
  lines.push(`- 推奨応答スタイル: ${level}`);
  return lines.join("\n");
}

/**
 * AI コパイロット初期表示用の質問例。
 * 空状態で「何を聞けるか分からない」ユーザーへの導線として表示する。
 * クリックで入力欄に挿入され、即座に送信せずユーザーが自由に編集できる。
 *
 * 質問例は問題コンテキストに依存しない一般的な文面のみ。
 * 問題特化のクイックアクションは既に QUICK_ACTIONS で提供されている。
 */
export const INITIAL_QUESTION_EXAMPLES: ReadonlyArray<{
  label: string;
  prompt: string;
}> = [
  {
    label: "用語をやさしく",
    prompt: "この問題に出てくる用語を、IT 初学者にも分かるように噛み砕いて説明してください。",
  },
  {
    label: "前提知識を整理",
    prompt: "この問題を解くために必要な前提知識を、初学者向けに 3〜5 項目で整理してください。",
  },
  {
    label: "実例で教えて",
    prompt: "この問題のテーマが実務でどう使われているか、有名なシステム例やインシデント例を 1〜2 件挙げて説明してください。",
  },
  {
    label: "覚え方のコツ",
    prompt: "この問題で問われている用語や数値を覚えやすくする語呂合わせ・対比・イメージ法を提案してください。",
  },

];

export type QuickActionId =
  | "term"
  | "analyze-a"
  | "analyze-i"
  | "analyze-u"
  | "analyze-e"
  | "simplify"
  | "detailed"
  | "example"
  | "mnemonic"
  | "prerequisite"
  | "socratic"
  | "why-wrong";

export const QUICK_ACTIONS: Record<
  QuickActionId,
  { label: string; prompt: (q: Question) => string }
> = {
  term: {
    label: "用語解説",
    prompt: () =>
      "この問題に登場する重要用語を3〜5個挙げ、それぞれ2〜3行で解説してください。似た用語があれば違いも示してください。",
  },
  "analyze-a": {
    label: "選択肢アを分析",
    prompt: () =>
      "選択肢アについて、なぜ正解・不正解なのかを理由ごとに分解して説明してください。関連するシラバス項目も示してください。",
  },
  "analyze-i": {
    label: "選択肢イを分析",
    prompt: () =>
      "選択肢イについて、なぜ正解・不正解なのかを理由ごとに分解して説明してください。関連するシラバス項目も示してください。",
  },
  "analyze-u": {
    label: "選択肢ウを分析",
    prompt: () =>
      "選択肢ウについて、なぜ正解・不正解なのかを理由ごとに分解して説明してください。関連するシラバス項目も示してください。",
  },
  "analyze-e": {
    label: "選択肢エを分析",
    prompt: () =>
      "選択肢エについて、なぜ正解・不正解なのかを理由ごとに分解して説明してください。関連するシラバス項目も示してください。",
  },
  simplify: {
    label: "もっと簡単に",
    prompt: () =>
      "この問題と解説を、IT経験が浅い学習者にも伝わるように噛み砕いて再説明してください。専門用語は都度言い換え、身近な比喩を1つ添えてください。",
  },
  detailed: {
    label: "もっと詳しく",
    prompt: () =>
      "この問題の論点をさらに深掘りしてください。関連する仕様・規格・歴史的背景・他の出題パターンも含め、上級者向けの解説をお願いします。",
  },
  example: {
    label: "実例で教えて",
    prompt: () =>
      "この問題のテーマが実務でどう使われるか、具体的なシステム例・運用シーン・有名なインシデント等を1〜2件挙げて説明してください。",
  },
  mnemonic: {
    label: "覚え方",
    prompt: () =>
      "この問題の重要用語・公式・パターンを覚えやすくする語呂合わせ、頭文字、対比、視覚的イメージのいずれかを使った記憶術を提案してください。",
  },
  prerequisite: {
    label: "前提知識を整理",
    prompt: () =>
      "この問題を解くために前提として押さえておくべき知識を3〜5項目、箇条書きで整理してください。",
  },
  socratic: {
    label: "ヒントだけ",
    prompt: () =>
      "答えを直接教えずに、ソクラテス式問答で導いてください。まず核心を1行で示し、私がどこで詰まっているかを問い返す短い質問を1つだけ投げてください。私の応答を待ってから次のヒントに進みます。",
  },
  "why-wrong": {
    label: "なぜ間違えた？分析",
    prompt: () =>
      "ユーザーが選んだ選択肢と正解を比較して、なぜこの誤答に至りやすいのか、次回どう考えれば正解できるかを具体的にアドバイスしてください。",
  },
};
