"use client";

import { useMemo, useState } from "react";
import { Search, SlidersHorizontal, X } from "lucide-react";
import { LibrarySidebar } from "@/components/LibrarySidebar";
import { TopBar } from "@/components/TopBar";
import {
  INITIAL_CONFIGURATION_ITEMS,
  SETTINGS_METRICS,
  type ConfigStatus,
  type ConfigurationItem,
} from "@/data/settingsRecords";

function ConfigBadge({ status }: { status: ConfigStatus }) {
  const styles: Record<ConfigStatus, string> = {
    Active: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
    Recording: "bg-sky-50 text-sky-700 border-sky-200/80",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${styles[status]}`}
    >
      {status}
    </span>
  );
}

export default function SettingsPage() {
  const [items, setItems] = useState<ConfigurationItem[]>(
    INITIAL_CONFIGURATION_ITEMS
  );
  const [query, setQuery] = useState("");
  const [selectedId, setSelectedId] = useState<string>(
    INITIAL_CONFIGURATION_ITEMS[0].id
  );
  const [loanDays, setLoanDays] = useState("14");
  const [maxRenewals, setMaxRenewals] = useState("2");
  const [isPolicyOpen, setIsPolicyOpen] = useState(false);

  const filteredItems = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (i) =>
        i.setting.toLowerCase().includes(q) ||
        i.description.toLowerCase().includes(q) ||
        i.scope.toLowerCase().includes(q)
    );
  }, [items, query]);

  const activeItem =
    filteredItems.find((i) => i.id === selectedId) ?? filteredItems[0] ?? null;

  function handleSavePolicy(e: React.FormEvent) {
    e.preventDefault();
    const parsedDays = Math.max(1, Number.parseInt(loanDays, 10) || 14);
    setLoanDays(String(parsedDays));

    setItems((prev) =>
      prev.map((cfg) =>
        cfg.id === "cfg-borrowing"
          ? {
              ...cfg,
              description: `Standard ${parsedDays}-day loan · up to ${
                Math.max(0, Number.parseInt(maxRenewals, 10) || 0)
              } renewals`,
              lastUpdated: "17 Oct 2025",
              status: "Active",
            }
          : cfg
      )
    );
    setIsPolicyOpen(false);
  }

  return (
    <div className="flex min-h-screen bg-[#F4F7F8] text-slate-900">
      <LibrarySidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar section="Settings" />

        <main className="mx-auto w-full max-w-6xl space-y-4 px-6 py-5">
          {/* Page Header */}
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold tracking-widest text-emerald-700">
                ADMINISTRATION
              </p>
              <h1 className="mt-0.5 text-2xl font-bold tracking-tight text-slate-900">
                Settings
              </h1>
              <p className="mt-0.5 text-xs text-slate-500">
                Manage staff access, collections and library policies.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsPolicyOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#167C64] px-3.5 py-2 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-[#126652]"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span>Edit borrowing policy</span>
            </button>
          </div>

          {/* 3 Summary Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {SETTINGS_METRICS.map((metric) => {
              const displayValue =
                metric.id === "loan-period" ? `${loanDays} days` : metric.value;
              return (
                <div
                  key={metric.id}
                  className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-2xs"
                >
                  <p className="text-xs font-medium text-slate-500">
                    {metric.label}
                  </p>
                  <p className="mt-2 text-2xl font-bold tracking-tight tabular-nums text-slate-900">
                    {displayValue}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Library Configuration Table Card */}
          <section className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-2xs">
            <div>
              <h2 className="text-sm font-semibold text-slate-900">
                Library configuration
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
                placeholder="Browse settings"
                className="w-full rounded-lg border border-slate-200 bg-white py-2 pr-3 pl-8 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#167C64] focus:outline-none"
              />
            </div>

            {/* Table */}
            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200/80 bg-slate-50/70 text-[11px] font-medium text-slate-500">
                    <th className="px-3 py-2.5">Setting</th>
                    <th className="px-3 py-2.5">Description</th>
                    <th className="px-3 py-2.5">Scope</th>
                    <th className="px-3 py-2.5">Last updated</th>
                    <th className="px-3 py-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredItems.map((item) => {
                    const isSelected = activeItem?.id === item.id;
                    return (
                      <tr
                        key={item.id}
                        onClick={() => setSelectedId(item.id)}
                        className={`cursor-pointer transition-colors ${
                          isSelected
                            ? "bg-emerald-50/35"
                            : "hover:bg-slate-50/80"
                        }`}
                      >
                        <td className="px-3 py-3 font-semibold text-slate-800">
                          {item.setting}
                        </td>
                        <td className="px-3 py-3 text-slate-600">
                          {item.description}
                        </td>
                        <td className="px-3 py-3 text-slate-600">
                          {item.scope}
                        </td>
                        <td className="px-3 py-3 tabular-nums text-slate-600">
                          {item.lastUpdated}
                        </td>
                        <td className="px-3 py-3">
                          <ConfigBadge status={item.status} />
                        </td>
                      </tr>
                    );
                  })}
                  {filteredItems.length === 0 && (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-3 py-8 text-center text-xs text-slate-400"
                      >
                        No matching configuration items found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Footer */}
            <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] text-slate-400">
              <span>{filteredItems.length} records shown</span>
              <span>Page 1 of 1</span>
            </div>
          </section>

          {/* Quick Configuration Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {INITIAL_CONFIGURATION_ITEMS.slice(0, 4).map((cfg) => {
              const isSelected = activeItem?.id === cfg.id;
              return (
                <button
                  key={cfg.id}
                  type="button"
                  onClick={() => setSelectedId(cfg.id)}
                  className={`rounded-lg border px-3.5 py-2 text-xs font-medium transition-colors ${
                    isSelected
                      ? "border-[#167C64]/40 bg-white text-slate-900 shadow-2xs"
                      : "border-slate-200/90 bg-white text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  {cfg.pillLabel}
                </button>
              );
            })}
          </div>
        </main>
      </div>

      {/* Edit Borrowing Policy Modal */}
      {isPolicyOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-5 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-semibold text-slate-900">
                Edit borrowing policy
              </h3>
              <button
                type="button"
                onClick={() => setIsPolicyOpen(false)}
                className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form
              onSubmit={handleSavePolicy}
              className="mt-4 space-y-3 text-xs"
            >
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-700">
                    Standard loan period (days)
                  </label>
                  <input
                    type="number"
                    min={1}
                    max={90}
                    required
                    value={loanDays}
                    onChange={(e) => setLoanDays(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-[#167C64] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-700">
                    Max renewals
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={10}
                    required
                    value={maxRenewals}
                    onChange={(e) => setMaxRenewals(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-[#167C64] focus:outline-none"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsPolicyOpen(false)}
                  className="rounded-lg border border-slate-200 px-3 py-1.5 font-medium text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#167C64] px-3.5 py-1.5 font-semibold text-white hover:bg-[#126652]"
                >
                  Save policy
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
