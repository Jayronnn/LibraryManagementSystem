"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronLeft, CheckCircle2, Trash2 } from "lucide-react";

interface ScannedItem {
  barcode: string;
  title: string;
  callNumber: string;
  dueDate: string;
}

const SAMPLE_BATCH: ScannedItem[] = [
  {
    barcode: "Lyc000288",
    title: "Understanding the Self",
    callNumber: "155.2 · DDC",
    dueDate: "24 Aug 2026",
  },
  {
    barcode: "Lyc000412",
    title: "Philippine History and Government",
    callNumber: "959.9 · DDC",
    dueDate: "24 Aug 2026",
  },
];

export default function BorrowBooksPage() {
  const [patronId, setPatronId] = React.useState("2026-0142 · Alex Reyes");
  const [barcodeInput, setBarcodeInput] = React.useState("");
  const [scannedItems, setScannedItems] = React.useState<ScannedItem[]>([]);
  const [checkoutDone, setCheckoutDone] = React.useState(false);

  const handleScanSampleBatch = () => {
    setPatronId("2026-0142 · Alex Reyes");
    setScannedItems(SAMPLE_BATCH);
    setCheckoutDone(false);
  };

  const handleBarcodeKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && barcodeInput.trim()) {
      e.preventDefault();
      const code = barcodeInput.trim();
      if (!scannedItems.some((item) => item.barcode === code)) {
        setScannedItems((prev) => [
          ...prev,
          {
            barcode: code,
            title: "Catalog Copy (" + code + ")",
            callNumber: "GEN · DDC",
            dueDate: "24 Aug 2026",
          },
        ]);
      }
      setBarcodeInput("");
      setCheckoutDone(false);
    }
  };

  const handleRemoveItem = (barcode: string) => {
    setScannedItems((prev) => prev.filter((item) => item.barcode !== barcode));
  };

  return (
    <div className="space-y-5">
      <div>
        <Link
          href="/circulation"
          className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#010066] transition-colors"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          <span>Circulation</span>
        </Link>
      </div>

      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#010066]">
          Borrow Books
        </h1>
        <p className="mt-1 text-xs text-slate-500">
          Identify the patron, then scan copy barcodes into one checkout.
        </p>
      </div>

      {/* Patron and scanner card */}
      <div className="rounded-xl border border-slate-200/90 bg-white p-5 sm:p-6">
        <h2 className="text-sm font-bold text-[#010066]">Patron and scanner</h2>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="patron-rfid"
              className="block text-[11px] font-medium text-slate-600"
            >
              ID / RFID
            </label>
            <input
              id="patron-rfid"
              type="text"
              value={patronId}
              onChange={(e) => setPatronId(e.target.value)}
              className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-800 focus:border-[#010066] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="barcode-input"
              className="block text-[11px] font-medium text-slate-600"
            >
              Barcode input
            </label>
            <input
              id="barcode-input"
              type="text"
              value={barcodeInput}
              onChange={(e) => setBarcodeInput(e.target.value)}
              onKeyDown={handleBarcodeKeyDown}
              placeholder="Enter a copy barcode"
              className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#010066] focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Status Banner / Batch List */}
      {scannedItems.length === 0 ? (
        <div className="rounded-xl bg-[#EEF2FF] px-4 py-3.5">
          <p className="text-xs font-bold text-[#010066]">Waiting for batch</p>
          <p className="mt-0.5 text-[11px] text-[#010066]/80">
            Use the sample batch to simulate two successful barcode reads.
          </p>
        </div>
      ) : (
        <div className="rounded-xl border border-slate-200/90 bg-white">
          <div className="flex items-center justify-between border-b border-slate-100 px-4 py-3">
            <div>
              <p className="text-xs font-bold text-[#010066]">
                Batch ready ({scannedItems.length} copies)
              </p>
              <p className="text-[11px] text-slate-400">
                Patron: {patronId} · Standard 7-day loan period
              </p>
            </div>
            <span className="inline-flex items-center rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700">
              Verified
            </span>
          </div>

          <div className="divide-y divide-slate-100">
            {scannedItems.map((item) => (
              <div
                key={item.barcode}
                className="flex items-center justify-between gap-3 px-4 py-3 text-xs"
              >
                <div>
                  <p className="font-semibold text-slate-800">
                    {item.title} · {item.barcode}
                  </p>
                  <p className="text-[11px] text-slate-400">
                    {item.callNumber} · Due {item.dueDate}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveItem(item.barcode)}
                  className="rounded-md p-1.5 text-slate-400 hover:bg-red-50 hover:text-[#D71F27] transition-colors cursor-pointer"
                  aria-label={`Remove ${item.barcode}`}
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {checkoutDone && (
        <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-800">
          <span className="inline-flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 text-emerald-600" />
            <span>
              Checkout completed for <strong>{patronId}</strong> ({scannedItems.length} copies).
            </span>
          </span>
          <Link
            href="/circulation"
            className="font-semibold text-[#010066] underline hover:text-[#D71F27]"
          >
            Back to Circulation
          </Link>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={handleScanSampleBatch}
          className="rounded-lg bg-[#010066] px-4 py-2 text-xs font-semibold text-white hover:bg-[#00004d] transition-colors cursor-pointer"
        >
          Read RFID and scan sample batch
        </button>

        {scannedItems.length > 0 && (
          <>
            <button
              type="button"
              onClick={() => setCheckoutDone(true)}
              className="rounded-lg bg-[#D71F27] px-4 py-2 text-xs font-semibold text-white hover:bg-[#b91920] transition-colors cursor-pointer"
            >
              Complete Checkout
            </button>

            <button
              type="button"
              onClick={() => {
                setScannedItems([]);
                setCheckoutDone(false);
              }}
              className="rounded-lg border border-slate-200/90 bg-white px-3.5 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
            >
              Clear Batch
            </button>
          </>
        )}
      </div>
    </div>
  );
}
