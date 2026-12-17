import { gzipSync } from "node:zlib";
import { normalizeExact, type Edge } from "../candidates";
import { partitionGroups } from "../build-groups";
import { pairKey } from "../stage-e";
import { comparativeSubjects, conditionTerms, negation, opposites, predicates, repeatDifferences, scopedTargets, spellings, targetAliases, topicDiscriminators } from "./automotive-matching-dictionary";
import type { RepeatDecision } from "./repeats";
import type { PilotQuestion } from "./corpus";
import { extractStatements, type Statement, type StatementDecision, type StatementLabel } from "./statements";
import type { Topic, TopicDecision } from "./topics";

export function normalizeAutomotiveStatement(text: string) {
  const base = normalizeExact(text
    .replace(/^\s*(?:\([1-9]\)|（[０-９]）|[①-⑳])\s*/u, "")
    .replace(/(?<=[0-9]),(?=[0-9]{3}(?:[^0-9]|$))/gu, "")
    .replace(/(?<=\p{Decimal_Number})\s*[,，、]\s*(?=\p{Decimal_Number})/gu, "|"))
    .replace(/[・･,。、「」『』]/gu, "")
    .replace(/[～〜]/gu, "~")
    .replace(/(?<=\d)メートル/gu, "m")
    .replace(/(?<=\d)ミリメートル/gu, "mm")
    .replace(/(?<=\d)パーセント/gu, "%")
    .replace(/(?<=\d)㎜/gu, "mm");
  return spellings.reduce((value, [pattern, replacement]) => value.replace(pattern, replacement), base);
}

function grams(text: string) {
  const chars = [...text];
  const result = new Set<string>();
  for (let i = 0; i < chars.length - 2; i++) result.add(chars.slice(i, i + 3).join(""));
  return result;
}

function escapeRegExp(text: string) {
  return text.replace(/[.*+?^${}()|[\]\\]/gu, "\\$&");
}

const comparisonFamilies = new Map<string, Set<string>>();
for (const family of opposites) {
  const merged = new Set(family.flatMap(word => [...comparisonFamilies.get(word) ?? [], word]));
  for (const word of merged) comparisonFamilies.set(word, merged);
}
const comparison = new RegExp([...comparisonFamilies.keys()].sort((a, b) => b.length - a.length).map(escapeRegExp).join("|"), "gu");
const quantity = /(?<![a-zA-Z])[+-]?(?:\d+(?:\.\d+)?)(?:\/\d+(?:\.\d+)?)?(?:~[+-]?\d+(?:\.\d+)?)?(?:MPa|kPa|hPa|Pa|kgf|kg|km\/h|m\/s|km|t(?![a-z])|μm|mm²|mm|cm³|cm|m³|m²|m(?![a-z])|ml|cc|L|mA|kV|mV|V|A|W|kWh|kW|N[·.]?m|kN|N|Ω|℃|°|度|%|倍|回転|回|台|人|個|枚|極|パルス|秒|分|時間|年|層|段|気筒|サイクル)?/gu;
const unit = /[^\d.+/~\-]+$/u;
const figurePointer = /図(?:中|示(?!熱効率|出力|仕事|平均)|[のに]|[-‐]?[0-9A-Z])|(?:上図|下図|右図|左図)|(?:図|表)に示/u;
const citedPosition = /(?:^|[^a-zA-Z0-9])(?:[A-H](?=[点部端間]|から|へ|を|の|に|と|が|は|および|\))|(?:電圧計|電流計)[A-H])|(?:図)?[①-⑳](?=の|は|が|と|に|を|から)/u;
// In these diagrams the labels name positions chosen by the examiner.
const diagramLabels: readonly (readonly [RegExp, RegExp])[] = [
  [/ラッシュアジャスタ|油圧|空気圧|作動室|エキスパンションバルブ/u, /(?<![A-Z0-9])[A-H]室/u],
  [/分割噴射/u, /(?<![A-Z0-9])[A-D]噴射/u],
  [/ABS|ソレノイドバルブ/u, /ポート[A-H](?![A-Z0-9])/u],
  [/鉛バッテリの形式/u, /^[イロハニ](?:は|が|の)/u],
];
// These stems leave the operating point, model, or designation to the diagram.
const diagramSuppliedConditions: readonly RegExp[] = [
  /トルクコンバータ(?=で|において)/u,
  /図(?:に示す|の)リヤアクスル(?:に関|について)/u,
  /図(?:に示す|の)鉛バッテリの形式/u,
  /図(?:に示す|の)電気用図記号/u,
];
const circuitDiagram = /図.{0,24}(?:回路|特性|波形|グラフ|計器)/u;
const plottedFigure = /(?:線図|グラフ|ダイヤグラム|曲線|波形)/u;
const circuitVariables = /(?:電圧|電流|抵抗|出力|入力|端子)(?:値)?[A-Z](?:[₀-₉\d]|(?![A-Z]))|(?:ZD|電圧計|電流計)を流れる|[A-H]点|[\d.]+(?:V|A|Ω)(?:である|となる|になる|を表示する)$/u;
const technicalSubject = /[ァ-ヴー]{4,}|(?:圧縮機|発電機|抵抗素子|点火装置|緩衝装置|制動装置|過給機|継電器|変速機|噴射装置|後退灯|前照灯|制動灯|尾灯|機械損失|ポンプ損失)/u;
const stems = /(?:に関する|についての?|の場合の|の基準(?:として)?|の説明として|の記述として|として次の|次のうち|次の記述|[（(][イロハニ][）)])/u;

