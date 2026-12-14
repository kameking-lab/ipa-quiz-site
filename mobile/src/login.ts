import { checkAbort } from "./abort";
import { Browser } from "@capacitor/browser";
import { App } from "@capacitor/app";
import { eraseLogin, hasLoginStorage, readLogin, safeReturnTo, saveLogin, withLogin } from "./login-storage";
import { downloads } from "./downloads";
const b64 = (bytes: Uint8Array) => btoa(String.fromCharCode(...bytes)).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
export async function beginLogin(origin: string, returnTo = location.pathname+location.search+location.hash, reauthenticate: boolean | "switch-account" = false) {
  if (!hasLoginStorage()) throw new Error("ログインするにはアプリを更新してください。");
  globalThis.dispatchEvent?.(new Event("mobile:auth-transition"));
  const verifier = b64(crypto.getRandomValues(new Uint8Array(32))), state = b64(crypto.getRandomValues(new Uint8Array(32)));
  return withLogin(async signal => {
    const challenge = b64(new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(verifier))));
    const callback = `/api/mobile/auth/complete?challenge=${challenge}&state=${state}${reauthenticate ? "&reauth=1" : ""}`;
    // Open the sign-in sheet at once; saving the verifier runs alongside (the
    // return needs the user to finish signing in, long after this write).
    const mode = reauthenticate === "switch-account" ? "switchAccount=1&" : reauthenticate ? "reauth=1&" : "";
    checkAbort(signal);
    const saving = saveLogin({ verifier, state, returnTo: safeReturnTo(returnTo), createdAt: Date.now() });
    const [saved, opened] = await Promise.allSettled([
      saving, Browser.open({ url: `${origin}/auth/signin?${mode}callbackUrl=${encodeURIComponent(callback)}` }),
    ]);
    if (saved.status === "rejected") {
      await Browser.close().catch(() => {});
      throw saved.reason;
    }
    if (opened.status === "rejected") {
      await eraseLogin();
      throw opened.reason;
    }
  });
}
/** The WebView must see the new session before we leave the page, or the next page loads signed out. */
async function waitForSession(origin: string, signal: AbortSignal) {
  for (let attempt = 0; attempt < 6; attempt++) {
    checkAbort(signal);
    const response = await fetch(`${origin}/api/auth/session`, { signal, cache: "no-store", credentials: "include" }).catch(() => null);
    if (response?.ok) {
      const body = await response.json().catch(() => null) as { user?: { id?: string | null } } | null;
      if (body?.user) return;
    }
    await new Promise(resolve => setTimeout(resolve, 250 * (attempt + 1)));
  }
  throw new Error("ログイン情報をアプリに保存できませんでした（session_missing）。もう一度ログインしてください。");
}
export async function finishLogin(url: string, origin: string, onStart?: () => void, fromLaunch = false) {
  const parsed = new URL(url);
  if (parsed.protocol !== "kakomonai:" || parsed.hostname !== "auth") return false;
  return withLogin(async signal => {
    const pending = await readLogin(!fromLaunch);
    checkAbort(signal);
    // getLaunchUrl() repeats the same URL on every page of a cold-started app;
    // once it has been used there is nothing to report.
    if (!pending) { if (fromLaunch) return false; throw new Error("ログインをやり直してください（ログイン開始情報なし）。"); }
    if (parsed.searchParams.get("state") !== pending.state) { if (fromLaunch) return false; throw new Error("ログインの応答を確認できません（state 不一致）。もう一度ログインしてください。"); }
    if (!/^[\w-]{43}$/.test(parsed.searchParams.get("code") ?? "")) throw new Error("ログインの応答を確認できません（code 不正）。");
    globalThis.dispatchEvent?.(new Event("mobile:auth-transition"));
    onStart?.();
    if (location.origin !== origin) {
      // Bundled shell (capacitor://localhost): a cross-origin exchange would put
      // the cookie in the wrong jar. Hand the one-time code to the website.
      await saveLogin({ ...pending, returned: url });
      await Browser.close().catch(()=>{});
      checkAbort(signal);
      window.location.replace(new URL(pending.returnTo ?? "/", origin).href);
      return true;
    }
    const data={code:parsed.searchParams.get("code"),verifier:pending.verifier,returnTo:pending.returnTo??"/"};
    // Same-origin fetch: the Set-Cookie is stored by WebKit itself. The native
    // HTTP path copied cookies into the WebView asynchronously and the page
    // could reload before they arrived ("ログインできない" on TestFlight).
    let accepted = false;
    try {
      const response = await downloads.exchangeSession(async () => {
        checkAbort(signal);
        const result = await fetch(`${origin}/api/mobile/auth/exchange`,{signal,method:"POST",headers:{"Content-Type":"application/json","X-Kakomon-Native":"ios"},body:JSON.stringify(data),credentials:"include",cache:"no-store"}).catch(()=>null);
        accepted = !!result?.ok;
        return result;
      });
      if(!response) throw new Error("ログインを完了できませんでした（通信エラー）。電波の良い場所でもう一度ログインしてください。");
      await eraseLogin();
      checkAbort(signal);
      if(!response.ok) {
        const reason=await response.json().then((b:{error?:string})=>b.error).catch(()=>"");
        throw new Error(`ログインを完了できませんでした（${reason||`HTTP ${response.status}`}）。もう一度ログインしてください。`);
      }
      const destination=(await response.json() as {redirectTo?:unknown}).redirectTo;
      if(typeof destination!=="string"||new URL(destination).origin!==origin)throw new Error("ログインの戻り先が不正です。");
      await Browser.close().catch(()=>{});
      await waitForSession(origin, signal);
      checkAbort(signal);
      window.location.replace(destination);
      return true;
    } catch (error) {
      // Set-Cookie may already have switched accounts, even if invalidating the
      // old lease failed. Never resume the old quiz with the new cookie.
      // Sign-out and account deletion own navigation when they abort login.
      if (accepted && !signal.aborted) window.location.reload();
      throw error;
    }
  });
}
export async function observeLogin(origin: string, onError: (error: unknown)=>void, onStart?: () => void) {
  const handle = await App.addListener("appUrlOpen", event => { void finishLogin(event.url, origin, onStart).catch(onError); });
  // iOS may have suspended the expiry timer or locked the Keychain.
  const resume = await App.addListener("appStateChange", event => {
    if (event.isActive) void withLogin(() => readLogin()).catch(onError);
  });
  const pending = await withLogin(() => readLogin()).catch(onError);
  if (location.origin === origin && pending?.returned) {
    await finishLogin(pending.returned, origin, onStart, true).catch(onError);
  } else {
    const launch = await App.getLaunchUrl();
    if (launch?.url) await finishLogin(launch.url, origin, onStart, true).catch(onError);
  }
  return () => { void handle.remove(); void resume.remove(); };
}
