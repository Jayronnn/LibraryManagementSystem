"use client";

import { useMemo, useState } from "react";
import { Plus, Search, X } from "lucide-react";
import { LibrarySidebar } from "@/components/LibrarySidebar";
import { TopBar } from "@/components/TopBar";
import {
  ATTENDANCE_METRICS,
  INITIAL_ATTENDANCE_VISITS,
  type AttendanceVisit,
  type CheckInMethod,
  type VisitStatus,
} from "@/data/attendanceRecords";

function VisitBadge({ status }: { status: VisitStatus }) {
  const styles: Record<VisitStatus, string> = {
    "Checked in": "bg-emerald-50 text-emerald-700 border-emerald-200/80",
    "Checked out": "bg-slate-100 text-slate-600 border-slate-200/80",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${styles[status]}`}
    >
      {status}
    </span>
  );
}

export default function AttendancePage() {
  const [visits, setVisits] =
    useState<AttendanceVisit[]>(INITIAL_ATTENDANCE_VISITS);
  const [query, setQuery] = useState("");
  const [reportNotice, setReportNotice] = useState<string | null>(null);
  const [isCheckInOpen, setIsCheckInOpen] = useState(false);

  const [studentName, setStudentName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [program, setProgram] = useState("BS Information Technology");
  const [method, setMethod] = useState<CheckInMethod>("RFID");

  const filteredVisits = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return visits;
    return visits.filter(
      (v) =>
        v.studentName.toLowerCase().includes(q) ||
        v.studentId.toLowerCase().includes(q) ||
        v.program.toLowerCase().includes(q) ||
        v.method.toLowerCase().includes(q)
    );
  }, [visits, query]);

  function handleRecordCheckIn(e: React.FormEvent) {
    e.preventDefault();
    if (!studentName.trim()) return;

    const nowTime = new Date().toLocaleTimeString("en-US", {
      hour: "2-digit",
      minute: "2-digit",
    });

    const newVisit: AttendanceVisit = {
      id: `att-${Date.now()}`,
      studentName: studentName.trim(),
      studentId: studentId.trim() || "2025-0501",
      program: program.trim() || "BS Information Technology",
      checkInTime: nowTime,
      method,
      status: "Checked in",
    };

    setVisits((prev) => [newVisit, ...prev]);
    setStudentName("");
    setStudentId("");
    setProgram("BS Information Technology");
    setMethod("RFID");
    setIsCheckInOpen(false);
  }

  function handleAttendanceReport() {
    const header = "Student Name,Student ID,Program,Check-in,Method,Status";
    const rows = filteredVisits.map(
      (v) =>
        `"${v.studentName}","${v.studentId}","${v.program}","${v.checkInTime}","${v.method}","${v.status}"`
    );
    const csv = [header, ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "attendance-report-2025-10-17.csv";
    link.click();
    URL.revokeObjectURL(url);
    setReportNotice("Exported attendance-report-2025-10-17.csv");
  }

  return (
    <div className="flex min-h-screen bg-[#F4F7F8] text-slate-900">
      <LibrarySidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar section="Attendance" />

        <main className="mx-auto w-full max-w-6xl space-y-4 px-6 py-5">
          {/* Page Header */}
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold tracking-widest text-emerald-700">
                LIBRARY SERVICES
              </p>
              <h1 className="mt-0.5 text-2xl font-bold tracking-tight text-slate-900">
                Attendance
              </h1>
              <p className="mt-0.5 text-xs text-slate-500">
                Monitor library visits and record student ID or RFID check-ins.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsCheckInOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#167C64] px-3.5 py-2 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-[#126652]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Record check-in</span>
            </button>
          </div>

          {/* 3 Summary Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {ATTENDANCE_METRICS.map((metric) => (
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

          {/* Visit Log Table Card */}
          <section className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-semibold text-slate-900">
                  Visit log
                </h2>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  Sample records · Academic year 2025–2026
                </p>
              </div>

              <button
                type="button"
                onClick={handleAttendanceReport}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
              >
                Attendance report
              </button>
            </div>

            {reportNotice && (
              <p className="mt-2 text-[11px] font-medium text-emerald-700">
                {reportNotice}
              </p>
            )}

            {/* Search Input */}
            <div className="relative mt-4">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search student name or ID"
                className="w-full rounded-lg border border-slate-200 bg-white py-2 pr-3 pl-8 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#167C64] focus:outline-none"
              />
            </div>

            {/* Table */}
            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200/80 bg-slate-50/70 text-[11px] font-medium text-slate-500">
                    <th className="px-3 py-2.5">Student / ID</th>
                    <th className="px-3 py-2.5">Program</th>
                    <th className="px-3 py-2.5">Check-in</th>
                    <th className="px-3 py-2.5">Method</th>
                    <th className="px-3 py-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredVisits.map((visit) => (
                    <tr
                      key={visit.id}
                      className="transition-colors hover:bg-slate-50/80"
                    >
                      <td className="px-3 py-3">
                        <p className="font-semibold text-slate-800">
                          {visit.studentName}
                        </p>
                        <p className="mt-0.5 text-[11px] tabular-nums text-slate-400">
                          {visit.studentId}
                        </p>
                      </td>
                      <td className="px-3 py-3 text-slate-700">
                        {visit.program}
                      </td>
                      <td className="px-3 py-3 tabular-nums text-slate-600">
                        {visit.checkInTime}
                      </td>
                      <td className="px-3 py-3 text-slate-600">
                        {visit.method}
                      </td>
                      <td className="px-3 py-3">
                        <VisitBadge status={visit.status} />
                      </td>
                    </tr>
                  ))}
                  {filteredVisits.length === 0 && (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-3 py-8 text-center text-xs text-slate-400"
                      >
                        No matching attendance records found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Footer */}
            <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] text-slate-400">
              <span>{filteredVisits.length} records shown</span>
              <span>Page 1 of 1</span>
            </div>
          </section>
        </main>
      </div>

      {/* Record Check-In Modal */}
      {isCheckInOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-5 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-semibold text-slate-900">
                Record student check-in
              </h3>
              <button
                type="button"
                onClick={() => setIsCheckInOpen(false)}
                className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form
              onSubmit={handleRecordCheckIn}
              className="mt-4 space-y-3 text-xs"
            >
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-700">
                    Student name
                  </label>
                  <input
                    type="text"
                    required
                    value={studentName}
                    onChange={(e) => setStudentName(e.target.value)}
                    placeholder="e.g., Sofia Garcia"
                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-[#167C64] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-700">
                    Student ID
                  </label>
                  <input
                    type="text"
                    value={studentId}
                    onChange={(e) => setStudentId(e.target.value)}
                    placeholder="2024-0512"
                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-[#167C64] focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-700">
                    Program
                  </label>
                  <input
                    type="text"
                    value={program}
                    onChange={(e) => setProgram(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-[#167C64] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-700">
                    Check-in method
                  </label>
                  <select
                    value={method}
                    onChange={(e) => setMethod(e.target.value as CheckInMethod)}
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 focus:border-[#167C64] focus:outline-none"
                  >
                    <option value="RFID">RFID</option>
                    <option value="Student ID">Student ID</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCheckInOpen(false)}
                  className="rounded-lg border border-slate-200 px-3 py-1.5 font-medium text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#167C64] px-3.5 py-1.5 font-semibold text-white hover:bg-[#126652]"
                >
                  Save check-in
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
