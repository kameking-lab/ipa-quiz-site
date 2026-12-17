import { getSortedRoutes } from "next/dist/shared/lib/router/utils";
import { expect, it } from "vitest";
import { parseQuestionYearSeason } from "@/lib/seo/question-url";
import { GET as quizPool, generateStaticParams as quizPoolParams } from "@/app/assets/quiz/pools/[revision]/[pool]/route";
import { quizPoolBootstrapScript } from "@/app/quiz/pool-bootstrap";
import { getFrequencyData, getQuestionFrequency, getPublishedFrequency, projectQuestionFrequency, publishedFrequencyExams } from "@/lib/frequency/data";
import { ordinaryFrequencyModes, questionFrequencyRows } from "@/lib/frequency/pool";
import { getQuestionsForExam } from "@/lib/questions/get-questions";
import type { ChoiceKey, ExamCode } from "@/lib/questions/types";
import { choiceDisplayLabel } from "@/lib/questions/display";
import { rankFrequencyTopics } from "@/lib/frequency/ranking-model";
import { fixtureQuestion } from "./v2-fixture";
import { quizPoolRevision } from "@/lib/questions/quiz-pool-build";
import { parseQuizPoolQuery, quizPoolSources } from "@/lib/questions/quiz-pool-index";
import manifest from "@/data/frequency/manifest.json";

const on = [
  "ap", "kikai-hozen3", "kikai-hozen-denki3", "kenchikushi1", "jidosha-2-chassis",
  "jidosha-2-diesel", "jidosha-2-gasoline", "jidosha-2-motorcycle", "jidosha-3-chassis",
  "jidosha-3-diesel", "jidosha-3-gasoline", "jidosha-3-motorcycle", "jidosha-body", "jidosha-electrical",
];
const off = ["rodo-anzen-consultant", "kenchikushi2", "mokuzo-kenchikushi"];

it("検品済み14資格だけ段階・頻出順を公開し、未公開3資格のデータも保持する", async () => {
  expect(publishedFrequencyExams("questions").map(entry => entry.exam).sort()).toEqual([...on].sort());
  expect(publishedFrequencyExams("exam-library")).toEqual([]);
  expect(Object.keys(ordinaryFrequencyModes()).sort()).toEqual([...on].sort());
  expect(manifest).toHaveLength(17);
  let total = 0;
  for (const exam of [...on, ...off]) {
    const data = getFrequencyData(exam)!;
    expect(data.v).toBe(2);
    expect(data.order).toHaveLength(Object.keys(data.q).length);
    total += data.order.length;
    for (const id of data.order) {
      const display = getPublishedFrequency(exam) ? projectQuestionFrequency(data, id) : undefined;
      if (on.includes(exam)) {
        expect(display).toMatchObject({
          level: data.q[id].l, levelLabel: data.levelLabel,
          choices: data.q[id].display?.choices ?? {},
        });
        expect(projectQuestionFrequency(data, id)?.evidence).toBe(data.q[id].display?.evidence?.line);
      } else expect(display).toBeUndefined();
    }
  }
  expect(total).toBe(7218);
  expect(getPublishedFrequency("fe")).toBeNull();
  expect(await getQuestionFrequency({ ...fixtureQuestion, exam: "ap", id: "ap-2025h-pm-q1" })).toBeUndefined();
});

it("番号表示の一級建築士で根拠の肢キーが画面の番号に対応する", async () => {
  const exam = "kenchikushi1";
  const data = getPublishedFrequency(exam)!.data;
  const id = data.order.find(id => {
    const row = data.q[id];
    const evidence = row.display?.evidence;
    return row.bKind !== "combination" && evidence?.line.startsWith("肢エは") &&
      evidence.source && data.q[evidence.source.questionId]?.bKind !== "combination" &&
      evidence.line.endsWith("肢ウと正誤が反転");
  })!;
  expect(id).toBeDefined();
  const question = (await getQuestionsForExam(exam)).find(q => q.id === id)!;
  const display = (await getQuestionFrequency(question))!;
  expect(display.evidence).toMatch(/^肢4は.*肢3と正誤が反転$/u);
  expect(display.choices).toHaveProperty("エ");
});

