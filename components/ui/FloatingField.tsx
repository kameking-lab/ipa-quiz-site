import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Keep the field name visible for typing, autofill and validation errors. */
export function FloatingField({ id, label, children, className }: {
  id: string;
  label: ReactNode;
  children: ReactNode;
  className?: string;
}) {
  return <div className={cn("k-floating-field", className)}>
    {children}
    <label htmlFor={id} className="k-floating-label">{label}</label>
  </div>;
}
