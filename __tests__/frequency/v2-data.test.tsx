import { gunzipSync } from "node:zlib";
import { createHash } from "node:crypto";
import { mkdirSync, mkdtempSync, rmSync, unlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { FrequencyRankingList } from "@/components/frequency/FrequencyRankingList";
import { FrequencyEvidence, FrequencyLevel } from "@/components/frequency/QuestionFrequency";
import { choiceFrequency, frequencyLevelName } from "@/lib/frequency/display";
import { projectQuestionFrequency } from "@/lib/frequency/data";
import { questionFrequencyRows } from "@/lib/frequency/pool";
import { rankFrequencyTopics } from "@/lib/frequency/ranking-model";
import { shuffleChoices } from "@/lib/questions/filter";
import { parseQuizPoolQuery, quizPoolSources, selectQuizPool } from "@/lib/questions/quiz-pool-index";
import { deriveSessionPool } from "@/lib/questions/session-pool";
import { frequencyFixtureExam, frequencyFixtureFiles } from "../../tests/e2e/helpers/frequency-data";
import { fixtureData, fixtureQuestion, QUESTION_ID, REVISION } from "./v2-fixture";

vi.mock("@/lib/frequency/config", async original => ({
  ...await original<typeof import("@/lib/frequency/config")>(),
  FREQUENCY_PUBLIC: true,
}));

vi.mock("@/lib/questions/get-questions", () => ({
  getQuestionsForExam: async () => [fixtureQuestion],
  getAllQuestionsLazy: async () => [fixtureQuestion],
}));

afterEach(() => vi.restoreAllMocks());

it.each([
  [5, "特によく出る", 5], [4, "特によく出る", 4], [3, "よく出る", 3], [2, "よく出る", 5],
] as const)("成立%d段階の名前だけを表示する", (levels, name, years) => {
  const info = projectQuestionFrequency(fixtureData(years, levels), QUESTION_ID);
  render(<FrequencyLevel frequency={info} />);
  expect(screen.getByRole("group", { name: `この資格の中での出やすさ ${name}` })).toBeVisible();
  expect(screen.queryByText(/正誤が反転/)).toBeNull();
});

it("段階がない場合と根拠が空の場合は該当欄を出さない", () => {
  const data = fixtureData(5, 0);
  const info = projectQuestionFrequency(data, QUESTION_ID)!;
  const view = render(<FrequencyLevel frequency={info} />);
  expect(view.container).toBeEmptyDOMElement();
  expect(frequencyLevelName(1, 0)).toBeUndefined();
  expect(projectQuestionFrequency(fixtureData(2, 0), QUESTION_ID)).toBeUndefined();
  data.q[QUESTION_ID].display = { evidence: { line: "" }, choices: {} };
  view.rerender(<FrequencyEvidence frequency={projectQuestionFrequency(data, QUESTION_ID)!} />);
  expect(view.container).toBeEmptyDOMElement();
});

it("生成物の原記述キーをそのまま使い、選択肢に紐付けない", () => {
  const data = fixtureData();
  const q = data.q[QUESTION_ID];
  q.bKind = "combination";
  q.display = { choices: { イ: { line: "同じ記述が2回　×2回" }, ロ: { line: "同じ判断が3回・正誤の反転あり　○2回・×1回" } } };
  const info = projectQuestionFrequency(data, QUESTION_ID)!;
  expect(info.combination).toBe(true);
  expect(choiceFrequency(info, "イ")).toBeUndefined();
  expect(choiceFrequency(info, "1")).toBeUndefined();
  render(<FrequencyEvidence frequency={info} />);
  expect(screen.getByText("ロ", { selector: "strong" }).parentElement).toHaveTextContent("○2回・×1回");
  expect(screen.queryByText(/再出題/u)).toBeNull();
});

it("再出題は生成された根拠行にある場合だけ表示する", () => {
  const data = fixtureData();
  data.g[0] = [2, 3, 4];
  const view = render(<FrequencyEvidence frequency={projectQuestionFrequency(data, QUESTION_ID)!} />);
  expect(screen.queryByText(/再出題/u)).toBeNull();
  data.q[QUESTION_ID].display!.evidence = { line: "2025年度 問3と同じ問題（再出題）" };
  view.rerender(<FrequencyEvidence frequency={projectQuestionFrequency(data, QUESTION_ID)!} />);
  expect(screen.getByText("2025年度 問3と同じ問題（再出題）")).toBeVisible();
});

it("○×二択のstemは解答肢に割り当てず、解答後の原記述に表示する", () => {
  const data = fixtureData();
  data.q[QUESTION_ID].display = { choices: { stem: { line: "同じ記述が2回　○2回" } } };
  const info = projectQuestionFrequency(data, QUESTION_ID)!;
  expect(choiceFrequency(info, "ア")).toBeUndefined();
  expect(choiceFrequency(info, "イ")).toBeUndefined();
  render(<FrequencyEvidence frequency={info} />);
  expect(screen.getByText(/同じ記述が2回.*○2回/u)).toBeVisible();
  expect(screen.queryByText("stem")).toBeNull();
});

it("ランダム順で肢の文章と記述自体の正誤が同じ置換で動く", () => {
  const frequency = projectQuestionFrequency(fixtureData(), QUESTION_ID)!;
  const question = { ...fixtureQuestion, exam: "ap" as const, frequency };
  vi.spyOn(Math, "random").mockReturnValue(0);
  const shuffled = shuffleChoices(question);
  expect(shuffled.choices).not.toEqual(question.choices);
  const newKey = Object.entries(shuffled.choices!).find(([, text]) => text === question.choices!.イ)![0];
  expect(shuffled.frequency?.evidence).toBe(`肢${newKey}は2025年度 問3 肢アと正誤が反転`);
  for (const [key, text] of Object.entries(shuffled.choices!)) {
    const originalKey = Object.entries(question.choices!).find(([, original]) => original === text)?.[0] ?? "";
    expect(choiceFrequency(shuffled.frequency, key)).toEqual(choiceFrequency(question.frequency, originalKey));
  }
});

it("同じ論点は最高点の代表1問、同点は同順位、最大30件", () => {
  const data = fixtureData();
  data.q = {};
  const questions = Array.from({ length: 95 }, (_, i) => {
    const id = `fixture-${i + 1}`;
    const topicId = i % 34;
    data.tg[topicId] = [0, 3, 4];
    data.names[topicId] = `論点${topicId}`;
    data.g[i] = [4];
    data.q[id] = { si: 4, h: 0, g: i, tg: topicId, p: i < 2 ? 320 : 300 - i, l: i < 2 ? 5 : 4, b: [],
      display: { evidence: { line: "2025年度 問3と同じ論点" }, choices: {} } };
    return { ...fixtureQuestion, id, qNumber: i + 1 };
  });
  data.order = questions.map(q => q.id);
  const rows = questionFrequencyRows("kenchikushi1", data, questions).map(row => ({ ...row, href: `/q/${row.id}` }));
  expect(rows).toHaveLength(95);
  expect(deriveSessionPool(rows.map(row => row.id), "frequent")).toHaveLength(95);
  const ranking = rankFrequencyTopics(data, rows);
  expect(ranking).toHaveLength(30);
  expect(ranking.slice(0, 3).map(row => [row.id, row.rank])).toEqual([["fixture-1", 1], ["fixture-2", 1], ["fixture-3", 3]]);
  expect(rankFrequencyTopics(data, rows.slice(0, 9))).toEqual([]);
  data.q["fixture-3"].g = data.q["fixture-1"].g;
  expect(rankFrequencyTopics(data, rows).some(row => row.id === "fixture-3")).toBe(false);
  render(<FrequencyRankingList exam="kenchikushi1" rows={ranking} />);
  expect(screen.queryByText("2025年度 問3と同じ論点")).toBeNull();
  expect(screen.getAllByRole("link", { name: "代表問題を解く" })).toHaveLength(30);
});

it("生成済みのorderを使い、AP過年度も含める。URLの絞り込みを受けない", () => {
  const data = fixtureData();
  const oldId = "ap-2009h-am-q1";
  const recentId = "ap-2025h-am-q3";
  data.s.push([2009, "2009年度"]);
  data.h[0][1].push(5);
  data.g.push([5, 4]);
  data.tg.push([5, 4]);
  data.names.push("同じ論点");
  data.q[oldId] = { ...data.q[QUESTION_ID], si: 5, g: 1, tg: 1 };
  data.q[recentId] = { ...data.q[QUESTION_ID] };
  data.order = [recentId, oldId];
  const questions = [oldId, recentId].map((id, i) => ({ ...fixtureQuestion, exam: "ap" as const, id, year: i ? 2025 : 2009 }));
  expect(questionFrequencyRows("ap", data, questions).map(row => row.id)).toEqual(data.order);
  expect(projectQuestionFrequency(data, oldId)).toBeDefined();
  const modes = { kenchikushi1: REVISION };
  const query = (suffix = "") => parseQuizPoolQuery(new URLSearchParams("mode=frequent&exam=kenchikushi1" + suffix), modes);
  expect(quizPoolSources(query())).toEqual(["kenchikushi1"]);
  expect(quizPoolSources(query("&exam=ap"))).toEqual([]);
  expect(quizPoolSources(query("&limit=5"))).toEqual([]);
  expect(selectQuizPool(query(), new Map([["kenchikushi1", ["q2", "q1"]]])).poolIds).toEqual(["q2", "q1"]);
});

it("全体の検品状態と資格ごとの版・検品ハッシュを確認する", async () => {
  const bytes = JSON.stringify(fixtureData());
  const entry = {
    exam: "kenchikushi1", source: "questions", status: "passed", revision: REVISION, auditRevision: REVISION,
    reviewedAt: "2026-12-01T00:00:00Z", dataHash: createHash("sha256").update(bytes).digest("hex"),
    levels: 5, ranking: false, frequentMode: true,
  };
  const root = mkdtempSync(join(tmpdir(), "frequency-test-"));
  const directory = join(root, "data", "frequency");
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, entry.exam + ".json"), bytes);
  try {
    for (const [entries, allowed] of [
      [[entry], true],
      [[entry, { ...entry, exam: "ap", status: "insufficient", levels: 0, frequentMode: false }], true],
      [[entry, { ...entry, exam: "ap", status: "pending" }], true],
      [[entry, { ...entry, exam: "ap", status: "failed" }], true],
      [[{ ...entry, auditRevision: "b".repeat(64) }], false],
      [[{ ...entry, dataHash: "b".repeat(64) }], false],
      [[{ ...entry, revision: "b".repeat(64), auditRevision: "b".repeat(64) }], false],
    ] as const) {
      writeFileSync(join(directory, "manifest.json"), JSON.stringify(entries));
      vi.resetModules();
      const cwd = vi.spyOn(process, "cwd").mockReturnValue(root);
      const { getPublishedFrequency, getFrequencyData, publishedFrequencyExams } = await import("@/lib/frequency/data");
      cwd.mockRestore();
      if (allowed) {
        expect(getFrequencyData(entry.exam)).toMatchObject({ v: 2 });
        expect(publishedFrequencyExams("questions")).toContainEqual(entry);
      }
      expect(Boolean(getPublishedFrequency(entry.exam))).toBe(allowed);
      expect(getPublishedFrequency("ap")).toBeNull();
      if (entries.length === 1 && allowed) {
        const { GET, generateStaticParams } = await import("@/app/assets/quiz/pools/[revision]/[pool]/route");
        const pool = `${entry.exam}.frequent.gz`;
        const exact = generateStaticParams().find(row => row.pool === pool);
        expect(exact).toBeDefined();
        const response = await GET(new Request("https://quiz.invalid"), { params: Promise.resolve(exact!) });
        expect(response.status).toBe(200);
        expect(JSON.parse(gunzipSync(Buffer.from(await response.arrayBuffer())).toString())).toEqual([QUESTION_ID]);
        expect(publishedFrequencyExams("questions")[0].ranking).toBe(false);
      }
    }
  } finally {
    rmSync(root, { recursive: true });
  }
});

