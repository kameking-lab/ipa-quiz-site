import { expect, it, vi } from "vitest";
import { GET } from "@/app/api/v1/exams/route";
import { checkRateLimit } from "@/lib/rate-limit/server";

vi.mock("@/lib/rate-limit/server", () => ({
  checkRateLimit: vi.fn(),
  getClientIp: () => "127.0.0.1",
}));
vi.mock("@/lib/questions/get-questions", () => ({
  getQuestionCountsByExam: () => ({}),
  getQuestionsForExam: () => [],
  getRegisteredExamCodes: () => [],
}));

it.each([true, false])("keeps caller-specific quota headers private (allowed=%s)", async ok => {
  const remaining = ok ? 3 : 0;
  vi.mocked(checkRateLimit).mockResolvedValue({ ok, remaining, limit: 10, resetAt: 123456 });
  const response = await GET(new Request("https://example.test/api/v1/exams"));
  expect(response.status).toBe(ok ? 200 : 429);
  expect(response.headers.get("x-ratelimit-remaining")).toBe(String(remaining));
  expect(response.headers.get("cache-control")).toBe("private, no-store");
});
