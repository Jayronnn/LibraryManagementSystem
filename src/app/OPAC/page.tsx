"use client";

import * as React from "react";
import Link from "next/link";
import {
  BookOpen,
  Search,
  ScanLine,
  MapPin,
  ExternalLink,
  ArrowUpRight,
  ChevronLeft,
} from "lucide-react";
import { cn } from "@/lib/utils";

interface CatalogBook {
  id: string;
  collection: "FILIPINIANA" | "CIRCULATION" | "FICTION";
  collectionLabel: "Filipiniana" | "Circulation" | "Fiction";
  title: string;
  author: string;
  callNumber: string;
  availability: string;
  location: string;
  keywords: string[];
  accentClass: string;
}

const OPAC_BOOKS: CatalogBook[] = [
  {
    id: "OPAC-01",
    collection: "FILIPINIANA",
    collectionLabel: "Filipiniana",
    title: "Philippine History and Government",
    author: "Gregorio F. Zaide",
    callNumber: "959.9 Z21 2019",
    availability: "Available",
    location: "North Wing · F-01",
    keywords: ["philippine", "history", "government", "zaide", "filipiniana"],
    accentClass: "border-amber-200 bg-[#FBF4E4] text-amber-800",
  },
  {
    id: "OPAC-02",
    collection: "FICTION",
    collectionLabel: "Fiction",
    title: "Noli Me Tangere",
    author: "José Rizal",
    callNumber: "FIC R62 2021",
    availability: "Available",
    location: "Fiction Bay · A-01",
    keywords: ["philippine", "noli", "rizal", "fiction", "novel"],
    accentClass: "border-emerald-200 bg-[#EAF5EE] text-emerald-800",
  },
  {
    id: "OPAC-03",
    collection: "CIRCULATION",
    collectionLabel: "Circulation",
    title: "Understanding the Self",
    author: "Maria V. Jose, ed.",
    callNumber: "155.2 J83 2022",
    availability: "Available",
    location: "Circulation · C-02",
    keywords: ["understanding", "self", "psychology", "jose", "circulation"],
    accentClass: "border-indigo-200 bg-[#EEF0FA] text-indigo-800",
  },
];

