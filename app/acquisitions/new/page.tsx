"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RecordAcquisitionPage() {
  const router = useRouter();
  const [bookTitle, setBookTitle] = useState("Research Design");
  const [source, setSource] = useState("Purchase · Invoice");
  const [supplierOrDonor, setSupplierOrDonor] = useState("Academic Books PH");
  const [quantity, setQuantity] = useState("6 copies");
  const [reference, setReference] = useState("ACQ-0063");
  const [totalCost, setTotalCost] = useState("₱12,600");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams({
      title: bookTitle.trim() || "Research Design",
      quantity: quantity.trim() || "6 copies",
      reference: reference.trim() || "ACQ-0063",
    });
    router.push(`/acquisitions/recorded?${params.toString()}`);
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
          href="/acquisitions"
          className="rounded-md border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/15"
        >
          Back to Acquisitions
        </Link>
      </header>

      <main className="mx-auto max-w-xl px-4 py-10">
        <div className="rounded-xl border border-slate-200/90 bg-white p-7 shadow-2xs">
          <p className="text-[10px] font-semibold tracking-widest text-emerald-700">
            ACQUISITIONS
          </p>
          <h1 className="mt-1 text-xl font-bold tracking-tight text-slate-900">
            Record acquisition
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Log a new purchase or donation into the acquisition register.
          </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-3.5 text-xs">
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label className="block font-medium text-slate-700">
                  Book title
                </label>
                <input
                  type="text"
                  required
                  value={bookTitle}
                  onChange={(e) => setBookTitle(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#167C64] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-700">
                  Source
                </label>
                <input
                  type="text"
                  value={source}
                  onChange={(e) => setSource(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#167C64] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-700">
                  Supplier or donor
                </label>
                <input
                  type="text"
                  required
                  value={supplierOrDonor}
                  onChange={(e) => setSupplierOrDonor(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#167C64] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-700">
                  Quantity
                </label>
                <input
                  type="text"
                  value={quantity}
                  onChange={(e) => setQuantity(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#167C64] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-700">
                  Reference
                </label>
                <input
                  type="text"
                  value={reference}
                  onChange={(e) => setReference(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#167C64] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-700">
                  Total cost
                </label>
                <input
                  type="text"
                  value={totalCost}
                  onChange={(e) => setTotalCost(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#167C64] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <Link
                href="/acquisitions"
                className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
              >
                Cancel
              </Link>
              <button
                type="submit"
                className="rounded-lg bg-[#167C64] px-4 py-2 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-[#126652]"
              >
                Save acquisition
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
