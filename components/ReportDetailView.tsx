"use client";

import Link from "next/link";

export interface ReportTableData {
  headers: [string, string, string];
  rows: [string, string, string][];
}

interface ReportDetailViewProps {
  title: string;
  subtitle: string;
  table: ReportTableData;
  mode: "view" | "print" | "export";
  backHref: string;
  printHref?: string;
  exportHref?: string;
  helperNote?: string;
}

export function ReportDetailView({
  title,
  subtitle,
  table,
  mode,
  backHref,
  printHref,
  exportHref,
  helperNote,
}: ReportDetailViewProps) {
  return (
    <div className="min-h-screen bg-[#F4F7F8] text-slate-900">
      <header className="flex h-12 items-center justify-between bg-[#0F293A] px-6 text-white">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-bold tracking-wider">
            LYCEUM OF CAPAS LIBRARY
          </span>
          <span className="text-slate-400">·</span>
          <span className="text-slate-300">STAFF WORKSPACE</span>
        </div>

        <Link
          href="/reports"
          className="rounded-md border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/15"
        >
          Back
        </Link>
      </header>

      <main className="mx-auto max-w-xl px-4 py-10">
        <div className="rounded-xl border border-slate-200/90 bg-white p-7 shadow-2xs">
          <p className="text-[10px] font-semibold tracking-widest text-emerald-700">
            REPORTS LIBRARY
          </p>
          <h1 className="mt-1 text-xl font-bold tracking-tight text-slate-900">
            {title}
          </h1>
          <p className="mt-1 text-xs text-slate-500">{subtitle}</p>

          <div className="mt-5 overflow-x-auto rounded-lg border border-slate-200/80">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-emerald-200/70 bg-emerald-50/70 text-[11px] font-semibold text-emerald-950">
                  <th className="px-3 py-2">{table.headers[0]}</th>
                  <th className="px-3 py-2">{table.headers[1]}</th>
                  <th className="px-3 py-2">{table.headers[2]}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {table.rows.map((row) => (
                  <tr key={row[0]}>
                    <td className="px-3 py-2 text-slate-700">{row[0]}</td>
                    <td className="px-3 py-2 tabular-nums text-slate-700">
                      {row[1]}
                    </td>
                    <td className="px-3 py-2 text-slate-600">{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {helperNote && (
            <p className="mt-3 text-[11px] text-slate-400">{helperNote}</p>
          )}

          {mode === "view" && (
            <div className="mt-5 flex items-center gap-2.5">
              {printHref && (
                <Link
                  href={printHref}
                  className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
                >
                  Print preview
                </Link>
              )}
              {exportHref && (
                <Link
                  href={exportHref}
                  className="rounded-lg bg-[#167C64] px-4 py-2 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-[#126652]"
                >
                  Export Excel
                </Link>
              )}
            </div>
          )}

          {mode !== "view" && (
            <div className="mt-4">
              <Link
                href={backHref}
                className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
              >
                Back to report
              </Link>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
