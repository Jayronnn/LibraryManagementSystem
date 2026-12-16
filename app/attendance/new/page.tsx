"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function RecordCheckInPage() {
  const router = useRouter();
  const [studentIdName, setStudentIdName] = useState("2023-0184 · Miguel Reyes");
  const [program, setProgram] = useState("BS Business Administration");
  const [time, setTime] = useState("17 Oct 2025 · 10:48 AM");
  const [method, setMethod] = useState("RFID · ID reader");

  function handleSaveCheckIn(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams({
      student: studentIdName.trim() || "2023-0184 · Miguel Reyes",
      time: time.trim() || "17 Oct 2025 · 10:48 AM",
      method: method.split("·")[0]?.trim() || "RFID",
    });
    router.push(`/attendance/recorded?${params.toString()}`);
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
          href="/attendance"
          className="rounded-md border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-white/15"
        >
          Back to Attendance
        </Link>
      </header>

      <main className="mx-auto max-w-xl px-4 py-10">
        <div className="rounded-xl border border-slate-200/90 bg-white p-7 shadow-2xs">
          <p className="text-[10px] font-semibold tracking-widest text-emerald-700">
            ATTENDANCE
          </p>
          <h1 className="mt-1 text-xl font-bold tracking-tight text-slate-900">
            Record check-in
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Read a student RFID card or log the campus student ID.
          </p>

          <form onSubmit={handleSaveCheckIn} className="mt-5 space-y-3.5 text-xs">
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label className="block font-medium text-slate-700">
                  Student ID / Name
                </label>
                <input
                  type="text"
                  required
                  value={studentIdName}
                  onChange={(e) => setStudentIdName(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#167C64] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-700">
                  Program
                </label>
                <input
                  type="text"
                  required
                  value={program}
                  onChange={(e) => setProgram(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#167C64] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-700">Time</label>
                <input
                  type="text"
                  value={time}
                  onChange={(e) => setTime(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#167C64] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-700">
                  Method
                </label>
                <input
                  type="text"
                  value={method}
                  onChange={(e) => setMethod(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#167C64] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <Link
                href="/attendance"
                className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
              >
                Cancel
              </Link>
              <button
                type="submit"
                className="rounded-lg bg-[#167C64] px-4 py-2 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-[#126652]"
              >
                Save check-in
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
