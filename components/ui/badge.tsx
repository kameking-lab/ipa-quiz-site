import * as React from "react";
import { cn } from "@/lib/utils";

export type BadgeVariant =
  | "default"
  | "primary"
  | "success"
  | "danger"
  | "warn"
  | "outline"
  | "soft";

export function Badge({
  className,
  variant = "default",
  ...props
}: React.HTMLAttributes<HTMLSpanElement> & {
  variant?: BadgeVariant;
}) {
  const styles: Record<BadgeVariant, string> = {
    default:
      "bg-muted text-foreground",
    primary:
      "bg-primary text-primary-foreground",
    soft:
      "bg-primary-soft text-primary-soft-foreground",
    success:
      "bg-success-soft text-success-soft-foreground",
    danger:
      "bg-danger-soft text-danger-soft-foreground",
    warn:
      "bg-warning-soft text-warning-soft-foreground",
    outline:
      "text-muted-foreground bg-muted in-[.p3-landscape]:bg-card",
  };
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[13px] font-medium",
        styles[variant],
        className,
      )}
      {...props}
    />
  );
}
