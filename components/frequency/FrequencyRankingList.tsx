import Link from "@/components/navigation/SiteLink";
import { frequencyWindow } from "@/lib/frequency/display";
import type { FrequencyRankingRow } from "@/lib/frequency/ranking-model";
import { FrequencyRankingView } from "./FrequencyRankingView";

export function FrequencyRankingList({ exam, rows }: { exam: string; rows: readonly FrequencyRankingRow[] }) {
  return (
    <>
      <FrequencyRankingView exam={exam} />
      <ol aria-label="頻出論点・問題ランキング" className="space-y-3">
        {rows.map(row => (
          <li key={row.id} value={row.rank} className="space-y-2 rounded-xl border border-border bg-card p-4 sm:p-5">
            <p className="wrap-anywhere font-bold">{row.rank}位　{row.topic}</p>
            <p className="text-sm">{frequencyWindow(row.years)}で{row.count}回</p>
            <p className="text-sm leading-relaxed text-muted-foreground">{row.reason}</p>
            <Link href={row.href} prefetch={false} className="study-focus inline-flex min-h-11 items-center font-medium text-primary underline underline-offset-4">
              代表問題を解く
            </Link>
          </li>
        ))}
      </ol>
    </>
  );
}
