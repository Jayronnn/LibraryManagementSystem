"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ReturnItemPage() {
  const router = useRouter();
  const [barcode, setBarcode] = useState("10001942 · Introduction to Algorithms");
  const [borrower, setBorrower] = useState("Miguel Reyes · 2023-01482");
  const [returnDate, setReturnDate] = useState("17 Oct 2025");
  const [condition, setCondition] = useState("Good ·");

  function handleConfirmReturn(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams({
      item: barcode.trim() || "10001942 · Introduction to Algorithms",
      borrower: borrower.trim() || "Miguel Reyes · 2023-01482",
      returnDate: returnDate.trim() || "17 Oct 2025",
    });
    router.push(`/circulation/return/complete?${params.toString()}`);
  }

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
          href="/circulation"
          className="rounded-md border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/15"
        >
          Back to Circulation
        </Link>
      </header>

      <main className="mx-auto max-w-xl px-4 py-10">
        <div className="rounded-xl border border-slate-200/90 bg-white p-7 shadow-2xs">
          <p className="text-[10px] font-semibold tracking-widest text-emerald-700">
            CIRCULATION
          </p>
          <h1 className="mt-1 text-xl font-bold tracking-tight text-slate-900">
            Return item
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Scan a returned book, verify the loan, and confirm condition.
          </p>

          <form onSubmit={handleConfirmReturn} className="mt-5 space-y-3.5 text-xs">
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label className="block font-medium text-slate-700">
                  Barcode
                </label>
                <input
                  type="text"
                  required
                  value={barcode}
                  onChange={(e) => setBarcode(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#167C64] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-700">
                  Borrower
                </label>
                <input
                  type="text"
                  required
                  value={borrower}
                  onChange={(e) => setBorrower(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#167C64] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-700">
                  Return date
                </label>
                <input
                  type="text"
                  value={returnDate}
                  onChange={(e) => setReturnDate(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#167C64] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-700">
                  Condition
                </label>
                <input
                  type="text"
                  value={condition}
                  onChange={(e) => setCondition(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#167C64] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <Link
                href="/circulation"
                className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
              >
                Cancel
              </Link>
              <button
                type="submit"
                className="rounded-lg bg-[#167C64] px-4 py-2 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-[#126652]"
              >
                Confirm return
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
