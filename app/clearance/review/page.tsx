"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function ReviewClearancePage() {
  const router = useRouter();
  const [student, setStudent] = useState("Kyla Mendoza · 2022-0417");
  const [term, setTerm] = useState("Semester 1 · AY 2025–2026");
  const [outstandingItems, setOutstandingItems] = useState("None found");
  const [requirements, setRequirements] = useState("All loans returned · Eligible");

  function handleApproveClearance(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams({
      student: student.trim() || "Kyla Mendoza · 2022-0417",
      term: term.trim() || "Semester 1 · AY 2025–2026",
    });
    router.push(`/clearance/approved?${params.toString()}`);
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
          href="/clearance"
          className="rounded-md border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/15"
        >
          Back to Library Clearance
        </Link>
      </header>

      <main className="mx-auto max-w-xl px-4 py-10">
        <div className="rounded-xl border border-slate-200/90 bg-white p-7 shadow-2xs">
          <p className="text-[10px] font-semibold tracking-widest text-emerald-700">
            LIBRARY CLEARANCE
          </p>
          <h1 className="mt-1 text-xl font-bold tracking-tight text-slate-900">
            Review clearance
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Review the student account before approving library clearance.
          </p>

          <form
            onSubmit={handleApproveClearance}
            className="mt-5 space-y-3.5 text-xs"
          >
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label className="block font-medium text-slate-700">
                  Student
                </label>
                <input
                  type="text"
                  required
                  value={student}
                  onChange={(e) => setStudent(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#167C64] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-700">Term</label>
                <input
                  type="text"
                  required
                  value={term}
                  onChange={(e) => setTerm(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#167C64] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-700">
                  Outstanding items
                </label>
                <input
                  type="text"
                  value={outstandingItems}
                  onChange={(e) => setOutstandingItems(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#167C64] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-700">
                  Requirements
                </label>
                <input
                  type="text"
                  value={requirements}
                  onChange={(e) => setRequirements(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#167C64] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <Link
                href="/clearance"
                className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
              >
                Cancel
              </Link>
              <button
                type="submit"
                className="rounded-lg bg-[#167C64] px-4 py-2 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-[#126652]"
              >
                Approve clearance
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
