import source from "@/data/questions/denko2/skills-draft.json";
import { DENKO2_ARCHIVED_SKILLS } from "@/data/questions/denko2/skill-archive";
import candidates2026 from "@/data/questions/denko2/skill-archive/2026-07-18.json";

export interface Denko2SkillProblem {
  id: string;
  year: number;
  season: "first" | "second";
  date: string;
  day: "saturday" | "sunday";
  number: number;
  questionPdfUrl: string;
  answerPdfUrl: string;
  questionPdfSha256: string;
  answerPdfSha256: string;
  instructionText: string;
  materialsText: string;
  conditionsText: string;
  diagramNotesText: string;
  diagramImage: string;
  secondFigureImage: string | null;
  answerConceptImage: string;
  answerWiringImage: string;
  answerExampleImage: string;
  defectCriteriaUrl: string;
}

export const DENKO2_2026_SKILL_PROBLEMS: readonly Denko2SkillProblem[] = candidates2026 as Denko2SkillProblem[];

/** Callers must enforce the exam release gate. */
export const DENKO2_SKILL_PROBLEMS: Denko2SkillProblem[] = [
  ...source as Denko2SkillProblem[],
  ...DENKO2_ARCHIVED_SKILLS as Denko2SkillProblem[],
];

function skillPdfPair(problem: Denko2SkillProblem): string {
  return `${problem.questionPdfSha256}:${problem.answerPdfSha256}`;
}

const canonicalSkillsByPdfPair = new Map<string, Denko2SkillProblem>();
for (const problem of DENKO2_SKILL_PROBLEMS) {
  const pair = skillPdfPair(problem);
  const representative = canonicalSkillsByPdfPair.get(pair);
  // The IDs begin with the sitting date. Keep the earliest URL for each pair.
  if (!representative || problem.id < representative.id) {
    canonicalSkillsByPdfPair.set(pair, problem);
  }
}

export function getCanonicalSkillProblem(problem: Denko2SkillProblem): Denko2SkillProblem {
  return canonicalSkillsByPdfPair.get(skillPdfPair(problem)) ?? problem;
}

export const DENKO2_CANONICAL_SKILL_PROBLEMS = DENKO2_SKILL_PROBLEMS.filter(
  problem => getCanonicalSkillProblem(problem).id === problem.id,
);

export function getSkillProblem(id: string): Denko2SkillProblem | undefined {
  return DENKO2_SKILL_PROBLEMS.find((item) => item.id === id);
}

export function getSkillNeighbors(problem: Denko2SkillProblem) {
  const sameDay = DENKO2_SKILL_PROBLEMS.filter((item) => item.date === problem.date);
  const index = sameDay.findIndex((item) => item.id === problem.id);
  return { previous: sameDay[index - 1], next: sameDay[index + 1] };
}

export function skillDateLabel(problem: Denko2SkillProblem): string {
  return `${problem.year}年${problem.season === "first" ? "上期" : "下期"}・${problem.date}（${problem.day === "saturday" ? "土" : "日"}）`;
}

/** Select only checks that the official supplied materials and conditions require. */
export function getSkillDefectChecks(problem: Denko2SkillProblem): string[] {
  const material = problem.materialsText;
  const conditions = problem.conditionsText;
  const checks = [
    "完成させ、配線・器具の配置、電線の種類と寸法を問題図に合わせたか（欠陥基準1・2）。",
    "誤接続・誤結線がなく、施工条件で指定された電線色と極性を守ったか（同3・4）。",
    "ケーブル外装・絶縁被覆・心線に欠陥となる傷を付けていないか（同5）。",
  ];
  if (/リングスリーブ/.test(material + conditions)) {
    checks.push("リングスリーブの種類と刻印は電線の組合せに合うか。圧着マークが欠けず、上から見て全ての心線端が見えるか（同6）。");
  }
  if (/差込形コネクタ/.test(material + conditions)) {
    checks.push("差込形コネクタの先端側から心線が見え、下端側から心線が露出していないか（同7）。");
  }
  if (/ランプレセプタクル|引掛シーリング|コンセント|端子台|配線用遮断器/.test(material)) {
    checks.push("器具の端子に電線を確実に結線し、心線を露出させ過ぎていないか（同8）。");
  }
  if (/金属管|ねじなし電線管|ねじなしボックスコネクタ/.test(material + conditions)) {
    checks.push("金属管・コネクタ・絶縁ブッシングを指定の位置に取り付け、管が抜けず、止めねじをねじ切ったか（同9）。");
    if (!/電気的に接続することは省略/.test(problem.instructionText)) {
      checks.push("ボンド工事が指定されている場合は、指定のボンド線を所定の位置に固定したか（同9）。");
    }
  }
  if (/合成樹脂製可とう電線管|PF管/.test(material + conditions)) {
    checks.push("可とう電線管とコネクタ・ボックスが指定の位置で確実につながっているか（同10）。");
  }
  if (/取付枠/.test(material + conditions)) {
    checks.push("取付枠の向きと器具の取り付け位置・固定が施工条件どおりか（同11）。");
  }
  if (/ゴムブッシング/.test(material)) {
    checks.push("ケーブルを通すボックスの穴に、穴径と合うゴムブッシングを取り付けたか（同12）。");
  }
  checks.push("支給品以外の材料や不要な追加工事がなく、器具を破損していないか（同12）。");
  return checks;
}
