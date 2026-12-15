"use client";

import { useMemo, useState } from "react";
import { Plus, Search, X } from "lucide-react";
import { LibrarySidebar } from "@/components/LibrarySidebar";
import { TopBar } from "@/components/TopBar";
import {
  ACQUISITION_METRICS,
  INITIAL_ACQUISITIONS,
  type AcquisitionRecord,
  type AcquisitionSource,
  type AcquisitionStatus,
} from "@/data/acquisitionsRecords";

function StatusBadge({ status }: { status: AcquisitionStatus }) {
  const styles: Record<AcquisitionStatus, string> = {
    Received: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
    Ordered: "bg-sky-50 text-sky-700 border-sky-200/80",
    "For cataloging": "bg-amber-50 text-amber-700 border-amber-200/80",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${styles[status]}`}
    >
      {status}
    </span>
  );
}

export default function AcquisitionsPage() {
  const [records, setRecords] =
    useState<AcquisitionRecord[]>(INITIAL_ACQUISITIONS);
  const [query, setQuery] = useState("");
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [title, setTitle] = useState("");
  const [source, setSource] = useState<AcquisitionSource>("Purchase");
  const [supplierOrDonor, setSupplierOrDonor] = useState("");
  const [copies, setCopies] = useState("5");
  const [totalCost, setTotalCost] = useState("4500");
  const [status, setStatus] = useState<AcquisitionStatus>("Received");

  const filteredRecords = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return records;
    return records.filter(
      (r) =>
        r.title.toLowerCase().includes(q) ||
        r.reference.toLowerCase().includes(q) ||
        r.supplierOrDonor.toLowerCase().includes(q) ||
        r.source.toLowerCase().includes(q)
    );
  }, [records, query]);

  function handleAddAcquisition(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !supplierOrDonor.trim()) return;

    const nextNum = 62 + records.length - INITIAL_ACQUISITIONS.length + 1;
    const parsedCopies = Math.max(1, Number.parseInt(copies, 10) || 1);
    const parsedCost =
      source === "Donation" ? 0 : Math.max(0, Number.parseFloat(totalCost) || 0);

    const newItem: AcquisitionRecord = {
      id: `acq-${Date.now()}`,
      title: title.trim(),
      reference: `ACQ-00${nextNum}`,
      source,
      supplierOrDonor: supplierOrDonor.trim(),
      copies: parsedCopies,
      totalCost: parsedCost,
      status,
    };

    setRecords((prev) => [newItem, ...prev]);
    setTitle("");
    setSource("Purchase");
    setSupplierOrDonor("");
    setCopies("5");
    setTotalCost("4500");
    setStatus("Received");
    setIsModalOpen(false);
  }

  return (
    <div className="flex min-h-screen bg-[#F4F7F8] text-slate-900">
      <LibrarySidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar section="Acquisitions" />

        <main className="mx-auto w-full max-w-6xl space-y-4 px-6 py-5">
          {/* Header */}
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold tracking-widest text-emerald-700">
                COLLECTION MANAGEMENT
              </p>
              <h1 className="mt-0.5 text-2xl font-bold tracking-tight text-slate-900">
                Acquisitions
              </h1>
              <p className="mt-0.5 text-xs text-slate-500">
                Record purchases and donations, and track their cost.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#167C64] px-3.5 py-2 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-[#126652]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Record acquisition</span>
            </button>
          </div>

          {/* 3 Summary Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {ACQUISITION_METRICS.map((metric) => (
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

          {/* Acquisition Register Card */}
          <section className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-2xs">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                Acquisition register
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
                placeholder="Search supplier, title or reference"
                className="w-full rounded-lg border border-slate-200 bg-white py-2 pr-3 pl-8 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#167C64] focus:outline-none"
              />
            </div>

            {/* Table */}
            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200/80 bg-slate-50/70 text-[11px] font-medium text-slate-500">
                    <th className="px-3 py-2.5">Title / Reference</th>
                    <th className="px-3 py-2.5">Source</th>
                    <th className="px-3 py-2.5">Supplier / Donor</th>
                    <th className="px-3 py-2.5">Qty / Total cost</th>
                    <th className="px-3 py-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredRecords.map((item) => (
                    <tr
                      key={item.id}
                      className="transition-colors hover:bg-slate-50/80"
                    >
                      <td className="px-3 py-3">
                        <p className="font-semibold text-slate-800">
                          {item.title}
                        </p>
                        <p className="mt-0.5 text-[11px] tabular-nums text-slate-400">
                          {item.reference}
                        </p>
                      </td>
                      <td className="px-3 py-3 text-slate-600">{item.source}</td>
                      <td className="px-3 py-3 text-slate-700">
                        {item.supplierOrDonor}
                      </td>
                      <td className="px-3 py-3 tabular-nums text-slate-700">
                        {item.copies} {item.copies === 1 ? "copy" : "copies"} · ₱
                        {item.totalCost.toLocaleString("en-PH")}
                      </td>
                      <td className="px-3 py-3">
                        <StatusBadge status={item.status} />
                      </td>
                    </tr>
                  ))}
                  {filteredRecords.length === 0 && (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-3 py-8 text-center text-xs text-slate-400"
                      >
                        No matching acquisition records found.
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

      {/* Record Acquisition Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-5 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-semibold text-slate-900">
                Record acquisition
              </h3>
              <button
                type="button"
                onClick={() => setIsModalOpen(false)}
                className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form
              onSubmit={handleAddAcquisition}
              className="mt-4 space-y-3 text-xs"
            >
              <div>
                <label className="block font-medium text-slate-700">
                  Book title
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Principles of Economics"
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-[#167C64] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-700">
                    Source
                  </label>
                  <select
                    value={source}
                    onChange={(e) => {
                      const nextSource = e.target.value as AcquisitionSource;
                      setSource(nextSource);
                      if (nextSource === "Donation") setTotalCost("0");
                    }}
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 focus:border-[#167C64] focus:outline-none"
                  >
                    <option value="Purchase">Purchase</option>
                    <option value="Donation">Donation</option>
                  </select>
                </div>
                <div>
                  <label className="block font-medium text-slate-700">
                    Status
                  </label>
                  <select
                    value={status}
                    onChange={(e) =>
                      setStatus(e.target.value as AcquisitionStatus)
                    }
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 focus:border-[#167C64] focus:outline-none"
                  >
                    <option value="Received">Received</option>
                    <option value="Ordered">Ordered</option>
                    <option value="For cataloging">For cataloging</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block font-medium text-slate-700">
                  Supplier / Donor
                </label>
                <input
                  type="text"
                  required
                  value={supplierOrDonor}
                  onChange={(e) => setSupplierOrDonor(e.target.value)}
                  placeholder="e.g., Academic Books PH"
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-[#167C64] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-700">
                    Copies
                  </label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={copies}
                    onChange={(e) => setCopies(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-[#167C64] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-700">
                    Total cost (₱)
                  </label>
                  <input
                    type="number"
                    min={0}
                    disabled={source === "Donation"}
                    value={source === "Donation" ? "0" : totalCost}
                    onChange={(e) => setTotalCost(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-[#167C64] focus:outline-none disabled:bg-slate-50 disabled:text-slate-400"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-lg border border-slate-200 px-3 py-1.5 font-medium text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#167C64] px-3.5 py-1.5 font-semibold text-white hover:bg-[#126652]"
                >
                  Save acquisition
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
