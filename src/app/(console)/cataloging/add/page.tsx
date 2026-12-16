"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ChevronLeft } from "lucide-react";
import { cn } from "@/lib/utils";

const BARCODE_BARS = [
  2, 1, 3, 1, 2, 1, 1, 3, 2, 1, 2, 3, 1, 1, 2, 1, 3, 1, 2, 1,
  3, 1, 1, 2, 2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1,
];

export default function AddTitlePage() {
  const router = useRouter();
  const [step, setStep] = React.useState<1 | 2>(1);
  const [moreDetailsMode, setMoreDetailsMode] = React.useState(false);

  const [title, setTitle] = React.useState("Foundations of Early Childhood Education");
  const [author, setAuthor] = React.useState("Maria L. Santos");
  const [isbn, setIsbn] = React.useState("Not supplied");
  const [publicationYear, setPublicationYear] = React.useState("2025");
  const [publisher, setPublisher] = React.useState("Capas Academic Press");
  const [language, setLanguage] = React.useState("English");

  const [edition, setEdition] = React.useState("First edition");
  const [subjects, setSubjects] = React.useState(
    "Early childhood education; Teaching methods"
  );
  const [physicalDescription, setPhysicalDescription] = React.useState(
    "248 pages; 24 cm"
  );
  const [notes, setNotes] = React.useState(
    "Includes bibliographical references"
  );

  const [scheme, setScheme] = React.useState<"DDC" | "LCC">("DDC");
  const [classNumber, setClassNumber] = React.useState("372.21");
  const [cutterYear, setCutterYear] = React.useState("S237 / 2025");
  const [collection, setCollection] = React.useState("Circulation");
  const [shelf, setShelf] = React.useState("Education · C-02");
  const [copiesCount, setCopiesCount] = React.useState("2");
  const [accessionStart, setAccessionStart] = React.useState("Lyc000326");
  const [accessionEnd, setAccessionEnd] = React.useState("Lyc000327");
  const [savedNotice, setSavedNotice] = React.useState(false);

  const handleSaveTitle = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedNotice(true);
  };

  const cutterParts = cutterYear.split("/").map((s) => s.trim());
  const cutterLine = cutterParts[0] || "S237";
  const yearLine = cutterParts[1] || publicationYear || "2025";

  return (
    <div className="space-y-5">
      {/* Back Breadcrumb */}
      <div>
        <Link
          href="/cataloging"
          className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#010066] transition-colors"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          <span>Cataloging</span>
        </Link>
      </div>

      {/* Page Title */}
      {step === 2 ? (
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#010066]">
            Classification &amp; Copies
          </h1>
          <p className="mt-1 text-xs text-slate-400">
            {title} · {author}
          </p>
        </div>
      ) : (
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[#010066]">
            {moreDetailsMode ? "Add Title · More Details" : "Add Title"}
          </h1>
          <p className="mt-1 text-xs text-slate-500">
            Create a title record before assigning classification and physical copies.
          </p>
        </div>
      )}

      {/* Stepper */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <button
          type="button"
          onClick={() => setStep(1)}
          className={cn(
            "flex items-center gap-2.5 rounded-xl px-4 py-3 text-left text-xs transition-all cursor-pointer",
            step === 1
              ? "bg-[#010066] text-white font-semibold shadow-xs"
              : "border border-slate-200/90 bg-white text-slate-700 hover:border-slate-300"
          )}
        >
          <span
            className={cn(
              "text-[10px] font-bold",
              step === 1 ? "text-white/75" : "text-[#D71F27]"
            )}
          >
            01
          </span>
          <span>Title Details</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setMoreDetailsMode(false);
            setStep(2);
          }}
          className={cn(
            "flex items-center gap-2.5 rounded-xl px-4 py-3 text-left text-xs transition-all cursor-pointer",
            step === 2
              ? "bg-[#010066] text-white font-semibold shadow-xs"
              : "border border-slate-200/90 bg-white text-slate-700 hover:border-slate-300"
          )}
        >
          <span
            className={cn(
              "text-[10px] font-bold",
              step === 2 ? "text-white/75" : "text-[#D71F27]"
            )}
          >
            02
          </span>
          <span>Classification &amp; Copies</span>
        </button>
      </div>

      {savedNotice && (
        <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs text-emerald-800">
          <span>
            Saved <strong>{title}</strong> ({copiesCount} copies) and queued label{" "}
            <strong>{accessionStart}</strong>.
          </span>
          <Link
            href="/cataloging"
            className="font-semibold text-[#010066] underline hover:text-[#D71F27]"
          >
            Back to Cataloging
          </Link>
        </div>
      )}

      <form onSubmit={handleSaveTitle} className="space-y-4">
        {step === 2 ? (
          <>
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
              {/* Left Card: Classification and holdings */}
              <div className="rounded-xl border border-slate-200/90 bg-white p-5 sm:p-6 lg:col-span-8">
                <h2 className="text-sm font-bold text-[#010066]">
                  Classification and holdings
                </h2>

                {/* Scheme Toggle Pills */}
                <div className="mt-3.5 flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setScheme("DDC");
                      if (classNumber === "LB1140.2") setClassNumber("372.21");
                    }}
                    className={cn(
                      "rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                      scheme === "DDC"
                        ? "bg-[#EEF2FF] text-[#010066]"
                        : "bg-slate-100/80 text-slate-600 hover:bg-slate-100"
                    )}
                  >
                    DDC
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setScheme("LCC");
                      if (classNumber === "372.21") setClassNumber("LB1140.2");
                    }}
                    className={cn(
                      "rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                      scheme === "LCC"
                        ? "bg-[#EEF2FF] text-[#010066]"
                        : "bg-slate-100/80 text-slate-600 hover:bg-slate-100"
                    )}
                  >
                    LCC
                  </button>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="class-number-input"
                      className="block text-[11px] font-medium text-slate-600"
                    >
                      Class number
                    </label>
                    <input
                      id="class-number-input"
                      type="text"
                      value={classNumber}
                      onChange={(e) => setClassNumber(e.target.value)}
                      className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-700 focus:border-[#010066] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="cutter-year-input"
                      className="block text-[11px] font-medium text-slate-600"
                    >
                      Cutter / publication year
                    </label>
                    <input
                      id="cutter-year-input"
                      type="text"
                      value={cutterYear}
                      onChange={(e) => setCutterYear(e.target.value)}
                      className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-700 focus:border-[#010066] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="holdings-collection-input"
                      className="block text-[11px] font-medium text-slate-600"
                    >
                      Collection
                    </label>
                    <input
                      id="holdings-collection-input"
                      type="text"
                      value={collection}
                      onChange={(e) => setCollection(e.target.value)}
                      className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-700 focus:border-[#010066] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="holdings-shelf-input"
                      className="block text-[11px] font-medium text-slate-600"
                    >
                      Shelf
                    </label>
                    <input
                      id="holdings-shelf-input"
                      type="text"
                      value={shelf}
                      onChange={(e) => setShelf(e.target.value)}
                      className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-700 focus:border-[#010066] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="holdings-copies-input"
                      className="block text-[11px] font-medium text-slate-600"
                    >
                      Number of copies
                    </label>
                    <input
                      id="holdings-copies-input"
                      type="text"
                      value={copiesCount}
                      onChange={(e) => setCopiesCount(e.target.value)}
                      className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-700 focus:border-[#010066] focus:outline-none"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label
                      htmlFor="accession-seq-input"
                      className="block text-[11px] font-medium text-slate-600"
                    >
                      Accession sequence
                    </label>
                    <div className="flex h-10 items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-600">
                      <input
                        id="accession-seq-input"
                        type="text"
                        value={accessionStart}
                        onChange={(e) => setAccessionStart(e.target.value)}
                        className="w-20 bg-transparent text-xs text-slate-600 focus:outline-none"
                      />
                      <span className="text-slate-400">→</span>
                      <input
                        type="text"
                        value={accessionEnd}
                        onChange={(e) => setAccessionEnd(e.target.value)}
                        aria-label="Ending accession number"
                        className="w-24 bg-transparent text-xs text-slate-600 focus:outline-none"
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Card: Live label preview */}
              <div className="self-start rounded-xl border border-slate-200/90 bg-white p-5 lg:col-span-4">
                <h2 className="text-sm font-bold text-[#010066]">
                  Live label preview
                </h2>

                <div className="mt-4">
                  <p className="text-[9px] font-bold tracking-wider text-[#D71F27] uppercase">
                    Call number / spine label
                  </p>
                  <div className="mt-1.5 space-y-0.5 text-sm font-bold leading-snug text-[#010066]">
                    <p>{classNumber || "372.21"}</p>
                    <p>{cutterLine}</p>
                    <p>{yearLine}</p>
                  </div>
                </div>

                <div className="mt-5">
                  <p className="text-[9px] font-bold tracking-wider text-[#D71F27] uppercase">
                    Barcode · Code 128
                  </p>
                  <div className="mt-2 flex h-11 items-stretch gap-[2px] px-1">
                    {BARCODE_BARS.map((width, idx) => (
                      <span
                        key={idx}
                        className="bg-slate-800"
                        style={{ width: `${width}px` }}
                      />
                    ))}
                  </div>
                  <p className="mt-2 text-[11px] font-bold text-[#010066]">
                    {accessionStart || "Lyc000326"}
                  </p>
                </div>
              </div>
            </div>

            {/* Bottom Buttons */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setStep(1)}
                className="rounded-lg border border-slate-200/90 bg-white px-4 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Back
              </button>

              <button
                type="submit"
                className="rounded-lg bg-[#010066] px-4 py-2 text-xs font-semibold text-white hover:bg-[#00004d] transition-colors cursor-pointer"
              >
                Save title and queue labels
              </button>
            </div>
          </>
        ) : moreDetailsMode ? (
          <>
            <div className="rounded-xl border border-slate-200/90 bg-white p-5 sm:p-6">
              <h2 className="text-sm font-bold text-[#010066]">
                Optional descriptive fields
              </h2>

              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="edition-input"
                    className="block text-[11px] font-medium text-slate-600"
                  >
                    Edition
                  </label>
                  <input
                    id="edition-input"
                    type="text"
                    value={edition}
                    onChange={(e) => setEdition(e.target.value)}
                    className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-700 focus:border-[#010066] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="subjects-input"
                    className="block text-[11px] font-medium text-slate-600"
                  >
                    Subjects
                  </label>
                  <input
                    id="subjects-input"
                    type="text"
                    value={subjects}
                    onChange={(e) => setSubjects(e.target.value)}
                    className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-700 focus:border-[#010066] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="phys-desc-input"
                    className="block text-[11px] font-medium text-slate-600"
                  >
                    Physical description
                  </label>
                  <input
                    id="phys-desc-input"
                    type="text"
                    value={physicalDescription}
                    onChange={(e) => setPhysicalDescription(e.target.value)}
                    className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-700 focus:border-[#010066] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="notes-input"
                    className="block text-[11px] font-medium text-slate-600"
                  >
                    Notes
                  </label>
                  <input
                    id="notes-input"
                    type="text"
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-700 focus:border-[#010066] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setMoreDetailsMode(false)}
                className="rounded-lg bg-[#EEF2FF] px-3.5 py-2 text-xs font-semibold text-[#010066] hover:bg-indigo-100 transition-colors cursor-pointer"
              >
                Back to Title Details
              </button>

              <button
                type="button"
                onClick={() => {
                  setMoreDetailsMode(false);
                  setStep(2);
                }}
                className="rounded-lg bg-[#010066] px-4 py-2 text-xs font-semibold text-white hover:bg-[#00004d] transition-colors cursor-pointer"
              >
                Continue to Classification
              </button>

              <button
                type="button"
                onClick={() => router.push("/cataloging")}
                className="rounded-lg border border-slate-200/90 bg-white px-3.5 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </>
        ) : (
          <>
            <div className="rounded-xl border border-slate-200/90 bg-white p-5 sm:p-6">
              <h2 className="text-sm font-bold text-[#010066]">Title details</h2>

              <div className="mt-4 grid grid-cols-1 gap-4 md:grid-cols-2">
                <div className="space-y-1.5">
                  <label
                    htmlFor="title-input"
                    className="block text-[11px] font-medium text-slate-600"
                  >
                    Title <span className="text-[#D71F27]">*</span>
                  </label>
                  <input
                    id="title-input"
                    type="text"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-800 focus:border-[#010066] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="author-input"
                    className="block text-[11px] font-medium text-slate-600"
                  >
                    Author / contributor <span className="text-[#D71F27]">*</span>
                  </label>
                  <input
                    id="author-input"
                    type="text"
                    value={author}
                    onChange={(e) => setAuthor(e.target.value)}
                    className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-800 focus:border-[#010066] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="isbn-input"
                    className="block text-[11px] font-medium text-slate-600"
                  >
                    ISBN
                  </label>
                  <input
                    id="isbn-input"
                    type="text"
                    value={isbn}
                    onChange={(e) => setIsbn(e.target.value)}
                    className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-700 focus:border-[#010066] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="year-input"
                    className="block text-[11px] font-medium text-slate-600"
                  >
                    Publication year
                  </label>
                  <input
                    id="year-input"
                    type="text"
                    value={publicationYear}
                    onChange={(e) => setPublicationYear(e.target.value)}
                    className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-700 focus:border-[#010066] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="publisher-input"
                    className="block text-[11px] font-medium text-slate-600"
                  >
                    Publisher
                  </label>
                  <input
                    id="publisher-input"
                    type="text"
                    value={publisher}
                    onChange={(e) => setPublisher(e.target.value)}
                    className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-700 focus:border-[#010066] focus:outline-none"
                  />
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="language-input"
                    className="block text-[11px] font-medium text-slate-600"
                  >
                    Language
                  </label>
                  <input
                    id="language-input"
                    type="text"
                    value={language}
                    onChange={(e) => setLanguage(e.target.value)}
                    className="h-10 w-full rounded-lg border border-slate-200 bg-white px-3 text-xs text-slate-700 focus:border-[#010066] focus:outline-none"
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setMoreDetailsMode(true)}
                className="rounded-lg bg-[#EEF2FF] px-3.5 py-2 text-xs font-semibold text-[#010066] hover:bg-indigo-100 transition-colors cursor-pointer"
              >
                More Details
              </button>

              <button
                type="button"
                onClick={() => setStep(2)}
                className="rounded-lg bg-[#010066] px-4 py-2 text-xs font-semibold text-white hover:bg-[#00004d] transition-colors cursor-pointer"
              >
                Continue to Classification
              </button>

              <button
                type="button"
                onClick={() => router.push("/cataloging")}
                className="rounded-lg border border-slate-200/90 bg-white px-3.5 py-2 text-xs font-medium text-slate-600 hover:bg-slate-50 transition-colors cursor-pointer"
              >
                Cancel
              </button>
            </div>
          </>
        )}
      </form>
    </div>
  );
}
