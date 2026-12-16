import * as React from "react";
import { cn } from "@/lib/utils";

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ className, label, error, id, children, ...props }, ref) => {
    const selectId = id || React.useId();
    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label htmlFor={selectId} className="block text-xs font-medium text-ink-secondary">
            {label}
          </label>
        )}
        <select
          id={selectId}
          ref={ref}
          className={cn(
            "flex h-10 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-ink transition-colors focus:border-brand-navy focus:outline-2 focus:outline-offset-0 focus:outline-brand-navy/15 disabled:cursor-not-allowed disabled:opacity-50",
            error && "border-brand-crimson",
            className
          )}
          {...props}
        >
          {children}
        </select>
        {error && <p className="text-xs text-brand-crimson">{error}</p>}
      </div>
    );
  }
);
Select.displayName = "Select";
