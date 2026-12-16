"use client";

import * as React from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  LayoutGrid,
  BookOpen,
  Package,
  ArrowLeftRight,
  Library,
  BarChart3,
  Settings,
  LogOut,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";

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
  { label: "Inventory", href: "/inventory", icon: Library },
  { label: "Attendance & Reports", href: "/reports", icon: BarChart3 },
  { label: "Settings & Help", href: "/settings", icon: Settings },
];

export default function ConsoleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const [collapsed, setCollapsed] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);

  const handleLogout = () => {
    setMobileOpen(false);
    router.push("/OPAC");
  };

  const renderSidebar = (isMobile = false) => {
    const isCollapsed = !isMobile && collapsed;

    return (
      <aside
        className={cn(
          "flex h-full flex-col overflow-hidden bg-[#010066] py-3 text-white select-none lg:py-4",
          isMobile
            ? "w-72 max-w-[calc(100vw-3rem)] px-3.5"
            : isCollapsed
              ? "w-full px-2"
              : "w-full px-3.5"
        )}
        aria-label="Staff navigation"
      >
        <div
          className={cn(
            "flex shrink-0 items-center pb-4",
            isCollapsed
              ? "justify-center px-0"
              : "justify-between gap-2 px-1.5"
          )}
        >
          <div
            className={cn(
              "flex min-w-0 items-center gap-2.5",
              isCollapsed && "justify-center"
            )}
          >
            <Image
              src="/lyceum-of-capas-logo.png"
              alt="Lyceum of Capas"
              width={36}
              height={36}
              className="h-9 w-9 shrink-0 rounded-full bg-white object-cover"
            />
            {!isCollapsed && (
              <div className="truncate leading-tight">
                <p className="truncate text-[11px] font-extrabold tracking-wider uppercase">
                  Lyceum of Capas
                </p>
                <p className="truncate text-[10px] tracking-wider text-white/70 uppercase">
                  Library System
                </p>
              </div>
            )}
          </div>

          {isMobile && (
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md text-white/80 transition-colors hover:bg-white/10 hover:text-white"
              aria-label="Close navigation"
            >
              <X className="h-4 w-4" />
            </button>
          )}
        </div>

        {!isCollapsed && (
          <p className="shrink-0 px-2 pb-1.5 text-[9px] font-bold tracking-widest text-white/55 uppercase">
            Staff Workspace
          </p>
        )}

        <nav
          aria-label="Staff Workspace"
          className="min-h-0 flex-1 space-y-0.5 overflow-hidden lg:space-y-1"
        >
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const isActive =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);

            return (
              <Link
                key={item.href}
                href={item.href}
                title={item.label}
                onClick={() => setMobileOpen(false)}
                className={cn(
                  "flex items-center rounded-lg py-1.5 text-xs font-medium transition-colors lg:py-2",
                  isCollapsed ? "justify-center px-2" : "gap-2.5 px-2.5",
                  isActive
                    ? "bg-[#D71F27] font-semibold text-white"
                    : "text-white/80 hover:bg-white/10 hover:text-white"
                )}
              >
                <Icon className="h-3.5 w-3.5 shrink-0" />
                {!isCollapsed && <span className="truncate">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="shrink-0 pt-3">
          <button
            type="button"
            onClick={handleLogout}
            title="Logout"
            className={cn(
              "flex w-full items-center rounded-lg border border-white/15 bg-white/10 py-2 text-xs font-medium text-white/90 transition-colors hover:bg-white/15",
              isCollapsed ? "justify-center px-2" : "gap-2.5 px-2.5"
            )}
          >
            <LogOut className="h-3.5 w-3.5 shrink-0" />
            {!isCollapsed && <span className="truncate">Logout</span>}
          </button>
        </div>
      </aside>
    );
  };

  return (
    <div className="min-h-screen w-full overflow-x-hidden bg-[#F8F9FC] text-slate-900">
      <div
        className={cn(
          "fixed inset-y-0 left-0 z-30 hidden transition-[width] duration-200 lg:block",
          collapsed ? "w-16" : "w-60"
        )}
      >
        {renderSidebar()}
        <button
          type="button"
          onClick={() => setCollapsed((prev) => !prev)}
          title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          aria-expanded={!collapsed}
          className="absolute -right-7.5 top-6 z-50 flex h-7 w-7 items-center justify-center rounded-full border border-slate-200 bg-white text-slate-600 shadow-sm transition-colors hover:bg-slate-100"
        >
          {collapsed ? (
            <PanelLeftOpen className="h-4 w-4" />
          ) : (
            <PanelLeftClose className="h-4 w-4" />
          )}
        </button>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileOpen(false)}
            className="absolute inset-0 bg-slate-950/50"
            aria-label="Close navigation"
          />
          <div className="absolute inset-y-0 left-0 z-10 h-dvh shadow-xl">
            {renderSidebar(true)}
          </div>
        </div>
      )}

      <div
        className={cn(
          "flex min-h-screen flex-col transition-[padding-left] duration-200",
          collapsed ? "lg:pl-16" : "lg:pl-60"
        )}
      >
        <header className="sticky top-0 z-20 flex h-12 shrink-0 items-center justify-between gap-2 border-b border-slate-200/80 bg-white px-3 sm:px-4 lg:px-6">
          <div className="flex min-w-0 items-center gap-2 text-xs">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md border border-slate-200 text-slate-600 hover:bg-slate-100 lg:hidden"
              aria-label="Open navigation"
              aria-expanded={mobileOpen}
            >
              <Menu className="h-4 w-4" />
            </button>
            <span className="hidden text-slate-400 sm:inline">Staff Console</span>
            <span className="hidden text-slate-300 sm:inline">&gt;</span>
            <span className="truncate font-semibold text-[#010066]">
              {pathname === "/"
                ? "Dashboard"
                : pathname
                    .split("/")
                    .filter(Boolean)[0]
                    ?.replace(/^\w/, (c) => c.toUpperCase()) ?? "Workspace"}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2 text-[11px] sm:gap-3">
            <span className="hidden font-medium tracking-wide text-slate-400 uppercase md:inline">
              Mon, 17 Aug 2026
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#EEF2FF] text-[10px] font-bold text-[#010066]">
              ML
            </span>
            <span className="hidden font-semibold text-slate-800 sm:inline">
              Library Staff
            </span>
          </div>
        </header>

        <main className="min-w-0 flex-1 px-3 py-4 sm:px-4 md:px-6 lg:py-5">
          {children}
        </main>
      </div>
    </div>
  );
}



