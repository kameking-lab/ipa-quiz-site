import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { POST as scoring } from "@/app/api/scoring/route";
import { POST as essayGrade } from "@/app/api/essay-grade/route";

const calls = vi.hoisted(() => ({
  getProvider: vi.fn(), resolveModel: vi.fn(), streamChat: vi.fn(), checkMonthlyCostCap: vi.fn(),
  recordAiCost: vi.fn(), prepareAiUsage: vi.fn(), consumeAiUsage: vi.fn(),
  checkAiNormalUse: vi.fn(), notifyOpsInBackground: vi.fn(),
}));
vi.mock("@/lib/ai/provider", () => ({
  resolveModel: calls.resolveModel,
  getProvider: calls.getProvider.mockResolvedValue({ name: "gemini", streamChat: calls.streamChat }),
}));
vi.mock("@/lib/ai/cost-guard", () => ({
  checkMonthlyCostCap: calls.checkMonthlyCostCap, recordAiCost: calls.recordAiCost,
}));
vi.mock("@/lib/ai/usage-server", () => ({
  prepareAiUsage: calls.prepareAiUsage, consumeAiUsage: calls.consumeAiUsage,
}));
vi.mock("@/lib/ai/normal-use-server", () => ({ checkAiNormalUse: calls.checkAiNormalUse }));
vi.mock("@/lib/notify/ops-alert", () => ({ notifyOpsInBackground: calls.notifyOpsInBackground }));

beforeEach(() => vi.stubGlobal("fetch", vi.fn().mockRejectedValue(new Error("Unexpected network request"))));
afterEach(() => {
  vi.unstubAllEnvs();
  vi.unstubAllGlobals();
});

describe.each([
  { endpoint: "scoring", post: scoring, error: "scoring_retired" },
  { endpoint: "essay-grade", post: essayGrade, error: "essay_grading_retired" },
])("$endpoint", ({ post, error }) => {
  it.each(["false", "true"])("returns 410 without AI, quota, costs or alerts (rollout=%s)", async rollout => {
    vi.stubEnv("AI_QUOTA_ROLLOUT", rollout);
    const response = await post();
    expect(response.status).toBe(410);
    expect(await response.json()).toEqual({ error });
    expect(response.headers.has("X-Provider")).toBe(false);
    for (const call of Object.values(calls)) expect(call).not.toHaveBeenCalled();
    expect(fetch).not.toHaveBeenCalled();
  });
});
