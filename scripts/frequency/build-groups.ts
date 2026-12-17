import { mkdir, readFile, readdir, rename, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { revisedLegacyExams } from "./revised-exams";
import { batchDigest, frequencyCommand, type BatchIndex, type Edge, type JudgePair, type JudgeQuestion, type Label } from "./candidates";
import {
  frequencyQuestions, loadPublicCorpus, recentWindow, type FrequencyExam, type FrequencyQuestion,
} from "./corpus";
import { existingReviewPairs, loadReviewLabels, outsideReviewPairs, pairKey, type JudgedPair } from "./stage-e";

export function partitionGroups(
  ids: readonly string[], edges: readonly Edge[], requireAllPairs: boolean, different: readonly Edge[] = [],
) {
  const groups = new Map(ids.map(id => [id, [id]]));
  const matching = new Set(edges.map(edge => pairKey(...edge)));
  const rejected = new Set(different.map(edge => pairKey(...edge)));
  // Process the supplied edges in priority order. For repeats, merge only
  // cliques: if any cross-group edge is missing, keep the groups split.
  for (const [a, b] of edges) {
    const left = groups.get(a)!;
    const right = groups.get(b)!;
    if (left === right) continue;
    if (requireAllPairs && !left.every(x => right.every(y => matching.has(pairKey(x, y))))) continue;
    if (rejected.size && left.some(x => right.some(y => rejected.has(pairKey(x, y))))) continue;
    const merged = [...left, ...right];
    for (const id of merged) groups.set(id, merged);
  }
  return [...new Set(groups.values())].map(group => group.sort());
}

function readJsonLines(contents: string): unknown[] {
  return contents.trim().split(/\r?\n/u).filter(line => line.trim()).map(line => JSON.parse(line));
}

export function validatedLabels(contents: string, pairs: readonly JudgePair[], file: string) {
  const expected = new Set(pairs.map(([id]) => id));
  const labels = new Map<number, Label>();
  for (const row of readJsonLines(contents)) {
    if (!Array.isArray(row) || row.length !== 2) throw new Error(`[ID, ラベル] の形式ではありません: ${file}`);
    const [id, label] = row;
    if (!Number.isSafeInteger(id) || !expected.has(id) || labels.has(id)) {
      throw new Error(`ペアIDが不正または重複: ${file} #${id}`);
    }
    if (label !== "same" && label !== "topic" && label !== "different") {
      throw new Error(`未定義のラベル: ${file} #${id}`);
    }
    labels.set(id, label);
  }
  const missing = [...expected].filter(id => !labels.has(id));
  if (missing.length) throw new Error(`ペアIDが欠落: ${file} #${missing.join(",")}`);
  if ([...labels.keys()].some((id, i) => id !== pairs[i][0])) {
    throw new Error(`ラベルが入力順に並んでいません: ${file}`);
  }
  return labels;
}

export async function loadEdges(dir: string, rows: readonly FrequencyQuestion[]) {
  const byId = new Map(rows.map(row => [row.question.id, row]));
  const { from } = recentWindow(rows);
  const seen = new Set<string>();
  function addEdge(a: unknown, b: unknown): Edge {
    const left = typeof a === "string" ? byId.get(a) : undefined;
    const right = typeof b === "string" ? byId.get(b) : undefined;
    if (!left || !right || left.question.session !== right.question.session ||
        left.sitting.id === right.sitting.id || Math.max(left.sitting.year, right.sitting.year) < from) {
      throw new Error(`対象外のペア: ${a}, ${b}`);
    }
    const edge: Edge = [left.question.id, right.question.id];
    const key = pairKey(...edge);
    if (seen.has(key)) throw new Error(`重複ペア: ${key}`);
    seen.add(key);
    return edge;
  }

  const auto = readJsonLines(await readFile(join(dir, "auto.jsonl"), "utf8")).map(row => {
    if (!Array.isArray(row) || row.length !== 2) throw new Error("自動判定ファイルの形式が不正です。");
    return addEdge(row[0], row[1]);
  });
  const dropped = Number((await readFile(join(dir, "dropped-count"), "utf8")).trim());
  if (!Number.isSafeInteger(dropped) || dropped < 0) throw new Error("破棄件数が不正です。");
  const index = JSON.parse(await readFile(join(dir, "id-map.json"), "utf8")) as Record<string, BatchIndex>;
  const names = Object.keys(index).sort();
  const files = (await readdir(join(dir, "labels"))).filter(file => file.endsWith(".jsonl")).sort();
  if (JSON.stringify(files) !== JSON.stringify(names.map(name => name + ".jsonl"))) {
    throw new Error(`ラベルファイルの過不足: ${dir}`);
  }

  const same: Edge[] = [];
  const topic: Edge[] = [];
  const different: Edge[] = [];
  const counts = { same: 0, topic: 0, different: 0 };
  const judged: JudgedPair[] = [];
  for (const name of names) {
    const contents = await readFile(join(dir, "judge-batches", name + ".json"), "utf8");
    const { digest, questions } = index[name];
    if (batchDigest(contents) !== digest) throw new Error(`ID対応表とバッチが一致しません: ${name}`);
    const [questionsInBatch, pairs] = JSON.parse(contents) as [JudgeQuestion[], JudgePair[]];
    if (!pairs.length || pairs.length > 32 || pairs.some(([id], i) => id !== i + 1)) {
      throw new Error(`バッチのペアIDまたは件数が不正です: ${name}`);
    }
    const file = join(dir, "labels", name + ".jsonl");
    const labels = validatedLabels(await readFile(file, "utf8"), pairs, file);
    for (const [id, a, b] of pairs) {
      const edge = addEdge(questions[a - 1], questions[b - 1]);
      const label = labels.get(id)!;
      judged.push({ edge, label, figure: Boolean(questionsInBatch[a - 1][1] || questionsInBatch[b - 1][1]) });
      counts[label]++;
      if (label === "same") same.push(edge);
      if (label === "topic") topic.push(edge);
      if (label === "different") different.push(edge);
    }
  }
  return { auto, same, topic, different, judged, dropped, counts, batches: names.length };
}

export function makeFrequencyData(
  rows: readonly FrequencyQuestion[], repeatEdges: readonly Edge[], topicEdges: readonly Edge[],
  different: readonly Edge[] = [],
) {
  const { from, to, d5 } = recentWindow(rows);
  const dAll = new Set(rows.map(({ sitting }) => sitting.year)).size;
  const byId = new Map(rows.map(q => [q.question.id, q]));
  const ids = [...byId.keys()].sort();
  if (ids.length !== rows.length) throw new Error("問題IDが重複しています。");
  const sittings = [...new Map(rows.map(({ sitting }) => [sitting.id, sitting])).values()]
    .sort((a, b) => a.year - b.year || a.id.localeCompare(b.id));
  const sitIndex = new Map(sittings.map((s, i) => [s.id, i]));

  function describe(groups: string[][]) {
    const membership = new Map<string, number>();
    const list = groups.map((members, index) => {
      for (const id of members) membership.set(id, index);
      const rounds = [...new Set(members.map(id => sitIndex.get(byId.get(id)!.sitting.id)!))].sort((a, b) => a - b);
      return { rounds, n5: rounds.filter(i => sittings[i].year >= from).length, last: sittings[rounds.at(-1)!].year };
    });
    return { membership, list };
  }

  const repeats = partitionGroups(ids, repeatEdges, true);
  const topics = partitionGroups(ids, topicEdges, false, different).filter(members => members.length > 1);
  const repeat = describe(repeats);
  const topic = describe(topics);
  const q = Object.fromEntries(ids.map(id => {
    const g = repeat.membership.get(id)!;
    const { rounds, n5, last } = repeat.list[g];
    const tg = topic.membership.get(id) ?? null;
    return [id, { g, n5, d5, nAll: rounds.length, last, tg, tn5: tg === null ? 0 : topic.list[tg].n5 }];
  }));

  // g / tg index the respective group tables. Their entries index the shared
  // sitting table. A null tg means there is no adjudicated topic edge.
  const data = {
    y: to, d5, dAll, s: sittings.map(s => [s.year, s.label] as const),
    g: repeat.list.map(group => group.rounds), tg: topic.list.map(group => group.rounds), q,
  };
  return { data, repeats };
}

async function build(exam: FrequencyExam, scratch: string, rows: FrequencyQuestion[], stageE: boolean) {
  const dir = join(scratch, exam);
  const baseline = await loadEdges(dir, rows);
  const reviews = stageE ? existingReviewPairs(baseline.judged) : [];
  if (stageE && exam === "ap") reviews.push(...await outsideReviewPairs(dir, rows, baseline.auto, baseline.judged));
  const { labels, corrections } = stageE
    ? await loadReviewLabels(join(scratch, "stage-e", exam + ".jsonl"), reviews, baseline.same)
    : { labels: new Map<string, Label>(), corrections: [] };
  reviews.push(...corrections);
  const edges = { ...baseline, auto: [...baseline.auto], same: [] as Edge[], topic: [] as Edge[],
    different: [] as Edge[], counts: { same: 0, topic: 0, different: 0 } };
  function addJudgement(edge: Edge, label: Label) {
    edges[label].push(edge);
    edges.counts[label]++;
  }
  for (const { edge, label } of baseline.judged) addJudgement(edge, labels.get(pairKey(...edge)) ?? label);
  for (const { edge, previous, automatic } of reviews) {
    if (previous) continue;
    if (automatic) edges.auto.push(edge);
    else addJudgement(edge, labels.get(pairKey(...edge))!);
  }
  const changes = reviews.map(({ edge, review, previous, automatic }) => ({
    review, previous, label: automatic ? "same" : labels.get(pairKey(...edge))!, automatic: Boolean(automatic),
  }));
  const year = new Map(rows.map(row => [row.question.id, row.sitting.year]));
  const ordered = (list: Edge[]) => [...list].sort((a, b) =>
    Math.min(year.get(b[0])!, year.get(b[1])!) - Math.min(year.get(a[0])!, year.get(a[1])!) ||
    pairKey(...a).localeCompare(pairKey(...b)));
  // Prefer automatic exact matches, then the most recent matches. Incomplete
  // components may have several valid partitions, so tie-break by question ID.
  const group = (input: typeof baseline) => makeFrequencyData(
    rows, [...ordered(input.auto), ...ordered(input.same)], ordered(input.topic), input.different,
  );
  const { data, repeats } = group(edges);
  const previous = stageE ? group(baseline) : { data, repeats };
  const stems = new Map(rows.map(row => [row.question.id, row.question.question]));
  const ranked = repeats.map(members => {
    const representative = [...members].sort((a, b) => year.get(b)! - year.get(a)! || a.localeCompare(b))[0];
    const { n5, nAll } = data.q[representative];
    const stem = Array.from(stems.get(representative)!.trim().replace(/\s+/gu, " ")).slice(0, 30).join("");
    return { n5, total: nAll, stem: stem.replace(/\|/gu, "｜"), representative };
  });
  const top = [...ranked].sort((a, b) => b.n5 - a.n5 || b.total - a.total ||
    a.representative.localeCompare(b.representative)).slice(0, 10);
  const topAll = ranked.sort((a, b) => b.total - a.total || b.n5 - a.n5 ||
    a.representative.localeCompare(b.representative)).slice(0, 10);
  function metrics(result: ReturnType<typeof group>, matches: Edge[]) {
    const { q, tg } = result.data;
    const questions = Object.values(q);
    return {
      questions: questions.length,
      repeatCount: result.repeats.length,
      multiRepeat: result.repeats.filter(members => members.length > 1).length,
      topics: tg.length,
      frequent: questions.filter(question => question.n5 >= 2).length,
      frequentAll: questions.filter(question => question.nAll >= 2).length,
      splitSame: matches.filter(([a, b]) => q[a].g !== q[b].g).length,
    };
  }
  const previousMatches = [...baseline.auto, ...baseline.same];
  const matches = [...edges.auto, ...edges.same];
  const conflicting = new Set([...edges.topic, ...edges.different].map(edge => pairKey(...edge)));
  const splitWithConflict = matches.filter(([a, b]) => {
    const left = data.q[a].g;
    const right = data.q[b].g;
    return left !== right && repeats[left].some(x => repeats[right].some(y => conflicting.has(pairKey(x, y))));
  }).length;
  function periodMetrics(from: number) {
    const ids = rows.filter(row => row.sitting.year >= from).map(row => row.question.id);
    return {
      size: ids.length,
      current5: ids.filter(id => data.q[id].n5 >= 2).length,
      currentAll: ids.filter(id => data.q[id].nAll >= 2).length,
      previous5: ids.filter(id => previous.data.q[id].n5 >= 2).length,
      previousAll: ids.filter(id => previous.data.q[id].nAll >= 2).length,
    };
  }
  return {
    exam, data, top, topAll, edges, changes, d5: data.d5, y: data.y,
    ...metrics({ data, repeats }, matches),
    splitWithConflict,
    previous: metrics(previous, previousMatches),
    recovered: previousMatches.filter(([a, b]) => previous.data.q[a].g !== previous.data.q[b].g &&
      data.q[a].g === data.q[b].g).length,
    recent: periodMetrics(data.y - 4),
    latest: periodMetrics(data.y),
  };
}

function renderSummary(results: Awaited<ReturnType<typeof build>>[]) {
  const batches = results.reduce((sum, row) => sum + row.edges.batches, 0);
  const labels = results.reduce((sum, { edges }) => sum + edges.same.length + edges.topic.length + edges.different.length, 0);
  return [
    "# 頻出度 段階C",
    "",
    "段階Aで保存した合成スコア0.15以上の異なる実施回・同一科目のペアから、少なくとも片方が直近5年度の窓に入るものを集計。破棄数はこの母集団内の件数。割合の分母は過年度も含む全収録問題数。",
    "",
    `${batches}バッチ・${labels.toLocaleString("ja-JP")}判定の欠落、重複、不正ラベルを機械検証済み。`,
    "",
    "| 資格 | 自動 | AI判定 | same | topic | different | 破棄 | 再出題群（単独を含む） | 論点群 | 直近5年度で2回以上 | 収録年度数 |",
    "| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |",
    ...results.map(({ exam, edges, repeatCount, multiRepeat, topics, frequent, questions, d5, y }) =>
      `| ${exam} | ${edges.auto.length} | ${Object.values(edges.counts).reduce((a, b) => a + b)} | ${edges.counts.same} | ${edges.counts.topic} | ${edges.counts.different} | ${edges.dropped} | ${multiRepeat}（${repeatCount}） | ${topics} | ${frequent}/${questions}（${(100 * frequent / questions).toFixed(1)}%） | ${d5}（${y - 4}–${y}年度） |`),
    "",
    "再出題は全組が same と判定された集合だけを採用。自動の辺を先に処理し、同種の辺では新しい年度を優先する。判定のないペアがある時点でグループを分ける。論点は topic 辺を新しい年度からつなぎ、different 判定済みのペアが同じグループに入る場合は結合を見送る。各グループの回数は実施回IDを重複排除して数える。",
    "",
    `全組の same を要求した結果、分割後に別グループに残った same 辺は ${results.reduce((sum, row) => sum + row.splitSame, 0)} 組。窓外同士は比較対象外のため、AP午前の全収録回数は確認できた実施回の下限を表す。本文・選択肢だけでは図表を確認できない候補も再出題回数を過小にしうる。`,
    "",
    "再生成はリポジトリ直下で `TSX_TSCONFIG_PATH=scripts/tsconfig.question-corpus.json node --import tsx scripts/frequency/build-groups.ts --scratch <作業ディレクトリ>` を実行する。作業ディレクトリには候補出力と全バッチのラベルが必要。",
    "",
    "集計値の表示可否は criteria.md に基づく独立抜き取り検品で決める。",
    "",
    ...results.flatMap(({ exam, top }) => [
      `## ${exam} 上位10グループ`, "",
      "| 問題の冒頭30字 | 直近5年度の回数 | 全収録の回数 |",
      "| --- | ---: | ---: |",
      ...top.map(({ stem, n5, total }) => `| ${stem} | ${n5} | ${total} |`),
      "",
    ]),
  ].join("\n");
}

function renderStageE(results: Awaited<ReturnType<typeof build>>[]) {
  const ap = results.find(({ exam }) => exam === "ap");
  const change = (count: number | string, previous: number | string) => `${previous} → ${count}`;
  const share = (count: number, total: number) => `${count.toLocaleString("ja-JP")}/${total.toLocaleString("ja-JP")}（${(100 * count / total).toFixed(1)}%）`;
  const shareChange = (count: number, previous: number, size: number) => change(share(count, size), share(previous, size));
  const category = {
    figure: "図表付きの再判定", topic: "図表付き以外の旧topic", closure: "AP 分割の補完",
    outside: "AP 全期間の追加", audit: "検品指摘の再確認",
  };
  const oldTopics = results.flatMap(row => row.changes.filter(item => item.previous === "topic"));
  const oldTopicChanges = oldTopics.filter(item => item.label !== "topic");
  return [
    "# 頻出度 段階E",
    "",
    "回数は実施回IDで重複を除いた。再出題群の結合には全ペアの same が必要。論点は具体的な解法・判断根拠を両方で使うペアを採用し、different と判定されたペアが群内に入る場合は結合を見送った。",
    "",
    "## 段階Cとの比較",
    "",
    "| 資格 | 再出題群 | 論点群 | 直近5年度で2回以上 | 全収録で2回以上 | 分割された same 辺 |",
    "| --- | ---: | ---: | ---: | ---: | ---: |",
    ...results.map(({ exam, multiRepeat, topics, frequent, frequentAll, questions, splitSame, previous }) =>
      `| ${exam} | ${change(multiRepeat, previous.multiRepeat)} | ${change(topics, previous.topics)} | ${shareChange(frequent, previous.frequent, questions)} | ${shareChange(frequentAll, previous.frequentAll, questions)} | ${change(splitSame, previous.splitSame)} |`),
    "",
    ...(ap ? [
      `APの全期間は${ap.data.dAll}収録年度。旧グループを全期間で数え直した値を左側に記載した。段階Cで別グループに分かれた${ap.previous.splitSame}辺のうち${ap.recovered}辺が同一群に入った。`,
      `段階Eでも${ap.splitSame}辺が別グループに残った。そのうち${ap.splitWithConflict}辺は、グループ間に topic または different の判定がある。`,
      "",
      "| APの対象問題 | 直近5年度で2回以上 | 全収録で2回以上 |",
      "| --- | ---: | ---: |",
      ...([["直近5年度の問題", ap.recent], [`${ap.y}年度の問題`, ap.latest]] as const).map(([label, counts]) =>
        `| ${label} | ${shareChange(counts.current5, counts.previous5, counts.size)} | ${shareChange(counts.currentAll, counts.previousAll, counts.size)} |`),
      "",
    ] : []),
    "原図を確認できない候補と候補条件に届かなかったペアがあり、回数は確認できた範囲の値。公開判定には段階Eのデータによる独立抜き取り検品が必要。",
    "",
    "## 判定件数",
    "",
    "| 資格 | 判定対象 | 自動 | 個別 | same合計 | topic | different | 既存ラベルの変更 |",
    "| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: |",
    ...results.flatMap(({ exam, changes }) => (["figure", "topic", "closure", "outside", "audit"] as const).flatMap(review => {
      const rows = changes.filter(change => change.review === review);
      if (!rows.length) return [];
      const automatic = rows.filter(row => row.automatic).length;
      const counts = (["same", "topic", "different"] as const).map(label => rows.filter(row => row.label === label).length);
      const changed = rows.filter(row => row.previous && row.previous !== row.label).length;
      return [`| ${exam} | ${category[review]} | ${automatic} | ${rows.length - automatic} | ${counts.join(" | ")} | ${rows[0].previous ? changed : "新規"} |`];
    })),
    "",
    `旧topic ${oldTopics.length}組のうち${oldTopicChanges.length}組を変更（sameへ${oldTopicChanges.filter(row => row.label === "same").length}組、differentへ${oldTopicChanges.filter(row => row.label === "different").length}組）。図表付きの旧topic ${oldTopics.filter(row => row.review === "figure").length}組を含む。`,
    "",
    ...(ap ? [
      "## AP 全収録の上位10群",
      "",
      "| 問題の冒頭30字 | 直近5年度 | 全収録 |",
      "| --- | ---: | ---: |",
      ...ap.topAll.map(({ stem, n5, total }) => `| ${stem} | ${n5} | ${total} |`),
      "",
    ] : []),
    "再生成は `TSX_TSCONFIG_PATH=scripts/tsconfig.question-corpus.json node --import tsx scripts/frequency/build-groups.ts --scratch <作業ディレクトリ> --stage-e`。段階Cの入力と `stage-e/<exam>.jsonl` の `[問題ID1,問題ID2,ラベル]` を使う。",
    "",
  ].join("\n");
}

if (require.main === module) {
  void (async () => {
    const { exams, scratch, stageE } = frequencyCommand(true);
    const corpus = await loadPublicCorpus();
    const results = [];
    for (const exam of exams) {
      results.push(await build(exam, scratch, frequencyQuestions(exam, corpus.questionsFor(exam)), stageE));
    }
    const output = join(scratch, "legacy-data");
    const current = join("data", "frequency");
    await mkdir(current, { recursive: true });
    await mkdir(output, { recursive: true });
    for (const { exam, data } of results) {
      const target = join(revisedLegacyExams.some(revised => revised === exam) ? output : current, exam + ".json");
      await writeFile(target + ".tmp", JSON.stringify(data) + "\n");
      await rename(target + ".tmp", target);
    }
    await writeFile(join(scratch, stageE ? "summary-e.md" : "summary-c.md"),
      stageE ? renderStageE(results) : renderSummary(results));
  })().catch(error => { console.error(error); process.exitCode = 1; });
}
