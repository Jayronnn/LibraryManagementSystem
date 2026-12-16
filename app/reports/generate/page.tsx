"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

const REPORT_PILLS = [
  "Circulation summary",
  "Inventory condition",
  "Acquisition summary",
];

export default function GenerateReportPage() {
  const router = useRouter();
  const [reportType, setReportType] = useState("Attendance summary");
  const [reportingMonth, setReportingMonth] = useState("Oct 2025");
  const [fromDate, setFromDate] = useState("01 Oct 2025");
  const [toDate, setToDate] = useState("17 Oct 2025");

  function handleOpenPreview(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams({
      report: reportType.trim() || "Attendance summary",
      from: fromDate.trim() || "01 Oct 2025",
      to: toDate.trim() || "17 Oct 2025",
    });
    router.push(`/reports/loading?${params.toString()}`);
  }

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
            REPORTS
          </p>
          <h1 className="mt-1 text-xl font-bold tracking-tight text-slate-900">
            Generate report
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Select a report type and date range to build a printable summary.
          </p>

          <form
            onSubmit={handleOpenPreview}
            className="mt-5 space-y-3.5 text-xs"
          >
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label className="block font-medium text-slate-700">
                  Report type
                </label>
                <select
                  value={reportType}
                  onChange={(e) => setReportType(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#167C64] focus:outline-none"
                >
                  <option value="Attendance summary">Attendance summary</option>
                  <option value="Circulation summary">
                    Circulation summary
                  </option>
                  <option value="Inventory condition">
                    Inventory condition
                  </option>
                  <option value="Acquisition summary">
                    Acquisition summary
                  </option>
                </select>
              </div>

              <div>
                <label className="block font-medium text-slate-700">
                  Reporting month
                </label>
                <input
                  type="text"
                  value={reportingMonth}
                  onChange={(e) => setReportingMonth(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#167C64] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-700">
                  From date
                </label>
                <input
                  type="text"
                  value={fromDate}
                  onChange={(e) => setFromDate(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#167C64] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-700">
                  To date
                </label>
                <input
                  type="text"
                  value={toDate}
                  onChange={(e) => setToDate(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#167C64] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              {REPORT_PILLS.map((pill) => (
                <button
                  key={pill}
                  type="button"
                  onClick={() => setReportType(pill)}
                  className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition-colors ${
                    reportType === pill
                      ? "border-[#167C64]/50 bg-emerald-50/50 text-emerald-900"
                      : "border-slate-200 bg-white text-slate-600 hover:bg-slate-50"
                  }`}
                >
                  {pill}
                </button>
              ))}
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <Link
                href="/reports"
                className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
              >
                Cancel
              </Link>
              <button
                type="submit"
                className="rounded-lg bg-[#167C64] px-4 py-2 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-[#126652]"
              >
                Open report preview
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
