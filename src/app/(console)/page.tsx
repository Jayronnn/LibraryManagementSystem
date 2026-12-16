import Link from "next/link";
import {
  UserCheck,
  BookOpen,
  Clock,
  Flag,
  Package,
  ChevronRight,
  Plus,
  ArrowLeftRight,
  BarChart3,
} from "lucide-react";

const KPI_CARDS = [
  {
    label: "Visits Today",
    value: "142",
    linkLabel: "Attendance log",
    href: "/reports",
    icon: UserCheck,
    iconColor: "text-indigo-500",
  },
  {
    label: "In-Library Uses",
    value: "86",
    linkLabel: "Usage by class",
    href: "/reports",
    icon: BookOpen,
    iconColor: "text-blue-500",
  },
  {
    label: "Loans Due Today",
    value: "18",
    linkLabel: "Due-date queue",
    href: "/circulation",
    icon: Clock,
    iconColor: "text-amber-500",
  },
  {
    label: "Overdue Copies",
    value: "07",
    linkLabel: "Overdue queue",
    href: "/circulation",
    icon: Flag,
    iconColor: "text-[#D71F27]",
  },
  {
    label: "Awaiting Accessioning",
    value: "24",
    linkLabel: "Receiving queue",
    href: "/acquisitions",
    icon: Package,
    iconColor: "text-sky-500",
  },
];

const RECENTLY_OPENED = [
  {
    title: "Philippine History and Government",
    subtitle: "Catalog title · Today, 9:45 AM",
    href: "/cataloging",
    icon: BookOpen,
  },
  {
    title: "North Wing Shelf Check",
    subtitle: "Scan session · Today, 9:20 AM",
    href: "/inventory",
    icon: LibraryIcon,
  },
  {
    title: "Daily Book Usage",
    subtitle: "Report · Fri, 14 Aug",
    href: "/reports",
    icon: BarChart3,
  },
];

function LibraryIcon({ className }: { className?: string }) {
  return <BookOpen className={className} />;
}

const QUICK_ACTIONS = [
  {
    title: "Add Title",
    description: "Start a catalog record",
    href: "/cataloging",
    icon: Plus,
  },
  {
    title: "Checkout",
    description: "Scan patron ID and books",
    href: "/circulation",
    icon: ArrowLeftRight,
  },
  {
    title: "Return",
    description: "Check in a batch of books",
    href: "/circulation",
    icon: BookOpen,
  },
  {
    title: "Daily Usage",
    description: "Review usage by classification",
    href: "/reports",
    icon: BarChart3,
  },
];

// Y values mapped on chart plot area: y=14 (60), y=44 (40), y=74 (20), y=104 (0)
// X days: Tue (40), Wed (115), Thu (190), Fri (265), Sat (340), Sun (415), Mon (490)
const BORROWED_POINTS = "40,56 115,39 190,48 265,21 340,66 415,86 490,34";
const BORROWED_AREA =
  "M 40,56 L 115,39 L 190,48 L 265,21 L 340,66 L 415,86 L 490,34 L 490,104 L 40,104 Z";
const RETURNED_POINTS = "40,76 115,56 190,65 265,49 340,77 415,94 490,61";

