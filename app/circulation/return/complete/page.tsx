"use client";

import { Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";

function ReturnCompleteContent() {
  const searchParams = useSearchParams();
  const item =
    searchParams.get("item") || "10001942 · Introduction to Algorithms";
  const borrower = searchParams.get("borrower") || "Miguel Reyes · 2023-01482";
  const returnDate = searchParams.get("returnDate") || "17 Oct 2025";

  return (
    <main className="mx-auto max-w-xl px-4 py-10">
      <div className="rounded-xl border border-slate-200/90 bg-white p-7 shadow-2xs">
        <p className="text-[10px] font-semibold tracking-widest text-emerald-700">
          CIRCULATION
        </p>
        <h1 className="mt-1 text-xl font-bold tracking-tight text-slate-900">
          Return complete
        </h1>
        <p className="mt-1 text-xs text-slate-500">
          The return is closed and added to the workspace.
        </p>

        <div className="mt-5 rounded-lg border border-emerald-200/80 bg-emerald-50/70 px-4 py-3.5">
          <p className="text-xs font-bold text-emerald-900">Completed</p>
          <p className="mt-1 text-xs text-emerald-800">
            Returned {item} from {borrower} on {returnDate} in good condition.
          </p>
        </div>

        <div className="mt-5">
          <Link
            href="/circulation"
            className="inline-flex items-center rounded-lg bg-[#167C64] px-4 py-2 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-[#126652]"
          >
            Back to Circulation
          </Link>
        </div>
      </div>
    </main>
  );
}

export default function ReturnCompletePage() {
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

      <Suspense fallback={null}>
        <ReturnCompleteContent />
      </Suspense>
    </div>
  );
}
