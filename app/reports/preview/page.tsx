"use client";

import Link from "next/link";

const ATTENDANCE_ROWS = [
  { date: "13 Oct 2025", visits: "82", uniqueStudents: "71" },
  { date: "14 Oct 2025", visits: "96", uniqueStudents: "79" },
  { date: "15 Oct 2025", visits: "88", uniqueStudents: "74" },
  { date: "16 Oct 2025", visits: "91", uniqueStudents: "76" },
  { date: "17 Oct 2025", visits: "94", uniqueStudents: "78" },
  { date: "Total", visits: "451", uniqueStudents: "378 (unique in period)" },
];

export default function ReportPreviewPage() {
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

      <main className="mx-auto max-w-xl px-4 py-10">
        <div className="rounded-xl border border-slate-200/90 bg-white p-7 shadow-2xs">
          <p className="text-[10px] font-semibold tracking-widest text-emerald-700">
            REPORT PREVIEW
          </p>
          <h1 className="mt-1 text-xl font-bold tracking-tight text-slate-900">
            Attendance summary
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            13–17 October 2025 · Term: AY 2025–2026
          </p>

          <div className="mt-5 overflow-x-auto rounded-lg border border-slate-200/80">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-emerald-200/70 bg-emerald-50/70 text-[11px] font-semibold text-emerald-950">
                  <th className="px-3 py-2">Date</th>
                  <th className="px-3 py-2">Visits</th>
                  <th className="px-3 py-2">Unique students</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {ATTENDANCE_ROWS.map((row, idx) => {
                  const isTotal = idx === ATTENDANCE_ROWS.length - 1;
                  return (
                    <tr
                      key={row.date}
                      className={isTotal ? "bg-slate-50/80 font-semibold" : ""}
                    >
                      <td className="px-3 py-2 tabular-nums text-slate-700">
                        {row.date}
                      </td>
                      <td className="px-3 py-2 tabular-nums text-slate-700">
                        {row.visits}
                      </td>
                      <td className="px-3 py-2 text-slate-600">
                        {row.uniqueStudents}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          <div className="mt-5 flex items-center gap-2.5">
            <Link
              href="/reports/print"
              className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
            >
              Print preview
            </Link>
            <Link
              href="/reports/export"
              className="rounded-lg bg-[#167C64] px-4 py-2 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-[#126652]"
            >
              Export Excel
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
