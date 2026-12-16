"use client";

import * as React from "react";
import Link from "next/link";
import { ChevronLeft, Search } from "lucide-react";

interface RoleRecord {
  id: string;
  role: string;
  accessScope: string;
  status: "Active";
}

const INITIAL_ROLES: RoleRecord[] = [
  {
    id: "ROLE-001",
    role: "Administrator",
    accessScope: "All workspaces and configuration",
    status: "Active",
  },
  {
    id: "ROLE-002",
    role: "Library Staff",
    accessScope: "Catalog, circulation and inventory",
    status: "Active",
  },
  {
    id: "ROLE-003",
    role: "Reports Viewer",
    accessScope: "Attendance and reports only",
    status: "Active",
  },
];

export default function RolesPage() {
  const [search, setSearch] = React.useState("");

  const filteredRoles = INITIAL_ROLES.filter((item) => {
    if (!search.trim()) return true;
    const q = search.toLowerCase();
    return (
      item.role.toLowerCase().includes(q) ||
      item.accessScope.toLowerCase().includes(q) ||
      item.status.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-5">
      <div>
        <Link
          href="/settings"
          className="inline-flex items-center gap-1 text-xs font-medium text-slate-500 hover:text-[#010066] transition-colors"
        >
          <ChevronLeft className="h-3.5 w-3.5" />
          <span>Settings &amp; Help</span>
        </Link>
      </div>

      <div>
        <h1 className="text-2xl font-bold tracking-tight text-[#010066]">
          Roles
        </h1>
        <p className="mt-1 text-xs text-slate-400">
          Review permissions across library workspaces.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200/90 bg-white">
        <div className="border-b border-slate-100 p-4">
          <div className="relative">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search these records..."
              className="h-9 w-full rounded-lg border border-slate-200 bg-white pl-8.5 pr-3 text-xs text-slate-800 placeholder:text-slate-400 focus:border-[#010066] focus:outline-none"
            />
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-left">
            <thead>
              <tr className="border-b border-slate-100 text-[10px] font-semibold tracking-wider text-slate-400 uppercase">
                <th className="px-4 py-3">Role</th>
                <th className="px-4 py-3">Access Scope</th>
                <th className="px-4 py-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredRoles.length === 0 ? (
                <tr>
                  <td
                    colSpan={3}
                    className="px-4 py-8 text-center text-xs text-slate-400"
                  >
                    No role records match your search.
                  </td>
                </tr>
              ) : (
                filteredRoles.map((item) => (
                  <tr
                    key={item.id}
                    className="hover:bg-slate-50/70 transition-colors"
                  >
                    <td className="px-4 py-3.5 font-semibold text-slate-800">
                      {item.role}
                    </td>
                    <td className="px-4 py-3.5 text-slate-500">
                      {item.accessScope}
                    </td>
                    <td className="px-4 py-3.5 text-slate-500">
                      {item.status}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
