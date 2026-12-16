"use client";

import { useMemo, useState } from "react";
import { Plus, Search, X } from "lucide-react";
import { LibrarySidebar } from "@/components/LibrarySidebar";
import { TopBar } from "@/components/TopBar";
import {
  CATALOG_METRICS,
  INITIAL_CATALOG_BOOKS,
  type BookStatus,
  type CatalogBook,
} from "@/data/catalogRecords";

function StatusBadge({ status }: { status: BookStatus }) {
  const styles: Record<BookStatus, string> = {
    Available: "bg-emerald-50 text-emerald-700 border-emerald-200/80",
    "On loan": "bg-slate-100 text-slate-600 border-slate-200/80",
    "Reference only": "bg-sky-50 text-sky-700 border-sky-200/80",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${styles[status]}`}
    >
      {status}
    </span>
  );
}

export default function CatalogingPage() {
  const [books, setBooks] = useState<CatalogBook[]>(INITIAL_CATALOG_BOOKS);
  const [query, setQuery] = useState("");
  const [selectedBook, setSelectedBook] = useState<CatalogBook | null>(null);
  const [isAddOpen, setIsAddOpen] = useState(false);

  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [isbn, setIsisbn] = useState("");
  const [callNumber, setCallNumber] = useState("");
  const [shelf, setShelf] = useState("General · A-01");
  const [status, setStatus] = useState<BookStatus>("Available");

  const filteredBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return books;
    return books.filter(
      (b) =>
        b.title.toLowerCase().includes(q) ||
        b.author.toLowerCase().includes(q) ||
        b.isbn.toLowerCase().includes(q) ||
        b.accessionCode.toLowerCase().includes(q) ||
        b.barcode.toLowerCase().includes(q)
    );
  }, [books, query]);

  const activeBook = selectedBook ?? filteredBooks[0] ?? null;

  function handleAddBook(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !author.trim()) return;

    const nextNum = 3000 + books.length + 1;
    const newRecord: CatalogBook = {
      id: `bk-${Date.now()}`,
      title: title.trim(),
      author: author.trim(),
      isbn: isbn.trim() || "Not assigned",
      callNumber: callNumber.trim() || "000.0 GEN",
      shelf: shelf.trim() || "General · A-01",
      accessionCode: `LOC-0${nextNum}`,
      barcode: `1000${nextNum}`,
      status,
    };

    setBooks((prev) => [newRecord, ...prev]);
    setSelectedBook(newRecord);
    setTitle("");
    setAuthor("");
    setIsisbn("");
    setCallNumber("");
    setStatus("Available");
    setIsAddOpen(false);
  }

  return (
    <div className="flex min-h-screen bg-[#F4F7F8] text-slate-900">
      <LibrarySidebar />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar section="Cataloging" />

        <main className="mx-auto w-full max-w-6xl space-y-4 px-6 py-5">
          {/* Page Header */}
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold tracking-widest text-emerald-700">
                COLLECTION MANAGEMENT
              </p>
              <h1 className="mt-0.5 text-2xl font-bold tracking-tight text-slate-900">
                Cataloging
              </h1>
              <p className="mt-0.5 text-xs text-slate-500">
                Manage bibliographic records and physical copies.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setIsAddOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#167C64] px-3.5 py-2 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-[#126652]"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add book</span>
            </button>
          </div>

          {/* 3 Summary Cards */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            {CATALOG_METRICS.map((metric) => (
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

          {/* Book Records Table Card */}
          <section className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-2xs">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-sm font-semibold text-slate-900">
                  Book records
                </h2>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  Sample records · Academic year 2025–2026
                </p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedBook(activeBook)}
                disabled={!activeBook}
                className="rounded-lg border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-40"
              >
                View book record
              </button>
            </div>

            {/* Search Input */}
            <div className="relative mt-4">
              <Search className="pointer-events-none absolute top-1/2 left-3 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search title, author, ISBN or barcode"
                className="w-full rounded-lg border border-slate-200 bg-white py-2 pr-3 pl-8 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#167C64] focus:outline-none"
              />
            </div>

            {/* Table */}
            <div className="mt-4 overflow-x-auto">
              <table className="w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-200/80 bg-slate-50/70 text-[11px] font-medium text-slate-500">
                    <th className="px-3 py-2.5">Title / Author</th>
                    <th className="px-3 py-2.5">ISBN</th>
                    <th className="px-3 py-2.5">Call no. / Shelf</th>
                    <th className="px-3 py-2.5">Accession / Barcode</th>
                    <th className="px-3 py-2.5">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {filteredBooks.map((book) => {
                    const isSelected = activeBook?.id === book.id;
                    return (
                      <tr
                        key={book.id}
                        onClick={() => setSelectedBook(book)}
                        className={`cursor-pointer transition-colors ${
                          isSelected ? "bg-emerald-50/35" : "hover:bg-slate-50/80"
                        }`}
                      >
                        <td className="px-3 py-3">
                          <p className="font-semibold text-slate-800">
                            {book.title}
                          </p>
                          <p className="mt-0.5 text-[11px] text-slate-400">
                            {book.author}
                          </p>
                        </td>
                        <td className="px-3 py-3 tabular-nums text-slate-600">
                          {book.isbn}
                        </td>
                        <td className="px-3 py-3">
                          <p className="font-medium text-slate-700">
                            {book.callNumber}
                          </p>
                          <p className="mt-0.5 text-[11px] text-slate-400">
                            {book.shelf}
                          </p>
                        </td>
                        <td className="px-3 py-3 tabular-nums">
                          <p className="font-medium text-slate-700">
                            {book.accessionCode}
                          </p>
                          <p className="mt-0.5 text-[11px] text-slate-400">
                            {book.barcode}
                          </p>
                        </td>
                        <td className="px-3 py-3">
                          <StatusBadge status={book.status} />
                        </td>
                      </tr>
                    );
                  })}
                  {filteredBooks.length === 0 && (
                    <tr>
                      <td
                        colSpan={5}
                        className="px-3 py-8 text-center text-xs text-slate-400"
                      >
                        No matching book records found.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>

            {/* Footer */}
            <div className="mt-3 flex items-center justify-between border-t border-slate-100 pt-3 text-[11px] text-slate-400">
              <span>{filteredBooks.length} records shown</span>
              <span>Page 1 of 1</span>
            </div>
          </section>
        </main>
      </div>

      {/* Add Book Modal */}
      {isAddOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="w-full max-w-md rounded-xl border border-slate-200 bg-white p-5 shadow-lg">
            <div className="flex items-center justify-between border-b border-slate-100 pb-3">
              <h3 className="text-sm font-semibold text-slate-900">
                Add catalog book
              </h3>
              <button
                type="button"
                onClick={() => setIsAddOpen(false)}
                className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <form onSubmit={handleAddBook} className="mt-4 space-y-3 text-xs">
              <div>
                <label className="block font-medium text-slate-700">Title</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g., Data Structures in C"
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-[#167C64] focus:outline-none"
                />
              </div>
              <div>
                <label className="block font-medium text-slate-700">Author</label>
                <input
                  type="text"
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="e.g., Seymour Lipschutz"
                  className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-[#167C64] focus:outline-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-700">ISBN</label>
                  <input
                    type="text"
                    value={isbn}
                    onChange={(e) => setIsisbn(e.target.value)}
                    placeholder="9780070634381"
                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-[#167C64] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-700">
                    Call no.
                  </label>
                  <input
                    type="text"
                    value={callNumber}
                    onChange={(e) => setCallNumber(e.target.value)}
                    placeholder="005.73 LIP"
                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-[#167C64] focus:outline-none"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-medium text-slate-700">Shelf</label>
                  <input
                    type="text"
                    value={shelf}
                    onChange={(e) => setShelf(e.target.value)}
                    className="mt-1 w-full rounded-lg border border-slate-200 px-3 py-2 focus:border-[#167C64] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block font-medium text-slate-700">Status</label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as BookStatus)}
                    className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 focus:border-[#167C64] focus:outline-none"
                  >
                    <option value="Available">Available</option>
                    <option value="On loan">On loan</option>
                    <option value="Reference only">Reference only</option>
                  </select>
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setIsAddOpen(false)}
                  className="rounded-lg border border-slate-200 px-3 py-1.5 font-medium text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-[#167C64] px-3.5 py-1.5 font-semibold text-white hover:bg-[#126652]"
                >
                  Save record
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
