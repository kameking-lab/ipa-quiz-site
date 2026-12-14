import { afterEach, beforeEach, expect, it, vi } from "vitest";
const m = vi.hoisted(() => ({
  available: vi.fn(), deleteStudy: vi.fn(), removeFolder: vi.fn(), open: vi.fn(), set: vi.fn(), get: vi.fn(), clear: vi.fn(), disconnect: vi.fn(),
  secure: undefined as string | undefined, preferences: new Map<string, string>(),
}));
vi.mock("@capacitor/browser", () => ({ Browser: { open: m.open, close: vi.fn(async () => {}) } }));
vi.mock("@capacitor/preferences", () => ({ Preferences: { set: vi.fn(), get: vi.fn(), keys: async () => ({keys: [...m.preferences.keys()]}), remove: vi.fn() } }));
vi.mock("@capacitor/app", () => ({ App: { addListener: vi.fn(async () => ({remove: vi.fn()})), getLaunchUrl: vi.fn() } }));
vi.mock("@capacitor/core", () => ({
  Capacitor: { isNativePlatform: () => true, isPluginAvailable: m.available },
  registerPlugin: (name: string) => {
    expect(name).toBe("DeviceProtection");
    return { setLogin: m.set, getLogin: m.get, clearLogin: m.clear };
  },
}));
vi.mock("@capacitor/filesystem", () => ({
  Directory: {Data: "DATA", Cache: "CACHE"},
  Filesystem: {readdir: async () => ({files: [{name:"exams"},{name:"offline-assets"},{name:"images"}]}), rmdir: m.removeFolder},
}));
vi.mock("../src/portable-storage", () => ({deleteStudy: m.deleteStudy}));
vi.mock("../src/platform", () => ({setReminder: vi.fn()}));
vi.mock("../src/study-reminders", () => ({clearStudyReminders: vi.fn(), clearFreePracticeReminder: vi.fn()}));
vi.mock("../src/study-listening", () => ({supportsStudyListening: () => false}));
vi.mock("../src/purchases", () => ({ Membership: class {disconnect = m.disconnect;}, deviceMembership: {disconnect: m.disconnect} }));
import { Preferences } from "@capacitor/preferences";
const PENDING = "kakomon:auth-pkce:v1", RETURNED = "kakomon:auth-return:v1";
beforeEach(() => {
  vi.resetAllMocks();
  vi.stubGlobal("location", { pathname: "/quiz", search: "", hash: "" });
  vi.stubGlobal("window", { dispatchEvent: vi.fn() });
  m.available.mockReturnValue(true);
  m.secure = undefined;
  m.preferences.clear();
  m.set.mockImplementation(async ({value}) => { m.secure = value; });
  m.get.mockImplementation(async () => ({value: m.secure}));
  m.clear.mockImplementation(async () => { m.secure = undefined; });
  vi.mocked(Preferences.get).mockImplementation(async ({key}) => ({value: m.preferences.get(key) ?? null}));
  vi.mocked(Preferences.remove).mockImplementation(async ({key}) => {m.preferences.delete(key);});
});
afterEach(() => {
  expect(Preferences.set).not.toHaveBeenCalled();
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

it("opens the sign-in sheet without waiting for the verifier to be saved (tap felt dead on device)", async () => {
  let saved: () => void = () => {};
  m.set.mockImplementation(({value}) => new Promise<void>(resolve => { saved = () => { m.secure = value; resolve(); }; }));
  m.open.mockResolvedValue(undefined);
  const { beginLogin } = await import("../src/login");
  const pending = beginLogin("https://www.kakomon-ai.jp");
  await vi.waitFor(() => expect(m.open).toHaveBeenCalledTimes(1));
  // The bridge write is still in flight, yet the sheet is already opening.
  expect(m.set).toHaveBeenCalledTimes(1);
  const url = new URL(m.open.mock.calls[0][0].url);
  expect(url.pathname).toBe("/auth/signin");
  expect(new URL(url.searchParams.get("callbackUrl")!, url.origin).pathname).toBe("/api/mobile/auth/complete");
  const stored = JSON.parse(m.set.mock.calls[0][0].value);
  expect(new URL(url.searchParams.get("callbackUrl")!, url.origin).searchParams.get("state")).toBe(stored.state);
  saved();
  await pending;
});

const SITE = "https://www.kakomon-ai.jp";
it("requests fresh provider authentication for account deletion without changing ordinary login", async () => {
  m.open.mockResolvedValue(undefined);
  const {beginLogin}=await import("../src/login");
  await beginLogin(SITE,"/account/delete",true);
  const url=new URL(m.open.mock.calls[0][0].url);
  expect(url.searchParams.get("reauth")).toBe("1");
  expect(new URL(url.searchParams.get("callbackUrl")!,SITE).searchParams.get("reauth")).toBe("1");
  expect(JSON.parse(m.set.mock.calls[0][0].value).returnTo).toBe("/account/delete");
});
it("opens account switching in the system browser and returns to native membership", async () => {
  const { beginLogin } = await import("../src/login");
  await beginLogin(SITE, "/quiz#app-settings", "switch-account");
  const url = new URL(m.open.mock.calls[0][0].url);
  expect(url.pathname).toBe("/auth/signin");
  expect(url.searchParams.get("switchAccount")).toBe("1");
  expect(new URL(url.searchParams.get("callbackUrl")!, SITE).pathname).toBe("/api/mobile/auth/complete");
  expect(JSON.parse(m.set.mock.calls[0][0].value).returnTo).toBe("/quiz#app-settings");
});
const code = "c".repeat(43), state = "s".repeat(43);
const returned = `kakomonai://auth?code=${code}&state=${state}`;
function seedLegacy(createdAt = Date.now()) {
  m.preferences.set(PENDING, JSON.stringify({ verifier: "v".repeat(43), state, returnTo: "/ap#app-settings", createdAt }));
}
it("finishes sign-in with a same-origin fetch and waits until the WebView sees the session before leaving", async () => {
  seedLegacy();
  const replace = vi.fn();
  vi.stubGlobal("location", { origin: SITE, pathname: "/ap", search: "", hash: "", replace });
  vi.stubGlobal("window", { location: { replace }, dispatchEvent: vi.fn() });
  let sessions = 0;
  const fetch = vi.fn(async (input: string, init?: RequestInit) => {
    if (input.endsWith("/api/mobile/auth/exchange")) {
      expect(init?.credentials).toBe("include");
      return Response.json({ redirectTo: `${SITE}/ap#app-settings` });
    }
    sessions++;
    return Response.json(sessions < 2 ? {} : { user: { id: "u" } });
  });
  vi.stubGlobal("fetch", fetch);
  const { finishLogin } = await import("../src/login");
  await expect(finishLogin(`kakomonai://auth?code=${code}&state=${state}`, SITE)).resolves.toBe(true);
  expect(sessions).toBe(2);
  expect(m.secure).toBeUndefined();
  expect(m.clear).toHaveBeenCalledOnce();
  expect(replace).toHaveBeenCalledWith(`${SITE}/ap#app-settings`);
});
it.each(["keychain", "session_missing", "lease"])("reloads after an accepted exchange if %s fails", async failure => {
  seedLegacy();
  vi.useFakeTimers();
  const location = { origin: SITE, reload: vi.fn(), replace: vi.fn() };
  const dispatchEvent = vi.fn();
  vi.stubGlobal("location", location);
  vi.stubGlobal("window", { location, dispatchEvent });
  vi.stubGlobal("fetch", vi.fn(async (url: string) => Response.json(
    url.endsWith("/exchange") ? { redirectTo: SITE + "/quiz" } : {},
  )));
  if (failure === "keychain") m.clear.mockRejectedValueOnce(new Error(failure));
  if (failure === "lease") vi.mocked(Preferences.remove).mockImplementation(async ({ key }) => {
    if (key === "kakomon:rights:v2") throw new Error(failure);
    m.preferences.delete(key);
  });
  const { finishLogin } = await import("../src/login");
  const rejected = expect(finishLogin(returned, SITE)).rejects.toThrow(failure);
  await vi.advanceTimersByTimeAsync(6000);
  await rejected;
  expect(dispatchEvent).toHaveBeenCalledWith(expect.objectContaining({ type: "mobile:session-changing" }));
  expect(dispatchEvent).not.toHaveBeenCalledWith(expect.objectContaining({ type: "mobile:session-unchanged" }));
  expect(location.replace).not.toHaveBeenCalled();
  expect(location.reload).toHaveBeenCalledOnce();
});
it("shows the server's reason when the exchange is refused", async () => {
  seedLegacy();
  vi.stubGlobal("location", { origin: SITE, pathname: "/", search: "", hash: "" });
  vi.stubGlobal("fetch", vi.fn(async () => Response.json({ error: "auth_code_expired" }, { status: 401 })));
  const { finishLogin } = await import("../src/login");
  await expect(finishLogin(`kakomonai://auth?code=${code}&state=${state}`, SITE)).rejects.toThrow("auth_code_expired");
});
it("hands a return that reached the bundled shell to the website instead of exchanging cross-origin", async () => {
  seedLegacy();
  const replace = vi.fn();
  vi.stubGlobal("location", { origin: "capacitor://localhost", pathname: "/index.html", search: "", hash: "" });
  vi.stubGlobal("window", { location: { replace }, dispatchEvent: vi.fn() });
  const fetch = vi.fn();vi.stubGlobal("fetch", fetch);
  const { finishLogin } = await import("../src/login");
  await finishLogin(`kakomonai://auth?code=${code}&state=${state}`, SITE);
  expect(fetch).not.toHaveBeenCalled();
  expect(JSON.parse(m.secure!)).toMatchObject({ returned: `kakomonai://auth?code=${code}&state=${state}`, state, verifier: "v".repeat(43) });
  expect(replace).toHaveBeenCalledWith(`${SITE}/ap#app-settings`);
});
it("ignores a cold-start launch URL that was already used instead of reporting a failed sign-in", async () => {
  vi.mocked(Preferences.get).mockResolvedValue({ value: null });
  const { finishLogin } = await import("../src/login");
  await expect(finishLogin(`kakomonai://auth?code=${code}&state=${state}`, SITE, undefined, true)).resolves.toBe(false);
  await expect(finishLogin(`kakomonai://auth?code=${code}&state=${state}`, SITE)).rejects.toThrow("ログインをやり直してください");
});

it("keeps both legacy values through a failed migration and finishes once after restart", async () => {
  seedLegacy();
  m.preferences.set(RETURNED, returned);
  const { observeLogin } = await import("../src/login");
  const error = vi.fn();
  m.set.mockRejectedValueOnce(Error("locked"));
  await observeLogin(SITE, error);
  expect(error).toHaveBeenCalledOnce();
  expect(m.preferences.size).toBe(2);
  expect(m.secure).toBeUndefined();
  const raw = m.preferences.get(PENDING);
  m.get.mockResolvedValueOnce({}).mockResolvedValueOnce({value: "incomplete"});
  await observeLogin(SITE, error);
  expect(m.preferences.get(PENDING)).toBe(raw);
  expect(m.preferences.get(RETURNED)).toBe(returned);
  expect(error).toHaveBeenCalledTimes(2);
  expect(JSON.parse(m.secure!)).toMatchObject({returned, state});
  vi.resetModules();
  const replace = vi.fn();
  vi.stubGlobal("location", { origin: SITE });
  vi.stubGlobal("window", { location: {replace}, dispatchEvent: vi.fn() });
  const fetch = vi.fn().mockResolvedValueOnce(Response.json({redirectTo: SITE + "/ap"}))
    .mockResolvedValueOnce(Response.json({user:{id:"u1"}}));
  vi.stubGlobal("fetch", fetch);
  const restarted = await import("../src/login");
  await restarted.observeLogin(SITE, error);
  expect(error).toHaveBeenCalledTimes(2);
  expect(replace).toHaveBeenCalledWith(SITE + "/ap");
  expect(m.preferences.size).toBe(0);
  expect(m.secure).toBeUndefined();
  expect(await restarted.finishLogin(returned, SITE, undefined, true)).toBe(false);
  expect(fetch).toHaveBeenCalledTimes(2);
});

it("never falls back to Preferences when starting a login without Keychain", async () => {
  m.set.mockRejectedValueOnce(Error("locked"));
  const { beginLogin } = await import("../src/login");
  await expect(beginLogin(SITE)).rejects.toThrow("locked");
  expect(m.preferences.size).toBe(0);
});

it("prunes expired or malformed logins and their returns without exchange", async () => {
  seedLegacy(Date.now() - 600_000);
  m.preferences.set(RETURNED, returned);
  const { finishLogin } = await import("../src/login");
  const fetch = vi.fn(); vi.stubGlobal("fetch", fetch);
  await expect(finishLogin(returned, SITE)).rejects.toThrow("10分");
  expect(m.preferences.size).toBe(0);
  m.secure = "{";
  expect(await finishLogin(returned, SITE, undefined, true)).toBe(false);
  expect(m.secure).toBeUndefined();
  expect(fetch).not.toHaveBeenCalled();
});

it("expires a migrated login even without a callback", async () => {
  vi.useFakeTimers();
  seedLegacy(Date.now() - 599_000);
  const { observeLogin } = await import("../src/login");
  await observeLogin(SITE, vi.fn());
  expect(m.secure).toBeDefined();
  expect(m.preferences.size).toBe(0);
  await vi.advanceTimersByTimeAsync(1000);
  expect(m.secure).toBeUndefined();
});

it("ignores a foreign return and clears both stores on logout even when the store is unavailable", async () => {
  seedLegacy();
  m.preferences.set(RETURNED, returned.replace(state, "t".repeat(43)));
  const { observeLogin } = await import("../src/login");
  await observeLogin(SITE, vi.fn());
  expect(JSON.parse(m.secure!).returned).toBeUndefined();
  seedLegacy();
  m.preferences.set(RETURNED, returned);
  m.disconnect.mockRejectedValueOnce(Error("store offline"));
  const { signOutDevice } = await import("../src/sign-out");
  await expect(signOutDevice()).rejects.toThrow("store offline");
  expect(m.secure).toBeUndefined();
  expect(m.preferences.size).toBe(0);
});

it("does not restore a pending login when sign-out overlaps a Keychain write", async () => {
  let release!: () => void;
  m.set.mockImplementation(({value}) => new Promise<void>(resolve => {
    release = () => {m.secure = value; resolve();};
  }));
  const { beginLogin } = await import("../src/login");
  const { signOutDevice } = await import("../src/sign-out");
  const starting = beginLogin(SITE);
  await vi.waitFor(() => expect(m.open).toHaveBeenCalledOnce());
  const signingOut = signOutDevice();
  release();
  await Promise.all([starting, signingOut]);
  expect(m.secure).toBeUndefined();
  expect(m.clear).toHaveBeenCalledOnce();
});

it("clears legacy login data on sign-out and device deletion without the native plugin", async () => {
  m.available.mockReturnValue(false);
  seedLegacy();
  m.preferences.set(RETURNED, returned);
  const {beginLogin, observeLogin} = await import("../src/login");
  const error = vi.fn();
  await observeLogin(SITE, error);
  expect(error).not.toHaveBeenCalled();
  await expect(beginLogin(SITE)).rejects.toThrow("更新");
  expect(m.open).not.toHaveBeenCalled();
  expect(m.preferences.size).toBe(2);
  const {signOutDevice} = await import("../src/sign-out");
  await signOutDevice();
  expect(m.preferences.size).toBe(0);
  seedLegacy();
  m.preferences.set(RETURNED, returned);
  const {deleteDeviceData} = await import("../src/delete-device-data");
  await deleteDeviceData();
  expect(m.preferences.size).toBe(0);
  expect(m.deleteStudy).toHaveBeenCalledOnce();
  expect(m.removeFolder).toHaveBeenCalledTimes(3);
  expect(m.disconnect).toHaveBeenCalledTimes(2);
  expect(m.available).toHaveBeenCalledWith("DeviceProtection");
  expect(m.clear).not.toHaveBeenCalled();
  expect(m.get).not.toHaveBeenCalled();
  expect(m.set).not.toHaveBeenCalled();
});

it("retries migration after restart with a damaged item still in Keychain", async () => {
  seedLegacy();
  m.preferences.set(RETURNED, returned);
  const {observeLogin} = await import("../src/login");
  const error = vi.fn();
  m.set.mockImplementationOnce(async () => { m.secure = "{"; });
  await observeLogin(SITE, error);
  expect(m.secure).toBe("{");
  expect(error).toHaveBeenCalledOnce();
  expect(m.preferences.size).toBe(2);
  vi.resetModules();
  await (await import("../src/login")).observeLogin(SITE, error);
  expect(m.set).toHaveBeenCalledTimes(2);
  expect(JSON.parse(m.secure!)).toMatchObject({returned,state,returnTo:"/ap#app-settings"});
  expect(m.preferences.size).toBe(0);
  expect(error).toHaveBeenCalledOnce();
});

it("migrates, signs in and signs out with the iOS 15.0 AbortSignal API", async () => {
  const Controller = AbortController;
  vi.stubGlobal("AbortController", class extends Controller {
    constructor() {
      super();
      Object.defineProperty(this.signal, "throwIfAborted", {value: undefined});
    }
  });
  vi.resetModules();
  seedLegacy();
  const {observeLogin, beginLogin} = await import("../src/login");
  await observeLogin(SITE, vi.fn());
  expect(JSON.parse(m.secure!).state).toBe(state);
  await beginLogin(SITE);
  expect(m.open).toHaveBeenCalledOnce();
  await (await import("../src/sign-out")).signOutDevice();
  expect(m.secure).toBeUndefined();
  expect(m.preferences.size).toBe(0);
});
