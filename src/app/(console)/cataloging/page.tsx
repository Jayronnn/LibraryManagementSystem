"use client";

import * as React from "react";
import Link from "next/link";
import { BookOpen, Tag, Plus, Search } from "lucide-react";
import { cn } from "@/lib/utils";

interface CatalogRecord {
  id: string;
  title: string;
  classification: string;
  collection: "Filipiniana" | "Circulation" | "Fiction" | "Reference";
  copies: number;
  status: "Available" | "Processing";
}

const INITIAL_RECORDS: CatalogRecord[] = [
  {
    id: "CAT-001",
    title: "Philippine History and Government",
    classification: "959.9 · DDC",
    collection: "Filipiniana",
    copies: 3,
    status: "Available",
  },
  {
    id: "CAT-002",
    title: "Understanding the Self",
    classification: "155.2 · DDC",
    collection: "Circulation",
    copies: 5,
    status: "Available",
  },
  {
    id: "CAT-003",
    title: "Noli Me Tangere",
    classification: "FIC · Local",
    collection: "Fiction",
    copies: 4,
    status: "Available",
  },
  {
    id: "CAT-004",
    title: "Child Development and Learning",
    classification: "372.21 · DDC",
    collection: "Reference",
    copies: 2,
    status: "Processing",
  },
];

export default function CatalogingPage() {
  const [activeTab, setActiveTab] = React.useState<"titles" | "labels">("titles");
  const [search, setSearch] = React.useState("");
  const [collectionFilter, setCollectionFilter] = React.useState("ALL");
  const [statusFilter, setStatusFilter] = React.useState("ALL");

  const filteredRecords = INITIAL_RECORDS.filter((item) => {
    const matchesQuery =
      !search.trim() ||
      item.title.toLowerCase().includes(search.toLowerCase()) ||
      item.classification.toLowerCase().includes(search.toLowerCase()) ||
      item.id.toLowerCase().includes(search.toLowerCase());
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
            01 / Collections
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight text-[#010066]">
            Cataloging
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Manage bibliographic records, physical copies, and print-ready labels.
          </p>
        </div>

        <Link href="/cataloging/add" className="inline-flex items-center justify-center gap-1.5 self-start rounded-lg bg-[#010066] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#00004d] transition-colors"><Plus className="h-3.5 w-3.5" /><span>Add Title</span></Link>
      </div>

      {/* Top 2 Summary Cards */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => setActiveTab("titles")}
          className={cn(
            "flex flex-col items-start rounded-xl border bg-white p-4 text-left transition-all cursor-pointer",
            activeTab === "titles"
              ? "border-[#010066]/30 shadow-xs"
              : "border-slate-200/90 hover:border-slate-300"
          )}
        >
          <BookOpen className="h-4 w-4 text-[#010066]" />
          <span className="mt-2.5 text-xs font-bold text-[#010066]">
            Titles
          </span>
          <span className="mt-0.5 text-[11px] text-slate-400">
            Open a title and view its copies
          </span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab("labels")}
          className={cn(
            "flex flex-col items-start rounded-xl border bg-white p-4 text-left transition-all cursor-pointer",
            activeTab === "labels"
              ? "border-[#010066]/30 shadow-xs"
              : "border-slate-200/90 hover:border-slate-300"
          )}
        >
          <Tag className="h-4 w-4 text-[#010066]" />
          <span className="mt-2.5 text-xs font-bold text-[#010066]">
            Labels to Print
          </span>
          <span className="mt-0.5 text-[11px] text-slate-400">
            2 label jobs ready to review
          </span>
        </button>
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
              placeholder="Search by title, author, ISBN, or accession ID.."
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
              <option value="Reference">Reference</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              aria-label="Filter by status"
              className="h-9 rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-600 focus:border-[#010066] focus:outline-none cursor-pointer"
            >
              <option value="ALL">All statuses</option>
              <option value="Available">Available</option>
              <option value="Processing">Processing</option>
            </select>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-100 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                <th className="px-4 py-3">Title / Author</th>
                <th className="px-4 py-3">Classification</th>
                <th className="px-4 py-3">Collection</th>
                <th className="px-4 py-3">Copies</th>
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
                    No catalog records match your filters.
                  </td>
                </tr>
              ) : (
                filteredRecords.map((record) => (
                  <tr
                    key={record.id}
                    className="hover:bg-slate-50/70 transition-colors"
                  >
                    <td className="px-4 py-3.5 font-semibold text-slate-800">
                      {record.title}
                    </td>
                    <td className="px-4 py-3.5 text-slate-500">
                      {record.classification}
                    </td>
                    <td className="px-4 py-3.5 text-slate-600">
                      {record.collection}
                    </td>
                    <td className="px-4 py-3.5 text-slate-700">
                      {record.copies}
                    </td>
                    <td className="px-4 py-3.5">
                      {record.status === "Available" ? (
                        <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700">
                          Available
                        </span>
                      ) : (
                        <span className="inline-flex items-center rounded-full bg-amber-50 px-2.5 py-0.5 text-[11px] font-medium text-amber-700">
                          Processing
                        </span>
                      )}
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
          <span>{filteredRecords.length} records shown · Sample data</span>
          <span>Page 1 of 1</span>
        </div>
      </div>
    </div>
  );
}


