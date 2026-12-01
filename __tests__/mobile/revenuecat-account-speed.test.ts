// @vitest-environment node
import { beforeEach, describe, expect, it, vi } from "vitest";
const db = vi.hoisted(() => ({ read: vi.fn(), insert: vi.fn() }));
vi.mock("@/lib/db/prisma", () => ({ prisma: { $queryRawUnsafe: db.read, $executeRawUnsafe: db.insert } }));
vi.mock("@/lib/billing/duplicate-purchase-runtime", () => ({ auditDuplicatePurchases: async () => {} }));
vi.mock("@/mobile/server/config", () => ({
  requireMobileReady: () => ({ identitySecret: "public-fixture-identity-for-testing" }),
}));
import { appUserIdentity, ensureRevenueCatAccount } from "@/mobile/server/revenuecat";
const account = {
  userId: "member", appUserId: appUserIdentity("member", "public-fixture-identity-for-testing"),
  checkedAt: new Date(0), expiresAt: null, productionExpiresAt: null, sandboxExpiresAt: null,
};
beforeEach(() => { vi.resetAllMocks(); db.insert.mockResolvedValue(1); });

describe("account result contract", () => {
  it("returns the existing persisted snapshot unchanged", async () => {
    db.read.mockResolvedValue([account]);
    await expect(ensureRevenueCatAccount("member")).resolves.toEqual(account);
  });
  it("keeps identity conflicts closed", async () => {
    db.read.mockResolvedValue([{ ...account, appUserId: "different" }]);
    await expect(ensureRevenueCatAccount("member")).rejects.toMatchObject({ code: "mobile_identity_conflict" });
  });
  it("does not hide read failures", async () => {
    db.read.mockRejectedValue(Error("DB"));
    await expect(ensureRevenueCatAccount("member")).rejects.toThrow("DB");
  });
});
describe("account SQL calls", () => {
  it("uses one SELECT and no INSERT for an existing account, and never caches its expiry", async () => {
    db.read.mockResolvedValueOnce([account]).mockResolvedValueOnce([{ ...account, expiresAt: new Date(100) }]);
    await expect(ensureRevenueCatAccount("member")).resolves.toEqual(account);
    expect(db.read).toHaveBeenCalledTimes(1); expect(db.insert).not.toHaveBeenCalled();
    await expect(ensureRevenueCatAccount("member")).resolves.toMatchObject({ expiresAt: new Date(100) });
    expect(db.read).toHaveBeenCalledTimes(2); expect(db.insert).not.toHaveBeenCalled();
  });
  it("creates a missing account and checks the row after the conflict-safe INSERT", async () => {
    db.read.mockResolvedValueOnce([]).mockResolvedValueOnce([account]);
    await expect(ensureRevenueCatAccount("member")).resolves.toEqual(account);
    expect(db.read).toHaveBeenCalledTimes(2);
    expect(db.insert).toHaveBeenCalledExactlyOnceWith(expect.stringContaining('ON CONFLICT ("userId") DO NOTHING'), "member", account.appUserId);
  });
  it("rejects a conflicting identity created concurrently", async () => {
    db.read.mockResolvedValueOnce([]).mockResolvedValueOnce([{ ...account, appUserId: "different" }]);
    await expect(ensureRevenueCatAccount("member")).rejects.toMatchObject({ code: "mobile_identity_conflict" });
  });
  it("fails closed if the account disappears during creation", async () => {
    db.read.mockResolvedValue([]);
    await expect(ensureRevenueCatAccount("member")).rejects.toMatchObject({ code: "mobile_identity_conflict" });
  });
});
