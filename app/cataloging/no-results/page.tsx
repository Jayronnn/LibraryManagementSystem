"use client";

import Link from "next/link";

export default function NoResultsPage() {
  return (
    <div className="min-h-screen bg-[#F4F7F8] text-slate-900">
      <header className="flex h-12 items-center justify-between bg-[#0F293A] px-6 text-white">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-bold tracking-wider">
            LYCEUM OF CAPAS LIBRARY
          </span>
          <span className="text-slate-400">·</span>
          <span className="text-slate-300">STAFF WORKSPACE</span>
        </div>

        <Link
          href="/cataloging"
          className="rounded-md border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/15"
        >
          Back to Cataloging
        </Link>
      </header>

      <main className="mx-auto max-w-xl px-4 py-10">
        <div className="rounded-xl border border-slate-200/90 bg-white p-7 shadow-2xs">
          <p className="text-[10px] font-semibold tracking-widest text-emerald-700">
            CATALOGING SEARCH
          </p>
          <h1 className="mt-1 text-xl font-bold tracking-tight text-slate-900">
            No matching books
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            No records matched the search term &ldquo;Quantum Optics&rdquo;.
          </p>

          <div className="mt-5 rounded-lg border border-amber-200/80 bg-amber-50/70 px-4 py-3.5">
            <p className="text-xs font-bold text-amber-950">
              Try a different search
            </p>
            <p className="mt-0.5 text-xs text-amber-900">
              Check the spelling or search by ISBN, author, or barcode.
            </p>
          </div>

          <div className="mt-5">
            <Link
              href="/cataloging"
              className="inline-flex items-center rounded-lg bg-[#167C64] px-4 py-2 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-[#126652]"
            >
              Clear search
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