type Extraction = ReturnType<typeof extractStatements> & { questionId: string };

function independentText(text: string, exact: string) {
  return /[\p{Script=Han}\p{Script=Hiragana}]/u.test(exact) &&
    /(?:である|する|される|なる|できる|ない|こと|とき|場合|(?:が|は|を|に|より).+[。．.]|[いくするたむぶうめて][。．.])$/u.test(text);
}

function answerSlots(q: PilotQuestion, text: string) {
  return /(?:空欄|当てはまる|あてはまる|組み合わせ|組合せ)/u.test(q.prompt) &&
    /[（(][イロハニホ][）)]/u.test(q.prompt) && /[（(][イロハニホ][）)]|[／/]/u.test(text);
}

function promptScope(q: PilotQuestion) {
  const prompt = q.prompt.split(/\n|(?:。(?=[（(][イロハニ][）)]))/u)[0];
  const head = targetAliases.reduce((value, [pattern, replacement]) => value.replace(pattern, replacement),
    normalizeAutomotiveStatement(prompt)
      .replace(/^(?:(?:道路運送車両の)?保安基準(?:の細目を定める告示)?|道路運送車両法|道路運送車両法施行規則|自動車点検基準|道路交通法|および)+に照らし/u, ""));
  const target = scopedTargets.map(pattern => pattern.exec(head)?.groups?.target).find(Boolean);
  const tyreSize = /「([\d.]+(?:\/\d+)?[A-Z]\d+[\dA-Z]+)」.*タイヤ/u.exec(prompt.replace(/\s/gu, ""))?.[1];
  const stem = head.split(stems)[0].replace(/^(?:自動車の|乗用車の)?(?:次の|次に示す)/u, "");
  const whole = normalizeAutomotiveStatement(q.prompt);
  const hvacTest = /ゲージマニホールド/u.test(head) && /エンジン/u.test(whole) && /(?:全てのドア|全ドア)を開/u.test(whole);
  const qualifiers = q.conditions.concat(q.prompt.split("。").slice(1).filter(part =>
    /^(?:ただし|なお).{4}/u.test(part.trim()))).map(normalizeAutomotiveStatement);
  const fault = /B端子(?:回路)?.{0,12}(?:断線|外れ|開放)/u.test(whole) ? "B端子断線" : "";
  return {
    head,
    stem: hvacTest ? "ドア全開・エンジン作動時のゲージマニホールド点検" : stem,
    target: tyreSize ? "タイヤ呼び " + tyreSize : target ?? "",
    figure: q.figureRequired || q.figures.length > 0 || figurePointer.test(head),
    conditions: hvacTest ? "ドア全開・エンジン作動" : qualifiers.join("|"),
    fault,
  };
}

