export type ConfigStatus = "Active" | "Recording";

export interface ConfigurationItem {
  id: string;
  setting: string;
  pillLabel: string;
  description: string;
  scope: string;
  lastUpdated: string;
  status: ConfigStatus;
}

export const SETTINGS_METRICS = [
  { id: "academic-year", label: "Active academic year", value: "AY 2025–26" },
  { id: "staff-accounts", label: "Staff accounts", value: "8" },
  { id: "loan-period", label: "Standard loan period", value: "14 days" },
];

export const INITIAL_CONFIGURATION_ITEMS: ConfigurationItem[] = [
  {
    id: "cfg-staff",
    setting: "Staff accounts and roles",
    pillLabel: "Staff accounts and roles",
    description: "Manage users and permissions",
    scope: "Access",
    lastUpdated: "14 Oct 2025",
    status: "Active",
  },
  {
    id: "cfg-collections",
    setting: "Collections and shelves",
    pillLabel: "Collections and shelves",
    description: "Organize collections and shelf codes",
    scope: "Catalog",
    lastUpdated: "13 Oct 2025",
    status: "Active",
  },
  {
    id: "cfg-academic-year",
    setting: "Academic year",
    pillLabel: "Academic year",
    description: "Set reporting and clearance periods",
    scope: "Institution",
    lastUpdated: "01 Aug 2025",
    status: "Active",
  },
  {
    id: "cfg-borrowing",
    setting: "Borrowing policies",
    pillLabel: "Borrowing policies",
    description: "Configure loan limits and renewals",
    scope: "Circulation",
    lastUpdated: "03 Oct 2025",
    status: "Active",
  },
  {
    id: "cfg-audit",
    setting: "Audit logs",
    pillLabel: "Audit logs",
    description: "Review staff and system changes",
    scope: "Security",
    lastUpdated: "17 Oct 2025",
    status: "Recording",
  },
];
