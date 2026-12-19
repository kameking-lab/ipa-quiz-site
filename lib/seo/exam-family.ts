import { publicExamLabel } from "@/lib/exam-naming/history";
import { getQualificationByExamCode } from "@/lib/qualifications/catalog";
import { ginouKentei } from "@/lib/qualifications/ginou-kentei";
import { qualificationGroupMember } from "@/lib/qualifications/groups";
import type { ExamCode } from "@/lib/questions/types";
import { getAvailableExams } from "./exam-meta";

function stem(code: string) {
  return code.replace(/-?(jun)?\d+(plus)?$/, "");
}

// Same code prefix, unrelated qualification (管理業務主任者 / 管理栄養士).
const UNRELATED_PREFIX = new Set<string>(["kanri-eiyoshi"]);

function familyKey(code: ExamCode, stems: Set<string>) {
  if (UNRELATED_PREFIX.has(code)) return code;
  const member = qualificationGroupMember(code);
  if (member) return member.group.name;
  const fullName = getQualificationByExamCode(code)?.fullName ?? "";
  const skill = ginouKentei(fullName);
  if (skill) return skill.occupation;
  if (code === "kikai-hozen" || fullName.startsWith("機械保全技能検定")) return "機械保全";

  let key = stem(code);
  if (key.endsWith("p") && stems.has(key.slice(0, -1))) key = key.slice(0, -1);
  const prefix = key.split("-")[0];
  return stems.has(prefix) ? prefix : key;
}

export function examFamilyLabel(code: ExamCode) {
  return getQualificationByExamCode(code)?.shortName || publicExamLabel(code);
}

function gradeRank(code: ExamCode) {
  const label = examFamilyLabel(code).normalize("NFKC");
  if (label.includes("特級")) return 0;
  const grade = /(準)?(\d+)級/.exec(label);
  return grade ? Number(grade[2]) * 2 + (grade[1] ? 1 : 0) : Number.MAX_SAFE_INTEGER;
}

function indexFamilies() {
  const exams = getAvailableExams();
  const stems = new Set(exams.map(stem));
  const families = new Map<string, ExamCode[]>();
  const byExam = new Map<ExamCode, ExamCode[]>();
  for (const exam of exams) {
    const key = familyKey(exam, stems);
    const members = families.get(key) ?? [];
    members.push(exam);
    families.set(key, members);
    byExam.set(exam, members);
  }
  for (const members of families.values()) {
    members.sort((a, b) => gradeRank(a) - gradeRank(b) || a.localeCompare(b, "en"));
  }
  return byExam;
}

let families: ReturnType<typeof indexFamilies> | undefined;

export function examFamily(exam: ExamCode): readonly ExamCode[] {
  families ??= indexFamilies();
  return families.get(exam) ?? [];
}

export function nearbyExamFamily(exam: ExamCode) {
  const members = examFamily(exam);
  const limit = 12;
  const start = Math.max(0, Math.min(members.indexOf(exam) - limit / 2, members.length - limit));
  return members.slice(start, start + limit);
}
