"use client";

import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { NAV_ITEMS } from "@/components/layout/sidebar";
import { cn } from "@/lib/utils";

interface TopbarProps {
  onOpenMobileMenu: () => void;
  tabletView: boolean;
  onToggleTabletView: () => void;
}

export function Topbar({
  onOpenMobileMenu,
  tabletView,
  onToggleTabletView,
}: TopbarProps) {
  const pathname = usePathname();
  const current =
    NAV_ITEMS.find((item) =>
      item.href === "/" ? pathname === "/" : pathname.startsWith(item.href)
    ) ?? NAV_ITEMS[0];

  return (
    <header className="flex h-12 shrink-0 items-center justify-between border-b border-slate-200 bg-white px-4 lg:px-6">
      <div className="flex items-center gap-2.5 text-xs">
        <button
          type="button"
          onClick={onOpenMobileMenu}
          className="rounded-md border border-slate-200 p-1.5 text-slate-600 hover:bg-slate-100 lg:hidden cursor-pointer"
          aria-label="Open menu"
        >
          <Menu className="h-3.5 w-3.5" />
        </button>
        <span className="text-slate-400">Staff Console</span>
        <span className="text-slate-300">&gt;</span>
        <span className="font-semibold text-slate-800">{current.label}</span>
      </div>

      <div className="flex items-center gap-3">
        <button
          type="button"
          onClick={onToggleTabletView}
          className={cn(
            "rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer",
            tabletView
              ? "bg-[#010066] text-white"
              : "bg-[#EEF2FF] text-[#010066] hover:bg-indigo-100"
          )}
        >
          {tabletView ? "Desktop view" : "Tablet view"}
        </button>

        <span className="hidden sm:inline text-[10px] font-medium tracking-wide text-slate-400 uppercase">
          MON, 17 AUG 2026
        </span>

        <div className="flex items-center gap-2">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-100 text-[10px] font-bold text-[#010066]">
            ML
          </span>
          <span className="hidden sm:inline text-xs font-medium text-slate-700">
            Library Staff
          </span>
        </div>
      </div>
    </header>
  );
}
