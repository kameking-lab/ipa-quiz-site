import { gunzipSync } from "node:zlib";
import { createHash } from "node:crypto";
import { mkdirSync, mkdtempSync, rmSync, unlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { render, screen } from "@testing-library/react";
import { afterEach, expect, it, vi } from "vitest";
import { FrequencyEvidence, FrequencyLevel } from "@/components/frequency/QuestionFrequency";
import { loadExamPaper } from "@/lib/exam-library-papers";
import { choiceFrequency, frequencyEvidence, frequencyLevelName } from "@/lib/frequency/display";
import { projectQuestionFrequency } from "@/lib/frequency/data";
import { compareFrequencyRows, questionFrequencyRows } from "@/lib/frequency/pool";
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
] as const)("成立%d段階を実際の段階数で表示する", (levels, name, years) => {
  const info = projectQuestionFrequency(fixtureData(years, levels), QUESTION_ID);
  render(<FrequencyLevel frequency={info} />);
  expect(screen.getByRole("group", { name: `この資格での頻出レベル ${levels}／${levels} ${name}` })).toBeVisible();
  expect(info?.years).toBe(years);
  expect(frequencyEvidence(info!)).toContain(years === 5 ? "直近5年度" : `収録${years}年度`);
});
it("段階なしは欄を出さず、確定した論点は解答後に見られる", () => {
  const info = projectQuestionFrequency(fixtureData(5, 0), QUESTION_ID)!;
  const view = render(<FrequencyLevel frequency={info} />);
  expect(view.container).toBeEmptyDOMElement();
  expect(frequencyLevelName(1, 0)).toBeUndefined();
  expect(info.topicSittings).toHaveLength(5);
  expect(projectQuestionFrequency(fixtureData(2, 0), QUESTION_ID)).toBeUndefined();
});
it("組合せの原記述と選択肢を区別し、確定した正誤だけ表示する", () => {
  const data = fixtureData();
  const q = data.q[QUESTION_ID];
  q.b = [["イ", 0, 0, 0], ["ロ", 1, 1, 0], ["ハ", null, 2, 1]];
  const prompt = "不適切なものの組合せを選びなさい。\nイ　記述一\nロ　記述二\nハ　記述三";
  const info = projectQuestionFrequency(data, QUESTION_ID, prompt)!;
  expect(info.combination).toBe(true);
  expect(choiceFrequency(info, "イ")).toBeUndefined();
  expect(info.choices["イ"]).toEqual({ same: 2, judgments: 2, flip: false, truth: { yes: 0, no: 2 } });
  expect(info.choices["ロ"]).toEqual({ same: 1, judgments: 3, flip: true, truth: { yes: 2, no: 1 } });
  expect(info.choices["ハ"].truth).toBeUndefined();
  render(<FrequencyEvidence frequency={info} prompt={prompt} />);
  expect(screen.getByText("ロ", { selector: "strong" }).parentElement).toHaveTextContent("記述二");
  expect(screen.getAllByText("○2回・×1回").some(element => !element.closest("details"))).toBe(true);
  const summary = screen.getByText("出題された年度を見る");
  expect(summary.closest("details")?.open).toBe(false);
  expect(summary.tagName).toBe("SUMMARY");
  expect(screen.queryByText(/再出題/u)).toBeNull();
  data.g[0] = [4, 4, 3];
  expect(frequencyEvidence(projectQuestionFrequency(data, QUESTION_ID)!)).toContain("2回出題されています（再出題）");
});

// 労働安全の試行データで旧表示が落としていた原記述キー。
it.each([
  ["20231901-q7", "イロハニホ"], ["20231901-q11", "イロハニ"], ["20231901-q12", "イロハニ"],
  ["20231901-q16", "イロハニ"], ["20231901-q17", "イロハニ"], ["20241901-q3", "イロハニ"],
  ["20241901-q14", "イロハニ"], ["20241901-q29", "イロハニ"], ["20251901-q17", "イロハニホ"],
  ["20251901-q18", "イロハニ"], ["20251901-q22", "イロハニ"], ["20251901-q26", "イロハニ"],
  ["20261901-q9", "イロハニ"], ["20261901-q12", "イロハニ"], ["20261901-q28", "イロハニ"],
] as const)("cskohyo-CS%s の原記述ごとの実績を復元する", (suffix, keys) => {
  const data = fixtureData();
  const id = `cskohyo-CS${suffix}`;
  data.q[id] = { ...data.q[QUESTION_ID], b: [...keys].map(key => [key, null, null, null]) };
  const paper = loadExamPaper(id.replace(/-q\d+$/u, ""));
  const presentation = paper?.find(question => question.id === id)?.presentation;
  expect(presentation).toBeDefined();
  const { prompt, choices } = presentation!;
  const info = projectQuestionFrequency(data, id, prompt, choices.map(choice => String(choice.number)))!;
  expect(info.combination).toBe(true);
  expect(choiceFrequency(info, "1")).toBeUndefined();
  expect(choiceFrequency(info, "イ")).toBeUndefined();
  const view = render(<FrequencyEvidence frequency={info} prompt={prompt} />);
  expect(view.getByLabelText("組合せの原記述ごとの出題実績").querySelectorAll("dt")).toHaveLength(keys.length);
  view.unmount();
});