it("実際の問題と結合し、公開対象の全プールが生成順になる", async () => {
  for (const exam of on as ExamCode[]) {
    const data = getPublishedFrequency(exam)!.data;
    const questions = await getQuestionsForExam(exam);
    const rows = questionFrequencyRows(exam, data, questions);
    expect(rows.length, exam).toBe(data.order.length);
    const included = new Set(rows.map(row => row.id));
    expect(rows.map(row => row.id)).toEqual(data.order.filter(id => included.has(id)));
    const response = await quizPool(new Request("https://quiz.invalid"), {
      params: Promise.resolve({ revision: quizPoolRevision(), pool: `${exam}.frequent` }),
    });
    expect(response.status, exam).toBe(200);
    expect(await response.json()).toEqual(rows.map(row => row.id));
    if (exam === "ap") {
      expect(rows.some(row => row.question.year < 2021)).toBe(true);
      expect(rows.every(row => row.question.session === "am")).toBe(true);
    }
    const byId = new Map(questions.map(q => [q.id, q]));
    for (const row of rows) {
      const display = (await getQuestionFrequency(row.question))!;
      const q = data.q[row.id];
      const generated = q.display?.evidence;
      if (generated?.line) {
        expect(display.evidence, row.id).toBeDefined();
        const ownKey = !display.combination && /^肢([アイウエオ])(?=は|と)/u.exec(generated.line);
        if (ownKey) expect(display.evidence, row.id).toMatch(
          `肢${choiceDisplayLabel(row.question, ownKey[1] as ChoiceKey)}`);
        const citedId = generated.source?.questionId;
        const citedQuestion = citedId && byId.get(citedId);
        const citedKey = citedId && data.q[citedId]?.bKind !== "combination" &&
          /(問\d+ )肢([アイウエオ])(?=と正誤が反転|でも確認)/u.exec(generated.line);
        if (citedKey && citedQuestion) expect(display.evidence, row.id).toContain(
          `${citedKey[1]}肢${choiceDisplayLabel(citedQuestion, citedKey[2] as ChoiceKey)}`);
      }
      for (const key of Object.keys(display.choices)) {
        if (display.combination || key === "stem") continue;
        expect(Object.hasOwn(row.question.choices ?? {}, key), row.id + " " + key).toBe(true);
      }
    }
  }
});

it("二級シャシの根拠は本問・引用先それぞれの冊子の番号を使用する", async () => {
  const questions = await getQuestionsForExam("jidosha-2-chassis");
  const question = questions.find(q => q.id === "jidosha-2024-second-2-chassis-q04")!;
  const cited = questions.find(q => q.id === "jidosha-2025-second-2-chassis-q01")!;
  expect(choiceDisplayLabel(question, "ウ")).toBe("(3)");
  const frequency = (await getQuestionFrequency(question))!;
  expect(frequency.evidence).toBe(
    `肢(3)は令和7年度第2回（2026年3月22日実施） 学科 問1 肢${choiceDisplayLabel(cited, "イ")}と正誤が反転`);
  expect(frequency.choices).toHaveProperty("ウ");
});

it("二級ジーゼルの不適切記述問題は空欄補充3問との再出題加点を除く", () => {
  const data = getPublishedFrequency("jidosha-2-diesel")!.data;
  const statement = data.q["jidosha-2023-second-2-diesel-q13"];
  const repeats = ["jidosha-2022-first-2-diesel-q13", "jidosha-2024-first-2-diesel-q12",
    "jidosha-2025-second-2-diesel-q12"].map(id => data.q[id]);
  expect(statement.p).toBe(49);
  expect(statement.display?.evidence?.line).toContain("同じ論点");
  expect(statement.g).not.toBe(repeats[0].g);
  expect(repeats.map(q => q.g)).toEqual(Array(3).fill(repeats[0].g));
  expect(repeats.map(q => q.p)).toEqual([200, 200, 200]);
});

it("車体整備士の同一再出題グループはランキングに一件だけ掲載する", async () => {
  const exam = "jidosha-body";
  const data = getPublishedFrequency(exam)!.data;
  const questions = await getQuestionsForExam(exam);
  const rows = questionFrequencyRows(exam, data, questions).map(row => ({ ...row, href: `/q/${row.id}` }));
  const group = data.q["jidosha-2025-second-body-q23"].g;
  expect(rows.filter(row => data.q[row.id].g === group)).toHaveLength(3);
  const ranking = rankFrequencyTopics(data, rows);
  expect(ranking.filter(row => data.q[row.id].g === group)).toHaveLength(1);
  expect(new Set(ranking.map(row => data.q[row.id].g)).size).toBe(ranking.length);
  expect(rows).toHaveLength(data.order.length);
});

it("未公開・対象外の頻出順プールを公開しない", async () => {
  const revision = quizPoolRevision();
  const staticParams = quizPoolParams();
  for (const exam of on) expect(staticParams.some(({ pool }) => pool === `${exam}.frequent.gz`)).toBe(true);
  for (const exam of [...off, "fe"]) {
    expect(staticParams.some(({ pool }) => pool.startsWith(`${exam}.frequent`))).toBe(false);
    const params = Promise.resolve({ revision, pool: `${exam}.frequent.gz` });
    expect((await quizPool(new Request("https://quiz.invalid"), { params })).status).toBe(404);
    expect(quizPoolSources(parseQuizPoolQuery(new URLSearchParams(`mode=frequent&exam=${exam}`), ordinaryFrequencyModes()))).toEqual([]);
  }
});

it("静的なランキングと年度の動的セグメントが共存する", () => {
  const ranking = "/[exam]/frequent";
  expect(getSortedRoutes(["/[exam]/[yearSeason]", ranking])[0]).toBe(ranking);
  expect(parseQuestionYearSeason("frequent")).toBeNull();
});

it("bootstrap は頻出順の無効・不正なURLからプールを要求しない", () => {
  const fetcher = () => { throw new Error("unexpected fetch"); };
  const run = (search: string, modes = {}) =>
    new Function("location", "window", "fetch", quizPoolBootstrapScript("test", modes))({ search }, {}, fetcher);
  expect(() => run("?mode=frequent&exam=ap")).not.toThrow();
  expect(() => run("?mode=frequent&exam=ap&exam=fe", { ap: "v2" })).not.toThrow();
  expect(() => run("?mode=frequent&exam=ap&source=search", { ap: "v2" })).not.toThrow();
});
