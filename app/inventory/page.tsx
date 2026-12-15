"use client";

import { useMemo, useState } from "react";
import { CheckCircle2, Search, X } from "lucide-react";
import { LibrarySidebar } from "@/components/LibrarySidebar";
import { TopBar } from "@/components/TopBar";
import {
  INITIAL_INVENTORY_COPIES,
  INVENTORY_METRICS,
  type CopyCondition,
  type InventoryCopy,
} from "@/data/inventoryRecords";

function ConditionBadge({ condition }: { condition: CopyCondition }) {
  const styles: Record<CopyCondition, string> = {
    "On loan": "bg-sky-50 text-sky-700 border-sky-200/80",
    Available: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
    Missing: "bg-rose-50 text-rose-700 border-rose-200/80",
    Damaged: "bg-amber-50 text-amber-700 border-amber-200/80",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${styles[condition]}`}
    >
      {condition}
    </span>
  );
}

export default function InventoryPage() {
  const [copies, setCopies] = useState<InventoryCopy[]>(INITIAL_INVENTORY_COPIES);
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string>(
    INITIAL_INVENTORY_COPIES[0].id
  );
  const [isVerifyOpen, setIsVerifyOpen] = useState(false);

  const [scanInput, setScanInput] = useState("10002701");
  const [nextCondition, setNextCondition] = useState<CopyCondition>("Available");
  const [nextLocation, setNextLocation] = useState("General · C-04");

  const filteredCopies = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return copies;
    return copies.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.accessionBarcode.toLowerCase().includes(q) ||
        c.location.toLowerCase().includes(q)
    );
  }, [copies, query]);

  const activeCopy =
    filteredCopies.find((c) => c.id === selectedId) ?? filteredCopies[0] ?? null;

  function openVerifyModal() {
    if (activeCopy) {
      const barcodePart =
        activeCopy.accessionBarcode.split("·")[1]?.trim() ??
        activeCopy.accessionBarcode;
      setScanInput(barcodePart);
      setNextCondition(activeCopy.condition);
      setNextLocation(activeCopy.location);
    }
    setIsVerifyOpen(true);
  }

  function handleVerifySubmit(e: React.FormEvent) {
    e.preventDefault();
    const target = scanInput.trim().toLowerCase();
    if (!target) return;

    setCopies((prev) =>
      prev.map((item) => {
        const matches =
          item.accessionBarcode.toLowerCase().includes(target) ||
          item.title.toLowerCase().includes(target);
        if (!matches) return item;
        return {
          ...item,
          location: nextLocation.trim() || item.location,
          condition: nextCondition,
          lastVerified: "17 Oct 2025",
        };
      })
    );
    setIsVerifyOpen(false);
  }

  return (
    <div className="flex min-h-screen bg-[#F4F7F8] text-slate-900">
      <LibrarySidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar section="Inventory" />

        <main className="mx-auto w-full max-w-6xl space-y-4 px-6 py-5">
          {/* Page Header */}
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold tracking-widest text-emerald-700">
                COLLECTION MANAGEMENT
              </p>
              <h1 className="mt-0.5 text-2xl font-bold tracking-tight text-slate-900">
                Inventory
              </h1>
              <p className="mt-0.5 text-xs text-slate-500">
                Verify physical copies and track missing or damaged items.
              </p>
            </div>

            <button
              type="button"
              onClick={openVerifyModal}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#167C64] px-3.5 py-2 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-[#126652]"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              <span>Verify copy</span>
            </button>
          </div>

          {/* 3 Summary Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {INVENTORY_METRICS.map((metric) => (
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

          {/* Copy Inventory Table Card */}
          <section className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-2xs">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                Copy inventory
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
                placeholder="Search barcode, accession or shelf"
                className="w-full rounded-lg border border-slate-200 bg-white py-2 pr-3 pl-8 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#167C64] focus:outline-none"
              />
            </div>

            {/* Table */}
            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200/80 bg-slate-50/70 text-[11px] font-medium text-slate-500">
                    <th className="px-3 py-2.5">Title</th>
                    <th className="px-3 py-2.5">Accession / Barcode</th>
                    <th className="px-3 py-2.5">Location</th>
                    <th className="px-3 py-2.5">Last verified</th>
                    <th className="px-3 py-2.5">Condition</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredCopies.map((copy) => {
                    const isSelected = activeCopy?.id === copy.id;
                    return (
                      <tr
                        key={copy.id}
                        onClick={() => setSelectedId(copy.id)}
                        className={`cursor-pointer transition-colors ${
                          isSelected
                            ? "bg-emerald-50/35"
                            : "hover:bg-slate-50/80"
                        }`}
                      >
                        <td className="px-3 py-3 font-semibold text-slate-800">
                          {copy.title}
                        </td>
                        <td className="px-3 py-3 tabular-nums text-slate-600">
                          {copy.accessionBarcode}
                        </td>
                        <td className="px-3 py-3 text-slate-600">
                          {copy.location}
                        </td>
                        <td className="px-3 py-3 tabular-nums text-slate-600">
                          {copy.lastVerified}
                        </td>
                        <td className="px-3 py-3">
                          <ConditionBadge condition={copy.condition} />
                        </td>
                      </tr>
                    );
                  })}
                  {filteredCopies.length === 0 && (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-3 py-8 text-center text-xs text-slate-400"
                      >
                        No matching inventory copies found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Footer */}
            <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] text-slate-400">
              <span>{filteredCopies.length} records shown</span>
              <span>Page 1 of 1</span>
            </div>
          </section>
        </main>
      </div>

      {/* Verify Copy Modal */}
      {isVerifyOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-5 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-semibold text-slate-900">
                Verify physical copy
              </h3>
              <button
                type="button"
                onClick={() => setIsVerifyOpen(false)}
                className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form
              onSubmit={handleVerifySubmit}
              className="mt-4 space-y-3 text-xs"
            >
              <div>
                <label className="block font-medium text-slate-700">
                  Barcode or accession code
                </label>
                <input
                  type="text"
                  required
                  value={scanInput}
                  onChange={(e) => setScanInput(e.target.value)}
                  placeholder="e.g., 10002701 or LOC-02701"
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-[#167C64] focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-700">
                    Shelf location
                  </label>
                  <input
                    type="text"
                    value={nextLocation}
                    onChange={(e) => setNextLocation(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-[#167C64] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-700">
                    Condition
                  </label>
                  <select
                    value={nextCondition}
                    onChange={(e) =>
                      setNextCondition(e.target.value as CopyCondition)
                    }
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 focus:border-[#167C64] focus:outline-none"
                  >
                    <option value="Available">Available</option>
                    <option value="On loan">On loan</option>
                    <option value="Missing">Missing</option>
                    <option value="Damaged">Damaged</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsVerifyOpen(false)}
                  className="rounded-lg border border-slate-200 px-3 py-1.5 font-medium text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#167C64] px-3.5 py-1.5 font-semibold text-white hover:bg-[#126652]"
                >
                  Save verification
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