function features(q: PilotQuestion, scope: ReturnType<typeof promptScope>, key: string, raw: string, statement?: Statement) {
  const bare = normalizeAutomotiveStatement(statement?.text ?? raw).replace(/[.．]$/u, "");
  const firstClause = bare.split(/(?:において|について|として|では|は|には)/u)[0];
  let text = bare;
  let comparative = false;
  for (const rule of comparativeSubjects) {
    const subject = rule.subject.exec(scope.head)?.groups?.type;
    const option = rule.option.exec(bare)?.groups;
    if (!subject || !option || subject === option.other) continue;
    const larger = (option.direction === "大きい") === (subject === rule.reference);
    text = rule.reference + "は" + rule.alternative + "より" + option.property + "が" + (larger ? "大きい" : "小さい");
    comparative = true;
    break;
  }
  if (/分配型インジェクションポンプ/u.test(scope.stem) &&
      /4サイクル直列4(?:シリンダ|気筒)エンジン/u.test(scope.stem) &&
      /^\d+本のプランジャで各シリンダに燃料を供給/u.test(bare)) {
    text = "4サイクル直列4シリンダエンジンでは" + bare;
  }
  if (scope.target && !firstClause.includes(scope.target)) {
    if (/灯$/u.test(scope.target) && /^(?:その)?(?:照射光線|(?:昼|夜)間に|灯光の色|灯器が|その照明部|照明部|数は)/u.test(bare)) {
      const genitive = /^(?:照射光線|灯光の色|数は)/u.test(bare);
      text = scope.target + (genitive ? "の" : "は") + bare;
    }
    if (/^(?:顔料|樹脂|溶剤)$/u.test(scope.target)) text = scope.target + "は" + bare;
  }
  const numerical = [...text.matchAll(quantity)].map(match => match[0]);
  const units = numerical.map(value => unit.exec(value)?.[0] ?? "");
  const comparisons = text.match(comparison) ?? [];
  const negatives = text.match(negation) ?? [];
  const technical = technicalSubject.test(firstClause) && firstClause.length < 65 ? firstClause : "";
  const fingerprint = predicates.find(({ target, assertion }) => target.test(scope.head) && assertion.test(text));
  const conditionSlots = conditionTerms.map(pattern => [...text.matchAll(pattern)].map(match => match[0]));
  const conditionShape = conditionTerms.reduce((value, pattern, index) => value.replace(pattern, `<条件${index}>`), text);
  return {
    id: JSON.stringify([q.id, key]), q, statement, raw, key, scope, text, bare, technical, comparative, conditionSlots, conditionShape,
    grams: grams(text), numericShape: text.replace(quantity, value => "<" + (unit.exec(value)?.[0] ?? "") + ">"),
    comparisonShape: text.replace(comparison, word => "<" + [...comparisonFamilies.get(word)!].sort()[0] + ">"),
    numerical, units, comparisons, negatives, fingerprint,
    numbersKey: JSON.stringify(numerical), unitsKey: JSON.stringify(units),
    comparisonsKey: JSON.stringify(comparisons), negationKey: JSON.stringify(negatives),
  };
}

type Feature = ReturnType<typeof features>;

function figureBound(item: Feature) {
  if (figurePointer.test(item.bare)) return true;
  if (!item.scope.figure) return false;
  return citedPosition.test(item.bare) || /矢印/u.test(item.bare) ||
    diagramLabels.some(([prompt, option]) => prompt.test(item.scope.head) && option.test(item.bare)) ||
    diagramSuppliedConditions.some(prompt => prompt.test(item.scope.head)) ||
    (plottedFigure.test(item.scope.head) &&
      (item.units.some(Boolean) || /(?:交点|傾き|軸の|曲線|波形)/u.test(item.bare))) ||
    (circuitDiagram.test(item.scope.head) &&
      (circuitVariables.test(item.bare) || citedPosition.test(item.scope.head)));
}

function contextLabel(statement: Statement | undefined) {
  return Array.isArray(statement?.context) ? statement.context.join("|") : statement?.context;
}

