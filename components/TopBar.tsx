"use client";

import { useEffect, useState } from "react";
import { PanelLeft } from "lucide-react";
import { WORKSPACE_META } from "@/data/libraryDashboard";

interface TopBarProps {
  section?: string;
  onToggleSidebar?: () => void;
}

export const SIDEBAR_TOGGLE_EVENT = "lms:toggle-sidebar";

export function TopBar({ section, onToggleSidebar }: TopBarProps) {
  const currentLabel = section ?? WORKSPACE_META.breadcrumbCurrent;

  function handleClick() {
    if (onToggleSidebar) {
      onToggleSidebar();
    }
    if (typeof window !== "undefined") {
      window.dispatchEvent(new Event(SIDEBAR_TOGGLE_EVENT));
    }
  }

  return (
    <header className="flex h-12 shrink-0 items-center justify-between border-b border-slate-200/80 bg-white px-6">
      <div className="flex items-center gap-2.5 text-xs">
        <button
          type="button"
          onClick={handleClick}
          aria-label="Toggle sidebar"
          className="inline-flex h-6 w-6 items-center justify-center rounded border border-slate-200 text-slate-500 transition-colors hover:bg-slate-50 hover:text-slate-800"
        >
          <PanelLeft className="h-3.5 w-3.5" />
        </button>
        <span className="text-slate-500">{WORKSPACE_META.breadcrumbRoot}</span>
        <span className="text-slate-300">/</span>
        <span className="font-semibold text-slate-800">{currentLabel}</span>
      </div>

      <div className="flex items-center gap-4 text-xs">
        <span className="text-slate-500">{WORKSPACE_META.dateLabel}</span>
        <span className="inline-flex items-center gap-1.5 font-medium text-emerald-700">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          {WORKSPACE_META.roleLabel}
        </span>
      </div>
    </header>
  );
}
