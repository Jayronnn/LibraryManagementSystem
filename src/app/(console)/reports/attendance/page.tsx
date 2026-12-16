"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronLeft, Search, Printer, Download, X } from "lucide-react";

interface AttendanceLogRow {
  id: string;
  time: string;
  studentId: string;
  program: "BEED" | "BECED" | "BPA";
  method: "RFID" | "Student ID";
}

const INITIAL_LOGS: AttendanceLogRow[] = [
  {
    id: "ATT-001",
    time: "10:42 AM",
    studentId: "2026-0098",
    program: "BEED",
    method: "RFID",
  },
  {
    id: "ATT-002",
    time: "10:38 AM",
    studentId: "2026-0142",
    program: "BECED",
    method: "Student ID",
  },
  {
    id: "ATT-003",
    time: "10:31 AM",
    studentId: "2026-0183",
    program: "BPA",
    method: "RFID",
  },
];

export default function AttendanceLogsPage() {
  const [search, setSearch] = React.useState("");
  const [selectedDate, setSelectedDate] = React.useState("17 Aug 2026");
  const [printPreviewOpen, setPrintPreviewOpen] = React.useState(false);

  const filteredLogs = INITIAL_LOGS.filter((row) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      row.time.toLowerCase().includes(q) ||
      row.studentId.toLowerCase().includes(q) ||
      row.program.toLowerCase().includes(q) ||
      row.method.toLowerCase().includes(q)
    );
  });

  const handleExportCsv = () => {
    if (typeof window === "undefined") return;
    const header = "Time,Student ID,Program,Method";
    const lines = filteredLogs.map(
      (r) => `${r.time},${r.studentId},${r.program},${r.method}`
    );
    const blob = new Blob([[header, ...lines].join("\n")], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.setAttribute("download", "attendance-logs-17-aug-2026.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-5">
      <div>
        <Link
          href="/reports"
          className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#010066] transition-colors"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          <span>Attendance &amp; Reports</span>
        </Link>
      </div>

      {/* Header + Top Right Actions */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#010066]">
            Attendance Logs
          </h1>
          <p className="mt-1 text-xs text-slate-400">
            Check-ins recorded through student ID or RFID.
          </p>
        </div>

        <div className="flex items-center gap-2 self-start">
          <button
            type="button"
            onClick={() => setPrintPreviewOpen(true)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200/90 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 transition-colors cursor-pointer"
          >
            <Printer className="h-3.5 w-3.5 text-slate-500" />
            <span>Print</span>
          </button>

          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#010066] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#00004d] transition-colors cursor-pointer"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Excel export</span>
          </button>
        </div>
      </div>

      {/* Summary Banner */}
      <div className="rounded-xl bg-[#EEF2FF] px-4 py-3.5">
        <p className="text-xs font-bold text-[#010066]">142 visits today</p>
        <p className="mt-0.5 text-[11px] text-[#010066]/80">
          {selectedDate} · Sample check-in log excerpt.
        </p>
      </div>

      {/* Search + Date + Table Card */}
      <div className="rounded-xl border border-slate-200/90 bg-white">
        <div className="flex flex-col gap-2.5 border-b border-slate-100 p-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search these records..."
              className="h-9 w-full rounded-lg border border-slate-200 bg-white pl-8.5 pr-3 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#010066] focus:outline-none"
            />
          </div>

          <button
            type="button"
            onClick={() =>
              setSelectedDate((prev) =>
                prev === "17 Aug 2026" ? "14 Aug 2026" : "17 Aug 2026"
              )
            }
            className="h-9 shrink-0 rounded-lg bg-[#EEF2FF] px-3.5 text-xs font-semibold text-[#010066] hover:bg-indigo-100 transition-colors cursor-pointer"
          >
            {selectedDate}
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-100 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                <th className="px-4 py-3">Time</th>
                <th className="px-4 py-3">Student ID</th>
                <th className="px-4 py-3">Program</th>
                <th className="px-4 py-3">Method</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredLogs.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-4 py-8 text-center text-xs text-slate-400"
                  >
                    No attendance records match your search.
                  </td>
                </tr>
              ) : (
                filteredLogs.map((row) => (
                  <tr
                    key={row.id}
                    className="hover:bg-slate-50/70 transition-colors"
                  >
                    <td className="px-4 py-3.5 font-semibold text-slate-800">
                      {row.time}
                    </td>
                    <td className="px-4 py-3.5 text-slate-500">
                      {row.studentId}
                    </td>
                    <td className="px-4 py-3.5 text-slate-500">
                      {row.program}
                    </td>
                    <td className="px-4 py-3.5 text-slate-500">
                      {row.method}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Print Preview Modal */}
      {printPreviewOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="fixed inset-0 bg-slate-950/50"
            onClick={() => setPrintPreviewOpen(false)}
          />
          <div className="relative z-10 w-full max-w-2xl rounded-xl border border-slate-200 bg-white p-6 shadow-xl">
            <div className="flex items-start justify-between border-b border-slate-100 pb-3">
              <div>
                <p className="text-[10px] font-bold tracking-widest text-[#D71F27] uppercase">
                  Print Preview
                </p>
                <h2 className="mt-0.5 text-base font-bold text-[#010066]">
                  Lyceum of Capas · Attendance Logs ({selectedDate})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setPrintPreviewOpen(false)}
                className="rounded-md p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700 cursor-pointer"
                aria-label="Close print preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 overflow-x-auto rounded-lg border border-slate-200">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-50 text-[10px] font-semibold uppercase text-slate-500">
                    <th className="px-3.5 py-2.5">Time</th>
                    <th className="px-3.5 py-2.5">Student ID</th>
                    <th className="px-3.5 py-2.5">Program</th>
                    <th className="px-3.5 py-2.5">Method</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredLogs.map((row) => (
                    <tr key={row.id}>
                      <td className="px-3.5 py-2.5 font-semibold text-slate-800">
                        {row.time}
                      </td>
                      <td className="px-3.5 py-2.5 text-slate-600">
                        {row.studentId}
                      </td>
                      <td className="px-3.5 py-2.5 text-slate-600">
                        {row.program}
                      </td>
                      <td className="px-3.5 py-2.5 text-slate-600">
                        {row.method}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="mt-5 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setPrintPreviewOpen(false)}
                className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 cursor-pointer"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  if (typeof window !== "undefined") window.print();
                }}
                className="rounded-lg bg-[#010066] px-4 py-2 text-xs font-semibold text-white hover:bg-[#00004d] cursor-pointer"
              >
                Print Sheet
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