function assessScope(a: Feature, b: Feature) {
  if (a.q.subject !== b.q.subject) return "科目が異なる";
  if (figureBound(a) || figureBound(b)) {
    return "参照する図・端子・波形に依存する";
  }
  if (a.scope.conditions !== b.scope.conditions || a.scope.fault !== b.scope.fault) return "設問の適用条件が異なる";
  if (a.conditionSlots.some((left, i) => {
    const right = b.conditionSlots[i];
    return left.length && right.length && left.join("|") !== right.join("|") &&
      (a.conditionShape === b.conditionShape || i === 0 || (i !== 1 && left.length === 1 && right.length === 1));
  })) return "肢の適用条件が異なる";
  if (a.scope.target && b.scope.target && a.scope.target !== b.scope.target &&
      (!a.technical || !b.technical || a.technical !== b.technical || a.text === b.text)) return "設問が指定する対象が異なる";
  const left = contextLabel(a.statement);
  const right = contextLabel(b.statement);
  // The earlier review sometimes recorded a broad subject on just one
  // occurrence. It is usable alongside the subject stated in the question.
  if ((a.text === b.text && a.text !== a.bare || a.text === b.text && b.text !== b.bare) &&
      a.fingerprint?.name.startsWith("分配型ポンプ") && b.fingerprint?.name === a.fingerprint.name) return "設問の機関構成を肢に補完";
  if (a.comparative && b.comparative) return "比較対象の順序と大小をそろえて照合";
  if (a.scope.stem === b.scope.stem || (a.scope.target && a.scope.target === b.scope.target) ||
      (a.fingerprint?.name && a.fingerprint.name === b.fingerprint?.name)) return "対象一致";
  if (left && right && left === right) return "対象一致";
  if (a.text === b.text && !/(?:場合|とき)に(?:発生|生じ)/u.test(a.text) &&
      (/^(?:一般に)?[\p{Script=Han}\p{Script=Katakana}A-Z0-9][^はが]{1,40}(?:は|が|では)(?!異な|少な|多い)/u.test(a.text) ||
      /^(?:一般に)?(?:各|全)[^はが]{1,24}の[^はが]{1,24}(?:は|が)/u.test(a.text))) return "文内の主体・主張が一致";
  const [shorter, longer] = [a.scope.stem, b.scope.stem].sort((x, y) => x.length - y.length);
  if (shorter.length >= 4 && longer.includes(shorter) &&
      !(a.scope.figure !== b.scope.figure && (contextLabel(a.statement) === null || contextLabel(b.statement) === null)) &&
      !/ただし|の場合|に限る|以外|高速|低速|小型|大型|二輪|四輪|[\d]/u.test(longer.replace(shorter, ""))) {
    return "一方の設問が具体化した対象を含む";
  }
  if (a.technical && a.technical === b.technical && left !== null && right !== null) return "文内の対象一致";
  return "設問から補う対象が不一致または未確定";
}

function overlap(a: Set<string>, b: Set<string>) {
  if (a.size > b.size) return overlap(b, a);
  let size = 0;
  for (const gram of a) if (b.has(gram)) size++;
  return size;
}

function similarity(a: Feature, b: Feature, shared: number) {
  return shared / (a.grams.size + b.grams.size - shared || 1);
}

function differences(a: Feature, b: Feature) {
  const diff = (x: string[], y: string[]) => x.length === y.length && x.every((value, i) => value === y[i]) ? undefined : [x, y];
  return { numbers: diff(a.numerical, b.numerical), units: diff(a.units, b.units),
    negation: diff(a.negatives, b.negatives), comparison: diff(a.comparisons, b.comparisons) };
}

export function splitAutomotiveTopics(
  questions: PilotQuestion[], dictionary: Topic[], assignments: TopicDecision[],
) {
  const index = new Map(questions.map(q => [q.id, q]));
  const byTopic = new Map(dictionary.map(t => [t.topicId, t]));
  const changes: { questionId: string; before: string; after: string }[] = [];
  for (const assignment of assignments) {
    const q = index.get(assignment.questionId)!;
    const topic = assignment.topicId && byTopic.get(assignment.topicId);
    if (!topic || q.answers.length !== 1) continue;
    const answer = normalizeAutomotiveStatement(q.choices[q.answers[0]] ?? "");
    const spec = topicDiscriminators.find(rule => rule.assertion.test(answer) && rule.previous.test(normalizeAutomotiveStatement(topic.name)));
    if (!spec) continue;
    let revised = dictionary.find(t => normalizeAutomotiveStatement(t.name).includes("リベット径") ||
      normalizeAutomotiveStatement(t.name).includes("リベットの太さ"));
    if (!revised) {
      revised = { topicId: "body-rivet-diameter", name: spec.name, rule: spec.rule, includes: [spec.name],
        excludes: ["高張力鋼板の加熱温度"], anchors: [q.id], revision: "fix3" };
      dictionary.push(revised);
    }
    changes.push({ questionId: q.id, before: topic.topicId, after: revised.topicId });
    Object.assign(assignment, { topicId: revised.topicId, reason: spec.rule });
  }
  for (const topic of dictionary) {
    const changed = new Set(changes.filter(change => change.before === topic.topicId).map(change => change.questionId));
    if (!changed.size) continue;
    topic.anchors = topic.anchors.filter(id => !changed.has(id));
    if (!topic.anchors.length) {
      const anchor = assignments.find(row => row.topicId === topic.topicId);
      if (!anchor) throw new Error(`論点の根拠となる問題がない ${topic.topicId}`);
      topic.anchors.push(anchor.questionId);
    }
    topic.revision = "fix3";
  }
  return changes;
}

type Check = { id: string; label: StatementLabel; reason: string; priority: number };
function decision(label: StatementLabel, reason: string, priority: number) {
  return { label, reason, priority };
}

