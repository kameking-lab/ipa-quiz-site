import { ginouKenteiSchedules } from "./ginou-kentei-schedules";
import { DENKO2_2026_SKILL } from "@/lib/denko2/skill-entry";

interface ExamDateWindow {
  label: string;
  start: string;
  end?: string;
  alternative?: boolean;
}

export interface OfficialExamSchedule {
  name: string;
  sourceUrl: string;
  exams: readonly ExamDateWindow[];
  application?: { start: string; end: string };
  reservation?: { start: string; end: string };
  details?: readonly ExamDateWindow[];
  regional?: boolean;
}

const ipaSchedule = "https://www.ipa.go.jp/shiken/mousikomi/moushikomi.html";
const medicalSchedule = "https://www.mhlw.go.jp/kouseiroudoushou/shikaku_shiken/";

const days = (start: string, end?: string, label = "試験日"): ExamDateWindow => ({ label, start, end });
const application = (start: string, end: string) => ({ start, end });
const physicianApplication = application("2026-11-02", "2026-11-30");
const nursingApplication = application("2026-11-06", "2026-11-27");
const alliedHealthApplication = application("2026-12-14", "2027-01-04");
const medical = (round: number, path: string, exams: readonly ExamDateWindow[], registration?: OfficialExamSchedule["application"]): OfficialExamSchedule => ({
  name: `第${round}回`, sourceUrl: medicalSchedule + path, exams, application: registration,
});

const advancedIpa: OfficialExamSchedule = {
  name: "令和8年度後期",
  sourceUrl: ipaSchedule,
  exams: [
    days("2027-02-20", "2027-03-02", "科目A-1・A-2"),
    days("2027-03-16", "2027-03-28", "科目B-1・B-2"),
  ],
  application: application("2027-01-27", "2027-02-27"),
};

