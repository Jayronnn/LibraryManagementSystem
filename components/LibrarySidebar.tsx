"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  BookOpen,
  Package,
  ArrowLeftRight,
  ClipboardList,
  Calendar,
  ShieldCheck,
  FileBarChart2,
  Settings,
  LogOut,
} from "lucide-react";
import { WORKSPACE_META } from "@/data/libraryDashboard";
import { SIDEBAR_TOGGLE_EVENT } from "@/components/TopBar";

interface NavItem {
  label: string;
  href: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { label: "Dashboard", href: "/", icon: LayoutGrid },
  { label: "Cataloging", href: "/cataloging", icon: BookOpen },
  { label: "Acquisitions", href: "/acquisitions", icon: Package },
  { label: "Circulation", href: "/circulation", icon: ArrowLeftRight },
  { label: "Inventory", href: "/inventory", icon: ClipboardList },
  { label: "Attendance", href: "/attendance", icon: Calendar },
  { label: "Library Clearance", href: "/clearance", icon: ShieldCheck },
  { label: "Reports", href: "/reports", icon: FileBarChart2 },
  { label: "Settings", href: "/settings", icon: Settings },
];

const STORAGE_KEY = "lms:sidebar-collapsed";

interface LibrarySidebarProps {
  collapsed?: boolean;
}

export function LibrarySidebar({ collapsed }: LibrarySidebarProps) {
  const pathname = usePathname();
  const [internalCollapsed, setInternalCollapsed] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "true") {
      setInternalCollapsed(true);
    }

    const onToggle = () => {
      setInternalCollapsed((prev) => {
        const next = !prev;
        window.localStorage.setItem(STORAGE_KEY, String(next));
        return next;
      });
    };

    window.addEventListener(SIDEBAR_TOGGLE_EVENT, onToggle);
    return () => window.removeEventListener(SIDEBAR_TOGGLE_EVENT, onToggle);
  }, []);

  const isCollapsed = collapsed ?? internalCollapsed;

  return (
    <aside
      className={`flex shrink-0 flex-col justify-between bg-[#0F293A] text-slate-200 transition-all duration-150 select-none ${
        isCollapsed ? "w-16" : "w-60"
      }`}
    >
      <div>
        <div
          className={`flex items-center border-b border-white/10 py-4 ${
            isCollapsed ? "justify-center px-2" : "gap-3 px-4"
          }`}
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-emerald-400/30 bg-emerald-950/50 text-emerald-300">
            <BookOpen className="h-4 w-4" />
          </div>
          {!isCollapsed && (
            <div className="min-w-0 leading-tight">
              <p className="truncate text-[11px] font-bold tracking-wider text-white">
                {WORKSPACE_META.institution}
              </p>
              <p className="text-[10px] font-medium tracking-widest text-slate-400">
                {WORKSPACE_META.department}
              </p>
            </div>
          )}
        </div>

        <div className={isCollapsed ? "px-2 pt-4" : "px-3 pt-5"}>
          {!isCollapsed && (
            <p className="px-2.5 pb-2 text-[10px] font-semibold tracking-widest text-slate-400/80">
              {WORKSPACE_META.sectionLabel}
            </p>
          )}
          <nav aria-label="Staff workspace" className="space-y-0.5">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={isCollapsed ? item.label : undefined}
                  className={`flex items-center rounded-md py-2 text-[13px] font-medium transition-colors ${
                    isCollapsed ? "justify-center px-2" : "gap-2.5 px-2.5"
                  } ${
                    isActive
                      ? "bg-[#234357] text-white shadow-xs"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }`}
                >
                  <Icon
                    className={`h-4 w-4 shrink-0 ${
                      isActive ? "text-emerald-300" : "text-slate-400"
                    }`}
                  />
                  {!isCollapsed && <span className="truncate">{item.label}</span>}
                </Link>
              );
            })}
          </nav>
        </div>
      </div>

      <div
        className={`space-y-2 border-t border-white/10 ${
          isCollapsed ? "p-2" : "p-3"
        }`}
      >
        {!isCollapsed && (
          <div className="rounded-md bg-[#16364B] px-3 py-2.5">
            <p className="text-[9px] font-semibold tracking-widest text-slate-400">
              {WORKSPACE_META.academicYear}
            </p>
            <p className="mt-0.5 text-xs font-medium text-slate-100">
              {WORKSPACE_META.academicTerm}
            </p>
          </div>
        )}
        <Link
          href="/login"
          title={isCollapsed ? "Sign out" : undefined}
          className={`flex w-full items-center rounded-md py-2 text-xs font-medium text-slate-300 transition-colors hover:bg-white/5 hover:text-white ${
            isCollapsed ? "justify-center px-2" : "gap-2 px-2.5 text-left"
          }`}
        >
          <LogOut className="h-3.5 w-3.5 shrink-0 text-slate-400" />
          {!isCollapsed && <span>Sign out</span>}
        </Link>
      </div>
    </aside>
  );
}
