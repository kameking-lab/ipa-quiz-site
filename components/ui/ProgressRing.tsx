import * as React from "react";
import { cn } from "@/lib/utils";

interface ProgressRingProps {
  /** 0–100. */
  value: number;
  size?: number;
  strokeWidth?: number;
  className?: string;
  /** Centered content (for example the percentage). */
  children?: React.ReactNode;
}

/**
 * A circular progress meter that fills from empty to `value` once when it
 * appears (CSS only; static under prefers-reduced-motion). Decorative: the
 * caller keeps the number as real text inside, so nothing extra is announced.
 */
export function ProgressRing({ value, size = 64, strokeWidth = 6, className, children }: ProgressRingProps) {
  const clamped = Math.max(0, Math.min(100, Number.isFinite(value) ? value : 0));
  const radius = (size - strokeWidth) / 2;
  return (
    <span className={cn("inline-grid shrink-0 place-items-center", className)}>
      <svg aria-hidden="true" width={size} height={size} viewBox={`0 0 ${size} ${size}`} className="-rotate-90 [grid-area:1/1]">
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" strokeWidth={strokeWidth} className="stroke-current opacity-15" />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          pathLength={100}
          strokeDasharray={100}
          strokeDashoffset={100 - clamped}
          className={cn("k-ring stroke-current", clamped === 0 && "opacity-0")}
        />
      </svg>
      <span className="[grid-area:1/1]">{children}</span>
    </span>
  );
}