function classify(a: Feature, b: Feature, scope: string, prior?: StatementDecision, aligned = false, trueNumberVariant = false) {
  const x = a.statement;
  const y = b.statement;
  if (!x || !y) return decision("different", "片方または両方が肢集計の対象外", 0);
  if (incompatibleScope(scope)) {
    return decision("different", scope, 0);
  }
  const sameTruth = x.truth !== null && x.truth === y.truth;
  const oppositeTruth = x.truth !== null && y.truth !== null && x.truth !== y.truth;
  const sharedTarget = scope !== "設問から補う対象が不一致または未確定" || aligned;
  const exact = a.text === b.text;
  const knownPredicate = a.fingerprint && a.fingerprint.name === b.fingerprint?.name;
  const claims = a.fingerprint?.exclusiveClaims;
  if (claims && claims === b.fingerprint?.exclusiveClaims && !knownPredicate) {
    return decision("different", claims + "について主張の範囲が異なる", 0);
  }
  if (exact && oppositeTruth) return decision("different", "一致する文の正誤が異なるため条件を共有できない", 0);
  if (exact && sharedTarget) {
    return decision("same_statement", "正規化全文・条件が一致し正誤に矛盾がない", 110);
  }
  const fullyScopedQuantity = a.scope.stem !== "" && a.scope.stem === b.scope.stem && a.numericShape === b.numericShape;
  if (sharedTarget && oppositeTruth && !exact && a.comparisonShape === b.comparisonShape && a.numbersKey === b.numbersKey) {
    return decision("flip", "対象と数値が一致し、比較・肯否だけが変わる", 105);
  }
  if (sharedTarget && knownPredicate && (!a.fingerprint?.scopedVariants || a.scope.stem === b.scope.stem ||
      (a.text === b.text && a.fingerprint.name.startsWith("分配型ポンプ")))) {
    const valuePattern = a.fingerprint?.sameValue;
    const value = valuePattern?.exec(a.text)?.[0];
    const sameValue = value && value === valuePattern?.exec(b.text)?.[0];
    if (sameTruth && (a.fingerprint?.equivalence || sameValue)) {
      return decision("same_statement", a.fingerprint!.name, 99);
    }
    if (sameTruth && a.fingerprint?.sameJudgment) return decision("same_judgment", a.fingerprint.name, 96);
    if (sameTruth && prior?.label === "same_statement") return decision("same_statement", a.fingerprint!.name, 99);
    if (oppositeTruth) return decision("flip", a.fingerprint!.name, 99);
    if (sameTruth && x.truth === 0 && a.fingerprint?.scopedVariants && a.scope.stem === b.scope.stem) {
      return decision("same_judgment", a.fingerprint.name, 96);
    }
  }
  if (sharedTarget && oppositeTruth && !exact && (a.text.length >= 12 && b.text.length >= 12 || fullyScopedQuantity)) {
    const sameUnits = a.units.join() === b.units.join();
    if (a.numericShape === b.numericShape && sameUnits && a.units.length &&
        a.units.some(Boolean) && !a.units.some(value => ["サイクル", "気筒", "段", "極"].includes(value)) &&
        (a.numerical.filter((value, index) => value !== b.numerical[index]).length === 1 ||
          a.units.every(value => value === "個"))) {
      return decision("flip", "対象と単位が一致し、数量だけが変わる", 85);
    }
  }
  if (trueNumberVariant && sharedTarget && sameTruth && x.truth === 0 && a.text !== b.text) {
    return decision("same_judgment", "正しい数値版があり、誤記述は同じ数量の条件を問う", 84);
  }
  if (aligned && !oppositeTruth) return decision("same_statement", "厳しい再出題の全肢と正答・正誤を照合", 94);
  if (prior?.label === "same_statement" && (sameTruth || x.truth === null || y.truth === null)) {
    return decision("same_statement", prior.reason, 75);
  }
  if (prior?.label === "same_judgment" && sameTruth) return decision("same_judgment", prior.reason, 70);
  if (prior?.label === "flip" && oppositeTruth) return decision("flip", prior.reason, 70);
  return decision("different", prior?.label === "different" ? prior.reason : sharedTarget
    ? "同一命題または同じ条件での正誤反転を確認できない" : scope, 0);
}

function incompatibleScope(scope: string) {
  return ["科目が異なる", "参照する図・端子・波形に依存する", "設問の適用条件が異なる", "肢の適用条件が異なる",
    "設問が指定する対象が異なる"].includes(scope);
}

