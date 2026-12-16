import * as React from "react";
import { cn } from "@/lib/utils";

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "available" | "borrowed" | "overdue" | "navy" | "crimson";
}

export function Badge({ className, variant = "default", ...props }: BadgeProps) {
  const variants = {
    default: "bg-muted text-ink-secondary border-border",
    available: "bg-emerald-50 text-status-available border-emerald-200",
    borrowed: "bg-amber-50 text-status-borrowed border-amber-200",
    overdue: "bg-red-50 text-status-overdue border-red-200",
    navy: "bg-[#010066]/10 text-brand-navy border-[#010066]/20",
    crimson: "bg-[#d71f27]/10 text-brand-crimson border-[#d71f27]/20",
  };

  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-medium",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}
