"use client";

import * as React from "react";
import Link from "next/link";
import {
  BookOpen,
  Clock,
  Flag,
  ArrowLeftRight,
  Search,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface LoanRecord {
  id: string;
  titleAccession: string;
  patron: string;
  dueDate: string;
  status: "Due today" | "Overdue" | "On loan";
  actionLabel: "Renew" | "Review";
}

const INITIAL_LOANS: LoanRecord[] = [
  {
    id: "Lyc000288",
    titleAccession: "Understanding the Self · Lyc000288",
    patron: "Alex Reyes · 2026-0142",
    dueDate: "17 Aug 2026",
    status: "Due today",
    actionLabel: "Renew",
  },
  {
    id: "Lyc000104",
    titleAccession: "Noli Me Tangere · Lyc000104",
    patron: "Jamie Cruz · 2026-0098",
    dueDate: "14 Aug 2026",
    status: "Overdue",
    actionLabel: "Review",
  },
  {
    id: "Lyc000351",
    titleAccession: "The Teaching Profession · Lyc000351",
    patron: "Sam Santos · 2026-0183",
    dueDate: "24 Aug 2026",
    status: "On loan",
    actionLabel: "Renew",
  },
];

const WORKFLOW_CARDS = [
  {
    id: "return",
    title: "Return Books",
    subtitle: "Batch scan items to check them in",
    icon: BookOpen,
  },
  {
    id: "renewals",
    title: "Renewals",
    subtitle: "Review eligibility and new due dates",
    icon: Clock,
  },
  {
    id: "clearance",
    title: "Library Clearance",
    subtitle: "Check outstanding items by patron",
    icon: Flag,
  },
];

export default function CirculationPage() {
  const [activeCard, setActiveCard] = React.useState("return");
  const [queueFilter, setQueueFilter] = React.useState<"ALL" | "Due today" | "Overdue">("ALL");
  const [search, setSearch] = React.useState("");
  const [statusFilter, setStatusFilter] = React.useState("ALL");

  const filteredLoans = INITIAL_LOANS.filter((loan) => {
    const matchesQuery =
      !search.trim() ||
      loan.titleAccession.toLowerCase().includes(search.toLowerCase()) ||
      loan.patron.toLowerCase().includes(search.toLowerCase()) ||
      loan.id.toLowerCase().includes(search.toLowerCase());

    const activeStatus =
      queueFilter !== "ALL" ? queueFilter : statusFilter;
    const matchesStatus =
      activeStatus === "ALL" || loan.status === activeStatus;

    return matchesQuery && matchesStatus;
  });

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-[10px] font-bold tracking-widest text-[#D71F27] uppercase">
            03 / Services
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#010066]">
            Circulation
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Manage loans, renewals, returns, and clearance from one workspace.
          </p>
        </div>

        <Link href="/circulation/borrow" className="inline-flex items-center justify-center gap-1.5 self-start rounded-lg bg-[#010066] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#00004d] transition-colors"><ArrowLeftRight className="h-3.5 w-3.5" /><span>Borrow Books</span></Link>
      </div>

      {/* Top 3 Action Cards */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
        {WORKFLOW_CARDS.map((card) => {
          const Icon = card.icon;
          const isSelected = activeCard === card.id;
          return (
            <button
              key={card.id}
              type="button"
              onClick={() => setActiveCard(card.id)}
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

      {/* Queue Pills */}
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => {
            setQueueFilter((prev) => (prev === "Due today" ? "ALL" : "Due today"));
            setStatusFilter("ALL");
          }}
          className={cn(
            "rounded-lg px-3 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer",
            queueFilter === "Due today"
              ? "bg-[#010066] text-white"
              : "bg-[#EEF2FF] text-[#010066] hover:bg-indigo-100"
          )}
        >
          Due today · 18
        </button>

        <button
          type="button"
          onClick={() => {
            setQueueFilter((prev) => (prev === "Overdue" ? "ALL" : "Overdue"));
            setStatusFilter("ALL");
          }}
          className={cn(
            "rounded-lg border px-3 py-1.5 text-[11px] font-semibold transition-colors cursor-pointer",
            queueFilter === "Overdue"
              ? "border-[#D71F27] bg-[#D71F27] text-white"
              : "border-slate-200/90 bg-white text-[#010066] hover:bg-slate-50"
          )}
        >
          Overdue · 7
        </button>
      </div>

      {/* Main Table Card */}
      <div className="rounded-xl border border-slate-200/90 bg-white">
        {/* Search & Status Filter */}
        <div className="flex flex-col gap-2.5 border-b border-slate-100 p-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search title, student ID, or accession barcode..."
              className="h-9 w-full rounded-lg border border-slate-200 bg-white pl-8.5 pr-3 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#010066] focus:outline-none"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(e) => {
              setStatusFilter(e.target.value);
              setQueueFilter("ALL");
            }}
            aria-label="Filter by loan status"
            className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-600 focus:border-[#010066] focus:outline-none cursor-pointer"
          >
            <option value="ALL">All loan statuses</option>
            <option value="Due today">Due today</option>
            <option value="Overdue">Overdue</option>
            <option value="On loan">On loan</option>
          </select>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-100 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                <th className="px-4 py-3">Title / Accession</th>
                <th className="px-4 py-3">Patron</th>
                <th className="px-4 py-3">Due Date</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredLoans.length === 0 ? (
                <tr>
                  <td
                    colSpan={5}
                    className="px-4 py-8 text-center text-xs text-slate-400"
                  >
                    No loan records match your filters.
                  </td>
                </tr>
              ) : (
                filteredLoans.map((loan) => (
                  <tr
                    key={loan.id}
                    className="hover:bg-slate-50/70 transition-colors"
                  >
                    <td className="px-4 py-3.5 font-semibold text-slate-800">
                      {loan.titleAccession}
                    </td>
                    <td className="px-4 py-3.5 text-slate-500">
                      {loan.patron}
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">
                      {loan.dueDate}
                    </td>
                    <td className="px-4 py-3.5">
                      {loan.status === "Due today" && (
                        <span className="inline-flex items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-medium text-amber-700">
                          Due today
                        </span>
                      )}
                      {loan.status === "Overdue" && (
                        <span className="inline-flex items-center rounded-full bg-red-50 px-2.5 py-0.5 text-[11px] font-medium text-[#D71F27]">
                          Overdue
                        </span>
                      )}
                      {loan.status === "On loan" && (
                        <span className="inline-flex items-center rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-medium text-[#010066]">
                          On loan
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <button
                        type="button"
                        className="rounded-lg bg-[#EEF2FF] px-3 py-1 text-[11px] font-semibold text-[#010066] hover:bg-indigo-100 transition-colors cursor-pointer"
                      >
                        {loan.actionLabel}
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
          <span>{filteredLoans.length} records shown · Sample data</span>
          <span>Page 1 of 1</span>
        </div>
      </div>
    </div>
  );
}


