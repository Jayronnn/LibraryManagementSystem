"use client";

import { useMemo, useState } from "react";
import { Search, ShieldCheck, X } from "lucide-react";
import { LibrarySidebar } from "@/components/LibrarySidebar";
import { TopBar } from "@/components/TopBar";
import {
  CLEARANCE_METRICS,
  INITIAL_CLEARANCE_RECORDS,
  type ClearanceRecord,
  type ClearanceStatus,
} from "@/data/clearanceRecords";

function ClearanceBadge({ status }: { status: ClearanceStatus }) {
  const styles: Record<ClearanceStatus, string> = {
    "Ready to approve": "bg-emerald-50 text-emerald-700 border-emerald-200/80",
    Blocked: "bg-rose-50 text-rose-700 border-rose-200/80",
    Approved: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
    Pending: "bg-amber-50 text-amber-700 border-amber-200/80",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${styles[status]}`}
    >
      {status}
    </span>
  );
}

export default function LibraryClearancePage() {
  const [records, setRecords] = useState<ClearanceRecord[]>(
    INITIAL_CLEARANCE_RECORDS
  );
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string>(
    INITIAL_CLEARANCE_RECORDS[0].id
  );
  const [isReviewOpen, setIsReviewOpen] = useState(false);

  const filteredRecords = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return records;
    return records.filter(
      (r) =>
        r.studentName.toLowerCase().includes(q) ||
        r.studentId.toLowerCase().includes(q) ||
        r.program.toLowerCase().includes(q) ||
        r.status.toLowerCase().includes(q)
    );
  }, [records, query]);

  const activeRecord =
    filteredRecords.find((r) => r.id === selectedId) ??
    filteredRecords[0] ??
    null;

  function updateClearanceStatus(nextStatus: ClearanceStatus) {
    if (!activeRecord) return;
    setRecords((prev) =>
      prev.map((item) =>
        item.id === activeRecord.id
          ? {
              ...item,
              status: nextStatus,
              outstandingItems:
                nextStatus === "Approved" ? "None" : item.outstandingItems,
            }
          : item
      )
    );
    setIsReviewOpen(false);
  }

  return (
    <div className="flex min-h-screen bg-[#F4F7F8] text-slate-900">
      <LibrarySidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar section="Library Clearance" />

        <main className="mx-auto w-full max-w-6xl space-y-4 px-6 py-5">
          {/* Page Header */}
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold tracking-widest text-emerald-700">
                LIBRARY SERVICES
              </p>
              <h1 className="mt-0.5 text-2xl font-bold tracking-tight text-slate-900">
                Library Clearance
              </h1>
              <p className="mt-0.5 text-xs text-slate-500">
                Review outstanding items and approve eligible clearances.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsReviewOpen(true)}
              disabled={!activeRecord}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#167C64] px-3.5 py-2 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-[#126652] disabled:opacity-40"
            >
              <ShieldCheck className="h-3.5 w-3.5" />
              <span>Review clearance</span>
            </button>
          </div>

          {/* 3 Summary Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {CLEARANCE_METRICS.map((metric) => (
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

          {/* Student Clearance Queue Table Card */}
          <section className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-2xs">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                Student clearance queue
              </h2>
              <p className="mt-0.5 text-[11px] text-slate-400">
                Sample records · Academic year 2025–2026
              </p>
            </div>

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
                    <th className="px-3 py-2.5">Outstanding items</th>
                    <th className="px-3 py-2.5">Requested</th>
                    <th className="px-3 py-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredRecords.map((record) => {
                    const isSelected = activeRecord?.id === record.id;
                    return (
                      <tr
                        key={record.id}
                        onClick={() => setSelectedId(record.id)}
                        className={`cursor-pointer transition-colors ${
                          isSelected
                            ? "bg-emerald-50/35"
                            : "hover:bg-slate-50/80"
                        }`}
                      >
                        <td className="px-3 py-3">
                          <p className="font-semibold text-slate-800">
                            {record.studentName}
                          </p>
                          <p className="mt-0.5 text-[11px] tabular-nums text-slate-400">
                            {record.studentId}
                          </p>
                        </td>
                        <td className="px-3 py-3 text-slate-700">
                          {record.program}
                        </td>
                        <td className="px-3 py-3 text-slate-600">
                          {record.outstandingItems}
                        </td>
                        <td className="px-3 py-3 tabular-nums text-slate-600">
                          {record.requestedDate}
                        </td>
                        <td className="px-3 py-3">
                          <ClearanceBadge status={record.status} />
                        </td>
                      </tr>
                    );
                  })}
                  {filteredRecords.length === 0 && (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-3 py-8 text-center text-xs text-slate-400"
                      >
                        No matching student clearance records found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Footer */}
            <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] text-slate-400">
              <span>{filteredRecords.length} records shown</span>
              <span>Page 1 of 1</span>
            </div>
          </section>
        </main>
      </div>

      {/* Review Clearance Modal */}
      {isReviewOpen && activeRecord && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-5 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-semibold text-slate-900">
                Review student clearance
              </h3>
              <button
                type="button"
                onClick={() => setIsReviewOpen(false)}
                className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-3 text-xs">
              <div className="rounded-lg border border-slate-200/80 bg-slate-50/70 p-3">
                <p className="font-semibold text-slate-900">
                  {activeRecord.studentName}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-500">
                  {activeRecord.studentId} · {activeRecord.program}
                </p>
                <div className="mt-2 flex items-center justify-between border-t border-slate-200/70 pt-2">
                  <span className="text-slate-500">Outstanding items:</span>
                  <span className="font-medium text-slate-800">
                    {activeRecord.outstandingItems}
                  </span>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => updateClearanceStatus("Blocked")}
                  className="rounded-lg border border-rose-200 bg-rose-50 px-3 py-1.5 font-medium text-rose-700 hover:bg-rose-100"
                >
                  Block clearance
                </button>
                <button
                  type="button"
                  onClick={() => updateClearanceStatus("Approved")}
                  className="rounded-lg bg-[#167C64] px-3.5 py-1.5 font-semibold text-white hover:bg-[#126652]"
                >
                  Approve clearance
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