export default function OpacPortalPage() {
  const [view, setView] = React.useState<"home" | "results">("home");
  const [query, setQuery] = React.useState("");
  const [submittedQuery, setSubmittedQuery] = React.useState("Philippine");
  const [collectionFilter, setCollectionFilter] = React.useState<"ALL" | "Filipiniana">("ALL");
  const [activeNotice, setActiveNotice] = React.useState<string | null>(null);
  const searchInputRef = React.useRef<HTMLInputElement>(null);

  const handleHomeSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const term = query.trim() || "Philippine";
    setQuery(term);
    setSubmittedQuery(term);
    setCollectionFilter("ALL");
    setActiveNotice(null);
    setView("results");
  };

  const handleResultsSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmittedQuery(query.trim());
  };

  const focusSearch = () => {
    if (view === "results") {
      searchInputRef.current?.focus();
      return;
    }
    searchInputRef.current?.focus();
    searchInputRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const filteredBooks = OPAC_BOOKS.filter((book) => {
    const q = submittedQuery.toLowerCase();
    const matchesQuery =
      !q ||
      book.title.toLowerCase().includes(q) ||
      book.author.toLowerCase().includes(q) ||
      book.callNumber.toLowerCase().includes(q) ||
      book.keywords.some((kw) => kw.includes(q));

    const matchesCollection =
      collectionFilter === "ALL" || book.collectionLabel === collectionFilter;

    return matchesQuery && matchesCollection;
  });

  const handleCopyLocation = (book: CatalogBook) => {
    const copyText = `${book.title} (${book.callNumber}) — ${book.location}`;
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(copyText).catch(() => {});
    }
    setActiveNotice(`Copied shelf location: ${book.location} (${book.callNumber})`);
  };

  return (
    <div className="flex min-h-screen flex-col bg-[#F8F9FC] text-slate-900">
      {/* Top Bar */}
      <header className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
          <button
            type="button"
            onClick={() => {
              setView("home");
              setActiveNotice(null);
            }}
            className="flex items-center gap-3 text-left cursor-pointer"
          >
            <img
              src="/lyceum-of-capas-logo.png"
              alt="Lyceum of Capas"
              className="h-12 w-12 shrink-0 object-contain"
            />
            <div className="leading-tight">
              <p className="text-[11px] font-extrabold tracking-wider text-[#010066] uppercase">
                Lyceum of Capas
              </p>
              <p className="text-[11px] text-slate-500">
                Library · Student Portal
              </p>
            </div>
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={focusSearch}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#EEF2FF] px-3.5 py-2 text-xs font-semibold text-[#010066] hover:bg-indigo-100 transition-colors cursor-pointer"
            >
              <Search className="h-3.5 w-3.5" />
              <span>Find a Book</span>
            </button>

            <button
              type="button"
              onClick={() =>
                setActiveNotice(
                  "Library Check-In ready — scan your student ID or RFID card at the entrance kiosk."
                )
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#D71F27] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#b91920] transition-colors cursor-pointer"
            >
              <ScanLine className="h-3.5 w-3.5" />
              <span>Library Check-In</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between px-4 py-6 sm:px-6">
        {view === "home" ? (
          <div className="space-y-5">
            {/* Hero Banner */}
            <section className="relative overflow-hidden rounded-2xl bg-[#010066] px-6 py-8 text-white sm:px-9 sm:py-10">
              <div className="relative z-10 max-w-xl">
                <p className="text-[10px] font-bold tracking-widest text-white/75 uppercase">
                  Lyceum of Capas / Library
                </p>
                <h1 className="mt-2 text-4xl font-extrabold tracking-tight sm:text-5xl">
                  Find a book.
                </h1>
                <p className="mt-2 text-xs text-white/80 sm:text-sm">
                  Search the campus collection and see exactly where to find an available copy.
                </p>

                <form
                  onSubmit={handleHomeSearch}
                  className="mt-5 flex flex-col gap-2 sm:flex-row sm:items-center"
                >
                  <div className="relative flex-1">
                    <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                    <input
                      ref={searchInputRef}
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Title, author, or keyword"
                      className="h-10 w-full rounded-lg bg-white pl-10 pr-3.5 text-xs text-slate-900 placeholder:text-slate-400 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="h-10 shrink-0 rounded-lg bg-[#D71F27] px-5 text-xs font-semibold text-white hover:bg-[#b91920] transition-colors cursor-pointer"
                  >
                    Search
                  </button>
                </form>
              </div>

              {/* Decorative Books Illustration */}
              <div
                aria-hidden="true"
                className="pointer-events-none hidden items-end gap-2.5 pr-4 md:flex md:absolute md:right-10 md:bottom-6"
              >
                <span className="h-24 w-7 rounded-md border border-white/25 bg-[#0A147A]" />
                <span className="h-32 w-8 rounded-md bg-[#D71F27]" />
                <span className="h-28 w-7 rounded-md bg-[#C7CEF2]" />
                <span className="h-24 w-7 -rotate-12 rounded-md border border-white/25 bg-[#2A3596]" />
              </div>
            </section>

            {/* Secondary Action Pills */}
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  setActiveNotice(
                    "Library Check-In ready — scan your student ID or RFID card at the entrance kiosk."
                  )
                }
                className="inline-flex items-center gap-2 rounded-lg bg-[#EEF2FF] px-3.5 py-2 text-xs font-semibold text-[#010066] hover:bg-indigo-100 transition-colors cursor-pointer"
              >
                <ScanLine className="h-3.5 w-3.5" />
                <span>Library Check-In</span>
              </button>

              <button
                type="button"
                onClick={() =>
                  setActiveNotice(
                    "Shelf Guide: Filipiniana (North Wing F-01), Circulation (C-02), Fiction (Fiction Bay A-01)."
                  )
                }
                className="inline-flex items-center gap-2 rounded-lg border border-slate-200/90 bg-white px-3.5 py-2 text-xs font-semibold text-[#010066] hover:bg-slate-50 transition-colors cursor-pointer"
              >
                <MapPin className="h-3.5 w-3.5 text-[#010066]" />
                <span>Shelf Guide</span>
              </button>
            </div>

            {activeNotice && (
              <div className="flex items-center justify-between gap-4 rounded-xl border border-indigo-200/80 bg-[#EEF2FF] px-4 py-3 text-xs text-[#010066]">
                <span>{activeNotice}</span>
                <button
                  type="button"
                  onClick={() => setActiveNotice(null)}
                  className="text-[11px] font-semibold underline hover:text-[#D71F27] cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            )}

            {/* Library Announcement Card */}
            <section className="rounded-xl border border-slate-200/90 bg-white p-5">
              <p className="text-[10px] font-bold tracking-wider text-[#D71F27] uppercase">
                Library Announcement
              </p>
              <h2 className="mt-1 text-sm font-bold text-[#010066]">
                Semester 1 library hours: Monday to Friday, 8:00 AM – 5:00 PM.
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                Bring your student ID for entry and borrowing.
              </p>
            </section>

            {/* New Arrivals */}
            <section className="space-y-3 pt-1">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-bold tracking-tight text-[#010066]">
                  New Arrivals
                </h2>
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    setSubmittedQuery("");
                    setCollectionFilter("ALL");
                    setView("results");
                  }}
                  className="rounded-lg border border-slate-200/90 bg-white px-3.5 py-1.5 text-xs font-semibold text-[#010066] hover:bg-slate-50 transition-colors cursor-pointer"
                >
                  View all
                </button>
              </div>

              <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3">
                {[OPAC_BOOKS[0], OPAC_BOOKS[2], OPAC_BOOKS[1]].map((book) => (
                  <button
                    key={book.id}
                    type="button"
                    onClick={() => {
                      setQuery(book.title);
                      setSubmittedQuery(book.title);
                      setCollectionFilter("ALL");
                      setView("results");
                    }}
                    className="flex items-center gap-3.5 rounded-xl border border-slate-200/90 bg-white p-4 text-left transition-colors hover:border-slate-300 cursor-pointer"
                  >
                    <div
                      className={`flex h-12 w-10 shrink-0 items-center justify-center rounded-md border ${book.accentClass}`}
                    >
                      <BookOpen className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[9px] font-bold tracking-wider text-[#D71F27] uppercase">
                        {book.collection}
                      </p>
                      <h3 className="mt-0.5 truncate text-xs font-bold text-[#010066]">
                        {book.title}
                      </h3>
                      <p className="mt-0.5 truncate text-[11px] text-slate-500">
                        {book.author}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            </section>

            {/* Online Resources */}
            <section className="space-y-3 pt-1">
              <h2 className="text-lg font-bold tracking-tight text-[#010066]">
                Online resources
              </h2>

              <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2">
                <a
                  href="https://www.perlego.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start justify-between rounded-xl border border-slate-200/90 bg-white p-4 transition-colors hover:border-slate-300"
                >
                  <div>
                    <h3 className="text-xs font-bold text-[#010066]">Perlego</h3>
                    <p className="mt-1 text-[11px] text-slate-500">
                      Read digital textbooks and academic titles.
                    </p>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                </a>

                <a
                  href="https://www.gale.com"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-start justify-between rounded-xl border border-slate-200/90 bg-white p-4 transition-colors hover:border-slate-300"
                >
                  <div>
                    <h3 className="text-xs font-bold text-[#010066]">Gale</h3>
                    <p className="mt-1 text-[11px] text-slate-500">
                      Explore research databases and reference materials.
                    </p>
                  </div>
                  <ExternalLink className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                </a>
              </div>
            </section>
          </div>
        ) : (
          /* Search Results View */
          <div className="space-y-4">
            <div>
              <button
                type="button"
                onClick={() => {
                  setView("home");
                  setActiveNotice(null);
                }}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[#010066] hover:text-[#D71F27] transition-colors cursor-pointer"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                <span>Back to catalog</span>
              </button>
            </div>

            <div>
              <p className="text-[10px] font-bold tracking-widest text-[#D71F27] uppercase">
                Catalog Search
              </p>
              <h1 className="mt-1 text-3xl font-extrabold tracking-tight text-[#010066]">
                Search results
              </h1>
              <p className="mt-1 text-xs text-slate-500">
                Browse matching titles and find an available copy.
              </p>
            </div>

            {/* Search Input Bar */}
            <form
              onSubmit={handleResultsSearch}
              className="flex flex-col gap-2 sm:flex-row sm:items-center"
            >
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  ref={searchInputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Title, author, or keyword"
                  className="h-10 w-full rounded-lg border border-slate-200/90 bg-white pl-10 pr-3.5 text-xs text-slate-900 placeholder:text-slate-400 focus:border-[#010066] focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="h-10 shrink-0 rounded-lg bg-[#D71F27] px-5 text-xs font-semibold text-white hover:bg-[#b91920] transition-colors cursor-pointer"
              >
                Search
              </button>
            </form>

            {/* Filter Pills */}
            <div className="flex flex-wrap items-center gap-2 pt-0.5">
              <button
                type="button"
                onClick={() => setCollectionFilter("ALL")}
                className={cn(
                  "rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer",
                  collectionFilter === "ALL"
                    ? "bg-[#EEF2FF] text-[#010066]"
                    : "border border-slate-200/90 bg-white text-[#010066] hover:bg-slate-50"
                )}
              >
                All collections
              </button>

              <button
                type="button"
                onClick={() => setCollectionFilter("Filipiniana")}
                className={cn(
                  "rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors cursor-pointer",
                  collectionFilter === "Filipiniana"
                    ? "bg-[#EEF2FF] text-[#010066]"
                    : "border border-slate-200/90 bg-white text-[#010066] hover:bg-slate-50"
                )}
              >
                Filipiniana
              </button>
            </div>

            <p className="text-xs font-medium text-slate-500">
              {filteredBooks.length} {filteredBooks.length === 1 ? "result" : "results"} ·{" "}
              {collectionFilter === "ALL" ? "All collections" : collectionFilter}
            </p>

            {activeNotice && (
              <div className="flex items-center justify-between gap-4 rounded-xl border border-indigo-200/80 bg-[#EEF2FF] px-4 py-3 text-xs text-[#010066]">
                <span>{activeNotice}</span>
                <button
                  type="button"
                  onClick={() => setActiveNotice(null)}
                  className="text-[11px] font-semibold underline hover:text-[#D71F27] cursor-pointer"
                >
                  Dismiss
                </button>
              </div>
            )}

            {/* Result Cards */}
            <div className="space-y-3">
              {filteredBooks.length === 0 ? (
                <div className="rounded-xl border border-slate-200/90 bg-white p-8 text-center text-xs text-slate-400">
                  No matching titles found. Try searching for &ldquo;Philippine&rdquo; or clear the collection filter.
                </div>
              ) : (
                filteredBooks.map((book) => (
                  <div
                    key={book.id}
                    className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200/90 bg-white p-4 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`flex h-14 w-11 shrink-0 items-center justify-center rounded-md border ${book.accentClass}`}
                      >
                        <BookOpen className="h-4 w-4" />
                      </div>

                      <div>
                        <p className="text-[9px] font-bold tracking-wider text-[#D71F27] uppercase">
                          {book.collection}
                        </p>
                        <h2 className="mt-0.5 text-sm font-bold text-[#010066]">
                          {book.title}
                        </h2>
                        <p className="mt-0.5 text-[11px] text-slate-500">
                          {book.author} · {book.callNumber}
                        </p>
                        <p className="mt-1.5 text-[11px] font-semibold text-emerald-700">
                          {book.availability} · {book.location}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopyLocation(book)}
                      className="inline-flex items-center justify-center gap-1.5 self-start rounded-lg bg-[#010066] px-4 py-2 text-xs font-semibold text-white hover:bg-[#00004d] transition-colors sm:self-center cursor-pointer"
                    >
                      <MapPin className="h-3.5 w-3.5" />
                      <span>Copy Location</span>
                    </button>
                  </div>
                ))
              )}
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="mt-8 flex flex-col items-start justify-between gap-2 border-t border-slate-200/70 pt-4 text-[11px] text-slate-400 sm:flex-row sm:items-center">
          <p>Lyceum of Capas Library · Mon–Fri, 8 AM–5 PM</p>
          <div className="flex items-center gap-4 font-semibold text-[#010066]">
            <button
              type="button"
              onClick={() =>
                setActiveNotice(
                  "Responsive mobile layout active — resize viewport or test on mobile device."
                )
              }
              className="hover:underline cursor-pointer"
            >
              Mobile view
            </button>
            <Link
              href="/cataloging"
              className="inline-flex items-center gap-0.5 hover:underline"
            >
              <span>Staff Console</span>
              <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>
        </footer>
      </main>
    </div>
  );
}
