import { AppStorePromoClient } from "./AppStorePromoClient";

/** Web の各案内箇所で使う公式バッジ。アプリ内では判定前から非表示。 */
export function AppStorePromo({ className, hideOnHome }: { className?: string; hideOnHome?: boolean }) {
  return <AppStorePromoClient className={className} hideOnHome={hideOnHome} />;
}
