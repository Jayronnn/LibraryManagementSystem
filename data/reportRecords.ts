export type ReportStatus = "Ready" | "Generating";

export interface ReportItem {
  id: string;
  name: string;
  pillLabel: string;
  includes: string;
  defaultPeriod: string;
  lastGenerated: string;
  status: ReportStatus;
  summaryHighlights: string[];
}

export const REPORT_METRICS = [
  { id: "report-types", label: "Report types", value: "4" },
  { id: "reporting-month", label: "Reporting month", value: "Oct 2025" },
  { id: "export-format", label: "Export format", value: "XLSX" },
];

export const INITIAL_REPORTS: ReportItem[] = [
  {
    id: "rep-attendance",
    name: "Attendance summary",
    pillLabel: "Attendance",
    includes: "Visits and unique students",
    defaultPeriod: "This month",
    lastGenerated: "17 Oct 2025",
    status: "Ready",
    summaryHighlights: [
      "94 total visits recorded today across 78 unique students",
      "16 repeat student visits logged via RFID and Student ID",
    ],
  },
  {
    id: "rep-circulation",
    name: "Circulation summary",
    pillLabel: "Circulation summary",
    includes: "Loans, returns and overdue",
    defaultPeriod: "This month",
    lastGenerated: "16 Oct 2025",
    status: "Ready",
    summaryHighlights: [
      "186 active loans with 24 items due today",
      "12 overdue items flagged for patron follow-up",
    ],
  },
  {
    id: "rep-inventory",
    name: "Inventory condition",
    pillLabel: "Inventory condition",
    includes: "Available, missing, damaged",
    defaultPeriod: "This term",
    lastGenerated: "15 Oct 2025",
    status: "Ready",
    summaryHighlights: [
      "3,612 available physical copies out of 3,842 total copies",
      "18 missing copies and 26 damaged copies tracked",
    ],
  },
  {
    id: "rep-acquisition",
    name: "Acquisition summary",
    pillLabel: "Acquisition summary",
    includes: "Sources, quantities and costs",
    defaultPeriod: "This term",
    lastGenerated: "15 Oct 2025",
    status: "Ready",
    summaryHighlights: [
      "24 purchases and 11 donations recorded this term",
      "₱48,250 total recorded acquisition spend",
    ],
  },
];