it("明示属性と部分的な原記述キーを扱い、普通の数字・カナの選択肢を維持する", () => {
  const data = fixtureData();
  const row = data.q[QUESTION_ID];
  const prompt = "条件を確認せよ。\n（イ） 第一の原記述。\n（ロ） 第二の原記述。";
  row.b = [["ロ", null, null, null]];
  expect(projectQuestionFrequency(data, QUESTION_ID, prompt)?.combination).toBe(true);
  expect(projectQuestionFrequency(data, QUESTION_ID, prompt, ["イ", "ロ", "ハ", "ニ"])?.combination).toBe(false);
  row.b = [["1", null, null, null], ["イ", null, null, null]];
  expect(projectQuestionFrequency(data, QUESTION_ID, prompt)?.combination).toBe(false);
  row.b = [["ロ", null, null, null]];
  expect(projectQuestionFrequency(data, QUESTION_ID, "通常の問い。")?.combination).toBe(false);
  row.bKind = "combination";
  expect(projectQuestionFrequency(data, QUESTION_ID)?.combination).toBe(true);
});

it("ランダム順で肢の文章と記述自体の正誤が同じ置換で動く", () => {
  const frequency = projectQuestionFrequency(fixtureData(), QUESTION_ID)!;
  const question = { ...fixtureQuestion, exam: "ap" as const, frequency };
  vi.spyOn(Math, "random").mockReturnValue(0);
  const shuffled = shuffleChoices(question);
  expect(shuffled.choices).not.toEqual(question.choices);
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
    data.q[id] = { si: 4, h: 0, g: 0, tg: topicId, p: i < 2 ? 320 : 300 - i, l: i < 2 ? 5 : 4, b: [] };
    return { ...fixtureQuestion, id, qNumber: i + 1 };
  });
  const rows = questionFrequencyRows("kenchikushi1", data, questions).map(row => ({ ...row, href: `/q/${row.id}` }));
  expect(rows).toHaveLength(95);
  expect(deriveSessionPool(rows.map(row => row.id), "frequent")).toHaveLength(95);
  const ranking = rankFrequencyTopics(data, rows);
  expect(ranking).toHaveLength(30);
  expect(ranking.slice(0, 3).map(row => [row.id, row.rank])).toEqual([["fixture-1", 1], ["fixture-2", 1], ["fixture-3", 3]]);
  expect(rankFrequencyTopics(data, rows.slice(0, 9))).toEqual([]);
});

it("同点は年度、日付、科目、番号とIDで整列し、 URLの絞り込みを受けない", () => {
  const row = { id: "q2", score: 40, year: 2025, sittingOrder: 20250101, subject: 1, number: 20 };
  const ordered = [
    { ...row, year: 2026 }, { ...row, sittingOrder: 20250201 }, { ...row, subject: 0 },
    { ...row, number: 10 }, { ...row, id: "q1" }, row,
  ];
  expect([...ordered].reverse().sort(compareFrequencyRows)).toEqual(ordered);
  const modes = { kenchikushi1: REVISION };
  const query = (suffix = "") => parseQuizPoolQuery(new URLSearchParams("mode=frequent&exam=kenchikushi1" + suffix), modes);
  expect(quizPoolSources(query())).toEqual(["kenchikushi1"]);
  expect(quizPoolSources(query("&exam=ap"))).toEqual([]);
  expect(quizPoolSources(query("&limit=5"))).toEqual([]);
  expect(selectQuizPool(query(), new Map([["kenchikushi1", ["q2", "q1"]]])).poolIds).toEqual(["q2", "q1"]);
});

it.each([
  ["hoikushi", ["early", "late"]], ["kenchikushi1", ["round1", "round2", "round3", "round4"]],
  ["kenchikushi1", ["session1", "session2", "session3"]], ["kenchikushi1", ["april", "june", "november"]],
] as const)("日付のない %s の実施回 %j を新しい順にする", (exam, seasons) => {
  const data = fixtureData();
  data.s = [[2024, "2024年度"], [2025, "2025年度"], ...seasons.map((_, i): [number, string] => [2026, `実施回${i}`])];
  const questions = seasons.map((season, i) => {
    const id = `question-${i}`;
    data.q[id] = { ...data.q[QUESTION_ID], si: i + 2, g: i };
    data.g[i] = [i + 2];
    return { ...fixtureQuestion, id, exam, year: 2026, season, qNumber: i + 1 };
  });
  data.h[0][1] = data.tg[0] = data.s.map((_, i) => i);
  expect(questionFrequencyRows(exam, data, questions).map(row => row.id)).toEqual(questions.map(q => q.id).reverse());
  // The data producer can specify an official order even for identical season labels.
  data.s = data.s.map(([year, label], i) => [year, label, null, data.s.length - i]);
  expect(questionFrequencyRows(exam, data, questions).map(row => row.id)).toEqual(questions.map(q => q.id));
  if (questions.length === 2) {
    data.s[2] = [2026, "前期", "2026-12-01"];
    data.s[3] = [2026, "後期", "2026-08-01"];
    expect(questionFrequencyRows(exam, data, questions).map(row => row.id)).toEqual(questions.map(q => q.id));
  }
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
      [[entry, { ...entry, exam: "ap", status: "pending" }], false],
      [[entry, { ...entry, exam: "ap", status: "failed" }], false],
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
      expect(data.getQuestionFrequency({ exam: good.exam, id: QUESTION_ID })).toBeUndefined();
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
