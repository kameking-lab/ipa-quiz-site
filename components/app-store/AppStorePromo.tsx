import { AppStorePromoClient } from "./AppStorePromoClient";

/** Web の各案内箇所で使う公式バッジ。アプリ内では判定前から非表示。 */
export function AppStorePromo({ className }: { className?: string }) {
  return <AppStorePromoClient className={className} />;
}