export default function DashboardPage() {
  return (
    <div className="space-y-5">
      {/* Hero Banner */}
      <section className="relative overflow-hidden rounded-xl bg-[#010066] px-6 py-5 text-white">
        <div className="relative z-10 max-w-xl">
          <p className="text-[9px] font-semibold tracking-widest text-white/65 uppercase">
            Library Operations / Daily Overview
          </p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight">
            Library at a glance
          </h1>
          <p className="mt-1 text-xs text-white/75">
            Monitor library activity and pick up where you left off.
          </p>
        </div>

        {/* Decorative Orbit & Book Graphic */}
        <svg
          viewBox="0 0 240 110"
          className="pointer-events-none absolute right-6 top-1/2 hidden h-24 w-52 -translate-y-1/2 sm:block"
          fill="none"
          aria-hidden="true"
        >
          <ellipse
            cx="125"
            cy="55"
            rx="82"
            ry="22"
            transform="rotate(-14 125 55)"
            stroke="rgba(255,255,255,0.25)"
            strokeWidth="1"
          />
          <ellipse
            cx="125"
            cy="55"
            rx="62"
            ry="34"
            transform="rotate(18 125 55)"
            stroke="rgba(255,255,255,0.18)"
            strokeWidth="1"
          />
          <rect
            x="101"
            y="40"
            width="48"
            height="30"
            rx="3"
            fill="#010066"
            stroke="rgba(255,255,255,0.85)"
            strokeWidth="1.5"
          />
          <line
            x1="125"
            y1="40"
            x2="125"
            y2="70"
            stroke="rgba(255,255,255,0.85)"
            strokeWidth="1.5"
          />
          <circle cx="52" cy="44" r="3" fill="#D71F27" />
          <circle cx="198" cy="70" r="3" fill="#D71F27" />
        </svg>
      </section>

      {/* 5 KPI Stat Cards */}
      <section className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {KPI_CARDS.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="flex flex-col justify-between rounded-xl border border-slate-200/90 bg-white p-4 shadow-[0_1px_2px_rgba(15,23,42,0.02)]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-medium text-slate-500">
                  {card.label}
                </span>
                <Icon className={`h-3.5 w-3.5 shrink-0 ${card.iconColor}`} />
              </div>

              <div className="my-2 text-2xl font-bold tracking-tight text-slate-900">
                {card.value}
              </div>

              <Link
                href={card.href}
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#010066] hover:text-[#D71F27] transition-colors"
              >
                <span>{card.linkLabel}</span>
                <span aria-hidden="true">-&gt;</span>
              </Link>
            </div>
          );
        })}
      </section>

      {/* Middle Row: Circulation Activity Chart + Recently Opened */}
      <section className="grid grid-cols-1 gap-4 lg:grid-cols-12">
        {/* Circulation Activity (7 cols) */}
        <div className="rounded-xl border border-slate-200/90 bg-white p-5 lg:col-span-7 flex flex-col justify-between">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h2 className="text-sm font-bold text-slate-900">
                Circulation activity
              </h2>
              <p className="mt-0.5 text-[11px] text-slate-400">
                Borrowed and returned copies over the last seven days
              </p>
            </div>
            <span className="text-[10px] font-medium tracking-wide text-slate-400 uppercase">
              11–17 AUG 2026
            </span>
          </div>

          <div className="mt-4">
            <svg
              viewBox="0 0 520 124"
              className="w-full h-36 overflow-visible"
              role="img"
              aria-label="Borrowed and returned copies from Tue to Mon"
            >
              {/* Horizontal Grid Lines */}
              <line x1="28" y1="14" x2="510" y2="14" stroke="#F1F5F9" strokeWidth="1" />
              <line x1="28" y1="44" x2="510" y2="44" stroke="#F1F5F9" strokeWidth="1" />
              <line x1="28" y1="74" x2="510" y2="74" stroke="#F1F5F9" strokeWidth="1" />
              <line x1="28" y1="104" x2="510" y2="104" stroke="#E2E8F0" strokeWidth="1" />

              {/* Y-Axis Labels */}
              <text x="16" y="17" textAnchor="end" className="fill-slate-400 text-[9px]">
                60
              </text>
              <text x="16" y="47" textAnchor="end" className="fill-slate-400 text-[9px]">
                40
              </text>
              <text x="16" y="77" textAnchor="end" className="fill-slate-400 text-[9px]">
                20
              </text>
              <text x="16" y="107" textAnchor="end" className="fill-slate-400 text-[9px]">
                0
              </text>

              {/* Area Under Borrowed Line */}
              <path d={BORROWED_AREA} fill="rgba(1, 0, 102, 0.06)" />

              {/* Borrowed Line (#010066) */}
              <polyline
                fill="none"
                stroke="#010066"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={BORROWED_POINTS}
              />

              {/* Returned Line (#D71F27) */}
              <polyline
                fill="none"
                stroke="#D71F27"
                strokeWidth="1.75"
                strokeLinecap="round"
                strokeLinejoin="round"
                points={RETURNED_POINTS}
              />

              {/* X-Axis Day Labels */}
              {[
                { day: "Tue", x: 40 },
                { day: "Wed", x: 115 },
                { day: "Thu", x: 190 },
                { day: "Fri", x: 265 },
                { day: "Sat", x: 340 },
                { day: "Sun", x: 415 },
                { day: "Mon", x: 490 },
              ].map((d) => (
                <text
                  key={d.day}
                  x={d.x}
                  y="120"
                  textAnchor="middle"
                  className="fill-slate-400 text-[9px]"
                >
                  {d.day}
                </text>
              ))}
            </svg>
          </div>

          <div className="mt-2 flex items-center gap-5 text-[11px] font-medium">
            <span className="inline-flex items-center gap-1.5 text-[#010066]">
              <span className="h-2 w-2 rounded-full bg-[#010066]" />
              Borrowed
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#D71F27]">
              <span className="h-2 w-2 rounded-full bg-[#D71F27]" />
              Returned
            </span>
          </div>
        </div>

        {/* Recently Opened (5 cols) */}
        <div className="rounded-xl border border-slate-200/90 bg-white p-5 lg:col-span-5">
          <h2 className="text-sm font-bold text-slate-900">Recently Opened</h2>
          <p className="mt-0.5 text-[11px] text-slate-400">
            Continue recent staff activity
          </p>

          <div className="mt-4 divide-y divide-slate-100">
            {RECENTLY_OPENED.map((item) => {
              const Icon = item.icon;
              return (
                <Link
                  key={item.title}
                  href={item.href}
                  className="group flex items-center justify-between gap-3 py-3 first:pt-1 last:pb-1 hover:bg-slate-50/70 rounded-lg px-1.5 -mx-1.5 transition-colors"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500 group-hover:text-[#010066]">
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-semibold text-slate-800 group-hover:text-[#010066]">
                        {item.title}
                      </p>
                      <p className="truncate text-[10px] text-slate-400">
                        {item.subtitle}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400 group-hover:text-slate-700" />
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* Quick Actions */}
      <section className="space-y-2.5">
        <h2 className="text-sm font-bold text-slate-900">Quick actions</h2>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {QUICK_ACTIONS.map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.title}
                href={action.href}
                className="group rounded-xl border border-slate-200/90 bg-white p-4 hover:border-slate-300 hover:shadow-xs transition-all"
              >
                <Icon className="h-4 w-4 text-slate-500 group-hover:text-[#010066]" />
                <p className="mt-2.5 text-xs font-bold text-slate-900 group-hover:text-[#010066]">
                  {action.title}
                </p>
                <p className="mt-0.5 text-[11px] text-slate-400">
                  {action.description}
                </p>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
