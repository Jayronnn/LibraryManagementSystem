"use client";

import * as React from "react";
import Link from "next/link";
import {
  BookOpen,
  Library,
  Clock,
  Flag,
  Plus,
  Search,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface ScanSessionRecord {
  id: string;
  session: string;
  location: string;
  collection: "Filipiniana" | "Circulation" | "Fiction";
  scanned: string;
  lastUpdated: string;
  status: "Review" | "Completed" | "Ready";
  actionLabel: "Review" | "History" | "Scan";
}

const INITIAL_SESSIONS: ScanSessionRecord[] = [
  {
    id: "SCN-001",
    session: "North Wing Shelf Check",
    location: "Filipiniana · F-01",
    collection: "Filipiniana",
    scanned: "38 / 40",
    lastUpdated: "17 Aug · 9:20 AM",
    status: "Review",
    actionLabel: "Review",
  },
  {
    id: "SCN-002",
    session: "Circulation · August Sweep",
    location: "Circulation · C-02",
    collection: "Circulation",
    scanned: "54 / 54",
    lastUpdated: "14 Aug · 3:05 PM",
    status: "Completed",
    actionLabel: "History",
  },
  {
    id: "SCN-003",
    session: "Fiction · Shelf A",
    location: "Fiction · A-01",
    collection: "Fiction",
    scanned: "0 / 32",
    lastUpdated: "17 Aug · 8:00 AM",
    status: "Ready",
    actionLabel: "Scan",
  },
];

const QUICK_CARDS = [
  {
    id: "collections",
    title: "Collection List",
    subtitle: "Browse collections and copy status",
    icon: BookOpen,
  },
  {
    id: "shelf-check",
    title: "Shelf Check List",
    subtitle: "Compare expected and scanned copies",
    icon: Library,
  },
  {
    id: "history",
    title: "Status History",
    subtitle: "View applied updates and restore status",
    icon: Clock,
  },
  {
    id: "review",
    title: "Review Before Applying",
    subtitle: "Inspect mismatches from the current session",
    icon: Flag,
  },
];

export default function InventoryPage() {
  const [activeCard, setActiveCard] = React.useState("collections");
  const [search, setSearch] = React.useState("");
  const [collectionFilter, setCollectionFilter] = React.useState("ALL");
  const [statusFilter, setStatusFilter] = React.useState("ALL");

  const filteredSessions = INITIAL_SESSIONS.filter((item) => {
    const matchesQuery =
      !search.trim() ||
      item.session.toLowerCase().includes(search.toLowerCase()) ||
      item.location.toLowerCase().includes(search.toLowerCase());
    const matchesCollection =
      collectionFilter === "ALL" || item.collection === collectionFilter;
    const matchesStatus =
      statusFilter === "ALL" || item.status === statusFilter;
    return matchesQuery && matchesCollection && matchesStatus;
  });

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <p className="text-[10px] font-bold tracking-widest text-[#D71F27] uppercase">
            04 / Collections
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#010066]">
            Inventory
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Reconcile shelf scans against catalog records before applying changes.
          </p>
        </div>

        <Link href="/inventory/scan" className="inline-flex items-center justify-center gap-1.5 self-start rounded-lg bg-[#010066] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#00004d] transition-colors"><Plus className="h-3.5 w-3.5" /><span>Start Scan Session</span></Link>
      </div>

      {/* Top 4 Summary Cards */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
        {QUICK_CARDS.map((card) => {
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
              placeholder="Search session or shelf..."
              className="h-9 w-full rounded-lg border border-slate-200 bg-white pl-8.5 pr-3 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#010066] focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2">
            <select
              value={collectionFilter}
              onChange={(e) => setCollectionFilter(e.target.value)}
              aria-label="Filter by collection"
              className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-600 focus:border-[#010066] focus:outline-none cursor-pointer"
            >
              <option value="ALL">All collections</option>
              <option value="Filipiniana">Filipiniana</option>
              <option value="Circulation">Circulation</option>
              <option value="Fiction">Fiction</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter by status"
              className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-600 focus:border-[#010066] focus:outline-none cursor-pointer"
            >
              <option value="ALL">All statuses</option>
              <option value="Review">Review</option>
              <option value="Completed">Completed</option>
              <option value="Ready">Ready</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-100 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                <th className="px-4 py-3">Scan Session</th>
                <th className="px-4 py-3">Location</th>
                <th className="px-4 py-3">Scanned</th>
                <th className="px-4 py-3">Last Updated</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">
                  <span className="sr-only">Actions</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredSessions.length === 0 ? (
                <tr>
                  <td
                    colSpan={6}
                    className="px-4 py-8 text-center text-xs text-slate-400"
                  >
                    No scan sessions match your filters.
                  </td>
                </tr>
              ) : (
                filteredSessions.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-slate-50/70 transition-colors"
                  >
                    <td className="px-4 py-3.5 font-semibold text-slate-800">
                      {item.session}
                    </td>
                    <td className="px-4 py-3.5 text-slate-500">
                      {item.location}
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">
                      {item.scanned}
                    </td>
                    <td className="px-4 py-3.5 text-slate-500">
                      {item.lastUpdated}
                    </td>
                    <td className="px-4 py-3.5">
                      {item.status === "Review" && (
                        <span className="inline-flex items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-medium text-amber-700">
                          Review
                        </span>
                      )}
                      {item.status === "Completed" && (
                        <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700">
                          Completed
                        </span>
                      )}
                      {item.status === "Ready" && (
                        <span className="inline-flex items-center rounded-full bg-indigo-50 px-2.5 py-0.5 text-[11px] font-medium text-[#010066]">
                          Ready
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <button
                        type="button"
                        className="rounded-lg bg-[#EEF2FF] px-3 py-1 text-[11px] font-semibold text-[#010066] hover:bg-indigo-100 transition-colors cursor-pointer"
                      >
                        {item.actionLabel}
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
          <span>{filteredSessions.length} records shown · Sample data</span>
          <span>Page 1 of 1</span>
        </div>
      </div>
    </div>
  );
}

