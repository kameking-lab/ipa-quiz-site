"use client";
import { useState } from "react";
import { redirect } from "next/navigation";
import { nativeClient } from "@/mobile/shared/contracts";

// Return to the plan page using ordinary sign-in, including email sign-in.
const signInHref = `/auth/signin?callbackUrl=${encodeURIComponent("/billing#monthly-price")}`;

export function ManageSubscriptionButton({label="契約管理・解約・支払方法の変更", signInRequired = false}: {label?:string; signInRequired?: boolean}) {
  const [busy, setBusy] = useState(false), [error, setError] = useState("");
  const [sessionExpired, setSessionExpired] = useState(false);
  if (sessionExpired) redirect(signInHref);
  if (signInRequired) return <a className="inline-flex min-h-11 items-center underline" href={signInHref}>{label}</a>;
  async function manage() {
    if (busy) return; setBusy(true); setError("");
    try {
      const response = await fetch("/api/billing/portal", { method: "POST", headers: { "Content-Type": "application/json" }, body: "{}" });
      if (response.status === 401) {
        if (nativeClient()) await (await import("@/mobile/src/login")).beginLogin(window.location.origin, "/billing");
        else setSessionExpired(true);
        return;
      }
      if (!response.ok) throw new Error("契約管理を開けませんでした。ログイン状態をご確認ください。解決しない場合はサポートへお問い合わせください。");
      const result = await response.json();
      const url = new URL(result.url);
      if (url.origin !== "https://billing.stripe.com") throw new Error("契約管理のリンクを確認できませんでした。");
      if (nativeClient()) await (await import("@/mobile/src/open-subscription-management")).openSubscriptionManagement(url.href);
      else window.location.assign(url.href);
    } catch (e) { setError(e instanceof Error ? e.message : "契約管理を開けませんでした。"); }
    finally { setBusy(false); }
  }
  return <div><button className="min-h-12 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm font-semibold text-foreground transition-colors hover:bg-muted focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:opacity-50" disabled={busy} onClick={manage}>{busy ? "確認中…" : label}</button>{error && <p role="alert" className="mt-3 text-sm leading-relaxed text-destructive">{error}</p>}</div>;
}
