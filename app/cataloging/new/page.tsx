"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function AddBookPage() {
  const router = useRouter();
  const [title, setTitle] = useState("Applied Statistics");
  const [author, setAuthor] = useState("David R. Anderson");
  const [isbn, setIsbn] = useState("9781337553430");
  const [callNumber, setCallNumber] = useState("519.5 AND");
  const [publisher, setPublisher] = useState("Cengage Learning");
  const [year, setYear] = useState("2022");
  const [accessionNumber, setAccessionNumber] = useState("LOC-02840");
  const [barcode, setBarcode] = useState("10002840");

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const params = new URLSearchParams({
      title: title.trim() || "Applied Statistics",
      author: author.trim() || "David R. Anderson",
      callNumber: callNumber.trim() || "519.5 AND",
      barcode: barcode.trim() || "10002840",
    });
    router.push(`/cataloging/added?${params.toString()}`);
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
            Add book
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Create a bibliographic record and initial copy in the library catalog.
          </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-3.5 text-xs">
            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2">
              <div>
                <label className="block font-medium text-slate-700">
                  Title
                </label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#167C64] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-700">
                  Author
                </label>
                <input
                  type="text"
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#167C64] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-700">ISBN</label>
                <input
                  type="text"
                  value={isbn}
                  onChange={(e) => setIsbn(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#167C64] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-700">
                  Call number
                </label>
                <input
                  type="text"
                  value={callNumber}
                  onChange={(e) => setCallNumber(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#167C64] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-700">
                  Publisher
                </label>
                <input
                  type="text"
                  value={publisher}
                  onChange={(e) => setPublisher(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#167C64] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-700">Year</label>
                <input
                  type="text"
                  value={year}
                  onChange={(e) => setYear(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#167C64] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-700">
                  Accession number
                </label>
                <input
                  type="text"
                  value={accessionNumber}
                  onChange={(e) => setAccessionNumber(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#167C64] focus:outline-none"
                />
              </div>

              <div>
                <label className="block font-medium text-slate-700">
                  Barcode
                </label>
                <input
                  type="text"
                  value={barcode}
                  onChange={(e) => setBarcode(e.target.value)}
                  className="mt-1 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#167C64] focus:outline-none"
                />
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 pt-2">
              <Link
                href="/cataloging"
                className="rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
              >
                Cancel
              </Link>
              <button
                type="submit"
                className="rounded-lg bg-[#167C64] px-4 py-2 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-[#126652]"
              >
                Save book
              </button>
            </div>
          </form>
        </div>
      </main>
    </div>
  );
}
