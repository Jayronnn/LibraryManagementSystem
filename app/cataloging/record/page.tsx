"use client";

import Link from "next/link";

export default function BookRecordPage() {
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
            CATALOGING
          </p>
          <h1 className="mt-1 text-xl font-bold tracking-tight text-slate-900">
            Noli Me Tángere
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            José Rizal · Filipiniana collection
          </p>

          <div className="mt-5 grid grid-cols-1 gap-3.5 text-xs sm:grid-cols-2">
            <div>
              <label className="block font-medium text-slate-700">ISBN</label>
              <input
                type="text"
                readOnly
                value="9780143039693"
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs tabular-nums text-slate-700 focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-medium text-slate-700">
                Call number
              </label>
              <input
                type="text"
                readOnly
                value="899.2113 RIZ"
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-medium text-slate-700">Shelf</label>
              <input
                type="text"
                readOnly
                value="Filipiniana · F-02"
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-700 focus:outline-none"
              />
            </div>

            <div>
              <label className="block font-medium text-slate-700">
                Accession / Barcode
              </label>
              <input
                type="text"
                readOnly
                value="LOC-00482 · 10000482"
                className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs tabular-nums text-slate-700 focus:outline-none"
              />
            </div>
          </div>

          <div className="mt-4 rounded-lg border border-emerald-200/80 bg-emerald-50/70 px-4 py-3">
            <p className="text-xs font-bold text-emerald-900">Available</p>
            <p className="mt-0.5 text-xs text-emerald-800">
              This copy is available on shelf F-02.
            </p>
          </div>

          <div className="mt-5">
            <Link
              href="/cataloging"
              className="inline-flex items-center rounded-lg bg-[#167C64] px-4 py-2 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-[#126652]"
            >
              Back to search
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
