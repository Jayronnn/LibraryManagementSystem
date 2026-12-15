export interface KpiStat {
  id: string;
  label: string;
  value: string;
  subtext: string;
  icon: "clipboard" | "arrowLeftRight" | "clock" | "calendar";
}

export interface WeeklyCirculationPoint {
  day: string;
  checkouts: number;
  returns: number;
}

export interface QuickActionItem {
  id: string;
  title: string;
  subtitle: string;
  href: string;
  icon: "arrowLeftRight" | "bookPlus" | "calendarCheck";
}

export interface ActivityEntry {
  id: string;
  action: string;
  detail: string;
  timestamp: string;
  icon: "arrowLeftRight" | "calendarCheck" | "package" | "shieldCheck";
}

export const WORKSPACE_META = {
  institution: "LYCEUM OF CAPAS",
  department: "LIBRARY",
  sectionLabel: "STAFF WORKSPACE",
  breadcrumbRoot: "Staff workspace",
  breadcrumbCurrent: "Dashboard",
  dateLabel: "Fri, 17 Oct 2025",
  roleLabel: "Library staff",
  bannerEyebrow: "LIBRARY OPERATIONS / FRIDAY, 17 OCTOBER",
  bannerTitle: "Library overview",
  bannerSubtitle: "Track circulation, collections and campus library visits at a glance.",
  hoursBadge: "Open today · 8 AM–5 PM",
  academicYear: "ACADEMIC YEAR",
  academicTerm: "2025–2026 · Semester 1",
  chartTitle: "Circulation this week",
  chartRange: "13–17 October 2025",
  chartBadge: "This week",
};

export const KPI_STATS: KpiStat[] = [
  {
    id: "total-copies",
    label: "Total copies",
    value: "3,842",
    subtext: "Across 1,284 titles",
    icon: "clipboard",
  },
  {
    id: "active-loans",
    label: "Active loans",
    value: "186",
    subtext: "24 due today",
    icon: "arrowLeftRight",
  },
  {
    id: "overdue-items",
    label: "Overdue items",
    value: "12",
    subtext: "Needs follow-up",
    icon: "clock",
  },
  {
    id: "visits-today",
    label: "Visits today",
    value: "94",
    subtext: "78 unique students",
    icon: "calendar",
  },
];

export const WEEKLY_CIRCULATION: WeeklyCirculationPoint[] = [
  { day: "Mon", checkouts: 21, returns: 15 },
  { day: "Tue", checkouts: 27, returns: 20 },
  { day: "Wed", checkouts: 18, returns: 23 },
  { day: "Thu", checkouts: 29, returns: 19 },
  { day: "Fri", checkouts: 24, returns: 16 },
];

export const QUICK_ACTIONS: QuickActionItem[] = [
  {
    id: "checkout",
    title: "Check out a book",
    subtitle: "Scan a student ID and book",
    href: "/circulation?mode=checkout",
    icon: "arrowLeftRight",
  },
  {
    id: "add-book",
    title: "Add a book",
    subtitle: "Create a catalog record",
    href: "/cataloging?action=new",
    icon: "bookPlus",
  },
  {
    id: "record-visit",
    title: "Record a visit",
    subtitle: "Check in with ID or RFID",
    href: "/attendance?action=checkin",
    icon: "calendarCheck",
  },
];

export const RECENT_ACTIVITY: ActivityEntry[] = [
  {
    id: "act-1",
    action: "Book checked out",
    detail: "Introduction to Algorithms · Miguel Reyes",
    timestamp: "10:42 AM",
    icon: "arrowLeftRight",
  },
  {
    id: "act-2",
    action: "Student checked in",
    detail: "Andrea Santos · RFID reader",
    timestamp: "10:38 AM",
    icon: "calendarCheck",
  },
  {
    id: "act-3",
    action: "Acquisition received",
    detail: "Research Design · 6 copies",
    timestamp: "10:24 AM",
    icon: "package",
  },
  {
    id: "act-4",
    action: "Clearance approved",
    detail: "Jasmine Cruz · BS Education",
    timestamp: "10:12 AM",
    icon: "shieldCheck",
  },
];
