"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutGrid,
  BookOpen,
  PackagePlus,
  ArrowLeftRight,
  Library,
  BarChart3,
  Settings,
  LogOut,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

export const NAV_ITEMS = [
  { label: "Dashboard", href: "/", icon: LayoutGrid },
  { label: "Cataloging", href: "/cataloging", icon: BookOpen },
  { label: "Acquisitions", href: "/acquisitions", icon: PackagePlus },
  { label: "Circulation", href: "/circulation", icon: ArrowLeftRight },
  { label: "Inventory", href: "/inventory", icon: Library },
  { label: "Attendance & Reports", href: "/reports", icon: BarChart3 },
  { label: "Settings & Help", href: "/settings", icon: Settings },
];

interface SidebarProps {
  mobileOpen: boolean;
  onClose: () => void;
}

export function Sidebar({ mobileOpen, onClose }: SidebarProps) {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const content = (
    <aside className="flex h-full w-60 flex-col overflow-hidden bg-[#010066] text-white select-none">
      <div className="flex items-center justify-between px-5 pt-6 pb-5">
        <div className="flex items-center gap-2.5">
          <img
            src="/lyceum-of-capas-logo.png"
            alt="Lyceum of Capas"
            className="h-10 w-10 shrink-0 object-contain"
          />
          <div className="leading-tight">
            <p className="text-[11px] font-bold tracking-wide uppercase">
              Lyceum of Capas
            </p>
            <p className="text-[9px] font-medium tracking-wider text-white/70 uppercase">
              Library System
            </p>
          </div>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-md p-1 text-white/70 hover:bg-white/10 hover:text-white lg:hidden cursor-pointer"
          aria-label="Close sidebar"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <div className="flex-1 px-3 py-1">
        <p className="px-3 pb-2 text-[9px] font-semibold tracking-widest text-white/50 uppercase">
          Staff Workspace
        </p>
        <nav className="space-y-1">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);
            return (
              <Link
                key={item.href}
                href={item.href}
                onClick={onClose}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs font-medium transition-colors",
                  active
                    ? "bg-[#D71F27] text-white font-semibold"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                )}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>
      </div>

      <div className="p-3.5">
        <Link
          href="/login"
          onClick={onClose}
          className="flex items-center gap-2 rounded-lg border border-white/15 bg-white/10 px-3 py-2 text-[11px] font-medium text-white/90 hover:bg-white/15 transition-colors"
        >
          <LogOut className="h-3.5 w-3.5 text-white/80" />
          <span>Logout</span>
        </Link>
      </div>
    </aside>
  );

  return (
    <>
      <div className="hidden lg:flex lg:h-screen lg:shrink-0">{content}</div>
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div className="fixed inset-0 bg-slate-950/50" onClick={onClose} />
          <div className="relative z-10 flex h-full">{content}</div>
        </div>
      )}
    </>
  );
}
