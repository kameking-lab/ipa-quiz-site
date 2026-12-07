import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { examDateNotifications, isExamDateReminderId, type ExamDateEvent } from "../shared/exam-date-reminders";
import { changeExamDateReminders, readExamDateReminders, selectExamDateQualification, selectFirstPlanQualification, startExamDateReminders } from "../src/exam-date-reminders";

const mocks = vi.hoisted(() => ({
  addListener: vi.fn(), check: vi.fn(), request: vi.fn(), get: vi.fn(), set: vi.fn(), fetch: vi.fn(), sync: vi.fn(),
}));
vi.mock("@capacitor/app", () => ({ App: { addListener: mocks.addListener } }));
vi.mock("@capacitor/local-notifications", () => ({ LocalNotifications: { checkPermissions: mocks.check, requestPermissions: mocks.request } }));
vi.mock("@capacitor/preferences", () => ({ Preferences: { get: mocks.get, set: mocks.set } }));
vi.mock("../src/qualification-platform", () => ({ fetchQualificationSchedules: mocks.fetch }));
vi.mock("../src/study-reminders", () => ({ supportsStudyReminders: () => true, syncExamDateNotifications: mocks.sync }));
vi.mock("../src/study-widget", () => ({ supportsStudyWidget: () => true }));

const clock = new Date("2026-12-07T00:00:00+09:00");
const deadline: ExamDateEvent = { kind: "deadline", startDay: "2026-12-11", validUntil: "2027-01-01",
  qualificationId: "care-worker", id: "deadline", title: "介護福祉士 申込締切" };
const exam: ExamDateEvent = { ...deadline, kind: "exam", id: "exam", startDay: "2026-12-13", title: "介護福祉士 試験日" };

beforeEach(() => {
  vi.resetAllMocks();
  vi.useFakeTimers({ toFake: ["Date"] });
  vi.setSystemTime(clock);
  vi.stubGlobal("window", new EventTarget());
  vi.stubGlobal("navigator", { onLine: true });
  let value: string | null = null;
  mocks.get.mockImplementation(async () => ({ value }));
  mocks.set.mockImplementation(async (setting: { value: string }) => { value = setting.value; });
  mocks.addListener.mockResolvedValue({ remove: vi.fn() });
  mocks.check.mockResolvedValue({ display: "granted" });
  mocks.fetch.mockResolvedValue([deadline, exam]);
});

afterEach(() => { vi.useRealTimers(); vi.unstubAllGlobals(); });

it("schedules two deadline notices and one exam notice at 9 AM JST with isolated IDs", () => {
  const notices = examDateNotifications([deadline, exam, deadline], clock);
  expect(notices.map(item => [item.body, item.schedule.at.toISOString()])).toEqual([
    ["申込締切まであと3日です。", "2026-12-08T00:00:00.000Z"],
    ["明日は申込締切です。", "2026-12-10T00:00:00.000Z"],
    ["明日は試験日です。", "2026-12-12T00:00:00.000Z"],
  ]);
  expect(notices.every(item => isExamDateReminderId(item.id) && !item.schedule.repeats)).toBe(true);
  expect(isExamDateReminderId(11003)).toBe(false);
  expect(isExamDateReminderId(12000)).toBe(false);
});

it("skips past slots and stale sources while reserving future confirmed dates", () => {
  const exactlyNine = new Date("2026-12-08T09:00:00+09:00");
  expect(examDateNotifications([{ ...deadline, validUntil: "2026-12-09" }, exam], exactlyNine)
    .map(item => item.body)).toEqual(["明日は申込締切です。", "明日は試験日です。"]);
  expect(examDateNotifications([{ ...exam, validUntil: "2026-12-06" }], clock)).toEqual([]);
});

it("never prompts at startup and asks just once after a qualification is selected", async () => {
  mocks.check.mockResolvedValue({ display: "prompt" });
  mocks.request.mockResolvedValue({ display: "denied" });
  const stop = startExamDateReminders(vi.fn());
  await vi.waitFor(() => expect(mocks.sync).toHaveBeenCalledWith([]));
  expect(mocks.request).not.toHaveBeenCalled();
  await selectFirstPlanQualification("kaigo");
  await selectExamDateQualification("care-worker");
  expect(mocks.request).toHaveBeenCalledOnce();
  expect(mocks.fetch).not.toHaveBeenCalled();
  stop();
});

it("uses only the selected qualification and cancels its notices when disabled", async () => {
  await selectExamDateQualification("care-worker");
  expect(mocks.fetch).toHaveBeenCalledWith(expect.objectContaining({ id: "care-worker" }));
  expect(mocks.sync).toHaveBeenLastCalledWith(examDateNotifications([deadline, exam], clock));
  await changeExamDateReminders(false);
  expect(mocks.sync).toHaveBeenLastCalledWith([]);
  expect(await readExamDateReminders()).toMatchObject({ enabled: false });
  await selectFirstPlanQualification("takken");
  expect(mocks.fetch).toHaveBeenCalledOnce();
});

it("ignores an in-flight schedule response after disabling notices", async () => {
  let resolve!: (events: ExamDateEvent[]) => void;
  mocks.fetch.mockImplementation(() => new Promise<ExamDateEvent[]>(done => { resolve = done; }));
  const selection = selectExamDateQualification("care-worker");
  await vi.waitFor(() => expect(mocks.fetch).toHaveBeenCalledOnce());
  await changeExamDateReminders(false);
  const scheduled = mocks.sync.mock.calls.length;
  resolve([deadline, exam]);
  await selection;
  expect(mocks.sync).toHaveBeenCalledTimes(scheduled);
  expect(mocks.sync).toHaveBeenLastCalledWith([]);
});
