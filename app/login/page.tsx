"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function StaffSignInPage() {
  const router = useRouter();
  const [email, setEmail] = useState("library.staff@lyceum.example");
  const [password, setPassword] = useState("••••••••••••••");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setErrorMessage("Please enter both your work email and password.");
      return;
    }
    setErrorMessage(null);
    router.push("/");
  }

  return (
    <div className="grid min-h-screen grid-cols-1 lg:grid-cols-12">
      {/* Left Brand Panel */}
      <section className="flex flex-col justify-center bg-[#0F293A] px-8 py-12 text-white lg:col-span-5 xl:col-span-4 lg:px-12">
        <div className="max-w-sm">
          <p className="text-[10px] font-semibold tracking-widest text-emerald-300/90">
            LYCEUM OF CAPAS LIBRARY
          </p>
          <h1 className="mt-2 text-3xl font-bold tracking-tight text-white">
            Library staff workspace
          </h1>
          <p className="mt-3 text-xs leading-relaxed text-slate-300">
            Manage daily operations, student services, and the academic
            collection.
          </p>
        </div>
      </section>

      {/* Right Sign-In Card */}
      <section className="flex items-center justify-center bg-[#F4F7F8] px-6 py-12 lg:col-span-7 xl:col-span-8">
        <div className="w-full max-w-md rounded-xl border border-slate-200/90 bg-white p-7 shadow-2xs">
          <p className="text-[10px] font-semibold tracking-widest text-emerald-700">
            STAFF ACCESS
          </p>
          <h2 className="mt-1 text-xl font-bold tracking-tight text-slate-900">
            Sign in to the library
          </h2>
          <p className="mt-1 text-xs text-slate-500">
            Use your assigned staff account. The sample fields are prefilled for
            the walkthrough.
          </p>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4 text-xs">
            <div>
              <label
                htmlFor="work-email"
                className="block font-medium text-slate-700"
              >
                Work email
              </label>
              <input
                id="work-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#167C64] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="block font-medium text-slate-700"
              >
                Password
              </label>
              <input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="mt-1.5 w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-800 focus:border-[#167C64] focus:outline-none"
              />
            </div>

            {errorMessage && (
              <p className="text-[11px] font-medium text-rose-600">
                {errorMessage}
              </p>
            )}

            <button
              type="submit"
              className="rounded-lg bg-[#167C64] px-4 py-2 text-xs font-semibold text-white shadow-2xs transition-colors hover:bg-[#126652]"
            >
              Sign in
            </button>
          </form>
        </div>
      </section>
    </div>
  );
}
