"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import Link from "@/components/navigation/IntentLink";
import { PLAN_OFFER } from "@/lib/billing/plan-offer";
import { PRACTICE_BREAK_SIZE, type PracticeAds } from "@/mobile/src/native-interstitial";

type ContinueProps = {
  ads: PracticeAds | null;
  onContinue: () => void;
  className: string;
  children: ReactNode;
};

export function PracticeContinue({ ads, onContinue, className, children }: ContinueProps) {
  const active = useRef(false);
  const showing = useRef(false);
  const [pending, setPending] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [showPlanHint, setShowPlanHint] = useState(false);
  useEffect(() => {
    active.current = true;
    return () => { active.current = false; };
  }, []);

  const proceed = async () => {
    if (showing.current) return;
    if (!ads || dismissed) {
      onContinue();
      return;
    }
    showing.current = true;
    setPending(true);
    const result = await ads.show();
    if (!active.current) return;
    showing.current = false;
    setPending(false);
    if (result.dismissed) {
      setDismissed(true);
      setShowPlanHint(result.showPlanHint === true);
    } else {
      onContinue();
    }
  };

  return <>
    <button type="button" className={className} aria-disabled={pending || undefined} onClick={() => void proceed()}>
      {children}
    </button>
    {dismissed && <div className="col-span-full flex flex-wrap justify-center gap-x-4 text-xs text-muted-foreground">
      {showPlanHint && <Link href="/billing" data-monthly-plan className="inline-flex min-h-11 items-center underline underline-offset-4">広告なし・無制限で解く　月額{PLAN_OFFER.priceYen}円</Link>}
      <Link href="/contact" className="inline-flex min-h-11 items-center underline underline-offset-4">広告を報告</Link>
    </div>}
  </>;
}

export function PracticeBreak({ ads, correct, onContinue, backHref, backLabel }: {
  ads: PracticeAds | null;
  correct: number;
  onContinue: () => void;
  backHref: string;
  backLabel: string;
}) {
  const heading = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    heading.current?.focus({ preventScroll: true });
    heading.current?.scrollIntoView({ block: "center", behavior: "instant" });
  }, []);

  return <div className="mx-auto my-8 max-w-md space-y-5 rounded-2xl border border-border bg-card p-5 text-center sm:p-8">
    <h2 ref={heading} tabIndex={-1} aria-label={`${PRACTICE_BREAK_SIZE}問中${correct}問正解`}
      className="text-balance text-2xl font-bold outline-none">
      <span className="whitespace-nowrap">{PRACTICE_BREAK_SIZE}問中</span><wbr /><span className="whitespace-nowrap">{correct}問正解</span>
    </h2>
    <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,8rem),1fr))] items-stretch gap-3">
      <Link href={backHref} className="inline-flex min-h-11 items-center justify-center rounded-xl border border-border px-3 py-2 text-sm">{backLabel}</Link>
      <PracticeContinue ads={ads} onContinue={onContinue} className="min-h-11 rounded-xl bg-primary px-3 py-2 text-sm font-semibold text-primary-foreground">次の問題へ</PracticeContinue>
    </div>
  </div>;
}
