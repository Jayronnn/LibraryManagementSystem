import * as React from "react";
import { cn } from "@/lib/utils";

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, ...props }, ref) => {
    const inputId = id || React.useId();
    return (
      <div className="w-full space-y-1.5">
        {label && (
          <label htmlFor={inputId} className="block text-xs font-medium text-ink-secondary">
            {label}
          </label>
        )}
        <input
          id={inputId}
          ref={ref}
          className={cn(
            "flex h-10 w-full rounded-lg border border-border bg-card px-3 py-2 text-sm text-ink placeholder:text-ink-muted transition-colors focus:border-brand-navy focus:outline-2 focus:outline-offset-0 focus:outline-brand-navy/15 disabled:cursor-not-allowed disabled:opacity-50",
            error && "border-brand-crimson focus:border-brand-crimson focus:outline-brand-crimson/15",
            className
          )}
          {...props}
        />
        {error && <p className="text-xs text-brand-crimson">{error}</p>}
      </div>
    );
  }
);
Input.displayName = "Input";