it.each(["hash", "missing", "version", "revision", "levels"] as const)(
  "別資格の %s が一致しないと全体を非公開にする", async issue => {
    const root = mkdtempSync(join(tmpdir(), "frequency-publication-"));
    const directory = join(root, "data/frequency");
    mkdirSync(directory, { recursive: true });
    try {
      const first = JSON.stringify(fixtureData());
      const write = (exam: string, bytes: string) => {
        writeFileSync(join(directory, exam + ".json"), bytes);
        return { exam, source: "questions", status: "passed", revision: REVISION, auditRevision: REVISION,
          reviewedAt: "2026-12-01T00:00:00Z", dataHash: createHash("sha256").update(bytes).digest("hex"),
          levels: 5, ranking: true, frequentMode: true };
      };
      const good = write("kenchikushi1", first);
      const second = write("ap", JSON.stringify({ ...fixtureData(), ...(
        issue === "version" ? { v: 1 } : issue === "levels" ? { k: 4 } : issue === "revision" ? { revision: "b".repeat(64) } : {}
      ) }));
      if (issue === "hash") second.dataHash = "b".repeat(64);
      if (issue === "missing") unlinkSync(join(directory, "ap.json"));
      writeFileSync(join(directory, "manifest.json"), JSON.stringify([good, second]));
      vi.resetModules();
      const cwd = vi.spyOn(process, "cwd").mockReturnValue(root);
      const data = await import("@/lib/frequency/data");
      cwd.mockRestore();
      expect(data.getPublishedFrequency(good.exam)).toBeNull();
      expect(data.getPublishedFrequency(second.exam)).toBeNull();
      expect(await data.getQuestionFrequency(fixtureQuestion)).toBeUndefined();
      expect(data.publishedFrequencyExams("questions")).toEqual([]);
      const pool = await import("@/lib/frequency/pool");
      expect(pool.ordinaryFrequencyModes()).toEqual({});
      expect(pool.getOrdinaryFrequencyMode("kenchikushi1")).toBeNull();
      if (issue === "hash") {
        const ranking = await import("@/lib/frequency/ranking");
        expect(ranking.frequencyRankingExams()).toEqual([]);
      }
    } finally {
      rmSync(root, { recursive: true });
    }
  },
);