function align(left: Feature[], right: Feature[], prior: ReadonlyMap<string, StatementDecision>) {
  if (left.length > 8 || right.length > 8) throw new Error("再出題の原記述数が対応付けの上限を超えています");
  // Maximize total evidence for a one-to-one assignment. Leaving an option
  // unmatched is valid when the option is visual or extraction is asymmetric.
  const weights = left.map(a => right.map(b => {
    const scope = assessScope(a, b);
    if (incompatibleScope(scope) ||
        (!a.statement !== !b.statement) ||
        (a.statement?.truth != null && b.statement?.truth != null && a.statement.truth !== b.statement.truth)) return 0;
    if (a.text && a.text === b.text) return 10_000;
    const known = prior.get(pairKey(a.id, b.id));
    if (known?.label === "same_statement") return 6_000;
    if (a.fingerprint && a.fingerprint.name === b.fingerprint?.name) {
      const pattern = a.fingerprint.sameValue;
      const value = pattern?.exec(a.text)?.[0];
      if (a.fingerprint.equivalence || value && value === pattern?.exec(b.text)?.[0]) return 5_000;
    }
    if (known?.label === "different" && !known.reason.startsWith("比較対象・命題・条件")) return 0;
    const shared = overlap(a.grams, b.grams);
    const score = similarity(a, b, shared);
    const containment = shared / (Math.min(a.grams.size, b.grams.size) || 1);
    const oppositeOnly = a.comparisonShape === b.comparisonShape;
    const numericOnly = a.numericShape === b.numericShape;
    const distinct = [...a.grams].filter(g => b.grams.has(g) && /[ァ-ヴA-Z一-龯]{2}/u.test(g)).length;
    // A high containment score rescues a documented repeat whose longer
    // version includes explanatory wording. A changed numeric/negative slot
    // is reported separately, even when the options can be put in correspondence.
    return !oppositeOnly && !numericOnly && (score >= 0.33 || score >= 0.16 && containment >= 0.29 && distinct >= 3)
      ? Math.round((score + containment / 2) * 1_000) : 0;
  }));
  function best(i: number, used: number): { score: number; pairs: [Feature, Feature][] } {
    if (i === left.length) return { score: 0, pairs: [] };
    let result = best(i + 1, used);
    for (const [j, weight] of weights[i].entries()) {
      if (!weight || (used & (1 << j))) continue;
      const next = best(i + 1, used | (1 << j));
      if (next.score + weight > result.score) result = { score: next.score + weight, pairs: [[left[i], right[j]], ...next.pairs] };
    }
    return result;
  }
  return best(0, 0).pairs;
}

function lookup(groups: string[][]) {
  return new Map(groups.flatMap((group, index) => group.map(id => [id, index] as const)));
}

