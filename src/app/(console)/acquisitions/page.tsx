"use client";

import * as React from "react";
import Link from "next/link";
import { Package, BookOpen, Plus, Search } from "lucide-react";
import { cn } from "@/lib/utils";

interface AcquisitionRecord {
  id: string;
  recordLabel: string;
  source: "Purchase" | "Donation";
  program: "BECED" | "BPA" | "BEED";
  phpCost: string;
  status: "Pending" | "Completed";
}

const INITIAL_ACQUISITIONS: AcquisitionRecord[] = [
  {
    id: "RCV-2026-018",
    recordLabel: "RCV-2026-018 · Teaching collection",
    source: "Purchase",
    program: "BECED",
    phpCost: "₱8,450.00",
    status: "Pending",
  },
  {
    id: "RCV-2026-017",
    recordLabel: "RCV-2026-017 · Governance titles",
    source: "Donation",
    program: "BPA",
    phpCost: "₱0.00",
    status: "Pending",
  },
  {
    id: "RCV-2026-016",
    recordLabel: "RCV-2026-016 · Literacy materials",
    source: "Purchase",
    program: "BEED",
    phpCost: "₱5,220.00",
    status: "Completed",
  },
];

const PROGRAM_CARDS = [
  {
    id: "PENDING",
    title: "Pending accessions",
    subtitle: "24 copies awaiting accessioning",
    icon: Package,
    programValue: "ALL",
  },
  {
    id: "BECED",
    title: "BECED",
    subtitle: "Early Childhood Education",
    icon: BookOpen,
    programValue: "BECED",
  },
  {
    id: "BPA",
    title: "BPA",
    subtitle: "Public Administration",
    icon: BookOpen,
    programValue: "BPA",
  },
  {
    id: "BEED",
    title: "BEED",
    subtitle: "Elementary Education",
    icon: BookOpen,
    programValue: "BEED",
  },
];

export default function AcquisitionsPage() {
  const [search, setSearch] = React.useState("");
  const [sourceFilter, setSourceFilter] = React.useState("ALL");
  const [programFilter, setProgramFilter] = React.useState("ALL");
  const [activeCard, setActiveCard] = React.useState("PENDING");

  const handleCardSelect = (cardId: string, programValue: string) => {
    setActiveCard(cardId);
    setProgramFilter(programValue);
  };

  const filteredRecords = INITIAL_ACQUISITIONS.filter((item) => {
    const matchesQuery =
      !search.trim() ||
      item.recordLabel.toLowerCase().includes(search.toLowerCase()) ||
      item.source.toLowerCase().includes(search.toLowerCase()) ||
      item.program.toLowerCase().includes(search.toLowerCase());
    const matchesSource =
      sourceFilter === "ALL" || item.source === sourceFilter;
    const matchesProgram =
      programFilter === "ALL" || item.program === programFilter;
    return matchesQuery && matchesSource && matchesProgram;
  });

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-[10px] font-bold tracking-widest text-[#D71F27] uppercase">
            02 / Collections
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#010066]">
            Acquisitions
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Track purchased and donated books from receiving through accessioning.
          </p>
        </div>

        <Link href="/acquisitions/receive" className="inline-flex items-center justify-center gap-1.5 self-start rounded-lg bg-[#010066] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#00004d] transition-colors"><Plus className="h-3.5 w-3.5" /><span>Record Received Books</span></Link>
      </div>

      {/* Top 4 Summary Cards */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {PROGRAM_CARDS.map((card) => {
          const Icon = card.icon;
          const isSelected = activeCard === card.id;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => handleCardSelect(card.id, card.programValue)}
              className={cn(
                "flex flex-col items-start rounded-xl border bg-white p-4 text-left transition-all cursor-pointer",
                isSelected
                  ? "border-[#010066]/30 shadow-xs"
                  : "border-slate-200/90 hover:border-slate-300"
              )}
            >
              <Icon className="h-4 w-4 text-[#010066]" />
              <span className="mt-2.5 text-xs font-bold text-[#010066]">
                {card.title}
              </span>
              <span className="mt-0.5 text-[11px] text-slate-400">
                {card.subtitle}
              </span>
            </button>
          );
        })}
      </div>

      {/* Main Table Card */}
      <div className="rounded-xl border border-slate-200/90 bg-white">
        {/* Search & Filters */}
        <div className="flex flex-col gap-2.5 border-b border-slate-100 p-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by receipt, source, or title..."
              className="h-9 w-full rounded-lg border border-slate-200 bg-white pl-8.5 pr-3 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#010066] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <select
              value={sourceFilter}
              onChange={(e) => setSourceFilter(e.target.value)}
              aria-label="Filter by source"
              className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-600 focus:border-[#010066] focus:outline-none cursor-pointer"
            >
              <option value="ALL">All sources</option>
              <option value="Purchase">Purchase</option>
              <option value="Donation">Donation</option>
            </select>

            <select
              value={programFilter}
              onChange={(e) => {
                setProgramFilter(e.target.value);
                setActiveCard(e.target.value === "ALL" ? "PENDING" : e.target.value);
              }}
              aria-label="Filter by program"
              className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-600 focus:border-[#010066] focus:outline-none cursor-pointer"
            >
              <option value="ALL">All programs</option>
              <option value="BECED">BECED</option>
              <option value="BPA">BPA</option>
              <option value="BEED">BEED</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-100 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                <th className="px-4 py-3">Receiving Record</th>
                <th className="px-4 py-3">Source</th>
                <th className="px-4 py-3">Program</th>
                <th className="px-4 py-3">PHP Cost</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredRecords.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-8 text-center text-xs text-slate-400"
                  >
                    No receiving records match your filters.
                  </td>
                </tr>
              ) : (
                filteredRecords.map((record) => (
                  <tr
                    key={record.id}
                    className="hover:bg-slate-50/70 transition-colors"
                  >
                    <td className="px-4 py-3.5 font-semibold text-slate-800">
                      {record.recordLabel}
                    </td>
                    <td className="px-4 py-3.5 text-slate-500">
                      {record.source}
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">
                      {record.program}
                    </td>
                    <td className="px-4 py-3.5 text-slate-700">
                      {record.phpCost}
                    </td>
                    <td className="px-4 py-3.5">
                      {record.status === "Completed" ? (
                        <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700">
                          Completed
                        </span>
                      ) : (
                        <span className="inline-flex items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-medium text-amber-700">
                          Pending
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <button
                        type="button"
                        className="rounded-lg bg-[#EEF2FF] px-3 py-1 text-[11px] font-semibold text-[#010066] hover:bg-indigo-100 transition-colors cursor-pointer"
                      >
                        {record.status === "Pending" ? "Review" : "View"}
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {/* Footer */}
        <div className="flex items-center justify-between border-t border-slate-100 px-4 py-3 text-[11px] text-slate-400">
          <span>{filteredRecords.length} records shown · Sample data</span>
          <span>Page 1 of 1</span>
        </div>
      </div>
    </div>
  );
}

