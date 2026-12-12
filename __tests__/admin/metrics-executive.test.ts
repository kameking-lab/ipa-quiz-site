// @vitest-environment node
import { PGlite } from "@electric-sql/pglite";
import { readFileSync } from "node:fs";
import { afterAll, afterEach, beforeAll, beforeEach, expect, it, vi } from "vitest";
import { formatExecutiveMetrics, readExecutiveMetrics } from "@/lib/admin/metrics/executive";
import { recordGuestPracticeLimit } from "@/lib/admin/metrics/executive-kv";
import { observeStripeMetric } from "@/lib/admin/metrics/executive-stripe";
import { qualificationFromReturn } from "@/lib/admin/metrics/executive-qualification";
import { withSignupQualification } from "@/lib/billing/quiz-return";
import { EXAM_CATALOG } from "@/lib/exam-library-catalog";
import { qualificationHubForEntry } from "@/lib/exam-qualification-hubs";

const diverPaper = EXAM_CATALOG.find(row => row.subject === "潜水士")!;
const diver = diverPaper.group + "-潜水士";

const pg = new PGlite();
vi.mock("@/lib/db/prisma", () => ({ prisma: {
  $queryRaw: async (strings: TemplateStringsArray, ...params: unknown[]) => {
    const sql = strings.reduce((result, part, i) => result + (i === 0 ? "" : `$${i}`) + part, "");
    return (await pg.query(sql, params)).rows;
  },
} }));

beforeAll(async () => {
  for (const schema of ["migrations/20260419000000_init/migration.sql", "subscription-schema.sql", "appstore-notification-schema.sql"]) {
    await pg.exec(readFileSync(`prisma/${schema}`, "utf8"));
  }
  await pg.exec(`INSERT INTO "User" (id, "updatedAt") VALUES ('one',NOW()),('two',NOW()),('three',NOW());
    INSERT INTO "StudyRecord" (id,"userId","questionId",correct,"answeredAt") VALUES
      ('1','one','q1',true,'2026-12-01 14:59:59.999'),
      ('2','one','q1',true,'2026-12-01 15:00:00'),
      ('3','one','q2',true,'2026-12-01 15:01:00'),
      ('4','two','q1',true,'2026-12-01 14:59:00'),
      ('5','two','q1',true,'2026-12-03 15:00:00'),
      ('6','three','q1',true,'2026-11-30 14:59:59.999'),
      ('7','three','q2',true,'2026-12-01 14:59:59.999'),
      ('8','one','q3',true,'2026-12-08 14:59:59.999'),
      ('9','two','q3',true,'2026-12-31 15:00:00');
    INSERT INTO appstore_notification (notification_uuid,notification_type,subtype,bundle_id,environment,
      signed_date,purchase_date,is_trial,price,currency,transaction_reason) VALUES
      ('1','SUBSCRIBED','INITIAL_BUY','jp.kakomon-ai.app','Production',NOW(),'2026-11-30 15:00Z',true,0,'JPY','PURCHASE'),
      ('2','DID_RENEW',NULL,'jp.kakomon-ai.app','Production',NOW(),'2026-12-01 14:59Z',false,980000,'JPY','RENEWAL'),
      ('3','DID_RENEW',NULL,'jp.kakomon-ai.app','Production',NOW(),'2026-12-01 14:59Z',false,9990,'USD','RENEWAL'),
      ('4','DID_RENEW',NULL,'jp.kakomon-ai.app','Sandbox',NOW(),'2026-12-01 14:59Z',false,980000,'JPY','RENEWAL'),
      ('5','DID_RENEW',NULL,'com.kamekinglab.printapp','Production',NOW(),'2026-12-01 14:59Z',false,980000,'JPY','RENEWAL'),
      ('6','REFUND',NULL,'jp.kakomon-ai.app','Production',NOW(),'2026-12-01 14:59Z',false,980000,'JPY','PURCHASE');`);
  const account = {
    grants: { "2026-12-01": Array.from({ length: 10 }, (_, i) => `q${i}`) },
    invoices: { in_one: { subscriptionId: "sub_one", paid: true, payments: [{ amount: 980 }] } },
    contracts: { sub_one: { signupId: "order" }, sub_reused_card: { signupId: "order", trialRevoked: true } },
    signups: { order: { state: "attached", returnTo: "/quiz?exam=fe&question=private-question", trialDays: 7 } },
  };
  await pg.query(`INSERT INTO billing_subscription_account VALUES
    ('one','stripe-live','live',$1::jsonb),('two','stripe-live','other',$1::jsonb),('three','stripe-test','live',$1::jsonb)`, [JSON.stringify(account)]);
  await pg.exec(`INSERT INTO billing_subscription_identity (user_id,mode,source_instance,kind,provider_id) VALUES
    ('one','stripe-live','live','invoice','in_one'),('one','stripe-live','live','subscription','sub_one'),
    ('one','stripe-live','live','subscription','sub_reused_card');`);
});
afterAll(async () => { await pg.close(); });
beforeEach(() => {
  vi.stubEnv("DATABASE_URL", "unused");
  vi.stubEnv("BILLING_SOURCE_INSTANCE", "live");
  vi.stubEnv("KV_REST_API_URL", "https://kv.invalid");
  vi.stubEnv("KV_REST_API_TOKEN", "token");
  vi.stubEnv("VERCEL_ENV", "production");
  vi.stubEnv("AUTH_SECRET", "test-secret");
  vi.stubEnv("POSTHOG_HOST", "https://posthog.invalid");
  vi.stubEnv("POSTHOG_API_KEY", "query-token");
  vi.stubEnv("POSTHOG_PROJECT_ID", "1");
});
afterEach(() => { vi.unstubAllGlobals(); vi.unstubAllEnvs(); vi.restoreAllMocks(); });

