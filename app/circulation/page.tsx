"use client";

import { useMemo, useState } from "react";
import { Plus, Search, X } from "lucide-react";
import { LibrarySidebar } from "@/components/LibrarySidebar";
import { TopBar } from "@/components/TopBar";
import {
  CIRCULATION_METRICS,
  INITIAL_CIRCULATION_LOANS,
  type CirculationLoan,
  type LoanStatus,
} from "@/data/circulationRecords";

function LoanStatusBadge({ status }: { status: LoanStatus }) {
  const styles: Record<LoanStatus, string> = {
    "On loan": "bg-sky-50 text-sky-700 border-sky-200/80",
    "Due today": "bg-amber-50 text-amber-700 border-amber-200/80",
    Overdue: "bg-rose-50 text-rose-700 border-rose-200/80",
    Returned: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${styles[status]}`}
    >
      {status}
    </span>
  );
}

export default function CirculationPage() {
  const [loans, setLoans] = useState<CirculationLoan[]>(INITIAL_CIRCULATION_LOANS);
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string>(
    INITIAL_CIRCULATION_LOANS[0].id
  );
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);

  const [borrowerName, setBorrowerName] = useState("");
  const [borrowerId, setBorrowerId] = useState("");
  const [title, setTitle] = useState("");
  const [barcode, setBarcode] = useState("");
  const [dueDate, setDueDate] = useState("24 Oct 2025");

  const filteredLoans = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return loans;
    return loans.filter(
      (l) =>
        l.borrowerName.toLowerCase().includes(q) ||
        l.borrowerId.toLowerCase().includes(q) ||
        l.title.toLowerCase().includes(q) ||
        l.barcode.toLowerCase().includes(q)
    );
  }, [loans, query]);

  const activeLoan =
    filteredLoans.find((l) => l.id === selectedId) ?? filteredLoans[0] ?? null;

  function handleReturnItem() {
    if (!activeLoan) return;
    setLoans((prev) =>
      prev.map((item) =>
        item.id === activeLoan.id ? { ...item, status: "Returned" } : item
      )
    );
  }

  function handleRenewLoan() {
    if (!activeLoan) return;
    setLoans((prev) =>
      prev.map((item) =>
        item.id === activeLoan.id
          ? { ...item, status: "On loan", dueDate: "31 Oct 2025" }
          : item
      )
    );
  }

  function handleCheckout(e: React.FormEvent) {
    e.preventDefault();
    if (!borrowerName.trim() || !title.trim()) return;

    const newLoan: CirculationLoan = {
      id: `ln-${Date.now()}`,
      borrowerName: borrowerName.trim(),
      borrowerId: borrowerId.trim() || "2025-00100",
      title: title.trim(),
      barcode: barcode.trim() || `1000${3000 + loans.length}`,
      dueDate: dueDate.trim() || "24 Oct 2025",
      status: "On loan",
    };

    setLoans((prev) => [newLoan, ...prev]);
    setSelectedId(newLoan.id);
    setBorrowerName("");
    setBorrowerId("");
    setTitle("");
    setBarcode("");
    setDueDate("24 Oct 2025");
    setIsCheckoutOpen(false);
  }

  return (
    <div className="flex min-h-screen bg-[#F4F7F8] text-slate-900">
      <LibrarySidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar section="Circulation" />

        <main className="mx-auto w-full max-w-6xl space-y-4 px-6 py-5">
          {/* Page Header */}
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold tracking-widest text-emerald-700">
                PATRON SERVICE
              </p>
              <h1 className="mt-0.5 text-2xl font-bold tracking-tight text-slate-900">
                Circulation
              </h1>
              <p className="mt-0.5 text-xs text-slate-500">
                Manage checkouts, returns, renewals and overdue items.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsCheckoutOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#167C64] px-3.5 py-2 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-[#126652]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Check out book</span>
            </button>
          </div>

          {/* 3 Summary Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {CIRCULATION_METRICS.map((metric) => (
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

          {/* Active and Recent Loans Card */}
          <section className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-semibold text-slate-900">
                  Active and recent loans
                </h2>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  Sample records · Academic year 2025–2026
                </p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handleReturnItem}
                  disabled={!activeLoan || activeLoan.status === "Returned"}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-40"
                >
                  Return item
                </button>
                <button
                  type="button"
                  onClick={handleRenewLoan}
                  disabled={!activeLoan || activeLoan.status === "Returned"}
                  className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-40"
                >
                  Renew loan
                </button>
              </div>
            </div>

            {/* Search Input */}
            <div className="relative mt-4">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search borrower, title or barcode"
                className="w-full rounded-lg border border-slate-200 bg-white py-2 pr-3 pl-8 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#167C64] focus:outline-none"
              />
            </div>

            {/* Table */}
            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200/80 bg-slate-50/70 text-[11px] font-medium text-slate-500">
                    <th className="px-3 py-2.5">Borrower / Student ID</th>
                    <th className="px-3 py-2.5">Title</th>
                    <th className="px-3 py-2.5">Barcode</th>
                    <th className="px-3 py-2.5">Due date</th>
                    <th className="px-3 py-2.5">Loan</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredLoans.map((loan) => {
                    const isSelected = activeLoan?.id === loan.id;
                    return (
                      <tr
                        key={loan.id}
                        onClick={() => setSelectedId(loan.id)}
                        className={`cursor-pointer transition-colors ${
                          isSelected
                            ? "bg-emerald-50/35"
                            : "hover:bg-slate-50/80"
                        }`}
                      >
                        <td className="px-3 py-3">
                          <p className="font-semibold text-slate-800">
                            {loan.borrowerName}
                          </p>
                          <p className="mt-0.5 text-[11px] tabular-nums text-slate-400">
                            {loan.borrowerId}
                          </p>
                        </td>
                        <td className="px-3 py-3 text-slate-700">
                          {loan.title}
                        </td>
                        <td className="px-3 py-3 tabular-nums text-slate-600">
                          {loan.barcode}
                        </td>
                        <td className="px-3 py-3 tabular-nums text-slate-600">
                          {loan.dueDate}
                        </td>
                        <td className="px-3 py-3">
                          <LoanStatusBadge status={loan.status} />
                        </td>
                      </tr>
                    );
                  })}
                  {filteredLoans.length === 0 && (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-3 py-8 text-center text-xs text-slate-400"
                      >
                        No matching circulation records found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Footer */}
            <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] text-slate-400">
              <span>{filteredLoans.length} records shown</span>
              <span>Page 1 of 1</span>
            </div>
          </section>
        </main>
      </div>

      {/* Check Out Book Modal */}
      {isCheckoutOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-5 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-semibold text-slate-900">
                Check out book
              </h3>
              <button
                type="button"
                onClick={() => setIsCheckoutOpen(false)}
                className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleCheckout} className="mt-4 space-y-3 text-xs">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-700">
                    Borrower name
                  </label>
                  <input
                    type="text"
                    required
                    value={borrowerName}
                    onChange={(e) => setBorrowerName(e.target.value)}
                    placeholder="e.g., Marco Ramos"
                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-[#167C64] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-700">
                    Student ID
                  </label>
                  <input
                    type="text"
                    value={borrowerId}
                    onChange={(e) => setBorrowerId(e.target.value)}
                    placeholder="2024-01022"
                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-[#167C64] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block font-medium text-slate-700">
                  Book title
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Understanding the Self"
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-[#167C64] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-700">
                    Barcode
                  </label>
                  <input
                    type="text"
                    value={barcode}
                    onChange={(e) => setBarcode(e.target.value)}
                    placeholder="10002471"
                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-[#167C64] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-700">
                    Due date
                  </label>
                  <input
                    type="text"
                    value={dueDate}
                    onChange={(e) => setDueDate(e.target.value)}
                    placeholder="24 Oct 2025"
                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-[#167C64] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsCheckoutOpen(false)}
                  className="rounded-lg border border-slate-200 px-3 py-1.5 font-medium text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#167C64] px-3.5 py-1.5 font-semibold text-white hover:bg-[#126652]"
                >
                  Confirm checkout
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