export const officialExamSchedules: Readonly<Partial<Record<string, OfficialExamSchedule>>> = {
  ...ginouKenteiSchedules,
  denko2: {
    name: "令和8年度下期",
    sourceUrl: DENKO2_2026_SKILL.scheduleUrl,
    exams: [{
      label: "技能試験", start: DENKO2_2026_SKILL.date, end: DENKO2_2026_SKILL.alternateDate, alternative: true,
    }],
    application: application("2026-08-17", "2026-09-03"),
  },
  denken3: {
    name: "令和8年度下期",
    sourceUrl: "https://www.shiken.or.jp/chief/upload/r08_T2_Examination_Guide1102.pdf",
    exams: [days("2027-02-04", "2027-02-28", "CBT"), days("2027-03-21", undefined, "筆記")],
    application: application("2026-11-09", "2026-11-26"),
    reservation: application("2026-12-07", "2027-01-07"),
  },
  fp1: {
    name: "1級学科",
    sourceUrl: "https://products.kinzai.or.jp/exam-fp/schedule/",
    exams: [days("2027-01-24")],
    application: application("2026-10-28", "2026-12-01"),
    details: [days("2026-12-24", undefined, "受検票ダウンロード開始")],
  },
  kaigo: {
    name: "第39回",
    sourceUrl: "https://www.sssc.or.jp/kaigo/tetsuzuki.html",
    exams: [days("2027-01-31")],
    application: application("2026-07-22", "2026-09-02"),
  },
  kisho: {
    name: "第67回",
    sourceUrl: "https://www.jmbsc.or.jp/jp/examination/examination-3.html",
    exams: [days("2027-01-31")],
    application: application("2026-11-16", "2026-12-04"),
  },
  ap: {
    name: "令和8年度後期",
    sourceUrl: ipaSchedule,
    exams: [days("2027-02-06", "2027-02-19", "科目A"), days("2027-03-03", "2027-03-15", "科目B")],
    application: application("2027-01-27", "2027-02-16"),
  },
  sc: {
    ...advancedIpa,
    exams: [advancedIpa.exams[0], days("2027-03-16", "2027-03-28", "科目B")],
  },
  pm: advancedIpa,
  db: advancedIpa,
  es: advancedIpa,
  au: advancedIpa,
  seishin: {
    name: "第29回",
    sourceUrl: "https://www.sssc.or.jp/seishin/tetsuzuki.html",
    exams: [days("2027-02-06", "2027-02-07")],
    application: application("2026-09-03", "2026-10-02"),
  },
  shakai: {
    name: "第39回",
    sourceUrl: "https://www.mhlw.go.jp/stf/newpage_75098.html",
    exams: [days("2027-02-07")],
    application: application("2026-09-03", "2026-10-02"),
  },
  "junkango-kansai": {
    name: "関西広域連合",
    sourceUrl: "https://www.kouiki-kansai.jp/material/files/group/12/R8_jyunkan_jyukenannai.pdf",
    exams: [days("2027-02-07")],
    application: application("2026-11-02", "2026-11-30"),
    regional: true,
  },
  "junkango-b": {
    name: "福島県",
    sourceUrl: "https://www.pref.fukushima.lg.jp/sec/21045d/kansenkangokango09.html",
    exams: [days("2027-02-16")],
    application: application("2026-11-09", "2026-11-13"),
    regional: true,
  },
  "junkango-saitama": {
    name: "埼玉県",
    sourceUrl: "https://www.pref.saitama.lg.jp/a0701/eiseishiken/zyunkanshiken/h30/goannai.html",
    exams: [days("2027-02-07")],
    application: application("2026-11-20", "2026-12-04"),
    regional: true,
  },
  "shika-ishi": medical(120, "shikaishi/index.html", [days("2027-01-30", "2027-01-31")], physicianApplication),
  ishi: medical(121, "ishi/index.html", [days("2027-02-06", "2027-02-07")], physicianApplication),
  josanshi: medical(110, "josanpu/index.html", [days("2027-02-11")], nursingApplication),
  hokenshi: medical(113, "hokenshi/index.html", [days("2027-02-12")], nursingApplication),
  kangoshi: medical(116, "kangoshi/index.html", [days("2027-02-14")], nursingApplication),
  "rinsho-kensagishi": medical(73, "rinshoukensagishi/index.html", [days("2027-02-17")], alliedHealthApplication),
  "shinryo-hoshasengishi": medical(79, "shinryouhoushasengishi/index.html", [days("2027-02-18")], alliedHealthApplication),
  "shino-kunrenshi": medical(57, "shinoukunrenshi/index.html", [days("2027-02-18")], alliedHealthApplication),
  yakuzaishi: medical(112, "yakuzaishi/index.html", [days("2027-02-20", "2027-02-21")], application("2027-01-04", "2027-01-14")),
  "rigaku-ryohoshi": medical(62, "rigakuryouhoushi/index.html", [
    days("2027-02-21", undefined, "筆記"), days("2027-02-22", undefined, "口述・実技（対象者）"),
  ], alliedHealthApplication),
  "sagyo-ryohoshi": medical(62, "sagyouryouhoushi/index.html", [
    days("2027-02-21", undefined, "筆記"), days("2027-02-22", undefined, "口述・実技（対象者）"),
  ], alliedHealthApplication),
  "kanri-eiyoshi": medical(41, "kanrieiyoushi/index.html", [days("2027-02-28")], application("2026-11-02", "2026-12-04")),
  "judo-seifukushi": medical(35, "judouseihukushi/index.html", [days("2027-03-07")], application("2026-12-21", "2027-01-13")),
  "rinsho-kogishi": {
    name: "第40回",
    sourceUrl: "https://jaame.or.jp/ce/exam.html",
    exams: [days("2027-03-07")],
    application: application("2026-12-01", "2026-12-18"),
  },
  hoikushi: {
    name: "令和9年前期",
    sourceUrl: "https://www.hoyokyo.or.jp/exam/",
    exams: [days("2027-04-17", "2027-04-18", "筆記"), days("2027-06-27", undefined, "実技")],
    application: application("2027-01-07", "2027-01-27"),
  },
};

/** A regional schedule or a window of possible days cannot identify this learner's exam day. */
export function singleOfficialExamDay(schedule: OfficialExamSchedule) {
  const [first] = schedule.exams;
  return !schedule.regional && schedule.exams.length === 1 && (!first.end || first.end === first.start) ? first.start : null;
}
