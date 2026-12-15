"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

function ReportLoadingContent() {
  const searchParams = useSearchParams();
  const report = searchParams.get("report") || "Attendance summary";
  const from = searchParams.get("from") || "01 Oct 2025";
  const to = searchParams.get("to") || "17 Oct 2025";

  return (
    <main className="mx-auto max-w-xl px-4 py-10">
      <div className="rounded-xl border border-slate-200/90 bg-white p-7 shadow-2xs">
        <p className="text-[10px] font-semibold tracking-widest text-emerald-700">
          GENERATE REPORT
        </p>
        <h1 className="mt-1 text-xl font-bold tracking-tight text-slate-900">
          Report loading
        </h1>
        <p className="mt-1 text-xs text-slate-500">
          The preview opens automatically when generation finishes.
        </p>

        <div className="mt-5 rounded-lg border border-emerald-200/80 bg-emerald-50/70 px-4 py-3.5">
          <p className="text-xs font-bold text-emerald-900">
            Generating report...
          </p>
          <p className="mt-1 text-xs text-emerald-800">
            Preparing {report} for {from}–{to}.
          </p>
        </div>

        <div className="mt-5">
          <Link
            href="/reports"
            className="inline-flex items-center rounded-lg border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
          >
            Open preview
          </Link>
        </div>
      </div>
    </main>
  );
}

export default function ReportLoadingPage() {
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
          Back to Reports
        </Link>
      </header>

      <Suspense fallback={null}>
        <ReportLoadingContent />
      </Suspense>
    </div>
  );
}
