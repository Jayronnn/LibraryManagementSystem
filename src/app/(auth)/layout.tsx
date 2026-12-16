import type { ReactNode } from "react";

export default function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <div className="min-h-screen bg-surface flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="sm:mx-auto sm:w-full sm:max-w-md">
        <div className="flex items-center justify-center gap-3">
          <img
            src="/lyceum-of-capas-logo.png"
            alt="Lyceum of Capas"
            className="h-14 w-14 shrink-0 object-contain"
          />
          <div className="leading-tight">
            <p className="text-base font-bold tracking-wide text-brand-navy uppercase">
              Lyceum of Capas
            </p>
            <p className="text-[11px] font-semibold tracking-widest text-ink-muted uppercase">
              Library Management System
            </p>
          </div>
        </div>
      </div>

      <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md">
        <div className="rounded-2xl border border-border bg-card px-6 py-8 shadow-sm sm:px-10">
          {children}
        </div>
      </div>
    </div>
  );
}
