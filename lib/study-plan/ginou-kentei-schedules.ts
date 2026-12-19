import { QUALIFICATION_CATALOG } from "@/lib/qualifications/catalog";
import { ginouKentei } from "@/lib/qualifications/ginou-kentei";
import type { OfficialExamSchedule } from "./official-exam-schedules";

// 令和8年度後期の学科試験。職種が同じでも級によって実施日が異なる。
const javada = [
  { date: "2027-01-24", grades: ["1級", "2級"], occupations: [
    "金属溶解", "鍛造", "機械検査", "婦人子供服製造", "紳士服製造",
    "ハム・ソーセージ・ベーコン製造", "ガラス施工", "金属材料試験",
  ] },
  { date: "2027-01-24", grades: ["1級", "2級", "3級"], occupations: [
    "シーケンス制御", "内燃機関組立て", "配管", "型枠施工",
  ] },
  { date: "2027-01-24", grades: ["3級"], occupations: [
    "電気機器組立て",
  ] },
  { date: "2027-01-31", grades: ["特級"], occupations: [
    "鋳造", "金属熱処理", "機械加工", "非接触除去加工", "金属プレス加工",
    "めつき", "仕上げ", "機械検査", "ダイカスト", "電子機器組立て",
    "電気機器組立て", "半導体製品製造", "プリント配線板製造", "光学機器製造", "内燃機関組立て",
    "空気圧装置組立て", "建設機械整備", "婦人子供服製造", "紳士服製造", "プラスチック成形",
  ] },
  { date: "2027-01-31", grades: ["特級", "1級", "2級"], occupations: [
    "金型製作", "工場板金", "自動販売機調整", "油圧装置調整", "パン製造",
  ] },
  { date: "2027-01-31", grades: ["1級", "2級"], occupations: [
    "さく井", "鉄道車両製造・整備", "農業機械整備", "紙器・段ボール箱製造", "製本",
    "強化プラスチック成形", "みそ製造", "厨房設備施工", "防水施工", "カーテンウォール施工",
  ] },
  { date: "2027-01-31", grades: ["1級", "2級", "3級"], occupations: [
    "時計修理", "冷凍空気調和機器施工", "和裁", "機械・プラント製図",
  ] },
  { date: "2027-01-31", grades: ["3級"], occupations: [
    "造園", "家具製作", "貴金属装身具製作",
  ] },
  { date: "2027-01-31", grades: ["単一等級"], occupations: [
    "製麺", "エーエルシーパネル施工", "バルコニー施工",
  ] },
  { date: "2027-02-03", grades: ["1級", "2級"], occupations: [
    "舞台機構調整",
  ] },
  { date: "2027-02-07", grades: ["1級", "2級"], occupations: [
    "金属ばね製造", "ロープ加工", "半導体製品製造", "光学機器製造", "空気圧装置組立て",
    "縫製機械整備", "プリプレス", "菓子製造", "コンクリート圧送施工", "樹脂接着剤注入施工",
    "自動ドア施工", "塗装",
  ] },
  { date: "2027-02-07", grades: ["1級", "2級", "3級"], occupations: [
    "プリント配線板製造", "プラスチック成形", "建築大工", "かわらぶき", "鉄筋施工",
    "電気製図", "広告美術仕上げ",
  ] },
  { date: "2027-02-07", grades: ["3級"], occupations: [
    "機械加工", "機械検査", "電子機器組立て", "テクニカルイラストレーション", "写真",
  ] },
  { date: "2027-02-07", grades: ["単一等級"], occupations: [
    "電子回路接続",
  ] },
];

const maintenanceDates = new Map([
  ["特級", "2027-01-10"],
  ["1級", "2027-01-10"],
  ["2級", "2026-12-13"],
  ["3級", "2027-01-10"],
]);

function buildSchedules() {
  const schedules: Record<string, OfficialExamSchedule> = {};
  for (const { examCode, fullName, status } of QUALIFICATION_CATALOG) {
    if (!examCode || status !== "live") continue;
    const skill = ginouKentei(fullName);
    if (!skill) continue;
    const { occupation, grade } = skill;
    const maintenance = occupation === "機械保全";
    const start = maintenance
      ? maintenanceDates.get(grade)
      : javada.find(row => row.grades.includes(grade) && row.occupations.includes(occupation))?.date;
    if (!start) continue;
    schedules[examCode] = {
      name: maintenance ? "令和8年度第2回" : "令和8年度後期",
      sourceUrl: maintenance
        ? "https://www.kikaihozenshi.jp/pdf/2026_kikaihozen_kentei_kouji.pdf"
        : "https://www.javada.or.jp/jigyou/gino/giken_nittei.html",
      exams: [{ label: "学科試験", start }],
    };
  }
  return schedules;
}

export const ginouKenteiSchedules = buildSchedules();
