// @vitest-environment node
import { describe, expect, it, vi } from "vitest";
import { GET } from "@/app/api/admin/deployment-status/route";
import { fetchDeploymentStatus, type DeploymentStatusData } from "@/lib/admin/deployment-status";

vi.mock("@/lib/admin/deployment-status", () => ({
  fetchDeploymentStatus: vi.fn(),
}));

describe("管理画面向けの状態取得", () => {
  it("成功時は取得したデータをそのまま200で返し、保存を禁止する", async () => {
    const data: DeploymentStatusData = {
      currentProdSha: "abc1234",
      mainSha: "def5678",
      isUpToDate: false,
      lastProdDeployAt: null,
      prodDeployments: [],
      recentPRs: [],
      vercelQuota: null,
      fetchedAt: "2026-01-01T00:00:00Z",
    };
    vi.mocked(fetchDeploymentStatus).mockResolvedValueOnce(data);

    const response = await GET();

    expect(response.status).toBe(200);
    expect(await response.json()).toEqual(data);
    expect(response.headers.get("Cache-Control")).toBe("private, no-store");
  });

  it.each([new Error("failure A"), "failure B"])(
    "失敗時は共通のJSONを500で返し、保存を禁止する（ケース %#）",
    async (failure) => {
      vi.mocked(fetchDeploymentStatus).mockRejectedValueOnce(failure);

      const response = await GET();

      expect(response.status).toBe(500);
      expect(await response.json()).toEqual({ error: "status_unavailable" });
      expect(response.headers.get("Cache-Control")).toBe("private, no-store");
    },
  );
});
