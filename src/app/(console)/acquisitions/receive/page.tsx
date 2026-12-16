"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";

export default function RecordReceivedBooksPage() {
  const [title, setTitle] = React.useState("Foundations of Early Childhood Education");
  const [program, setProgram] = React.useState("BECED");
  const [sourceType, setSourceType] = React.useState("Purchase");
  const [supplierOrDonor, setSupplierOrDonor] = React.useState("Capas Academic Press");
  const [quantityReceived, setQuantityReceived] = React.useState("2");
  const [totalCost, setTotalCost] = React.useState("₱1,290.00");
  const [dateReceived, setDateReceived] = React.useState("17 Aug 2026");
  const [receivingReference, setReceivingReference] = React.useState("RCV-2026-019");
  const [savedMessage, setSavedMessage] = React.useState("");

  const handleUseDonationExample = () => {
    setTitle("Introduction to Philippine Public Administration");
    setProgram("BPA");
    setSourceType("Donation");
    setSupplierOrDonor("Tarlac Civic Foundation");
    setQuantityReceived("4");
    setTotalCost("₱0.00");
    setDateReceived("17 Aug 2026");
    setReceivingReference("DON-2026-008");
    setSavedMessage("");
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedMessage(
      `Saved ${receivingReference} (${quantityReceived} copies of "${title}") to pending accessions.`
    );
  };

  return (
    <div className="space-y-5">
      <div>
        <Link
          href="/acquisitions"
          className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#010066] transition-colors"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          <span>Acquisitions</span>
        </Link>
      </div>

      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#010066]">
          Record Received Books
        </h1>
        <p className="mt-1 text-xs text-slate-500">
          Enter a purchase or donation and route the copies to accessioning.
        </p>
      </div>

      {savedMessage && (
        <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-800">
          <span>{savedMessage}</span>
          <Link
            href="/acquisitions"
            className="font-semibold text-[#010066] underline hover:text-[#D71F27]"
          >
            Back to Acquisitions
          </Link>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="rounded-xl border border-slate-200/90 bg-white p-5 sm:p-6">
          <h2 className="text-sm font-bold text-[#010066]">Receiving details</h2>

          <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="recv-title"
                className="block text-[11px] font-medium text-slate-600"
              >
                Title
              </label>
              <input
                id="recv-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-800 focus:border-[#010066] focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="recv-program"
                className="block text-[11px] font-medium text-slate-600"
              >
                Program
              </label>
              <input
                id="recv-program"
                type="text"
                value={program}
                onChange={(e) => setProgram(e.target.value)}
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-800 focus:border-[#010066] focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="recv-source"
                className="block text-[11px] font-medium text-slate-600"
              >
                Source type
              </label>
              <input
                id="recv-source"
                type="text"
                value={sourceType}
                onChange={(e) => setSourceType(e.target.value)}
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-800 focus:border-[#010066] focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="recv-supplier"
                className="block text-[11px] font-medium text-slate-600"
              >
                Supplier / donor
              </label>
              <input
                id="recv-supplier"
                type="text"
                value={supplierOrDonor}
                onChange={(e) => setSupplierOrDonor(e.target.value)}
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-800 focus:border-[#010066] focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="recv-qty"
                className="block text-[11px] font-medium text-slate-600"
              >
                Quantity received
              </label>
              <input
                id="recv-qty"
                type="text"
                value={quantityReceived}
                onChange={(e) => setQuantityReceived(e.target.value)}
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-800 focus:border-[#010066] focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="recv-cost"
                className="block text-[11px] font-medium text-slate-600"
              >
                Total cost (PHP)
              </label>
              <input
                id="recv-cost"
                type="text"
                value={totalCost}
                onChange={(e) => setTotalCost(e.target.value)}
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-800 focus:border-[#010066] focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="recv-date"
                className="block text-[11px] font-medium text-slate-600"
              >
                Date received
              </label>
              <input
                id="recv-date"
                type="text"
                value={dateReceived}
                onChange={(e) => setDateReceived(e.target.value)}
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-800 focus:border-[#010066] focus:outline-none"
              />
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="recv-ref"
                className="block text-[11px] font-medium text-slate-600"
              >
                Receiving reference
              </label>
              <input
                id="recv-ref"
                type="text"
                value={receivingReference}
                onChange={(e) => setReceivingReference(e.target.value)}
                className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-800 focus:border-[#010066] focus:outline-none"
              />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={handleUseDonationExample}
            className="rounded-lg bg-[#EEF2FF] px-3.5 py-2 text-xs font-semibold text-[#010066] hover:bg-indigo-100 transition-colors cursor-pointer"
          >
            Use donation example
          </button>

          <button
            type="submit"
            className="rounded-lg bg-[#010066] px-4 py-2 text-xs font-semibold text-white hover:bg-[#00004d] transition-colors cursor-pointer"
          >
            Save to pending accessions
          </button>
        </div>
      </form>
    </div>
  );
}
