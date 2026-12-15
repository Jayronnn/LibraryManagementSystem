"use client";

import { useMemo, useState } from "react";
import { FileSpreadsheet, Search, X } from "lucide-react";
import { LibrarySidebar } from "@/components/LibrarySidebar";
import { TopBar } from "@/components/TopBar";
import {
  INITIAL_REPORTS,
  REPORT_METRICS,
  type ReportItem,
  type ReportStatus,
} from "@/data/reportRecords";

function ReportStatusBadge({ status }: { status: ReportStatus }) {
  const styles: Record<ReportStatus, string> = {
    Ready: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
    Generating: "bg-amber-50 text-amber-700 border-amber-200/80",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${styles[status]}`}
    >
      {status}
    </span>
  );
}

export default function ReportsPage() {
  const [reports, setReports] = useState<ReportItem[]>(INITIAL_REPORTS);
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string>(INITIAL_REPORTS[0].id);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const filteredReports = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return reports;
    return reports.filter(
      (r) =>
        r.name.toLowerCase().includes(q) ||
        r.includes.toLowerCase().includes(q) ||
        r.defaultPeriod.toLowerCase().includes(q)
    );
  }, [reports, query]);

  const activeReport =
    filteredReports.find((r) => r.id === selectedId) ??
    filteredReports[0] ??
    null;

  function handleGenerateReport(targetId?: string) {
    const idToUpdate = targetId ?? activeReport?.id;
    if (!idToUpdate) return;

    setReports((prev) =>
      prev.map((item) =>
        item.id === idToUpdate
          ? {
              ...item,
              lastGenerated: "17 Oct 2025",
              status: "Ready",
            }
          : item
      )
    );
    setSelectedId(idToUpdate);
    setIsPreviewOpen(true);
  }

  return (
    <div className="flex min-h-screen bg-[#F4F7F8] text-slate-900">
      <LibrarySidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar section="Reports" />

        <main className="mx-auto w-full max-w-6xl space-y-4 px-6 py-5">
          {/* Page Header */}
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold tracking-widest text-emerald-700">
                ADMINISTRATION
              </p>
              <h1 className="mt-0.5 text-2xl font-bold tracking-tight text-slate-900">
                Reports
              </h1>
              <p className="mt-0.5 text-xs text-slate-500">
                Generate operational reports for review, printing or Excel.
              </p>
            </div>

            <button
              type="button"
              onClick={() => handleGenerateReport()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#167C64] px-3.5 py-2 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-[#126652]"
            >
              <FileSpreadsheet className="h-3.5 w-3.5" />
              <span>Generate report</span>
            </button>
          </div>

          {/* 3 Summary Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {REPORT_METRICS.map((metric) => (
              <div
                key={metric.id}
                className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-2xs"
              >
                <p className="text-xs font-medium text-slate-500">
                  {metric.label}
                </p>
                <p className="mt-2 text-2xl font-bold tracking-tight tabular-nums text-slate-900">
                  {metric.value}
                </p>
              </div>
            ))}
          </div>

          {/* Report Library Card */}
          <section className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-semibold text-slate-900">
                  Report library
                </h2>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  Sample records · Academic year 2025–2026
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsPreviewOpen(true)}
                disabled={!activeReport}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-40"
              >
                Open report preview
              </button>
            </div>

            {/* Search Input */}
            <div className="relative mt-4">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Browse available reports"
                className="w-full rounded-lg border border-slate-200 bg-white py-2 pr-3 pl-8 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#167C64] focus:outline-none"
              />
            </div>

            {/* Table */}
            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200/80 bg-slate-50/70 text-[11px] font-medium text-slate-500">
                    <th className="px-3 py-2.5">Report</th>
                    <th className="px-3 py-2.5">Includes</th>
                    <th className="px-3 py-2.5">Default period</th>
                    <th className="px-3 py-2.5">Last generated</th>
                    <th className="px-3 py-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredReports.map((report) => {
                    const isSelected = activeReport?.id === report.id;
                    return (
                      <tr
                        key={report.id}
                        onClick={() => setSelectedId(report.id)}
                        className={`cursor-pointer transition-colors ${
                          isSelected
                            ? "bg-emerald-50/35"
                            : "hover:bg-slate-50/80"
                        }`}
                      >
                        <td className="px-3 py-3 font-semibold text-slate-800">
                          {report.name}
                        </td>
                        <td className="px-3 py-3 text-slate-600">
                          {report.includes}
                        </td>
                        <td className="px-3 py-3 text-slate-600">
                          {report.defaultPeriod}
                        </td>
                        <td className="px-3 py-3 tabular-nums text-slate-600">
                          {report.lastGenerated}
                        </td>
                        <td className="px-3 py-3">
                          <ReportStatusBadge status={report.status} />
                        </td>
                      </tr>
                    );
                  })}
                  {filteredReports.length === 0 && (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-3 py-8 text-center text-xs text-slate-400"
                      >
                        No matching reports found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Footer */}
            <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] text-slate-400">
              <span>{filteredReports.length} records shown</span>
              <span>Page 1 of 1</span>
            </div>
          </section>

          {/* Quick Report Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {INITIAL_REPORTS.map((rep) => {
              const isSelected = activeReport?.id === rep.id;
              return (
                <button
                  key={rep.id}
                  type="button"
                  onClick={() => setSelectedId(rep.id)}
                  className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors ${
                    isSelected
                      ? "border-[#167C64]/40 bg-white text-slate-900 shadow-2xs"
                      : "border-slate-200/90 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {rep.pillLabel}
                </button>
              );
            })}
          </div>
        </main>
      </div>

      {/* Report Preview Modal */}
      {isPreviewOpen && activeReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-5 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <div>
                <h3 className="text-sm font-semibold text-slate-900">
                  {activeReport.name}
                </h3>
                <p className="text-[11px] text-slate-400">
                  Oct 2025 · XLSX · Last generated {activeReport.lastGenerated}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setIsPreviewOpen(false)}
                className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-2.5 text-xs">
              <p className="text-[11px] font-medium text-slate-500">
                Includes: {activeReport.includes}
              </p>
              <ul className="space-y-2 rounded-lg border border-slate-200/80 bg-slate-50/70 p-3 text-slate-700">
                {activeReport.summaryHighlights.map((line) => (
                  <li key={line}>• {line}</li>
                ))}
              </ul>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsPreviewOpen(false)}
                  className="rounded-lg border border-slate-200 px-3 py-1.5 font-medium text-slate-600 hover:bg-slate-50"
                >
                  Close
                </button>
                <button
                  type="button"
                  onClick={() => setIsPreviewOpen(false)}
                  className="rounded-lg bg-[#167C64] px-3.5 py-1.5 font-semibold text-white hover:bg-[#126652]"
                >
                  Export XLSX
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
