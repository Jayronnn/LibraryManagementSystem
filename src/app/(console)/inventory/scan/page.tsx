"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronLeft, Flag } from "lucide-react";

interface ScannedLog {
  barcode: string;
  title: string;
  scannedAt: string;
}

export default function ShelfScanSessionPage() {
  const [sessionName, setSessionName] = React.useState("North Wing Shelf Check");
  const [collectionShelf, setCollectionShelf] = React.useState("Filipiniana · F-01");
  const [barcodeScan, setBarcodeScan] = React.useState("");
  const [scannedCount, setScannedCount] = React.useState(38);
  const expectedCount = 40;
  const [recentScans, setRecentScans] = React.useState<ScannedLog[]>([]);
  const [showShelfChecklist, setShowShelfChecklist] = React.useState(false);

  const handleScanKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && barcodeScan.trim()) {
      e.preventDefault();
      const code = barcodeScan.trim();
      setRecentScans((prev) => [
        {
          barcode: code,
          title: "Philippine History & Government · " + code,
          scannedAt: "Just now",
        },
        ...prev,
      ]);
      setScannedCount((prev) => Math.min(prev + 1, expectedCount));
      setBarcodeScan("");
    }
  };

  return (
    <div className="space-y-5">
      <div>
        <Link
          href="/inventory"
          className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#010066] transition-colors"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          <span>Inventory</span>
        </Link>
      </div>

      {/* Header + Top Right Action */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#010066]">
            Shelf Scan Session
          </h1>
          <p className="mt-1 text-xs text-slate-400">
            {sessionName} · {collectionShelf.replace(" · ", " ")}
          </p>
        </div>

        <Link
          href="/inventory"
          className="inline-flex items-center justify-center gap-1.5 self-start rounded-lg bg-[#010066] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#00004d] transition-colors"
        >
          <Flag className="h-3.5 w-3.5" />
          <span>Review Before Applying</span>
        </Link>
      </div>

      {/* Scan Session Card */}
      <div className="rounded-xl border border-slate-200/90 bg-white p-5 sm:p-6">
        <h2 className="text-sm font-bold text-[#010066]">Scan session</h2>

        <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
          <div className="space-y-1.5">
            <label
              htmlFor="scan-session-name"
              className="block text-[11px] font-medium text-slate-600"
            >
              Session name
            </label>
            <input
              id="scan-session-name"
              type="text"
              value={sessionName}
              onChange={(e) => setSessionName(e.target.value)}
              className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-800 focus:border-[#010066] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="scan-collection-shelf"
              className="block text-[11px] font-medium text-slate-600"
            >
              Collection / shelf
            </label>
            <input
              id="scan-collection-shelf"
              type="text"
              value={collectionShelf}
              onChange={(e) => setCollectionShelf(e.target.value)}
              className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-800 focus:border-[#010066] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="scan-barcode-input"
              className="block text-[11px] font-medium text-slate-600"
            >
              Barcode scan
            </label>
            <input
              id="scan-barcode-input"
              type="text"
              value={barcodeScan}
              onChange={(e) => setBarcodeScan(e.target.value)}
              onKeyDown={handleScanKeyDown}
              placeholder="Enter a copy barcode"
              className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#010066] focus:outline-none"
            />
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="scan-progress-field"
              className="block text-[11px] font-medium text-slate-600"
            >
              Progress
            </label>
            <input
              id="scan-progress-field"
              type="text"
              readOnly
              value={`${scannedCount} scanned / ${expectedCount} expected`}
              className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-600 focus:outline-none"
            />
          </div>
        </div>
      </div>

      {/* Bottom Action Button */}
      <div className="flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={() => setShowShelfChecklist((prev) => !prev)}
          className="rounded-lg bg-[#EEF2FF] px-3.5 py-2 text-xs font-semibold text-[#010066] hover:bg-indigo-100 transition-colors cursor-pointer"
        >
          Open Shelf Check List
        </button>
      </div>

      {recentScans.length > 0 && (
        <div className="rounded-xl border border-slate-200/90 bg-white p-4">
          <p className="text-xs font-bold text-[#010066]">Recent scans</p>
          <div className="mt-2 divide-y divide-slate-100 text-xs">
            {recentScans.map((entry, idx) => (
              <div
                key={`${entry.barcode}-${idx}`}
                className="flex items-center justify-between py-2"
              >
                <span className="font-medium text-slate-800">{entry.title}</span>
                <span className="text-[11px] text-slate-400">{entry.scannedAt}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {showShelfChecklist && (
        <div className="rounded-xl border border-slate-200/90 bg-white p-4 text-xs text-slate-600">
          <p className="font-bold text-[#010066]">
            Shelf Check List · {collectionShelf}
          </p>
          <p className="mt-1 text-[11px] text-slate-400">
            {scannedCount} of {expectedCount} expected copies verified. 2 copies pending verification.
          </p>
        </div>
      )}
    </div>
  );
}
