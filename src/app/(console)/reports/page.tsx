"use client";

import * as React from "react";
import Link from "next/link";
import {
  UserCheck,
  BarChart3,
  Flag,
  BookOpen,
  Search,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ReportRecord {
  id: string;
  report: string;
  period: string;
  term: "Semester 1" | "Semester 2" | "August 2026";
  output: string;
}

const INITIAL_REPORTS: ReportRecord[] = [
  {
    id: "RPT-001",
    report: "Daily Book Usage",
    period: "17 Aug 2026",
    term: "Semester 1",
    output: "Print / Excel",
  },
  {
    id: "RPT-002",
    report: "Combined Statistical Report",
    period: "AY 2026-2027 · Semester 1",
    term: "Semester 1",
    output: "Print / Excel",
  },
  {
    id: "RPT-003",
    report: "Semester Rankings",
    period: "AY 2026-2027 · Semester 1",
    term: "Semester 1",
    output: "Print / Excel",
  },
  {
    id: "RPT-004",
    report: "Accession Register",
    period: "August 2026",
    term: "August 2026",
    output: "Print / Excel",
  },
];

const REPORT_CARDS = [
  {
    id: "attendance",
    title: "Attendance Logs",
    subtitle: "View ID and RFID check-ins",
    icon: UserCheck,
    href: "/reports/attendance",
  },
  {
    id: "combined",
    title: "Combined Statistical Report",
    subtitle: "Review visits, usage, and lending together",
    icon: BarChart3,
  },
  {
    id: "rankings",
    title: "Semester Rankings",
    subtitle: "Compare activity by program",
    icon: Flag,
  },
  {
    id: "accession",
    title: "Accession Register",
    subtitle: "Browse newly accessioned library copies",
    icon: BookOpen,
  },
];

export default function ReportsPage() {
  const [activeCard, setActiveCard] = React.useState("attendance");
  const [search, setSearch] = React.useState("");
  const [termFilter, setTermFilter] = React.useState("ALL");

  const filteredReports = INITIAL_REPORTS.filter((item) => {
    const matchesQuery =
      !search.trim() ||
      item.report.toLowerCase().includes(search.toLowerCase()) ||
      item.period.toLowerCase().includes(search.toLowerCase()) ||
      item.output.toLowerCase().includes(search.toLowerCase());
    const matchesTerm =
      termFilter === "ALL" ||
      (termFilter === "Semester 1"
        ? item.term === "Semester 1" || item.term === "August 2026"
        : item.term === termFilter);
    return matchesQuery && matchesTerm;
  });

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-[10px] font-bold tracking-widest text-[#D71F27] uppercase">
            05 / Analytics
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#010066]">
            Attendance &amp; Reports
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Monitor visits, in-library use, and collection performance by term.
          </p>
        </div>

        <Link href="/reports/attendance" className="inline-flex items-center justify-center gap-1.5 self-start rounded-lg bg-[#010066] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#00004d] transition-colors"><BarChart3 className="h-3.5 w-3.5" /><span>Daily Book Usage</span></Link>
      </div>

      {/* Top 4 Summary Cards */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {REPORT_CARDS.map((card) => {
          const Icon = card.icon;
          const isSelected = activeCard === card.id;
          const cardClass = cn(
            "flex flex-col items-start rounded-xl border bg-white p-4 text-left transition-all cursor-pointer",
            isSelected
              ? "border-[#010066]/30 shadow-xs"
              : "border-slate-200/90 hover:border-slate-300"
          );

          if (card.href) {
            return (
              <Link
                key={card.id}
                href={card.href}
                onClick={() => setActiveCard(card.id)}
                className={cardClass}
              >
                <Icon className="h-4 w-4 text-[#010066]" />
                <span className="mt-2.5 text-xs font-bold text-[#010066]">
                  {card.title}
                </span>
                <span className="mt-0.5 text-[11px] text-slate-400">
                  {card.subtitle}
                </span>
              </Link>
            );
          }

          return (
            <button
              key={card.id}
              type="button"
              onClick={() => setActiveCard(card.id)}
              className={cardClass}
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
        {/* Search & Term Filter */}
        <div className="flex flex-col gap-2.5 border-b border-slate-100 p-4 sm:flex-row sm:items-center">
          <div className="relative flex-1">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search reports..."
              className="h-9 w-full rounded-lg border border-slate-200 bg-white pl-8.5 pr-3 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#010066] focus:outline-none"
            />
          </div>

          <select
            value={termFilter}
            onChange={(e) => setTermFilter(e.target.value)}
            aria-label="Filter by academic term"
            className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-600 focus:border-[#010066] focus:outline-none cursor-pointer"
          >
            <option value="ALL">Semester 1</option>
            <option value="Semester 1">AY 2026-2027 · Semester 1</option>
            <option value="August 2026">August 2026</option>
            <option value="Semester 2">Semester 2</option>
          </select>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-100 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                <th className="px-4 py-3">Report</th>
                <th className="px-4 py-3">Reporting Period</th>
                <th className="px-4 py-3">Output</th>
                <th className="px-4 py-3 text-right">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredReports.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-4 py-8 text-center text-xs text-slate-400"
                  >
                    No reports match your search.
                  </td>
                </tr>
              ) : (
                filteredReports.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-slate-50/70 transition-colors"
                  >
                    <td className="px-4 py-3.5 font-semibold text-slate-800">
                      {item.report}
                    </td>
                    <td className="px-4 py-3.5 text-slate-500">
                      {item.period}
                    </td>
                    <td className="px-4 py-3.5 text-slate-500">
                      {item.output}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <button
                        type="button"
                        className="rounded-lg bg-[#EEF2FF] px-3 py-1 text-[11px] font-semibold text-[#010066] hover:bg-indigo-100 transition-colors cursor-pointer"
                      >
                        Open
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
          <span>{filteredReports.length} records shown · Sample data</span>
          <span>Page 1 of 1</span>
        </div>
      </div>
    </div>
  );
}

