import { expect, it } from "vitest";
import { paywallCountdown } from "@/lib/billing/paywall-countdown";
import fallback from "@/lib/home/featured-official.json";
import { fallbackSessions, parseRegistration } from "@/lib/study-plan/schedule";

const today = "2026-12-11";
const session = { id: "next", label: "次回", scheduleStatus: "official", sourceUrl: "https://example.com/", examDate: "2027-01-03" };
const sessions = (changes: object = {}) => parseRegistration({ id: "sa", sessions: [{ ...session, ...changes }] }, "sa");

it("counts down to the learner's chosen date, then the published single-day exam", () => {
  expect(paywallCountdown("kaigo", today, "2027-01-03")?.days).toBe(23);
  expect(paywallCountdown("kaigo", today)?.days).toBe(51);
  expect(paywallCountdown("sa", today, undefined, sessions())?.days).toBe(23);
  expect(paywallCountdown("kaigo", "2027-01-31")?.days).toBe(0);
});
it("stays quiet for past, distant, regional and ambiguous dates", () => {
  expect(paywallCountdown("kaigo", "2027-02-01")).toBeNull();
  expect(paywallCountdown("kaigo", "2026-12-01")).toBeNull();
  expect(paywallCountdown("kaigo", "2026-12-02")?.days).toBe(60);
  expect(paywallCountdown("denko2", today, undefined, sessions())).toBeNull();
  expect(paywallCountdown("junkango-kansai", today, undefined, sessions())).toBeNull();
  expect(paywallCountdown(null, today, "2027-01-03")).toBeNull();
  expect(paywallCountdown("sa", today, undefined, [...sessions(), ...sessions({ examDate: "2027-01-04" })])).toBeNull();
});
it.each([{ datePrecision: "month" }, { datePrecision: "unknown" }, { scheduleStatus: "tentative" },
  { examDateEnd: "2027-01-09" }, { examPhaseWindows: [{ label: "科目A", start: "2027-01-03", end: "2027-01-09" }] }])(
  "omits imprecise API schedules (%j)", changes => {
    expect(paywallCountdown("sa", today, undefined, sessions(changes))).toBeNull();
  });

it("does not infer a hazardous-materials candidate's exam date from the last Tokyo sitting", () => {
  const regional = fallbackSessions("kikenbutsu-kou", fallback);
  expect(regional.filter(s => s.examDate && s.examDate >= today)).toMatchObject([{ label: "東京", examDate: "2027-02-07" }]);
  expect(paywallCountdown("kikenbutsu-kou", today, null, regional)).toBeNull();
  expect(paywallCountdown("kikenbutsu-kou", today, "2027-02-07", regional)?.days).toBe(58);
});
