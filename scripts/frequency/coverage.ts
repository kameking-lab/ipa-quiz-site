import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";
import { EXAM_CONFIGS } from "@/lib/exam-config";
import type { ExamCode, Question, Session } from "@/lib/questions/types";
import { assignSittings, loadPublicCorpus, sessionLabel, type Sitting } from "./corpus";

function summarizeCoverage(exam: ExamCode, questions: readonly Question[]) {
  const papers = new Map<string, { sitting: Sitting; questions: Question[] }>();
  for (const { question, sitting } of assignSittings(exam, questions)) {
    const paper = papers.get(sitting.id) ?? { sitting, questions: [] };
    paper.questions.push(question);
    papers.set(sitting.id, paper);
  }
  const sittings = [...papers.values()].map(({ sitting, questions }) => {
    const counts = new Map<Session, number>();
    for (const q of questions) counts.set(q.session, (counts.get(q.session) ?? 0) + 1);
    return {
      ...sitting,
      sourceYears: [...new Set(questions.map(q => q.year))].sort(),
      sourceSeasons: [...new Set(questions.map(q => q.season))].sort(),
      dates: [...new Set(questions.flatMap(q => q.examDate ? [q.examDate] : []))].sort(),
      questionCount: questions.length,
      questionsBySession: Object.fromEntries([...counts].sort(([a], [b]) => a.localeCompare(b))),
    };
  }).sort((a, b) => b.year - a.year || a.id.localeCompare(b.id, "ja", { numeric: true }));

  const coveredYears = [...new Set(sittings.map(s => s.year))];
  const latestYear = coveredYears[0] ?? null;
  const windowYears = latestYear === null ? [] : Array.from({ length: 5 }, (_, i) => latestYear - 4 + i);
  const coveredInWindow = windowYears.filter(year => coveredYears.includes(year));
  const bySession = new Map<Session, Question[]>();
  for (const q of questions) {
    const section = bySession.get(q.session) ?? [];
    section.push(q);
    bySession.set(q.session, section);
  }

  return {
    exam,
    name: EXAM_CONFIGS[exam].nameFull,
    questionCount: questions.length,
    latestYear,
    coveredYears,
    windowYears,
    coveredYearCount: coveredInWindow.length,
    sittingYearCount: windowYears.filter(year => sittings.some(s => s.year === year && s.kind === "sitting")).length,
    missingYears: windowYears.filter(year => !coveredYears.includes(year)),
    complete: coveredInWindow.length === 5,
    years: coveredYears.map(year => {
      const entries = sittings.filter(s => s.year === year);
      return {
        year,
        sittingCount: entries.filter(s => s.kind === "sitting").length,
        releaseCount: entries.filter(s => s.kind !== "sitting").length,
        questionCount: entries.reduce((count, s) => count + s.questionCount, 0),
      };
    }),
    sections: [...bySession].sort(([a], [b]) => a.localeCompare(b)).map(([session, section]) => {
      const entries = sittings.filter(s => Object.hasOwn(s.questionsBySession, session));
      const years = [...new Set(entries.map(s => s.year))];
      return {
        session,
        label: sessionLabel(section),
        questionCount: section.length,
        coveredYears: years,
        missingYears: windowYears.filter(year => !years.includes(year)),
        sittings: entries.map(s => ({ id: s.id, questionCount: s.questionsBySession[session] })),
      };
    }),
    sittings,
  };
}

type Coverage = ReturnType<typeof summarizeCoverage>;

const notes = [
  "公開サイトの年度別一覧と同じ演習対象を集計した。全区分で、各区分の最新収録年度から5年度以内に1問以上ある年度を数えた。年度が揃っていても全回・全問の収録を意味しない。",
  "年度は収録データの fiscalYear を優先した。同じ回や、複数年の記録から年度の付け方を確認できる年初の実施分は補完した。医師国家試験はサイトの一覧に合わせて実施年を使った。元の年・季節コードと実施日も JSON に残した。",
  "回次は出典の回番号を優先し、判別できる範囲で同じ回の科目をまとめた。回番号がなければ収録上の年・季節を使った。日程が複数日にまたがる試験を実施日だけで分割していない。",
  "実施回を特定できない公表問題・CBT公開版は資料として収録年度数に含め、実施回数と区別した。回数は収録データから分かる数で、実際の開催頻度は示さない。",
  "問題数は公開ID単位。別年度・別回に同一内容が収録されている場合は、それぞれの収録に含めた。",
];

function markdownCell(value: string) {
  return value.replaceAll("|", "\\|").replaceAll("\n", " ");
}

function renderMarkdown(exams: Coverage[], totals: { exams: number; complete: number; incomplete: number }) {
  const incomplete = exams.filter(exam => !exam.complete);
  const lines = [
    "# 直近5年度が揃っていない資格",
    "",
    `公開 ${totals.exams} 区分のうち、揃っていない区分は **${totals.incomplete}**、揃っている区分は **${totals.complete}**。`,
    "",
    "| 資格 | 収録年度数（直近5年度） | 欠けている年度 | 問題数（全年度） |",
    "| --- | ---: | --- | ---: |",
    ...incomplete.map(e => `| ${markdownCell(e.name)} (${e.exam}) | ${e.coveredYearCount} | ${e.missingYears.join("、") || "基準年度なし"} | ${e.questionCount} |`),
    "",
    "## 集計方法",
    "",
    ...notes.map(note => `- ${note}`),
    "",
    "## 全資格の収録年度・回",
    "",
    "科目コードと表示名の対応、実施日、元の収録年度と季節は [coverage.json](coverage.json) に記載。",
    "",
    "| 資格 | 年度 | 実施回数 | 公表版数 | 回・版ごとの科目と問題数 |",
    "| --- | ---: | ---: | ---: | --- |",
  ];
  for (const exam of exams) {
    for (const year of exam.years) {
      const entries = exam.sittings.filter(s => s.year === year.year).map(s => {
        const counts = Object.entries(s.questionsBySession).map(([code, count]) => `${code} ${count}問`).join("、");
        return `${s.label}（${counts}）`;
      });
      lines.push(`| ${exam.exam} | ${year.year} | ${year.sittingCount} | ${year.releaseCount} | ${markdownCell(entries.join(" ／ "))} |`);
    }
  }
  return lines.join("\n") + "\n";
}

async function main() {
  const { exams, questionsFor } = await loadPublicCorpus();
  const coverage = exams.map(exam => summarizeCoverage(exam, questionsFor(exam)));
  const complete = coverage.filter(exam => exam.complete).length;
  const totals = { exams: exams.length, complete, incomplete: exams.length - complete };
  const dir = join("reports", "frequency");
  await mkdir(dir, { recursive: true });
  await Promise.all([
    writeFile(join(dir, "coverage.json"), JSON.stringify({ totals, notes, exams: coverage }, null, 2) + "\n"),
    writeFile(join(dir, "coverage.md"), renderMarkdown(coverage, totals)),
  ]);
  console.log(`公開 ${totals.exams} 区分、5年度収録 ${complete} 区分、不足 ${totals.incomplete} 区分。`);
}

main().catch(error => { console.error(error); process.exitCode = 1; });