it("検品済みの固定データでランキングの静的パラメータ、説明文とサイトマップを生成する", async () => {
  const root = mkdtempSync(join(tmpdir(), "frequency-ranking-"));
  const directory = join(root, "data/frequency");
  const fixture = frequencyFixtureFiles();
  mkdirSync(directory, { recursive: true });
  writeFileSync(join(directory, `${frequencyFixtureExam}.json`), fixture.bytes);
  const libraryExam = "rodo-anzen-consultant";
  const safety = fixtureData();
  const safetyIds = ["cskohyo-CS20251901-q1", "cskohyo-20261020-safety-law-q1"];
  const sample = safety.q[QUESTION_ID];
  safety.g = [[3], [4]];
  safety.order = safetyIds;
  safety.q = {
    [safetyIds[0]]: { ...sample, si: 3, g: 0, p: 400, b: [] },
    [safetyIds[1]]: { ...sample, si: 4, g: 1, p: 200, b: [] },
  };
  const bytes = JSON.stringify(safety);
  writeFileSync(join(directory, `${libraryExam}.json`), bytes);
  writeFileSync(join(directory, "manifest.json"), JSON.stringify([...JSON.parse(fixture.manifest), {
    exam: libraryExam, source: "exam-library", revision: REVISION, auditRevision: REVISION,
    status: "passed", reviewedAt: "2026-12-16T00:00:00Z", levels: safety.k, frequentMode: true,
    ranking: false, dataHash: createHash("sha256").update(bytes).digest("hex"),
  }]));
  try {
    vi.resetModules();
    const cwd = vi.spyOn(process, "cwd").mockReturnValue(root);
    await import("@/lib/frequency/data");
    cwd.mockRestore();
    const page = await import("@/app/[exam]/frequent/page");
    const { renderExamsSitemapXml } = await import("@/lib/seo/sitemap-xml");
    const exam = frequencyFixtureExam;
    expect(page.generateStaticParams()).toEqual([{ exam }]);
    expect(await page.generateMetadata({ params: Promise.resolve({ exam }) })).toMatchObject({
      title: expect.stringContaining("応用情報技術者（AP）"),
      description: expect.stringMatching(/応用情報技術者（AP）.*2021〜2023年度.*12論点/),
      alternates: { canonical: "/ap/frequent" },
    });
    const sitemap = renderExamsSitemapXml();
    expect(sitemap.match(/\/ap\/frequent<\/loc>/gu)).toHaveLength(1);
    expect(sitemap).not.toContain("/kenchikushi1/frequent</loc>");
    const { getLibraryFrequency } = await import("@/lib/frequency/library");
    expect(getLibraryFrequency()?.rows.map(row => [row.id, row.paperId])).toEqual([
      [safetyIds[0], "cskohyo-CS20251901"], [safetyIds[1], "cskohyo-20261020-safety-law"],
    ]);
  } finally {
    rmSync(root, { recursive: true });
  }
});
