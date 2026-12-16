"use client";

import * as React from "react";
import Link from "next/link";
import {
  UserCheck,
  Library,
  Clock,
  Flag,
  ArrowLeftRight,
  BarChart3,
  Package,
  BookOpen,
  Search,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SystemServiceRecord {
  id: string;
  service: string;
  lastActivity: string;
  status: "Synced" | "Completed" | "Active";
}

interface SettingsCardItem {
  id: string;
  title: string;
  subtitle: string;
  icon: React.ComponentType<{ className?: string }>;
  href?: string;
}

const INITIAL_SERVICES: SystemServiceRecord[] = [
  {
    id: "SVC-001",
    service: "Registrar sync",
    lastActivity: "17 Aug 2026 · 6:00 AM",
    status: "Synced",
  },
  {
    id: "SVC-002",
    service: "Scheduled backup",
    lastActivity: "17 Aug 2026 · 2:00 AM",
    status: "Completed",
  },
  {
    id: "SVC-003",
    service: "Audit log capture",
    lastActivity: "17 Aug 2026 · 9:48 AM",
    status: "Active",
  },
];

const TOP_ROW_CARDS: SettingsCardItem[] = [
  {
    id: "roles",
    title: "Roles",
    subtitle: "Review access levels for staff",
    icon: UserCheck,
    href: "/settings/roles",
  },
  {
    id: "collections-shelves",
    title: "Collections & Shelves",
    subtitle: "Maintain branches and locations",
    icon: Library,
  },
  {
    id: "academic-year",
    title: "Academic Year",
    subtitle: "Set the active term",
    icon: Clock,
  },
  {
    id: "loan-policy",
    title: "Loan Policy",
    subtitle: "Review loan periods and limits",
    icon: Flag,
  },
];

const SECOND_ROW_CARDS: SettingsCardItem[] = [
  {
    id: "registrar-sync",
    title: "Registrar Sync",
    subtitle: "Review the student roster connection",
    icon: ArrowLeftRight,
  },
  {
    id: "audit-logs",
    title: "Audit Logs",
    subtitle: "Inspect recent system changes",
    icon: BarChart3,
  },
  {
    id: "backup",
    title: "Backup",
    subtitle: "Review snapshots and create a backup",
    icon: Package,
  },
];

export default function SettingsPage() {
  const [activeCard, setActiveCard] = React.useState("roles");
  const [search, setSearch] = React.useState("");

  const filteredServices = INITIAL_SERVICES.filter(
    (item) =>
      !search.trim() ||
      item.service.toLowerCase().includes(search.toLowerCase()) ||
      item.lastActivity.toLowerCase().includes(search.toLowerCase()) ||
      item.status.toLowerCase().includes(search.toLowerCase())
  );

  const renderCard = (card: SettingsCardItem) => {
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
  };

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-[10px] font-bold tracking-widest text-[#D71F27] uppercase">
            06 / Administration
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#010066]">
            Settings &amp; Help
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Manage library policies, system connections, and staff documentation.
          </p>
        </div>

        <Link href="/settings/roles" className="inline-flex items-center justify-center gap-1.5 self-start rounded-lg bg-[#010066] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#00004d] transition-colors"><BookOpen className="h-3.5 w-3.5" /><span>User Manual</span></Link>
      </div>

      {/* Top Row: 4 Cards */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {TOP_ROW_CARDS.map(renderCard)}
      </div>

      {/* Second Row: 3 Cards */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
        {SECOND_ROW_CARDS.map(renderCard)}
      </div>

      {/* Main Table Card */}
      <div className="rounded-xl border border-slate-200/90 bg-white">
        {/* Search */}
        <div className="border-b border-slate-100 p-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search system services..."
              className="h-9 w-full rounded-lg border border-slate-200 bg-white pl-8.5 pr-3 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#010066] focus:outline-none"
            />
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-100 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                <th className="px-4 py-3">System Service</th>
                <th className="px-4 py-3">Last Activity</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredServices.length === 0 ? (
                <tr>
                  <td
                    colSpan={4}
                    className="px-4 py-8 text-center text-xs text-slate-400"
                  >
                    No system services match your search.
                  </td>
                </tr>
              ) : (
                filteredServices.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-slate-50/70 transition-colors"
                  >
                    <td className="px-4 py-3.5 font-semibold text-slate-800">
                      {item.service}
                    </td>
                    <td className="px-4 py-3.5 text-slate-500">
                      {item.lastActivity}
                    </td>
                    <td className="px-4 py-3.5">
                      <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700">
                        {item.status}
                      </span>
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
          <span>{filteredServices.length} records shown · Sample data</span>
          <span>Page 1 of 1</span>
        </div>
      </div>
    </div>
  );
}