export function automotiveStatementMatching(questions: PilotQuestion[], extracts: Extraction[],
  topics: ReadonlyMap<string, string>, reviewed: readonly StatementDecision[], repeatPairs: readonly Edge[]) {
  const byQuestion = new Map<string, Feature[]>();
  const extractionByQuestion = new Map(extracts.map(extract => [extract.questionId, extract]));
  for (const q of questions) {
    const extract = extractionByQuestion.get(q.id)!;
    const recoverable = new Set(extract.excluded.filter(row => row.reason === "原記述として独立しない形式").map(row => row.key));
    if (recoverable.size) {
      const recovered = extractStatements(q, independentText).statements.filter(row => recoverable.has(row.key));
      const keys = new Set(recovered.map(row => row.key));
      extract.statements.push(...recovered);
      extract.excluded = extract.excluded.filter(row => !keys.has(row.key));
    }
    const scope = promptScope(q);
    const found = extract.statements.map(s => features(q, scope, s.key, s.raw, s));
    for (const item of found) {
      const reason = !extract.combination && answerSlots(q, item.raw) ? "空欄の回答語句であり独立した原記述がない" :
        figureBound(item) ? "参照図・端子・波形の情報がないと正誤が確定しない" : "";
      if (reason) {
        extract.excluded.push({ key: item.key, reason });
        item.statement = undefined;
      }
    }
    extract.statements = found.flatMap(item => item.statement ?? []);
    if (!extract.combination) extract.statements.sort((a, b) => Object.keys(q.choices).indexOf(a.key) - Object.keys(q.choices).indexOf(b.key));
    if (!extract.combination) {
      const existing = new Map(found.map(item => [item.key, item]));
      byQuestion.set(q.id, Object.entries(q.choices).map(([key, raw]) => existing.get(key) ?? features(q, scope, key, raw)));
    } else {
      const combinationAnswers = Object.entries(q.choices).map(([key, raw]) => features(q, scope, "回答:" + key, raw));
      byQuestion.set(q.id, [...found, ...combinationAnswers]);
    }
  }
  const list = [...byQuestion.values()].flat();
  const quantityKey = (item: Feature) => JSON.stringify([item.scope.stem, item.scope.conditions, item.numericShape]);
  const trueNumbers = new Set(list.filter(item => item.statement?.truth === 1 && item.units.some(Boolean))
    .map(quantityKey));
  const known = new Map(reviewed.map(d => [pairKey(d.a, d.b), d]));
  const aligned = new Set<string>();
  const repeatCorrections: RepeatDecision[] = [];
  const alignments = repeatPairs.map(([a, b]) => {
    const left = byQuestion.get(a)!;
    const right = byQuestion.get(b)!;
    const pairs = align(left, right, known);
    const leftKeys = new Set(pairs.map(([x]) => x.id));
    const rightKeys = new Set(pairs.map(([, y]) => y.id));
    const unpairedLeft = left.filter(x => x.statement && !leftKeys.has(x.id));
    const unpairedRight = right.filter(y => y.statement && !rightKeys.has(y.id));
    const comparable: [Feature, Feature][] = [...pairs];
    if (unpairedLeft.length === 1 && unpairedRight.length === 1) comparable.push([unpairedLeft[0], unpairedRight[0]]);
    let difference = "";
    for (const [x, y] of comparable) {
      if (!x.statement || !y.statement || x.text === y.text) continue;
      const rule = repeatDifferences.find(({ assertion }) => {
        const v = assertion.exec(x.text)?.[1];
        const w = assertion.exec(y.text)?.[1];
        return v && w && v !== w;
      });
      if (rule) difference = rule.name + "が異なる";
      else if (assessScope(x, y) === "肢の適用条件が異なる") difference = "対応する肢の適用条件が異なる";
      else if (x.scope.stem === y.scope.stem && x.numericShape === y.numericShape &&
          x.numerical.length && x.numbersKey !== y.numbersKey) difference = "対応する肢の数値が異なる";
    }
    if (difference) {
      repeatCorrections.push({ a, b, label: "topic", reason: difference });
    } else {
      for (const [x, y] of pairs) if (x.statement && y.statement) aligned.add(pairKey(x.id, y.id));
    }
    return { a, b, difference, options: pairs.map(([x, y]) => [x.id, y.id] as const),
      unmatched: [...unpairedLeft, ...unpairedRight].map(x => x.id) };
  });

  const postings = new Map<string, number[]>();
  const sharedCounts = new Uint16Array(list.length);
  const decisions = [];
  const positiveEdges: (Check & { a: string; b: string })[] = [];
  let examined = 0;
  let crossYearExamined = 0;
  let eligibleExamined = 0;
  // In feature order (outer i, then j < i), keep a three-byte record for
  // every different-year pair. This also retains zero/low-similarity pairs
  // that would make the readable candidate JSON unnecessarily large.
  const yearCounts = new Map<number, number>();
  for (const item of list) yearCounts.set(item.q.sitting.year, (yearCounts.get(item.q.sitting.year) ?? 0) + 1);
  const crossYearPairs = [...yearCounts.values()].reduce((sum, n) => sum + n * (list.length - n), 0) / 2;
  const pairMetrics = Buffer.alloc(crossYearPairs * 3);
  let candidateCount = 0;
  for (const [i, a] of list.entries()) {
    sharedCounts.fill(0);
    for (const g of a.grams) {
      const row = postings.get(g) ?? [];
      for (const j of row) sharedCounts[j]++;
      row.push(i);
      postings.set(g, row);
    }
    for (let j = 0; j < i; j++) {
      const b = list[j];
      const key = pairKey(a.id, b.id);
      const legacy = known.get(key);
      const mapped = aligned.has(key);
      const crossSitting = a.q.sitting.id !== b.q.sitting.id;
      if (crossSitting) {
        examined++;
        if (a.statement && b.statement) eligibleExamined++;
      }
      const score = similarity(a, b, sharedCounts[j]);
      const differentYear = a.q.sitting.year !== b.q.sitting.year;
      if (differentYear) {
        const offset = crossYearExamined++ * 3;
        pairMetrics.writeUInt16LE(Math.round(score * 10000), offset);
        pairMetrics[offset + 2] = Number(a.numbersKey !== b.numbersKey) |
          (Number(a.unitsKey !== b.unitsKey) << 1) | (Number(a.negationKey !== b.negationKey) << 2) |
          (Number(a.comparisonsKey !== b.comparisonsKey) << 3);
      }
      const sameTopic = topics.has(a.q.id) && topics.get(a.q.id) === topics.get(b.q.id);
      const sameStem = a.scope.stem !== "" && a.scope.stem === b.scope.stem;
      const oppositeOnly = a.text !== b.text && a.comparisonShape === b.comparisonShape;
      const predicate = Boolean(a.fingerprint && a.fingerprint.name === b.fingerprint?.name);
      const sameText = a.text !== "" && a.text === b.text;
      const candidate = crossSitting && (sameText || score >= 0.40 || oppositeOnly || predicate ||
        (score >= 0.22 && (sameTopic || sameStem || a.numericShape === b.numericShape || a.technical && a.technical === b.technical)));
      const comparableQuantity = a.numericShape === b.numericShape && a.scope.stem !== "" && sameStem &&
        a.scope.conditions === b.scope.conditions && a.units.some(Boolean) && b.units.some(Boolean);
      const within = !crossSitting && a.statement && b.statement && (sameText || oppositeOnly || predicate || comparableQuantity);
      if (!candidate && !legacy && !mapped && !within) continue;
      const scope = assessScope(a, b);
      const trueNumberVariant = comparableQuantity && trueNumbers.has(quantityKey(a));
      const judgment = classify(a, b, scope, legacy, mapped, trueNumberVariant);
      const reason = candidate ? sameText ? "正規化全文一致" : oppositeOnly ? "反対語のみ異なる" :
        predicate ? "同じ具体的判断" : score >= 0.40 ? "文字3-gram ≥ 0.40" : "対象・論点・数量または部品による救済" :
        mapped ? "厳しい再出題の対応肢" : legacy ? "既存判定" : "同一実施回の重複・反転";
      if (candidate || crossSitting && (legacy || mapped)) candidateCount++;
      decisions.push({ a: b.id, b: a.id, label: judgment.label, reason: judgment.reason,
        similarity: Math.round(score * 10000) / 10000,
        status: legacy && judgment.reason === legacy.reason ? "reviewed" as const : "automatic" as const,
        matchedBy: reason, scope, figures: [b.scope.figure, a.scope.figure],
        differences: differences(b, a), priorLabel: legacy?.label, priority: judgment.priority,
        crossYear: differentYear });
      if (judgment.label !== "different") positiveEdges.push({ ...judgment, id: key, a: b.id, b: a.id });
    }
  }
  const edges = positiveEdges.sort((a, b) => b.priority - a.priority || a.id.localeCompare(b.id));
  const ids = list.filter(item => item.statement).map(item => item.id);
  const identical = partitionGroups(ids, edges.filter(e => e.label === "same_statement").map(e => [e.a, e.b]), true);
  const exact = lookup(identical);
  const variantEdges = edges.filter(e => e.label !== "same_statement" || exact.get(e.a) === exact.get(e.b));
  const positiveKeys = new Set(variantEdges.map(e => e.id));
  const completeVariantEdges = variantEdges.flatMap(({ a, b }) => {
    const i = exact.get(a)!;
    const j = exact.get(b)!;
    return i !== j && identical[i].every(x => identical[j].every(y => positiveKeys.has(pairKey(x, y))))
      ? [[String(i), String(j)] as Edge] : [];
  });
  const statementVariants = (completeVariantEdges.length
    ? partitionGroups(identical.map((_, i) => String(i)), completeVariantEdges, true)
    : identical.map((_, i) => [String(i)])).map(group => group.flatMap(i => identical[Number(i)]).sort());
  const variant = lookup(statementVariants);
  for (const row of decisions) {
    if (row.label === "different") continue;
    if (variant.get(row.a) !== variant.get(row.b) || (row.label === "same_statement" && exact.get(row.a) !== exact.get(row.b))) {
      Object.assign(row, { proposedLabel: row.label, label: "different", reason: "群の全組で記述または判断を共有できない" });
    }
  }
  return {
    identical, variants: statementVariants, decisions, candidates: [], excluded: [], repeatCorrections,
    alignment: alignments.map(({ options, ...row }) => ({ ...row, options: options.map(([a, b]) => ({
      a, b, counted: exact.has(a) && exact.has(b),
      same: exact.has(a) && exact.get(a) === exact.get(b),
    })) })),
    counts: { examined, crossYearExamined, eligibleExamined, candidateCount },
    pairMetrics: gzipSync(pairMetrics),
    features: list.map(({ id, q, text, scope, numerical, units, negatives, comparisons }) =>
      ({ id, year: q.sitting.year, text, target: scope.target || scope.stem, figure: scope.figure,
        conditions: scope.conditions, numerical, units, negatives, comparisons })),
  };
}
