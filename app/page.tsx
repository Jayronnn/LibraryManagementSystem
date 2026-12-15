"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ClipboardList,
  ArrowLeftRight,
  Clock,
  Calendar,
  BookPlus,
  CalendarCheck,
  Package,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import { LibrarySidebar } from "@/components/LibrarySidebar";
import { TopBar } from "@/components/TopBar";
import { CirculationChart } from "@/components/CirculationChart";
import {
  KPI_STATS,
  QUICK_ACTIONS,
  RECENT_ACTIVITY,
  WORKSPACE_META,
  type KpiStat,
  type QuickActionItem,
  type ActivityEntry,
} from "@/data/libraryDashboard";

function renderKpiIcon(icon: KpiStat["icon"]) {
  switch (icon) {
    case "clipboard":
      return <ClipboardList className="h-3.5 w-3.5 text-emerald-600" />;
    case "arrowLeftRight":
      return <ArrowLeftRight className="h-3.5 w-3.5 text-emerald-600" />;
    case "clock":
      return <Clock className="h-3.5 w-3.5 text-amber-600" />;
    case "calendar":
      return <Calendar className="h-3.5 w-3.5 text-emerald-600" />;
  }
}

function renderQuickActionIcon(icon: QuickActionItem["icon"]) {
  switch (icon) {
    case "arrowLeftRight":
      return <ArrowLeftRight className="h-4 w-4 text-emerald-700" />;
    case "bookPlus":
      return <BookPlus className="h-4 w-4 text-emerald-700" />;
    case "calendarCheck":
      return <CalendarCheck className="h-4 w-4 text-emerald-700" />;
  }
}

function renderActivityIcon(icon: ActivityEntry["icon"]) {
  switch (icon) {
    case "arrowLeftRight":
      return <ArrowLeftRight className="h-3.5 w-3.5 text-slate-500" />;
    case "calendarCheck":
      return <CalendarCheck className="h-3.5 w-3.5 text-slate-500" />;
    case "package":
      return <Package className="h-3.5 w-3.5 text-slate-500" />;
    case "shieldCheck":
      return <ShieldCheck className="h-3.5 w-3.5 text-slate-500" />;
  }
}

export default function DashboardPage() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#F4F7F8] text-slate-900">
      <LibrarySidebar  />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar
          onToggleSidebar={() => setSidebarCollapsed((prev) => !prev)}
        />

        <main className="mx-auto w-full max-w-6xl space-y-4 px-6 py-5">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-gradient-to-r from-[#0F293A] to-[#173A4F] px-6 py-5 text-white shadow-xs">
            <div>
              <p className="text-[10px] font-semibold tracking-widest text-emerald-300/90">
                {WORKSPACE_META.bannerEyebrow}
              </p>
              <h1 className="mt-1 text-2xl font-bold tracking-tight text-white">
                {WORKSPACE_META.bannerTitle}
              </h1>
              <p className="mt-1 text-xs text-slate-300">
                {WORKSPACE_META.bannerSubtitle}
              </p>
            </div>

            <div className="inline-flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3.5 py-2 text-xs font-medium text-slate-100">
              <Clock className="h-3.5 w-3.5 text-emerald-300" />
              <span>{WORKSPACE_META.hoursBadge}</span>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {KPI_STATS.map((stat) => (
              <div
                key={stat.id}
                className="rounded-xl border border-slate-200/90 bg-white p-4 shadow-2xs"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-slate-500">
                    {stat.label}
                  </span>
                  <span className="flex h-7 w-7 items-center justify-center rounded-md bg-emerald-50/80">
                    {renderKpiIcon(stat.icon)}
                  </span>
                </div>
                <p className="mt-2.5 text-2xl font-bold tracking-tight tabular-nums text-slate-900">
                  {stat.value}
                </p>
                <p className="mt-1 text-[11px] text-slate-400">{stat.subtext}</p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <CirculationChart />
            </div>

            <section className="flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-5 shadow-2xs lg:col-span-5">
              <div>
                <h2 className="text-sm font-semibold text-slate-900">
                  Quick actions
                </h2>
                <div className="mt-3.5 space-y-2.5">
                  {QUICK_ACTIONS.map((action) => (
                    <Link
                      key={action.id}
                      href={action.href}
                      className="group flex items-center justify-between rounded-lg border border-slate-200/80 bg-slate-50/50 px-3.5 py-3 transition-colors hover:border-emerald-600/30 hover:bg-emerald-50/30"
                    >
                      <div className="flex items-center gap-3">
                        <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-emerald-100/70">
                          {renderQuickActionIcon(action.icon)}
                        </span>
                        <div>
                          <p className="text-xs font-semibold text-slate-800 group-hover:text-emerald-900">
                            {action.title}
                          </p>
                          <p className="text-[11px] text-slate-400">
                            {action.subtitle}
                          </p>
                        </div>
                      </div>
                      <ArrowRight className="h-3.5 w-3.5 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:text-emerald-700" />
                    </Link>
                  ))}
                </div>
              </div>
            </section>
          </div>

          <section className="rounded-xl border border-slate-200/90 bg-white p-5 shadow-2xs">
            <div className="flex items-center justify-between gap-3">
              <h2 className="text-sm font-semibold text-slate-900">
                Recent activity
              </h2>
              <Link
                href="/circulation"
                className="rounded-md border border-slate-200 bg-white px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50"
              >
                View circulation
              </Link>
            </div>

            <ul className="mt-3 divide-y divide-slate-100">
              {RECENT_ACTIVITY.map((entry) => (
                <li
                  key={entry.id}
                  className="flex items-center justify-between gap-4 py-2.5 text-xs"
                >
                  <div className="flex min-w-0 items-center gap-3">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md bg-slate-100">
                      {renderActivityIcon(entry.icon)}
                    </span>
                    <div className="truncate">
                      <span className="font-semibold text-slate-800">
                        {entry.action}
                      </span>
                      <span className="ml-2 text-slate-500">
                        {entry.detail}
                      </span>
                    </div>
                  </div>
                  <span className="shrink-0 text-[11px] tabular-nums text-slate-400">
                    {entry.timestamp}
                  </span>
                </li>
              ))}
            </ul>
          </section>
        </main>
      </div>
    </div>
  );
}

