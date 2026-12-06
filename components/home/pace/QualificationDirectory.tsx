import { SiteAnchor } from "@/components/navigation/SiteLink";
import type { HomeDirectoryDomain, HomeDirectoryItem } from "@/lib/home/home-directory";
import { prioritizeQualifications } from "@/lib/home/qualification-priority";
import { qualificationGroupMember } from "@/lib/qualifications/groups";
import { BriefcaseBusiness, CarFront, ChevronDown, ChevronRight, Construction, HeartPulse, House, Laptop, MapPin, Scale, ShieldCheck, Zap } from "lucide-react";
import styles from "./QualificationDirectory.module.css";

const domainIcon = {
  it: Laptop, money: BriefcaseBusiness, "real-estate": House, legal: Scale,
  electrical: Zap, construction: Construction, safety: ShieldCheck, welfare: HeartPulse, automotive: CarFront,
};
const regionalGroupKinds = new Set(["都道府県別", "地域・日程別", "ブロック別", "自治体別"]);

export function QualificationDirectory({ domains, challengeHref, tiles = false, compactMarkup = false }: {
  domains: readonly HomeDirectoryDomain[];
  challengeHref?: (item: HomeDirectoryItem) => string;
  tiles?: boolean;
  compactMarkup?: boolean;
}) {
  const regionalItems = tiles ? domains.flatMap(domain => [...domain.featured, ...domain.compact]).filter(item => {
    const member = item.children?.[0];
    const group = member && qualificationGroupMember(member.key)?.group;
    return group && regionalGroupKinds.has(group.kind);
  }) : [];
  return <div className={tiles ? "p3-search-tiles" : "divide-y divide-hairline border-y border-hairline"}>{domains.map(domain => {
    const Icon = domainIcon[domain.id];
    const items = [...domain.featured, ...domain.compact];
    const ordered = compactMarkup ? prioritizeQualifications(items, item => item.key) : items;
    return <details key={domain.id} id={`domain-${domain.id}`} data-domain={domain.id} className="group/domain">
      <summary className="study-row study-focus cursor-pointer list-none font-medium [&::-webkit-details-marker]:hidden">
        {tiles && <Icon aria-hidden="true" className="size-4 shrink-0" />}
        <span className="min-w-0">{domain.title}</span>
        <span className="flex shrink-0 items-center gap-1 text-[13px] text-muted-foreground tabular-nums">
          {domain.qualificationCount}資格・区分 <ChevronDown aria-hidden="true" className="size-4 group-open/domain:rotate-180" />
        </span>
      </summary>
      <ul className="divide-y divide-hairline border-l border-hairline pl-3">
        {ordered.map(item => (
          <li key={item.key}>
            <SiteAnchor className="study-row study-focus hover:text-primary" href={challengeHref?.(item) ?? item.href}>
              <span className="min-w-0 wrap-anywhere">{item.name}</span>
              {compactMarkup ? <span className={styles.count}>{item.questionCount}問</span> :
                <span className="flex shrink-0 items-center gap-1 text-[13px] text-muted-foreground tabular-nums">{item.questionCount}問 <ChevronRight aria-hidden="true" className="size-4" /></span>}
            </SiteAnchor>
          </li>
        ))}
      </ul>
      <a href={domain.allHref} className="study-link py-2">{domain.allLabel} ›</a>
    </details>;
  })}
    {regionalItems.length > 0 && <details className="group/domain" data-domain="region">
      <summary className="study-row study-focus cursor-pointer list-none font-semibold [&::-webkit-details-marker]:hidden">
        <MapPin aria-hidden="true" className="size-4 shrink-0" />
        <span>地域から探す</span>
        <ChevronDown aria-hidden="true" className="size-4 group-open/domain:rotate-180" />
      </summary>
      <ul className="divide-y divide-hairline px-2">
        {regionalItems.map(item => <li key={item.key}>
          <SiteAnchor href={item.href} className="study-row study-focus text-sm hover:text-primary">
            <span>{item.name}</span><ChevronRight aria-hidden="true" className="size-4 shrink-0" />
          </SiteAnchor>
        </li>)}
      </ul>
    </details>}
  </div>;
}
