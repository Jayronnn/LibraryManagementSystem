"use client";

import { useState } from "react";
import { Sidebar } from "@/components/layout/sidebar";
import { Topbar } from "@/components/layout/topbar";
import { cn } from "@/lib/utils";

export function ConsoleShell({ children }: { children: React.ReactNode }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [tabletView, setTabletView] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden bg-[#F5F7FB]">
      <Sidebar mobileOpen={mobileOpen} onClose={() => setMobileOpen(false)} />
      <div className="flex flex-1 flex-col min-w-0 overflow-hidden">
        <Topbar
          onOpenMobileMenu={() => setMobileOpen(true)}
          tabletView={tabletView}
          onToggleTabletView={() => setTabletView((v) => !v)}
        />
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          <div
            className={cn(
              "mx-auto w-full transition-all duration-200",
              tabletView ? "max-w-3xl" : "max-w-6xl"
            )}
          >
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