it("reports unique accounts and exact JST return days, including immature cohorts", async () => {
  const fetchMock = vi.fn(async (url: string, init: RequestInit) => {
    if (url === "https://posthog.invalid/api/projects/1/query/") {
      const { query } = JSON.parse(String(init.body));
      expect(query.kind).toBe("HogQLQuery");
      expect(query.query).toContain("event = 'page_view'");
      expect(query.query).toContain("GROUP BY distinct_id");
      expect(query.query).toContain("min(toDate(toTimeZone(timestamp, 'Asia/Tokyo')))");
      expect(query.query).toContain("addDays(first_visit, 30)");
      return Response.json({ results: [["2026-12-01", "4", "3", "0", "1"]] });
    }
    const commands: string[][] = JSON.parse(String(init.body));
    const stripe = [
      JSON.stringify({ qualification: "fe", kind: "payment", amount: 980 }),
      JSON.stringify({ qualification: "fe", kind: "trial", amount: 0 }),
      JSON.stringify({ qualification: "unknown", kind: "payment", amount: 980 }),
      JSON.stringify({ qualification: diver, kind: "payment", amount: 980 }),
    ];
    return Response.json(commands.map(([command, key]) => {
      const hasRecords = key.endsWith("12-01");
      if (command !== "SCARD") return { result: hasRecords ? stripe : [] };
      if (!hasRecords) return { result: 0 };
      return { result: key.includes(":device:") ? 3 : 2 };
    }));
  });
  vi.stubGlobal("fetch", fetchMock);
  const report = await readExecutiveMetrics(["2026-12-01", "2026-12-02"], ["2026-12-01", "2026-12-02"], "2026-12-08");
  expect(report.sources).toEqual({ guest: true, accounts: true, retention: true, webRetention: true, stripe: true, appStore: true });
  expect(report.practice).toEqual([{ day: "2026-12-01", guest: 2, device: 3, accounts: 1 }, { day: "2026-12-02", guest: null, device: null, accounts: 0 }]);
  expect(report.retention.slice(0, 3)).toEqual([
    { day: "2026-12-01", offset: 1, cohort: 2, returned: 1 },
    { day: "2026-12-01", offset: 7, cohort: 2, returned: 1 },
    { day: "2026-12-01", offset: 30, cohort: 2, returned: null },
  ]);
  const output = formatExecutiveMetrics(report, ["2026-12-01", "2026-12-02"]);
  expect(output).toContain("| 2026-12-01 | 2 | 50.0%（1/2） | 50.0%（1/2） | 観測待ち |");
  expect(output).toContain("| 2026-12-01 | 4 | 75.0%（3/4） | 0.0%（0/4） | 観測待ち |");
  expect(output).toContain("| 2026-12-02 | 0 | 対象なし | 対象なし | 対象なし |");
  expect(report.stripe[0].qualifications).toHaveLength(3);
  expect(report.stripe[0].qualifications).toEqual(expect.arrayContaining([
    { qualification: "fe", payments: 1, grossJPY: 980, trials: 1 },
    { qualification: "unknown", payments: 1, grossJPY: 980, trials: 0 },
    { qualification: diver, payments: 1, grossJPY: 980, trials: 0 },
  ]));
  expect(report.appStore[0].observations).toEqual({ day: "2026-12-01", trials: 1, pricedNotifications: 1, otherNotifications: 1, priceJPY: 980 });
  const matured = await readExecutiveMetrics(["2026-12-01"], ["2026-12-01"], "2026-12-31");
  expect(matured.retention[2]).toMatchObject({ offset: 30, cohort: 2, returned: 0 });
  expect(matured.webRetention[2]).toMatchObject({ offset: 30, cohort: 4, returned: 1 });
});

