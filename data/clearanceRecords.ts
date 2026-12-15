export type ClearanceStatus =
  | "Ready to approve"
  | "Blocked"
  | "Approved"
  | "Pending";

export interface ClearanceRecord {
  id: string;
  studentName: string;
  studentId: string;
  program: string;
  outstandingItems: string;
  requestedDate: string;
  status: ClearanceStatus;
}

export const CLEARANCE_METRICS = [
  { id: "pending-review", label: "Pending review", value: "18" },
  { id: "approved-term", label: "Approved this term", value: "142" },
  { id: "outstanding-items", label: "With outstanding items", value: "5" },
];

export const INITIAL_CLEARANCE_RECORDS: ClearanceRecord[] = [
  {
    id: "clr-1",
    studentName: "Kyla Mendoza",
    studentId: "2022-0417",
    program: "BS Education",
    outstandingItems: "None",
    requestedDate: "17 Oct 2025",
    status: "Ready to approve",
  },
  {
    id: "clr-2",
    studentName: "Paolo Lim",
    studentId: "2024-0346",
    program: "BS Information Technology",
    outstandingItems: "1 overdue loan",
    requestedDate: "17 Oct 2025",
    status: "Blocked",
  },
  {
    id: "clr-3",
    studentName: "Jasmine Cruz",
    studentId: "2024-0206",
    program: "BS Education",
    outstandingItems: "None",
    requestedDate: "16 Oct 2025",
    status: "Approved",
  },
  {
    id: "clr-4",
    studentName: "Miguel Reyes",
    studentId: "2023-0184",
    program: "BS Business Administration",
    outstandingItems: "1 active loan",
    requestedDate: "16 Oct 2025",
    status: "Pending",
  },
  {
    id: "clr-5",
    studentName: "Andrea Santos",
    studentId: "2023-0281",
    program: "BS Information Technology",
    outstandingItems: "1 item due today",
    requestedDate: "15 Oct 2025",
    status: "Pending",
  },
];