it("reports a failed PostHog source without zeroing the independent synced-answer cohorts", async () => {
  vi.stubGlobal("fetch", vi.fn(async () => new Response(null, { status: 503 })));
  const report = await readExecutiveMetrics(["2026-12-01"], ["2026-12-01"], "2026-12-31");
  expect(report.sources.webRetention).toBe(false);
  expect(report.webRetention).toEqual([]);
  expect(report.retention[0]).toMatchObject({ offset: 1, cohort: 2, returned: 1 });
});

it("records only verified JPY allocations and trial starts, with daily pseudonymous deduplication keys", async () => {
  const writes: string[][] = [];
  vi.stubGlobal("fetch", vi.fn(async (_url: string, init: RequestInit) => {
    const [command]: string[][] = JSON.parse(String(init.body));
    writes.push(command);
    return Response.json([{ result: 1 }]);
  }));
  vi.spyOn(Date, "now").mockReturnValue(Date.parse("2026-12-02T00:00:00Z"));
  const occurred = Date.parse("2026-12-01T14:59:59Z") / 1000;
  const paid = (amount_paid: number) => ({ type: "invoice.paid", data: { object: {
    id: "in_one", livemode: true, status: "paid", currency: "jpy", amount_paid, status_transitions: { paid_at: occurred },
  } } });
  await observeStripeMetric("live", paid(980));
  await observeStripeMetric("live", paid(980));
  await observeStripeMetric("live", paid(0));
  await observeStripeMetric("live", paid(999));
  await observeStripeMetric("other", paid(980));
  const trial = (id: string) => ({ type: "customer.subscription.created", data: { object: {
    id, livemode: true, status: "trialing", trial_start: occurred, trial_end: occurred + 604800,
  } } });
  await observeStripeMetric("live", trial("sub_one"));
  await observeStripeMetric("live", trial("sub_reused_card"));
  expect(writes).toHaveLength(3);
  await recordGuestPracticeLimit("raw-guest", null, occurred * 1000);
  await recordGuestPracticeLimit("raw-guest", null, occurred * 1000);
  await recordGuestPracticeLimit(null, "raw-device", occurred * 1000);
  await recordGuestPracticeLimit(null, "raw-device", occurred * 1000);
  await recordGuestPracticeLimit("raw-guest", null, (occurred + 1) * 1000);

  expect(writes).toHaveLength(8);
  expect(writes[0]).toEqual(writes[1]);
  expect(writes[0][1]).toContain("HSETNX");
  expect(writes[0][3]).toMatch(/stripe:live:2026-12-01$/);
  expect(writes[0][4]).toMatch(/^[a-f0-9]{64}$/);
  expect(JSON.parse(writes[0][5])).toEqual({ qualification: "fe", kind: "payment", amount: 980 });
  expect(JSON.parse(writes[2][5])).toEqual({ qualification: "fe", kind: "trial", amount: 0 });
  expect(writes[3]).toEqual(writes[4]);
  expect(writes[3][1]).toContain("SADD");
  expect(writes[3][3]).toContain(":practice:cookie:2026-12-01");
  expect(writes[5]).toEqual(writes[6]);
  expect(writes[5][3]).toContain(":practice:device:2026-12-01");
  expect(writes[3][4]).not.toEqual(writes[7][4]);
  expect(JSON.stringify(writes)).not.toMatch(/raw-guest|raw-device|in_one|sub_one|sub_reused_card|private-question/);
});

it("resolves catalog subjects, mixed exercise questions, and listening return paths", () => {
  for (const entry of EXAM_CATALOG.filter(entry => !qualificationHubForEntry(entry))) {
    expect(qualificationFromReturn("/e-learning/exams/" + entry.id, null)).toBe(entry.group + "-" + entry.subject);
  }
  expect(qualificationFromReturn("/quiz/today?plan=batch&question=" + diverPaper.id + "-q1", null)).toBe(diver);
  expect(qualificationFromReturn("/quiz/today?plan=batch&question=fe-2023h-am-q1", null)).toBe("fe");
  expect(qualificationFromReturn("/quiz?mode=search&question=jidosha-2026-first-2-chassis-q1", null)).toBe("jidosha-2-chassis");
  expect(qualificationFromReturn(withSignupQualification("/quiz/today?plan=batch", diver), "fp2")).toBe(diver);
  expect(qualificationFromReturn("/e-learning/exams/qualifications/dai-2-shu-eisei-kanrisha", null)).toBe("eisei2");
  expect(qualificationFromReturn("/fp2", null)).toBe("fp2");
  expect(qualificationFromReturn("/quiz/today?plan=batch&signupQualification=private-value", null)).toBe("unknown");
});
